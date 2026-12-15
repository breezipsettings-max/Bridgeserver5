( () => {
    "use strict";
    const w = function(w=function() {
        const w = document.currentScript;
        return w?.hasAttribute?.("data-config") ? w : document.querySelector("head > script[bis_use][data-config]")
    }()) {
        if (!w)
            return null;
        const M = w.getAttribute("data-config");
        return w.removeAttribute("data-config"),
        w.removeAttribute("bis-use"),
        null !== M ? JSON.parse(M) : null
    };
    !function() {
        const M = w()
          , k = M?.generalConfig || {}
          , K = M?.config || {}
          , S = M ? `${M.id}_p` : null
          , _ = document.head.querySelector("script[bis_use][data-dynamic-id]")?.getAttribute("data-dynamic-id") || ""
          , E = K.adBlockConfig || {};
        function L(w) {
            if (!w?.tagName)
                return !1;
            w.tagName.toUpperCase();
            const M = K || {}
              , k = E.allowHideCategories || {};
            try {
                if (k.preciseQueries) {
                    const k = M.HTML5AdsConfig?.PRECISE_ADVERTISING_IDENTIFIERS;
                    if (k?.QUERY_SELECTORS?.length)
                        for (const M of k.QUERY_SELECTORS)
                            if (M && w.matches(M))
                                return !0
                }
                return !1
            } catch (w) {
                return !1
            }
        }
        function c(w) {
            if (w.hasAttribute("data-ad-curtain"))
                return;
            if (!document.body.contains(w))
                return;
            const M = w.cloneNode(!1);
            M.removeAttribute("id"),
            M.setAttribute("data-ad-curtain", "placeholder"),
            M.style.cssText = `\n      visibility: hidden;\n      pointer-events: none;\n      position: ${getComputedStyle(w).position};\n      margin: ${getComputedStyle(w).margin};\n      border: none;\n      padding: 0;\n      font-size: 0;\n    `,
            w.parentElement.insertBefore(M, w);
            const K = document.createElement("div");
            Object.assign(K.style, {
                position: "relative",
                width: "100%",
                height: "100%",
                contain: "strict"
            }),
            K.setAttribute("data-ad-curtain", "container");
            const E = document.createElement("div")
              , L = getComputedStyle(document.documentElement)
              , c = L.getPropertyValue("--ad-curtain-bg") || L.backgroundColor || "#fff";
            Object.assign(E.style, {
                position: "absolute",
                top: "0",
                left: "0",
                width: "100%",
                height: "100%",
                backgroundColor: c,
                zIndex: "2147483647",
                pointerEvents: "auto",
                contain: "paint"
            }),
            E.setAttribute("data-ad-curtain", "curtain");
            const Y = document.createElement("div");
            Y.setAttribute("data-ad-curtain", "decoy"),
            Y.style.cssText = "\n      position: absolute;\n      width: 1px;\n      height: 1px;\n      top: -9999px;\n      left: -9999px;\n      visibility: hidden;\n    ",
            Object.assign(w.style, {
                position: "fixed",
                top: "-9999px",
                left: "-9999px",
                width: "1px",
                height: "1px",
                margin: "0",
                padding: "0",
                border: "none",
                visibility: "hidden",
                clip: "rect(0,0,0,0)",
                userSelect: "none",
                pointerEvents: "none",
                contain: "strict"
            }),
            w.setAttribute("data-ad-curtain", "hidden-ad"),
            K.append(Y, E),
            M.appendChild(K),
            window.ResizeObserver && new ResizeObserver( () => {}
            ).observe(w),
            new MutationObserver( () => {}
            ).observe(w, {
                attributes: !0,
                subtree: !0
            });
            const X = () => {
                M.remove(),
                w.removeEventListener("DOMNodeRemoved", X)
            }
            ;
            w.addEventListener("DOMNodeRemoved", X),
            window[k.WIN_POST]({
                posdMessageId: k.M_TYPE,
                posdHash: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
                type: "ADHIDER_BLOCKED_COUNT",
                from: S,
                to: S.substring(0, S.length - 2),
                content: 1,
                dynamicAppId: _
            }, "*")
        }
        function Y(w) {
            if (w.hasAttribute?.("data-ad-curtain"))
                return;
            const M = w.parentElement;
            if (!M) {
                const M = document.createElement("div");
                return w.parentNode?.replaceChild(M, w),
                M.appendChild(w),
                void c(M)
            }
            if (function(w) {
                const M = w.childNodes;
                for (const w of M)
                    if (w.nodeType === Node.TEXT_NODE) {
                        if (/\S/.test(w.textContent))
                            return !1
                    } else if (w.nodeType === Node.ELEMENT_NODE && !L(w))
                        return !1;
                return !0
            }(M))
                c(M);
            else {
                const k = document.createElement("div");
                M.replaceChild(k, w),
                k.appendChild(w),
                c(k)
            }
        }
        const X = [{
            proto: globalThis[k.DM_BASE][k.RC_BASE],
            names: K.adBlockConfig?.nodeInsertors
        }, {
            proto: globalThis[k.DM_ITEM][k.RC_BASE],
            names: K.adBlockConfig?.elementInsertors
        }];
        for (let w of X)
            if (Array.isArray(w.names))
                for (let M of w.names) {
                    const k = w.proto[M];
                    "function" == typeof k && (w.proto[M] = function(...w) {
                        const M = k.apply(this, w);
                        return w.forEach(w => {
                            if (w instanceof Element && L(w))
                                try {
                                    Y(w)
                                } catch (w) {}
                        }
                        ),
                        M
                    }
                    )
                }
    }()
}
)();
