(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 33525, (e, t, r) => {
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
        let d = e.search || i && `?${i}` || "";
        return a && !a.endsWith(":") && (a += ":"),
        e.slashes || (!a || l.test(a)) && !1 !== c ? (c = "//" + (c || ""),
        n && "/" !== n[0] && (n = "/" + n)) : c || (c = ""),
        o && "#" !== o[0] && (o = "#" + o),
        d && "?" !== d[0] && (d = "?" + d),
        n = n.replace(/[?#]/g, encodeURIComponent),
        d = d.replace("#", "%23"),
        `${a}${c}${n}${d}${o}`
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
            return j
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
            return u
        },
        getLocationOrigin: function() {
            return c
        },
        getURL: function() {
            return d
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
            return N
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
    function d() {
        let {href: e} = window.location
          , t = c();
        return e.substring(t.length)
    }
    function u(e) {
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
            throw Object.defineProperty(Error(`"${u(e)}.getInitialProps()" should resolve to an object. But found "${a}" instead.`), "__NEXT_ERROR_CODE", {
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
    class j extends Error {
        constructor() {
            super(),
            this.code = "ENOENT",
            this.message = "Cannot find the middleware module"
        }
    }
    function N(e) {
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
      , d = e.r(18581)
      , u = e.r(18967)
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
        o.useRef)(null), {href: v, as: j, children: N, prefetch: w=null, passHref: _, replace: k, shallow: S, scroll: E, onClick: P, onMouseEnter: C, onTouchStart: O, legacyBehavior: A=!1, onNavigate: M, ref: L, unstable_dynamicOnHover: R, ...T} = t;
        a = N,
        A && ("string" == typeof a || "number" == typeof a) && (a = (0,
        l.jsx)("a", {
            children: a
        }));
        let I = o.default.useContext(c.AppRouterContext)
          , U = !1 !== w
          , $ = !1 !== w ? null === (r = w) || "auto" === r ? x.FetchStrategy.PPR : x.FetchStrategy.Full : x.FetchStrategy.PPR
          , {href: D, as: B} = o.default.useMemo( () => {
            let e = p(v);
            return {
                href: e,
                as: j ? p(j) : e
            }
        }
        , [v, j]);
        if (A) {
            if (a?.$$typeof === Symbol.for("react.lazy"))
                throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
                    value: "E863",
                    enumerable: !1,
                    configurable: !0
                });
            n = o.default.Children.only(a)
        }
        let F = A ? n && "object" == typeof n && n.ref : L
          , z = o.default.useCallback(e => (null !== I && (b.current = (0,
        h.mountLinkInstance)(e, D, I, $, U, g)),
        () => {
            b.current && ((0,
            h.unmountLinkForCurrentNavigation)(b.current),
            b.current = null),
            (0,
            h.unmountPrefetchableInstance)(e)
        }
        ), [U, D, I, $, g])
          , q = {
            ref: (0,
            d.useMergedRef)(z, F),
            onClick(t) {
                A || "function" != typeof P || P(t),
                A && n.props && "function" == typeof n.props.onClick && n.props.onClick(t),
                !I || t.defaultPrevented || function(t, r, a, n, s, l, i) {
                    if ("undefined" != typeof window) {
                        let c, {nodeName: d} = t.currentTarget;
                        if ("A" === d.toUpperCase() && ((c = t.currentTarget.getAttribute("target")) && "_self" !== c || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download"))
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
                        let {dispatchNavigateAction: u} = e.r(99781);
                        o.default.startTransition( () => {
                            u(a || r, s ? "replace" : "push", l ?? !0, n.current)
                        }
                        )
                    }
                }(t, D, B, b, k, E, M)
            },
            onMouseEnter(e) {
                A || "function" != typeof C || C(e),
                A && n.props && "function" == typeof n.props.onMouseEnter && n.props.onMouseEnter(e),
                I && U && (0,
                h.onNavigationIntent)(e.currentTarget, !0 === R)
            },
            onTouchStart: function(e) {
                A || "function" != typeof O || O(e),
                A && n.props && "function" == typeof n.props.onTouchStart && n.props.onTouchStart(e),
                I && U && (0,
                h.onNavigationIntent)(e.currentTarget, !0 === R)
            }
        };
        return (0,
        u.isAbsoluteUrl)(B) ? q.href = B : A && !_ && ("a" !== n.type || "href" in n.props) || (q.href = (0,
        m.addBasePath)(B)),
        s = A ? o.default.cloneElement(n, q) : (0,
        l.jsx)("a", {
            ...T,
            ...q,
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
    t.forwardRef)( ({color: e="currentColor", size: r=24, strokeWidth: s=2, absoluteStrokeWidth: l, className: o="", children: i, iconNode: c, ...d}, u) => (0,
    t.createElement)("svg", {
        ref: u,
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
        )(d) && {
            "aria-hidden": "true"
        },
        ...d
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
    var d = e.i(71645);
    function u() {
        let e, n, u, f, x, p, g, y, b, v, j, N, w, _, k, S, E, P, C, O = (0,
        r.c)(26), [A,M] = (0,
        d.useState)(!1), [L,R] = (0,
        d.useState)(288142);
        O[0] === Symbol.for("react.memo_cache_sentinel") ? (e = () => {
            let e = () => M(window.scrollY > 20);
            return window.addEventListener("scroll", e),
            () => window.removeEventListener("scroll", e)
        }
        ,
        n = [],
        O[0] = e,
        O[1] = n) : (e = O[0],
        n = O[1]),
        (0,
        d.useEffect)(e, n),
        O[2] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
            let e = setInterval( () => {
                R(h)
            }
            , 5e3);
            return () => clearInterval(e)
        }
        ,
        f = [],
        O[2] = u,
        O[3] = f) : (u = O[2],
        f = O[3]),
        (0,
        d.useEffect)(u, f);
        let T = `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${A ? "bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/50 py-3" : "bg-transparent py-5"}`;
        return O[4] === Symbol.for("react.memo_cache_sentinel") ? (x = (0,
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
        O[4] = x) : x = O[4],
        O[5] === Symbol.for("react.memo_cache_sentinel") ? (p = ["Guide", "FAQ", "Changelog"].map(m),
        O[5] = p) : p = O[5],
        O[6] === Symbol.for("react.memo_cache_sentinel") ? (g = (0,
        t.jsxs)(a.default, {
            href: "/favorites",
            className: "px-4 py-2 text-sm text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-all flex items-center gap-1.5",
            children: [(0,
            t.jsx)(c, {
                className: "w-4 h-4"
            }), "Favorites"]
        }),
        O[6] = g) : g = O[6],
        O[7] === Symbol.for("react.memo_cache_sentinel") ? (y = (0,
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
        O[7] = y) : y = O[7],
        O[8] === Symbol.for("react.memo_cache_sentinel") ? (b = (0,
        t.jsx)(o, {
            className: "w-4 h-4 text-cyan-400"
        }),
        O[8] = b) : b = O[8],
        O[9] !== L ? (v = L.toLocaleString(),
        O[9] = L,
        O[10] = v) : v = O[10],
        O[11] !== v ? (j = (0,
        t.jsx)("span", {
            className: "text-sm font-semibold text-white tabular-nums",
            children: v
        }),
        O[11] = v,
        O[12] = j) : j = O[12],
        O[13] === Symbol.for("react.memo_cache_sentinel") ? (N = (0,
        t.jsx)("span", {
            className: "text-xs text-slate-500",
            children: "keys"
        }),
        O[13] = N) : N = O[13],
        O[14] !== j ? (w = (0,
        t.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [b, j, N]
        }),
        O[14] = j,
        O[15] = w) : w = O[15],
        O[16] === Symbol.for("react.memo_cache_sentinel") ? (_ = (0,
        t.jsx)("div", {
            className: "w-px h-4 bg-slate-700"
        }),
        O[16] = _) : _ = O[16],
        O[17] === Symbol.for("react.memo_cache_sentinel") ? (k = (0,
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
        O[17] = k) : k = O[17],
        O[18] !== w ? (S = (0,
        t.jsxs)("div", {
            className: "hidden sm:flex items-center gap-4 px-4 py-2 bg-white/[0.03] rounded-xl border border-white/[0.05]",
            children: [w, _, k]
        }),
        O[18] = w,
        O[19] = S) : S = O[19],
        O[20] === Symbol.for("react.memo_cache_sentinel") ? (E = (0,
        t.jsx)("button", {
            className: "md:hidden p-2 text-slate-400 hover:text-white",
            "aria-label": "Open menu",
            children: (0,
            t.jsx)(i, {
                className: "w-5 h-5"
            })
        }),
        O[20] = E) : E = O[20],
        O[21] !== S ? (P = (0,
        t.jsxs)("div", {
            className: "max-w-6xl mx-auto px-6 flex items-center justify-between",
            children: [x, y, (0,
            t.jsxs)("div", {
                className: "flex items-center gap-3",
                children: [S, E]
            })]
        }),
        O[21] = S,
        O[22] = P) : P = O[22],
        O[23] !== P || O[24] !== T ? (C = (0,
        t.jsx)("header", {
            className: T,
            children: P
        }),
        O[23] = P,
        O[24] = T,
        O[25] = C) : C = O[25],
        C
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
    e.s(["default", () => u], 70119)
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
        let e, n, c, d, u, m, h, f, x, p, g, y, b, v, j, N, w, _, k, S, E, P, C = (0,
        r.c)(22);
        return C[0] === Symbol.for("react.memo_cache_sentinel") ? (e = (0,
        t.jsx)("div", {
            className: "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"
        }),
        C[0] = e) : e = C[0],
        C[1] === Symbol.for("react.memo_cache_sentinel") ? (n = (0,
        t.jsx)("div", {
            className: "w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center border border-cyan-500/20",
            children: (0,
            t.jsx)(a.Gamepad2, {
                className: "w-5 h-5 text-cyan-400"
            })
        }),
        C[1] = n) : n = C[1],
        C[2] === Symbol.for("react.memo_cache_sentinel") ? (c = (0,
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
        C[2] = c) : c = C[2],
        C[3] === Symbol.for("react.memo_cache_sentinel") ? (d = (0,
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
        C[3] = d) : d = C[3],
        C[4] === Symbol.for("react.memo_cache_sentinel") ? (u = (0,
        t.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [d, (0,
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
        C[4] = u,
        C[5] = m) : (u = C[4],
        m = C[5]),
        C[6] === Symbol.for("react.memo_cache_sentinel") ? (h = (0,
        t.jsx)(l, {
            className: "w-3 h-3 text-cyan-400"
        }),
        C[6] = h) : h = C[6],
        C[7] === Symbol.for("react.memo_cache_sentinel") ? (f = (0,
        t.jsxs)("div", {
            className: "flex flex-col md:flex-row items-center justify-between gap-6 mb-12",
            children: [c, (0,
            t.jsxs)("div", {
                className: "flex items-center gap-6 px-6 py-3 bg-[#0f111a] border border-white/5 rounded-full",
                children: [u, m, (0,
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
        C[7] = f) : f = C[7],
        C[8] === Symbol.for("react.memo_cache_sentinel") ? (x = (0,
        t.jsx)("h4", {
            className: "text-xs font-bold text-cyan-500 uppercase tracking-widest font-mono mb-2",
            children: "[01] POPULAR_INDEX"
        }),
        C[8] = x) : x = C[8],
        C[9] === Symbol.for("react.memo_cache_sentinel") ? (p = (0,
        t.jsxs)(o.default, {
            href: "/game/2358720",
            className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300 flex items-center gap-2 group",
            children: [(0,
            t.jsx)("span", {
                className: "w-1 h-1 bg-slate-700 rounded-full group-hover:bg-cyan-400 transition-colors"
            }), "Black Myth: Wukong"]
        }),
        C[9] = p) : p = C[9],
        C[10] === Symbol.for("react.memo_cache_sentinel") ? (g = (0,
        t.jsxs)(o.default, {
            href: "/game/1245620",
            className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300 flex items-center gap-2 group",
            children: [(0,
            t.jsx)("span", {
                className: "w-1 h-1 bg-slate-700 rounded-full group-hover:bg-cyan-400 transition-colors"
            }), "Elden Ring"]
        }),
        C[10] = g) : g = C[10],
        C[11] === Symbol.for("react.memo_cache_sentinel") ? (y = (0,
        t.jsxs)(o.default, {
            href: "/game/1091500",
            className: "text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 duration-300 flex items-center gap-2 group",
            children: [(0,
            t.jsx)("span", {
                className: "w-1 h-1 bg-slate-700 rounded-full group-hover:bg-cyan-400 transition-colors"
            }), "Cyberpunk 2077"]
        }),
        C[11] = y) : y = C[11],
        C[12] === Symbol.for("react.memo_cache_sentinel") ? (b = (0,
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
        C[12] = b) : b = C[12],
        C[13] === Symbol.for("react.memo_cache_sentinel") ? (v = (0,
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
        C[13] = v) : v = C[13],
        C[14] === Symbol.for("react.memo_cache_sentinel") ? (j = (0,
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
        C[14] = j) : j = C[14],
        C[15] === Symbol.for("react.memo_cache_sentinel") ? (N = (0,
        t.jsxs)("div", {
            className: "grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-b border-white/[0.04]",
            children: [b, v, j, (0,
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
        C[15] = N) : N = C[15],
        C[16] === Symbol.for("react.memo_cache_sentinel") ? (w = (0,
        t.jsx)(i.default, {}),
        _ = (0,
        t.jsx)("span", {
            className: "w-px h-4 bg-white/10 hidden md:block"
        }),
        C[16] = w,
        C[17] = _) : (w = C[16],
        _ = C[17]),
        C[18] === Symbol.for("react.memo_cache_sentinel") ? (k = (0,
        t.jsxs)("div", {
            className: "flex items-center gap-6",
            children: [w, _, (0,
            t.jsxs)("p", {
                className: "text-xs text-slate-600 flex items-center gap-1.5 font-mono",
                children: [(0,
                t.jsx)("span", {
                    className: "text-cyan-500",
                    children: "INITIATED_BY"
                }), " COMMUNITY"]
            })]
        }),
        C[18] = k) : k = C[18],
        C[19] === Symbol.for("react.memo_cache_sentinel") ? (S = (0,
        t.jsx)("span", {
            children: "VERSION: 2.0.4"
        }),
        E = (0,
        t.jsx)("span", {
            className: "w-1 h-1 bg-slate-700 rounded-full"
        }),
        C[19] = S,
        C[20] = E) : (S = C[19],
        E = C[20]),
        C[21] === Symbol.for("react.memo_cache_sentinel") ? (P = (0,
        t.jsxs)("footer", {
            className: "w-full py-12 border-t border-white/[0.04] relative overflow-hidden",
            children: [e, (0,
            t.jsxs)("div", {
                className: "max-w-7xl mx-auto px-6 relative z-10 transition-colors",
                children: [f, N, (0,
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
        C[21] = P) : P = C[21],
        P
    }
    e.s(["default", () => c], 56691)
}
, 72520, e => {
    "use strict";
    let t = (0,
    e.i(75254).default)("arrow-right", [["path", {
        d: "M5 12h14",
        key: "1ays0h"
    }], ["path", {
        d: "m12 5 7 7-7 7",
        key: "xquz4c"
    }]]);
    e.s(["ArrowRight", () => t], 72520)
}
, 79989, e => {
    "use strict";
    var t = e.i(43476)
      , r = e.i(71645)
      , a = e.i(70119)
      , n = e.i(56691)
      , s = e.i(22016)
      , l = e.i(90597);
    let o = (0,
    e.i(75254).default)("trash-2", [["path", {
        d: "M10 11v6",
        key: "nco0om"
    }], ["path", {
        d: "M14 11v6",
        key: "outv1u"
    }], ["path", {
        d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
        key: "miytrc"
    }], ["path", {
        d: "M3 6h18",
        key: "d0wm0j"
    }], ["path", {
        d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
        key: "e791ji"
    }]]);
    var i = e.i(72520);
    function c() {
        let[e,c] = (0,
        r.useState)([])
          , [d,u] = (0,
        r.useState)(!1);
        return (0,
        r.useEffect)( () => {
            try {
                let e = JSON.parse(localStorage.getItem("dexlua_bookmarks") || "[]");
                c(Array.isArray(e) ? e : [])
            } catch {
                c([])
            }
            u(!0)
        }
        , []),
        (0,
        t.jsxs)("main", {
            className: "min-h-screen bg-[#08090d] text-slate-100 selection:bg-cyan-400/25 selection:text-cyan-50 relative flex flex-col",
            children: [(0,
            t.jsx)(a.default, {}), (0,
            t.jsxs)("div", {
                className: "flex-1 w-full max-w-5xl mx-auto px-6 lg:px-10 pt-28 pb-16 z-10 w-full",
                children: [(0,
                t.jsxs)("div", {
                    className: "flex items-center gap-3 mb-2",
                    children: [(0,
                    t.jsx)("span", {
                        className: "h-px w-10 bg-accent/50"
                    }), (0,
                    t.jsx)("span", {
                        className: "text-[11px] uppercase tracking-[0.3em] font-mono text-accent/80",
                        children: "Your Library"
                    })]
                }), (0,
                t.jsx)("h1", {
                    className: "text-4xl md:text-5xl font-heading font-semibold tracking-tight text-white mb-2",
                    children: "Saved games"
                }), (0,
                t.jsx)("p", {
                    className: "text-slate-400 mb-10",
                    children: "Everything you've bookmarked. Stored locally in your browser — no account needed."
                }), d ? 0 === e.length ? (0,
                t.jsxs)("div", {
                    className: "rounded-2xl border border-white/8 bg-surface p-14 text-center",
                    children: [(0,
                    t.jsx)("div", {
                        className: "w-14 h-14 mx-auto mb-5 rounded-xl bg-white/[0.04] border border-white/8 flex items-center justify-center",
                        children: (0,
                        t.jsx)(l.Heart, {
                            className: "w-7 h-7 text-slate-600"
                        })
                    }), (0,
                    t.jsx)("h2", {
                        className: "text-xl font-heading font-semibold text-white mb-2",
                        children: "No favorites yet"
                    }), (0,
                    t.jsx)("p", {
                        className: "text-slate-500 mb-6 max-w-md mx-auto",
                        children: "When you find a game you want, hit the heart icon on its page and it'll show up here."
                    }), (0,
                    t.jsxs)(s.default, {
                        href: "/",
                        className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition-colors",
                        children: ["Browse games ", (0,
                        t.jsx)(i.ArrowRight, {
                            className: "w-4 h-4"
                        })]
                    })]
                }) : (0,
                t.jsx)("div", {
                    className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4",
                    children: e.map(r => (0,
                    t.jsxs)("div", {
                        className: "group rounded-xl overflow-hidden border border-white/8 bg-surface hover:border-accent/40 transition-colors",
                        children: [(0,
                        t.jsx)(s.default, {
                            href: `/game/${r.id}`,
                            className: "block",
                            children: (0,
                            t.jsx)("div", {
                                className: "relative aspect-[2/1] overflow-hidden bg-black/40",
                                children: r.image ? (0,
                                t.jsx)("img", {
                                    src: r.image,
                                    alt: r.title,
                                    className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                }) : (0,
                                t.jsx)("div", {
                                    className: "w-full h-full flex items-center justify-center text-slate-600",
                                    children: (0,
                                    t.jsx)(l.Heart, {
                                        className: "w-8 h-8"
                                    })
                                })
                            })
                        }), (0,
                        t.jsxs)("div", {
                            className: "p-3",
                            children: [(0,
                            t.jsxs)("div", {
                                className: "flex items-center justify-between gap-2 mb-1",
                                children: [(0,
                                t.jsx)(s.default, {
                                    href: `/game/${r.id}`,
                                    className: "text-sm font-medium text-slate-200 group-hover:text-white transition-colors line-clamp-1",
                                    children: r.title
                                }), (0,
                                t.jsx)("button", {
                                    onClick: () => {
                                        var t;
                                        let a;
                                        return t = r.id,
                                        void (c(a = e.filter(e => e.id !== t)),
                                        localStorage.setItem("dexlua_bookmarks", JSON.stringify(a)))
                                    }
                                    ,
                                    "aria-label": `Remove ${r.title}`,
                                    className: "shrink-0 text-slate-600 hover:text-rose-400 transition-colors",
                                    children: (0,
                                    t.jsx)(o, {
                                        className: "w-4 h-4"
                                    })
                                })]
                            }), (0,
                            t.jsxs)("p", {
                                className: "text-[11px] font-mono text-slate-500",
                                children: ["APPID ", r.id]
                            })]
                        })]
                    }, r.id))
                }) : (0,
                t.jsx)("div", {
                    className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4",
                    children: Array.from({
                        length: 4
                    }).map( (e, r) => (0,
                    t.jsx)("div", {
                        className: "aspect-[2/1] rounded-xl bg-surface border border-white/8 animate-pulse"
                    }, r))
                })]
            }), (0,
            t.jsx)(n.default, {})]
        })
    }
    e.s(["default", () => c], 79989)
}
]);
