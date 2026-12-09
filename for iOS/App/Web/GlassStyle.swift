import UIKit
import WebKit

/// The page's glass style on iOS: adds Resources/ios-glass.css after the page's own sheet, tells the
/// page the iOS version and the Reduce Transparency setting (WebKit has no media query for it), and
/// on iOS 26 and later starts new installs in the glass style, which matches the system's look.
enum GlassStyle {
    static var systemMajor: Int { ProcessInfo.processInfo.operatingSystemVersion.majorVersion }

    static func userScript() -> WKUserScript {
        let css = Bundle.main.url(forResource: "ios-glass", withExtension: "css")
            .flatMap { try? String(contentsOf: $0, encoding: .utf8) } ?? ""
        let cssLiteral = (try? JSONEncoder().encode(css)).flatMap { String(data: $0, encoding: .utf8) } ?? "\"\""
        let source = """
        (function () {
          "use strict";
          var root = document.documentElement;
          root.classList.add("ios-glass");
          root.classList.toggle("ios-27", \(systemMajor >= 27));
          root.classList.toggle("ios-reduce-transparency", \(UIAccessibility.isReduceTransparencyEnabled));
          if (\(systemMajor >= 26)) {
            // Once: a page that has never stored a style starts in glass. A stored choice stays.
            try {
              var marker = "agent-ios-glass-default-v1";
              if (!window.localStorage.getItem(marker)) {
                var key = "agent-mobile-preferences-v1";
                var raw = window.localStorage.getItem(key);
                var preferences = raw ? JSON.parse(raw) : {};
                if (preferences && typeof preferences === "object" && !("style" in preferences)) {
                  preferences.style = "glass";
                  window.localStorage.setItem(key, JSON.stringify(preferences));
                }
                window.localStorage.setItem(marker, "1");
              }
            } catch (error) { /* Storage unavailable: the page keeps its default. */ }
          }
          function add() {
            if (document.getElementById("ios-glass-style")) return;
            var style = document.createElement("style");
            style.id = "ios-glass-style";
            style.textContent = \(cssLiteral);
            (document.head || root).appendChild(style);
          }
          // After the page's own stylesheet, so equal rules here win.
          if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add, { once: true });
          else add();
        })();
        """
        return WKUserScript(source: source, injectionTime: .atDocumentStart, forMainFrameOnly: true)
    }

    /// The script that brings the page in line after the setting changes.
    static func accessibilityScript() -> String {
        "document.documentElement.classList.toggle('ios-reduce-transparency', \(UIAccessibility.isReduceTransparencyEnabled));"
    }
}
