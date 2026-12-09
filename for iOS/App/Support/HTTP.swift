import Foundation

/// Small blocking HTTP helpers for background threads (bridge handlers run off the main thread).
enum HTTP {
    private static let session: URLSession = {
        let configuration = URLSessionConfiguration.ephemeral
        configuration.timeoutIntervalForRequest = 30
        configuration.connectionProxyDictionary = [:]
        return URLSession(configuration: configuration)
    }()

    /// For requests that may wait minutes for an answer (restoring a backup): the session's own
    /// limit would cut them off at 30 s whatever the request asks for.
    private static let slowSession: URLSession = {
        let configuration = URLSessionConfiguration.ephemeral
        configuration.timeoutIntervalForRequest = 900
        configuration.connectionProxyDictionary = [:]
        return URLSession(configuration: configuration)
    }()

    static func send(_ request: URLRequest) throws -> (Int, Data) {
        precondition(!Thread.isMainThread, "HTTP.send blocks; call it off the main thread")
        let done = DispatchSemaphore(value: 0)
        var result: Result<(Int, Data), Error> = .failure(UserFacingError("no answer"))
        let task = (request.timeoutInterval > 30 ? slowSession : session).dataTask(with: request) { data, response, error in
            if let error {
                result = .failure(error)
            } else {
                result = .success(((response as? HTTPURLResponse)?.statusCode ?? 0, data ?? Data()))
            }
            done.signal()
        }
        task.resume()
        done.wait()
        return try result.get()
    }

    /// A request to the engine's gateway on the loopback interface, with its bearer token.
    static func engine(_ method: String, _ path: String, body: [String: Any]? = nil, timeout: TimeInterval = 15) throws -> (Int, [String: Any]) {
        guard let base = EngineController.shared.baseURL, let token = EngineController.shared.token,
              let url = URL(string: base + path)
        else { throw UserFacingError(UiText.of("引擎尚未就绪", "The engine is not ready")) }
        var request = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: timeout)
        request.httpMethod = method
        request.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        if let body {
            request.setValue("application/json; charset=utf-8", forHTTPHeaderField: "Content-Type")
            request.httpBody = try JSONSerialization.data(withJSONObject: body)
        }
        let (status, data) = try send(request)
        let object = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] ?? [:]
        return (status, object)
    }
}
