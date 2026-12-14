import Foundation

/// run_python's network access (ios_adapter/python_tool.py, network_hosts): the sandbox page can
/// reach nothing but the app, so the code's requests come to the app (aw-python://sandbox/net/) and
/// are made here, only to the hosts the run was approved with and their subdomains. Addresses on
/// this device or the local network are refused, so code cannot reach the engine or the router.
final class SandboxNetwork {
    static let maxHosts = 10
    static let maxBody = 50 << 20
    static let timeout: TimeInterval = 60

    let hosts: [String]

    /// No cookies or cache kept between requests or runs.
    private static let session: URLSession = {
        let configuration = URLSessionConfiguration.ephemeral
        configuration.timeoutIntervalForRequest = timeout
        configuration.timeoutIntervalForResource = timeout * 5
        configuration.httpCookieStorage = nil
        configuration.urlCache = nil
        configuration.httpShouldSetCookies = false
        return URLSession(configuration: configuration)
    }()

    init(hosts: [String]) {
        self.hosts = hosts
    }

    /// The hosts as given, lowercased, or nil when one is not a public host name.
    static func approvedHosts(_ list: [String]) -> [String]? {
        guard list.count <= maxHosts else { return nil }
        var hosts: [String] = []
        for raw in list {
            let host = raw.trimmingCharacters(in: .whitespaces).lowercased()
            guard host.count <= 253,
                  host.range(of: #"^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,62}$"#, options: .regularExpression) != nil,
                  !isLocal(host)
            else { return nil }
            if !hosts.contains(host) { hosts.append(host) }
        }
        return hosts
    }

    /// localhost, mDNS names and IP addresses that are not on the internet.
    static func isLocal(_ host: String) -> Bool {
        let name = host.lowercased().trimmingCharacters(in: CharacterSet(charactersIn: "[]."))
        if name == "localhost" || name.hasSuffix(".localhost") || name.hasSuffix(".local")
            || name.hasSuffix(".internal") || name.hasSuffix(".home.arpa") { return true }
        if name.contains(":") {
            // IPv6: loopback, unspecified, unique local, link local, IPv4-mapped.
            return name == "::1" || name == "::" || name.hasPrefix("fc") || name.hasPrefix("fd")
                || name.hasPrefix("fe8") || name.hasPrefix("fe9") || name.hasPrefix("fea") || name.hasPrefix("feb")
                || name.hasPrefix("::ffff:")
        }
        let parts = name.split(separator: ".").compactMap { Int($0) }
        guard parts.count == 4, name.split(separator: ".").count == 4 else { return false }
        let (a, b) = (parts[0], parts[1])
        return a == 0 || a == 10 || a == 127 || (a == 169 && b == 254) || (a == 172 && (16...31).contains(b))
            || (a == 192 && b == 168) || (a == 100 && (64...127).contains(b)) || a >= 224
    }

    func allows(_ url: URL?) -> Bool {
        guard let url, let scheme = url.scheme?.lowercased(), scheme == "https" || scheme == "http",
              let host = url.host?.lowercased(), !Self.isLocal(host) else { return false }
        return hosts.contains { host == $0 || host.hasSuffix(".\($0)") }
    }

    /// The request the code made, to its real address; the answer as status, headers and body.
    func send(_ incoming: URLRequest, to target: URL,
              done: @escaping (_ status: Int, _ headers: [String: String], _ body: Data) -> Void) {
        guard allows(target) else {
            return done(403, ["Content-Type": "text/plain; charset=utf-8"], Data(Self.refusal(target).utf8))
        }
        var request = URLRequest(url: target, timeoutInterval: Self.timeout)
        request.httpMethod = incoming.httpMethod ?? "GET"
        request.httpBody = incoming.httpBody
        for (name, value) in incoming.allHTTPHeaderFields ?? [:] {
            let lower = name.lowercased()
            // What WebKit adds for the sandbox page, not what the code set.
            if ["origin", "referer", "host", "cookie", "content-length", "connection"].contains(lower) { continue }
            if lower == "x-aw-user-agent" {
                request.setValue(value, forHTTPHeaderField: "User-Agent")
                continue
            }
            request.setValue(value, forHTTPHeaderField: name)
        }
        if request.value(forHTTPHeaderField: "User-Agent")?.contains("AppleWebKit") ?? false {
            request.setValue("Python-urllib/3 (Agent Workspace sandbox)", forHTTPHeaderField: "User-Agent")
        }
        let task = Self.session.dataTask(with: request) { data, response, error in
            guard let response = response as? HTTPURLResponse else {
                let reason = (error as? URLError).map { "\($0.code.rawValue) \($0.localizedDescription)" } ?? "no answer"
                return done(502, ["Content-Type": "text/plain; charset=utf-8"], Data("Network error: \(reason)".utf8))
            }
            let body = data ?? Data()
            guard body.count <= Self.maxBody else {
                return done(502, ["Content-Type": "text/plain; charset=utf-8"],
                            Data("The answer is over \(Self.maxBody >> 20) MB".utf8))
            }
            var headers: [String: String] = [:]
            for (key, value) in response.allHeaderFields {
                guard let name = key as? String, let text = value as? String else { continue }
                // URLSession has already decoded the body and the page sets its own length.
                if ["content-encoding", "content-length", "transfer-encoding", "set-cookie"].contains(name.lowercased()) { continue }
                headers[name] = text
            }
            headers["X-AW-Final-URL"] = response.url?.absoluteString ?? target.absoluteString
            done(response.statusCode, headers, body)
        }
        task.delegate = RedirectGuard(hosts: hosts)
        task.resume()
    }

    /// Redirects only to the approved hosts; another one ends the request with the redirect itself.
    private final class RedirectGuard: NSObject, URLSessionTaskDelegate {
        private let network: SandboxNetwork

        init(hosts: [String]) {
            network = SandboxNetwork(hosts: hosts)
        }

        func urlSession(_ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse,
                        newRequest request: URLRequest, completionHandler: @escaping (URLRequest?) -> Void) {
            completionHandler(network.allows(request.url) ? request : nil)
        }
    }

    static func refusal(_ url: URL?) -> String {
        let host = url?.host ?? "this address"
        return "The sandbox may not reach \(host): only the hosts approved for this run (network_hosts) are allowed."
    }
}
