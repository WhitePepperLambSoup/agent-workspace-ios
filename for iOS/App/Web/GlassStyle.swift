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
          root.classList.toggle("ios-26", \(systemMajor >= 26));
          root.classList.toggle("ios-27", \(systemMajor >= 27));
          // The light on the glass follows the phone's tilt (GlassMotion.swift) while the page is in
          // the glass style, motion is not turned down and the page is on screen.
          var motionWanted = null;
          function tellMotion() {
            var motion = root.getAttribute("data-motion");
            var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            var wanted = root.getAttribute("data-style") === "glass" && motion !== "off" && motion !== "reduced" &&
              !(motion !== "on" && reduced) && !document.hidden;
            if (wanted === motionWanted) return;
            motionWanted = wanted;
            try { window.webkit.messageHandlers.glassMotion.postMessage(wanted); } catch (error) { /* no handler */ }
          }
          new MutationObserver(tellMotion).observe(root, { attributes: true, attributeFilter: ["data-style", "data-motion"] });
          document.addEventListener("visibilitychange", tellMotion);
          document.addEventListener("DOMContentLoaded", tellMotion, { once: true });
          // Where a finger lands on a glass control: the pressed glass lights up from that point.
          document.addEventListener("pointerdown", function (event) {
            var target = event.target && event.target.closest &&
              event.target.closest(".icon-button, .chip, .composer-chip, #btnSessionTitle, .button-primary, .button-secondary, .menu-row, .toggle-row, .menu-group > button");
            if (!target) return;
            var rect = target.getBoundingClientRect();
            target.style.setProperty("--ios-touch-x", Math.round(event.clientX - rect.left) + "px");
            target.style.setProperty("--ios-touch-y", Math.round(event.clientY - rect.top) + "px");
          }, { passive: true, capture: true });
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
