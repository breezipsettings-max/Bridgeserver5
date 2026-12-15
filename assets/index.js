( () => {
    "use strict";
    const t = {
        cw: t => {
            var e;
            return () => {
                if (t) {
                    var n = t;
                    t = 0,
                    e = {
                        exports: {}
                    },
                    n.call(e.exports, e, e.exports)
                }
                return e.exports
            }
        }
        ,
        d: (e, n) => {
            if (Array.isArray(n))
                for (var r = 0; r < n.length; ) {
                    var o = n[r++]
                      , i = n[r++]
                      , c = 0 === i ? {
                        enumerable: !0,
                        value: n[r++]
                    } : {
                        enumerable: !0,
                        get: i
                    };
                    t.o(e, o) || Object.defineProperty(e, o, c)
                }
            else
                for (var o in n)
                    t.o(n, o) && !t.o(e, o) && Object.defineProperty(e, o, {
                        enumerable: !0,
                        get: n[o]
                    })
        }
        ,
        o: (t, e) => Object.prototype.hasOwnProperty.call(t, e)
    };
    var e = t.cw(function(e, n) {
        t.d(n, {
            A2: () => o,
            M7: () => r,
            ro: () => i
        });
        var r = c("C", void 0, void 0);
        function o(t) {
            return c("E", void 0, t)
        }
        function i(t) {
            return c("N", t, void 0)
        }
        function c(t, e, n) {
            return {
                kind: t,
                value: e,
                error: n
            }
        }
    })
      , n = t.cw(function(e, n) {
        t.d(n, {
            c: () => r
        });
        var r = function() {
            function t(t) {
                t && (this._subscribe = t)
            }
            return t.prototype.lift = function(e) {
                var n = new t;
                return n.source = this,
                n.operator = e,
                n
            }
            ,
            t.prototype.subscribe = function(t, e, n) {
                var r, c = this, s = (r = t) && r instanceof o().vU || function(t) {
                    return t && (0,
                    Q().T)(t.next) && (0,
                    Q().T)(t.error) && (0,
                    Q().T)(t.complete)
                }(r) && (0,
                i().Uv)(r) ? t : new (o().Ms)(t,e,n);
                return (0,
                Z().Y)(function() {
                    var t = c
                      , e = t.operator
                      , n = t.source;
                    s.add(e ? e.call(s, n) : n ? c._subscribe(s) : c._trySubscribe(s))
                }),
                s
            }
            ,
            t.prototype._trySubscribe = function(t) {
                try {
                    return this._subscribe(t)
                } catch (e) {
                    t.error(e)
                }
            }
            ,
            t.prototype.forEach = function(t, e) {
                var n = this;
                return new (e = s(e))(function(e, r) {
                    var i = new (o().Ms)({
                        next: function(e) {
                            try {
                                t(e)
                            } catch (t) {
                                r(t),
                                i.unsubscribe()
                            }
                        },
                        error: r,
                        complete: e
                    });
                    n.subscribe(i)
                }
                )
            }
            ,
            t.prototype._subscribe = function(t) {
                var e;
                return null === (e = this.source) || void 0 === e ? void 0 : e.subscribe(t)
            }
            ,
            t.prototype[K().s] = function() {
                return this
            }
            ,
            t.prototype.pipe = function() {
                for (var t = [], e = 0; e < arguments.length; e++)
                    t[e] = arguments[e];
                return (0,
                ot().m)(t)(this)
            }
            ,
            t.prototype.toPromise = function(t) {
                var e = this;
                return new (t = s(t))(function(t, n) {
                    var r;
                    e.subscribe(function(t) {
                        return r = t
                    }, function(t) {
                        return n(t)
                    }, function() {
                        return t(r)
                    })
                }
                )
            }
            ,
            t.create = function(e) {
                return new t(e)
            }
            ,
            t
        }();
        function s(t) {
            var e;
            return null !== (e = null != t ? t : c().$.Promise) && void 0 !== e ? e : Promise
        }
    })
      , r = t.cw(function(e, r) {
        t.d(r, {
            B: () => o
        });
        var o = function(t) {
            function e() {
                var e = t.call(this) || this;
                return e.closed = !1,
                e.currentObservers = null,
                e.observers = [],
                e.isStopped = !1,
                e.hasError = !1,
                e.thrownError = null,
                e
            }
            return (0,
            Tt().C6)(e, t),
            e.prototype.lift = function(t) {
                var e = new c(this,this);
                return e.operator = t,
                e
            }
            ,
            e.prototype._throwIfClosed = function() {
                if (this.closed)
                    throw new (R().P)
            }
            ,
            e.prototype.next = function(t) {
                var e = this;
                (0,
                Z().Y)(function() {
                    var n, r;
                    if (e._throwIfClosed(),
                    !e.isStopped) {
                        e.currentObservers || (e.currentObservers = Array.from(e.observers));
                        try {
                            for (var o = (0,
                            Tt().Ju)(e.currentObservers), i = o.next(); !i.done; i = o.next())
                                i.value.next(t)
                        } catch (t) {
                            n = {
                                error: t
                            }
                        } finally {
                            try {
                                i && !i.done && (r = o.return) && r.call(o)
                            } finally {
                                if (n)
                                    throw n.error
                            }
                        }
                    }
                })
            }
            ,
            e.prototype.error = function(t) {
                var e = this;
                (0,
                Z().Y)(function() {
                    if (e._throwIfClosed(),
                    !e.isStopped) {
                        e.hasError = e.isStopped = !0,
                        e.thrownError = t;
                        for (var n = e.observers; n.length; )
                            n.shift().error(t)
                    }
                })
            }
            ,
            e.prototype.complete = function() {
                var t = this;
                (0,
                Z().Y)(function() {
                    if (t._throwIfClosed(),
                    !t.isStopped) {
                        t.isStopped = !0;
                        for (var e = t.observers; e.length; )
                            e.shift().complete()
                    }
                })
            }
            ,
            e.prototype.unsubscribe = function() {
                this.isStopped = this.closed = !0,
                this.observers = this.currentObservers = null
            }
            ,
            Object.defineProperty(e.prototype, "observed", {
                get: function() {
                    var t;
                    return (null === (t = this.observers) || void 0 === t ? void 0 : t.length) > 0
                },
                enumerable: !1,
                configurable: !0
            }),
            e.prototype._trySubscribe = function(e) {
                return this._throwIfClosed(),
                t.prototype._trySubscribe.call(this, e)
            }
            ,
            e.prototype._subscribe = function(t) {
                return this._throwIfClosed(),
                this._checkFinalizedStatuses(t),
                this._innerSubscribe(t)
            }
            ,
            e.prototype._innerSubscribe = function(t) {
                var e = this
                  , n = this
                  , r = n.hasError
                  , o = n.isStopped
                  , c = n.observers;
                return r || o ? i().Kn : (this.currentObservers = null,
                c.push(t),
                new (i().yU)(function() {
                    e.currentObservers = null,
                    (0,
                    H().o)(c, t)
                }
                ))
            }
            ,
            e.prototype._checkFinalizedStatuses = function(t) {
                var e = this
                  , n = e.hasError
                  , r = e.thrownError
                  , o = e.isStopped;
                n ? t.error(r) : o && t.complete()
            }
            ,
            e.prototype.asObservable = function() {
                var t = new (n().c);
                return t.source = this,
                t
            }
            ,
            e.create = function(t, e) {
                return new c(t,e)
            }
            ,
            e
        }(n().c)
          , c = function(t) {
            function e(e, n) {
                var r = t.call(this) || this;
                return r.destination = e,
                r.source = n,
                r
            }
            return (0,
            Tt().C6)(e, t),
            e.prototype.next = function(t) {
                var e, n;
                null === (n = null === (e = this.destination) || void 0 === e ? void 0 : e.next) || void 0 === n || n.call(e, t)
            }
            ,
            e.prototype.error = function(t) {
                var e, n;
                null === (n = null === (e = this.destination) || void 0 === e ? void 0 : e.error) || void 0 === n || n.call(e, t)
            }
            ,
            e.prototype.complete = function() {
                var t, e;
                null === (e = null === (t = this.destination) || void 0 === t ? void 0 : t.complete) || void 0 === e || e.call(t)
            }
            ,
            e.prototype._subscribe = function(t) {
                var e, n;
                return null !== (n = null === (e = this.source) || void 0 === e ? void 0 : e.subscribe(t)) && void 0 !== n ? n : i().Kn
            }
            ,
            e
        }(o)
    })
      , o = t.cw(function(n, r) {
        t.d(r, {
            Ms: () => l,
            vU: () => o
        });
        var o = function(t) {
            function n(e) {
                var n = t.call(this) || this;
                return n.isStopped = !1,
                e ? (n.destination = e,
                (0,
                i().Uv)(e) && e.add(n)) : n.destination = p,
                n
            }
            return (0,
            Tt().C6)(n, t),
            n.create = function(t, e, n) {
                return new l(t,e,n)
            }
            ,
            n.prototype.next = function(t) {
                this.isStopped ? d((0,
                e().ro)(t), this) : this._next(t)
            }
            ,
            n.prototype.error = function(t) {
                this.isStopped ? d((0,
                e().A2)(t), this) : (this.isStopped = !0,
                this._error(t))
            }
            ,
            n.prototype.complete = function() {
                this.isStopped ? d(e().M7, this) : (this.isStopped = !0,
                this._complete())
            }
            ,
            n.prototype.unsubscribe = function() {
                this.closed || (this.isStopped = !0,
                t.prototype.unsubscribe.call(this),
                this.destination = null)
            }
            ,
            n.prototype._next = function(t) {
                this.destination.next(t)
            }
            ,
            n.prototype._error = function(t) {
                try {
                    this.destination.error(t)
                } finally {
                    this.unsubscribe()
                }
            }
            ,
            n.prototype._complete = function() {
                try {
                    this.destination.complete()
                } finally {
                    this.unsubscribe()
                }
            }
            ,
            n
        }(i().yU)
          , s = Function.prototype.bind;
        function u(t, e) {
            return s.call(t, e)
        }
        var a = function() {
            function t(t) {
                this.partialObserver = t
            }
            return t.prototype.next = function(t) {
                var e = this.partialObserver;
                if (e.next)
                    try {
                        e.next(t)
                    } catch (t) {
                        f(t)
                    }
            }
            ,
            t.prototype.error = function(t) {
                var e = this.partialObserver;
                if (e.error)
                    try {
                        e.error(t)
                    } catch (t) {
                        f(t)
                    }
                else
                    f(t)
            }
            ,
            t.prototype.complete = function() {
                var t = this.partialObserver;
                if (t.complete)
                    try {
                        t.complete()
                    } catch (t) {
                        f(t)
                    }
            }
            ,
            t
        }()
          , l = function(t) {
            function e(e, n, r) {
                var o, i, s = t.call(this) || this;
                return (0,
                Q().T)(e) || !e ? o = {
                    next: null != e ? e : void 0,
                    error: null != n ? n : void 0,
                    complete: null != r ? r : void 0
                } : s && c().$.useDeprecatedNextContext ? ((i = Object.create(e)).unsubscribe = function() {
                    return s.unsubscribe()
                }
                ,
                o = {
                    next: e.next && u(e.next, i),
                    error: e.error && u(e.error, i),
                    complete: e.complete && u(e.complete, i)
                }) : o = e,
                s.destination = new a(o),
                s
            }
            return (0,
            Tt().C6)(e, t),
            e
        }(o);
        function f(t) {
            c().$.useDeprecatedSynchronousErrorHandling ? (0,
            Z().l)(t) : (0,
            it().m)(t)
        }
        function d(t, e) {
            var n = c().$.onStoppedNotification;
            n && C().f.setTimeout(function() {
                return n(t, e)
            })
        }
        var p = {
            closed: !0,
            next: nt().l,
            error: function(t) {
                throw t
            },
            complete: nt().l
        }
    })
      , i = t.cw(function(e, n) {
        t.d(n, {
            Kn: () => o,
            Uv: () => i,
            yU: () => r
        });
        var r = function() {
            function t(t) {
                this.initialTeardown = t,
                this.closed = !1,
                this._parentage = null,
                this._finalizers = null
            }
            var e;
            return t.prototype.unsubscribe = function() {
                var t, e, n, r, o;
                if (!this.closed) {
                    this.closed = !0;
                    var i = this._parentage;
                    if (i)
                        if (this._parentage = null,
                        Array.isArray(i))
                            try {
                                for (var s = (0,
                                Tt().Ju)(i), u = s.next(); !u.done; u = s.next())
                                    u.value.remove(this)
                            } catch (e) {
                                t = {
                                    error: e
                                }
                            } finally {
                                try {
                                    u && !u.done && (e = s.return) && e.call(s)
                                } finally {
                                    if (t)
                                        throw t.error
                                }
                            }
                        else
                            i.remove(this);
                    var a = this.initialTeardown;
                    if ((0,
                    Q().T)(a))
                        try {
                            a()
                        } catch (t) {
                            o = t instanceof L().Z ? t.errors : [t]
                        }
                    var l = this._finalizers;
                    if (l) {
                        this._finalizers = null;
                        try {
                            for (var f = (0,
                            Tt().Ju)(l), d = f.next(); !d.done; d = f.next()) {
                                var p = d.value;
                                try {
                                    c(p)
                                } catch (t) {
                                    o = null != o ? o : [],
                                    t instanceof L().Z ? o = (0,
                                    Tt().fX)((0,
                                    Tt().fX)([], (0,
                                    Tt().zs)(o)), (0,
                                    Tt().zs)(t.errors)) : o.push(t)
                                }
                            }
                        } catch (t) {
                            n = {
                                error: t
                            }
                        } finally {
                            try {
                                d && !d.done && (r = f.return) && r.call(f)
                            } finally {
                                if (n)
                                    throw n.error
                            }
                        }
                    }
                    if (o)
                        throw new (L().Z)(o)
                }
            }
            ,
            t.prototype.add = function(e) {
                var n;
                if (e && e !== this)
                    if (this.closed)
                        c(e);
                    else {
                        if (e instanceof t) {
                            if (e.closed || e._hasParent(this))
                                return;
                            e._addParent(this)
                        }
                        (this._finalizers = null !== (n = this._finalizers) && void 0 !== n ? n : []).push(e)
                    }
            }
            ,
            t.prototype._hasParent = function(t) {
                var e = this._parentage;
                return e === t || Array.isArray(e) && e.includes(t)
            }
            ,
            t.prototype._addParent = function(t) {
                var e = this._parentage;
                this._parentage = Array.isArray(e) ? (e.push(t),
                e) : e ? [e, t] : t
            }
            ,
            t.prototype._removeParent = function(t) {
                var e = this._parentage;
                e === t ? this._parentage = null : Array.isArray(e) && (0,
                H().o)(e, t)
            }
            ,
            t.prototype.remove = function(e) {
                var n = this._finalizers;
                n && (0,
                H().o)(n, e),
                e instanceof t && e._removeParent(this)
            }
            ,
            t.EMPTY = ((e = new t).closed = !0,
            e),
            t
        }()
          , o = r.EMPTY;
        function i(t) {
            return t instanceof r || t && "closed" in t && (0,
            Q().T)(t.remove) && (0,
            Q().T)(t.add) && (0,
            Q().T)(t.unsubscribe)
        }
        function c(t) {
            (0,
            Q().T)(t) ? t() : t.unsubscribe()
        }
    })
      , c = t.cw(function(e, n) {
        t.d(n, {
            $: () => r
        });
        var r = {
            onUnhandledError: null,
            onStoppedNotification: null,
            Promise: void 0,
            useDeprecatedSynchronousErrorHandling: !1,
            useDeprecatedNextContext: !1
        }
    })
      , s = t.cw(function(e, n) {
        function r(t, e) {
            var n = "object" == typeof e;
            return new Promise(function(r, i) {
                var c = new (o().Ms)({
                    next: function(t) {
                        r(t),
                        c.unsubscribe()
                    },
                    error: i,
                    complete: function() {
                        n ? r(e.defaultValue) : i(new (U().G))
                    }
                });
                t.subscribe(c)
            }
            )
        }
        t.d(n, {
            _: () => r
        })
    })
      , u = t.cw(function(e, n) {
        function r(t, e) {
            var n = "object" == typeof e;
            return new Promise(function(r, o) {
                var i, c = !1;
                t.subscribe({
                    next: function(t) {
                        i = t,
                        c = !0
                    },
                    error: o,
                    complete: function() {
                        c ? r(i) : n ? r(e.defaultValue) : o(new (U().G))
                    }
                })
            }
            )
        }
        t.d(n, {
            s: () => r
        })
    })
      , a = t.cw(function(e, n) {
        function r(t, e) {
            return e ? (0,
            I().c)(t, e) : (0,
            d().Tg)(t)
        }
        t.d(n, {
            H: () => r
        })
    })
      , l = t.cw(function(e, r) {
        t.d(r, {
            R: () => s
        });
        var o = ["addListener", "removeListener"]
          , i = ["addEventListener", "removeEventListener"]
          , c = ["on", "off"];
        function s(t, e, r, a) {
            if ((0,
            Q().T)(r) && (a = r,
            r = void 0),
            a)
                return s(t, e, r).pipe((0,
                et().I)(a));
            var l = (0,
            Tt().zs)(function(t) {
                return (0,
                Q().T)(t.addEventListener) && (0,
                Q().T)(t.removeEventListener)
            }(t) ? i.map(function(n) {
                return function(o) {
                    return t[n](e, o, r)
                }
            }) : function(t) {
                return (0,
                Q().T)(t.addListener) && (0,
                Q().T)(t.removeListener)
            }(t) ? o.map(u(t, e)) : function(t) {
                return (0,
                Q().T)(t.on) && (0,
                Q().T)(t.off)
            }(t) ? c.map(u(t, e)) : [], 2)
              , f = l[0]
              , p = l[1];
            if (!f && (0,
            V().X)(t))
                return (0,
                g().Z)(function(t) {
                    return s(t, e, r)
                })((0,
                d().Tg)(t));
            if (!f)
                throw new TypeError("Invalid event target");
            return new (n().c)(function(t) {
                var e = function() {
                    for (var e = [], n = 0; n < arguments.length; n++)
                        e[n] = arguments[n];
                    return t.next(1 < e.length ? e : e[0])
                };
                return f(e),
                function() {
                    return p(e)
                }
            }
            )
        }
        function u(t, e) {
            return function(n) {
                return function(r) {
                    return t[n](e, r)
                }
            }
        }
    })
      , f = t.cw(function(e, r) {
        function o(t, e, r) {
            return r ? o(t, e).pipe((0,
            et().I)(r)) : new (n().c)(function(n) {
                var r = function() {
                    for (var t = [], e = 0; e < arguments.length; e++)
                        t[e] = arguments[e];
                    return n.next(1 === t.length ? t[0] : t)
                }
                  , o = t(r);
                return (0,
                Q().T)(e) ? function() {
                    return e(r, o)
                }
                : void 0
            }
            )
        }
        t.d(r, {
            h: () => o
        })
    })
      , d = t.cw(function(e, r) {
        function o(t) {
            if (t instanceof n().c)
                return t;
            if (null != t) {
                if ((0,
                $().l)(t))
                    return s = t,
                    new (n().c)(function(t) {
                        var e = s[K().s]();
                        if ((0,
                        Q().T)(e.subscribe))
                            return e.subscribe(t);
                        throw new TypeError("Provided object does not correctly implement Symbol.observable")
                    }
                    );
                if ((0,
                V().X)(t))
                    return c = t,
                    new (n().c)(function(t) {
                        for (var e = 0; e < c.length && !t.closed; e++)
                            t.next(c[e]);
                        t.complete()
                    }
                    );
                if ((0,
                F().y)(t))
                    return o = t,
                    new (n().c)(function(t) {
                        o.then(function(e) {
                            t.closed || (t.next(e),
                            t.complete())
                        }, function(e) {
                            return t.error(e)
                        }).then(null, it().m)
                    }
                    );
                if ((0,
                B().T)(t))
                    return i(t);
                if ((0,
                G().x)(t))
                    return r = t,
                    new (n().c)(function(t) {
                        var e, n;
                        try {
                            for (var o = (0,
                            Tt().Ju)(r), i = o.next(); !i.done; i = o.next()) {
                                var c = i.value;
                                if (t.next(c),
                                t.closed)
                                    return
                            }
                        } catch (t) {
                            e = {
                                error: t
                            }
                        } finally {
                            try {
                                i && !i.done && (n = o.return) && n.call(o)
                            } finally {
                                if (e)
                                    throw e.error
                            }
                        }
                        t.complete()
                    }
                    );
                if ((0,
                q().U)(t))
                    return e = t,
                    i((0,
                    q().C)(e))
            }
            var e, r, o, c, s;
            throw (0,
            ct().L)(t)
        }
        function i(t) {
            return new (n().c)(function(e) {
                (function(t, e) {
                    var n, r, o, i;
                    return (0,
                    Tt().sH)(this, void 0, void 0, function() {
                        var c, s;
                        return (0,
                        Tt().YH)(this, function(u) {
                            switch (u.label) {
                            case 0:
                                u.trys.push([0, 5, 6, 11]),
                                n = (0,
                                Tt().xN)(t),
                                u.label = 1;
                            case 1:
                                return [4, n.next()];
                            case 2:
                                if ((r = u.sent()).done)
                                    return [3, 4];
                                if (c = r.value,
                                e.next(c),
                                e.closed)
                                    return [2];
                                u.label = 3;
                            case 3:
                                return [3, 1];
                            case 4:
                                return [3, 11];
                            case 5:
                                return s = u.sent(),
                                o = {
                                    error: s
                                },
                                [3, 11];
                            case 6:
                                return u.trys.push([6, , 9, 10]),
                                r && !r.done && (i = n.return) ? [4, i.call(n)] : [3, 8];
                            case 7:
                                u.sent(),
                                u.label = 8;
                            case 8:
                                return [3, 10];
                            case 9:
                                if (o)
                                    throw o.error;
                                return [7];
                            case 10:
                                return [7];
                            case 11:
                                return e.complete(),
                                [2]
                            }
                        })
                    })
                }
                )(t, e).catch(function(t) {
                    return e.error(t)
                })
            }
            )
        }
        t.d(r, {
            Tg: () => o
        })
    })
      , p = t.cw(function(e, r) {
        t.d(r, {
            t: () => o
        });
        var o = new (n().c)(nt().l)
    })
      , h = t.cw(function(e, n) {
        function r() {
            for (var t = [], e = 0; e < arguments.length; e++)
                t[e] = arguments[e];
            var n = (0,
            z().lI)(t);
            return (0,
            a().H)(t, n)
        }
        t.d(n, {
            of: () => r
        })
    })
      , b = t.cw(function(e, n) {
        function r(t, e, n) {
            return [(0,
            y().p)(e, n)((0,
            d().Tg)(t)), (0,
            y().p)((0,
            rt().A)(e, n))((0,
            d().Tg)(t))]
        }
        t.d(n, {
            j: () => r
        })
    })
      , v = t.cw(function(e, n) {
        function r(t, e, n, r, o) {
            return new i(t,e,n,r,o)
        }
        t.d(n, {
            _: () => r
        });
        var i = function(t) {
            function e(e, n, r, o, i, c) {
                var s = t.call(this, e) || this;
                return s.onFinalize = i,
                s.shouldUnsubscribe = c,
                s._next = n ? function(t) {
                    try {
                        n(t)
                    } catch (t) {
                        e.error(t)
                    }
                }
                : t.prototype._next,
                s._error = o ? function(t) {
                    try {
                        o(t)
                    } catch (t) {
                        e.error(t)
                    } finally {
                        this.unsubscribe()
                    }
                }
                : t.prototype._error,
                s._complete = r ? function() {
                    try {
                        r()
                    } catch (t) {
                        e.error(t)
                    } finally {
                        this.unsubscribe()
                    }
                }
                : t.prototype._complete,
                s
            }
            return (0,
            Tt().C6)(e, t),
            e.prototype.unsubscribe = function() {
                var e;
                if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
                    var n = this.closed;
                    t.prototype.unsubscribe.call(this),
                    !n && (null === (e = this.onFinalize) || void 0 === e || e.call(this))
                }
            }
            ,
            e
        }(o().vU)
    })
      , y = t.cw(function(e, n) {
        function r(t, e) {
            return (0,
            tt().N)(function(n, r) {
                var o = 0;
                n.subscribe((0,
                v()._)(r, function(n) {
                    return t.call(e, n, o++) && r.next(n)
                }))
            })
        }
        t.d(n, {
            p: () => r
        })
    })
      , w = t.cw(function(e, n) {
        function r(t, e) {
            return (0,
            tt().N)(function(n, r) {
                var o = 0;
                n.subscribe((0,
                v()._)(r, function(n) {
                    r.next(t.call(e, n, o++))
                }))
            })
        }
        t.d(n, {
            T: () => r
        })
    })
      , m = t.cw(function(e, n) {
        function r(t, e, n, r, o, i, c, s) {
            var u = []
              , a = 0
              , l = 0
              , f = !1
              , p = function() {
                !f || u.length || a || e.complete()
            }
              , h = function(t) {
                return a < r ? b(t) : u.push(t)
            }
              , b = function(t) {
                i && e.next(t),
                a++;
                var s = !1;
                (0,
                d().Tg)(n(t, l++)).subscribe((0,
                v()._)(e, function(t) {
                    null == o || o(t),
                    i ? h(t) : e.next(t)
                }, function() {
                    s = !0
                }, void 0, function() {
                    if (s)
                        try {
                            a--;
                            for (var t = function() {
                                var t = u.shift();
                                c ? (0,
                                X().N)(e, c, function() {
                                    return b(t)
                                }) : b(t)
                            }; u.length && a < r; )
                                t();
                            p()
                        } catch (t) {
                            e.error(t)
                        }
                }))
            };
            return t.subscribe((0,
            v()._)(e, h, function() {
                f = !0,
                p()
            })),
            function() {
                null == s || s()
            }
        }
        t.d(n, {
            h: () => r
        })
    })
      , g = t.cw(function(e, n) {
        function r(t, e, n) {
            return void 0 === n && (n = 1 / 0),
            (0,
            Q().T)(e) ? r(function(n, r) {
                return (0,
                w().T)(function(t, o) {
                    return e(n, t, r, o)
                })((0,
                d().Tg)(t(n, r)))
            }, n) : ("number" == typeof e && (n = e),
            (0,
            tt().N)(function(e, r) {
                return (0,
                m().h)(e, r, t, n)
            }))
        }
        t.d(n, {
            Z: () => r
        })
    })
      , x = t.cw(function(e, n) {
        function r(t, e) {
            return void 0 === e && (e = 0),
            (0,
            tt().N)(function(n, r) {
                n.subscribe((0,
                v()._)(r, function(n) {
                    return (0,
                    X().N)(r, t, function() {
                        return r.next(n)
                    }, e)
                }, function() {
                    return (0,
                    X().N)(r, t, function() {
                        return r.complete()
                    }, e)
                }, function(n) {
                    return (0,
                    X().N)(r, t, function() {
                        return r.error(n)
                    }, e)
                }))
            })
        }
        t.d(n, {
            Q: () => r
        })
    })
      , O = t.cw(function(e, n) {
        function i(t) {
            void 0 === t && (t = {});
            var e = t.connector
              , n = void 0 === e ? function() {
                return new (r().B)
            }
            : e
              , i = t.resetOnError
              , s = void 0 === i || i
              , u = t.resetOnComplete
              , a = void 0 === u || u
              , l = t.resetOnRefCountZero
              , f = void 0 === l || l;
            return function(t) {
                var e, r, i, u = 0, l = !1, p = !1, h = function() {
                    null == r || r.unsubscribe(),
                    r = void 0
                }, b = function() {
                    h(),
                    e = i = void 0,
                    l = p = !1
                }, v = function() {
                    var t = e;
                    b(),
                    null == t || t.unsubscribe()
                };
                return (0,
                tt().N)(function(t, y) {
                    u++,
                    p || l || h();
                    var w = i = null != i ? i : n();
                    y.add(function() {
                        0 !== --u || p || l || (r = c(v, f))
                    }),
                    w.subscribe(y),
                    !e && u > 0 && (e = new (o().Ms)({
                        next: function(t) {
                            return w.next(t)
                        },
                        error: function(t) {
                            p = !0,
                            h(),
                            r = c(b, s, t),
                            w.error(t)
                        },
                        complete: function() {
                            l = !0,
                            h(),
                            r = c(b, a),
                            w.complete()
                        }
                    }),
                    (0,
                    d().Tg)(t).subscribe(e))
                })(t)
            }
        }
        function c(t, e) {
            for (var n = [], r = 2; r < arguments.length; r++)
                n[r - 2] = arguments[r];
            if (!0 !== e) {
                if (!1 !== e) {
                    var i = new (o().Ms)({
                        next: function() {
                            i.unsubscribe(),
                            t()
                        }
                    });
                    return (0,
                    d().Tg)(e.apply(void 0, (0,
                    Tt().fX)([], (0,
                    Tt().zs)(n)))).subscribe(i)
                }
            } else
                t()
        }
        t.d(n, {
            u: () => i
        })
    })
      , P = t.cw(function(e, n) {
        function r(t, e) {
            return void 0 === e && (e = 0),
            (0,
            tt().N)(function(n, r) {
                r.add(t.schedule(function() {
                    return n.subscribe(r)
                }, e))
            })
        }
        t.d(n, {
            _: () => r
        })
    })
      , S = t.cw(function(e, n) {
        function r(t, e) {
            return (0,
            tt().N)(function(n, r) {
                var o = null
                  , i = 0
                  , c = !1
                  , s = function() {
                    return c && !o && r.complete()
                };
                n.subscribe((0,
                v()._)(r, function(n) {
                    null == o || o.unsubscribe();
                    var c = 0
                      , u = i++;
                    (0,
                    d().Tg)(t(n, u)).subscribe(o = (0,
                    v()._)(r, function(t) {
                        return r.next(e ? e(n, t, u, c++) : t)
                    }, function() {
                        o = null,
                        s()
                    }))
                }, function() {
                    c = !0,
                    s()
                }))
            })
        }
        t.d(n, {
            n: () => r
        })
    })
      , T = t.cw(function(e, n) {
        function r(t) {
            return (0,
            tt().N)(function(e, n) {
                (0,
                d().Tg)(t).subscribe((0,
                v()._)(n, function() {
                    return n.complete()
                }, nt().l)),
                !n.closed && e.subscribe(n)
            })
        }
        t.d(n, {
            Q: () => r
        })
    })
      , _ = t.cw(function(e, n) {
        function r(t, e, n) {
            var r = (0,
            Q().T)(t) || e || n ? {
                next: t,
                error: e,
                complete: n
            } : t;
            return r ? (0,
            tt().N)(function(t, e) {
                var n;
                null === (n = r.subscribe) || void 0 === n || n.call(r);
                var o = !0;
                t.subscribe((0,
                v()._)(e, function(t) {
                    var n;
                    null === (n = r.next) || void 0 === n || n.call(r, t),
                    e.next(t)
                }, function() {
                    var t;
                    o = !1,
                    null === (t = r.complete) || void 0 === t || t.call(r),
                    e.complete()
                }, function(t) {
                    var n;
                    o = !1,
                    null === (n = r.error) || void 0 === n || n.call(r, t),
                    e.error(t)
                }, function() {
                    var t, e;
                    o && (null === (t = r.unsubscribe) || void 0 === t || t.call(r)),
                    null === (e = r.finalize) || void 0 === e || e.call(r)
                }))
            }) : Y().D
        }
        t.d(n, {
            M: () => r
        })
    })
      , j = t.cw(function(e, r) {
        function o(t, e) {
            return new (n().c)(function(n) {
                var r = 0;
                return e.schedule(function() {
                    r === t.length ? n.complete() : (n.next(t[r++]),
                    n.closed || this.schedule())
                })
            }
            )
        }
        t.d(r, {
            V: () => o
        })
    })
      , E = t.cw(function(e, r) {
        function o(t, e) {
            if (!t)
                throw new Error("Iterable cannot be null");
            return new (n().c)(function(n) {
                (0,
                X().N)(n, e, function() {
                    var r = t[Symbol.asyncIterator]();
                    (0,
                    X().N)(n, e, function() {
                        r.next().then(function(t) {
                            t.done ? n.complete() : n.next(t.value)
                        })
                    }, 0, !0)
                })
            }
            )
        }
        t.d(r, {
            M: () => o
        })
    })
      , A = t.cw(function(e, r) {
        function o(t, e) {
            return new (n().c)(function(n) {
                var r;
                return (0,
                X().N)(n, e, function() {
                    r = t[D().l](),
                    (0,
                    X().N)(n, e, function() {
                        var t, e, o;
                        try {
                            e = (t = r.next()).value,
                            o = t.done
                        } catch (t) {
                            return void n.error(t)
                        }
                        o ? n.complete() : n.next(e)
                    }, 0, !0)
                }),
                function() {
                    return (0,
                    Q().T)(null == r ? void 0 : r.return) && r.return()
                }
            }
            )
        }
        t.d(r, {
            S: () => o
        })
    })
      , M = t.cw(function(e, n) {
        function r(t, e) {
            return (0,
            d().Tg)(t).pipe((0,
            P()._)(e), (0,
            x().Q)(e))
        }
        t.d(n, {
            x: () => r
        })
    })
      , k = t.cw(function(e, n) {
        function r(t, e) {
            return (0,
            d().Tg)(t).pipe((0,
            P()._)(e), (0,
            x().Q)(e))
        }
        t.d(n, {
            P: () => r
        })
    })
      , N = t.cw(function(e, n) {
        function r(t, e) {
            return (0,
            E().M)((0,
            q().C)(t), e)
        }
        t.d(n, {
            v: () => r
        })
    })
      , I = t.cw(function(e, n) {
        function r(t, e) {
            if (null != t) {
                if ((0,
                $().l)(t))
                    return (0,
                    M().x)(t, e);
                if ((0,
                V().X)(t))
                    return (0,
                    j().V)(t, e);
                if ((0,
                F().y)(t))
                    return (0,
                    k().P)(t, e);
                if ((0,
                B().T)(t))
                    return (0,
                    E().M)(t, e);
                if ((0,
                G().x)(t))
                    return (0,
                    A().S)(t, e);
                if ((0,
                q().U)(t))
                    return (0,
                    N().v)(t, e)
            }
            throw (0,
            ct().L)(t)
        }
        t.d(n, {
            c: () => r
        })
    })
      , C = t.cw(function(e, n) {
        t.d(n, {
            f: () => r
        });
        var r = {
            setTimeout: function(t, e) {
                for (var n = [], o = 2; o < arguments.length; o++)
                    n[o - 2] = arguments[o];
                var i = r.delegate;
                return (null == i ? void 0 : i.setTimeout) ? i.setTimeout.apply(i, (0,
                Tt().fX)([t, e], (0,
                Tt().zs)(n))) : setTimeout.apply(void 0, (0,
                Tt().fX)([t, e], (0,
                Tt().zs)(n)))
            },
            clearTimeout: function(t) {
                var e = r.delegate;
                return ((null == e ? void 0 : e.clearTimeout) || clearTimeout)(t)
            },
            delegate: void 0
        }
    })
      , D = t.cw(function(e, n) {
        t.d(n, {
            l: () => r
        });
        var r = "function" == typeof Symbol && Symbol.iterator ? Symbol.iterator : "@@iterator"
    })
      , K = t.cw(function(e, n) {
        t.d(n, {
            s: () => r
        });
        var r = "function" == typeof Symbol && Symbol.observable || "@@observable"
    })
      , U = t.cw(function(e, n) {
        t.d(n, {
            G: () => r
        });
        var r = (0,
        J().L)(function(t) {
            return function() {
                t(this),
                this.name = "EmptyError",
                this.message = "no elements in sequence"
            }
        })
    })
      , R = t.cw(function(e, n) {
        t.d(n, {
            P: () => r
        });
        var r = (0,
        J().L)(function(t) {
            return function() {
                t(this),
                this.name = "ObjectUnsubscribedError",
                this.message = "object unsubscribed"
            }
        })
    })
      , L = t.cw(function(e, n) {
        t.d(n, {
            Z: () => r
        });
        var r = (0,
        J().L)(function(t) {
            return function(e) {
                t(this),
                this.message = e ? e.length + " errors occurred during unsubscription:\n" + e.map(function(t, e) {
                    return e + 1 + ") " + t.toString()
                }).join("\n  ") : "",
                this.name = "UnsubscriptionError",
                this.errors = e
            }
        })
    })
      , z = t.cw(function(e, n) {
        function r(t) {
            return (0,
            W().m)((e = t)[e.length - 1]) ? t.pop() : void 0;
            var e
        }
        t.d(n, {
            lI: () => r
        })
    })
      , H = t.cw(function(e, n) {
        function r(t, e) {
            if (t) {
                var n = t.indexOf(e);
                0 <= n && t.splice(n, 1)
            }
        }
        t.d(n, {
            o: () => r
        })
    })
      , J = t.cw(function(e, n) {
        function r(t) {
            var e = t(function(t) {
                Error.call(t),
                t.stack = (new Error).stack
            });
            return e.prototype = Object.create(Error.prototype),
            e.prototype.constructor = e,
            e
        }
        t.d(n, {
            L: () => r
        })
    })
      , Z = t.cw(function(e, n) {
        t.d(n, {
            Y: () => o,
            l: () => i
        });
        var r = null;
        function o(t) {
            if (c().$.useDeprecatedSynchronousErrorHandling) {
                var e = !r;
                if (e && (r = {
                    errorThrown: !1,
                    error: null
                }),
                t(),
                e) {
                    var n = r
                      , o = n.errorThrown
                      , i = n.error;
                    if (r = null,
                    o)
                        throw i
                }
            } else
                t()
        }
        function i(t) {
            c().$.useDeprecatedSynchronousErrorHandling && r && (r.errorThrown = !0,
            r.error = t)
        }
    })
      , X = t.cw(function(e, n) {
        function r(t, e, n, r, o) {
            void 0 === r && (r = 0),
            void 0 === o && (o = !1);
            var i = e.schedule(function() {
                n(),
                o ? t.add(this.schedule(null, r)) : this.unsubscribe()
            }, r);
            if (t.add(i),
            !o)
                return i
        }
        t.d(n, {
            N: () => r
        })
    })
      , Y = t.cw(function(e, n) {
        function r(t) {
            return t
        }
        t.d(n, {
            D: () => r
        })
    })
      , V = t.cw(function(e, n) {
        t.d(n, {
            X: () => r
        });
        var r = function(t) {
            return t && "number" == typeof t.length && "function" != typeof t
        }
    })
      , B = t.cw(function(e, n) {
        function r(t) {
            return Symbol.asyncIterator && (0,
            Q().T)(null == t ? void 0 : t[Symbol.asyncIterator])
        }
        t.d(n, {
            T: () => r
        })
    })
      , Q = t.cw(function(e, n) {
        function r(t) {
            return "function" == typeof t
        }
        t.d(n, {
            T: () => r
        })
    })
      , $ = t.cw(function(e, n) {
        function r(t) {
            return (0,
            Q().T)(t[K().s])
        }
        t.d(n, {
            l: () => r
        })
    })
      , G = t.cw(function(e, n) {
        function r(t) {
            return (0,
            Q().T)(null == t ? void 0 : t[D().l])
        }
        t.d(n, {
            x: () => r
        })
    })
      , F = t.cw(function(e, n) {
        function r(t) {
            return (0,
            Q().T)(null == t ? void 0 : t.then)
        }
        t.d(n, {
            y: () => r
        })
    })
      , q = t.cw(function(e, n) {
        function r(t) {
            return (0,
            Tt().AQ)(this, arguments, function() {
                var e, n, r;
                return (0,
                Tt().YH)(this, function(o) {
                    switch (o.label) {
                    case 0:
                        e = t.getReader(),
                        o.label = 1;
                    case 1:
                        o.trys.push([1, , 9, 10]),
                        o.label = 2;
                    case 2:
                        return [4, (0,
                        Tt().N3)(e.read())];
                    case 3:
                        return n = o.sent(),
                        r = n.value,
                        n.done ? [4, (0,
                        Tt().N3)(void 0)] : [3, 5];
                    case 4:
                        return [2, o.sent()];
                    case 5:
                        return [4, (0,
                        Tt().N3)(r)];
                    case 6:
                        return [4, o.sent()];
                    case 7:
                        return o.sent(),
                        [3, 2];
                    case 8:
                        return [3, 10];
                    case 9:
                        return e.releaseLock(),
                        [7];
                    case 10:
                        return [2]
                    }
                })
            })
        }
        function o(t) {
            return (0,
            Q().T)(null == t ? void 0 : t.getReader)
        }
        t.d(n, {
            C: () => r,
            U: () => o
        })
    })
      , W = t.cw(function(e, n) {
        function r(t) {
            return t && (0,
            Q().T)(t.schedule)
        }
        t.d(n, {
            m: () => r
        })
    })
      , tt = t.cw(function(e, n) {
        function r(t) {
            return function(e) {
                if (function(t) {
                    return (0,
                    Q().T)(null == t ? void 0 : t.lift)
                }(e))
                    return e.lift(function(e) {
                        try {
                            return t(e, this)
                        } catch (t) {
                            this.error(t)
                        }
                    });
                throw new TypeError("Unable to lift unknown Observable type")
            }
        }
        t.d(n, {
            N: () => r
        })
    })
      , et = t.cw(function(e, n) {
        t.d(n, {
            I: () => o
        });
        var r = Array.isArray;
        function o(t) {
            return (0,
            w().T)(function(e) {
                return function(t, e) {
                    return r(e) ? t.apply(void 0, (0,
                    Tt().fX)([], (0,
                    Tt().zs)(e))) : t(e)
                }(t, e)
            })
        }
    })
      , nt = t.cw(function(e, n) {
        function r() {}
        t.d(n, {
            l: () => r
        })
    })
      , rt = t.cw(function(e, n) {
        function r(t, e) {
            return function(n, r) {
                return !t.call(e, n, r)
            }
        }
        t.d(n, {
            A: () => r
        })
    })
      , ot = t.cw(function(e, n) {
        function r(t) {
            return 0 === t.length ? Y().D : 1 === t.length ? t[0] : function(e) {
                return t.reduce(function(t, e) {
                    return e(t)
                }, e)
            }
        }
        t.d(n, {
            m: () => r
        })
    })
      , it = t.cw(function(e, n) {
        function r(t) {
            C().f.setTimeout(function() {
                var e = c().$.onUnhandledError;
                if (!e)
                    throw t;
                e(t)
            })
        }
        t.d(n, {
            m: () => r
        })
    })
      , ct = t.cw(function(e, n) {
        function r(t) {
            return new TypeError("You provided " + (null !== t && "object" == typeof t ? "an invalid object" : "'" + t + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")
        }
        t.d(n, {
            L: () => r
        })
    })
      , st = t.cw(function(e, n) {
        t.d(n, ["Ms", 0, t => new Uint8Array(window.atob(t).split("").map(t => t.charCodeAt(0))).buffer, "b1", 0, t => t.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, ""), "dS", 0, t => window.btoa(String.fromCharCode(...new Uint8Array(t)))])
    })
      , ut = t.cw(function(e, n) {
        const r = t => "function" == typeof (null === crypto || void 0 === crypto ? void 0 : crypto.getRandomValues) ? crypto.getRandomValues(new Uint8Array(t)) : Array.from({
            length: t
        }).map( () => Math.random() * Number.MAX_SAFE_INTEGER % 256);
        t.d(n, ["O", 0, () => [[...r(8)], [...r(4)], [4, ...r(3)], [8 + r(1)[0] % 4, ...r(3)], [...r(12)]].map(t => t.map(t => (t % 16).toString(16)).join("")).join("-").toUpperCase()])
    })
      , at = t.cw(function(e, n) {
        t.d(n, ["Z", 0, (t=0) => {
            let e = t;
            return () => e++
        }
        ])
    })
      , lt = t.cw(function(t, e) {
        ht(),
        bt(),
        dt(),
        ft(),
        ht().e(),
        bt().e(),
        dt().e(),
        ft().V.subscribe( () => {
            ht().Z(),
            bt().Z(),
            dt().Z()
        }
        )
    })
      , ft = t.cw(function(e, n) {
        const r = (0,
        l().R)((0,
        mt().Go)(), "KPM.Lifecycle.Destroy");
        t.d(n, ["V", 0, r])
    })
      , dt = t.cw(function(e, n) {
        pt(),
        t.d(n, ["Z", 0, () => {
            (0,
            pt().B)()
        }
        , "e", 0, () => {
            (0,
            pt().l)()
        }
        ])
    })
      , pt = t.cw(function(e, n) {
        wt(),
        yt();
        const r = window.navigator.credentials.create
          , o = (...t) => r.apply(window.navigator.credentials, t)
          , i = t => {
            const {challenge: e, user: n, excludeCredentials: r} = t
              , o = function(t, e) {
                var n = {};
                for (var r in t)
                    Object.prototype.hasOwnProperty.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
                if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
                    var o = 0;
                    for (r = Object.getOwnPropertySymbols(t); o < r.length; o++)
                        e.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(t, r[o]) && (n[r[o]] = t[r[o]])
                }
                return n
            }(t, ["challenge", "user", "excludeCredentials"]);
            return Object.assign(Object.assign({}, o), {
                challenge: (0,
                st().dS)(t.challenge),
                user: Object.assign(Object.assign({}, n), {
                    id: (0,
                    st().dS)(t.user.id)
                }),
                excludeCredentials: (null != r ? r : []).map(t => Object.assign(Object.assign({}, t), {
                    id: (0,
                    st().dS)(t.id)
                }))
            })
        }
          , c = t => (t => {
            const e = {
                type: "public-key",
                authenticatorAttachment: "platform",
                id: (0,
                st().b1)(t.credentialId),
                rawId: (0,
                st().Ms)(t.credentialId),
                response: {
                    clientDataJSON: (0,
                    st().Ms)(t.clientDataJSON),
                    attestationObject: (0,
                    st().Ms)(t.attestationObject),
                    getAuthenticatorData: () => (0,
                    st().Ms)(t.authData),
                    getPublicKey: () => (0,
                    st().Ms)(t.publicKey),
                    getPublicKeyAlgorithm: () => t.publicKeyAlgorithm,
                    getTransports: () => t.transports
                },
                getClientExtensionResults: () => ({
                    credProps: t.extensions.credProps
                }),
                toJSON: () => ({
                    id: (0,
                    st().b1)(t.credentialId),
                    rawId: (0,
                    st().b1)(t.credentialId),
                    authenticatorAttachment: "platform",
                    type: "public-key",
                    clientExtensionResults: {
                        credProps: t.extensions.credProps
                    },
                    response: {
                        clientDataJSON: (0,
                        st().b1)(t.clientDataJSON),
                        attestationObject: (0,
                        st().b1)(t.attestationObject),
                        authenticatorData: (0,
                        st().b1)(t.authData),
                        publicKey: (0,
                        st().b1)(t.publicKey),
                        publicKeyAlgorithm: t.publicKeyAlgorithm,
                        transports: t.transports
                    }
                })
            };
            return Object.setPrototypeOf(e.response, AuthenticatorAttestationResponse.prototype),
            Object.setPrototypeOf(e, PublicKeyCredential.prototype),
            e
        }
        )(t.payload)
          , u = t => {
            if ((0,
            gt().c)( () => console.log("[PassKey][create][options]", t))(),
            void 0 !== t) {
                const {publicKey: e, signal: n} = t;
                if (n && n instanceof AbortSignal && n.aborted)
                    return o(t);
                if (e && Object.keys(e).length > 0)
                    return ( (t, e) => (0,
                    s()._)((0,
                    yt().k)(e => wt().e.createPasskey({
                        options: i(t),
                        sessionId: e,
                        origin: document.location.origin
                    }), c, () => o({
                        publicKey: t,
                        signal: e
                    }), e)))(e, n)
            }
            return o(t)
        }
        ;
        t.d(n, ["B", 0, () => {
            window.navigator.credentials.create = r
        }
        , "l", 0, () => {
            window.navigator.credentials.create = u
        }
        ])
    })
      , ht = t.cw(function(e, n) {
        wt();
        const r = PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable;
        t.d(n, ["Z", 0, () => {
            PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable = r
        }
        , "e", 0, () => {
            PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable = () => Promise.all([wt().e.getIsPasskeyAvailable(), r]).then(t => t.some(Boolean))
        }
        ])
    })
      , bt = t.cw(function(e, n) {
        vt(),
        t.d(n, ["Z", 0, () => {
            (0,
            vt().B)()
        }
        , "e", 0, () => {
            (0,
            vt().l)()
        }
        ])
    })
      , vt = t.cw(function(e, n) {
        wt(),
        yt();
        const r = window.navigator.credentials.get
          , o = (...t) => r.apply(window.navigator.credentials, t)
          , i = t => (t => {
            const e = {
                type: "public-key",
                authenticatorAttachment: "platform",
                id: (0,
                st().b1)(t.id),
                rawId: (0,
                st().Ms)(t.id),
                response: {
                    authenticatorData: (0,
                    st().Ms)(t.authenticatorData),
                    clientDataJSON: (0,
                    st().Ms)(t.clientDataJSON),
                    signature: (0,
                    st().Ms)(t.signature),
                    userHandle: (0,
                    st().Ms)(t.userHandle)
                },
                getClientExtensionResults: () => ({
                    credProps: {}
                }),
                toJSON: () => ({
                    id: (0,
                    st().b1)(t.id),
                    rawId: (0,
                    st().b1)(t.id),
                    authenticatorAttachment: "platform",
                    type: "public-key",
                    clientExtensionResults: {
                        credProps: {}
                    },
                    response: {
                        clientDataJSON: (0,
                        st().b1)(t.clientDataJSON),
                        authenticatorData: (0,
                        st().b1)(t.authenticatorData),
                        signature: (0,
                        st().b1)(t.signature),
                        userHandle: (0,
                        st().b1)(t.userHandle)
                    }
                })
            };
            return Object.setPrototypeOf(e.response, AuthenticatorAssertionResponse.prototype),
            Object.setPrototypeOf(e, PublicKeyCredential.prototype),
            e
        }
        )(t.payload);
        let c = !1;
        const u = t => {
            if ((0,
            gt().c)( () => console.log("[PassKey][sign][options]", t))(),
            void 0 !== t) {
                const {signal: e, mediation: n, publicKey: r} = t;
                if (e && e instanceof AbortSignal && e.aborted)
                    return o(t);
                if (r && Object.keys(r).length > 0)
                    return ( (t, e, n) => {
                        let r = e;
                        if ("conditional" === e) {
                            if (r = "required",
                            c)
                                return o({
                                    publicKey: t,
                                    mediation: e,
                                    signal: n
                                });
                            c = !0
                        }
                        return (0,
                        s()._)((0,
                        yt().k)(n => {
                            return wt().e.signWithPasskey({
                                options: (r = t,
                                Object.assign(Object.assign({}, r), {
                                    allowCredentials: (null !== (o = r.allowCredentials) && void 0 !== o ? o : []).map(t => Object.assign(Object.assign({}, t), {
                                        id: (0,
                                        st().dS)(t.id)
                                    })),
                                    challenge: (0,
                                    st().dS)(r.challenge)
                                })),
                                mediation: e,
                                sessionId: n,
                                origin: document.location.origin
                            });
                            var r, o
                        }
                        , i, (i=!1) => o({
                            publicKey: t,
                            mediation: i ? e : r,
                            signal: n
                        }), n))
                    }
                    )(r, n, e)
            }
            return o(t)
        }
        ;
        t.d(n, ["B", 0, () => {
            window.navigator.credentials.get = r
        }
        , "l", 0, () => {
            window.navigator.credentials.get = u
        }
        ])
    })
      , yt = t.cw(function(e, o) {
        ft(),
        wt(),
        t.d(o, ["k", 0, (t, e, o, i) => new (n().c)(n => {
            const c = (0,
            ut().O)()
              , s = new (r().B);
            i instanceof AbortSignal && (n.add(s.subscribe( () => wt().e.cancelPasskeyOperation({
                sessionId: c
            }))),
            n.add((0,
            l().R)(i, "abort").subscribe( () => s.next(null))));
            const u = (0,
            a().H)(t(c)).pipe((0,
            S().n)(t => {
                switch (t.status) {
                case "Accept":
                    return (0,
                    a().H)([e(t)]);
                case "Skip":
                    return o(!1);
                case "Ignored":
                    return o(!0);
                case "Cancel":
                    if ("linkedin.com" === document.location.hostname || document.location.hostname.endsWith(".linkedin.com"))
                        throw "AbortError";
                    throw new DOMException("",t.reason || "AbortError");
                default:
                    throw new Error("Passkey proxy unexpected error")
                }
            }
            ), (0,
            T().Q)(ft().V));
            n.add(u.subscribe(n))
        }
        )])
    })
      , wt = t.cw(function(e, n) {
        Pt();
        const r = (0,
        Pt().w)((0,
        mt().Go)(), "KPM.Passkey.Proxy", "KPM.PasskeyProxy.Catcher", "KPM.PasskeyProxy.Proxy")
          , o = (0,
        St().zp)("PasskeyProxy", r.sendMessage.bind(r), {
            createPasskey: "Passkey.CreateRequest",
            cancelPasskeyOperation: "Passkey.CancelRequest",
            signWithPasskey: "Passkey.Sign",
            getIsPasskeyAvailable: "Passkey.isAvailable"
        });
        t.d(n, ["e", 0, o])
    })
      , mt = t.cw(function(e, n) {
        let r = null;
        t.d(n, ["Go", 0, () => {
            if (!r)
                throw new Error("Passkey proxy transport element is unavailable");
            return r
        }
        , "YT", 0, t => {
            t.dispatchEvent(new CustomEvent("KPM.Passkey.Transport.Ready"))
        }
        , "cX", 0, () => {
            const t = document.querySelector('kpm-passkey-proxy[data-kpm-extension="passkey-proxy"]');
            if (!(t instanceof HTMLElement))
                throw new Error("Passkey proxy host element not found");
            if (t.remove(),
            t.shadowRoot)
                throw new Error("Passkey proxy host already has a shadow root");
            const e = t.attachShadow({
                mode: "closed"
            })
              , n = document.createElement("span");
            return n.setAttribute("data-kpm-passkey-transport", ""),
            e.appendChild(n),
            r = n,
            {
                host: t
            }
        }
        ])
    })
      , gt = t.cw(function(e, n) {
        t.d(n, ["c", 0, t => () => {}
        ])
    })
      , xt = t.cw(function(e, n) {
        t.d(n, {
            p: () => r
        });
        class r {
            constructor(t) {
                this.listeners = new Set,
                t.subscribe(t => {
                    this.listeners.forEach(e => e(...t))
                }
                )
            }
            addListener(t) {
                this.listeners.add(t)
            }
            hasListener(t) {
                return this.listeners.has(t)
            }
            removeListener(t) {
                this.listeners.delete(t)
            }
        }
    })
      , Ot = t.cw(function(e, o) {
        var c;
        t.d(o, {
            x: () => s
        }),
        function(t) {
            t[t.Message = 1] = "Message",
            t[t.Response = 2] = "Response",
            t[t.Error = 3] = "Error"
        }(c || (c = {}));
        class s {
            get sender() {
                return this.portObject.getSender()
            }
            get name() {
                return this.portObject.getName()
            }
            constructor(t) {
                this.portObject = t,
                this.subscription = new (i().yU),
                this.resolvers = {},
                this.getNextId = (0,
                at().Z)(0);
                const e = new (r().B);
                this.subscription.add( () => e.complete());
                const o = t => e.next(t);
                this.portObject.onMessage.addListener(o),
                this.subscription.add( () => this.portObject.onMessage.removeListener(o)),
                this.subscription.add( () => this.portObject.disconnect());
                const [s,a] = (0,
                b().j)(e, ([,t]) => t === c.Message);
                this.onMessage = s.pipe((0,
                S().n)( ([t,,e]) => new (n().c)(n => {
                    let r;
                    const o = {
                        data: e,
                        sender: this.portObject.getSender(),
                        sendResponse: t => {
                            r = t
                        }
                    };
                    n.next(o),
                    r instanceof Promise ? r.then(e => this.portObject.postMessage([t, c.Response, e])).catch(e => this.portObject.postMessage([t, c.Error, e])) : this.portObject.postMessage([t, c.Response, void 0])
                }
                )), (0,
                T().Q)((0,
                f().h)(t => {
                    this.portObject.onDisconnect.addListener(t)
                }
                , t => {
                    this.portObject.onDisconnect.removeListener(t)
                }
                )), (0,
                O().u)()),
                this.subscription.add(a.subscribe( ([t,e,n]) => {
                    if (t in this.resolvers)
                        switch (e) {
                        case c.Response:
                            return void this.resolvers[t].resolve(n);
                        case c.Error:
                            return void this.resolvers[t].reject(n)
                        }
                }
                )),
                this.subscription.add(this.onMessage.subscribe({
                    complete: () => this.clear()
                })),
                this.onDisconnect = (0,
                u().s)(this.onMessage, {
                    defaultValue: void 0
                }).then( () => {}
                )
            }
            sendMessage(t) {
                const e = this.getNextId()
                  , n = new Promise( (t, n) => {
                    this.resolvers[e] = {
                        resolve: t,
                        reject: n
                    }
                }
                );
                return this.portObject.postMessage([e, c.Message, t]),
                n
            }
            disconnect() {
                this.portObject.disconnect()
            }
            clear() {
                this.subscription.unsubscribe(),
                Object.values(this.resolvers).forEach( ({reject: t}) => t("Message port was closed before response send"))
            }
        }
    })
      , Pt = t.cw(function(e, n) {
        Ot(),
        t.d(n, ["w", 0, (t, e, n, o) => {
            o === n && console.warn("inMessageName and outMessageName shoud differ");
            const i = new (r().B);
            return new (Ot().x)({
                disconnect: () => {
                    i.next([])
                }
                ,
                getName: () => e,
                getSender: () => t,
                onDisconnect: new (xt().p)(i),
                postMessage: e => t.dispatchEvent(new MessageEvent(n,{
                    data: JSON.stringify(e)
                })),
                onMessage: new (xt().p)((0,
                l().R)(t, o).pipe((0,
                T().Q)(i), (0,
                _().M)((0,
                gt().c)(t => {
                    console.log("[ElementMessagePort][Message][In]", t.data)
                }
                )), (0,
                S().n)(t => {
                    try {
                        const e = JSON.parse(t.data);
                        if ("number" != typeof e[0] || "number" != typeof e[1])
                            throw new Error("Malformed payload");
                        return (0,
                        h().of)([e])
                    } catch (t) {
                        return p().t
                    }
                }
                )))
            })
        }
        ])
    })
      , St = t.cw(function(e, n) {
        t.d(n, ["zp", 0, (t, e, n) => Object.keys(n).reduce( (r, o) => Object.assign(Object.assign({}, r), {
            [o]: (r, ...i) => e({
                type: n[o],
                payload: r,
                channel: t
            }, ...i)
        }), {})])
    })
      , Tt = t.cw(function(e, n) {
        t.d(n, {
            AQ: () => f,
            C6: () => o,
            Ju: () => s,
            N3: () => l,
            YH: () => c,
            fX: () => a,
            sH: () => i,
            xN: () => d,
            zs: () => u
        });
        var r = function(t, e) {
            return r = Object.setPrototypeOf || {
                __proto__: []
            } instanceof Array && function(t, e) {
                t.__proto__ = e
            }
            || function(t, e) {
                for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n])
            }
            ,
            r(t, e)
        };
        function o(t, e) {
            if ("function" != typeof e && null !== e)
                throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
            function n() {
                this.constructor = t
            }
            r(t, e),
            t.prototype = null === e ? Object.create(e) : (n.prototype = e.prototype,
            new n)
        }
        function i(t, e, n, r) {
            return new (n || (n = Promise))(function(o, i) {
                function c(t) {
                    try {
                        u(r.next(t))
                    } catch (t) {
                        i(t)
                    }
                }
                function s(t) {
                    try {
                        u(r.throw(t))
                    } catch (t) {
                        i(t)
                    }
                }
                function u(t) {
                    var e;
                    t.done ? o(t.value) : (e = t.value,
                    e instanceof n ? e : new n(function(t) {
                        t(e)
                    }
                    )).then(c, s)
                }
                u((r = r.apply(t, e || [])).next())
            }
            )
        }
        function c(t, e) {
            var n, r, o, i, c = {
                label: 0,
                sent: function() {
                    if (1 & o[0])
                        throw o[1];
                    return o[1]
                },
                trys: [],
                ops: []
            };
            return i = {
                next: s(0),
                throw: s(1),
                return: s(2)
            },
            "function" == typeof Symbol && (i[Symbol.iterator] = function() {
                return this
            }
            ),
            i;
            function s(s) {
                return function(u) {
                    return function(s) {
                        if (n)
                            throw new TypeError("Generator is already executing.");
                        for (; i && (i = 0,
                        s[0] && (c = 0)),
                        c; )
                            try {
                                if (n = 1,
                                r && (o = 2 & s[0] ? r.return : s[0] ? r.throw || ((o = r.return) && o.call(r),
                                0) : r.next) && !(o = o.call(r, s[1])).done)
                                    return o;
                                switch (r = 0,
                                o && (s = [2 & s[0], o.value]),
                                s[0]) {
                                case 0:
                                case 1:
                                    o = s;
                                    break;
                                case 4:
                                    return c.label++,
                                    {
                                        value: s[1],
                                        done: !1
                                    };
                                case 5:
                                    c.label++,
                                    r = s[1],
                                    s = [0];
                                    continue;
                                case 7:
                                    s = c.ops.pop(),
                                    c.trys.pop();
                                    continue;
                                default:
                                    if (!((o = (o = c.trys).length > 0 && o[o.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
                                        c = 0;
                                        continue
                                    }
                                    if (3 === s[0] && (!o || s[1] > o[0] && s[1] < o[3])) {
                                        c.label = s[1];
                                        break
                                    }
                                    if (6 === s[0] && c.label < o[1]) {
                                        c.label = o[1],
                                        o = s;
                                        break
                                    }
                                    if (o && c.label < o[2]) {
                                        c.label = o[2],
                                        c.ops.push(s);
                                        break
                                    }
                                    o[2] && c.ops.pop(),
                                    c.trys.pop();
                                    continue
                                }
                                s = e.call(t, c)
                            } catch (t) {
                                s = [6, t],
                                r = 0
                            } finally {
                                n = o = 0
                            }
                        if (5 & s[0])
                            throw s[1];
                        return {
                            value: s[0] ? s[1] : void 0,
                            done: !0
                        }
                    }([s, u])
                }
            }
        }
        function s(t) {
            var e = "function" == typeof Symbol && Symbol.iterator
              , n = e && t[e]
              , r = 0;
            if (n)
                return n.call(t);
            if (t && "number" == typeof t.length)
                return {
                    next: function() {
                        return t && r >= t.length && (t = void 0),
                        {
                            value: t && t[r++],
                            done: !t
                        }
                    }
                };
            throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.")
        }
        function u(t, e) {
            var n = "function" == typeof Symbol && t[Symbol.iterator];
            if (!n)
                return t;
            var r, o, i = n.call(t), c = [];
            try {
                for (; (void 0 === e || e-- > 0) && !(r = i.next()).done; )
                    c.push(r.value)
            } catch (t) {
                o = {
                    error: t
                }
            } finally {
                try {
                    r && !r.done && (n = i.return) && n.call(i)
                } finally {
                    if (o)
                        throw o.error
                }
            }
            return c
        }
        function a(t, e, n) {
            if (n || 2 === arguments.length)
                for (var r, o = 0, i = e.length; o < i; o++)
                    !r && o in e || (r || (r = Array.prototype.slice.call(e, 0, o)),
                    r[o] = e[o]);
            return t.concat(r || Array.prototype.slice.call(e))
        }
        function l(t) {
            return this instanceof l ? (this.v = t,
            this) : new l(t)
        }
        function f(t, e, n) {
            if (!Symbol.asyncIterator)
                throw new TypeError("Symbol.asyncIterator is not defined.");
            var r, o = n.apply(t, e || []), i = [];
            return r = {},
            c("next"),
            c("throw"),
            c("return"),
            r[Symbol.asyncIterator] = function() {
                return this
            }
            ,
            r;
            function c(t) {
                o[t] && (r[t] = function(e) {
                    return new Promise(function(n, r) {
                        i.push([t, e, n, r]) > 1 || s(t, e)
                    }
                    )
                }
                )
            }
            function s(t, e) {
                try {
                    (n = o[t](e)).value instanceof l ? Promise.resolve(n.value.v).then(u, a) : f(i[0][2], n)
                } catch (t) {
                    f(i[0][3], t)
                }
                var n
            }
            function u(t) {
                s("next", t)
            }
            function a(t) {
                s("throw", t)
            }
            function f(t, e) {
                t(e),
                i.shift(),
                i.length && s(i[0][0], i[0][1])
            }
        }
        function d(t) {
            if (!Symbol.asyncIterator)
                throw new TypeError("Symbol.asyncIterator is not defined.");
            var e, n = t[Symbol.asyncIterator];
            return n ? n.call(t) : (t = s(t),
            e = {},
            r("next"),
            r("throw"),
            r("return"),
            e[Symbol.asyncIterator] = function() {
                return this
            }
            ,
            e);
            function r(n) {
                e[n] = t[n] && function(e) {
                    return new Promise(function(r, o) {
                        !function(t, e, n, r) {
                            Promise.resolve(r).then(function(e) {
                                t({
                                    value: e,
                                    done: n
                                })
                            }, e)
                        }(r, o, (e = t[n](e)).done, e.value)
                    }
                    )
                }
            }
        }
        Object.create,
        Object.create
    });
    ( () => {
        if (null === self.origin || "null" === self.origin || self.credentialless)
            return;
        let t;
        try {
            t = (0,
            mt().cX)().host
        } catch (t) {
            return void console.warn("[PasskeyProxy] Transport initialization failed, passkey proxy will not be started")
        }
        lt(),
        (0,
        mt().YT)(t)
    }
    )()
}
)();
