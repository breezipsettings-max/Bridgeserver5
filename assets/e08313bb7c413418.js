(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 74875, e => {
    "use strict";
    let t = (0,
    e.i(75254).default)("circle-question-mark", [["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }], ["path", {
        d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
        key: "1u773s"
    }], ["path", {
        d: "M12 17h.01",
        key: "p32p05"
    }]]);
    e.s(["HelpCircle", () => t], 74875)
}
, 33525, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "warnOnce", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let a = e => {}
}
, 98183, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        assign: function() {
            return i
        },
        searchParamsToUrlQuery: function() {
            return s
        },
        urlQueryToSearchParams: function() {
            return o
        }
    };
    for (var n in a)
        Object.defineProperty(r, n, {
            enumerable: !0,
            get: a[n]
        });
    function s(e) {
        let t = {};
        for (let[r,a] of e.entries()) {
            let e = t[r];
            void 0 === e ? t[r] = a : Array.isArray(e) ? e.push(a) : t[r] = [e, a]
        }
        return t
    }
    function l(e) {
        return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
    }
    function o(e) {
        let t = new URLSearchParams;
        for (let[r,a] of Object.entries(e))
            if (Array.isArray(a))
                for (let e of a)
                    t.append(r, l(e));
            else
                t.set(r, l(a));
        return t
    }
    function i(e, ...t) {
        for (let r of t) {
            for (let t of r.keys())
                e.delete(t);
            for (let[t,a] of r.entries())
                e.append(t, a)
        }
        return e
    }
}
, 95057, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        formatUrl: function() {
            return o
        },
        formatWithValidation: function() {
            return c
        },
        urlObjectKeys: function() {
            return i
        }
    };
    for (var n in a)
        Object.defineProperty(r, n, {
            enumerable: !0,
            get: a[n]
        });
    let s = e.r(90809)._(e.r(98183))
      , l = /https?|ftp|gopher|file/;
    function o(e) {
        let {auth: t, hostname: r} = e
          , a = e.protocol || ""
          , n = e.pathname || ""
          , o = e.hash || ""
          , i = e.query || ""
          , c = !1;
        t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "",
        e.host ? c = t + e.host : r && (c = t + (~r.indexOf(":") ? `[${r}]` : r),
        e.port && (c += ":" + e.port)),
        i && "object" == typeof i && (i = String(s.urlQueryToSearchParams(i)));
        let u = e.search || i && `?${i}` || "";
        return a && !a.endsWith(":") && (a += ":"),
        e.slashes || (!a || l.test(a)) && !1 !== c ? (c = "//" + (c || ""),
        n && "/" !== n[0] && (n = "/" + n)) : c || (c = ""),
        o && "#" !== o[0] && (o = "#" + o),
        u && "?" !== u[0] && (u = "?" + u),
        n = n.replace(/[?#]/g, encodeURIComponent),
        u = u.replace("#", "%23"),
        `${a}${c}${n}${u}${o}`
    }
    let i = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];
    function c(e) {
        return o(e)
    }
}
, 18581, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let a = e.r(71645);
    function n(e, t) {
        let r = (0,
        a.useRef)(null)
          , n = (0,
        a.useRef)(null);
        return (0,
        a.useCallback)(a => {
            if (null === a) {
                let e = r.current;
                e && (r.current = null,
                e());
                let t = n.current;
                t && (n.current = null,
                t())
            } else
                e && (r.current = s(e, a)),
                t && (n.current = s(t, a))
        }
        , [e, t])
    }
    function s(e, t) {
        if ("function" != typeof e)
            return e.current = t,
            () => {
                e.current = null
            }
            ;
        {
            let r = e(t);
            return "function" == typeof r ? r : () => e(null)
        }
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }),
    Object.assign(r.default, r),
    t.exports = r.default)
}
, 18967, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        DecodeError: function() {
            return g
        },
        MiddlewareNotFoundError: function() {
            return w
        },
        MissingStaticPage: function() {
            return v
        },
        NormalizeError: function() {
            return y
        },
        PageNotFoundError: function() {
            return b
        },
        SP: function() {
            return x
        },
        ST: function() {
            return p
        },
        WEB_VITALS: function() {
            return s
        },
        execOnce: function() {
            return l
        },
        getDisplayName: function() {
            return d
        },
        getLocationOrigin: function() {
            return c
        },
        getURL: function() {
            return u
        },
        isAbsoluteUrl: function() {
            return i
        },
        isResSent: function() {
            return m
        },
        loadGetInitialProps: function() {
            return f
        },
        normalizeRepeatedSlashes: function() {
            return h
        },
        stringifyError: function() {
            return j
        }
    };
    for (var n in a)
        Object.defineProperty(r, n, {
            enumerable: !0,
            get: a[n]
        });
    let s = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
    function l(e) {
        let t, r = !1;
        return (...a) => (r || (r = !0,
        t = e(...a)),
        t)
    }
    let o = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/
      , i = e => o.test(e);
    function c() {
        let {protocol: e, hostname: t, port: r} = window.location;
        return `${e}//${t}${r ? ":" + r : ""}`
    }
    function u() {
        let {href: e} = window.location
          , t = c();
        return e.substring(t.length)
    }
    function d(e) {
        return "string" == typeof e ? e : e.displayName || e.name || "Unknown"
    }
    function m(e) {
        return e.finished || e.headersSent
    }
    function h(e) {
        let t = e.split("?");
        return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
    }
    async function f(e, t) {
        let r = t.res || t.ctx && t.ctx.res;
        if (!e.getInitialProps)
            return t.ctx && t.Component ? {
                pageProps: await f(t.Component, t.ctx)
            } : {};
        let a = await e.getInitialProps(t);
        if (r && m(r))
            return a;
        if (!a)
            throw Object.defineProperty(Error(`"${d(e)}.getInitialProps()" should resolve to an object. But found "${a}" instead.`), "__NEXT_ERROR_CODE", {
                value: "E394",
                enumerable: !1,
                configurable: !0
            });
        return a
    }
    let x = "undefined" != typeof performance
      , p = x && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
    class g extends Error {
    }
    class y extends Error {
    }
    class b extends Error {
        constructor(e) {
            super(),
            this.code = "ENOENT",
            this.name = "PageNotFoundError",
            this.message = `Cannot find module for page: ${e}`
        }
    }
    class v extends Error {
        constructor(e, t) {
            super(),
            this.message = `Failed to load static file for page: ${e} ${t}`
        }
    }
    class w extends Error {
        constructor() {
            super(),
            this.code = "ENOENT",
            this.message = "Cannot find the middleware module"
        }
    }
    function j(e) {
        return JSON.stringify({
            message: e.message,
            stack: e.stack
        })
    }
}
, 73668, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function() {
            return s
        }
    });
    let a = e.r(18967)
      , n = e.r(52817);
    function s(e) {
        if (!(0,
        a.isAbsoluteUrl)(e))
            return !0;
        try {
            let t = (0,
            a.getLocationOrigin)()
              , r = new URL(e,t);
            return r.origin === t && (0,
            n.hasBasePath)(r.pathname)
        } catch (e) {
            return !1
        }
    }
}
, 84508, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "errorOnce", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let a = e => {}
}
, 22016, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        default: function() {
            return g
        },
        useLinkStatus: function() {
            return b
        }
    };
    for (var n in a)
        Object.defineProperty(r, n, {
            enumerable: !0,
            get: a[n]
        });
    let s = e.r(90809)
      , l = e.r(43476)
      , o = s._(e.r(71645))
      , i = e.r(95057)
      , c = e.r(8372)
      , u = e.r(18581)
      , d = e.r(18967)
      , m = e.r(5550);
    e.r(33525);
    let h = e.r(91949)
      , f = e.r(73668)
      , x = e.r(9396);
    function p(e) {
        return "string" == typeof e ? e : (0,
        i.formatUrl)(e)
    }
    function g(t) {
        var r;
        let a, n, s, [i,g] = (0,
        o.useOptimistic)(h.IDLE_LINK_STATUS), b = (0,
        o.useRef)(null), {href: v, as: w, children: j, prefetch: N=null, passHref: _, replace: k, shallow: S, scroll: E, onClick: C, onMouseEnter: P, onTouchStart: L, legacyBehavior: M=!1, onNavigate: O, ref: T, unstable_dynamicOnHover: A, ...D} = t;
        a = j,
        M && ("string" == typeof a || "number" == typeof a) && (a = (0,
        l.jsx)("a", {
            children: a
        }));
        let R = o.default.useContext(c.AppRouterContext)
          , I = !1 !== N
          , U = !1 !== N ? null === (r = N) || "auto" === r ? x.FetchStrategy.PPR : x.FetchStrategy.Full : x.FetchStrategy.PPR
          , {href: q, as: $} = o.default.useMemo( () => {
            let e = p(v);
            return {
                href: e,
                as: w ? p(w) : e
            }
        }
        , [v, w]);
        if (M) {
            if (a?.$$typeof === Symbol.for("react.lazy"))
                throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
                    value: "E863",
                    enumerable: !1,
                    configurable: !0
                });
            n = o.default.Children.only(a)
        }
        let B = M ? n && "object" == typeof n && n.ref : T
          , F = o.default.useCallback(e => (null !== R && (b.current = (0,
        h.mountLinkInstance)(e, q, R, U, I, g)),
        () => {
            b.current && ((0,
            h.unmountLinkForCurrentNavigation)(b.current),
            b.current = null),
            (0,
            h.unmountPrefetchableInstance)(e)
        }
        ), [I, q, R, U, g])
          , z = {
            ref: (0,
            u.useMergedRef)(F, B),
            onClick(t) {
                M || "function" != typeof C || C(t),
                M && n.props && "function" == typeof n.props.onClick && n.props.onClick(t),
                !R || t.defaultPrevented || function(t, r, a, n, s, l, i) {
                    if ("undefined" != typeof window) {
                        let c, {nodeName: u} = t.currentTarget;
                        if ("A" === u.toUpperCase() && ((c = t.currentTarget.getAttribute("target")) && "_self" !== c || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download"))
                            return;
                        if (!(0,
                        f.isLocalURL)(r)) {
                            s && (t.preventDefault(),
                            location.replace(r));
                            return
                        }
                        if (t.preventDefault(),
                        i) {
                            let e = !1;
                            if (i({
                                preventDefault: () => {
                                    e = !0
                                }
                            }),
                            e)
                                return
                        }
                        let {dispatchNavigateAction: d} = e.r(99781);
                        o.default.startTransition( () => {
                            d(a || r, s ? "replace" : "push", l ?? !0, n.current)
                        }
                        )
                    }
                }(t, q, $, b, k, E, O)
            },
            onMouseEnter(e) {
                M || "function" != typeof P || P(e),
                M && n.props && "function" == typeof n.props.onMouseEnter && n.props.onMouseEnter(e),
                R && I && (0,
                h.onNavigationIntent)(e.currentTarget, !0 === A)
            },
            onTouchStart: function(e) {
                M || "function" != typeof L || L(e),
                M && n.props && "function" == typeof n.props.onTouchStart && n.props.onTouchStart(e),
                R && I && (0,
                h.onNavigationIntent)(e.currentTarget, !0 === A)
            }
        };
        return (0,
        d.isAbsoluteUrl)($) ? z.href = $ : M && !_ && ("a" !== n.type || "href" in n.props) || (z.href = (0,
        m.addBasePath)($)),
        s = M ? o.default.cloneElement(n, z) : (0,
        l.jsx)("a", {
            ...D,
            ...z,
            children: a
        }),
        (0,
        l.jsx)(y.Provider, {
            value: i,
            children: s
        })
    }
    e.r(84508);
    let y = (0,
    o.createContext)(h.IDLE_LINK_STATUS)
      , b = () => (0,
    o.useContext)(y);
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }),
    Object.assign(r.default, r),
    t.exports = r.default)
}
, 79474, (e, t, r) => {
    "use strict";
    var a = e.r(71645).__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    r.c = function(e) {
        return a.H.useMemoCache(e)
    }
}
, 932, (e, t, r) => {
    "use strict";
    t.exports = e.r(79474)
}
, 75254, e => {
    "use strict";
    var t = e.i(71645);
    let r = e => {
        let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, r) => r ? r.toUpperCase() : t.toLowerCase());
        return t.charAt(0).toUpperCase() + t.slice(1)
    }
      , a = (...e) => e.filter( (e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t).join(" ").trim();
    var n = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round"
    };
    let s = (0,
    t.forwardRef)( ({color: e="currentColor", size: r=24, strokeWidth: s=2, absoluteStrokeWidth: l, className: o="", children: i, iconNode: c, ...u}, d) => (0,
    t.createElement)("svg", {
        ref: d,
        ...n,
        width: r,
        height: r,
        stroke: e,
        strokeWidth: l ? 24 * Number(s) / Number(r) : s,
        className: a("lucide", o),
        ...!i && !(e => {
            for (let t in e)
                if (t.startsWith("aria-") || "role" === t || "title" === t)
                    return !0
        }
        )(u) && {
            "aria-hidden": "true"
        },
        ...u
    }, [...c.map( ([e,r]) => (0,
    t.createElement)(e, r)), ...Array.isArray(i) ? i : [i]]))
      , l = (e, n) => {
        let l = (0,
        t.forwardRef)( ({className: l, ...o}, i) => (0,
        t.createElement)(s, {
            ref: i,
            iconNode: n,
            className: a(`lucide-${r(e).replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`, `lucide-${e}`, l),
            ...o
        }));
        return l.displayName = r(e),
        l
    }
    ;
    e.s(["default", () => l], 75254)
}
, 70119, 92163, 39312, 90597, e => {
    "use strict";
    var t = e.i(43476)
      , r = e.i(932)
      , a = e.i(22016)
      , n = e.i(75254);
    let s = (0,
    n.default)("github", [["path", {
        d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
        key: "tonef"
    }], ["path", {
        d: "M9 18c-4.51 2-5-2-7-2",
        key: "9comsn"
    }]])
      , l = (0,
    n.default)("gamepad-2", [["line", {
        x1: "6",
        x2: "10",
        y1: "11",
        y2: "11",
        key: "1gktln"
    }], ["line", {
        x1: "8",
        x2: "8",
        y1: "9",
        y2: "13",
        key: "qnk9ow"
    }], ["line", {
        x1: "15",
        x2: "15.01",
        y1: "12",
        y2: "12",
        key: "krot7o"
    }], ["line", {
        x1: "18",
        x2: "18.01",
        y1: "10",
        y2: "10",
        key: "1lcuu1"
    }], ["path", {
        d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",
        key: "mfqc10"
    }]]);
    e.s(["Gamepad2", () => l], 92163);
    let o = (0,
    n.default)("zap", [["path", {
        d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
        key: "1xq2db"
    }]]);
    e.s(["Zap", () => o], 39312);
    let i = (0,
    n.default)("menu", [["path", {
        d: "M4 5h16",
        key: "1tepv9"
    }], ["path", {
        d: "M4 12h16",
        key: "1lakjw"
    }], ["path", {
        d: "M4 19h16",
        key: "1djgab"
    }]])
      , c = (0,
    n.default)("heart", [["path", {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
        key: "mvr1a0"
    }]]);
    e.s(["Heart", () => c], 90597);
    var u = e.i(71645);
    function d() {
        let e, n, d, f, x, p, g, y, b, v, w, j, N, _, k, S, E, C, P, L = (0,
        r.c)(26), [M,O] = (0,
        u.useState)(!1), [T,A] = (0,
        u.useState)(288142);
        L[0] === Symbol.for("react.memo_cache_sentinel") ? (e = () => {
            let e = () => O(window.scrollY > 20);
            return window.addEventListener("scroll", e),
            () => window.removeEventListener("scroll", e)
        }
        ,
        n = [],
        L[0] = e,
        L[1] = n) : (e = L[0],
        n = L[1]),
        (0,
        u.useEffect)(e, n),
        L[2] === Symbol.for("react.memo_cache_sentinel") ? (d = () => {
            let e = setInterval( () => {
                A(h)
            }
            , 5e3);
            return () => clearInterval(e)
        }
        ,
        f = [],
        L[2] = d,
        L[3] = f) : (d = L[2],
        f = L[3]),
        (0,
        u.useEffect)(d, f);
        let D = `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${M ? "bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/50 py-3" : "bg-transparent py-5"}`;
        return L[4] === Symbol.for("react.memo_cache_sentinel") ? (x = (0,
        t.jsxs)(a.default, {
            href: "/",
            className: "flex items-center gap-3 group",
            children: [(0,
            t.jsx)("div", {
                className: "relative",
                children: (0,
                t.jsx)("div", {
                    className: "w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center border border-cyan-500/20 group-hover:border-cyan-500/50 transition-all group-hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]",
                    children: (0,
                    t.jsx)(l, {
                        className: "w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors"
                    })
                })
            }), (0,
            t.jsx)("span", {
                className: "text-xl font-bold text-white tracking-tight font-heading group-hover:text-cyan-100 transition-colors",
                children: "DexLua"
            })]
        }),
        L[4] = x) : x = L[4],
        L[5] === Symbol.for("react.memo_cache_sentinel") ? (p = ["Guide", "FAQ", "Changelog"].map(m),
        L[5] = p) : p = L[5],
        L[6] === Symbol.for("react.memo_cache_sentinel") ? (g = (0,
        t.jsxs)(a.default, {
            href: "/favorites",
            className: "px-4 py-2 text-sm text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-all flex items-center gap-1.5",
            children: [(0,
            t.jsx)(c, {
                className: "w-4 h-4"
            }), "Favorites"]
        }),
        L[6] = g) : g = L[6],
        L[7] === Symbol.for("react.memo_cache_sentinel") ? (y = (0,
        t.jsxs)("nav", {
            className: "hidden md:flex items-center gap-1",
            children: [p, g, (0,
            t.jsxs)("a", {
                href: "https://github.com/dexpie/Dexlua",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "px-4 py-2 text-sm text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-all flex items-center gap-1.5",
                children: [(0,
                t.jsx)(s, {
                    className: "w-4 h-4"
                }), "GitHub"]
            })]
        }),
        L[7] = y) : y = L[7],
        L[8] === Symbol.for("react.memo_cache_sentinel") ? (b = (0,
        t.jsx)(o, {
            className: "w-4 h-4 text-cyan-400"
        }),
        L[8] = b) : b = L[8],
        L[9] !== T ? (v = T.toLocaleString(),
        L[9] = T,
        L[10] = v) : v = L[10],
        L[11] !== v ? (w = (0,
        t.jsx)("span", {
            className: "text-sm font-semibold text-white tabular-nums",
            children: v
        }),
        L[11] = v,
        L[12] = w) : w = L[12],
        L[13] === Symbol.for("react.memo_cache_sentinel") ? (j = (0,
        t.jsx)("span", {
            className: "text-xs text-slate-500",
            children: "keys"
        }),
        L[13] = j) : j = L[13],
        L[14] !== w ? (N = (0,
        t.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [b, w, j]
        }),
        L[14] = w,
        L[15] = N) : N = L[15],
        L[16] === Symbol.for("react.memo_cache_sentinel") ? (_ = (0,
        t.jsx)("div", {
            className: "w-px h-4 bg-slate-700"
        }),
        L[16] = _) : _ = L[16],
        L[17] === Symbol.for("react.memo_cache_sentinel") ? (k = (0,
        t.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [(0,
            t.jsxs)("span", {
                className: "relative flex h-2 w-2",
                children: [(0,
                t.jsx)("span", {
                    className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                }), (0,
                t.jsx)("span", {
                    className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500"
                })]
            }), (0,
            t.jsx)("span", {
                className: "text-sm text-emerald-400",
                children: "Live"
            })]
        }),
        L[17] = k) : k = L[17],
        L[18] !== N ? (S = (0,
        t.jsxs)("div", {
            className: "hidden sm:flex items-center gap-4 px-4 py-2 bg-white/[0.03] rounded-xl border border-white/[0.05]",
            children: [N, _, k]
        }),
        L[18] = N,
        L[19] = S) : S = L[19],
        L[20] === Symbol.for("react.memo_cache_sentinel") ? (E = (0,
        t.jsx)("button", {
            className: "md:hidden p-2 text-slate-400 hover:text-white",
            "aria-label": "Open menu",
            children: (0,
            t.jsx)(i, {
                className: "w-5 h-5"
            })
        }),
        L[20] = E) : E = L[20],
        L[21] !== S ? (C = (0,
        t.jsxs)("div", {
            className: "max-w-6xl mx-auto px-6 flex items-center justify-between",
            children: [x, y, (0,
            t.jsxs)("div", {
                className: "flex items-center gap-3",
                children: [S, E]
            })]
        }),
        L[21] = S,
        L[22] = C) : C = L[22],
        L[23] !== C || L[24] !== D ? (P = (0,
        t.jsx)("header", {
            className: D,
            children: C
        }),
        L[23] = C,
        L[24] = D,
        L[25] = P) : P = L[25],
        P
    }
    function m(e) {
        return (0,
        t.jsx)(a.default, {
            href: `/${e.toLowerCase()}`,
            className: "px-4 py-2 text-sm text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-all",
            children: e
        }, e)
    }
    function h(e) {
        return e + Math.floor(3 * Math.random())
    }
    e.s(["default", () => d], 70119)
}
, 52730, e => {
    "use strict";
    var t = e.i(43476)
      , r = e.i(71645);
    let a = (0,
    e.i(75254).default)("palette", [["path", {
        d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
        key: "e79jfc"
    }], ["circle", {
        cx: "13.5",
        cy: "6.5",
        r: ".5",
        fill: "currentColor",
        key: "1okk4w"
    }], ["circle", {
        cx: "17.5",
        cy: "10.5",
        r: ".5",
        fill: "currentColor",
        key: "f64h9f"
    }], ["circle", {
        cx: "6.5",
        cy: "12.5",
        r: ".5",
        fill: "currentColor",
        key: "qy21gx"
    }], ["circle", {
        cx: "8.5",
        cy: "7.5",
        r: ".5",
        fill: "currentColor",
        key: "fotxhn"
    }]])
      , n = [{
        name: "Cyan",
        color: "0 229 255",
        hex: "#00E5FF"
    }, {
        name: "Purple",
        color: "139 92 246",
        hex: "#8B5CF6"
    }, {
        name: "Emerald",
        color: "16 185 129",
        hex: "#10B981"
    }, {
        name: "Rose",
        color: "244 63 94",
        hex: "#F43F5E"
    }];
    function s() {
        let[e,s] = (0,
        r.useState)("Cyan");
        (0,
        r.useEffect)( () => {
            let e = localStorage.getItem("dexlua_theme");
            if (e) {
                let t = n.find(t => t.name === e);
                t && l(t)
            }
        }
        , []);
        let l = e => {
            document.documentElement.style.setProperty("--accent", e.color),
            "Cyan" === e.name && document.documentElement.style.setProperty("--accent-dark", "0 178 204"),
            "Purple" === e.name && document.documentElement.style.setProperty("--accent-dark", "124 58 237"),
            "Emerald" === e.name && document.documentElement.style.setProperty("--accent-dark", "5 150 105"),
            "Rose" === e.name && document.documentElement.style.setProperty("--accent-dark", "225 29 72"),
            localStorage.setItem("dexlua_theme", e.name),
            s(e.name)
        }
        ;
        return (0,
        t.jsxs)("div", {
            className: "flex items-center gap-3",
            children: [(0,
            t.jsxs)("div", {
                className: "flex items-center gap-2 text-slate-500 text-xs font-medium",
                children: [(0,
                t.jsx)(a, {
                    className: "w-3 h-3"
                }), (0,
                t.jsx)("span", {
                    children: "Theme"
                })]
            }), (0,
            t.jsx)("div", {
                className: "flex items-center gap-2",
                children: n.map(r => (0,
                t.jsx)("button", {
                    onClick: () => l(r),
                    title: r.name,
                    className: `w-4 h-4 rounded-full border transition-all ${e === r.name ? "scale-125 border-white shadow-[0_0_10px_rgba(255,255,255,0.5)]" : "border-transparent opacity-60 hover:opacity-100 hover:scale-110"}`,
                    style: {
                        backgroundColor: r.hex
                    }
                }, r.name))
            })]
        })
    }
    e.s(["default", () => s], 52730)
}
, 56691, 78917, e => {
    "use strict";
    var t = e.i(43476)
      , r = e.i(932)
      , a = e.i(92163)
      , n = e.i(75254);
    let s = (0,
    n.default)("external-link", [["path", {
        d: "M15 3h6v6",
        key: "1q9fwt"
    }], ["path", {
        d: "M10 14 21 3",
        key: "gplh6r"
    }], ["path", {
        d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
        key: "a6xqqp"
    }]]);
    e.s(["ExternalLink", () => s], 78917);
    let l = (0,
    n.default)("activity", [["path", {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse"
    }]]);
    var o = e.i(22016)
      , i = e.i(52730);
    function c() {
        let e, n, c, u, d, m, h, f, x, p, g, y, b, v, w, j, N, _, k, S, E, C, P = (0,
        r.c)(22);
        return P[0] === Symbol.for("react.memo_cache_sentinel") ? (e = (0,
        t.jsx)("div", {
            className: "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"
        }),
        P[0] = e) : e = P[0],
        P[1] === Symbol.for("react.memo_cache_sentinel") ? (n = (0,
        t.jsx)("div", {
            className: "w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center border border-cyan-500/20",
            children: (0,
            t.jsx)(a.Gamepad2, {
                className: "w-5 h-5 text-cyan-400"
            })
        }),
        P[1] = n) : n = P[1],
        P[2] === Symbol.for("react.memo_cache_sentinel") ? (c = (0,
        t.jsxs)("div", {
            className: "flex items-center gap-4",
            children: [n, (0,
            t.jsxs)("div", {
                className: "flex flex-col",
                children: [(0,
                t.jsx)("span", {
                    className: "text-xl font-bold text-white font-heading tracking-tight",
                    children: "DexLua"
                }), (0,
                t.jsx)("span", {
                    className: "text-[10px] text-cyan-400 font-mono tracking-widest uppercase",
                    children: "System Online"
                })]
            })]
        }),
        P[2] = c) : c = P[2],
        P[3] === Symbol.for("react.memo_cache_sentinel") ? (u = (0,
        t.jsxs)("div", {
            className: "relative flex h-2 w-2",
            children: [(0,
            t.jsx)("span", {
                className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
            }), (0,
            t.jsx)("span", {
                className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500"
            })]
        }),
        P[3] = u) : u = P[3],
        P[4] === Symbol.for("react.memo_cache_sentinel") ? (d = (0,
        t.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [u, (0,
            t.jsxs)("span", {
                className: "text-xs font-mono text-slate-400 uppercase tracking-wider",
                children: ["Gateway: ", (0,
                t.jsx)("span", {
                    className: "text-emerald-400",
                    children: "Connected"
                })]
            })]
        }),
        m = (0,
        t.jsx)("div", {
            className: "w-px h-3 bg-white/10"
        }),
        P[4] = d,
        P[5] = m) : (d = P[4],
        m = P[5]),
        P[6] === Symbol.for("react.memo_cache_sentinel") ? (h = (0,
        t.jsx)(l, {
            className: "w-3 h-3 text-cyan-400"
        }),
        P[6] = h) : h = P[6],
        P[7] === Symbol.for("react.memo_cache_sentinel") ? (f = (0,
        t.jsxs)("div", {
            className: "flex flex-col md:flex-row items-center justify-between gap-6 mb-12",
            children: [c, (0,
            t.jsxs)("div", {
                className: "flex items-center gap-6 px-6 py-3 bg-[#0f111a] border border-white/5 rounded-full",
                children: [d, m, (0,
                t.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [h, (0,
                    t.jsxs)("span", {
                        className: "text-xs font-mono text-slate-400 uppercase tracking-wider",
                        children: ["Latency: ", (0,
                        t.jsx)("span", {
                            className: "text-cyan-400",
                            children: "24ms"
                        })]
                    })]
                })]
            })]
        }),
        P[7] = f) : f = P[7],
        P[8] === Symbol.for("react.memo_cache_sentinel") ? (x = (0,
        t.jsx)("h4", {
            className: "text-xs font-bold text-cyan-500 uppercase tracking-widest font-mono mb-2",
            children: "[01] POPULAR_INDEX"
        }),
        P[8] = x) : x = P[8],
        P[9] === Symbol.for("react.memo_cache_sentinel") ? (p = (0,
        t.jsxs)(o.default, {
            href: "/game/2358720",
            className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300 flex items-center gap-2 group",
            children: [(0,
            t.jsx)("span", {
                className: "w-1 h-1 bg-slate-700 rounded-full group-hover:bg-cyan-400 transition-colors"
            }), "Black Myth: Wukong"]
        }),
        P[9] = p) : p = P[9],
        P[10] === Symbol.for("react.memo_cache_sentinel") ? (g = (0,
        t.jsxs)(o.default, {
            href: "/game/1245620",
            className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300 flex items-center gap-2 group",
            children: [(0,
            t.jsx)("span", {
                className: "w-1 h-1 bg-slate-700 rounded-full group-hover:bg-cyan-400 transition-colors"
            }), "Elden Ring"]
        }),
        P[10] = g) : g = P[10],
        P[11] === Symbol.for("react.memo_cache_sentinel") ? (y = (0,
        t.jsxs)(o.default, {
            href: "/game/1091500",
            className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300 flex items-center gap-2 group",
            children: [(0,
            t.jsx)("span", {
                className: "w-1 h-1 bg-slate-700 rounded-full group-hover:bg-cyan-400 transition-colors"
            }), "Cyberpunk 2077"]
        }),
        P[11] = y) : y = P[11],
        P[12] === Symbol.for("react.memo_cache_sentinel") ? (b = (0,
        t.jsxs)("div", {
            className: "flex flex-col gap-4",
            children: [x, p, g, y, (0,
            t.jsxs)(o.default, {
                href: "/game/1172470",
                className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300 flex items-center gap-2 group",
                children: [(0,
                t.jsx)("span", {
                    className: "w-1 h-1 bg-slate-700 rounded-full group-hover:bg-cyan-400 transition-colors"
                }), "Apex Legends"]
            })]
        }),
        P[12] = b) : b = P[12],
        P[13] === Symbol.for("react.memo_cache_sentinel") ? (v = (0,
        t.jsxs)("div", {
            className: "flex flex-col gap-4",
            children: [(0,
            t.jsx)("h4", {
                className: "text-xs font-bold text-cyan-500 uppercase tracking-widest font-mono mb-2",
                children: "[02] KNOWLEDGE_BASE"
            }), (0,
            t.jsx)(o.default, {
                href: "/faq",
                className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                children: "Lua Script Execution"
            }), (0,
            t.jsx)(o.default, {
                href: "/guide",
                className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                children: "Manifest Unlock Protocol"
            }), (0,
            t.jsx)(o.default, {
                href: "https://github.com/dexpie/Dexlua",
                className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                children: "Source Code Repository"
            }), (0,
            t.jsx)(o.default, {
                href: "/changelog",
                className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                children: "System Logs"
            })]
        }),
        P[13] = v) : v = P[13],
        P[14] === Symbol.for("react.memo_cache_sentinel") ? (w = (0,
        t.jsxs)("div", {
            className: "flex flex-col gap-4",
            children: [(0,
            t.jsx)("h4", {
                className: "text-xs font-bold text-cyan-500 uppercase tracking-widest font-mono mb-2",
                children: "[03] RESOURCES"
            }), (0,
            t.jsx)(o.default, {
                href: "/faq#denuvo",
                className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                children: "Denuvo Status"
            }), (0,
            t.jsx)(o.default, {
                href: "/faq#dlc",
                className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                children: "DLC Integation"
            }), (0,
            t.jsx)(o.default, {
                href: "#",
                className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                children: "SteamDB Link"
            }), (0,
            t.jsx)(o.default, {
                href: "/api/game",
                className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                children: "Public API Access"
            })]
        }),
        P[14] = w) : w = P[14],
        P[15] === Symbol.for("react.memo_cache_sentinel") ? (j = (0,
        t.jsxs)("div", {
            className: "grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-b border-white/[0.04]",
            children: [b, v, w, (0,
            t.jsxs)("div", {
                className: "flex flex-col gap-4",
                children: [(0,
                t.jsx)("h4", {
                    className: "text-xs font-bold text-cyan-500 uppercase tracking-widest font-mono mb-2",
                    children: "[04] PROTOCOLS"
                }), (0,
                t.jsx)(o.default, {
                    href: "/takedown",
                    className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                    children: "DMCA Takedown"
                }), (0,
                t.jsx)(o.default, {
                    href: "/privacy",
                    className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                    children: "Privacy Policy"
                }), (0,
                t.jsx)(o.default, {
                    href: "/terms",
                    className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                    children: "Terms of Service"
                }), (0,
                t.jsx)(o.default, {
                    href: "/about",
                    className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300",
                    children: "About System"
                })]
            })]
        }),
        P[15] = j) : j = P[15],
        P[16] === Symbol.for("react.memo_cache_sentinel") ? (N = (0,
        t.jsx)(i.default, {}),
        _ = (0,
        t.jsx)("span", {
            className: "w-px h-4 bg-white/10 hidden md:block"
        }),
        P[16] = N,
        P[17] = _) : (N = P[16],
        _ = P[17]),
        P[18] === Symbol.for("react.memo_cache_sentinel") ? (k = (0,
        t.jsxs)("div", {
            className: "flex items-center gap-6",
            children: [N, _, (0,
            t.jsxs)("p", {
                className: "text-xs text-slate-600 flex items-center gap-1.5 font-mono",
                children: [(0,
                t.jsx)("span", {
                    className: "text-cyan-500",
                    children: "INITIATED_BY"
                }), " COMMUNITY"]
            })]
        }),
        P[18] = k) : k = P[18],
        P[19] === Symbol.for("react.memo_cache_sentinel") ? (S = (0,
        t.jsx)("span", {
            children: "VERSION: 2.0.4"
        }),
        E = (0,
        t.jsx)("span", {
            className: "w-1 h-1 bg-slate-700 rounded-full"
        }),
        P[19] = S,
        P[20] = E) : (S = P[19],
        E = P[20]),
        P[21] === Symbol.for("react.memo_cache_sentinel") ? (C = (0,
        t.jsxs)("footer", {
            className: "w-full py-12 border-t border-white/[0.04] relative overflow-hidden",
            children: [e, (0,
            t.jsxs)("div", {
                className: "max-w-7xl mx-auto px-6 relative z-10 transition-colors",
                children: [f, j, (0,
                t.jsxs)("div", {
                    className: "flex flex-col md:flex-row items-center justify-between gap-4 pt-8",
                    children: [k, (0,
                    t.jsxs)("div", {
                        className: "flex items-center gap-4 text-xs text-slate-600 font-mono",
                        children: [S, E, (0,
                        t.jsxs)("a", {
                            href: "https://github.com/SteamAutoCracks/ManifestHub",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "flex items-center gap-1 hover:text-cyan-400 transition-colors",
                            children: ["POWERED_BY: MANIFESTHUB", (0,
                            t.jsx)(s, {
                                className: "w-3 h-3"
                            })]
                        })]
                    })]
                })]
            })]
        }),
        P[21] = C) : C = P[21],
        C
    }
    e.s(["default", () => c], 56691)
}
, 18566, (e, t, r) => {
    t.exports = e.r(76562)
}
, 68054, 40206, e => {
    "use strict";
    var t = e.i(75254);
    let r = (0,
    t.default)("terminal", [["path", {
        d: "M12 19h8",
        key: "baeox8"
    }], ["path", {
        d: "m4 17 6-6-6-6",
        key: "1yngyt"
    }]]);
    e.s(["Terminal", () => r], 68054);
    var a = e.i(43476)
      , n = e.i(932)
      , s = e.i(22016)
      , l = e.i(18566);
    let o = (0,
    t.default)("chevron-right", [["path", {
        d: "m9 18 6-6-6-6",
        key: "mthhwq"
    }]])
      , i = (0,
    t.default)("house", [["path", {
        d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
        key: "5wwlr5"
    }], ["path", {
        d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
        key: "r6nss1"
    }]]);
    function c(e) {
        let t, r = (0,
        n.c)(4), {title: c} = e, u = (0,
        l.usePathname)();
        if (r[0] !== u || r[1] !== c) {
            let e, n = u.split("/").filter(Boolean);
            r[3] === Symbol.for("react.memo_cache_sentinel") ? (e = (0,
            a.jsxs)(s.default, {
                href: "/",
                className: "hover:text-white transition-colors flex items-center gap-1",
                children: [(0,
                a.jsx)(i, {
                    className: "w-3.5 h-3.5"
                }), (0,
                a.jsx)("span", {
                    children: "Home"
                })]
            }),
            r[3] = e) : e = r[3],
            t = (0,
            a.jsxs)("nav", {
                "aria-label": "Breadcrumb",
                className: "flex items-center space-x-2 text-sm text-slate-500 mb-6",
                children: [e, n.map( (e, t) => {
                    let r = `/${n.slice(0, t + 1).join("/")}`
                      , l = t === n.length - 1
                      , i = l && c ? c : e.charAt(0).toUpperCase() + e.slice(1);
                    return (0,
                    a.jsxs)("div", {
                        className: "flex items-center space-x-2",
                        children: [(0,
                        a.jsx)(o, {
                            className: "w-3.5 h-3.5 text-slate-600"
                        }), l ? (0,
                        a.jsx)("span", {
                            className: "text-white font-medium line-clamp-1 max-w-[200px]",
                            "aria-current": "page",
                            children: i
                        }) : (0,
                        a.jsx)(s.default, {
                            href: r,
                            className: "hover:text-white transition-colors",
                            children: i
                        })]
                    }, e)
                }
                )]
            }),
            r[0] = u,
            r[1] = c,
            r[2] = t
        } else
            t = r[2];
        return t
    }
    e.s(["default", () => c], 40206)
}
, 64659, e => {
    "use strict";
    let t = (0,
    e.i(75254).default)("chevron-down", [["path", {
        d: "m6 9 6 6 6-6",
        key: "qrunsl"
    }]]);
    e.s(["ChevronDown", () => t], 64659)
}
, 30229, e => {
    "use strict";
    var t = e.i(43476)
      , r = e.i(932)
      , a = e.i(70119)
      , n = e.i(56691)
      , s = e.i(74875)
      , l = e.i(64659);
    let o = (0,
    e.i(75254).default)("book-open", [["path", {
        d: "M12 7v14",
        key: "1akyts"
    }], ["path", {
        d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
        key: "ruj8y"
    }]]);
    var i = e.i(68054)
      , c = e.i(71645)
      , u = e.i(7670)
      , d = e.i(19056);
    function m(...e) {
        return (0,
        d.twMerge)((0,
        u.clsx)(e))
    }
    var h = e.i(40206);
    let f = [{
        category: "Getting Started",
        icon: (0,
        t.jsx)(o, {
            className: "w-5 h-5 text-sky-400"
        }),
        items: [{
            q: "What is a Steam Manifest Unlocker?",
            a: "A **Steam Manifest Unlocker** is a tool that allows you to download specific game versions (depots) directly from Steam's servers without owning the license. DexLua acts as a bridge, generating the specific **Lua script** required by tools like SteamTools or GreenLuma to authorize these downloads."
        }, {
            q: "How to use the generate Lua script?",
            a: "1. **Download SteamTools** from its official repository.\n2. Open DexLua and search for your game.\n3. Click **Download Script** to get the `.lua` file.\n4. Place the file into your SteamTools `scripts` folder.\n5. Restart Steam. The game should now appear in your library ready to download."
        }, {
            q: "Is it safe to use DexLua?",
            a: "Yes. DexLua is a **read-only generator**. We do not modify your Steam client, inject DLLs, or host pirated files. We simply provide the public *manifest IDs* and *decryption keys* that are already available on the steam database. However, using any unlocker carries a theoretical risk, so we recommend using an alt account."
        }]
    }, {
        category: "Technical & Troubleshooting",
        icon: (0,
        t.jsx)(i.Terminal, {
            className: "w-5 h-5 text-purple-400"
        }),
        items: [{
            q: "Game download stuck or 'No License' error?",
            a: "This usually happens if the **Manifest ID** is outdated or if you don't have the correct unlocking tool running. \n- Ensure **SteamTools** service is active.\n- Check if the game requires a VPN (some region-locked depots).\n- Verify that the generated Lua script matches the AppID of the game."
        }, {
            q: "Does DexLua unlock DLCs?",
            a: "Yes! Our scripts automatically include all registered **DLC AppIDs** for the base game. When you load the script, Steam will recognize not just the game, but also all available expanded content, soundtracks, and season passes."
        }, {
            q: "What about Denuvo games?",
            a: "**Denuvo** is a third-party DRM that runs *on top* of Steam. While DexLua can help you *download* the game files (the manifest), you cannot *play* Denuvo-protected games without a specific crack or 'token'. Popular games like [Black Myth: Wukong](/game/2358720) have been cracked, while others like [Elden Ring](/game/1245620) never had Denuvo. Use our **OnlineFix** detector on the game page to check if a workaround exists."
        }]
    }];
    function x() {
        let e, o, i, u, d, x, g, y, b, v, w, j, N, _ = (0,
        r.c)(21), [k,S] = (0,
        c.useState)("Getting Started"), [E,C] = (0,
        c.useState)(null);
        if (_[0] === Symbol.for("react.memo_cache_sentinel")) {
            let r = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: f.flatMap(p)
            };
            e = "min-h-screen bg-[#02040a] text-white flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200",
            o = (0,
            t.jsx)("script", {
                type: "application/ld+json",
                dangerouslySetInnerHTML: {
                    __html: JSON.stringify(r)
                }
            }),
            i = (0,
            t.jsx)(a.default, {}),
            _[0] = e,
            _[1] = o,
            _[2] = i
        } else
            e = _[0],
            o = _[1],
            i = _[2];
        return _[3] === Symbol.for("react.memo_cache_sentinel") ? (u = (0,
        t.jsx)(h.default, {}),
        _[3] = u) : u = _[3],
        _[4] === Symbol.for("react.memo_cache_sentinel") ? (d = (0,
        t.jsxs)("div", {
            className: "inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6",
            children: [(0,
            t.jsx)(s.HelpCircle, {
                className: "w-4 h-4 text-sky-400"
            }), (0,
            t.jsx)("span", {
                className: "text-xs font-bold text-sky-100 uppercase tracking-widest",
                children: "Knowledge Base"
            })]
        }),
        _[4] = d) : d = _[4],
        _[5] === Symbol.for("react.memo_cache_sentinel") ? (x = (0,
        t.jsxs)("div", {
            className: "mb-16 text-center max-w-2xl mx-auto",
            children: [d, (0,
            t.jsxs)("h1", {
                className: "text-4xl md:text-6xl font-black mb-6 tracking-tight text-white leading-[1.1]",
                children: ["SteamTools ", (0,
                t.jsx)("br", {}), (0,
                t.jsx)("span", {
                    className: "text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400",
                    children: "Mastery Guide"
                })]
            }), (0,
            t.jsx)("p", {
                className: "text-slate-400 text-lg leading-relaxed",
                children: "Learn how to master the **Steam Manifest**, generate Lua scripts, and unlock your full potential library."
            })]
        }),
        _[5] = x) : x = _[5],
        _[6] !== k ? (g = f.map(e => (0,
        t.jsxs)("button", {
            onClick: () => S(e.category),
            className: m("w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 text-left group", k === e.category ? "bg-white/10 border-sky-500/50 shadow-lg shadow-sky-900/20" : "bg-white/5 border-white/5 hover:bg-white/[0.07] hover:border-white/10"),
            children: [(0,
            t.jsx)("div", {
                className: m("p-2 rounded-lg transition-colors", k === e.category ? "bg-sky-500/20" : "bg-black/20 group-hover:bg-black/40"),
                children: e.icon
            }), (0,
            t.jsx)("span", {
                className: m("font-bold transition-colors", k === e.category ? "text-white" : "text-slate-400 group-hover:text-slate-200"),
                children: e.category
            })]
        }, e.category)),
        _[6] = k,
        _[7] = g) : g = _[7],
        _[8] !== g ? (y = (0,
        t.jsx)("div", {
            className: "lg:col-span-1 space-y-4",
            children: g
        }),
        _[8] = g,
        _[9] = y) : y = _[9],
        _[10] !== k || _[11] !== E ? (b = f.find(e => e.category === k)?.items.map( (e, r) => (0,
        t.jsxs)("div", {
            className: m("bg-[#0f111a] border rounded-2xl overflow-hidden transition-all duration-300", E === e.q ? "border-sky-500/30 ring-1 ring-sky-500/20" : "border-white/5 hover:border-white/10"),
            children: [(0,
            t.jsxs)("button", {
                onClick: () => C(E === e.q ? null : e.q),
                className: "w-full flex items-start justify-between p-6 text-left gap-4",
                children: [(0,
                t.jsx)("span", {
                    className: m("font-bold text-lg leading-snug", E === e.q ? "text-sky-300" : "text-slate-200"),
                    children: e.q
                }), (0,
                t.jsx)("div", {
                    className: m("p-1 rounded-full transition-all duration-300 shrink-0 mt-0.5", E === e.q ? "bg-sky-500/20 text-sky-400 rotate-180" : "bg-white/5 text-slate-500"),
                    children: (0,
                    t.jsx)(l.ChevronDown, {
                        className: "w-5 h-5"
                    })
                })]
            }), (0,
            t.jsx)("div", {
                className: m("px-6 text-slate-400 transition-all duration-300 overflow-hidden leading-relaxed whitespace-pre-line", E === e.q ? "max-h-96 pb-8 opacity-100" : "max-h-0 opacity-0"),
                children: (0,
                t.jsx)("div", {
                    className: "pt-2 border-t border-white/5",
                    children: e.a
                })
            })]
        }, r)),
        _[10] = k,
        _[11] = E,
        _[12] = b) : b = _[12],
        _[13] !== b ? (v = (0,
        t.jsx)("div", {
            className: "lg:col-span-2 space-y-4",
            children: b
        }),
        _[13] = b,
        _[14] = v) : v = _[14],
        _[15] !== y || _[16] !== v ? (w = (0,
        t.jsxs)("div", {
            className: "flex-1 max-w-5xl mx-auto px-6 pt-32 pb-20 w-full animate-in fade-in slide-in-from-bottom-5 duration-700",
            children: [u, x, (0,
            t.jsxs)("div", {
                className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                children: [y, v]
            })]
        }),
        _[15] = y,
        _[16] = v,
        _[17] = w) : w = _[17],
        _[18] === Symbol.for("react.memo_cache_sentinel") ? (j = (0,
        t.jsx)(n.default, {}),
        _[18] = j) : j = _[18],
        _[19] !== w ? (N = (0,
        t.jsxs)("main", {
            className: e,
            children: [o, i, w, j]
        }),
        _[19] = w,
        _[20] = N) : N = _[20],
        N
    }
    function p(e) {
        return e.items.map(g)
    }
    function g(e) {
        return {
            "@type": "Question",
            name: e.q,
            acceptedAnswer: {
                "@type": "Answer",
                text: e.a
            }
        }
    }
    e.s(["default", () => x], 30229)
}
]);
