(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();function wM(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var cd={exports:{}},ol={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $v;function DM(){if($v)return ol;$v=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return ol.Fragment=e,ol.jsx=i,ol.jsxs=i,ol}var t_;function UM(){return t_||(t_=1,cd.exports=DM()),cd.exports}var Ft=UM(),fd={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e_;function NM(){if(e_)return ce;e_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(T){return T===null||typeof T!="object"?null:(T=M&&T[M]||T["@@iterator"],typeof T=="function"?T:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function O(T,I,ut){this.props=T,this.context=I,this.refs=S,this.updater=ut||w}O.prototype.isReactComponent={},O.prototype.setState=function(T,I){if(typeof T!="object"&&typeof T!="function"&&T!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,T,I,"setState")},O.prototype.forceUpdate=function(T){this.updater.enqueueForceUpdate(this,T,"forceUpdate")};function L(){}L.prototype=O.prototype;function U(T,I,ut){this.props=T,this.context=I,this.refs=S,this.updater=ut||w}var X=U.prototype=new L;X.constructor=U,y(X,O.prototype),X.isPureReactComponent=!0;var G=Array.isArray;function P(){}var H={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function R(T,I,ut){var et=ut.ref;return{$$typeof:o,type:T,key:I,ref:et!==void 0?et:null,props:ut}}function B(T,I){return R(T.type,I,T.props)}function ft(T){return typeof T=="object"&&T!==null&&T.$$typeof===o}function nt(T){var I={"=":"=0",":":"=2"};return"$"+T.replace(/[=:]/g,function(ut){return I[ut]})}var J=/\/+/g;function pt(T,I){return typeof T=="object"&&T!==null&&T.key!=null?nt(""+T.key):I.toString(36)}function Y(T){switch(T.status){case"fulfilled":return T.value;case"rejected":throw T.reason;default:switch(typeof T.status=="string"?T.then(P,P):(T.status="pending",T.then(function(I){T.status==="pending"&&(T.status="fulfilled",T.value=I)},function(I){T.status==="pending"&&(T.status="rejected",T.reason=I)})),T.status){case"fulfilled":return T.value;case"rejected":throw T.reason}}throw T}function rt(T,I,ut,et,_t){var Dt=typeof T;(Dt==="undefined"||Dt==="boolean")&&(T=null);var bt=!1;if(T===null)bt=!0;else switch(Dt){case"bigint":case"string":case"number":bt=!0;break;case"object":switch(T.$$typeof){case o:case e:bt=!0;break;case _:return bt=T._init,rt(bt(T._payload),I,ut,et,_t)}}if(bt)return _t=_t(T),bt=et===""?"."+pt(T,0):et,G(_t)?(ut="",bt!=null&&(ut=bt.replace(J,"$&/")+"/"),rt(_t,I,ut,"",function(qt){return qt})):_t!=null&&(ft(_t)&&(_t=B(_t,ut+(_t.key==null||T&&T.key===_t.key?"":(""+_t.key).replace(J,"$&/")+"/")+bt)),I.push(_t)),1;bt=0;var Mt=et===""?".":et+":";if(G(T))for(var wt=0;wt<T.length;wt++)et=T[wt],Dt=Mt+pt(et,wt),bt+=rt(et,I,ut,Dt,_t);else if(wt=b(T),typeof wt=="function")for(T=wt.call(T),wt=0;!(et=T.next()).done;)et=et.value,Dt=Mt+pt(et,wt++),bt+=rt(et,I,ut,Dt,_t);else if(Dt==="object"){if(typeof T.then=="function")return rt(Y(T),I,ut,et,_t);throw I=String(T),Error("Objects are not valid as a React child (found: "+(I==="[object Object]"?"object with keys {"+Object.keys(T).join(", ")+"}":I)+"). If you meant to render a collection of children, use an array instead.")}return bt}function j(T,I,ut){if(T==null)return T;var et=[],_t=0;return rt(T,et,"","",function(Dt){return I.call(ut,Dt,_t++)}),et}function xt(T){if(T._status===-1){var I=T._result,ut=I();ut.then(function(et){(T._status===0||T._status===-1)&&(T._status=1,T._result=et,ut.status===void 0&&(ut.status="fulfilled",ut.value=et))},function(et){(T._status===0||T._status===-1)&&(T._status=2,T._result=et,ut.status===void 0&&(ut.status="rejected",ut.reason=et))}),T._status===-1&&(T._status=0,T._result=ut)}if(T._status===1)return T._result.default;throw T._result}var Et=typeof reportError=="function"?reportError:function(T){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var I=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof T=="object"&&T!==null&&typeof T.message=="string"?String(T.message):String(T),error:T});if(!window.dispatchEvent(I))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",T);return}console.error(T)};function Tt(T){var I=H.T,ut={};ut.types=I!==null?I.types:null,H.T=ut;try{var et=T(),_t=H.S;_t!==null&&_t(ut,et),typeof et=="object"&&et!==null&&typeof et.then=="function"&&et.then(P,Et)}catch(Dt){Et(Dt)}finally{I!==null&&ut.types!==null&&(I.types=ut.types),H.T=I}}function Kt(T){var I=H.T;if(I!==null){var ut=I.types;ut===null?I.types=[T]:ut.indexOf(T)===-1&&ut.push(T)}else Tt(Kt.bind(null,T))}var ne={map:j,forEach:function(T,I,ut){j(T,function(){I.apply(this,arguments)},ut)},count:function(T){var I=0;return j(T,function(){I++}),I},toArray:function(T){return j(T,function(I){return I})||[]},only:function(T){if(!ft(T))throw Error("React.Children.only expected to receive a single React element child.");return T}};return ce.Activity=m,ce.Children=ne,ce.Component=O,ce.Fragment=i,ce.Profiler=u,ce.PureComponent=U,ce.StrictMode=s,ce.Suspense=p,ce.ViewTransition=x,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,ce.__COMPILER_RUNTIME={__proto__:null,c:function(T){return H.H.useMemoCache(T)}},ce.addTransitionType=Kt,ce.cache=function(T){return function(){return T.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(T,I,ut){if(T==null)throw Error("The argument must be a React element, but you passed "+T+".");var et=y({},T.props),_t=T.key;if(I!=null)for(Dt in I.key!==void 0&&(_t=""+I.key),I)!D.call(I,Dt)||Dt==="key"||Dt==="__self"||Dt==="__source"||Dt==="ref"&&I.ref===void 0||(et[Dt]=I[Dt]);var Dt=arguments.length-2;if(Dt===1)et.children=ut;else if(1<Dt){for(var bt=Array(Dt),Mt=0;Mt<Dt;Mt++)bt[Mt]=arguments[Mt+2];et.children=bt}return R(T.type,_t,et)},ce.createContext=function(T){return T={$$typeof:h,_currentValue:T,_currentValue2:T,_threadCount:0,Provider:null,Consumer:null},T.Provider=T,T.Consumer={$$typeof:f,_context:T},T},ce.createElement=function(T,I,ut){var et,_t={},Dt=null;if(I!=null)for(et in I.key!==void 0&&(Dt=""+I.key),I)D.call(I,et)&&et!=="key"&&et!=="__self"&&et!=="__source"&&(_t[et]=I[et]);var bt=arguments.length-2;if(bt===1)_t.children=ut;else if(1<bt){for(var Mt=Array(bt),wt=0;wt<bt;wt++)Mt[wt]=arguments[wt+2];_t.children=Mt}if(T&&T.defaultProps)for(et in bt=T.defaultProps,bt)_t[et]===void 0&&(_t[et]=bt[et]);return R(T,Dt,_t)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(T){return{$$typeof:d,render:T}},ce.isValidElement=ft,ce.lazy=function(T){return{$$typeof:_,_payload:{_status:-1,_result:T},_init:xt}},ce.memo=function(T,I){return{$$typeof:g,type:T,compare:I===void 0?null:I}},ce.startTransition=Tt,ce.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},ce.use=function(T){return H.H.use(T)},ce.useActionState=function(T,I,ut){return H.H.useActionState(T,I,ut)},ce.useCallback=function(T,I){return H.H.useCallback(T,I)},ce.useContext=function(T){return H.H.useContext(T)},ce.useDebugValue=function(){},ce.useDeferredValue=function(T,I){return H.H.useDeferredValue(T,I)},ce.useEffect=function(T,I){return H.H.useEffect(T,I)},ce.useEffectEvent=function(T){return H.H.useEffectEvent(T)},ce.useId=function(){return H.H.useId()},ce.useImperativeHandle=function(T,I,ut){return H.H.useImperativeHandle(T,I,ut)},ce.useInsertionEffect=function(T,I){return H.H.useInsertionEffect(T,I)},ce.useLayoutEffect=function(T,I){return H.H.useLayoutEffect(T,I)},ce.useMemo=function(T,I){return H.H.useMemo(T,I)},ce.useOptimistic=function(T,I){return H.H.useOptimistic(T,I)},ce.useReducer=function(T,I,ut){return H.H.useReducer(T,I,ut)},ce.useRef=function(T){return H.H.useRef(T)},ce.useState=function(T){return H.H.useState(T)},ce.useSyncExternalStore=function(T,I,ut){return H.H.useSyncExternalStore(T,I,ut)},ce.useTransition=function(){return H.H.useTransition()},ce.version="19.3.1",ce}var n_;function zp(){return n_||(n_=1,fd.exports=NM()),fd.exports}var an=zp();const LM=wM(an);var hd={exports:{}},ll={},dd={exports:{}},pd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i_;function OM(){return i_||(i_=1,(function(o){function e(Y,rt){var j=Y.length;Y.push(rt);t:for(;0<j;){var xt=j-1>>>1,Et=Y[xt];if(0<u(Et,rt))Y[xt]=rt,Y[j]=Et,j=xt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var rt=Y[0],j=Y.pop();if(j!==rt){Y[0]=j;t:for(var xt=0,Et=Y.length,Tt=Et>>>1;xt<Tt;){var Kt=2*(xt+1)-1,ne=Y[Kt],T=Kt+1,I=Y[T];if(0>u(ne,j))T<Et&&0>u(I,ne)?(Y[xt]=I,Y[T]=j,xt=T):(Y[xt]=ne,Y[Kt]=j,xt=Kt);else if(T<Et&&0>u(I,j))Y[xt]=I,Y[T]=j,xt=T;else break t}}return rt}function u(Y,rt){var j=Y.sortIndex-rt.sortIndex;return j!==0?j:Y.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],_=1,m=null,x=3,M=!1,b=!1,w=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function U(Y){for(var rt=i(g);rt!==null;){if(rt.callback===null)s(g);else if(rt.startTime<=Y)s(g),rt.sortIndex=rt.expirationTime,e(p,rt);else break;rt=i(g)}}function X(Y){if(w=!1,U(Y),!b)if(i(p)!==null)b=!0,G||(G=!0,ft());else{var rt=i(g);rt!==null&&pt(X,rt.startTime-Y)}}var G=!1,P=-1,H=5,D=-1;function R(){return y?!0:!(o.unstable_now()-D<H)}function B(){if(y=!1,G){var Y=o.unstable_now();D=Y;var rt=!0;try{t:{b=!1,w&&(w=!1,O(P),P=-1),M=!0;var j=x;try{e:{for(U(Y),m=i(p);m!==null&&!(m.expirationTime>Y&&R());){var xt=m.callback;if(typeof xt=="function"){m.callback=null,x=m.priorityLevel;var Et=xt(m.expirationTime<=Y);if(Y=o.unstable_now(),typeof Et=="function"){m.callback=Et,U(Y),rt=!0;break e}m===i(p)&&s(p),U(Y)}else s(p);m=i(p)}if(m!==null)rt=!0;else{var Tt=i(g);Tt!==null&&pt(X,Tt.startTime-Y),rt=!1}}break t}finally{m=null,x=j,M=!1}rt=void 0}}finally{rt?ft():G=!1}}}var ft;if(typeof L=="function")ft=function(){L(B)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,J=nt.port2;nt.port1.onmessage=B,ft=function(){J.postMessage(null)}}else ft=function(){S(B,0)};function pt(Y,rt){P=S(function(){Y(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Y){switch(x){case 1:case 2:case 3:var rt=3;break;default:rt=x}var j=x;x=rt;try{return Y()}finally{x=j}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,rt){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var j=x;x=Y;try{return rt()}finally{x=j}},o.unstable_scheduleCallback=function(Y,rt,j){var xt=o.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?xt+j:xt):j=xt,Y){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=j+Et,Y={id:_++,callback:rt,priorityLevel:Y,startTime:j,expirationTime:Et,sortIndex:-1},j>xt?(Y.sortIndex=j,e(g,Y),i(p)===null&&Y===i(g)&&(w?(O(P),P=-1):w=!0,pt(X,j-xt))):(Y.sortIndex=Et,e(p,Y),b||M||(b=!0,G||(G=!0,ft()))),Y},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(Y){var rt=x;return function(){var j=x;x=rt;try{return Y.apply(this,arguments)}finally{x=j}}}})(pd)),pd}var a_;function PM(){return a_||(a_=1,dd.exports=OM()),dd.exports}var md={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r_;function zM(){if(r_)return Nn;r_=1;var o=zp();function e(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,m,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:_,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Nn.browser=function(_){return{$$typeof:f,_reason:_}},Nn.createPortal=function(_,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(_,m,null,x)},Nn.flushSync=function(_){var m=p.T,x=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=m,s.p=x,s.d.f()}},Nn.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(_,m))},Nn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Nn.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var x=m.as,M=g(x,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,w=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:w}):x==="script"&&s.d.X(_,{crossOrigin:M,integrity:b,fetchPriority:w,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Nn.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=g(m.as,m.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(_)},Nn.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,M=g(x,m.crossOrigin);s.d.L(_,x,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Nn.preloadModule=function(_,m){if(typeof _=="string")if(m){var x=g(m.as,m.crossOrigin);s.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(_)},Nn.requestFormReset=function(_){s.d.r(_)},Nn.unstable_batchedUpdates=function(_,m){return _(m)},Nn.useFormState=function(_,m,x){return p.H.useFormState(_,m,x)},Nn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Nn.version="19.3.1",Nn}var s_;function BM(){if(s_)return md.exports;s_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),md.exports=zM(),md.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var o_;function IM(){if(o_)return ll;o_=1;var o=PM(),e=zp(),i=BM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){a=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return p(l),t;if(c===r)return p(l),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=l,r=c;else{for(var v=!1,E=l.child;E;){if(E===a){v=!0,a=l,r=c;break}if(E===r){v=!0,r=l,a=c;break}E=E.sibling}if(!v){for(E=c.child;E;){if(E===a){v=!0,a=c,r=l;break}if(E===r){v=!0,r=c,a=l;break}E=E.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=x(t);return a===null||w(n,t,a.child,{foundSelf:!1}),n}function w(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&w(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,O=null;function L(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function U(t,n,a){return t===a?(O=t,!1):t===n?(O!==null&&(S=t),!0):!1}function X(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,n,a){for(var r=0,l=t;l;l=a(l))r++;l=0;for(var c=n;c;c=a(c))l++;for(;0<r-l;)t=a(t),r--;for(;0<l-r;)n=a(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,H=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),ft=Symbol.for("react.strict_mode"),nt=Symbol.for("react.profiler"),J=Symbol.for("react.consumer"),pt=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Tt=Symbol.for("react.activity"),Kt=Symbol.for("react.legacy_hidden"),ne=Symbol.for("react.memo_cache_sentinel"),T=Symbol.for("react.view_transition"),I=Symbol.for("react.recoverable"),ut=Symbol.iterator;function et(t){return t===null||typeof t!="object"?null:(t=ut&&t[ut]||t["@@iterator"],typeof t=="function"?t:null)}var _t=Symbol.for("react.client.reference");function Dt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===_t?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case nt:return"Profiler";case ft:return"StrictMode";case rt:return"Suspense";case j:return"SuspenseList";case Tt:return"Activity";case T:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case pt:return t.displayName||"Context";case J:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:Dt(t.type)||"Memo";case Et:n=t._payload,t=t._init;try{return Dt(t(n))}catch{}}return null}var bt=Array.isArray,Mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt={pending:!1,data:null,method:null,action:null},F=[],Ae=-1;function Qt(t){return{current:t}}function Wt(t){0>Ae||(t.current=F[Ae],F[Ae]=null,Ae--)}function Rt(t,n){Ae++,F[Ae]=t.current,t.current=n}var ue=Qt(null),kt=Qt(null),N=Qt(null),A=Qt(null);function at(t,n){switch(Rt(N,n),Rt(kt,t),Rt(ue,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?lv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=lv(n),t=uv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Wt(ue),Rt(ue,t)}function mt(){Wt(ue),Wt(kt),Wt(N)}function St(t){var n=t.memoizedState;n!==null&&(Os._currentValue=n.memoizedState,Rt(A,t)),n=ue.current;var a=uv(n,t.type);n!==a&&(Rt(kt,t),Rt(ue,a))}function ht(t){kt.current===t&&(Wt(ue),Wt(kt)),A.current===t&&(Wt(A),Os._currentValue=qt)}var jt,Pt;function zt(t){if(jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",Pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+Pt}var pe=!1;function Ct(t,n){if(!t||pe)return"";pe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Lt){var q=Lt}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Lt){q=Lt}vt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Lt){q=Lt}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Lt){if(Lt&&q&&typeof Lt.stack=="string")return[Lt.stack,q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),v=c[0],E=c[1];if(v&&E){var z=v.split(`
`),Z=E.split(`
`);for(l=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Z.length&&!Z[l].includes("DetermineComponentFrameRoot");)l++;if(r===z.length||l===Z.length)for(r=z.length-1,l=Z.length-1;1<=r&&0<=l&&z[r]!==Z[l];)l--;for(;1<=r&&0<=l;r--,l--)if(z[r]!==Z[l]){if(r!==1||l!==1)do if(r--,l--,0>l||z[r]!==Z[l]){var st=`
`+z[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{pe=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?zt(a):""}function $(t,n){switch(t.tag){case 26:case 27:case 5:return zt(t.type);case 16:return zt("Lazy");case 13:return t.child!==n&&n!==null?zt("Suspense Fallback"):zt("Suspense");case 19:return zt("SuspenseList");case 0:case 15:return Ct(t.type,!1);case 11:return Ct(t.type.render,!1);case 1:return Ct(t.type,!0);case 31:return zt("Activity");case 30:return zt("ViewTransition");default:return""}}function Bt(t){try{var n="",a=null;do n+=$(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Jt=Object.prototype.hasOwnProperty,Ot=o.unstable_scheduleCallback,oe=o.unstable_cancelCallback,re=o.unstable_shouldYield,De=o.unstable_requestPaint,k=o.unstable_now,Gt=o.unstable_getCurrentPriorityLevel,dt=o.unstable_ImmediatePriority,yt=o.unstable_UserBlockingPriority,Vt=o.unstable_NormalPriority,Xt=o.unstable_LowPriority,fe=o.unstable_IdlePriority,Qe=o.log,_n=o.unstable_setDisableYieldValue,Re=null,je=null;function xn(t){if(typeof Qe=="function"&&_n(t),je&&typeof je.setStrictMode=="function")try{je.setStrictMode(Re,t)}catch{}}var Ln=Math.clz32?Math.clz32:go,Cl=Math.log,Ki=Math.LN2;function go(t){return t>>>=0,t===0?32:31-(Cl(t)/Ki|0)|0}var gr=256,vr=262144,Ji=4194304;function Ii(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function $i(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=Ii(r):(v&=E,v!==0?l=Ii(v):a||(a=E&~t,a!==0&&(l=Ii(a))))):(E=r&~c,E!==0?l=Ii(E):v!==0?l=Ii(v):a||(a=r&~t,a!==0&&(l=Ii(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Ua(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function vo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Ln(a),l=1<<r;n|=t[r],a&=~l}return n}function Bc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wl(){var t=Ji;return Ji<<=1,(Ji&62914560)===0&&(Ji=4194304),t}function _o(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function _r(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ic(t,n,a,r,l,c){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,z=t.expirationTimes,Z=t.hiddenUpdates;for(a=v&~a;0<a;){var st=31-Ln(a),vt=1<<st;E[st]=0,z[st]=-1;var q=Z[st];if(q!==null)for(Z[st]=null,st=0;st<q.length;st++){var it=q[st];it!==null&&(it.lane&=-536870913)}a&=~vt}r!==0&&Dl(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(v&~n))}function Dl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Ln(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function C(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Ln(a),l=1<<r;l&n|t[r]&n&&(t[r]|=n),a&=~l}}function Q(t,n){var a=n&-n;return a=(a&42)!==0?1:ot(a),(a&(t.suspendedLanes|n))!==0?0:a}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ct(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=wt.p;return t!==0?t:(t=window.event,t===void 0?32:qv(t.type))}function At(t,n){var a=wt.p;try{return wt.p=t,n()}finally{wt.p=a}}var Nt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Nt,It="__reactProps$"+Nt,ie="__reactContainer$"+Nt,le="__reactEvents$"+Nt,ee="__reactListeners$"+Nt,Ce="__reactHandles$"+Nt,Ue="__reactResources$"+Nt,Ye="__reactMarker$"+Nt,Ve="__reactLoad$"+Nt;function xe(t){delete t[Ut],delete t[It],delete t[ee],delete t[Ce]}function $t(t){var n;if(n=t[Ut])return n;for(var a=t.parentNode;a;){if(n=a[ie]||a[Ut]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Av(t);t!==null;){if(a=t[Ut])return a;t=Av(t)}return n}t=a,a=t.parentNode}return null}function Ke(t){if(t=t[Ut]||t[ie]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Sn(t){var n=t[Ue];return n||(n=t[Ue]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[Ye]=!0}function On(t){t[Ve]=void 0}var Na=new Set,Xe={};function ln(t,n){pn(t,n),pn(t+"Capture",n)}function pn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Na.add(n[t])}var bn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},Kr={};function ta(t){return Jt.call(Kr,t)?!0:Jt.call(An,t)?!1:bn.test(t)?Kr[t]=!0:(An[t]=!0,!1)}var Ne=!1;function jp(){var t=Ne;return Ne=!1,t}function Ul(t,n,a){if(ta(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Nl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ea(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Zp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Zx(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(v){a=""+v,c.call(this,v)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Fc(t){if(!t._valueTracker){var n=Zp(t)?"checked":"value";t._valueTracker=Zx(t,n,""+t[n])}}function Qp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Zp(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Qx=/[\n"\\]/g;function fi(t){return t.replace(Qx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Hc(t,n,a,r,l,c,v,E){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?Gc(t,ti(t.value)):Gc(t,ti(n)):a!=null?Gc(t,ti(a)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ti(E):t.removeAttribute("name")}function Kp(t,n,a,r,l,c,v,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Fc(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),Fc(t)}function Gc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Jr(t,n,a,r){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Jp(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function $p(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(bt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Fc(t)}function $r(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Kx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function tm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Kx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function em(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ne=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&a[l]!==r&&(tm(t,l,r),Ne=!0)}else for(var c in n)n.hasOwnProperty(c)&&tm(t,c,n[c])}function Vc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$x=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ll(t){return $x.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var Xc=null;function kc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ts=null,es=null;function nm(t){var n=Ke(t);if(n&&(t=n.stateNode)){var a=t[It]||null;t:switch(t=n.stateNode,n.type){case"input":if(Hc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var l=r[It]||null;if(!l)throw Error(s(90));Hc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Qp(r)}break t;case"textarea":Jp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Jr(t,!!a.multiple,n,!1)}}}var Yc=!1;function im(t,n,a){if(Yc)return t(n,a);Yc=!0;try{var r=t(n);return r}finally{if(Yc=!1,(ts!==null||es!==null)&&(Lu(),ts&&(n=ts,t=es,es=ts=null,nm(n),t)))for(n=0;n<t.length;n++)nm(t[n])}}function xo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[It]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var na=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qc=!1;if(na)try{var So={};Object.defineProperty(So,"passive",{get:function(){qc=!0}}),window.addEventListener("test",So,So),window.removeEventListener("test",So,So)}catch{qc=!1}var La=null,Wc=null,Ol=null;function am(){if(Ol)return Ol;var t,n=Wc,a=n.length,r,l="value"in La?La.value:La.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var v=a-t;for(r=1;r<=v&&n[a-r]===l[c-r];r++);return Ol=l.slice(t,1<r?1-r:void 0)}function Pl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function zl(){return!0}function rm(){return!1}function Fn(t){function n(a,r,l,c,v){this._reactName=a,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=v,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?zl:rm,this.isPropagationStopped=rm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zl)},persist:function(){},isPersistent:zl}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bl=Fn(Oa),yo=P({},Oa,{view:0,detail:0}),tS=Fn(yo),jc,Zc,Mo,Il=P({},yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mo&&(Mo&&t.type==="mousemove"?(jc=t.screenX-Mo.screenX,Zc=t.screenY-Mo.screenY):Zc=jc=0,Mo=t),jc)},movementY:function(t){return"movementY"in t?t.movementY:Zc}}),sm=Fn(Il),eS=P({},Il,{dataTransfer:0}),nS=Fn(eS),iS=P({},yo,{relatedTarget:0}),Qc=Fn(iS),aS=P({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),rS=Fn(aS),sS=P({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),oS=Fn(sS),lS=P({},Oa,{data:0}),om=Fn(lS),uS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=fS[t])?!!n[t]:!1}function Kc(){return hS}var dS=P({},yo,{key:function(t){if(t.key){var n=uS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Pl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kc,charCode:function(t){return t.type==="keypress"?Pl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Pl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),pS=Fn(dS),mS=P({},Il,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lm=Fn(mS),gS=P({},Oa,{submitter:0}),vS=Fn(gS),_S=P({},yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kc}),xS=Fn(_S),SS=P({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),yS=Fn(SS),MS=P({},Il,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ES=Fn(MS),TS=P({},Oa,{newState:0,oldState:0,source:0}),bS=Fn(TS),AS=[9,13,27,32],Jc=na&&"CompositionEvent"in window,Eo=null;na&&"documentMode"in document&&(Eo=document.documentMode);var RS=na&&"TextEvent"in window&&!Eo,um=na&&(!Jc||Eo&&8<Eo&&11>=Eo),cm=" ",fm=!1;function hm(t,n){switch(t){case"keyup":return AS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ns=!1;function CS(t,n){switch(t){case"compositionend":return dm(n);case"keypress":return n.which!==32?null:(fm=!0,cm);case"textInput":return t=n.data,t===cm&&fm?null:t;default:return null}}function wS(t,n){if(ns)return t==="compositionend"||!Jc&&hm(t,n)?(t=am(),Ol=Wc=La=null,ns=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return um&&n.locale!=="ko"?null:n.data;default:return null}}var DS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!DS[t.type]:n==="textarea"}function mm(t,n,a,r){ts?es?es.push(r):es=[r]:ts=r,n=Fu(n,"onChange"),0<n.length&&(a=new Bl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var To=null,bo=null;function US(t){nv(t,0)}function Fl(t){var n=Me(t);if(Qp(n))return t}function gm(t,n){if(t==="change")return n}var vm=!1;if(na){var $c;if(na){var tf="oninput"in document;if(!tf){var _m=document.createElement("div");_m.setAttribute("oninput","return;"),tf=typeof _m.oninput=="function"}$c=tf}else $c=!1;vm=$c&&(!document.documentMode||9<document.documentMode)}function xm(){To&&(To.detachEvent("onpropertychange",Sm),bo=To=null)}function Sm(t){if(t.propertyName==="value"&&Fl(bo)){var n=[];mm(n,bo,t,kc(t)),im(US,n)}}function NS(t,n,a){t==="focusin"?(xm(),To=n,bo=a,To.attachEvent("onpropertychange",Sm)):t==="focusout"&&xm()}function LS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Fl(bo)}function OS(t,n){if(t==="click")return Fl(n)}function PS(t,n){if(t==="input"||t==="change")return Fl(n)}function zS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:zS;function Ao(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var l=a[r];if(!Jt.call(n,l)||!ei(t[l],n[l]))return!1}return!0}function ef(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ym(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Mm(t,n){var a=ym(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=ym(a)}}function Em(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Em(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Tm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=ef(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=ef(t.document)}return n}function nf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var BS=na&&"documentMode"in document&&11>=document.documentMode,is=null,af=null,Ro=null,rf=!1;function bm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;rf||is==null||is!==ef(r)||(r=is,"selectionStart"in r&&nf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ro&&Ao(Ro,r)||(Ro=r,r=Fu(af,"onSelect"),0<r.length&&(n=new Bl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=is)))}function xr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var as={animationend:xr("Animation","AnimationEnd"),animationiteration:xr("Animation","AnimationIteration"),animationstart:xr("Animation","AnimationStart"),transitionrun:xr("Transition","TransitionRun"),transitionstart:xr("Transition","TransitionStart"),transitioncancel:xr("Transition","TransitionCancel"),transitionend:xr("Transition","TransitionEnd")},sf={},Am={};na&&(Am=document.createElement("div").style,"AnimationEvent"in window||(delete as.animationend.animation,delete as.animationiteration.animation,delete as.animationstart.animation),"TransitionEvent"in window||delete as.transitionend.transition);function Sr(t){if(sf[t])return sf[t];if(!as[t])return t;var n=as[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Am)return sf[t]=n[a];return t}var Rm=Sr("animationend"),Cm=Sr("animationiteration"),wm=Sr("animationstart"),IS=Sr("transitionrun"),FS=Sr("transitionstart"),HS=Sr("transitioncancel"),Dm=Sr("transitionend"),Um=new Map,of="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");of.push("scrollEnd");function Mi(t,n){Um.set(t,n),ln(n,[t])}var GS=0;function ia(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ai.identifierPrefix;var a=GS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Nm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ts;if(a!==null)for(var r=0;r<a.length;r++){var l=t[a[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function aa(t,n){return t=Nm(t),n=Nm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Hl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],rs=0,lf=0;function Gl(){for(var t=rs,n=lf=rs=0;n<t;){var a=hi[n];hi[n++]=null;var r=hi[n];hi[n++]=null;var l=hi[n];hi[n++]=null;var c=hi[n];if(hi[n++]=null,r!==null&&l!==null){var v=r.pending;v===null?l.next=l:(l.next=v.next,v.next=l),r.pending=l}c!==0&&Lm(a,l,c)}}function Vl(t,n,a,r){hi[rs++]=t,hi[rs++]=n,hi[rs++]=a,hi[rs++]=r,lf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function uf(t,n,a,r){return Vl(t,n,a,r),Xl(t)}function yr(t,n){return Vl(t,null,null,n),Xl(t)}function Lm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Ln(a),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=a|536870912),c):null}function Xl(t){if(50<Zo)throw Zo=0,Nu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ss={};function VS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,n,a,r){return new VS(t,n,a,r)}function cf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ra(t,n){var a=t.alternate;return a===null?(a=Wn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Om(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function kl(t,n,a,r,l,c){var v=0;if(r=t,typeof r=="function")cf(r)&&(v=1);else if(typeof r=="string")v=gM(t,a,ue.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Tt:return t=Wn(31,a,n,l),t.elementType=Tt,t.lanes=c,t;case B:return Mr(a.children,l,c,n);case ft:v=8,l|=24;break;case nt:return t=Wn(12,a,n,l|2),t.elementType=nt,t.lanes=c,t;case rt:return t=Wn(13,a,n,l),t.elementType=rt,t.lanes=c,t;case j:return t=Wn(19,a,n,l),t.elementType=j,t.lanes=c,t;case Kt:case T:return t=l|32,t=Wn(30,a,n,t),t.elementType=T,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case pt:v=10;break t;case J:v=9;break t;case Y:v=11;break t;case xt:v=14;break t;case Et:v=16,r=null;break t}v=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Wn(v,a,n,l),n.elementType=t,n.type=r,n.lanes=c,n}function Mr(t,n,a,r){return t=Wn(7,t,r,n),t.lanes=a,t}function ff(t,n,a){return t=Wn(6,t,null,n),t.lanes=a,t}function Pm(t){var n=Wn(18,null,null,0);return n.stateNode=t,n}function hf(t,n,a){return n=Wn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var zm=new WeakMap;function di(t,n){if(typeof t=="object"&&t!==null){var a=zm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Bt(n)},zm.set(t,n),n)}return{value:t,source:n,stack:Bt(n)}}var os=[],ls=0,Yl=null,Co=0,pi=[],mi=0,Pa=null,Hi=1,Gi="";function sa(t,n){os[ls++]=Co,os[ls++]=Yl,Yl=t,Co=n}function Bm(t,n,a){pi[mi++]=Hi,pi[mi++]=Gi,pi[mi++]=Pa,Pa=t;var r=Hi;t=Gi;var l=32-Ln(r)-1;r&=~(1<<l),a+=1;var c=32-Ln(n)+l;if(30<c){var v=l-l%5;c=(r&(1<<v)-1).toString(32),r>>=v,l-=v,Hi=1<<32-Ln(n)+l|a<<l|r,Gi=c+t}else Hi=1<<c|a<<l|r,Gi=t}function ql(t){t.return!==null&&(sa(t,1),Bm(t,1,0))}function df(t){for(;t===Yl;)Yl=os[--ls],os[ls]=null,Co=os[--ls],os[ls]=null;for(;t===Pa;)Pa=pi[--mi],pi[mi]=null,Gi=pi[--mi],pi[mi]=null,Hi=pi[--mi],pi[mi]=null}function Im(t,n){pi[mi++]=Hi,pi[mi++]=Gi,pi[mi++]=Pa,Hi=n.id,Gi=n.overflow,Pa=t}var yn=null,qe=null,ve=!1,za=null,gi=!1,pf=Error(s(519));function Ba(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wo(di(n,t)),pf}function Fm(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ut]=t,n[It]=r,a){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(a=0;a<Ko.length;a++)ye(Ko[a],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),Kp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),$p(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||sv(n.textContent,a)?(r.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),r.onScroll!=null&&ye("scroll",n),r.onScrollEnd!=null&&ye("scrollend",n),r.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||Ba(t,!0)}function Wl(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:yn=yn.return}}function us(t){if(t!==yn)return!1;if(!ve)return Wl(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||kh(t.type,t.memoizedProps)),a=!a),a&&qe&&Ba(t),Wl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=bv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=bv(t)}else n===27?(n=qe,$a(t.type)?(t=$h,$h=null,qe=t):qe=n):qe=yn?_i(t.stateNode.nextSibling):null;return!0}function Er(){qe=yn=null,ve=!1}function mf(){var t=za;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),za=null),t}function wo(t){za===null?za=[t]:za.push(t)}var gf=Qt(null),Tr=null,oa=null;function Ia(t,n,a){Rt(gf,n._currentValue),n._currentValue=a}function la(t){t._currentValue=gf.current,Wt(gf)}function jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function vf(t,n,a,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var v=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var z=0;z<n.length;z++)if(E.context===n[z]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),jl(c.return,a,t),r||(v=null);break t}c=E.next}}else if(l.tag===18){if(v=l.return,v===null)throw Error(s(341));v.lanes|=a,c=v.alternate,c!==null&&(c.lanes|=a),jl(v,a,t),v=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,v=l.alternate,v!==null&&(v.lanes|=a),jl(l.return,a,t),v=l.child,v=v!==null?v.sibling:null):v=l.child;if(v!==null)v.return=l;else for(v=l;v!==null;){if(v===t){v=null;break}if(l=v.sibling,l!==null){l.return=v.return,v=l;break}v=v.return}l=v}}function br(t,n,a,r){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var v=l.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var E=l.type;ei(l.pendingProps.value,v.value)||(t!==null?t.push(E):t=[E])}}else if(l===A.current){if(v=l.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Os):t=[Os])}l=l.return}return t!==null&&vf(n,t,a,r),n.flags|=262144,t!==null}function Zl(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ar(t){Tr=t,oa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return Hm(Tr,t)}function Ql(t,n){return Tr===null&&Ar(t),Hm(t,n)}function Hm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},oa===null){if(t===null)throw Error(s(308));oa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else oa=oa.next=n;return a}var XS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},kS=o.unstable_scheduleCallback,YS=o.unstable_NormalPriority,un={$$typeof:pt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _f(){return{controller:new XS,data:new Map,refCount:0}}function Do(t){t.refCount--,t.refCount===0&&kS(YS,function(){t.controller.abort()})}function Gm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Uo=null;function qS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var No=null,xf=0,Rr=0,cs=null;function WS(t,n){if(No===null){var a=No=[];xf=0,Rr=Ph(),cs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return xf++,n.then(Vm,Vm),n}function Vm(){if(--xf===0&&(Uo=null,No!==null)){cs!==null&&(cs.status="fulfilled");var t=No;No=null,Rr=0,cs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function jS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),r}var Xm=Mt.S;Mt.S=function(t,n){if(P0=k(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&WS(t,n),Uo!==null)for(var a=Cs;a!==null;)Gm(a,Uo),a=a.next;if(a=t.types,a!==null){for(var r=Cs;r!==null;)Gm(r,a),r=r.next;if(Rr!==0){r=Uo,r===null&&(r=Uo=[]);for(var l=0;l<a.length;l++){var c=a[l];r.indexOf(c)===-1&&r.push(c)}}}Xm!==null&&Xm(t,n)};var Cr=Qt(null);function Sf(){var t=Cr.current;return t!==null?t:ke.pooledCache}function Kl(t,n){n===null?Rt(Cr,Cr.current):Rt(Cr,n.pool)}function km(){var t=Sf();return t===null?null:{parent:un._currentValue,pool:t}}var fs=Error(s(460)),yf=Error(s(474)),Jl=Error(s(542)),$l={then:function(){}};function Ym(t){return t=t.status,t==="fulfilled"||t==="rejected"}function qm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,jm(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,jm(t),t}throw Dr=n,fs}}function wr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Dr=a,fs):a}}var Dr=null;function Wm(){if(Dr===null)throw Error(s(459));var t=Dr;return Dr=null,t}function jm(t){if(t===fs||t===Jl)throw Error(s(483))}var hs=null,Lo=0;function tu(t){var n=Lo;return Lo+=1,hs===null&&(hs=[]),qm(hs,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function eu(t,n){throw n.$$typeof===H?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Zm(t){function n(W,V){if(t){var tt=W.deletions;tt===null?(W.deletions=[V],W.flags|=16):tt.push(V)}}function a(W,V){if(!t)return null;for(;V!==null;)n(W,V),V=V.sibling;return null}function r(W){for(var V=new Map;W!==null;)W.key===null?V.set(W.index,W):V.set(W.key,W),W=W.sibling;return V}function l(W,V){return W=ra(W,V),W.index=0,W.sibling=null,W}function c(W,V,tt){return W.index=tt,t?(tt=W.alternate,tt!==null?(tt=tt.index,tt<V?(W.flags|=2,V):tt):(W.flags|=134217730,V)):(W.flags|=1048576,V)}function v(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function E(W,V,tt,gt){return V===null||V.tag!==6?(V=ff(tt,W.mode,gt),V.return=W,V):(V=l(V,tt),V.return=W,V)}function z(W,V,tt,gt){var Yt=tt.type;return Yt===B?(W=st(W,V,tt.props.children,gt,tt.key),Fa(W,tt),W):V!==null&&(V.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===Et&&wr(Yt)===V.type)?(V=l(V,tt.props),Fa(V,tt),V.return=W,V):(V=kl(tt.type,tt.key,tt.props,null,W.mode,gt),Fa(V,tt),V.return=W,V)}function Z(W,V,tt,gt){return V===null||V.tag!==4||V.stateNode.containerInfo!==tt.containerInfo||V.stateNode.implementation!==tt.implementation?(V=hf(tt,W.mode,gt),V.return=W,V):(V=l(V,tt.children||[]),V.return=W,V)}function st(W,V,tt,gt,Yt){return V===null||V.tag!==7?(V=Mr(tt,W.mode,gt,Yt),V.return=W,V):(V=l(V,tt),V.return=W,V)}function vt(W,V,tt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=ff(""+V,W.mode,tt),V.return=W,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case D:return tt=kl(V.type,V.key,V.props,null,W.mode,tt),Fa(tt,V),tt.return=W,tt;case R:return V=hf(V,W.mode,tt),V.return=W,V;case Et:return V=wr(V),vt(W,V,tt)}if(bt(V)||et(V))return V=Mr(V,W.mode,tt,null),V.return=W,V;if(typeof V.then=="function")return vt(W,tu(V),tt);if(V.$$typeof===pt)return vt(W,Ql(W,V),tt);eu(W,V)}return null}function q(W,V,tt,gt){var Yt=V!==null?V.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Yt!==null?null:E(W,V,""+tt,gt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case D:return tt.key===Yt?z(W,V,tt,gt):null;case R:return tt.key===Yt?Z(W,V,tt,gt):null;case Et:return tt=wr(tt),q(W,V,tt,gt)}if(bt(tt)||et(tt))return Yt!==null?null:st(W,V,tt,gt,null);if(typeof tt.then=="function")return q(W,V,tu(tt),gt);if(tt.$$typeof===pt)return q(W,V,Ql(W,tt),gt);eu(W,tt)}return null}function it(W,V,tt,gt,Yt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return W=W.get(tt)||null,E(V,W,""+gt,Yt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case D:return W=W.get(gt.key===null?tt:gt.key)||null,z(V,W,gt,Yt);case R:return W=W.get(gt.key===null?tt:gt.key)||null,Z(V,W,gt,Yt);case Et:return gt=wr(gt),it(W,V,tt,gt,Yt)}if(bt(gt)||et(gt))return W=W.get(tt)||null,st(V,W,gt,Yt,null);if(typeof gt.then=="function")return it(W,V,tt,tu(gt),Yt);if(gt.$$typeof===pt)return it(W,V,tt,Ql(V,gt),Yt);eu(V,gt)}return null}function Lt(W,V,tt,gt){for(var Yt=null,Te=null,te=V,se=V=0,hn=null;te!==null&&se<tt.length;se++){te.index>se?(hn=te,te=null):hn=te.sibling;var we=q(W,te,tt[se],gt);if(we===null){te===null&&(te=hn);break}t&&te&&we.alternate===null&&n(W,te),V=c(we,V,se),Te===null?Yt=we:Te.sibling=we,Te=we,te=hn}if(se===tt.length)return a(W,te),ve&&sa(W,se),Yt;if(te===null){for(;se<tt.length;se++)te=vt(W,tt[se],gt),te!==null&&(V=c(te,V,se),Te===null?Yt=te:Te.sibling=te,Te=te);return ve&&sa(W,se),Yt}for(te=r(te);se<tt.length;se++)hn=it(te,W,se,tt[se],gt),hn!==null&&(t&&(we=hn.alternate,we!==null&&te.delete(we.key===null?se:we.key)),V=c(hn,V,se),Te===null?Yt=hn:Te.sibling=hn,Te=hn);return t&&te.forEach(function(ar){return n(W,ar)}),ve&&sa(W,se),Yt}function Zt(W,V,tt,gt){if(tt==null)throw Error(s(151));for(var Yt=null,Te=null,te=V,se=V=0,hn=null,we=tt.next();te!==null&&!we.done;se++,we=tt.next()){te.index>se?(hn=te,te=null):hn=te.sibling;var ar=q(W,te,we.value,gt);if(ar===null){te===null&&(te=hn);break}t&&te&&ar.alternate===null&&n(W,te),V=c(ar,V,se),Te===null?Yt=ar:Te.sibling=ar,Te=ar,te=hn}if(we.done)return a(W,te),ve&&sa(W,se),Yt;if(te===null){for(;!we.done;se++,we=tt.next())we=vt(W,we.value,gt),we!==null&&(V=c(we,V,se),Te===null?Yt=we:Te.sibling=we,Te=we);return ve&&sa(W,se),Yt}for(te=r(te);!we.done;se++,we=tt.next())we=it(te,W,se,we.value,gt),we!==null&&(t&&(hn=we.alternate,hn!==null&&te.delete(hn.key===null?se:hn.key)),V=c(we,V,se),Te===null?Yt=we:Te.sibling=we,Te=we);return t&&te.forEach(function(CM){return n(W,CM)}),ve&&sa(W,se),Yt}function de(W,V,tt,gt){if(typeof tt=="object"&&tt!==null&&tt.type===B&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case D:t:{for(var Yt=tt.key;V!==null;){if(V.key===Yt){if(Yt=tt.type,Yt===B){if(V.tag===7){a(W,V.sibling),gt=l(V,tt.props.children),Fa(gt,tt),gt.return=W,W=gt;break t}}else if(V.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===Et&&wr(Yt)===V.type){a(W,V.sibling),gt=l(V,tt.props),Fa(gt,tt),gt.return=W,W=gt;break t}a(W,V);break}else n(W,V);V=V.sibling}tt.type===B?(gt=Mr(tt.props.children,W.mode,gt,tt.key),Fa(gt,tt),gt.return=W,W=gt):(gt=kl(tt.type,tt.key,tt.props,null,W.mode,gt),Fa(gt,tt),gt.return=W,W=gt)}return v(W);case R:t:{for(Yt=tt.key;V!==null;){if(V.key===Yt)if(V.tag===4&&V.stateNode.containerInfo===tt.containerInfo&&V.stateNode.implementation===tt.implementation){a(W,V.sibling),gt=l(V,tt.children||[]),gt.return=W,W=gt;break t}else{a(W,V);break}else n(W,V);V=V.sibling}gt=hf(tt,W.mode,gt),gt.return=W,W=gt}return v(W);case Et:return tt=wr(tt),de(W,V,tt,gt)}if(bt(tt))return Lt(W,V,tt,gt);if(et(tt)){if(Yt=et(tt),typeof Yt!="function")throw Error(s(150));return tt=Yt.call(tt),Zt(W,V,tt,gt)}if(typeof tt.then=="function")return de(W,V,tu(tt),gt);if(tt.$$typeof===pt)return de(W,V,Ql(W,tt),gt);eu(W,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,V!==null&&V.tag===6?(a(W,V.sibling),gt=l(V,tt),gt.return=W,W=gt):(a(W,V),gt=ff(tt,W.mode,gt),gt.return=W,W=gt),v(W)):a(W,V)}return function(W,V,tt,gt){try{Lo=0;var Yt=de(W,V,tt,gt);return hs=null,Yt}catch(te){if(te===fs||te===Jl)throw te;var Te=Wn(29,te,null,W.mode);return Te.lanes=gt,Te.return=W,Te}finally{}}}var Ur=Zm(!0),Qm=Zm(!1),Ha=!1;function Mf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ef(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Oe&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Xl(t),Lm(t,null,a),n}return Vl(t,r,n,a),Xl(t)}function Oo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,C(t,a)}}function Tf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=v:c=c.next=v,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var bf=!1;function Po(){if(bf){var t=cs;if(t!==null)throw t}}function zo(t,n,a,r){bf=!1;var l=t.updateQueue;Ha=!1;var c=l.firstBaseUpdate,v=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var z=E,Z=z.next;z.next=null,v===null?c=Z:v.next=Z,v=z;var st=t.alternate;st!==null&&(st=st.updateQueue,E=st.lastBaseUpdate,E!==v&&(E===null?st.firstBaseUpdate=Z:E.next=Z,st.lastBaseUpdate=z))}if(c!==null){var vt=l.baseState;v=0,st=Z=z=null,E=c;do{var q=E.lane&-536870913,it=q!==E.lane;if(it?(Ee&q)===q:(r&q)===q){q!==0&&q===Rr&&(bf=!0),st!==null&&(st=st.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Lt=t,Zt=E;q=n;var de=a;switch(Zt.tag){case 1:if(Lt=Zt.payload,typeof Lt=="function"){vt=Lt.call(de,vt,q);break t}vt=Lt;break t;case 3:Lt.flags=Lt.flags&-65537|128;case 0:if(Lt=Zt.payload,q=typeof Lt=="function"?Lt.call(de,vt,q):Lt,q==null)break t;vt=P({},vt,q);break t;case 2:Ha=!0}}q=E.callback,q!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[q]:it.push(q))}else it={lane:q,tag:E.tag,payload:E.payload,callback:E.callback,next:null},st===null?(Z=st=it,z=vt):st=st.next=it,v|=q;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;it=E,E=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);st===null&&(z=vt),l.baseState=z,l.firstBaseUpdate=Z,l.lastBaseUpdate=st,c===null&&(l.shared.lanes=0),Za|=v,t.lanes=v,t.memoizedState=vt}}function Km(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Jm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Km(a[t],n)}var Xa=Qt(null),nu=Qt(0);function $m(t,n){t=da,Rt(nu,t),Rt(Xa,n),da=t|n.baseLanes}function Af(){Rt(nu,da),Rt(Xa,Xa.current)}function Rf(){da=nu.current,Wt(Xa),Wt(nu)}var Cn=Qt(null),Pn=null;function ka(t){var n=t.alternate;Rt(wn,wn.current&1),Rt(Cn,t),Pn===null&&(n===null||Xa.current!==null||n.memoizedState!==null)&&(Pn=t)}function Cf(t){Rt(wn,wn.current),Rt(Cn,t),Pn===null&&(Pn=t)}function tg(t){t.tag===22?(Rt(wn,wn.current),Rt(Cn,t),Pn===null&&(Pn=t)):Ya()}function Ya(){Rt(wn,wn.current),Rt(Cn,Cn.current)}function ni(t){Wt(Cn),Pn===t&&(Pn=null),Wt(wn)}var wn=Qt(0);function Bo(t,n){Rt(Cn,Cn.current),Rt(wn,n)}function wf(t){Wt(wn),Wt(Cn),Pn===t&&(Pn=null)}function iu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Kh(a)||Jh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ua=0,he=null,He=null,cn=null,au=!1,ds=!1,Nr=!1,ru=0,Io=0,ps=null,ZS=0;function en(){throw Error(s(321))}function Df(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function Uf(t,n,a,r,l,c){return ua=c,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=t===null||t.memoizedState===null?Bg:Ig,Nr=!1,c=a(r,l),Nr=!1,ds&&(c=ng(n,a,r,l)),eg(t),c}function eg(t){Mt.H=hu;var n=He!==null&&He.next!==null;if(ua=0,cn=He=he=null,au=!1,Io=0,ps=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Zl(t)&&(fn=!0))}function ng(t,n,a,r){he=t;var l=0;do{if(ds&&(ps=null),Io=0,ds=!1,25<=l)throw Error(s(301));if(l+=1,cn=He=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=iy,c=n(a,r)}while(ds);return c}function QS(){var t=Mt.H,n=t.useState()[0];return n=typeof n.then=="function"?Fo(n):n,t=t.useState()[0],(He!==null?He.memoizedState:null)!==t&&(he.flags|=1024),n}function Nf(){var t=ru!==0;return ru=0,t}function Lf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Of(t){if(au){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}au=!1}ua=0,cn=He=he=null,ds=!1,Io=ru=0,ps=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?he.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(He===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=He.next;var n=cn===null?he.memoizedState:cn.next;if(n!==null)cn=n,He=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));He=t,t={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},cn===null?he.memoizedState=cn=t:cn=cn.next=t}return cn}function su(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(t){var n=Io;return Io+=1,ps===null&&(ps=[]),t=qm(ps,t,n),n=he,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?Bg:Ig),t}function ou(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Fo(t);if(t.$$typeof===I)return;if(t.$$typeof===pt)return Rn(t)}throw Error(s(438,String(t)))}function Pf(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=he.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=su(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ne;return n.index++,a}function ca(t,n){return typeof n=="function"?n(t):n}function lu(t){var n=rn();return zf(n,He,t)}function zf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var v=l.next;l.next=c.next,c.next=v}n.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var E=v=null,z=null,Z=n,st=!1;do{var vt=Z.lane&-536870913;if(vt!==Z.lane?(Ee&vt)===vt:(ua&vt)===vt){var q=Z.revertLane;if(q===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),vt===Rr&&(st=!0);else if((ua&q)===q){Z=Z.next,q===Rr&&(st=!0);continue}else vt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},z===null?(E=z=vt,v=c):z=z.next=vt,he.lanes|=q,Za|=q;vt=Z.action,Nr&&a(c,vt),c=Z.hasEagerState?Z.eagerState:a(c,vt)}else q={lane:vt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},z===null?(E=z=q,v=c):z=z.next=q,he.lanes|=vt,Za|=vt;Z=Z.next}while(Z!==null&&Z!==n);if(z===null?v=c:z.next=E,!ei(c,t.memoizedState)&&(fn=!0,st&&(a=cs,a!==null)))throw a;t.memoizedState=c,t.baseState=v,t.baseQueue=z,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Bf(t){var n=rn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var v=l=l.next;do c=t(c,v.action),v=v.next;while(v!==l);ei(c,n.memoizedState)||(fn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function ig(t,n,a){var r=he,l=rn(),c=ve;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!ei((He||l).memoizedState,a);if(v&&(l.memoizedState=a,fn=!0),l=l.queue,Hf(sg.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||v||cn!==null&&(cn.memoizedState.tag&1)!==0,ms(t?9:8,{destroy:void 0},rg.bind(null,r,l,a,n),null),t){if(r.flags|=2048,ke===null)throw Error(s(349));c||(ua&127)!==0||ag(r,n,a)}return a}function ag(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=su(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function rg(t,n,a,r){n.value=a,n.getSnapshot=r,og(n)&&lg(t)}function sg(t,n,a){return a(function(){og(n)&&lg(t)})}function og(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function lg(t){var n=yr(t,2);n!==null&&Kn(n,t,2)}function If(t){var n=Hn();if(typeof t=="function"){var a=t;if(t=a(),Nr){xn(!0);try{a()}finally{xn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},n}function ug(t,n,a,r){return t.baseState=a,zf(t,He,typeof r=="function"?r:ca)}function KS(t,n,a,r,l){if(fu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){c.listeners.push(v)}};Mt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,cg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function cg(t,n){var a=n.action,r=n.payload,l=t.state;if(n.isTransition){var c=Mt.T,v={};v.types=c!==null?c.types:null,Mt.T=v;try{var E=a(l,r),z=Mt.S;z!==null&&z(v,E),fg(t,n,E)}catch(Z){Ff(t,n,Z)}finally{c!==null&&v.types!==null&&(c.types=v.types),Mt.T=c}}else try{c=a(l,r),fg(t,n,c)}catch(Z){Ff(t,n,Z)}}function fg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){hg(t,n,r)},function(r){return Ff(t,n,r)}):hg(t,n,a)}function hg(t,n,a){n.status="fulfilled",n.value=a,dg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,cg(t,a)))}function Ff(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,dg(n),n=n.next;while(n!==r)}t.action=null}function dg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function pg(t,n){return n}function mg(t,n){if(ve){var a=ke.formState;if(a!==null){t:{var r=he;if(ve){if(qe){e:{for(var l=qe,c=gi;l.nodeType!==8;){if(!c){l=null;break e}if(l=_i(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){qe=_i(l.nextSibling),r=l.data==="F!";break t}}Ba(r)}r=!1}r&&(n=a[0])}}return a=Hn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pg,lastRenderedState:n},a.queue=r,a=Og.bind(null,he,r),r.dispatch=a,r=If(!1),c=Yf.bind(null,he,!1,r.queue),r=Hn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,a=KS.bind(null,he,l,c,a),l.dispatch=a,r.memoizedState=t,[n,a,!1]}function gg(t){var n=rn();return vg(n,He,t)}function vg(t,n,a){if(n=zf(t,n,pg)[0],t=lu(ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Fo(n)}catch(v){throw v===fs?Jl:v}else r=n;n=rn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(he.flags|=2048,ms(9,{destroy:void 0},JS.bind(null,l,a),null)),[r,c,t]}function JS(t,n){t.action=n}function _g(t){var n=rn(),a=He;if(a!==null)return vg(n,a,t);rn(),n=n.memoizedState,a=rn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function ms(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=he.updateQueue,n===null&&(n=su(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function xg(){return rn().memoizedState}function uu(t,n,a,r){var l=Hn();he.flags|=t,l.memoizedState=ms(1|n,{destroy:void 0},a,r===void 0?null:r)}function cu(t,n,a,r){var l=rn();r=r===void 0?null:r;var c=l.memoizedState.inst;He!==null&&r!==null&&Df(r,He.memoizedState.deps)?l.memoizedState=ms(n,c,a,r):(he.flags|=t,l.memoizedState=ms(1|n,c,a,r))}function Sg(t,n){uu(8390656,8,t,n)}function Hf(t,n){cu(2048,8,t,n)}function $S(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=su(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function yg(t){var n=rn().memoizedState;return $S({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Mg(t,n){return cu(4,2,t,n)}function Eg(t,n){return cu(4,4,t,n)}function Tg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function bg(t,n,a){a=a!=null?a.concat([t]):null,cu(4,4,Tg.bind(null,n,t),a)}function Gf(){}function Ag(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Df(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Rg(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Df(n,r[1]))return r[0];if(r=t(),Nr){xn(!0);try{t()}finally{xn(!1)}}return a.memoizedState=[r,n],r}function Vf(t,n,a){return a===void 0||(ua&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=B0(),he.lanes|=t,Za|=t,a)}function Cg(t,n,a,r){return ei(a,n)?a:Xa.current!==null?(t=Vf(t,a,r),ei(t,n)||(fn=!0),t):(ua&106)===0||(ua&1073741824)!==0&&(Ee&261930)===0?(fn=!0,t.memoizedState=a):(t=B0(),he.lanes|=t,Za|=t,n)}function wg(t,n,a,r,l){var c=wt.p;wt.p=c!==0&&8>c?c:8;var v=Mt.T,E={};E.types=v!==null?v.types:null,Mt.T=E,Yf(t,!1,n,a);try{var z=l(),Z=Mt.S;if(Z!==null&&Z(E,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var st=jS(z,r);Ho(t,n,st,si(t))}else Ho(t,n,r,si(t))}catch(vt){Ho(t,n,{then:function(){},status:"rejected",reason:vt},si())}finally{wt.p=c,v!==null&&E.types!==null&&(v.types=E.types),Mt.T=v}}function ty(){}function Xf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var l=Dg(t).queue;wg(t,l,n,qt,a===null?ty:function(){return Ug(t),a(r)})}function Dg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:qt,baseState:qt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:qt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Ug(t){var n=Dg(t);n.next===null&&(n=t.alternate.memoizedState),Ho(t,n.next.queue,{},si())}function kf(){return Rn(Os)}function Ng(){return rn().memoizedState}function Lg(){return rn().memoizedState}function ey(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=si();t=Ga(a);var r=Va(n,t,a);r!==null&&(Kn(r,n,a),Oo(r,n,a)),n={cache:_f()},t.payload=n;return}n=n.return}}function ny(t,n,a){var r=si();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},fu(t)?Pg(n,a):(a=uf(t,n,a,r),a!==null&&(Kn(a,t,r),zg(a,n,r)))}function Og(t,n,a){var r=si();Ho(t,n,a,r)}function Ho(t,n,a,r){var l={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(fu(t))Pg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var v=n.lastRenderedState,E=c(v,a);if(l.hasEagerState=!0,l.eagerState=E,ei(E,v))return Vl(t,n,l,0),ke===null&&Gl(),!1}catch{}finally{}if(a=uf(t,n,l,r),a!==null)return Kn(a,t,r),zg(a,n,r),!0}return!1}function Yf(t,n,a,r){if(r={lane:2,revertLane:Ph(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},fu(t)){if(n)throw Error(s(479))}else n=uf(t,a,r,2),n!==null&&Kn(n,t,2)}function fu(t){var n=t.alternate;return t===he||n!==null&&n===he}function Pg(t,n){ds=au=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function zg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,C(t,a)}}var hu={readContext:Rn,use:ou,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},Bg={readContext:Rn,use:ou,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:Sg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,uu(4194308,4,Tg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return uu(4194308,4,t,n)},useInsertionEffect:function(t,n){uu(4,2,t,n)},useMemo:function(t,n){var a=Hn();n=n===void 0?null:n;var r=t();if(Nr){xn(!0);try{t()}finally{xn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Hn();if(a!==void 0){var l=a(n);if(Nr){xn(!0);try{a(n)}finally{xn(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=ny.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=If(t);var n=t.queue,a=Og.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Gf,useDeferredValue:function(t,n){var a=Hn();return Vf(a,t,n)},useTransition:function(){var t=If(!1);return t=wg.bind(null,he,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=he,l=Hn();if(ve){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ke===null)throw Error(s(349));(Ee&127)!==0||ag(r,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,Sg(sg.bind(null,r,c,t),[t]),r.flags|=2048,ms(9,{destroy:void 0},rg.bind(null,r,c,a,n),null),a},useId:function(){var t=Hn(),n=ke.identifierPrefix;if(ve){var a=Gi,r=Hi;a=(r&~(1<<32-Ln(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ru++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ZS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:kf,useFormState:mg,useActionState:mg,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Yf.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:Pf,useCacheRefresh:function(){return Hn().memoizedState=ey.bind(null,he)},useEffectEvent:function(t){var n=Hn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Ig={readContext:Rn,use:ou,useCallback:Ag,useContext:Rn,useEffect:Hf,useImperativeHandle:bg,useInsertionEffect:Mg,useLayoutEffect:Eg,useMemo:Rg,useReducer:lu,useRef:xg,useState:function(){return lu(ca)},useDebugValue:Gf,useDeferredValue:function(t,n){var a=rn();return Cg(a,He.memoizedState,t,n)},useTransition:function(){var t=lu(ca)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Fo(t),n]},useSyncExternalStore:ig,useId:Ng,useHostTransitionStatus:kf,useFormState:gg,useActionState:gg,useOptimistic:function(t,n){var a=rn();return ug(a,He,t,n)},useMemoCache:Pf,useCacheRefresh:Lg,useEffectEvent:yg},iy={readContext:Rn,use:ou,useCallback:Ag,useContext:Rn,useEffect:Hf,useImperativeHandle:bg,useInsertionEffect:Mg,useLayoutEffect:Eg,useMemo:Rg,useReducer:Bf,useRef:xg,useState:function(){return Bf(ca)},useDebugValue:Gf,useDeferredValue:function(t,n){var a=rn();return He===null?Vf(a,t,n):Cg(a,He.memoizedState,t,n)},useTransition:function(){var t=Bf(ca)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Fo(t),n]},useSyncExternalStore:ig,useId:Ng,useHostTransitionStatus:kf,useFormState:_g,useActionState:_g,useOptimistic:function(t,n){var a=rn();return He!==null?ug(a,He,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Pf,useCacheRefresh:Lg,useEffectEvent:yg};function qf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Wf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=si(),l=Ga(r);l.payload=n,a!=null&&(l.callback=a),n=Va(t,l,r),n!==null&&(Kn(n,t,r),Oo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=si(),l=Ga(r);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Va(t,l,r),n!==null&&(Kn(n,t,r),Oo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=si(),r=Ga(a);r.tag=2,n!=null&&(r.callback=n),n=Va(t,r,a),n!==null&&(Kn(n,t,a),Oo(n,t,a))}};function Fg(t,n,a,r,l,c,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,v):n.prototype&&n.prototype.isPureReactComponent?!Ao(a,r)||!Ao(l,c):!0}function Hg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Wf.enqueueReplaceState(n,n.state,null)}function Lr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Gg(t){Hl(t)}function Vg(t){console.error(t)}function Xg(t){Hl(t)}function du(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function kg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function jf(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){du(t,n)},a}function Yg(t){return t=Ga(t),t.tag=3,t}function qg(t,n,a,r){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){kg(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){kg(n,a,r),typeof l!="function"&&(Qa===null?Qa=new Set([this]):Qa.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function ay(t,n,a,r,l){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&br(n,a,l,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Pn===null?Ou():a.alternate===null&&nn===0&&(nn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,r===$l?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Nh(t,r,l)),!1;case 22:return a.flags|=65536,r===$l?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Nh(t,r,l)),!1}throw Error(s(435,a.tag))}return Nh(t,r,l),Ou(),!1}if(ve)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==pf&&(t=Error(s(422),{cause:r}),wo(di(t,a)))):(r!==pf&&(n=Error(s(423),{cause:r}),wo(di(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=di(r,a),l=jf(t.stateNode,r,l),Tf(t,l),nn!==4&&(nn=2)),!1;var c=Error(s(520),{cause:r});if(c=di(c,a),jo===null?jo=[c]:jo.push(c),nn!==4&&(nn=2),n===null)return!0;r=di(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=jf(a.stateNode,r,t),Tf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Qa===null||!Qa.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Yg(l),qg(l,t,a,r),Tf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Zf=Error(s(461)),fn=!1;function mn(t,n,a,r){n.child=t===null?Qm(n,null,a,r):Ur(n,t.child,a,r)}function Wg(t,n,a,r,l){a=a.render;var c=n.ref;if("ref"in r){var v={};for(var E in r)E!=="ref"&&(v[E]=r[E])}else v=r;return Ar(n),r=Uf(t,n,a,v,c,l),E=Nf(),t!==null&&!fn?(Lf(t,n,l),fa(t,n,l)):(ve&&E&&ql(n),n.flags|=1,mn(t,n,r,l),n.child)}function jg(t,n,a,r,l){if(t===null){var c=a.type;return typeof c=="function"&&!cf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Zg(t,n,c,r,l)):(t=kl(a.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!ih(t,l)){var v=c.memoizedProps;if(a=a.compare,a=a!==null?a:Ao,a(v,r)&&t.ref===n.ref)return fa(t,n,l)}return n.flags|=1,t=ra(c,r),t.ref=n.ref,t.return=n,n.child=t}function Zg(t,n,a,r,l){if(t!==null){var c=t.memoizedProps;if(Ao(c,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=c,ih(t,l))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,fa(t,n,l)}return Qf(t,n,a,r,l)}function Qg(t,n,a,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,n.child=null;return Kg(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Kl(n,c!==null?c.cachePool:null),c!==null?$m(n,c):Af(),tg(n);else return r=n.lanes=536870912,Kg(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(Kl(n,c.cachePool),$m(n,c),Ya(),n.memoizedState=null):(t!==null&&Kl(n,null),Af(),Ya());return mn(t,n,l,a),n.child}function Go(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Kg(t,n,a,r,l){var c=Sf();return c=c===null?null:{parent:un._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&Kl(n,null),Af(),tg(n),t!==null&&br(t,n,r,!0),n.childLanes=l,null}function pu(t,n){return n=mu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Jg(t,n,a){return Ur(n,t.child,null,a),t=pu(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function ry(t,n,a){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(r.mode==="hidden")return t=pu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Go(null,t);if(Cf(n),(t=qe)?(t=Tv(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Pm(t),a.return=n,n.child=a,yn=n,qe=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return pu(n,r)}var c=t.memoizedState;if(c!==null){var v=c.dehydrated;if(Cf(n),l)if(n.flags&256)n.flags&=-257,n=Jg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||br(t,n,a,!1),l=(a&t.childLanes)!==0,fn||l){if(Xa.current===null){if(r=ke,r!==null&&(v=Q(r,a),v!==0&&v!==c.retryLane))throw c.retryLane=v,yr(t,v),Kn(r,t,v),Zf;Ou()}n=Jg(t,n,a)}else t=c.treeContext,qe=_i(v.nextSibling),yn=n,ve=!0,za=null,gi=!1,t!==null&&Im(n,t),n=pu(n,r),n.flags|=134221824;return n}return t=ra(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function gs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Qf(t,n,a,r,l){return Ar(n),a=Uf(t,n,a,r,void 0,l),r=Nf(),t!==null&&!fn?(Lf(t,n,l),fa(t,n,l)):(ve&&r&&ql(n),n.flags|=1,mn(t,n,a,l),n.child)}function $g(t,n,a,r,l,c){return Ar(n),n.updateQueue=null,a=ng(n,r,a,l),eg(t),r=Nf(),t!==null&&!fn?(Lf(t,n,c),fa(t,n,c)):(ve&&r&&ql(n),n.flags|=1,mn(t,n,a,c),n.child)}function t0(t,n,a,r,l){if(Ar(n),n.stateNode===null){var c=ss,v=a.contextType;typeof v=="object"&&v!==null&&(c=Rn(v)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Wf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Mf(n),v=a.contextType,c.context=typeof v=="object"&&v!==null?Rn(v):ss,c.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(qf(n,a,v,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(v=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),v!==c.state&&Wf.enqueueReplaceState(c,c.state,null),zo(n,r,c,l),Po(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,z=Lr(a,E);c.props=z;var Z=c.context,st=a.contextType;v=ss,typeof st=="object"&&st!==null&&(v=Rn(st));var vt=a.getDerivedStateFromProps;st=typeof vt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||Z!==v)&&Hg(n,c,r,v),Ha=!1;var q=n.memoizedState;c.state=q,zo(n,r,c,l),Po(),Z=n.memoizedState,E||q!==Z||Ha?(typeof vt=="function"&&(qf(n,a,vt,r),Z=n.memoizedState),(z=Ha||Fg(n,a,z,r,q,Z,v))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),c.props=r,c.state=Z,c.context=v,r=z):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Ef(t,n),v=n.memoizedProps,st=Lr(a,v),c.props=st,vt=n.pendingProps,q=c.context,Z=a.contextType,z=ss,typeof Z=="object"&&Z!==null&&(z=Rn(Z)),E=a.getDerivedStateFromProps,(Z=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(v!==vt||q!==z)&&Hg(n,c,r,z),Ha=!1,q=n.memoizedState,c.state=q,zo(n,r,c,l),Po();var it=n.memoizedState;v!==vt||q!==it||Ha||t!==null&&t.dependencies!==null&&Zl(t.dependencies)?(typeof E=="function"&&(qf(n,a,E,r),it=n.memoizedState),(st=Ha||Fg(n,a,st,r,q,it,z)||t!==null&&t.dependencies!==null&&Zl(t.dependencies))?(Z||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,it,z),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,it,z)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||v===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),c.props=r,c.state=it,c.context=z,r=st):(typeof c.componentDidUpdate!="function"||v===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,gs(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Ur(n,t.child,null,l),n.child=Ur(n,null,a,l)):mn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=fa(t,n,l),t}function e0(t,n,a,r){return Er(),n.flags|=256,mn(t,n,a,r),n.child}var Kf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Jf(t){return{baseLanes:t,cachePool:km()}}function $f(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function n0(t,n,a){var r=n.pendingProps,l=!1,c=(n.flags&128)!==0,v;if((v=c)||(v=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),v&&(l=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(l?ka(n):Ya(),(t=qe)?(t=Tv(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Pm(t),a.return=n,n.child=a,yn=n,qe=null)):t=null,t===null)throw Ba(n);return Jh(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Ya(),l=n.mode,c=mu({mode:"hidden",children:c},l),r=Mr(r,l,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=Jf(a),r.childLanes=$f(t,v,a),n.memoizedState=Kf,Go(null,r)):(ka(n),th(n,c))}var E=t.memoizedState;if(E!==null){var z=E.dehydrated;if(z!==null)return sy(t,n,c,v,r,z,E,a)}return l?(Ya(),l=r.fallback,c=n.mode,E=t.child,z=E.sibling,r=ra(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,z!==null?l=ra(z,l):(l=Mr(l,c,a,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Go(null,r),r=n.child,l=t.child.memoizedState,l===null?l=Jf(a):(c=l.cachePool,c!==null?(E=un._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=km(),l={baseLanes:l.baseLanes|a,cachePool:c}),r.memoizedState=l,r.childLanes=$f(t,v,a),n.memoizedState=Kf,Go(t.child,r)):(ka(n),a=t.child,t=a.sibling,a=ra(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function th(t,n){return n=mu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function mu(t,n){return t=Wn(22,t,null,n),t.lanes=0,t}function gu(t,n,a){return Ur(n,t.child,null,a),t=th(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function sy(t,n,a,r,l,c,v,E){if(a)return n.flags&256?(ka(n),n.flags&=-257,gu(t,n,E)):n.memoizedState!==null?(Ya(),n.child=t.child,n.flags|=128,null):(Ya(),c=l.fallback,v=n.mode,l=mu({mode:"visible",children:l.children},v),c=Mr(c,v,E,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Ur(n,t.child,null,E),l=n.child,l.memoizedState=Jf(E),l.childLanes=$f(t,r,E),n.memoizedState=Kf,Go(null,l));if(ka(n),Jh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,wo({value:l,source:null,stack:null})),gu(t,n,E)}if(fn||br(t,n,E,!1),r=(E&t.childLanes)!==0,fn||r){if(Xa.current!==null)return gu(t,n,E);if(r=ke,r!==null&&(l=Q(r,E),l!==0&&l!==v.retryLane))throw v.retryLane=l,yr(t,l),Kn(r,t,l),Zf;return Kh(c)||Ou(),gu(t,n,E)}return Kh(c)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,qe=_i(c.nextSibling),yn=n,ve=!0,za=null,gi=!1,t!==null&&Im(n,t),n=th(n,l.children),n.flags|=134221824,n)}function i0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),jl(t.return,n,a)}function a0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&iu(a)===null&&(n=t),t=t.sibling}return n}function vu(t,n,a,r,l,c){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:l,treeForkCount:c}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=l,v.treeForkCount=c)}function eh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function nh(t,n,a){var r=n.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var v=wn.current;if(n.flags&128)return Bo(n,v),null;var E=(v&2)!==0;if(E?(v=v&1|2,n.flags|=128):v&=1,Bo(n,v),l==="backwards"&&t!==null?(eh(t),mn(t,n,r,a),eh(t)):mn(t,n,r,a),r=ve?Co:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&i0(t,a,n);else if(t.tag===19)i0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=a0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,eh(n)),vu(n,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&iu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}vu(n,!0,a,null,c,r);break;case"together":vu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=a0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),vu(n,!1,l,a,c,r)}return n.child}function r0(t,n,a){var r=n.pendingProps;return Ia(n,n.type,r.value),mn(t,n,r.children,a),n.child}function fa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(br(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ra(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ra(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ih(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Zl(t)))}function oy(t,n,a){switch(n.tag){case 3:at(n,n.stateNode.containerInfo),Ia(n,un,t.memoizedState.cache),Er();break;case 27:case 5:St(n);break;case 4:at(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Cf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ka(n),n.flags|=128,null;r=br(t,n,a,!1);var l=n.child.childLanes;return r||(a&l)!==0?n0(t,n,a):(ka(n),t=fa(t,n,a),t!==null?t.sibling:null)}ka(n);break;case 19:if(n.flags&128)return nh(t,n,a);if(l=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(br(t,n,a,!1),r=(a&n.childLanes)!==0),l){if(r)return nh(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Bo(n,wn.current),r)break;return null;case 22:return n.lanes=0,Qg(t,n,a,n.pendingProps);case 24:Ia(n,un,t.memoizedState.cache)}return fa(t,n,a)}function s0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!ih(t,a)&&(n.flags&128)===0)return fn=!1,oy(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,ve&&(n.flags&1048576)!==0&&Bm(n,Co,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=wr(n.elementType),n.type=t,typeof t=="function")cf(t)?(r=Lr(t,r),n.tag=1,n=t0(null,n,t,r,a)):(n.tag=0,n=Qf(null,n,t,r,a));else{if(t!=null){var l=t.$$typeof;if(l===Y){n.tag=11,n=Wg(null,n,t,r,a);break t}else if(l===xt){n.tag=14,n=jg(null,n,t,r,a);break t}else if(l===pt){n.tag=10,n.type=t,n=r0(null,n,a);break t}}throw n=Dt(t)||t,Error(s(306,n,""))}}return n;case 0:return Qf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,l=Lr(r,n.pendingProps),t0(t,n,r,l,a);case 3:t:{if(at(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;l=c.element,Ef(t,n),zo(n,r,null,a);var v=n.memoizedState;if(r=v.cache,Ia(n,un,r),r!==c.cache&&vf(n,[un],a,!0),Po(),r=v.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=e0(t,n,r,a);break t}else if(r!==l){l=di(Error(s(424)),n),wo(l),n=e0(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=_i(t.firstChild),yn=n,ve=!0,za=null,gi=!0,a=Qm(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Er(),r===l){n=fa(t,n,a);break t}mn(t,n,r,a)}n=n.child}return n;case 26:return gs(t,n),t===null?(a=Uv(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=cv(n.type,n.pendingProps,N.current,n)):n.memoizedState=Uv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&ve&&(r=n.stateNode=Rv(n.type,n.pendingProps,N.current),yn=n,gi=!0,l=qe,$a(n.type)?($h=l,qe=_i(r.firstChild)):qe=l),mn(t,n,n.pendingProps.children,a),gs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((l=r=qe)&&(r=eM(r,n.type,n.pendingProps,gi),r!==null?(n.stateNode=r,yn=n,qe=_i(r.firstChild),gi=!1,l=!0):l=!1),l||Ba(n)),St(n),l=n.type,c=n.pendingProps,v=t!==null?t.memoizedProps:null,r=c.children,kh(l,c)?r=null:v!==null&&kh(l,v)&&(n.flags|=32),n.memoizedState!==null&&(l=Uf(t,n,QS,null,null,a),Os._currentValue=l),gs(t,n),mn(t,n,r,a),n.child;case 6:return t===null&&ve&&((t=a=qe)&&(a=nM(a,n.pendingProps,gi),a!==null?(n.stateNode=a,yn=n,qe=null,t=!0):t=!1),t||Ba(n)),null;case 13:return n0(t,n,a);case 4:return at(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ur(n,null,r,a):mn(t,n,r,a),n.child;case 11:return Wg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,gs(t,n),mn(t,n,r,a),n.child;case 8:return mn(t,n,n.pendingProps.children,a),n.child;case 12:return mn(t,n,n.pendingProps.children,a),n.child;case 10:return r0(t,n,a);case 9:return l=n.type._context,r=n.pendingProps.children,Ar(n),l=Rn(l),r=r(l),n.flags|=1,mn(t,n,r,a),n.child;case 14:return jg(t,n,n.type,n.pendingProps,a);case 15:return Zg(t,n,n.type,n.pendingProps,a);case 19:return nh(t,n,a);case 31:return ry(t,n,a);case 22:return Qg(t,n,a,n.pendingProps);case 24:return Ar(n),r=Rn(un),t===null?(l=Sf(),l===null&&(l=ke,c=_f(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:r,cache:l},Mf(n),Ia(n,un,l)):((t.lanes&a)!==0&&(Ef(t,n),zo(n,null,null,a),Po()),l=t.memoizedState,c=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ia(n,un,r)):(r=c.cache,Ia(n,un,r),r!==l.cache&&vf(n,[un],a,!0))),mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&ql(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:gs(t,n),mn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ha(t){t.flags|=4}function ah(t,n,a,r,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Pv(n,r):Pv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(G0())t.flags|=8192;else throw Dr=$l,yf}else t.flags&=-16777217}function o0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!zv(n))if(G0())t.flags|=8192;else throw Dr=$l,yf}function _u(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?wl():536870912,t.lanes|=n,ys|=n)}function Vo(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function We(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function ly(t,n,a){var r=n.pendingProps;switch(df(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),la(un),mt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(us(n)?ha(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,mf())),We(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(ha(n),c!==null?(We(n),o0(n,c)):(We(n),ah(n,l,null,r,a))):c?c!==t.memoizedState?(ha(n),We(n),o0(n,c)):(We(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ha(n),We(n),ah(n,l,t,r,a)),null;case 27:if(ht(n),a=N.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ha(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}t=ue.current,us(n)?Fm(n):(t=Rv(l,r,a),n.stateNode=t,ha(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if(ht(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ha(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}if(c=ue.current,us(n))Fm(n);else{var v=$o(N.current);switch(c){case 1:c=v.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=v.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=v.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=v.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=v.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?v.createElement(l,{is:r.is}):v.createElement(l)}}c[Ut]=n,c[It]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)c.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=c;t:switch(Un(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ha(n)}}return We(n),n.subtreeFlags&=-33554433,ah(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ha(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=N.current,us(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,l=yn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||sv(t.nodeValue,a)),t||Ba(n,!0)}else t=$o(t).createTextNode(r),t[Ut]=n,n.stateNode=t}return We(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=us(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=n}else Er(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),t=!1}else a=mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(s(558))}return We(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=us(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Ut]=n}else Er(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),l=!1}else l=mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),_u(n,n.updateQueue),We(n),null);case 4:return mt(),t===null&&Fh(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return la(n.type),We(n),null;case 19:if(wf(n),r=n.memoizedState,r===null)return We(n),null;if(l=(n.flags&128)!==0,c=r.rendering,c===null)if(l)Vo(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=iu(t),c!==null){for(n.flags|=128,Vo(r,!1),t=c.updateQueue,n.updateQueue=t,_u(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Om(a,t),a=a.sibling;return Bo(n,wn.current&1|2),ve&&sa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&k()>Du&&(n.flags|=128,l=!0,Vo(r,!1),n.lanes=4194304)}else{if(!l)if(t=iu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,_u(n,t),Vo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!ve)return We(n),null}else 2*k()-r.renderingStartTime>Du&&a!==536870912&&(n.flags|=128,l=!0,Vo(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=k(),t.sibling=null,c=wn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ve?Bo(n,c):(a=c,Rt(Cn,n),Rt(wn,a),Pn===null&&(Pn=n)),ve&&sa(n,r.treeForkCount),t}return We(n),null;case 22:case 23:return ni(n),Rf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),a=n.updateQueue,a!==null&&_u(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Wt(Cr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),la(un),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(s(156,n.tag))}function uy(t,n){switch(df(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return la(un),mt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ht(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(s(340));Er()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Er()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return wf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return mt(),null;case 10:return la(n.type),null;case 22:case 23:return ni(n),Rf(),t!==null&&Wt(Cr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return la(un),null;case 25:return null;default:return null}}function l0(t,n){switch(df(n),n.tag){case 3:la(un),mt();break;case 26:case 27:case 5:ht(n);break;case 4:mt();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:wf(n);break;case 10:la(n.type);break;case 22:case 23:ni(n),Rf(),t!==null&&Wt(Cr);break;case 24:la(un)}}function Xo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&t)===t){r=void 0;var c=a.create,v=a.inst;r=c(),v.destroy=r}a=a.next}while(a!==l)}}catch(E){Ie(n,n.return,E)}}function qa(t,n,a){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var v=r.inst,E=v.destroy;if(E!==void 0){v.destroy=void 0,l=n;var z=a,Z=E;try{Z()}catch(st){Ie(l,z,st)}}}r=r.next}while(r!==c)}}catch(st){Ie(n,n.return,st)}}function u0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Jm(n,a)}catch(r){Ie(t,t.return,r)}}}function c0(t,n,a){a.props=Lr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ie(t,n,r)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ia(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=vv(c)),r=l.ref;break;case 7:if(t.stateNode===null){var v=new oi(t);m(t.child,!1,$y,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){Ie(t,n,E)}}function Dn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(l){Ie(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ie(t,n,l)}else a.current=null}function xu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ev(t.stateNode,n[a])}function f0(t){for(var n=t.return;n!==null&&(sh(n)&&Ev(t.stateNode,n.stateNode),!rh(n));)n=n.return}function ko(t){for(var n=t.return;n!==null&&(sh(n)&&tM(t.stateNode,n.stateNode),!rh(n));)n=n.return}function rh(t){return t.tag===5||t.tag===3||t.tag===27}function sh(t){return t&&t.tag===7&&t.stateNode!==null}function oh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(l){Ie(t,t.return,l)}}function lh(t,n,a){try{var r=t.stateNode;Py(r,t.type,a,n),r[It]=n}catch(l){Ie(t,t.return,l)}}function h0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function uh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||h0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ch(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),xu(t,r),Ne=!0;else if(l!==4&&(l===27&&(xu(t,r),r=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ch(t,n,a,r),t=t.sibling;t!==null;)ch(t,n,a,r),t=t.sibling}function Su(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),xu(t,r),Ne=!0;else if(l!==4&&(l===27&&(xu(t,r),r=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Su(t,n,a,r),t=t.sibling;t!==null;)Su(t,n,a,r),t=t.sibling}function d0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Un(n,r,a),n[Ut]=t,n[It]=a}catch(c){Ie(t,t.return,c)}}var yu=!1,ii=null;function p0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(yu=!0)}var Xi=null;function m0(){var t=Xi;return Xi=null,t}var jn=0;function vs(t,n,a,r,l){return jn=0,g0(t.child,n,a,r,l)}function g0(t,n,a,r,l){for(var c=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var E=Wh(v);r.push(E),E.view&&(c=!0)}else c||Wh(v).view&&(c=!0);yu=!0,mv(v,jn===0?n:n+"_"+jn,a),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||g0(t.child,n,a,r,l)&&(c=!0));t=t.sibling}return c}function ki(t,n){for(;t!==null;)t.tag===5?gv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function Mu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Mu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=aa(n.default,n.share),n!=="none"&&(vs(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function fh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,l=ia(r,a),c=aa(r.default,a.paired?r.share:r.enter);c!=="none"?vs(t,l,c,null,!1)?(Mu(t),a.paired||n||bs(t,r.onEnter)):ki(t.child,!1):Mu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)fh(t,n),t=t.sibling;else Mu(t)}function hh(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var c=aa(a.default,a.share);if(c!=="none"&&(vs(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,bs(t,a.onShare)):ki(t.child,!1)),n.delete(r),n.size===0)break}}}hh(t)}t=t.sibling}}}function dh(t){if(t.tag===30){var n=t.memoizedProps,a=ia(n,t.stateNode),r=ii!==null?ii.get(a):void 0,l=aa(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(vs(t,a,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ii.delete(a),bs(t,n.onShare)):bs(t,n.onExit):ki(t.child,!1)),ii!==null&&hh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)dh(t),t=t.sibling;else ii!==null&&hh(t)}function v0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ia(n,t.stateNode);n=aa(n.default,n.update),t.flags&=-5,n!=="none"&&vs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&v0(t);t=t.sibling}}function ph(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}ph(t)}t=t.sibling}}function Eu(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),ph(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Eu(t),t=t.sibling;else ph(t)}function _0(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&_0(t),t=t.sibling}function mh(t,n,a,r,l,c,v){for(var E=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(c!==null&&jn<c.length){var Z=c[jn],st=Wh(z);(Z.view||st.view)&&(E=!0);var vt;if(vt=(t.flags&4)===0)if(st.clip)vt=!0;else{vt=Z.rect;var q=st.rect;vt=vt.y!==q.y||vt.x!==q.x||vt.height!==q.height||vt.width!==q.width}vt&&(t.flags|=4),st.abs?st=!Z.abs:(Z=Z.rect,st=st.rect,st=Z.height!==st.height||Z.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&mv(z,jn===0?a:a+"_"+jn,l),E&&(t.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(z,jn===0?r:r+"_"+jn,n.memoizedProps)),jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:mh(t,n.child,a,r,l,c,v)&&(E=!0));n=n.sibling}return E}function x0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,l=ia(a,r),c=aa(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;jn=0,l=mh(r,E,l,l,c,v,!1),(t.flags&4)!==0&&l&&bs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&x0(t);t=t.sibling}}var Mn=!1,Pe=!1,Yi=!1,gh=!1,S0=typeof WeakSet=="function"?WeakSet:Set,En=null,qi=!1,Yo=!1,Tu=!1,vh=!1;function cy(t,n,a){if(t=t.containerInfo,Vh=Ps,t=Tm(t),nf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,v=l.focusNode;l=l.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var E=0,z=-1,Z=-1,st=0,vt=0,q=t,it=null;e:for(;;){for(var Lt;q!==r||c!==0&&q.nodeType!==3||(z=E+c),q!==v||l!==0&&q.nodeType!==3||(Z=E+l),q.nodeType===3&&(E+=q.nodeValue.length),(Lt=q.firstChild)!==null;)it=q,q=Lt;for(;;){if(q===t)break e;if(it===r&&++st===c&&(z=E),it===v&&++vt===l&&(Z=E),(Lt=q.nextSibling)!==null)break;q=it,it=q.parentNode}q=Lt}r=z===-1||Z===-1?null:{start:z,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Xh={focusedElem:t,selectionRange:r},Ps=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&dh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&p0(t),bu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&dh(r),bu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&p0(t),bu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,En=r):(a&&v0(t),bu(a))}}ii=null}function bu(t){for(;En!==null;){var n=En,a=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){a=void 0,l=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var v=Lr(n.type,l);a=c.getSnapshotBeforeUpdate(v,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){Ie(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Qh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Qh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ia(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=aa(l.default,l.update),l!=="none"&&vs(r,a,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,En=r;break}En=n.return}}function y0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),r&4&&Xo(5,a);break;case 1:if(Wi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Ie(a,a.return,v)}else{var l=Lr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Ie(a,a.return,v)}}r&64&&u0(a),r&512&&Vi(a,a.return);break;case 3:if(Wi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Jm(t,n)}catch(v){Ie(a,a.return,v)}}break;case 27:n===null&&r&4&&d0(a);case 26:case 5:Wi(t,a),n===null&&r&4&&oh(a),r&512&&Vi(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),r&4&&b0(t,a);break;case 13:Wi(t,a),r&4&&A0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=My.bind(null,a),iM(t,a))));break;case 22:if(r=a.memoizedState!==null||Mn,!r){var c=n!==null&&n.memoizedState!==null||Pe;n=Mn,l=Pe,Mn=r,(Pe=c)&&!l?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),bi(t,a,r)):Wi(t,a),Mn=n,Pe=l}break;case 30:Wi(t,a),r&512&&Vi(a,a.return);break;case 7:r&512&&Vi(a,a.return);default:Wi(t,a)}}function _h(t,n){for(t=t.child;t!==null;)M0(t,n),t=t.sibling}function M0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,v=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(z){Ie(t,t.return,z)}xh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(z){Ie(t,t.return,z)}break;case 18:try{var E=t.stateNode;n?pv(E,!0):pv(t.stateNode,!1)}catch(z){Ie(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&_h(t,n);break;default:_h(t,n)}}function xh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:M0(a,r);break t;case 22:a.memoizedState===null&&xh(a,r);break t;default:xh(a,r)}}t=t.sibling}}function E0(t){var n=t.alternate;n!==null&&(t.alternate=null,E0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&xe(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Je=null,Zn=!1;function Ei(t,n,a){for(a=a.child;a!==null;)T0(t,n,a),a=a.sibling}function T0(t,n,a){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Pe||Dn(a,n),Ei(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Pe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Pe||Dn(a,n),ko(a);var r=Je,l=Zn;$a(a.type)&&(Je=a.stateNode,Zn=!1),Ei(t,n,a),Cv(a.stateNode,a.type,a.memoizedProps),Je=r,Zn=l;break;case 5:Pe||Dn(a,n),ko(a);case 6:if(a.tag===6&&ko(a),r=Je,l=Zn,Je=null,Ei(t,n,a),Je=r,Zn=l,Je!==null)if(Zn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(a.stateNode),Ne=!0}catch(c){Ie(a,n,c)}else try{Je.removeChild(a.stateNode),Ne=!0}catch(c){Ie(a,n,c)}break;case 18:Je!==null&&(Zn?(t=Je,dv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),zs(t)):dv(Je,a.stateNode));break;case 4:r=Je,l=Zn,Je=a.stateNode.containerInfo,Zn=!0,Ei(t,n,a),Je=r,Zn=l;break;case 0:case 11:case 14:case 15:qa(2,a,n),Pe||qa(4,a,n),Ei(t,n,a);break;case 1:Pe||(Dn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&c0(a,n,r)),Ei(t,n,a);break;case 21:Ei(t,n,a);break;case 22:Pe=(r=Pe)||a.memoizedState!==null,Ei(t,n,a),Pe=r;break;case 30:Dn(a,n),Ei(t,n,a);break;case 7:Pe||Dn(a,n),Ei(t,n,a);break;default:Ei(t,n,a)}}function b0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{zs(t)}catch(a){Ie(n,n.return,a)}}}function A0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{zs(t)}catch(a){Ie(n,n.return,a)}}function fy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new S0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new S0),n;default:throw Error(s(435,t.tag))}}function Au(t,n){var a=fy(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var l=Ey.bind(null,t,r);r.then(l,l)}})}function Gn(t,n,a){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],v=t,E=n,z=E;t:for(;z!==null;){switch(z.tag){case 27:if($a(z.type)){Je=z.stateNode,Zn=!1;break t}break;case 5:Je=z.stateNode,Zn=!1;break t;case 3:case 4:Je=z.stateNode.containerInfo,Zn=!0;break t}z=z.return}if(Je===null)throw Error(s(160));T0(v,E,c),Je=null,Zn=!1,v=c.alternate,v!==null&&(v.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)R0(n,t,a),n=n.sibling}var Ti=null;function R0(t,n,a){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var v=r[c];v.ref.impl=v.nextImpl}Gn(n,t,a),Vn(t),l&4&&(qa(3,t,t.return),Xo(3,t),qa(5,t,t.return));break;case 1:Gn(n,t,a),Vn(t),l&512&&(Pe||r===null||Dn(r,r.return)),l&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ti,Gn(n,t,a),Vn(t),l&512&&(Pe||r===null||Dn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=cv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ye]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Un(r,n,a),r[Ut]=t,Ze(r),n=r;break t;case"link":if(c=Ov("link","href",l).get(n+(a.href||""))){for(v=0;v<c.length;v++)if(r=c[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(v,1);break e}}r=l.createElement(n),Un(r,n,a),l.head.appendChild(r);break;case"meta":if(c=Ov("meta","content",l).get(n+(a.content||""))){for(v=0;v<c.length;v++)if(r=c[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(v,1);break e}}r=l.createElement(n),Un(r,n,a),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ut]=t,Ze(r),n=r}t.stateNode=n}else Mn||id(c,t.type,t.stateNode);else t.stateNode=Lv(c,a,t.memoizedProps);else l!==a?(l===null?(n=r.stateNode,n===null||Pe||n.parentNode.removeChild(n)):l.count--,a===null?Mn||id(c,t.type,t.stateNode):Lv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&lh(t,t.memoizedProps,r.memoizedProps);break;case 27:Gn(n,t,a),Vn(t),l&512&&(Pe||r===null||Dn(r,r.return)),r!==null&&l&4&&lh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Yi,Yi=!1,Gn(n,t,a),Yi=c,Vn(t),l&512&&(Pe||r===null||Dn(r,r.return)),t.flags&32){n=t.stateNode;try{$r(n,""),Ne=!0}catch(st){Ie(t,t.return,st)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,lh(t,n,r!==null?r.memoizedProps:n)),l&1024&&(gh=!0);break;case 6:if(Gn(n,t,a),Vn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(st){Ie(t,t.return,st)}}break;case 3:if(Ne=!1,Gu=null,c=Ti,Ti=tl(n.containerInfo),Gn(n,t,a),Ti=c,Vn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{zs(n.containerInfo)}catch(st){Ie(t,t.return,st)}gh&&(gh=!1,C0(t)),Ne=!1;break;case 4:l=Yi,Yi=Mn,r=jp(),c=Ti,Ti=tl(t.stateNode.containerInfo),Gn(n,t,a),Vn(t),Ti=c,Ne&&Yo&&(Tu=!0),Ne=r,Yi=l;break;case 12:Gn(n,t,a),Vn(t);break;case 31:Gn(n,t,a),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Au(t,n)));break;case 13:Gn(n,t,a),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(wu=k()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Au(t,n)));break;case 22:c=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var E=Mn,z=Pe,Z=Yi;Mn=E||c,Yi=Z||c,Pe=z||v,Gn(n,t,a),Pe=z,Yi=Z,Mn=E,Vn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||v||Mn||Pe||(n=v||Pe,a=Mn,r=Pe,Mn=c||Mn,Pe=n,Wa(t,2),Mn=a,Pe=r),!c&&Yi||_h(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Au(t,a))));break;case 19:Gn(n,t,a),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Au(t,n)));break;case 30:l&512&&(Pe||r===null||Dn(r,r.return)),l=jp(),c=Yo,v=(a&335544064)===a,E=t.memoizedProps,Yo=v&&aa(E.default,E.update)!=="none",Gn(n,t,a),Vn(t),v&&r!==null&&Ne&&(t.flags|=4),Yo=c,Ne=l;break;case 21:break;case 7:l&512&&(Pe||r===null||Dn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Gn(n,t,a),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(h0(r)){a=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(sh(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(rh(l))break;l=l.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,z=uh(t);Su(t,z,E,v);break;case 5:var Z=a.stateNode;a.flags&32&&($r(Z,""),a.flags&=-33);var st=uh(t);Su(t,st,Z,v);break;case 3:case 4:var vt=a.stateNode.containerInfo,q=uh(t);ch(t,q,vt,v);break;default:throw Error(s(161))}}catch(it){Ie(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function C0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;C0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ps=!0,n.reset(),Ps=!1),t=t.sibling}}function _s(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)w0(n,t),n=n.sibling;else x0(n)}function w0(t,n){var a=t.alternate;if(a===null)fh(t,!1);else switch(t.tag){case 3:if(vh=qi=!1,m0(),_s(n,t),!qi&&!Tu){if(t=Xi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var l=t[r+1];gv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),vh=!0}Xi=null;break;case 5:_s(n,t);break;case 4:r=qi,qi=!1,_s(n,t),qi&&(Tu=!0),qi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?fh(t,!1):_s(n,t));break;case 30:r=qi,l=m0(),qi=!1,_s(n,t),qi&&(t.flags|=4);var c=t.memoizedProps,v=t.stateNode;n=ia(c,v),v=ia(a.memoizedProps,v);var E=aa(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,jn=0,n=mh(t,a,n,v,E,c,!0),jn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(bs(t,t.memoizedProps.onUpdate),Xi=l):l!==null&&(l.push.apply(l,Xi),Xi=l),qi=(t.flags&32)!==0?!0:r;break;default:_s(n,t)}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)y0(t,n.alternate,n),n=n.sibling}function Wa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),Wa(a,r);break;case 1:Dn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&c0(a,a.return,l),Wa(a,r);break;case 27:(r&2)!==0&&Cv(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||ko(a),Wa(a,r);break;case 6:ko(a);break;case 26:Dn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Pe||l.parentNode.removeChild(l),Wa(a,r);break;case 22:a.memoizedState===null&&Wa(a,r);break;case 30:Dn(a,a.return),Wa(a,r);break;case 7:Dn(a,a.return);default:Wa(a,r)}t=t.sibling}}function bi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,l=t,c=n,v=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:bi(l,c,a),Xo(4,c);break;case 1:if(bi(l,c,a),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ie(r,r.return,st)}if(r=c,l=r.updateQueue,l!==null){var z=r.stateNode;try{var Z=l.shared.hiddenCallbacks;if(Z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Z.length;l++)Km(Z[l],z)}catch(st){Ie(r,r.return,st)}}E&&v&64&&u0(c),Vi(c,c.return);break;case 27:(a&2)!==0&&d0(c);case 5:c.tag!==5&&c.tag!==27||f0(c),bi(l,c,a),E&&r===null&&v&4&&oh(c),Vi(c,c.return);break;case 6:f0(c);break;case 26:z=c.stateNode,c.memoizedState!==null||z===null||Mn||id(tl(z.ownerDocument),c.type,z),bi(l,c,a),E&&r===null&&v&4&&oh(c),Vi(c,c.return);break;case 12:bi(l,c,a);break;case 31:bi(l,c,a),E&&v&4&&b0(l,c);break;case 13:bi(l,c,a),E&&v&4&&A0(l,c);break;case 22:c.memoizedState===null&&bi(l,c,a),Vi(c,c.return);break;case 30:bi(l,c,a),Vi(c,c.return);break;case 7:Vi(c,c.return);default:bi(l,c,a)}n=n.sibling}}function Sh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Do(a))}function yh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Do(t))}function vi(t,n,a,r){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)D0(t,n,a,r),n=n.sibling;else l&&_0(n)}function D0(t,n,a,r){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Eu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,r),c&2048&&Xo(9,n);break;case 1:vi(t,n,a,r);break;case 3:vi(t,n,a,r),l&&vh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Do(c)));break;case 12:if(c&2048){vi(t,n,a,r),c=n.stateNode;try{var v=n.memoizedProps,E=v.id,z=v.onPostCommit;typeof z=="function"&&z(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Z){Ie(n,n.return,Z)}}else vi(t,n,a,r);break;case 31:vi(t,n,a,r);break;case 13:vi(t,n,a,r);break;case 23:break;case 22:v=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Eu(E),v._visibility&2?vi(t,n,a,r):qo(t,n)):(l&&E!==null&&E.memoizedState!==null&&Eu(n),v._visibility&2?vi(t,n,a,r):(v._visibility|=2,xs(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Sh(E,n);break;case 24:vi(t,n,a,r),c&2048&&yh(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(ki(c.child,!0),ki(n.child,!0))),vi(t,n,a,r);break;default:vi(t,n,a,r)}}function xs(t,n,a,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,v=n,E=a,z=r,Z=v.flags;switch(v.tag){case 0:case 11:case 15:xs(c,v,E,z,l),Xo(8,v);break;case 23:break;case 22:var st=v.stateNode;v.memoizedState!==null?st._visibility&2?xs(c,v,E,z,l):qo(c,v):(st._visibility|=2,xs(c,v,E,z,l)),l&&Z&2048&&Sh(v.alternate,v);break;case 24:xs(c,v,E,z,l),l&&Z&2048&&yh(v.alternate,v);break;default:xs(c,v,E,z,l)}n=n.sibling}}function qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,l=r.flags;switch(r.tag){case 22:qo(a,r),l&2048&&Sh(r.alternate,r);break;case 24:qo(a,r),l&2048&&yh(r.alternate,r);break;default:qo(a,r)}n=n.sibling}}var Or=8192;function Pr(t,n,a){if(t.subtreeFlags&Or)for(t=t.child;t!==null;)U0(t,n,a),t=t.sibling}function U0(t,n,a){switch(t.tag){case 26:Pr(t,n,a),t.flags&Or&&(t.memoizedState!==null?vM(a,Ti,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Iv(a,t)));break;case 5:Pr(t,n,a),t.flags&Or&&(t=t.stateNode,(n&335544128)===n&&Iv(a,t));break;case 3:case 4:var r=Ti;Ti=tl(t.stateNode.containerInfo),Pr(t,n,a),Ti=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Or,Or=16777216,Pr(t,n,a),Or=r):Pr(t,n,a));break;case 30:if((t.flags&Or)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ii===null&&(ii=new Map),ii.set(r,l)}Pr(t,n,a);break;default:Pr(t,n,a)}}function N0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Wo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,O0(r,t)}N0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)L0(t),t=t.sibling}function L0(t){switch(t.tag){case 0:case 11:case 15:Wo(t),t.flags&2048&&qa(9,t,t.return);break;case 3:Wo(t);break;case 12:Wo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Ru(t)):Wo(t);break;default:Wo(t)}}function Ru(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,O0(r,t)}N0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:qa(8,n,n.return),Ru(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ru(n));break;default:Ru(n)}t=t.sibling}}function O0(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Do(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,En=r;else t:for(a=t;En!==null;){r=En;var l=r.sibling,c=r.return;if(E0(r),r===a){En=null;break t}if(l!==null){l.return=c,En=l;break t}En=c}}}var hy={getCacheForType:function(t){var n=Rn(un),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(un).controller.signal}},dy=typeof WeakMap=="function"?WeakMap:Map,Oe=0,ke=null,Se=null,Ee=0,Be=0,ai=null,ja=!1,Ss=!1,Mh=!1,da=0,nn=0,Za=0,zr=0,Cu=0,ri=0,ys=0,jo=null,Qn=null,Eh=!1,wu=0,P0=0,Du=1/0,Uu=null,Qa=null,tn=0,Ai=null,Br=null,ji=0,Th=0,bh=null,z0=null,Ms=null,Es=null,Ts=null,Zo=0,Nu=null;function si(){return(Oe&2)!==0&&Ee!==0?Ee&-Ee:Mt.T!==null?Ph():K()}function B0(){if(ri===0)if((Ee&536870912)===0||ve){var t=vr;vr<<=1,(vr&3932160)===0&&(vr=262144),ri=t}else ri=536870912;return t=Cn.current,t!==null&&(t.flags|=32),ri}function bs(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=vv(ia(t.memoizedProps,a))),Es===null&&(Es=[]),Es.push(n.bind(null,r))}}function Kn(t,n,a){(t===ke&&(Be===2||Be===9)||t.cancelPendingCommit!==null)&&(As(t,0),Ka(t,Ee,ri,!1)),_r(t,a),((Oe&2)===0||t!==ke)&&(t===ke&&((Oe&2)===0&&(zr|=a),nn===4&&Ka(t,Ee,ri,!1)),Zi(t))}function I0(t,n,a){if((Oe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ua(t,n),l=r?gy(t,n):Rh(t,n,!0),c=r;do{if(l===0){Ss&&!r&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!py(a)){l=Rh(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var E=t;l=jo;var z=E.current.memoizedState.isDehydrated;if(z&&(As(E,v).flags|=256),v=Rh(E,v,!1),v!==2&&v!==6){if(Mh&&!z){E.errorRecoveryDisabledLanes|=c,zr|=c,l=4;break t}c=Qn,Qn=l,c!==null&&(Qn===null?Qn=c:Qn.push.apply(Qn,c))}l=v}if(c=!1,l!==2)continue}}if(l===1){As(t,0),Ka(t,n,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(r,n,ri,!ja);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=wu+300-k(),10<l)){if(Ka(r,n,ri,!ja),$i(r,0,!0)!==0)break t;ji=n,r.timeoutHandle=qh(F0.bind(null,r,a,Qn,Uu,Eh,n,ri,zr,ys,ja,c,"Throttled",-0,0),l);break t}F0(r,a,Qn,Uu,Eh,n,ri,zr,ys,ja,c,null,-0,0)}}break}while(!0);Zi(t)}function F0(t,n,a,r,l,c,v,E,z,Z,st,vt,q,it){t.timeoutHandle=-1;var Lt=n.subtreeFlags,Zt=(c&335544064)===c;if(vt=null,(Zt||Lt&8192||(Lt&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},ii=null,U0(n,c,vt),Zt&&(Lt=vt,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(Lt.count++,Lt.waitingForViewTransition=!0,Lt=il.bind(Lt),Zt.finished.then(Lt,Lt))),Lt=(c&62914560)===c?wu-k():(c&4194048)===c?P0-k():0,Lt=_M(vt,Lt),Lt!==null)){ji=c,t.cancelPendingCommit=Lt(W0.bind(null,t,n,c,a,r,l,v,E,z,Z,st,vt,null,q,it)),Ka(t,c,v,!Z);return}W0(t,n,c,a,r,l,v,E,z,Z,st,vt)}function py(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var l=a[r],c=l.getSnapshot;l=l.value;try{if(!ei(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,r){n=vo(t,n),n&=~Cu,n&=~zr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var c=31-Ln(l),v=1<<c;r[c]=-1,l&=~v}a!==0&&Dl(t,a,n)}function Lu(){return(Oe&6)===0?(Qo(0),!1):!0}function Ah(){if(Se!==null){if(Be===0)var t=Se.return;else t=Se,oa=Tr=null,Of(t),hs=null,Lo=0,t=Se;for(;t!==null;)l0(t.alternate,t),t=t.return;Se=null}}function As(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Iy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Ah(),ke=t,Se=a=ra(t.current,null),Ee=n,Be=0,ai=null,ja=!1,Ss=Ua(t,n),Mh=!1,ys=ri=Cu=zr=Za=nn=0,Qn=jo=null,Eh=!1,da=vo(t,n),Gl(),a}function H0(t,n){he=null,Mt.H=hu,n===fs||n===Jl?(n=Wm(),Be=3):n===yf?(n=Wm(),Be=4):Be=n===Zf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,Se===null&&(nn=1,du(t,di(n,t.current)))}function G0(){var t=Cn.current;return t===null?!0:(Ee&4194048)===Ee?Pn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Pn:!1}function V0(){var t=Mt.H;return Mt.H=hu,t===null?hu:t}function X0(){var t=Mt.A;return Mt.A=hy,t}function Ou(){nn=4,ja||(Ee&4194048)!==Ee&&Cn.current!==null||(Ss=!0),(Za&134217727)===0&&(zr&134217727)===0||ke===null||Ka(ke,Ee,ri,!1)}function Rh(t,n,a){var r=Oe;Oe|=2;var l=V0(),c=X0();(ke!==t||Ee!==n)&&(Uu=null,As(t,n)),n=!1;var v=nn;t:do try{if(Be!==0&&Se!==null){var E=Se,z=ai;switch(Be){case 8:Ah(),v=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var Z=Be;if(Be=0,ai=null,Rs(t,E,z,Z),a&&Ss){v=0;break t}break;default:Z=Be,Be=0,ai=null,Rs(t,E,z,Z)}}my(),v=nn;break}catch(st){H0(t,st)}while(!0);return n&&t.shellSuspendCounter++,oa=Tr=null,Oe=r,Mt.H=l,Mt.A=c,Se===null&&(ke=null,Ee=0,Gl()),v}function my(){for(;Se!==null;)k0(Se)}function gy(t,n){var a=Oe;Oe|=2;var r=V0(),l=X0();ke!==t||Ee!==n?(Uu=null,Du=k()+500,As(t,n)):Ss=Ua(t,n);t:do try{if(Be!==0&&Se!==null){n=Se;var c=ai;e:switch(Be){case 1:Be=0,ai=null,Rs(t,n,c,1);break;case 2:case 9:if(Ym(c)){Be=0,ai=null,Y0(n);break}n=function(){Be!==2&&Be!==9||ke!==t||(Be=7),Zi(t)},c.then(n,n);break t;case 3:Be=7;break t;case 4:Be=5;break t;case 7:Ym(c)?(Be=0,ai=null,Y0(n)):(Be=0,ai=null,Rs(t,n,c,7));break;case 5:var v=null;switch(Se.tag){case 26:v=Se.memoizedState;case 5:case 27:var E=Se;if(v?zv(v):E.stateNode.complete){Be=0,ai=null;var z=E.sibling;if(z!==null)Se=z;else{var Z=E.return;Z!==null?(Se=Z,Pu(Z)):Se=null}break e}}Be=0,ai=null,Rs(t,n,c,5);break;case 6:Be=0,ai=null,Rs(t,n,c,6);break;case 8:Ah(),nn=6;break t;default:throw Error(s(462))}}vy();break}catch(st){H0(t,st)}while(!0);return oa=Tr=null,Mt.H=r,Mt.A=l,Oe=a,Se!==null?0:(ke=null,Ee=0,Gl(),nn)}function vy(){for(;Se!==null&&!re();)k0(Se)}function k0(t){var n=s0(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?Pu(t):Se=n}function Y0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=$g(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=$g(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Of(n);var r=n;r===yn&&(ve?(Wl(r),r.tag===5&&r.stateNode!=null&&(qe=r.stateNode)):(Wl(r),ve=!0));default:l0(a,n),n=Se=Om(n,da),n=s0(a,n,da)}t.memoizedProps=t.pendingProps,n===null?Pu(t):Se=n}function Rs(t,n,a,r){oa=Tr=null,Of(n),hs=null,Lo=0;var l=n.return;try{if(ay(t,l,n,a,Ee)){nn=1,du(t,di(a,t.current)),Se=null;return}}catch(c){if(l!==null)throw Se=l,c;nn=1,du(t,di(a,t.current)),Se=null;return}n.flags&32768?(ve||r===1?t=!0:Ss||(Ee&536870912)!==0?t=!1:(ja=t=!0,(r===2||r===9||r===3||r===6)&&(r=Cn.current,r!==null&&r.tag===13&&(r.flags|=16384))),q0(n,t)):Pu(n)}function Pu(t){var n=t;do{if((n.flags&32768)!==0){q0(n,ja);return}t=n.return;var a=ly(n.alternate,n,da);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);nn===0&&(nn=5)}function q0(t,n){do{var a=uy(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);nn=6,Se=null}function W0(t,n,a,r,l,c,v,E,z,Z,st,vt){t.cancelPendingCommit=null;do zu();while(tn!==0);if((Oe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ke&&(Se=ke=null,Ee=0),Br=n,Ai=t,ji=a,bh=l,z0=r,_y(t,n,a,v,E,z,vt)}}function _y(t,n,a,r,l,c,v){var E=n.lanes|n.childLanes;if(Th=E,E|=lf,Ic(t,a,E,r,l,c),Es=null,(a&335544064)===a?(Ts=qS(t),r=10262):(Ts=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,Ty(Vt,function(){return Uh(),null})):(t.callbackNode=null,t.callbackPriority=0),yu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,l=wt.p,wt.p=2,c=Oe,Oe|=4;try{cy(t,n,a)}finally{Oe=c,wt.p=l,Mt.T=r}}tn=1,yu?Ms=ky(v,t.containerInfo,Ts,Ch,wh,Sy,Dh,Uh,xy):(Ch(),wh(),Dh())}function xy(t){if(tn!==0){var n=Ai.onRecoverableError;n(t,{componentStack:null})}}function Sy(){tn===3&&(tn=0,w0(Br,Ai),tn=4)}function Ch(){if(tn===1){tn=0;var t=Ai,n=Br,a=ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var l=wt.p;wt.p=2;var c=Oe;Oe|=4;try{Yo=Tu=!1,R0(n,t,a),a=Xh;var v=Tm(t.containerInfo),E=a.focusedElem,z=a.selectionRange;if(v!==E&&E&&E.ownerDocument&&Em(E.ownerDocument.documentElement,E)){if(z!==null&&nf(E)){var Z=z.start,st=z.end;if(st===void 0&&(st=Z),"selectionStart"in E)E.selectionStart=Z,E.selectionEnd=Math.min(st,E.value.length);else{var vt=E.ownerDocument||document,q=vt&&vt.defaultView||window;if(q.getSelection){var it=q.getSelection(),Lt=E.textContent.length,Zt=Math.min(z.start,Lt),de=z.end===void 0?Zt:Math.min(z.end,Lt);!it.extend&&Zt>de&&(v=de,de=Zt,Zt=v);var W=Mm(E,Zt),V=Mm(E,de);if(W&&V&&(it.rangeCount!==1||it.anchorNode!==W.node||it.anchorOffset!==W.offset||it.focusNode!==V.node||it.focusOffset!==V.offset)){var tt=vt.createRange();tt.setStart(W.node,W.offset),it.removeAllRanges(),Zt>de?(it.addRange(tt),it.extend(V.node,V.offset)):(tt.setEnd(V.node,V.offset),it.addRange(tt))}}}}for(vt=[],it=E;it=it.parentNode;)it.nodeType===1&&vt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<vt.length;E++){var gt=vt[E];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Ps=!!Vh,Xh=Vh=null}finally{Oe=c,wt.p=l,Mt.T=r}}t.current=n,tn=2}}function wh(){if(tn===2){tn=0;var t=Ai,n=Br,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Mt.T,Mt.T=null;var r=wt.p;wt.p=2;var l=Oe;Oe|=4;try{y0(t,n.alternate,n)}finally{Oe=l,wt.p=r,Mt.T=a}}tn=3}}function Dh(){if(tn===4||tn===3){tn=0;var t=Ms;Ms=null,De();var n=Ai,a=Br,r=ji,l=z0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?tn=5:(tn=0,Br=Ai=null,j0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Qa=null),ct(r),a=a.stateNode,je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Mt.T,c=wt.p,wt.p=2,Mt.T=null;try{for(var v=n.onRecoverableError,E=0;E<l.length;E++){var z=l[E];v(z.value,{componentStack:z.stack})}}finally{Mt.T=a,wt.p=c}}if(l=Es,v=Ts,Ts=null,l!==null&&(Es=null,v===null&&(v=[]),t!==null))for(z=0;z<l.length;z++)a=(0,l[z])(v),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&zu(),Zi(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Nu?Zo++:(Zo=0,Nu=n):(Zo=0,Nu=null),Qo(0)}}function j0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Do(n)))}function zu(){return Ms!==null&&(Ms.skipTransition(),Ms=null),Ch(),wh(),Dh(),Uh()}function Uh(){if(tn!==5)return!1;var t=Ai,n=Th;Th=0;var a=ct(ji),r=Mt.T,l=wt.p;try{wt.p=32>a?32:a,Mt.T=null,a=bh,bh=null;var c=Ai,v=ji;if(tn=0,Br=Ai=null,ji=0,(Oe&6)!==0)throw Error(s(331));var E=Oe;if(Oe|=4,L0(c.current),D0(c,c.current,v,a),Oe=E,Qo(0,!1),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(Re,c)}catch{}return!0}finally{wt.p=l,Mt.T=r,j0(t,n)}}function Z0(t,n,a){n=di(a,n),n=jf(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(_r(t,2),Zi(t))}function Ie(t,n,a){if(t.tag===3)Z0(t,t,a);else for(;n!==null;){if(n.tag===3){Z0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Qa===null||!Qa.has(r))){t=di(a,t),a=Yg(2),r=Va(n,a,2),r!==null&&(qg(a,r,n,t),_r(r,2),Zi(r));break}}n=n.return}}function Nh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new dy;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(a)||(Mh=!0,l.add(a),t=yy.bind(null,t,n,a),n.then(t,t))}function yy(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ke===t&&(Ee&a)===a&&((nn===4||nn===3&&(Ee&62914560)===Ee&&300>k()-wu)&&(Oe&2)===0?As(t,0):Cu|=a,ys===Ee&&(ys=0)),Zi(t)}function Q0(t,n){n===0&&(n=wl()),t=yr(t,n),t!==null&&(_r(t,n),Zi(t))}function My(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Q0(t,a)}function Ey(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Q0(t,a)}function Ty(t,n){return Ot(t,n)}var Cs=null,ws=null,Lh=!1,Bu=!1,Oh=!1,Ja=0;function Zi(t){t!==ws&&t.next===null&&(ws===null?Cs=ws=t:ws=ws.next=t),Bu=!0,Lh||(Lh=!0,Ay())}function Qo(t,n){if(!Oh&&Bu){Oh=!0;do for(var a=!1,r=Cs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var v=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-Ln(42|t)+1)-1,c&=l&~(v&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,tv(r,c))}else c=Ee,c=$i(r,r===ke?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ua(r,c)||(a=!0,tv(r,c));r=r.next}while(a);Oh=!1}}function by(){K0()}function K0(){Bu=Lh=!1;var t=0;Ja!==0&&By()&&(t=Ja);for(var n=k(),a=null,r=Cs;r!==null;){var l=r.next,c=J0(r,n);c===0?(r.next=null,a===null?Cs=l:a.next=l,l===null&&(ws=a)):(a=r,(t!==0||(c&3)!==0)&&(Bu=!0)),r=l}tn!==0&&tn!==5||Qo(t),Ja!==0&&(Ja=0)}function J0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var v=31-Ln(c),E=1<<v,z=l[v];z===-1?((E&a)===0||(E&r)!==0)&&(l[v]=Bc(E,n)):z<=n&&(t.expiredLanes|=E),c&=~E}if(n=ke,a=Ee,a=$i(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Be===2||Be===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&oe(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ua(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&oe(r),ct(a)){case 2:case 8:a=yt;break;case 32:a=Vt;break;case 268435456:a=fe;break;default:a=Vt}return r=$0.bind(null,t),a=Ot(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&oe(r),t.callbackPriority=2,t.callbackNode=null,2}function $0(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(zu()&&t.callbackNode!==a)return null;var r=Ee;return r=$i(t,t===ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(I0(t,r,n),J0(t,k()),t.callbackNode!=null&&t.callbackNode===a?$0.bind(null,t):null)}function tv(t,n){if(zu())return null;I0(t,n,!0)}function Ay(){Fy(function(){(Oe&6)!==0?Ot(dt,by):K0()})}function Ph(){if(Ja===0){var t=Rr;t===0&&(t=gr,gr<<=1,(gr&261888)===0&&(gr=256)),Ja=t}return Ja}function ev(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ll(t)}function Ry(t,n,a,r,l){if(n==="submit"&&a&&a.stateNode===l){var c=ev((l[It]||null).action),v=r.submitter;v&&(n=(n=v[It]||null)?ev(n.formAction):v.getAttribute("formAction"),n!==null&&(c=n,v=null));var E=new Bl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ja!==0){var z=new FormData(l,v);Xf(a,{pending:!0,data:z,method:l.method,action:c},null,z)}}else typeof c=="function"&&(E.preventDefault(),z=new FormData(l,v),Xf(a,{pending:!0,data:z,method:l.method,action:c},c,z))},currentTarget:l}]})}}for(var zh=0;zh<of.length;zh++){var Bh=of[zh],Cy=Bh.toLowerCase(),wy=Bh[0].toUpperCase()+Bh.slice(1);Mi(Cy,"on"+wy)}Mi(Rm,"onAnimationEnd"),Mi(Cm,"onAnimationIteration"),Mi(wm,"onAnimationStart"),Mi("dblclick","onDoubleClick"),Mi("focusin","onFocus"),Mi("focusout","onBlur"),Mi(IS,"onTransitionRun"),Mi(FS,"onTransitionStart"),Mi(HS,"onTransitionCancel"),Mi(Dm,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Dy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ko));function nv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],l=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var v=r.length-1;0<=v;v--){var E=r[v],z=E.instance,Z=E.currentTarget;if(E=E.listener,z!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Z;try{c(l)}catch(st){Hl(st)}l.currentTarget=null,c=z}else for(v=0;v<r.length;v++){if(E=r[v],z=E.instance,Z=E.currentTarget,E=E.listener,z!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Z;try{c(l)}catch(st){Hl(st)}l.currentTarget=null,c=z}}}}function ye(t,n){var a=n[le];a===void 0&&(a=n[le]=new Set);var r=t+"__bubble";a.has(r)||(iv(n,t,2,!1),a.add(r))}function Ih(t,n,a){var r=0;n&&(r|=4),iv(a,t,r,n)}var Iu="_reactListening"+Math.random().toString(36).slice(2);function Fh(t){if(!t[Iu]){t[Iu]=!0,Na.forEach(function(a){a!=="selectionchange"&&(Dy.has(a)||Ih(a,!1,t),Ih(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Iu]||(n[Iu]=!0,Ih("selectionchange",!1,n))}}function iv(t,n,a,r){switch(qv(n)){case 2:var l=MM;break;case 8:l=EM;break;default:l=rd}a=l.bind(null,n,a,t),l=void 0,!qc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Hh(t,n,a,r,l){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var E=r.stateNode.containerInfo;if(E===l)break;if(v===4)for(v=r.return;v!==null;){var z=v.tag;if((z===3||z===4)&&v.stateNode.containerInfo===l)return;v=v.return}for(;E!==null;){if(v=$t(E),v===null)return;if(z=v.tag,z===5||z===6||z===26||z===27){r=c=v;continue t}E=E.parentNode}}r=r.return}im(function(){var Z=c,st=kc(a),vt=[];t:{var q=Um.get(t);if(q!==void 0){var it=Bl,Lt=t;switch(t){case"keypress":if(Pl(a)===0)break t;case"keydown":case"keyup":it=pS;break;case"focusin":Lt="focus",it=Qc;break;case"focusout":Lt="blur",it=Qc;break;case"beforeblur":case"afterblur":it=Qc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=nS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=xS;break;case Rm:case Cm:case wm:it=rS;break;case Dm:it=yS;break;case"scroll":case"scrollend":it=tS;break;case"wheel":it=ES;break;case"copy":case"cut":case"paste":it=oS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=lm;break;case"submit":it=vS;break;case"toggle":case"beforetoggle":it=bS}var Zt=(n&4)!==0,de=!Zt&&(t==="scroll"||t==="scrollend"),W=Zt?q!==null?q+"Capture":null:q;Zt=[];for(var V=Z,tt;V!==null;){var gt=V;if(tt=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||tt===null||W===null||(gt=xo(V,W),gt!=null&&Zt.push(Jo(V,gt,tt))),de)break;V=V.return}0<Zt.length&&(q=new it(q,Lt,null,a,st),vt.push({event:q,listeners:Zt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",it&&a!==Xc&&(Lt=a.relatedTarget||a.fromElement)&&($t(Lt)||Lt[ie]))break t;(q||it)&&(Lt=st.window===st?st:(it=st.ownerDocument)?it.defaultView||it.parentWindow:window,q?(it=a.relatedTarget||a.toElement,q=Z,it=it?$t(it):null,it!==null&&(de=f(it),Zt=it.tag,it!==de||Zt!==5&&Zt!==27&&Zt!==6)&&(it=null)):(q=null,it=Z),q!==it&&(Zt=sm,gt="onMouseLeave",W="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=lm,gt="onPointerLeave",W="onPointerEnter",V="pointer"),de=q==null?Lt:Me(q),tt=it==null?Lt:Me(it),Lt=new Zt(gt,V+"leave",q,a,st),Lt.target=de,Lt.relatedTarget=tt,gt=null,$t(st)===Z&&(Zt=new Zt(W,V+"enter",it,a,st),Zt.target=tt,Zt.relatedTarget=de,gt=Zt),de=gt,Zt=q&&it?G(q,it,Uy):null,q!==null&&av(vt,Lt,q,Zt,!1),it!==null&&de!==null&&av(vt,de,it,Zt,!0)))}t:{if(q=Z?Me(Z):window,it=q.nodeName&&q.nodeName.toLowerCase(),it==="select"||it==="input"&&q.type==="file")var Yt=gm;else if(pm(q))if(vm)Yt=PS;else{Yt=LS;var Te=NS}else it=q.nodeName,!it||it.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?Z&&Vc(Z.elementType)&&(Yt=gm):Yt=OS;if(Yt&&(Yt=Yt(t,Z))){mm(vt,Yt,a,st);break t}Te&&Te(t,q,Z)}switch(Te=Z?Me(Z):window,t){case"focusin":(pm(Te)||Te.contentEditable==="true")&&(is=Te,af=Z,Ro=null);break;case"focusout":Ro=af=is=null;break;case"mousedown":rf=!0;break;case"contextmenu":case"mouseup":case"dragend":rf=!1,bm(vt,a,st);break;case"selectionchange":if(BS)break;case"keydown":case"keyup":bm(vt,a,st)}var te;if(Jc)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else ns?hm(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(um&&a.locale!=="ko"&&(ns||se!=="onCompositionStart"?se==="onCompositionEnd"&&ns&&(te=am()):(La=st,Wc="value"in La?La.value:La.textContent,ns=!0)),Te=Fu(Z,se),0<Te.length&&(se=new om(se,t,null,a,st),vt.push({event:se,listeners:Te}),te?se.data=te:(te=dm(a),te!==null&&(se.data=te)))),(te=RS?CS(t,a):wS(t,a))&&(se=Fu(Z,"onBeforeInput"),0<se.length&&(Te=new om("onBeforeInput","beforeinput",null,a,st),vt.push({event:Te,listeners:se}),Te.data=te)),Ry(vt,t,Z,a,st)}nv(vt,n)})}function Jo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Fu(t,n){for(var a=n+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=xo(t,a),l!=null&&r.unshift(Jo(t,l,c)),l=xo(t,n),l!=null&&r.push(Jo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function Uy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function av(t,n,a,r,l){for(var c=n._reactName,v=[];a!==null&&a!==r;){var E=a,z=E.alternate,Z=E.stateNode;if(E=E.tag,z!==null&&z===r)break;E!==5&&E!==26&&E!==27||Z===null||(z=Z,l?(Z=xo(a,c),Z!=null&&v.unshift(Jo(a,Z,z))):l||(Z=xo(a,c),Z!=null&&v.push(Jo(a,Z,z)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var Ny=/\r\n?/g,Ly=/\u0000|\uFFFD/g;function rv(t){return(typeof t=="string"?t:""+t).replace(Ny,`
`).replace(Ly,"")}function sv(t,n){return n=rv(n),rv(t)===n}function Fe(t,n,a,r,l,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||$r(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&$r(t,""+r);else return;break;case"className":Nl(t,"class",r);break;case"tabIndex":Nl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Nl(t,a,r);break;case"style":em(t,r,c);return;case"data":if(n!=="object"){Nl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ll(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Fe(t,n,"name",l.name,l,null),Fe(t,n,"formEncType",l.formEncType,l,null),Fe(t,n,"formMethod",l.formMethod,l,null),Fe(t,n,"formTarget",l.formTarget,l,null)):(Fe(t,n,"encType",l.encType,l,null),Fe(t,n,"method",l.method,l,null),Fe(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ll(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Fi);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Ll(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Ul(t,"popover",r);break;case"xlinkActuate":ea(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ea(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ea(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ea(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ea(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ea(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ea(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ea(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ea(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ul(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Jx.get(a)||a,Ul(t,a,r);else return}Ne=!0}function Gh(t,n,a,r,l,c){switch(a){case"style":em(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")$r(t,r);else if(typeof r=="number"||typeof r=="bigint")$r(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[It]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,l);break t}Ne=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Ul(t,a,r)}return}Ne=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var v=a[c];if(v!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(t,n,c,v,a,null)}}l&&Fe(t,n,"srcSet",a.srcSet,a,null),r&&Fe(t,n,"src",a.src,a,null);return;case"input":ye("invalid",t);var E=c=v=l=null,z=null,Z=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":l=st;break;case"type":v=st;break;case"checked":z=st;break;case"defaultChecked":Z=st;break;case"value":c=st;break;case"defaultValue":E=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:Fe(t,n,r,st,a,null)}}Kp(t,c,E,z,Z,v,l,!1);return;case"select":ye("invalid",t),r=v=c=null;for(l in a)if(a.hasOwnProperty(l)&&(E=a[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":v=E;break;case"multiple":r=E;default:Fe(t,n,l,E,a,null)}n=c,a=v,t.multiple=!!r,n!=null?Jr(t,!!r,n,!1):a!=null&&Jr(t,!!r,a,!0);return;case"textarea":ye("invalid",t),c=l=r=null;for(v in a)if(a.hasOwnProperty(v)&&(E=a[v],E!=null))switch(v){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Fe(t,n,v,E,a,null)}$p(t,r,l,c);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(r=a[z],r!=null))switch(z){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Fe(t,n,z,r,a,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<Ko.length;r++)ye(Ko[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(r=a[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(t,n,Z,r,a,null)}return;default:if(Vc(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&Gh(t,n,st,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Fe(t,n,E,r,a,null))}var Oy={};function Py(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,v=null,E=null,z=null,Z=null,st=null;for(it in a){var vt=a[it];if(a.hasOwnProperty(it)&&vt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":z=vt;default:r.hasOwnProperty(it)||Fe(t,n,it,null,r,vt)}}for(var q in r){var it=r[q];if(vt=a[q],r.hasOwnProperty(q)&&(it!=null||vt!=null))switch(q){case"type":it!==vt&&(Ne=!0),c=it;break;case"name":it!==vt&&(Ne=!0),l=it;break;case"checked":it!==vt&&(Ne=!0),Z=it;break;case"defaultChecked":it!==vt&&(Ne=!0),st=it;break;case"value":it!==vt&&(Ne=!0),v=it;break;case"defaultValue":it!==vt&&(Ne=!0),E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==vt&&Fe(t,n,q,it,r,vt)}}Hc(t,v,E,z,Z,st,c,l);return;case"select":it=v=E=q=null;for(c in a)if(z=a[c],a.hasOwnProperty(c)&&z!=null)switch(c){case"value":break;case"multiple":it=z;default:r.hasOwnProperty(c)||Fe(t,n,c,null,r,z)}for(l in r)if(c=r[l],z=a[l],r.hasOwnProperty(l)&&(c!=null||z!=null))switch(l){case"value":c!==z&&(Ne=!0),q=c;break;case"defaultValue":c!==z&&(Ne=!0),E=c;break;case"multiple":c!==z&&(Ne=!0),v=c;default:c!==z&&Fe(t,n,l,c,r,z)}n=E,a=v,r=it,q!=null?Jr(t,!!a,q,!1):!!r!=!!a&&(n!=null?Jr(t,!!a,n,!0):Jr(t,!!a,a?[]:"",!1));return;case"textarea":it=q=null;for(E in a)if(l=a[E],a.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Fe(t,n,E,null,r,l)}for(v in r)if(l=r[v],c=a[v],r.hasOwnProperty(v)&&(l!=null||c!=null))switch(v){case"value":l!==c&&(Ne=!0),q=l;break;case"defaultValue":l!==c&&(Ne=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Fe(t,n,v,l,r,c)}Jp(t,q,it);return;case"option":for(var Lt in a)if(q=a[Lt],a.hasOwnProperty(Lt)&&q!=null&&!r.hasOwnProperty(Lt))switch(Lt){case"selected":t.selected=!1;break;default:Fe(t,n,Lt,null,r,q)}for(z in r)if(q=r[z],it=a[z],r.hasOwnProperty(z)&&q!==it&&(q!=null||it!=null))switch(z){case"selected":q!==it&&(Ne=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Fe(t,n,z,q,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in a)q=a[Zt],a.hasOwnProperty(Zt)&&q!=null&&!r.hasOwnProperty(Zt)&&Fe(t,n,Zt,null,r,q);for(Z in r)if(q=r[Z],it=a[Z],r.hasOwnProperty(Z)&&q!==it&&(q!=null||it!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,n));break;default:Fe(t,n,Z,q,r,it)}return;default:if(Vc(n)){for(var de in a)q=a[de],a.hasOwnProperty(de)&&q!==void 0&&!r.hasOwnProperty(de)&&Gh(t,n,de,void 0,r,q);for(st in r)q=r[st],it=a[st],!r.hasOwnProperty(st)||q===it||q===void 0&&it===void 0||Gh(t,n,st,q,r,it);return}}for(var W in a)q=a[W],a.hasOwnProperty(W)&&q!=null&&!r.hasOwnProperty(W)&&Fe(t,n,W,null,r,q);for(vt in r)q=r[vt],it=a[vt],!r.hasOwnProperty(vt)||q===it||q==null&&it==null||Fe(t,n,vt,q,r,it)}function ov(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function zy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var l=a[r],c=l.transferSize,v=l.initiatorType,E=l.duration;if(c&&E&&ov(v)){for(v=0,E=l.responseEnd,r+=1;r<a.length;r++){var z=a[r],Z=z.startTime;if(Z>E)break;var st=z.transferSize,vt=z.initiatorType;st&&ov(vt)&&(z=z.responseEnd,v+=st*(z<E?1:(E-Z)/(z-Z)))}if(--r,n+=8*(c+v)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Vh=null,Xh=null;function $o(t){return t.nodeType===9?t:t.ownerDocument}function lv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function uv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function cv(t,n,a,r){return a=$o(a).createElement(t),a[Ut]=r,a[It]=n,Un(a,t,n),Ze(a),a}function kh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Yh=null;function By(){var t=window.event;return t&&t.type==="popstate"?t===Yh?!1:(Yh=t,!0):(Yh=null,!1)}var qh=typeof setTimeout=="function"?setTimeout:void 0,Iy=typeof clearTimeout=="function"?clearTimeout:void 0,fv=typeof Promise=="function"?Promise:void 0,hv=typeof requestAnimationFrame=="function"?requestAnimationFrame:qh,Fy=typeof queueMicrotask=="function"?queueMicrotask:typeof fv<"u"?function(t){return fv.resolve(null).then(t).catch(Hy)}:qh;function Hy(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function dv(t,n){var a=n,r=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(l),zs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")td(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,td(a);for(var c=a.firstChild;c;){var v=c.nextSibling,E=c.nodeName;c[Ye]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=v}}else a==="body"&&td(t.ownerDocument.body);a=l}while(a);zs(n)}function pv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function mv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function gv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Gy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Wh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Gy(n,a,t)}function Vy(t){return t.documentElement.clientHeight}function Xy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function ky(t,n,a,r,l,c,v,E,z){var Z=n.nodeType===9?n:n.ownerDocument;try{var st=Z.startViewTransition({update:function(){var q=Z.defaultView,it=q.navigation&&q.navigation.transition,Lt=Z.fonts.status;r();var Zt=[];if(Lt==="loaded"&&(Vy(Z),Z.fonts.status==="loading"&&Zt.push(Z.fonts.ready)),Lt=Zt.length,t!==null)for(var de=t.suspenseyImages,W=0,V=0;V<de.length;V++){var tt=de[V];if(!tt.complete){var gt=tt.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<q.innerHeight&&gt.left<q.innerWidth){if(W+=Bv(tt),W>Vu){Zt.length=Lt;break}tt=new Promise(Xy.bind(tt)),Zt.push(tt)}}}if(0<Zt.length)return q=Promise.race([Promise.all(Zt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(l,l),(it?Promise.allSettled([it.finished,q]):q).then(c,c);if(l(),it)return it.finished.then(c,c);c()},types:a});Z.__reactViewTransition=st;var vt=[];return st.ready.then(function(){for(var q=Z.documentElement.getAnimations({subtree:!0}),it=0;it<q.length;it++){var Lt=q[it],Zt=Lt.effect,de=Zt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){vt.push(Lt),Lt=Zt.getKeyframes();for(var W=de=void 0,V=!0,tt=0;tt<Lt.length;tt++){var gt=Lt[tt],Yt=gt.width;if(de===void 0)de=Yt;else if(de!==Yt){V=!1;break}if(Yt=gt.height,W===void 0)W=Yt;else if(W!==Yt){V=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}V&&de!==void 0&&W!==void 0&&(Zt.setKeyframes(Lt),V=getComputedStyle(Zt.target,Zt.pseudoElement),V.width!==de||V.height!==W)&&(V=Lt[0],V.width=de,V.height=W,V=Lt[Lt.length-1],V.width=de,V.height=W,Zt.setKeyframes(Lt))}}v()},function(q){Z.__reactViewTransition===st&&(Z.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&z(q)}finally{r(),l(),v()}}),st.finished.finally(function(){for(var q=0;q<vt.length;q++)vt[q].cancel();Z.__reactViewTransition===st&&(Z.__reactViewTransition=null),E()}),st}catch{return r(),l(),v(),null}}function Ir(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ir.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ir.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[l])}return r},Ir.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function vv(t){return{name:t,group:new Ir("group",t),imagePair:new Ir("image-pair",t),old:new Ir("old",t),new:new Ir("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var r=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(xv(c,t,n,a)===-1){var v=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(z){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(l=v.removeEventListener.bind(v,t,n,a),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ds(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:l}),m(this._fragmentFiber.child,!1,Yy,t,E,r)}this._eventListeners=c}};function Yy(t,n,a,r){return y(t).addEventListener(n,a,r),!1}oi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=xv(r,t,n,a),n!==-1)){var l=r[n];a=l.attachedListener;var c=l.cleanup;l=Ds(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,qy,t,a,l),r.splice(n,1),c!==null&&c()}};function qy(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function Ds(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function _v(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function xv(t,n,a,r){if(t.length===0)return-1;r=_v(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&_v(c.optionsOrUseCapture)===r)return l}return-1}oi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];r.addEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],r.removeEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Sv,t,void 0,void 0)};function Sv(t,n){return t.tag===6?!1:(t=y(t),aM(t,n))}oi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,jh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Sv(n[a],t);a--);};function jh(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=$o(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,Wy,t,void 0,void 0))};function Wy(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,jy,t,void 0,void 0)};function jy(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,Zy,t,void 0,void 0);for(var a=n=0;a<Ri.length;a++){var r=Ri[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ri[n++]=r}Ri.length=n}};function Zy(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Ri=[],Zh=!1;function Qy(t,n,a){Ri.push({fragmentInstance:t,observer:n,instance:a}),Zh||(Zh=!0,rM(function(){Zh=!1;var r=Ri;Ri=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,Ky,t,void 0,void 0),t};function Ky(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,jh,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=r=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),z=v&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&v&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&l===t||z||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Jy(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Jy(t,n,a,r,l){var c=$t(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=G(a,c,X),n===null?n=!1:(m(n,!0,L,c,a),c=S,S=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=G(r,c,X),n===null?n=!1:(m(n,!0,U,c,r),c=S,O=S=null,n=c!==null)),n):!1}function yv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,jh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),yv(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var l=n[r];l.tag===6?(l=y(l),yv(l,a)):y(l).scrollIntoView(t),r+=a?-1:1}};function $y(t,n){return t=y(t),Mv(t,n),!1}function Mv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ev(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.addEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var v=0,E=0;E<Ri.length;E++){var z=Ri[E];(z.fragmentInstance!==n||z.observer!==c||z.instance!==t)&&(Ri[v++]=z)}Ri.length=v,c.observe(t)}),Mv(t,n))}function tM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.removeEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?Qy(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Qh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Qh(a),xe(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function eM(t,n,a,r){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=_i(t.nextSibling),t===null)break}return null}function nM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=_i(t.nextSibling),t===null))return null;return t}function Tv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=_i(t.nextSibling),t===null))return null;return t}function Kh(t){return t.data==="$?"||t.data==="$~"}function Jh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function iM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function _i(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var $h=null;function bv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return _i(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Av(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function aM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function rM(t){hv(function(){hv(function(n){return t(n)})})}function Rv(t,n,a){switch(n=$o(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Cv(t,n,a){for(var r in a){var l=a[r];a.hasOwnProperty(r)&&l!=null&&Fe(t,n,r,null,Oy,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),xe(t)}function td(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);xe(t)}var xi=new Map,wv=new Set;function tl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var pa=wt.d;wt.d={f:sM,r:oM,D:lM,C:uM,L:cM,m:fM,X:dM,S:hM,M:pM};function sM(){var t=pa.f(),n=Lu();return t||n}function oM(t){var n=Ke(t);n!==null&&n.tag===5&&n.type==="form"?Ug(n):pa.r(t)}var Us=typeof document>"u"?null:document;function Dv(t,n,a){var r=Us;if(r&&typeof n=="string"&&n){var l=fi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),wv.has(l)||(wv.add(l),t={rel:t,crossOrigin:a,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Un(n,"link",t),Ze(n),r.head.appendChild(n)))}}function lM(t){pa.D(t),Dv("dns-prefetch",t,null)}function uM(t,n){pa.C(t,n),Dv("preconnect",t,n)}function cM(t,n,a){pa.L(t,n,a);var r=Us;if(r&&t&&n){var l='link[rel="preload"][as="'+fi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+fi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+fi(a.imageSizes)+'"]')):l+='[href="'+fi(t)+'"]';var c=l;switch(n){case"style":c=Ns(t);break;case"script":c=Ls(t)}if(!(xi.has(c)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),xi.set(c,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(el(c))||n==="script"&&r.querySelector(nl(c))))){var v=r.createElement("link");Un(v,"link",t),n==="style"&&(v[Ve]=!0,v.onload=v.onerror=function(){On(v)}),Ze(v),r.head.appendChild(v)}}}function fM(t,n){pa.m(t,n);var a=Us;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+fi(r)+'"][href="'+fi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ls(t)}if(!xi.has(c)&&(t=P({rel:"modulepreload",href:t},n),xi.set(c,t),a.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(nl(c)))return}r=a.createElement("link"),Un(r,"link",t),Ze(r),a.head.appendChild(r)}}}function hM(t,n,a){pa.S(t,n,a);var r=Us;if(r&&t){var l=Sn(r).hoistableStyles,c=Ns(t);n=n||"default";var v=l.get(c);if(!v){var E={loading:0,preload:null};if(v=r.querySelector(el(c)))E.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=xi.get(c))&&ed(t,a);var z=v=r.createElement("link");Ze(z),Un(z,"link",t),z._p=new Promise(function(Z,st){z.onload=Z,z.onerror=st}),z.addEventListener("load",function(){E.loading|=1}),z.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Hu(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:E},l.set(c,v)}}}function dM(t,n){pa.X(t,n);var a=Us;if(a&&t){var r=Sn(a).hoistableScripts,l=Ls(t),c=r.get(l);c||(c=a.querySelector(nl(l)),c||(t=P({src:t,async:!0},n),(n=xi.get(l))&&nd(t,n),c=a.createElement("script"),Ze(c),Un(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function pM(t,n){pa.M(t,n);var a=Us;if(a&&t){var r=Sn(a).hoistableScripts,l=Ls(t),c=r.get(l);c||(c=a.querySelector(nl(l)),c||(t=P({src:t,async:!0,type:"module"},n),(n=xi.get(l))&&nd(t,n),c=a.createElement("script"),Ze(c),Un(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Uv(t,n,a,r){var l=(l=N.current)?tl(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ns(a.href),n=Sn(l).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ns(a.href);var c=Sn(l).hoistableStyles,v=c.get(t);if(v||(l=l.ownerDocument||l,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,v),(c=l.querySelector(el(t)))?c._p||(v.instance=c,v.state.loading=5):(c=xi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},xi.set(t,c)),mM(l,t,c,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ls(a),n=Sn(l).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ns(t){return'href="'+fi(t)+'"'}function el(t){return'link[rel="stylesheet"]['+t+"]"}function Nv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function mM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=On.bind(null,n),Un(n,"link",a),Ze(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Ls(t){return'[src="'+fi(t)+'"]'}function nl(t){return"script[async]"+t}function Lv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+fi(a.href)+'"]');if(r)return n.instance=r,Ze(r),r;var l=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ze(r),Un(r,"style",l),Hu(r,a.precedence,t),n.instance=r;case"stylesheet":l=Ns(a.href);var c=t.querySelector(el(l));if(c)return n.state.loading|=4,n.instance=c,Ze(c),c;r=Nv(a),(l=xi.get(l))&&ed(r,l),c=(t.ownerDocument||t).createElement("link"),Ze(c);var v=c;return v._p=new Promise(function(E,z){v.onload=E,v.onerror=z}),Un(c,"link",r),n.state.loading|=4,Hu(c,a.precedence,t),n.instance=c;case"script":return c=Ls(a.src),(l=t.querySelector(nl(c)))?(n.instance=l,Ze(l),l):(r=a,(l=xi.get(c))&&(r=P({},a),nd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ze(l),Un(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Hu(r,a.precedence,t));return n.instance}function Hu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,v=0;v<r.length;v++){var E=r[v];if(E.dataset.precedence===n)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function nd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Gu=null;function Ov(t,n,a){if(Gu===null){var r=new Map,l=Gu=new Map;l.set(a,r)}else l=Gu,r=l.get(a),r||(r=new Map,l.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ye]||c[Ut]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var v=c.getAttribute(n)||"";v=t+v;var E=r.get(v);E?E.push(c):r.set(v,[c])}}return r}function id(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function gM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Pv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function zv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Bv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Iv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Bv(n),t.suspenseyImages.push(n)),t=xM.bind(t),n.decode().then(t,t))}function vM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Ns(r.href),c=n.querySelector(el(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=il.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ze(c);return}c=n.ownerDocument||n,r=Nv(r),(l=xi.get(l))&&ed(r,l),c=c.createElement("link"),Ze(c);var v=c;v._p=new Promise(function(E,z){v.onload=E,v.onerror=z}),Un(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=il.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Vu=0;function _M(t,n){return t.stylesheets&&t.count===0&&ku(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ku(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Vu===0&&(Vu=62500*zy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ku(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Vu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Fv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ku(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function il(){this.count--,Fv(this)}function xM(){this.imgCount--,Fv(this)}var Xu=null;function ku(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Xu=new Map,n.forEach(SM,t),Xu=null,il.call(t))}function SM(t,n){if(!(n.state.loading&4)){var a=Xu.get(t);if(a)var r=a.get(null);else{a=new Map,Xu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var v=l[c];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}l=n.instance,v=l.getAttribute("data-precedence"),c=a.get(v)||r,c===r&&a.set(null,l),a.set(v,l),this.count++,r=il.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Os={$$typeof:pt,Provider:null,Consumer:null,_currentValue:qt,_currentValue2:qt,_threadCount:0};function yM(t,n,a,r,l,c,v,E,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_o(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_o(0),this.hiddenUpdates=_o(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function Hv(t,n,a,r,l,c,v,E,z,Z,st,vt){return t=new yM(t,n,a,v,z,Z,st,vt,E),n=1,c===!0&&(n|=24),c=Wn(3,null,null,n),t.current=c,c.stateNode=t,n=_f(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Mf(c),t}function Gv(t){return t?(t=ss,t):ss}function Vv(t,n,a,r,l,c){l=Gv(l),r.context===null?r.context=l:r.pendingContext=l,r=Ga(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Va(t,r,n),a!==null&&(Kn(a,t,n),Oo(a,t,n))}function Xv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ad(t,n){Xv(t,n),(t=t.alternate)&&Xv(t,n)}function kv(t){if(t.tag===13||t.tag===31){var n=yr(t,67108864);n!==null&&Kn(n,t,67108864),ad(t,67108864)}}function Yv(t){if(t.tag===13||t.tag===31){var n=si();n=ot(n);var a=yr(t,n);a!==null&&Kn(a,t,n),ad(t,n)}}var Ps=!0;function MM(t,n,a,r){var l=Mt.T;Mt.T=null;var c=wt.p;try{wt.p=2,rd(t,n,a,r)}finally{wt.p=c,Mt.T=l}}function EM(t,n,a,r){var l=Mt.T;Mt.T=null;var c=wt.p;try{wt.p=8,rd(t,n,a,r)}finally{wt.p=c,Mt.T=l}}function rd(t,n,a,r){if(Ps){var l=sd(r);if(l===null)Hh(t,n,r,Yu,a),Wv(t,r);else if(bM(l,t,n,a,r))r.stopPropagation();else if(Wv(t,r),n&4&&-1<TM.indexOf(t)){for(;l!==null;){var c=Ke(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var v=Ii(c.pendingLanes);if(v!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;v;){var z=1<<31-Ln(v);E.entanglements[1]|=z,v&=~z}Zi(c),(Oe&6)===0&&(Du=k()+500,Qo(0))}}break;case 31:case 13:E=yr(c,2),E!==null&&Kn(E,c,2),Lu(),ad(c,2)}if(c=sd(r),c===null&&Hh(t,n,r,Yu,a),c===l)break;l=c}l!==null&&r.stopPropagation()}else Hh(t,n,r,null,a)}}function sd(t){return t=kc(t),od(t)}var Yu=null;function od(t){if(Yu=null,t=$t(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Yu=t,null}function qv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Gt()){case dt:return 2;case yt:return 8;case Vt:case Xt:return 32;case fe:return 268435456;default:return 32}default:return 32}}var ld=!1,tr=null,er=null,nr=null,al=new Map,rl=new Map,ir=[],TM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wv(t,n){switch(t){case"focusin":case"focusout":tr=null;break;case"dragenter":case"dragleave":er=null;break;case"mouseover":case"mouseout":nr=null;break;case"pointerover":case"pointerout":al.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":rl.delete(n.pointerId)}}function sl(t,n,a,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},n!==null&&(n=Ke(n),n!==null&&kv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function bM(t,n,a,r,l){switch(n){case"focusin":return tr=sl(tr,t,n,a,r,l),!0;case"dragenter":return er=sl(er,t,n,a,r,l),!0;case"mouseover":return nr=sl(nr,t,n,a,r,l),!0;case"pointerover":var c=l.pointerId;return al.set(c,sl(al.get(c)||null,t,n,a,r,l)),!0;case"gotpointercapture":return c=l.pointerId,rl.set(c,sl(rl.get(c)||null,t,n,a,r,l)),!0}return!1}function jv(t){var n=$t(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,At(t.priority,function(){Yv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,At(t.priority,function(){Yv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function qu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=sd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Xc=r,a.target.dispatchEvent(r),Xc=null}else return n=Ke(a),n!==null&&kv(n),t.blockedOn=a,!1;n.shift()}return!0}function Zv(t,n,a){qu(t)&&a.delete(n)}function AM(){ld=!1,tr!==null&&qu(tr)&&(tr=null),er!==null&&qu(er)&&(er=null),nr!==null&&qu(nr)&&(nr=null),al.forEach(Zv),rl.forEach(Zv)}function Wu(t,n){t.blockedOn===n&&(t.blockedOn=null,ld||(ld=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,AM)))}var ju=null;function Qv(t){ju!==t&&(ju=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ju===t&&(ju=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(od(r||a)===null)continue;break}var c=Ke(a);c!==null&&(t.splice(n,3),n-=3,Xf(c,{pending:!0,data:l,method:a.method,action:r},r,l))}}))}function zs(t){function n(z){return Wu(z,t)}tr!==null&&Wu(tr,t),er!==null&&Wu(er,t),nr!==null&&Wu(nr,t),al.forEach(n),rl.forEach(n);for(var a=0;a<ir.length;a++){var r=ir[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ir.length&&(a=ir[0],a.blockedOn===null);)jv(a),a.blockedOn===null&&ir.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var l=a[r],c=a[r+1],v=l[It]||null;if(typeof c=="function")v||Qv(a);else if(v){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,v=c[It]||null)E=v.formAction;else if(od(l)!==null)continue}else E=v.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),Qv(a)}}}function Kv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(v){return l=v})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ud(t){this._internalRoot=t}Zu.prototype.render=ud.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=si();Vv(a,r,t,n,null,null)},Zu.prototype.unmount=ud.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Vv(t.current,2,null,t,null,null),Lu(),n[ie]=null}};function Zu(t){this._internalRoot=t}Zu.prototype.unstable_scheduleHydration=function(t){if(t){var n=K();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ir.length&&n!==0&&n<ir[a].priority;a++);ir.splice(a,0,t),a===0&&jv(t)}};var Jv=e.version;if(Jv!=="19.3.1")throw Error(s(527,Jv,"19.3.1"));wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var RM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qu.isDisabled&&Qu.supportsFiber)try{Re=Qu.inject(RM),je=Qu}catch{}}return ll.createRoot=function(t,n){if(!u(t))throw Error(s(299));var a=!1,r="",l=Gg,c=Vg,v=Xg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Hv(t,1,!1,null,null,a,r,null,l,c,v,Kv),t[ie]=n.current,Fh(t),new ud(n)},ll.hydrateRoot=function(t,n,a){if(!u(t))throw Error(s(299));var r=!1,l="",c=Gg,v=Vg,E=Xg,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=Hv(t,1,!0,n,a??null,r,l,z,c,v,E,Kv),n.context=Gv(null),a=n.current,r=si(),r=ot(r),l=Ga(r),l.callback=null,Va(a,l,r),a=r,n.current.lanes=a,_r(n,a),Zi(n),t[ie]=n.current,Fh(t),new Zu(n)},ll.version="19.3.1",ll}var l_;function FM(){if(l_)return hd.exports;l_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),hd.exports=IM(),hd.exports}var HM=FM();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bp="174",GM=0,u_=1,VM=2,dx=1,XM=2,Sa=3,mr=0,Jn=1,ya=2,ba=0,eo=1,_l=2,c_=3,f_=4,kM=5,jr=100,YM=101,qM=102,WM=103,jM=104,ZM=200,QM=201,KM=202,JM=203,qd=204,Wd=205,$M=206,tE=207,eE=208,nE=209,iE=210,aE=211,rE=212,sE=213,oE=214,jd=0,Zd=1,Qd=2,ao=3,Kd=4,Jd=5,$d=6,tp=7,px=0,lE=1,uE=2,pr=0,cE=1,fE=2,hE=3,mx=4,dE=5,pE=6,mE=7,gx=300,ro=301,so=302,ep=303,np=304,Pc=306,ip=1e3,Ma=1001,ap=1002,Pi=1003,gE=1004,Ku=1005,Ni=1006,gd=1007,dr=1008,wa=1009,vx=1010,_x=1011,xl=1012,Ip=1013,Qr=1014,Ea=1015,Aa=1016,Fp=1017,Hp=1018,oo=1020,xx=35902,Sx=1021,yx=1022,Li=1023,Mx=1024,Ex=1025,no=1026,lo=1027,Tx=1028,Gp=1029,bx=1030,Vp=1031,Xp=1033,Tc=33776,bc=33777,Ac=33778,Rc=33779,rp=35840,sp=35841,op=35842,lp=35843,up=36196,cp=37492,fp=37496,hp=37808,dp=37809,pp=37810,mp=37811,gp=37812,vp=37813,_p=37814,xp=37815,Sp=37816,yp=37817,Mp=37818,Ep=37819,Tp=37820,bp=37821,Cc=36492,Ap=36494,Rp=36495,Ax=36283,Cp=36284,wp=36285,Dp=36286,vE=3200,_E=3201,xE=0,SE=1,hr="",ci="srgb",uo="srgb-linear",Uc="linear",Ge="srgb",Bs=7680,h_=519,yE=512,ME=513,EE=514,Rx=515,TE=516,bE=517,AE=518,RE=519,d_=35044,p_="300 es",Ta=2e3,Nc=2001;class ho{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const u=s[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let m_=1234567;const gl=Math.PI/180,Sl=180/Math.PI;function po(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(zn[o&255]+zn[o>>8&255]+zn[o>>16&255]+zn[o>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[i&63|128]+zn[i>>8&255]+"-"+zn[i>>16&255]+zn[i>>24&255]+zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]).toLowerCase()}function be(o,e,i){return Math.max(e,Math.min(i,o))}function kp(o,e){return(o%e+e)%e}function CE(o,e,i,s,u){return s+(o-e)*(u-s)/(i-e)}function wE(o,e,i){return o!==e?(i-o)/(e-o):0}function vl(o,e,i){return(1-i)*o+i*e}function DE(o,e,i,s){return vl(o,e,1-Math.exp(-i*s))}function UE(o,e=1){return e-Math.abs(kp(o,e*2)-e)}function NE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function LE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function OE(o,e){return o+Math.floor(Math.random()*(e-o+1))}function PE(o,e){return o+Math.random()*(e-o)}function zE(o){return o*(.5-Math.random())}function BE(o){o!==void 0&&(m_=o);let e=m_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function IE(o){return o*gl}function FE(o){return o*Sl}function HE(o){return(o&o-1)===0&&o!==0}function GE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function VE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function XE(o,e,i,s,u){const f=Math.cos,h=Math.sin,d=f(i/2),p=h(i/2),g=f((e+s)/2),_=h((e+s)/2),m=f((e-s)/2),x=h((e-s)/2),M=f((s-e)/2),b=h((s-e)/2);switch(u){case"XYX":o.set(d*_,p*m,p*x,d*g);break;case"YZY":o.set(p*x,d*_,p*m,d*g);break;case"ZXZ":o.set(p*m,p*x,d*_,d*g);break;case"XZX":o.set(d*_,p*b,p*M,d*g);break;case"YXY":o.set(p*M,d*_,p*b,d*g);break;case"ZYZ":o.set(p*b,p*M,d*_,d*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function Js(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Xn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const ze={DEG2RAD:gl,RAD2DEG:Sl,generateUUID:po,clamp:be,euclideanModulo:kp,mapLinear:CE,inverseLerp:wE,lerp:vl,damp:DE,pingpong:UE,smoothstep:NE,smootherstep:LE,randInt:OE,randFloat:PE,randFloatSpread:zE,seededRandom:BE,degToRad:IE,radToDeg:FE,isPowerOfTwo:HE,ceilPowerOfTwo:GE,floorPowerOfTwo:VE,setQuaternionFromProperEuler:XE,normalize:Xn,denormalize:Js};class _e{constructor(e=0,i=0){_e.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6],this.y=u[1]*i+u[4]*s+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=be(this.x,e.x,i.x),this.y=be(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=be(this.x,e,i),this.y=be(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(be(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*u+e.x,this.y=f*u+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(e,i,s,u,f,h,d,p,g){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,h,d,p,g)}set(e,i,s,u,f,h,d,p,g){const _=this.elements;return _[0]=e,_[1]=u,_[2]=d,_[3]=i,_[4]=f,_[5]=p,_[6]=s,_[7]=h,_[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],g=s[1],_=s[4],m=s[7],x=s[2],M=s[5],b=s[8],w=u[0],y=u[3],S=u[6],O=u[1],L=u[4],U=u[7],X=u[2],G=u[5],P=u[8];return f[0]=h*w+d*O+p*X,f[3]=h*y+d*L+p*G,f[6]=h*S+d*U+p*P,f[1]=g*w+_*O+m*X,f[4]=g*y+_*L+m*G,f[7]=g*S+_*U+m*P,f[2]=x*w+M*O+b*X,f[5]=x*y+M*L+b*G,f[8]=x*S+M*U+b*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],_=e[8];return i*h*_-i*d*g-s*f*_+s*d*p+u*f*g-u*h*p}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],_=e[8],m=_*h-d*g,x=d*p-_*f,M=g*f-h*p,b=i*m+s*x+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=m*w,e[1]=(u*g-_*s)*w,e[2]=(d*s-u*h)*w,e[3]=x*w,e[4]=(_*i-u*p)*w,e[5]=(u*f-d*i)*w,e[6]=M*w,e[7]=(s*p-g*i)*w,e[8]=(h*i-s*f)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,u,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(s*p,s*g,-s*(p*h+g*d)+h+e,-u*g,u*p,-u*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(vd.makeScale(e,i)),this}rotate(e){return this.premultiply(vd.makeRotation(-e)),this}translate(e,i){return this.premultiply(vd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<9;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vd=new me;function Cx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Lc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function kE(){const o=Lc("canvas");return o.style.display="block",o}const g_={};function Yr(o){o in g_||(g_[o]=!0,console.warn(o))}function YE(o,e,i){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function qE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function WE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const v_=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),__=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jE(){const o={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ge&&(u.r=Ra(u.r),u.g=Ra(u.g),u.b=Ra(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ge&&(u.r=io(u.r),u.g=io(u.g),u.b=io(u.b))),u},fromWorkingColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},toWorkingColorSpace:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===hr?Uc:this.spaces[u].transfer},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[uo]:{primaries:e,whitePoint:s,transfer:Uc,toXYZ:v_,fromXYZ:__,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:e,whitePoint:s,transfer:Ge,toXYZ:v_,fromXYZ:__,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),o}const Le=jE();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function io(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Is;class ZE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=Lc("canvas")),Is.width=e.width,Is.height=e.height;const s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Lc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const u=s.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ra(f[h]/255)*255;return s.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ra(i[s]/255)*255):i[s]=Ra(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let QE=0;class Yp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=po(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(_d(u[h].image)):f.push(_d(u[h]))}else f=_d(u);s.url=f}return i||(e.images[this.uuid]=s),s}}function _d(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ZE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let KE=0;class qn extends ho{constructor(e=qn.DEFAULT_IMAGE,i=qn.DEFAULT_MAPPING,s=Ma,u=Ma,f=Ni,h=dr,d=Li,p=wa,g=qn.DEFAULT_ANISOTROPY,_=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=po(),this.name="",this.source=new Yp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ip:e.x=e.x-Math.floor(e.x);break;case Ma:e.x=e.x<0?0:1;break;case ap:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ip:e.y=e.y-Math.floor(e.y);break;case Ma:e.y=e.y<0?0:1;break;case ap:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=gx;qn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,s=0,u=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,u){return this.x=e,this.y=i,this.z=s,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,u,f;const p=e.elements,g=p[0],_=p[4],m=p[8],x=p[1],M=p[5],b=p[9],w=p[2],y=p[6],S=p[10];if(Math.abs(_-x)<.01&&Math.abs(m-w)<.01&&Math.abs(b-y)<.01){if(Math.abs(_+x)<.1&&Math.abs(m+w)<.1&&Math.abs(b+y)<.1&&Math.abs(g+M+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(g+1)/2,U=(M+1)/2,X=(S+1)/2,G=(_+x)/4,P=(m+w)/4,H=(b+y)/4;return L>U&&L>X?L<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(L),u=G/s,f=P/s):U>X?U<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(U),s=G/u,f=H/u):X<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(X),s=P/f,u=H/f),this.set(s,u,f,i),this}let O=Math.sqrt((y-b)*(y-b)+(m-w)*(m-w)+(x-_)*(x-_));return Math.abs(O)<.001&&(O=1),this.x=(y-b)/O,this.y=(m-w)/O,this.z=(x-_)/O,this.w=Math.acos((g+M+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=be(this.x,e.x,i.x),this.y=be(this.y,e.y,i.y),this.z=be(this.z,e.z,i.z),this.w=be(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=be(this.x,e,i),this.y=be(this.y,e,i),this.z=be(this.z,e,i),this.w=be(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class JE extends ho{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const u={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new qn(u,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new Yp(u)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends JE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class wx extends qn{constructor(e=null,i=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Ma,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $E extends qn{constructor(e=null,i=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Ma,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yl{constructor(e=0,i=0,s=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=u}static slerpFlat(e,i,s,u,f,h,d){let p=s[u+0],g=s[u+1],_=s[u+2],m=s[u+3];const x=f[h+0],M=f[h+1],b=f[h+2],w=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=_,e[i+3]=m;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=b,e[i+3]=w;return}if(m!==w||p!==x||g!==M||_!==b){let y=1-d;const S=p*x+g*M+_*b+m*w,O=S>=0?1:-1,L=1-S*S;if(L>Number.EPSILON){const X=Math.sqrt(L),G=Math.atan2(X,S*O);y=Math.sin(y*G)/X,d=Math.sin(d*G)/X}const U=d*O;if(p=p*y+x*U,g=g*y+M*U,_=_*y+b*U,m=m*y+w*U,y===1-d){const X=1/Math.sqrt(p*p+g*g+_*_+m*m);p*=X,g*=X,_*=X,m*=X}}e[i]=p,e[i+1]=g,e[i+2]=_,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,u,f,h){const d=s[u],p=s[u+1],g=s[u+2],_=s[u+3],m=f[h],x=f[h+1],M=f[h+2],b=f[h+3];return e[i]=d*b+_*m+p*M-g*x,e[i+1]=p*b+_*x+g*m-d*M,e[i+2]=g*b+_*M+d*x-p*m,e[i+3]=_*b-d*m-p*x-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,u){return this._x=e,this._y=i,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(s/2),_=d(u/2),m=d(f/2),x=p(s/2),M=p(u/2),b=p(f/2);switch(h){case"XYZ":this._x=x*_*m+g*M*b,this._y=g*M*m-x*_*b,this._z=g*_*b+x*M*m,this._w=g*_*m-x*M*b;break;case"YXZ":this._x=x*_*m+g*M*b,this._y=g*M*m-x*_*b,this._z=g*_*b-x*M*m,this._w=g*_*m+x*M*b;break;case"ZXY":this._x=x*_*m-g*M*b,this._y=g*M*m+x*_*b,this._z=g*_*b+x*M*m,this._w=g*_*m-x*M*b;break;case"ZYX":this._x=x*_*m-g*M*b,this._y=g*M*m+x*_*b,this._z=g*_*b-x*M*m,this._w=g*_*m+x*M*b;break;case"YZX":this._x=x*_*m+g*M*b,this._y=g*M*m+x*_*b,this._z=g*_*b-x*M*m,this._w=g*_*m-x*M*b;break;case"XZY":this._x=x*_*m-g*M*b,this._y=g*M*m-x*_*b,this._z=g*_*b+x*M*m,this._w=g*_*m+x*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,u=Math.sin(s);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],u=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],_=i[6],m=i[10],x=s+d+m;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(_-p)*M,this._y=(f-g)*M,this._z=(h-u)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(_-p)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+g)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-g)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(p+_)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-u)/M,this._x=(f+g)/M,this._y=(p+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(be(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const u=Math.min(1,i/s);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,u=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,_=i._w;return this._x=s*_+h*d+u*g-f*p,this._y=u*_+h*p+f*d-s*g,this._z=f*_+h*g+s*p-u*d,this._w=h*_-s*d-u*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+u*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*u+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),_=Math.atan2(g,d),m=Math.sin((1-i)*_)/g,x=Math.sin(i*_)/g;return this._w=h*m+this._w*x,this._x=s*m+this._x*x,this._y=u*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(e=0,i=0,s=0){lt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(x_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(x_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*u,this.y=f[1]*i+f[4]*s+f[7]*u,this.z=f[2]*i+f[5]*s+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,u=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*u-d*s),_=2*(d*i-f*u),m=2*(f*s-h*i);return this.x=i+p*g+h*m-d*_,this.y=s+p*_+d*g-f*m,this.z=u+p*m+f*_-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*u,this.y=f[1]*i+f[5]*s+f[9]*u,this.z=f[2]*i+f[6]*s+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=be(this.x,e.x,i.x),this.y=be(this.y,e.y,i.y),this.z=be(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=be(this.x,e,i),this.y=be(this.y,e,i),this.z=be(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,u=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=u*p-f*d,this.y=f*h-s*p,this.z=s*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return xd.copy(this).projectOnVector(e),this.sub(xd)}reflect(e){return this.sub(xd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(be(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,u=this.z-e.z;return i*i+s*s+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const u=Math.sin(i)*e;return this.x=u*Math.sin(s),this.y=Math.cos(i)*e,this.z=u*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xd=new lt,x_=new yl;class Ml{constructor(e=new lt(1/0,1/0,1/0),i=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ci.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ci.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ci.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ci):Ci.fromBufferAttribute(f,h),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ju.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ju.copy(s.boundingBox)),Ju.applyMatrix4(e.matrixWorld),this.union(Ju)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ul),$u.subVectors(this.max,ul),Fs.subVectors(e.a,ul),Hs.subVectors(e.b,ul),Gs.subVectors(e.c,ul),rr.subVectors(Hs,Fs),sr.subVectors(Gs,Hs),Fr.subVectors(Fs,Gs);let i=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Fr.z,Fr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Fr.z,0,-Fr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Fr.y,Fr.x,0];return!Sd(i,Fs,Hs,Gs,$u)||(i=[1,0,0,0,1,0,0,0,1],!Sd(i,Fs,Hs,Gs,$u))?!1:(tc.crossVectors(rr,sr),i=[tc.x,tc.y,tc.z],Sd(i,Fs,Hs,Gs,$u))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ma=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Ci=new lt,Ju=new Ml,Fs=new lt,Hs=new lt,Gs=new lt,rr=new lt,sr=new lt,Fr=new lt,ul=new lt,$u=new lt,tc=new lt,Hr=new lt;function Sd(o,e,i,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Hr.fromArray(o,f);const d=u.x*Math.abs(Hr.x)+u.y*Math.abs(Hr.y)+u.z*Math.abs(Hr.z),p=e.dot(Hr),g=i.dot(Hr),_=s.dot(Hr);if(Math.max(-Math.max(p,g,_),Math.min(p,g,_))>d)return!1}return!0}const tT=new Ml,cl=new lt,yd=new lt;class El{constructor(e=new lt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):tT.setFromPoints(e).getCenter(s);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cl.subVectors(e,this.center);const i=cl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),u=(s-this.radius)*.5;this.center.addScaledVector(cl,u/s),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cl.copy(e.center).add(yd)),this.expandByPoint(cl.copy(e.center).sub(yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ga=new lt,Md=new lt,ec=new lt,or=new lt,Ed=new lt,nc=new lt,Td=new lt;class Dx{constructor(e=new lt,i=new lt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ga.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,i),ga.distanceToSquared(e))}distanceSqToSegment(e,i,s,u){Md.copy(e).add(i).multiplyScalar(.5),ec.copy(i).sub(e).normalize(),or.copy(this.origin).sub(Md);const f=e.distanceTo(i)*.5,h=-this.direction.dot(ec),d=or.dot(this.direction),p=-or.dot(ec),g=or.lengthSq(),_=Math.abs(1-h*h);let m,x,M,b;if(_>0)if(m=h*p-d,x=h*d-p,b=f*_,m>=0)if(x>=-b)if(x<=b){const w=1/_;m*=w,x*=w,M=m*(m+h*x+2*d)+x*(h*m+x+2*p)+g}else x=f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+g;else x=-f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+g;else x<=-b?(m=Math.max(0,-(-h*f+d)),x=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+g):x<=b?(m=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+g):(m=Math.max(0,-(h*f+d)),x=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+g);else x=h>0?-f:f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),u&&u.copy(Md).addScaledVector(ec,x),M}intersectSphere(e,i){ga.subVectors(e.center,this.origin);const s=ga.dot(this.direction),u=ga.dot(ga)-s*s,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,u,f,h,d,p;const g=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,x=this.origin;return g>=0?(s=(e.min.x-x.x)*g,u=(e.max.x-x.x)*g):(s=(e.max.x-x.x)*g,u=(e.min.x-x.x)*g),_>=0?(f=(e.min.y-x.y)*_,h=(e.max.y-x.y)*_):(f=(e.max.y-x.y)*_,h=(e.min.y-x.y)*_),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),m>=0?(d=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(d=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),s>p||d>u)||((d>s||s!==s)&&(s=d),(p<u||u!==u)&&(u=p),u<0)?null:this.at(s>=0?s:u,i)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,i,s,u,f){Ed.subVectors(i,e),nc.subVectors(s,e),Td.crossVectors(Ed,nc);let h=this.direction.dot(Td),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;or.subVectors(this.origin,e);const p=d*this.direction.dot(nc.crossVectors(or,nc));if(p<0)return null;const g=d*this.direction.dot(Ed.cross(or));if(g<0||p+g>h)return null;const _=-d*or.dot(Td);return _<0?null:this.at(_/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(e,i,s,u,f,h,d,p,g,_,m,x,M,b,w,y){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,h,d,p,g,_,m,x,M,b,w,y)}set(e,i,s,u,f,h,d,p,g,_,m,x,M,b,w,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=u,S[1]=f,S[5]=h,S[9]=d,S[13]=p,S[2]=g,S[6]=_,S[10]=m,S[14]=x,S[3]=M,S[7]=b,S[11]=w,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,u=1/Vs.setFromMatrixColumn(e,0).length(),f=1/Vs.setFromMatrixColumn(e,1).length(),h=1/Vs.setFromMatrixColumn(e,2).length();return i[0]=s[0]*u,i[1]=s[1]*u,i[2]=s[2]*u,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,u=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(u),g=Math.sin(u),_=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const x=h*_,M=h*m,b=d*_,w=d*m;i[0]=p*_,i[4]=-p*m,i[8]=g,i[1]=M+b*g,i[5]=x-w*g,i[9]=-d*p,i[2]=w-x*g,i[6]=b+M*g,i[10]=h*p}else if(e.order==="YXZ"){const x=p*_,M=p*m,b=g*_,w=g*m;i[0]=x+w*d,i[4]=b*d-M,i[8]=h*g,i[1]=h*m,i[5]=h*_,i[9]=-d,i[2]=M*d-b,i[6]=w+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*_,M=p*m,b=g*_,w=g*m;i[0]=x-w*d,i[4]=-h*m,i[8]=b+M*d,i[1]=M+b*d,i[5]=h*_,i[9]=w-x*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*_,M=h*m,b=d*_,w=d*m;i[0]=p*_,i[4]=b*g-M,i[8]=x*g+w,i[1]=p*m,i[5]=w*g+x,i[9]=M*g-b,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,M=h*g,b=d*p,w=d*g;i[0]=p*_,i[4]=w-x*m,i[8]=b*m+M,i[1]=m,i[5]=h*_,i[9]=-d*_,i[2]=-g*_,i[6]=M*m+b,i[10]=x-w*m}else if(e.order==="XZY"){const x=h*p,M=h*g,b=d*p,w=d*g;i[0]=p*_,i[4]=-m,i[8]=g*_,i[1]=x*m+w,i[5]=h*_,i[9]=M*m-b,i[2]=b*m-M,i[6]=d*_,i[10]=w*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eT,e,nT)}lookAt(e,i,s){const u=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),lr.crossVectors(s,li),lr.lengthSq()===0&&(Math.abs(s.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),lr.crossVectors(s,li)),lr.normalize(),ic.crossVectors(li,lr),u[0]=lr.x,u[4]=ic.x,u[8]=li.x,u[1]=lr.y,u[5]=ic.y,u[9]=li.y,u[2]=lr.z,u[6]=ic.z,u[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],g=s[12],_=s[1],m=s[5],x=s[9],M=s[13],b=s[2],w=s[6],y=s[10],S=s[14],O=s[3],L=s[7],U=s[11],X=s[15],G=u[0],P=u[4],H=u[8],D=u[12],R=u[1],B=u[5],ft=u[9],nt=u[13],J=u[2],pt=u[6],Y=u[10],rt=u[14],j=u[3],xt=u[7],Et=u[11],Tt=u[15];return f[0]=h*G+d*R+p*J+g*j,f[4]=h*P+d*B+p*pt+g*xt,f[8]=h*H+d*ft+p*Y+g*Et,f[12]=h*D+d*nt+p*rt+g*Tt,f[1]=_*G+m*R+x*J+M*j,f[5]=_*P+m*B+x*pt+M*xt,f[9]=_*H+m*ft+x*Y+M*Et,f[13]=_*D+m*nt+x*rt+M*Tt,f[2]=b*G+w*R+y*J+S*j,f[6]=b*P+w*B+y*pt+S*xt,f[10]=b*H+w*ft+y*Y+S*Et,f[14]=b*D+w*nt+y*rt+S*Tt,f[3]=O*G+L*R+U*J+X*j,f[7]=O*P+L*B+U*pt+X*xt,f[11]=O*H+L*ft+U*Y+X*Et,f[15]=O*D+L*nt+U*rt+X*Tt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],_=e[2],m=e[6],x=e[10],M=e[14],b=e[3],w=e[7],y=e[11],S=e[15];return b*(+f*p*m-u*g*m-f*d*x+s*g*x+u*d*M-s*p*M)+w*(+i*p*M-i*g*x+f*h*x-u*h*M+u*g*_-f*p*_)+y*(+i*g*m-i*d*M-f*h*m+s*h*M+f*d*_-s*g*_)+S*(-u*d*_-i*p*m+i*d*x+u*h*m-s*h*x+s*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],_=e[8],m=e[9],x=e[10],M=e[11],b=e[12],w=e[13],y=e[14],S=e[15],O=m*y*g-w*x*g+w*p*M-d*y*M-m*p*S+d*x*S,L=b*x*g-_*y*g-b*p*M+h*y*M+_*p*S-h*x*S,U=_*w*g-b*m*g+b*d*M-h*w*M-_*d*S+h*m*S,X=b*m*p-_*w*p-b*d*x+h*w*x+_*d*y-h*m*y,G=i*O+s*L+u*U+f*X;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/G;return e[0]=O*P,e[1]=(w*x*f-m*y*f-w*u*M+s*y*M+m*u*S-s*x*S)*P,e[2]=(d*y*f-w*p*f+w*u*g-s*y*g-d*u*S+s*p*S)*P,e[3]=(m*p*f-d*x*f-m*u*g+s*x*g+d*u*M-s*p*M)*P,e[4]=L*P,e[5]=(_*y*f-b*x*f+b*u*M-i*y*M-_*u*S+i*x*S)*P,e[6]=(b*p*f-h*y*f-b*u*g+i*y*g+h*u*S-i*p*S)*P,e[7]=(h*x*f-_*p*f+_*u*g-i*x*g-h*u*M+i*p*M)*P,e[8]=U*P,e[9]=(b*m*f-_*w*f-b*s*M+i*w*M+_*s*S-i*m*S)*P,e[10]=(h*w*f-b*d*f+b*s*g-i*w*g-h*s*S+i*d*S)*P,e[11]=(_*d*f-h*m*f-_*s*g+i*m*g+h*s*M-i*d*M)*P,e[12]=X*P,e[13]=(_*w*u-b*m*u+b*s*x-i*w*x-_*s*y+i*m*y)*P,e[14]=(b*d*u-h*w*u-b*s*p+i*w*p+h*s*y-i*d*y)*P,e[15]=(h*m*u-_*d*u+_*s*p-i*m*p-h*s*x+i*d*x)*P,this}scale(e){const i=this.elements,s=e.x,u=e.y,f=e.z;return i[0]*=s,i[4]*=u,i[8]*=f,i[1]*=s,i[5]*=u,i[9]*=f,i[2]*=s,i[6]*=u,i[10]*=f,i[3]*=s,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,u))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),u=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,g=f*h,_=f*d;return this.set(g*h+s,g*d-u*p,g*p+u*d,0,g*d+u*p,_*d+s,_*p-u*h,0,g*p-u*d,_*p+u*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,u,f,h){return this.set(1,s,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,s){const u=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,_=h+h,m=d+d,x=f*g,M=f*_,b=f*m,w=h*_,y=h*m,S=d*m,O=p*g,L=p*_,U=p*m,X=s.x,G=s.y,P=s.z;return u[0]=(1-(w+S))*X,u[1]=(M+U)*X,u[2]=(b-L)*X,u[3]=0,u[4]=(M-U)*G,u[5]=(1-(x+S))*G,u[6]=(y+O)*G,u[7]=0,u[8]=(b+L)*P,u[9]=(y-O)*P,u[10]=(1-(x+w))*P,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,s){const u=this.elements;let f=Vs.set(u[0],u[1],u[2]).length();const h=Vs.set(u[4],u[5],u[6]).length(),d=Vs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],wi.copy(this);const g=1/f,_=1/h,m=1/d;return wi.elements[0]*=g,wi.elements[1]*=g,wi.elements[2]*=g,wi.elements[4]*=_,wi.elements[5]*=_,wi.elements[6]*=_,wi.elements[8]*=m,wi.elements[9]*=m,wi.elements[10]*=m,i.setFromRotationMatrix(wi),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,u,f,h,d=Ta){const p=this.elements,g=2*f/(i-e),_=2*f/(s-u),m=(i+e)/(i-e),x=(s+u)/(s-u);let M,b;if(d===Ta)M=-(h+f)/(h-f),b=-2*h*f/(h-f);else if(d===Nc)M=-h/(h-f),b=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=_,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,u,f,h,d=Ta){const p=this.elements,g=1/(i-e),_=1/(s-u),m=1/(h-f),x=(i+e)*g,M=(s+u)*_;let b,w;if(d===Ta)b=(h+f)*m,w=-2*m;else if(d===Nc)b=f*m,w=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=w,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<16;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Vs=new lt,wi=new on,eT=new lt(0,0,0),nT=new lt(1,1,1),lr=new lt,ic=new lt,li=new lt,S_=new on,y_=new yl;class Da{constructor(e=0,i=0,s=0,u=Da.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,u=this._order){return this._x=e,this._y=i,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],p=u[1],g=u[5],_=u[9],m=u[2],x=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-be(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(be(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-be(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return S_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return y_.setFromEuler(this),this.setFromQuaternion(y_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Da.DEFAULT_ORDER="XYZ";class Ux{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let iT=0;const M_=new lt,Xs=new yl,va=new on,ac=new lt,fl=new lt,aT=new lt,rT=new yl,E_=new lt(1,0,0),T_=new lt(0,1,0),b_=new lt(0,0,1),A_={type:"added"},sT={type:"removed"},ks={type:"childadded",child:null},bd={type:"childremoved",child:null};class $n extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$n.DEFAULT_UP.clone();const e=new lt,i=new Da,s=new yl,u=new lt(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new on},normalMatrix:{value:new me}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=$n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ux,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Xs.setFromAxisAngle(e,i),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,i){return Xs.setFromAxisAngle(e,i),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(E_,e)}rotateY(e){return this.rotateOnAxis(T_,e)}rotateZ(e){return this.rotateOnAxis(b_,e)}translateOnAxis(e,i){return M_.copy(e).applyQuaternion(this.quaternion),this.position.add(M_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(E_,e)}translateY(e){return this.translateOnAxis(T_,e)}translateZ(e){return this.translateOnAxis(b_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?ac.copy(e):ac.set(e,i,s);const u=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(fl,ac,this.up):va.lookAt(ac,fl,this.up),this.quaternion.setFromRotationMatrix(va),u&&(va.extractRotation(u.matrixWorld),Xs.setFromRotationMatrix(va),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(A_),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(sT),bd.child=e,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),va.multiply(e.parent.matrixWorld)),e.applyMatrix4(va),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(A_),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,e,aT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,rT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,_=p.length;g<_;g++){const m=p[g];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];u.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),_=h(e.images),m=h(e.shapes),x=h(e.skeletons),M=h(e.animations),b=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),_.length>0&&(s.images=_),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=u,s;function h(d){const p=[];for(const g in d){const _=d[g];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const u=e.children[s];this.add(u.clone())}return this}}$n.DEFAULT_UP=new lt(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Di=new lt,_a=new lt,Ad=new lt,xa=new lt,Ys=new lt,qs=new lt,R_=new lt,Rd=new lt,Cd=new lt,wd=new lt,Dd=new sn,Ud=new sn,Nd=new sn;class Ui{constructor(e=new lt,i=new lt,s=new lt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,u){u.subVectors(s,i),Di.subVectors(e,i),u.cross(Di);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,s,u,f){Di.subVectors(u,i),_a.subVectors(s,i),Ad.subVectors(e,i);const h=Di.dot(Di),d=Di.dot(_a),p=Di.dot(Ad),g=_a.dot(_a),_=_a.dot(Ad),m=h*g-d*d;if(m===0)return f.set(0,0,0),null;const x=1/m,M=(g*p-d*_)*x,b=(h*_-d*p)*x;return f.set(1-M-b,b,M)}static containsPoint(e,i,s,u){return this.getBarycoord(e,i,s,u,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(e,i,s,u,f,h,d,p){return this.getBarycoord(e,i,s,u,xa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,xa.x),p.addScaledVector(h,xa.y),p.addScaledVector(d,xa.z),p)}static getInterpolatedAttribute(e,i,s,u,f,h){return Dd.setScalar(0),Ud.setScalar(0),Nd.setScalar(0),Dd.fromBufferAttribute(e,i),Ud.fromBufferAttribute(e,s),Nd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(Dd,f.x),h.addScaledVector(Ud,f.y),h.addScaledVector(Nd,f.z),h}static isFrontFacing(e,i,s,u){return Di.subVectors(s,i),_a.subVectors(e,i),Di.cross(_a).dot(u)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,u){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,s,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),_a.subVectors(this.a,this.b),Di.cross(_a).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ui.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,u,f){return Ui.getInterpolation(e,this.a,this.b,this.c,i,s,u,f)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,u=this.b,f=this.c;let h,d;Ys.subVectors(u,s),qs.subVectors(f,s),Rd.subVectors(e,s);const p=Ys.dot(Rd),g=qs.dot(Rd);if(p<=0&&g<=0)return i.copy(s);Cd.subVectors(e,u);const _=Ys.dot(Cd),m=qs.dot(Cd);if(_>=0&&m<=_)return i.copy(u);const x=p*m-_*g;if(x<=0&&p>=0&&_<=0)return h=p/(p-_),i.copy(s).addScaledVector(Ys,h);wd.subVectors(e,f);const M=Ys.dot(wd),b=qs.dot(wd);if(b>=0&&M<=b)return i.copy(f);const w=M*g-p*b;if(w<=0&&g>=0&&b<=0)return d=g/(g-b),i.copy(s).addScaledVector(qs,d);const y=_*b-M*m;if(y<=0&&m-_>=0&&M-b>=0)return R_.subVectors(f,u),d=(m-_)/(m-_+(M-b)),i.copy(u).addScaledVector(R_,d);const S=1/(y+w+x);return h=w*S,d=x*S,i.copy(s).addScaledVector(Ys,h).addScaledVector(qs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},rc={h:0,s:0,l:0};function Ld(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ae{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.toWorkingColorSpace(this,i),this}setRGB(e,i,s,u=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.toWorkingColorSpace(this,u),this}setHSL(e,i,s,u=Le.workingColorSpace){if(e=kp(e,1),i=be(i,0,1),s=be(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=Ld(h,f,e+1/3),this.g=Ld(h,f,e),this.b=Ld(h,f,e-1/3)}return Le.toWorkingColorSpace(this,u),this}setStyle(e,i=ci){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ci){const s=Nx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Le.fromWorkingColorSpace(Bn.copy(this),e),Math.round(be(Bn.r*255,0,255))*65536+Math.round(be(Bn.g*255,0,255))*256+Math.round(be(Bn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.fromWorkingColorSpace(Bn.copy(this),i);const s=Bn.r,u=Bn.g,f=Bn.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let p,g;const _=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=_<=.5?m/(h+d):m/(2-h-d),h){case s:p=(u-f)/m+(u<f?6:0);break;case u:p=(f-s)/m+2;break;case f:p=(s-u)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=_,e}getRGB(e,i=Le.workingColorSpace){return Le.fromWorkingColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=ci){Le.fromWorkingColorSpace(Bn.copy(this),e);const i=Bn.r,s=Bn.g,u=Bn.b;return e!==ci?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(e,i,s){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+i,ur.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ur),e.getHSL(rc);const s=vl(ur.h,rc.h,i),u=vl(ur.s,rc.s,i),f=vl(ur.l,rc.l,i);return this.setHSL(s,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*u,this.g=f[1]*i+f[4]*s+f[7]*u,this.b=f[2]*i+f[5]*s+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new ae;ae.NAMES=Nx;let oT=0;class Tl extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=po(),this.name="",this.type="Material",this.blending=eo,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qd,this.blendDst=Wd,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(s.blending=this.blending),this.side!==mr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==qd&&(s.blendSrc=this.blendSrc),this.blendDst!==Wd&&(s.blendDst=this.blendDst),this.blendEquation!==jr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==h_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const u=i.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qp extends Tl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Da,this.combine=px,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new lt,sc=new _e;let lT=0;class Yn{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=d_,this.updateRanges=[],this.gpuType=Ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[s+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)sc.fromBufferAttribute(this,i),sc.applyMatrix3(e),this.setXY(i,sc.x,sc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Js(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Xn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Js(i,this.array)),i}setX(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Js(i,this.array)),i}setY(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Js(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Js(i,this.array)),i}setW(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,u){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),u=Xn(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this}setXYZW(e,i,s,u,f){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),u=Xn(u,this.array),f=Xn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==d_&&(e.usage=this.usage),e}}class Lx extends Yn{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Ox extends Yn{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Ca extends Yn{constructor(e,i,s){super(new Float32Array(e),i,s)}}let uT=0;const Si=new on,Od=new $n,Ws=new lt,ui=new Ml,hl=new Ml,Tn=new lt;class Bi extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uT++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?Ox:Lx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new me().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,i,s){return Si.makeTranslation(e,i,s),this.applyMatrix4(Si),this}scale(e,i,s){return Si.makeScale(e,i,s),this.applyMatrix4(Si),this}lookAt(e){return Od.lookAt(e),Od.updateMatrix(),this.applyMatrix4(Od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ca(s,3))}else{const s=Math.min(e.length,i.count);for(let u=0;u<s;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ml);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,u=i.length;s<u;s++){const f=i[s];ui.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new El);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(e){const s=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];hl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(ui.min,hl.min),ui.expandByPoint(Tn),Tn.addVectors(ui.max,hl.max),ui.expandByPoint(Tn)):(ui.expandByPoint(hl.min),ui.expandByPoint(hl.max))}ui.getCenter(s);let u=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),u=Math.max(u,s.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,_=d.count;g<_;g++)Tn.fromBufferAttribute(d,g),p&&(Ws.fromBufferAttribute(e,g),Tn.add(Ws)),u=Math.max(u,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let H=0;H<s.count;H++)d[H]=new lt,p[H]=new lt;const g=new lt,_=new lt,m=new lt,x=new _e,M=new _e,b=new _e,w=new lt,y=new lt;function S(H,D,R){g.fromBufferAttribute(s,H),_.fromBufferAttribute(s,D),m.fromBufferAttribute(s,R),x.fromBufferAttribute(f,H),M.fromBufferAttribute(f,D),b.fromBufferAttribute(f,R),_.sub(g),m.sub(g),M.sub(x),b.sub(x);const B=1/(M.x*b.y-b.x*M.y);isFinite(B)&&(w.copy(_).multiplyScalar(b.y).addScaledVector(m,-M.y).multiplyScalar(B),y.copy(m).multiplyScalar(M.x).addScaledVector(_,-b.x).multiplyScalar(B),d[H].add(w),d[D].add(w),d[R].add(w),p[H].add(y),p[D].add(y),p[R].add(y))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let H=0,D=O.length;H<D;++H){const R=O[H],B=R.start,ft=R.count;for(let nt=B,J=B+ft;nt<J;nt+=3)S(e.getX(nt+0),e.getX(nt+1),e.getX(nt+2))}const L=new lt,U=new lt,X=new lt,G=new lt;function P(H){X.fromBufferAttribute(u,H),G.copy(X);const D=d[H];L.copy(D),L.sub(X.multiplyScalar(X.dot(D))).normalize(),U.crossVectors(G,D);const B=U.dot(p[H])<0?-1:1;h.setXYZW(H,L.x,L.y,L.z,B)}for(let H=0,D=O.length;H<D;++H){const R=O[H],B=R.start,ft=R.count;for(let nt=B,J=B+ft;nt<J;nt+=3)P(e.getX(nt+0)),P(e.getX(nt+1)),P(e.getX(nt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Yn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new lt,f=new lt,h=new lt,d=new lt,p=new lt,g=new lt,_=new lt,m=new lt;if(e)for(let x=0,M=e.count;x<M;x+=3){const b=e.getX(x+0),w=e.getX(x+1),y=e.getX(x+2);u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,y),_.subVectors(h,f),m.subVectors(u,f),_.cross(m),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,y),d.add(_),p.add(_),g.add(_),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(y,g.x,g.y,g.z)}else for(let x=0,M=i.count;x<M;x+=3)u.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),_.subVectors(h,f),m.subVectors(u,f),_.cross(m),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,p){const g=d.array,_=d.itemSize,m=d.normalized,x=new g.constructor(p.length*_);let M=0,b=0;for(let w=0,y=p.length;w<y;w++){d.isInterleavedBufferAttribute?M=p[w]*d.data.stride+d.offset:M=p[w]*_;for(let S=0;S<_;S++)x[b++]=g[M++]}return new Yn(x,_,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Bi,s=this.index.array,u=this.attributes;for(const d in u){const p=u[d],g=e(p,s);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let _=0,m=g.length;_<m;_++){const x=g[_],M=e(x,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const u={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],_=[];for(let m=0,x=g.length;m<x;m++){const M=g[m];_.push(M.toJSON(e.data))}_.length>0&&(u[p]=_,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const u=e.attributes;for(const g in u){const _=u[g];this.setAttribute(g,_.clone(i))}const f=e.morphAttributes;for(const g in f){const _=[],m=f[g];for(let x=0,M=m.length;x<M;x++)_.push(m[x].clone(i));this.morphAttributes[g]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,_=h.length;g<_;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const C_=new on,Gr=new Dx,oc=new El,w_=new lt,lc=new lt,uc=new lt,cc=new lt,Pd=new lt,fc=new lt,D_=new lt,hc=new lt;class Oi extends $n{constructor(e=new Bi,i=new qp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){fc.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const _=d[p],m=f[p];_!==0&&(Pd.fromBufferAttribute(m,e),h?fc.addScaledVector(Pd,_):fc.addScaledVector(Pd.sub(i),_))}i.add(fc)}return i}raycast(e,i){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),oc.copy(s.boundingSphere),oc.applyMatrix4(f),Gr.copy(e.ray).recast(e.near),!(oc.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(oc,w_)===null||Gr.origin.distanceToSquared(w_)>(e.far-e.near)**2))&&(C_.copy(f).invert(),Gr.copy(e.ray).applyMatrix4(C_),!(s.boundingBox!==null&&Gr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Gr)))}_computeIntersections(e,i,s){let u;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,_=f.attributes.uv1,m=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,w=x.length;b<w;b++){const y=x[b],S=h[y.materialIndex],O=Math.max(y.start,M.start),L=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let U=O,X=L;U<X;U+=3){const G=d.getX(U),P=d.getX(U+1),H=d.getX(U+2);u=dc(this,S,e,s,g,_,m,G,P,H),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const b=Math.max(0,M.start),w=Math.min(d.count,M.start+M.count);for(let y=b,S=w;y<S;y+=3){const O=d.getX(y),L=d.getX(y+1),U=d.getX(y+2);u=dc(this,h,e,s,g,_,m,O,L,U),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,w=x.length;b<w;b++){const y=x[b],S=h[y.materialIndex],O=Math.max(y.start,M.start),L=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let U=O,X=L;U<X;U+=3){const G=U,P=U+1,H=U+2;u=dc(this,S,e,s,g,_,m,G,P,H),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const b=Math.max(0,M.start),w=Math.min(p.count,M.start+M.count);for(let y=b,S=w;y<S;y+=3){const O=y,L=y+1,U=y+2;u=dc(this,h,e,s,g,_,m,O,L,U),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}}}function cT(o,e,i,s,u,f,h,d){let p;if(e.side===Jn?p=s.intersectTriangle(h,f,u,!0,d):p=s.intersectTriangle(u,f,h,e.side===mr,d),p===null)return null;hc.copy(d),hc.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(hc);return g<i.near||g>i.far?null:{distance:g,point:hc.clone(),object:o}}function dc(o,e,i,s,u,f,h,d,p,g){o.getVertexPosition(d,lc),o.getVertexPosition(p,uc),o.getVertexPosition(g,cc);const _=cT(o,e,i,s,lc,uc,cc,D_);if(_){const m=new lt;Ui.getBarycoord(D_,lc,uc,cc,m),u&&(_.uv=Ui.getInterpolatedAttribute(u,d,p,g,m,new _e)),f&&(_.uv1=Ui.getInterpolatedAttribute(f,d,p,g,m,new _e)),h&&(_.normal=Ui.getInterpolatedAttribute(h,d,p,g,m,new lt),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:p,c:g,normal:new lt,materialIndex:0};Ui.getNormal(lc,uc,cc,x.normal),_.face=x,_.barycoord=m}return _}class bl extends Bi{constructor(e=1,i=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],_=[],m=[];let x=0,M=0;b("z","y","x",-1,-1,s,i,e,h,f,0),b("z","y","x",1,-1,s,i,-e,h,f,1),b("x","z","y",1,1,e,s,i,u,h,2),b("x","z","y",1,-1,e,s,-i,u,h,3),b("x","y","z",1,-1,e,i,s,u,f,4),b("x","y","z",-1,-1,e,i,-s,u,f,5),this.setIndex(p),this.setAttribute("position",new Ca(g,3)),this.setAttribute("normal",new Ca(_,3)),this.setAttribute("uv",new Ca(m,2));function b(w,y,S,O,L,U,X,G,P,H,D){const R=U/P,B=X/H,ft=U/2,nt=X/2,J=G/2,pt=P+1,Y=H+1;let rt=0,j=0;const xt=new lt;for(let Et=0;Et<Y;Et++){const Tt=Et*B-nt;for(let Kt=0;Kt<pt;Kt++){const ne=Kt*R-ft;xt[w]=ne*O,xt[y]=Tt*L,xt[S]=J,g.push(xt.x,xt.y,xt.z),xt[w]=0,xt[y]=0,xt[S]=G>0?1:-1,_.push(xt.x,xt.y,xt.z),m.push(Kt/P),m.push(1-Et/H),rt+=1}}for(let Et=0;Et<H;Et++)for(let Tt=0;Tt<P;Tt++){const Kt=x+Tt+pt*Et,ne=x+Tt+pt*(Et+1),T=x+(Tt+1)+pt*(Et+1),I=x+(Tt+1)+pt*Et;p.push(Kt,ne,I),p.push(ne,T,I),j+=6}d.addGroup(M,j,D),M+=j,x+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function co(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const u=o[i][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=u.clone():Array.isArray(u)?e[i][s]=u.slice():e[i][s]=u}}return e}function kn(o){const e={};for(let i=0;i<o.length;i++){const s=co(o[i]);for(const u in s)e[u]=s[u]}return e}function fT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Px(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const Oc={clone:co,merge:kn};var hT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends Tl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hT,this.fragmentShader=dT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=fT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class zx extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Ta}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cr=new lt,U_=new _e,N_=new _e;class yi extends zx{constructor(e=50,i=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Sl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,i){return this.getViewBounds(e,U_,N_),i.subVectors(N_,U_)}setViewOffset(e,i,s,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(gl*.5*this.fov)/this.zoom,s=2*i,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*u/p,i-=h.offsetY*s/g,u*=h.width/p,s*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const js=-90,Zs=1;class pT extends $n{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new yi(js,Zs,e,i);u.layers=this.layers,this.add(u);const f=new yi(js,Zs,e,i);f.layers=this.layers,this.add(f);const h=new yi(js,Zs,e,i);h.layers=this.layers,this.add(h);const d=new yi(js,Zs,e,i);d.layers=this.layers,this.add(d);const p=new yi(js,Zs,e,i);p.layers=this.layers,this.add(p);const g=new yi(js,Zs,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,u,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===Ta)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Nc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,_]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,u),e.render(i,f),e.setRenderTarget(s,1,u),e.render(i,h),e.setRenderTarget(s,2,u),e.render(i,d),e.setRenderTarget(s,3,u),e.render(i,p),e.setRenderTarget(s,4,u),e.render(i,g),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,u),e.render(i,_),e.setRenderTarget(m,x,M),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Bx extends qn{constructor(e,i,s,u,f,h,d,p,g,_){e=e!==void 0?e:[],i=i!==void 0?i:ro,super(e,i,s,u,f,h,d,p,g,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mT extends zi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},u=[s,s,s,s,s,s];this.texture=new Bx(u,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ni}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},u=new bl(5,5,5),f=new In({name:"CubemapFromEquirect",uniforms:co(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Jn,blending:ba});f.uniforms.tEquirect.value=i;const h=new Oi(u,f),d=i.minFilter;return i.minFilter===dr&&(i.minFilter=Ni),new pT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,u){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,u);e.setRenderTarget(f)}}class pc extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gT={type:"move"};class zd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let u=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const w of e.hand.values()){const y=i.getJointPose(w,s),S=this._getHandJoint(g,w);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const _=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],x=_.position.distanceTo(m.position),M=.02,b=.005;g.inputState.pinching&&x>M+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=M-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(u=i.getPose(e.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(gT)))}return d!==null&&(d.visible=u!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new pc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class vT extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Da,this.environmentIntensity=1,this.environmentRotation=new Da,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class fr extends Yn{constructor(e,i,s,u=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=u}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bd=new lt,_T=new lt,xT=new me;class qr{constructor(e=new lt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,u){return this.normal.set(e,i,s),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const u=Bd.subVectors(s,i).cross(_T.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Bd),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||xT.getNormalMatrix(e),u=this.coplanarPoint(Bd).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vr=new El,mc=new lt;class Ix{constructor(e=new qr,i=new qr,s=new qr,u=new qr,f=new qr,h=new qr){this.planes=[e,i,s,u,f,h]}set(e,i,s,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ta){const s=this.planes,u=e.elements,f=u[0],h=u[1],d=u[2],p=u[3],g=u[4],_=u[5],m=u[6],x=u[7],M=u[8],b=u[9],w=u[10],y=u[11],S=u[12],O=u[13],L=u[14],U=u[15];if(s[0].setComponents(p-f,x-g,y-M,U-S).normalize(),s[1].setComponents(p+f,x+g,y+M,U+S).normalize(),s[2].setComponents(p+h,x+_,y+b,U+O).normalize(),s[3].setComponents(p-h,x-_,y-b,U-O).normalize(),s[4].setComponents(p-d,x-m,y-w,U-L).normalize(),i===Ta)s[5].setComponents(p+d,x+m,y+w,U+L).normalize();else if(i===Nc)s[5].setComponents(d,m,w,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){return Vr.center.set(0,0,0),Vr.radius=.7071067811865476,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){const i=this.planes,s=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const u=i[s];if(mc.x=u.normal.x>0?e.max.x:e.min.x,mc.y=u.normal.y>0?e.max.y:e.min.y,mc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ST extends Tl{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const L_=new on,Up=new Dx,gc=new El,vc=new lt;class yT extends $n{constructor(e=new Bi,i=new ST){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,u=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),gc.copy(s.boundingSphere),gc.applyMatrix4(u),gc.radius+=f,e.ray.intersectsSphere(gc)===!1)return;L_.copy(u).invert(),Up.copy(e.ray).applyMatrix4(L_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=s.index,m=s.attributes.position;if(g!==null){const x=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let b=x,w=M;b<w;b++){const y=g.getX(b);vc.fromBufferAttribute(m,y),O_(vc,y,p,u,e,i,this)}}else{const x=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let b=x,w=M;b<w;b++)vc.fromBufferAttribute(m,b),O_(vc,b,p,u,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function O_(o,e,i,s,u,f,h){const d=Up.distanceSqToPoint(o);if(d<i){const p=new lt;Up.closestPointToPoint(o,p),p.applyMatrix4(s);const g=u.ray.origin.distanceTo(p);if(g<u.near||g>u.far)return;f.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class MT extends qn{constructor(e,i,s,u,f,h,d,p,g){super(e,i,s,u,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fx extends qn{constructor(e,i,s,u,f,h,d,p,g,_=no){if(_!==no&&_!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&_===no&&(s=Qr),s===void 0&&_===lo&&(s=oo),super(null,u,f,h,d,p,_,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Pi,this.minFilter=p!==void 0?p:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Al extends Bi{constructor(e=1,i=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(u),g=d+1,_=p+1,m=e/d,x=i/p,M=[],b=[],w=[],y=[];for(let S=0;S<_;S++){const O=S*x-h;for(let L=0;L<g;L++){const U=L*m-f;b.push(U,-O,0),w.push(0,0,1),y.push(L/d),y.push(1-S/p)}}for(let S=0;S<p;S++)for(let O=0;O<d;O++){const L=O+g*S,U=O+g*(S+1),X=O+1+g*(S+1),G=O+1+g*S;M.push(L,U,G),M.push(U,X,G)}this.setIndex(M),this.setAttribute("position",new Ca(b,3)),this.setAttribute("normal",new Ca(w,3)),this.setAttribute("uv",new Ca(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Al(e.width,e.height,e.widthSegments,e.heightSegments)}}class ET extends Tl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class TT extends Tl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Hx extends zx{constructor(e=-1,i=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=u+i,p=u-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class bT extends Bi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class AT extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class RT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=P_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=P_();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function P_(){return performance.now()}function z_(o,e,i,s){const u=CT(s);switch(i){case Sx:return o*e;case Mx:return o*e;case Ex:return o*e*2;case Tx:return o*e/u.components*u.byteLength;case Gp:return o*e/u.components*u.byteLength;case bx:return o*e*2/u.components*u.byteLength;case Vp:return o*e*2/u.components*u.byteLength;case yx:return o*e*3/u.components*u.byteLength;case Li:return o*e*4/u.components*u.byteLength;case Xp:return o*e*4/u.components*u.byteLength;case Tc:case bc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Rc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sp:case lp:return Math.max(o,16)*Math.max(e,8)/4;case rp:case op:return Math.max(o,8)*Math.max(e,8)/2;case up:case cp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case fp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case dp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case pp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case mp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case gp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case vp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case _p:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case xp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Sp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Tp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case bp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Ap:case Rp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ax:case Cp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case wp:case Dp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function CT(o){switch(o){case wa:case vx:return{byteLength:1,components:1};case xl:case _x:case Aa:return{byteLength:2,components:1};case Fp:case Hp:return{byteLength:2,components:4};case Qr:case Ip:case Ea:return{byteLength:4,components:1};case xx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gx(){let o=null,e=!1,i=null,s=null;function u(f,h){i(f,h),s=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function wT(o){const e=new WeakMap;function i(d,p){const g=d.array,_=d.usage,m=g.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,g,_),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,g){const _=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,_);else{m.sort((M,b)=>M.start-b.start);let x=0;for(let M=1;M<m.length;M++){const b=m[x],w=m[M];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++x,m[x]=w)}m.length=x+1;for(let M=0,b=m.length;M<b;M++){const w=m[M];o.bufferSubData(g,w.start*_.BYTES_PER_ELEMENT,_,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,p),g.version=d.version}}return{get:u,remove:f,update:h}}var DT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,NT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,PT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,BT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,FT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,XT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,kT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,YT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,QT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,KT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,JT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$T=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,t1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,e1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,M1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,C1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,w1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,F1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ib=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ab=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ob=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ub=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,db=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_b=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Db=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ob=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,zb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Bb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ib=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Qb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Kb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$b=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,tA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,aA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:DT,alphahash_pars_fragment:UT,alphamap_fragment:NT,alphamap_pars_fragment:LT,alphatest_fragment:OT,alphatest_pars_fragment:PT,aomap_fragment:zT,aomap_pars_fragment:BT,batching_pars_vertex:IT,batching_vertex:FT,begin_vertex:HT,beginnormal_vertex:GT,bsdfs:VT,iridescence_fragment:XT,bumpmap_pars_fragment:kT,clipping_planes_fragment:YT,clipping_planes_pars_fragment:qT,clipping_planes_pars_vertex:WT,clipping_planes_vertex:jT,color_fragment:ZT,color_pars_fragment:QT,color_pars_vertex:KT,color_vertex:JT,common:$T,cube_uv_reflection_fragment:t1,defaultnormal_vertex:e1,displacementmap_pars_vertex:n1,displacementmap_vertex:i1,emissivemap_fragment:a1,emissivemap_pars_fragment:r1,colorspace_fragment:s1,colorspace_pars_fragment:o1,envmap_fragment:l1,envmap_common_pars_fragment:u1,envmap_pars_fragment:c1,envmap_pars_vertex:f1,envmap_physical_pars_fragment:M1,envmap_vertex:h1,fog_vertex:d1,fog_pars_vertex:p1,fog_fragment:m1,fog_pars_fragment:g1,gradientmap_pars_fragment:v1,lightmap_pars_fragment:_1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:S1,lights_pars_begin:y1,lights_toon_fragment:E1,lights_toon_pars_fragment:T1,lights_phong_fragment:b1,lights_phong_pars_fragment:A1,lights_physical_fragment:R1,lights_physical_pars_fragment:C1,lights_fragment_begin:w1,lights_fragment_maps:D1,lights_fragment_end:U1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:L1,logdepthbuf_pars_vertex:O1,logdepthbuf_vertex:P1,map_fragment:z1,map_pars_fragment:B1,map_particle_fragment:I1,map_particle_pars_fragment:F1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:G1,morphinstance_vertex:V1,morphcolor_vertex:X1,morphnormal_vertex:k1,morphtarget_pars_vertex:Y1,morphtarget_vertex:q1,normal_fragment_begin:W1,normal_fragment_maps:j1,normal_pars_fragment:Z1,normal_pars_vertex:Q1,normal_vertex:K1,normalmap_pars_fragment:J1,clearcoat_normal_fragment_begin:$1,clearcoat_normal_fragment_maps:tb,clearcoat_pars_fragment:eb,iridescence_pars_fragment:nb,opaque_fragment:ib,packing:ab,premultiplied_alpha_fragment:rb,project_vertex:sb,dithering_fragment:ob,dithering_pars_fragment:lb,roughnessmap_fragment:ub,roughnessmap_pars_fragment:cb,shadowmap_pars_fragment:fb,shadowmap_pars_vertex:hb,shadowmap_vertex:db,shadowmask_pars_fragment:pb,skinbase_vertex:mb,skinning_pars_vertex:gb,skinning_vertex:vb,skinnormal_vertex:_b,specularmap_fragment:xb,specularmap_pars_fragment:Sb,tonemapping_fragment:yb,tonemapping_pars_fragment:Mb,transmission_fragment:Eb,transmission_pars_fragment:Tb,uv_pars_fragment:bb,uv_pars_vertex:Ab,uv_vertex:Rb,worldpos_vertex:Cb,background_vert:wb,background_frag:Db,backgroundCube_vert:Ub,backgroundCube_frag:Nb,cube_vert:Lb,cube_frag:Ob,depth_vert:Pb,depth_frag:zb,distanceRGBA_vert:Bb,distanceRGBA_frag:Ib,equirect_vert:Fb,equirect_frag:Hb,linedashed_vert:Gb,linedashed_frag:Vb,meshbasic_vert:Xb,meshbasic_frag:kb,meshlambert_vert:Yb,meshlambert_frag:qb,meshmatcap_vert:Wb,meshmatcap_frag:jb,meshnormal_vert:Zb,meshnormal_frag:Qb,meshphong_vert:Kb,meshphong_frag:Jb,meshphysical_vert:$b,meshphysical_frag:tA,meshtoon_vert:eA,meshtoon_frag:nA,points_vert:iA,points_frag:aA,shadow_vert:rA,shadow_frag:sA,sprite_vert:oA,sprite_frag:lA},Ht={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Qi={basic:{uniforms:kn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:kn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ae(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:kn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:kn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:kn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new ae(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:kn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:kn([Ht.points,Ht.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:kn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:kn([Ht.common,Ht.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:kn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:kn([Ht.sprite,Ht.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:kn([Ht.common,Ht.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:kn([Ht.lights,Ht.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Qi.physical={uniforms:kn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const _c={r:0,b:0,g:0},Xr=new Da,uA=new on;function cA(o,e,i,s,u,f,h){const d=new ae(0);let p=f===!0?0:1,g,_,m=null,x=0,M=null;function b(L){let U=L.isScene===!0?L.background:null;return U&&U.isTexture&&(U=(L.backgroundBlurriness>0?i:e).get(U)),U}function w(L){let U=!1;const X=b(L);X===null?S(d,p):X&&X.isColor&&(S(X,1),U=!0);const G=o.xr.getEnvironmentBlendMode();G==="additive"?s.buffers.color.setClear(0,0,0,1,h):G==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(L,U){const X=b(U);X&&(X.isCubeTexture||X.mapping===Pc)?(_===void 0&&(_=new Oi(new bl(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:co(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(G,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),Xr.copy(U.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,X.isCubeTexture&&X.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),_.material.uniforms.envMap.value=X,_.material.uniforms.flipEnvMap.value=X.isCubeTexture&&X.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(uA.makeRotationFromEuler(Xr)),_.material.toneMapped=Le.getTransfer(X.colorSpace)!==Ge,(m!==X||x!==X.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=X,x=X.version,M=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):X&&X.isTexture&&(g===void 0&&(g=new Oi(new Al(2,2),new In({name:"BackgroundMaterial",uniforms:co(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(g)),g.material.uniforms.t2D.value=X,g.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,g.material.toneMapped=Le.getTransfer(X.colorSpace)!==Ge,X.matrixAutoUpdate===!0&&X.updateMatrix(),g.material.uniforms.uvTransform.value.copy(X.matrix),(m!==X||x!==X.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=X,x=X.version,M=o.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null))}function S(L,U){L.getRGB(_c,Px(o)),s.buffers.color.setClear(_c.r,_c.g,_c.b,U,h)}function O(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,U=1){d.set(L),p=U,S(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,S(d,p)},render:w,addToRenderList:y,dispose:O}}function fA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,h=!1;function d(R,B,ft,nt,J){let pt=!1;const Y=m(nt,ft,B);f!==Y&&(f=Y,g(f.object)),pt=M(R,nt,ft,J),pt&&b(R,nt,ft,J),J!==null&&e.update(J,o.ELEMENT_ARRAY_BUFFER),(pt||h)&&(h=!1,U(R,B,ft,nt),J!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function p(){return o.createVertexArray()}function g(R){return o.bindVertexArray(R)}function _(R){return o.deleteVertexArray(R)}function m(R,B,ft){const nt=ft.wireframe===!0;let J=s[R.id];J===void 0&&(J={},s[R.id]=J);let pt=J[B.id];pt===void 0&&(pt={},J[B.id]=pt);let Y=pt[nt];return Y===void 0&&(Y=x(p()),pt[nt]=Y),Y}function x(R){const B=[],ft=[],nt=[];for(let J=0;J<i;J++)B[J]=0,ft[J]=0,nt[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:ft,attributeDivisors:nt,object:R,attributes:{},index:null}}function M(R,B,ft,nt){const J=f.attributes,pt=B.attributes;let Y=0;const rt=ft.getAttributes();for(const j in rt)if(rt[j].location>=0){const Et=J[j];let Tt=pt[j];if(Tt===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Tt=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Tt=R.instanceColor)),Et===void 0||Et.attribute!==Tt||Tt&&Et.data!==Tt.data)return!0;Y++}return f.attributesNum!==Y||f.index!==nt}function b(R,B,ft,nt){const J={},pt=B.attributes;let Y=0;const rt=ft.getAttributes();for(const j in rt)if(rt[j].location>=0){let Et=pt[j];Et===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Et=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Et=R.instanceColor));const Tt={};Tt.attribute=Et,Et&&Et.data&&(Tt.data=Et.data),J[j]=Tt,Y++}f.attributes=J,f.attributesNum=Y,f.index=nt}function w(){const R=f.newAttributes;for(let B=0,ft=R.length;B<ft;B++)R[B]=0}function y(R){S(R,0)}function S(R,B){const ft=f.newAttributes,nt=f.enabledAttributes,J=f.attributeDivisors;ft[R]=1,nt[R]===0&&(o.enableVertexAttribArray(R),nt[R]=1),J[R]!==B&&(o.vertexAttribDivisor(R,B),J[R]=B)}function O(){const R=f.newAttributes,B=f.enabledAttributes;for(let ft=0,nt=B.length;ft<nt;ft++)B[ft]!==R[ft]&&(o.disableVertexAttribArray(ft),B[ft]=0)}function L(R,B,ft,nt,J,pt,Y){Y===!0?o.vertexAttribIPointer(R,B,ft,J,pt):o.vertexAttribPointer(R,B,ft,nt,J,pt)}function U(R,B,ft,nt){w();const J=nt.attributes,pt=ft.getAttributes(),Y=B.defaultAttributeValues;for(const rt in pt){const j=pt[rt];if(j.location>=0){let xt=J[rt];if(xt===void 0&&(rt==="instanceMatrix"&&R.instanceMatrix&&(xt=R.instanceMatrix),rt==="instanceColor"&&R.instanceColor&&(xt=R.instanceColor)),xt!==void 0){const Et=xt.normalized,Tt=xt.itemSize,Kt=e.get(xt);if(Kt===void 0)continue;const ne=Kt.buffer,T=Kt.type,I=Kt.bytesPerElement,ut=T===o.INT||T===o.UNSIGNED_INT||xt.gpuType===Ip;if(xt.isInterleavedBufferAttribute){const et=xt.data,_t=et.stride,Dt=xt.offset;if(et.isInstancedInterleavedBuffer){for(let bt=0;bt<j.locationSize;bt++)S(j.location+bt,et.meshPerAttribute);R.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<j.locationSize;bt++)y(j.location+bt);o.bindBuffer(o.ARRAY_BUFFER,ne);for(let bt=0;bt<j.locationSize;bt++)L(j.location+bt,Tt/j.locationSize,T,Et,_t*I,(Dt+Tt/j.locationSize*bt)*I,ut)}else{if(xt.isInstancedBufferAttribute){for(let et=0;et<j.locationSize;et++)S(j.location+et,xt.meshPerAttribute);R.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let et=0;et<j.locationSize;et++)y(j.location+et);o.bindBuffer(o.ARRAY_BUFFER,ne);for(let et=0;et<j.locationSize;et++)L(j.location+et,Tt/j.locationSize,T,Et,Tt*I,Tt/j.locationSize*et*I,ut)}}else if(Y!==void 0){const Et=Y[rt];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(j.location,Et);break;case 3:o.vertexAttrib3fv(j.location,Et);break;case 4:o.vertexAttrib4fv(j.location,Et);break;default:o.vertexAttrib1fv(j.location,Et)}}}}O()}function X(){H();for(const R in s){const B=s[R];for(const ft in B){const nt=B[ft];for(const J in nt)_(nt[J].object),delete nt[J];delete B[ft]}delete s[R]}}function G(R){if(s[R.id]===void 0)return;const B=s[R.id];for(const ft in B){const nt=B[ft];for(const J in nt)_(nt[J].object),delete nt[J];delete B[ft]}delete s[R.id]}function P(R){for(const B in s){const ft=s[B];if(ft[R.id]===void 0)continue;const nt=ft[R.id];for(const J in nt)_(nt[J].object),delete nt[J];delete ft[R.id]}}function H(){D(),h=!0,f!==u&&(f=u,g(f.object))}function D(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:H,resetDefaultState:D,dispose:X,releaseStatesOfGeometry:G,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:y,disableUnusedAttributes:O}}function hA(o,e,i){let s;function u(g){s=g}function f(g,_){o.drawArrays(s,g,_),i.update(_,s,1)}function h(g,_,m){m!==0&&(o.drawArraysInstanced(s,g,_,m),i.update(_,s,m))}function d(g,_,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,_,0,m);let M=0;for(let b=0;b<m;b++)M+=_[b];i.update(M,s,1)}function p(g,_,m,x){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<g.length;b++)h(g[b],_[b],x[b]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,_,0,x,0,m);let b=0;for(let w=0;w<m;w++)b+=_[w]*x[w];i.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function dA(o,e,i,s){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(P){return!(P!==Li&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const H=P===Aa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==wa&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ea&&!H)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const _=p(g);_!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",_,"instead."),g=_);const m=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),X=b>0,G=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:O,maxVaryings:L,maxFragmentUniforms:U,vertexTextures:X,maxSamples:G}}function pA(o){const e=this;let i=null,s=0,u=!1,f=!1;const h=new qr,d=new me,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const M=m.length!==0||x||s!==0||u;return u=x,s=m.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){i=_(m,x,0)},this.setState=function(m,x,M){const b=m.clippingPlanes,w=m.clipIntersection,y=m.clipShadows,S=o.get(m);if(!u||b===null||b.length===0||f&&!y)f?_(null):g();else{const O=f?0:s,L=O*4;let U=S.clippingState||null;p.value=U,U=_(b,x,L,M);for(let X=0;X!==L;++X)U[X]=i[X];S.clippingState=U,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=O}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(m,x,M,b){const w=m!==null?m.length:0;let y=null;if(w!==0){if(y=p.value,b!==!0||y===null){const S=M+w*4,O=x.matrixWorldInverse;d.getNormalMatrix(O),(y===null||y.length<S)&&(y=new Float32Array(S));for(let L=0,U=M;L!==w;++L,U+=4)h.copy(m[L]).applyMatrix4(O,d),h.normal.toArray(y,U),y[U+3]=h.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}function mA(o){let e=new WeakMap;function i(h,d){return d===ep?h.mapping=ro:d===np&&(h.mapping=so),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===ep||d===np)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new mT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",u),i(g.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const to=4,B_=[.125,.215,.35,.446,.526,.582],Zr=20,Id=new Hx,I_=new ae;let Fd=null,Hd=0,Gd=0,Vd=!1;const Wr=(1+Math.sqrt(5))/2,Qs=1/Wr,F_=[new lt(-Wr,Qs,0),new lt(Wr,Qs,0),new lt(-Qs,0,Wr),new lt(Qs,0,Wr),new lt(0,Wr,-Qs),new lt(0,Wr,Qs),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)],gA=new lt;class H_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,u=100,f={}){const{size:h=256,position:d=gA}=f;Fd=this._renderer.getRenderTarget(),Hd=this._renderer.getActiveCubeFace(),Gd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,u,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fd,Hd,Gd),this._renderer.xr.enabled=Vd,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ro||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fd=this._renderer.getRenderTarget(),Hd=this._renderer.getActiveCubeFace(),Gd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Aa,format:Li,colorSpace:uo,depthBuffer:!1},u=G_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G_(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vA(f)),this._blurMaterial=_A(f,e,i)}return u}_compileMaterial(e){const i=new Oi(this._lodPlanes[0],e);this._renderer.compile(i,Id)}_sceneToCubeUV(e,i,s,u,f){const p=new yi(90,1,i,s),g=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,M=m.toneMapping;m.getClearColor(I_),m.toneMapping=pr,m.autoClear=!1;const b=new qp({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),w=new Oi(new bl,b);let y=!1;const S=e.background;S?S.isColor&&(b.color.copy(S),e.background=null,y=!0):(b.color.copy(I_),y=!0);for(let O=0;O<6;O++){const L=O%3;L===0?(p.up.set(0,g[O],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+_[O],f.y,f.z)):L===1?(p.up.set(0,0,g[O]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+_[O],f.z)):(p.up.set(0,g[O],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+_[O]));const U=this._cubeSize;xc(u,L*U,O>2?U:0,U,U),m.setRenderTarget(u),y&&m.render(w,p),m.render(e,p)}w.geometry.dispose(),w.material.dispose(),m.toneMapping=M,m.autoClear=x,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,u=e.mapping===ro||e.mapping===so;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=X_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=V_());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new Oi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;xc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Id)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=F_[(u-f-1)%F_.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,u,"latitudinal",f),this._halfBlur(h,e,s,s,u,"longitudinal",f)}_halfBlur(e,i,s,u,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,m=new Oi(this._lodPlanes[u],g),x=g.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Zr-1),w=f/b,y=isFinite(f)?1+Math.floor(_*w):Zr;y>Zr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Zr}`);const S=[];let O=0;for(let P=0;P<Zr;++P){const H=P/w,D=Math.exp(-H*H/2);S.push(D),P===0?O+=D:P<y&&(O+=2*D)}for(let P=0;P<S.length;P++)S[P]=S[P]/O;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=b,x.mipInt.value=L-s;const U=this._sizeLods[u],X=3*U*(u>L-to?u-L+to:0),G=4*(this._cubeSize-U);xc(i,X,G,3*U,2*U),p.setRenderTarget(i),p.render(m,Id)}}function vA(o){const e=[],i=[],s=[];let u=o;const f=o-to+1+B_.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);i.push(d);let p=1/d;h>o-to?p=B_[h-o+to-1]:h===0&&(p=0),s.push(p);const g=1/(d-2),_=-g,m=1+g,x=[_,_,m,_,m,m,_,_,m,m,_,m],M=6,b=6,w=3,y=2,S=1,O=new Float32Array(w*b*M),L=new Float32Array(y*b*M),U=new Float32Array(S*b*M);for(let G=0;G<M;G++){const P=G%3*2/3-1,H=G>2?0:-1,D=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];O.set(D,w*b*G),L.set(x,y*b*G);const R=[G,G,G,G,G,G];U.set(R,S*b*G)}const X=new Bi;X.setAttribute("position",new Yn(O,w)),X.setAttribute("uv",new Yn(L,y)),X.setAttribute("faceIndex",new Yn(U,S)),e.push(X),u>to&&u--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function G_(o,e,i){const s=new zi(o,e,i);return s.texture.mapping=Pc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function xc(o,e,i,s,u){o.viewport.set(e,i,s,u),o.scissor.set(e,i,s,u)}function _A(o,e,i){const s=new Float32Array(Zr),u=new lt(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function V_(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function X_(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function Wp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,g=p===ep||p===np,_=p===ro||p===so;if(g||_){let m=e.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new H_(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||_&&M&&u(M)?(i===null&&(i=new H_(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function u(d){let p=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function SA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return e[s]=u,u}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const u=i(s);return u===null&&Yr("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function yA(o,e,i,s){const u={},f=new WeakMap;function h(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const b in x.attributes)e.remove(x.attributes[b]);x.removeEventListener("dispose",h),delete u[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(m,x){return u[x.id]===!0||(x.addEventListener("dispose",h),u[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const M in x)e.update(x[M],o.ARRAY_BUFFER)}function g(m){const x=[],M=m.index,b=m.attributes.position;let w=0;if(M!==null){const O=M.array;w=M.version;for(let L=0,U=O.length;L<U;L+=3){const X=O[L+0],G=O[L+1],P=O[L+2];x.push(X,G,G,P,P,X)}}else if(b!==void 0){const O=b.array;w=b.version;for(let L=0,U=O.length/3-1;L<U;L+=3){const X=L+0,G=L+1,P=L+2;x.push(X,G,G,P,P,X)}}else return;const y=new(Cx(x)?Ox:Lx)(x,1);y.version=w;const S=f.get(m);S&&e.remove(S),f.set(m,y)}function _(m){const x=f.get(m);if(x){const M=m.index;M!==null&&x.version<M.version&&g(m)}else g(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:_}}function MA(o,e,i){let s;function u(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,M){o.drawElements(s,M,f,x*h),i.update(M,s,1)}function g(x,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,x*h,b),i.update(M,s,b))}function _(x,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,b);let y=0;for(let S=0;S<b;S++)y+=M[S];i.update(y,s,1)}function m(x,M,b,w){if(b===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)g(x[S]/h,M[S],w[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,w,0,b);let S=0;for(let O=0;O<b;O++)S+=M[O]*w[O];i.update(S,s,1)}}this.setMode=u,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=_,this.renderMultiDrawInstances=m}function EA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:s}}function TA(o,e,i){const s=new WeakMap,u=new sn;function f(h,d,p){const g=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=_!==void 0?_.length:0;let x=s.get(d);if(x===void 0||x.count!==m){let R=function(){H.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var M=R;x!==void 0&&x.texture.dispose();const b=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let U=0;b===!0&&(U=1),w===!0&&(U=2),y===!0&&(U=3);let X=d.attributes.position.count*U,G=1;X>e.maxTextureSize&&(G=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);const P=new Float32Array(X*G*4*m),H=new wx(P,X,G,m);H.type=Ea,H.needsUpdate=!0;const D=U*4;for(let B=0;B<m;B++){const ft=S[B],nt=O[B],J=L[B],pt=X*G*4*B;for(let Y=0;Y<ft.count;Y++){const rt=Y*D;b===!0&&(u.fromBufferAttribute(ft,Y),P[pt+rt+0]=u.x,P[pt+rt+1]=u.y,P[pt+rt+2]=u.z,P[pt+rt+3]=0),w===!0&&(u.fromBufferAttribute(nt,Y),P[pt+rt+4]=u.x,P[pt+rt+5]=u.y,P[pt+rt+6]=u.z,P[pt+rt+7]=0),y===!0&&(u.fromBufferAttribute(J,Y),P[pt+rt+8]=u.x,P[pt+rt+9]=u.y,P[pt+rt+10]=u.z,P[pt+rt+11]=J.itemSize===4?u.w:1)}}x={count:m,texture:H,size:new _e(X,G)},s.set(d,x),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let y=0;y<g.length;y++)b+=g[y];const w=d.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",w),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function bA(o,e,i,s){let u=new WeakMap;function f(p){const g=s.render.frame,_=p.geometry,m=e.get(p,_);if(u.get(m)!==g&&(e.update(m),u.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),u.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),u.set(p,g))),p.isSkinnedMesh){const x=p.skeleton;u.get(x)!==g&&(x.update(),u.set(x,g))}return m}function h(){u=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}const Vx=new qn,k_=new Fx(1,1),Xx=new wx,kx=new $E,Yx=new Bx,Y_=[],q_=[],W_=new Float32Array(16),j_=new Float32Array(9),Z_=new Float32Array(4);function mo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const u=e*i;let f=Y_[u];if(f===void 0&&(f=new Float32Array(u),Y_[u]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function gn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function vn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function zc(o,e){let i=q_[e];i===void 0&&(i=new Int32Array(e),q_[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function AA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function RA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2fv(this.addr,e),vn(i,e)}}function CA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(gn(i,e))return;o.uniform3fv(this.addr,e),vn(i,e)}}function wA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4fv(this.addr,e),vn(i,e)}}function DA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(gn(i,s))return;Z_.set(s),o.uniformMatrix2fv(this.addr,!1,Z_),vn(i,s)}}function UA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(gn(i,s))return;j_.set(s),o.uniformMatrix3fv(this.addr,!1,j_),vn(i,s)}}function NA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(gn(i,s))return;W_.set(s),o.uniformMatrix4fv(this.addr,!1,W_),vn(i,s)}}function LA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function OA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2iv(this.addr,e),vn(i,e)}}function PA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3iv(this.addr,e),vn(i,e)}}function zA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4iv(this.addr,e),vn(i,e)}}function BA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function IA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2uiv(this.addr,e),vn(i,e)}}function FA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3uiv(this.addr,e),vn(i,e)}}function HA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4uiv(this.addr,e),vn(i,e)}}function GA(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(k_.compareFunction=Rx,f=k_):f=Vx,i.setTexture2D(e||f,u)}function VA(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture3D(e||kx,u)}function XA(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTextureCube(e||Yx,u)}function kA(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture2DArray(e||Xx,u)}function YA(o){switch(o){case 5126:return AA;case 35664:return RA;case 35665:return CA;case 35666:return wA;case 35674:return DA;case 35675:return UA;case 35676:return NA;case 5124:case 35670:return LA;case 35667:case 35671:return OA;case 35668:case 35672:return PA;case 35669:case 35673:return zA;case 5125:return BA;case 36294:return IA;case 36295:return FA;case 36296:return HA;case 35678:case 36198:case 36298:case 36306:case 35682:return GA;case 35679:case 36299:case 36307:return VA;case 35680:case 36300:case 36308:case 36293:return XA;case 36289:case 36303:case 36311:case 36292:return kA}}function qA(o,e){o.uniform1fv(this.addr,e)}function WA(o,e){const i=mo(e,this.size,2);o.uniform2fv(this.addr,i)}function jA(o,e){const i=mo(e,this.size,3);o.uniform3fv(this.addr,i)}function ZA(o,e){const i=mo(e,this.size,4);o.uniform4fv(this.addr,i)}function QA(o,e){const i=mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function KA(o,e){const i=mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function JA(o,e){const i=mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function $A(o,e){o.uniform1iv(this.addr,e)}function t2(o,e){o.uniform2iv(this.addr,e)}function e2(o,e){o.uniform3iv(this.addr,e)}function n2(o,e){o.uniform4iv(this.addr,e)}function i2(o,e){o.uniform1uiv(this.addr,e)}function a2(o,e){o.uniform2uiv(this.addr,e)}function r2(o,e){o.uniform3uiv(this.addr,e)}function s2(o,e){o.uniform4uiv(this.addr,e)}function o2(o,e,i){const s=this.cache,u=e.length,f=zc(i,u);gn(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==u;++h)i.setTexture2D(e[h]||Vx,f[h])}function l2(o,e,i){const s=this.cache,u=e.length,f=zc(i,u);gn(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||kx,f[h])}function u2(o,e,i){const s=this.cache,u=e.length,f=zc(i,u);gn(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==u;++h)i.setTextureCube(e[h]||Yx,f[h])}function c2(o,e,i){const s=this.cache,u=e.length,f=zc(i,u);gn(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||Xx,f[h])}function f2(o){switch(o){case 5126:return qA;case 35664:return WA;case 35665:return jA;case 35666:return ZA;case 35674:return QA;case 35675:return KA;case 35676:return JA;case 5124:case 35670:return $A;case 35667:case 35671:return t2;case 35668:case 35672:return e2;case 35669:case 35673:return n2;case 5125:return i2;case 36294:return a2;case 36295:return r2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return l2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return c2}}class h2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=YA(i.type)}}class d2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=f2(i.type)}}class p2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],s)}}}const Xd=/(\w+)(\])?(\[|\.)?/g;function Q_(o,e){o.seq.push(e),o.map[e.id]=e}function m2(o,e,i){const s=o.name,u=s.length;for(Xd.lastIndex=0;;){const f=Xd.exec(s),h=Xd.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===u){Q_(i,g===void 0?new h2(d,o,e):new d2(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new p2(d),Q_(i,m)),i=m}}}class wc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=e.getActiveUniform(i,u),h=e.getUniformLocation(i,f.name);m2(f,h,this)}}setValue(e,i,s,u){const f=this.map[i];f!==void 0&&f.setValue(e,s,u)}setOptional(e,i,s){const u=i[s];u!==void 0&&this.setValue(e,s,u)}static upload(e,i,s,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,u)}}static seqWithValue(e,i){const s=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&s.push(h)}return s}}function K_(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const g2=37297;let v2=0;function _2(o,e){const i=o.split(`
`),s=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const J_=new me;function x2(o){Le._getMatrix(J_,Le.workingColorSpace,o);const e=`mat3( ${J_.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Uc:return[e,"LinearTransferOETF"];case Ge:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function $_(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=o.getShaderInfoLog(e).trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+u+`

`+_2(o.getShaderSource(e),h)}else return u}function S2(o,e){const i=x2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function y2(o,e){let i;switch(e){case cE:i="Linear";break;case fE:i="Reinhard";break;case hE:i="Cineon";break;case mx:i="ACESFilmic";break;case pE:i="AgX";break;case mE:i="Neutral";break;case dE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Sc=new lt;function M2(){Le.getLuminanceCoefficients(Sc);const o=Sc.x.toFixed(4),e=Sc.y.toFixed(4),i=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function T2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function b2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function pl(o){return o!==""}function tx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ex(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const A2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Np(o){return o.replace(A2,C2)}const R2=new Map;function C2(o,e){let i=ge[e];if(i===void 0){const s=R2.get(e);if(s!==void 0)i=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Np(i)}const w2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nx(o){return o.replace(w2,D2)}function D2(o,e,i,s){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function ix(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function U2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===dx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===XM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Sa&&(e="SHADOWMAP_TYPE_VSM"),e}function N2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ro:case so:e="ENVMAP_TYPE_CUBE";break;case Pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function L2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case so:e="ENVMAP_MODE_REFRACTION";break}return e}function O2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case px:e="ENVMAP_BLENDING_MULTIPLY";break;case lE:e="ENVMAP_BLENDING_MIX";break;case uE:e="ENVMAP_BLENDING_ADD";break}return e}function P2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function z2(o,e,i,s){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=U2(i),g=N2(i),_=L2(i),m=O2(i),x=P2(i),M=E2(i),b=T2(f),w=u.createProgram();let y,S,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(pl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(pl).join(`
`),S.length>0&&(S+=`
`)):(y=[ix(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),S=[ix(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==pr?"#define TONE_MAPPING":"",i.toneMapping!==pr?ge.tonemapping_pars_fragment:"",i.toneMapping!==pr?y2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,S2("linearToOutputTexel",i.outputColorSpace),M2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(pl).join(`
`)),h=Np(h),h=tx(h,i),h=ex(h,i),d=Np(d),d=tx(d,i),d=ex(d,i),h=nx(h),d=nx(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===p_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===p_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const L=O+y+h,U=O+S+d,X=K_(u,u.VERTEX_SHADER,L),G=K_(u,u.FRAGMENT_SHADER,U);u.attachShader(w,X),u.attachShader(w,G),i.index0AttributeName!==void 0?u.bindAttribLocation(w,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(w,0,"position"),u.linkProgram(w);function P(B){if(o.debug.checkShaderErrors){const ft=u.getProgramInfoLog(w).trim(),nt=u.getShaderInfoLog(X).trim(),J=u.getShaderInfoLog(G).trim();let pt=!0,Y=!0;if(u.getProgramParameter(w,u.LINK_STATUS)===!1)if(pt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,w,X,G);else{const rt=$_(u,X,"vertex"),j=$_(u,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(w,u.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+ft+`
`+rt+`
`+j)}else ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ft):(nt===""||J==="")&&(Y=!1);Y&&(B.diagnostics={runnable:pt,programLog:ft,vertexShader:{log:nt,prefix:y},fragmentShader:{log:J,prefix:S}})}u.deleteShader(X),u.deleteShader(G),H=new wc(u,w),D=b2(u,w)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let D;this.getAttributes=function(){return D===void 0&&P(this),D};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(w,g2)),R},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=v2++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=X,this.fragmentShader=G,this}let B2=0;class I2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new F2(e),i.set(e,s)),s}}class F2{constructor(e){this.id=B2++,this.code=e,this.usedTimes=0}}function H2(o,e,i,s,u,f,h){const d=new Ux,p=new I2,g=new Set,_=[],m=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(D){return g.add(D),D===0?"uv":`uv${D}`}function y(D,R,B,ft,nt){const J=ft.fog,pt=nt.geometry,Y=D.isMeshStandardMaterial?ft.environment:null,rt=(D.isMeshStandardMaterial?i:e).get(D.envMap||Y),j=rt&&rt.mapping===Pc?rt.image.height:null,xt=b[D.type];D.precision!==null&&(M=u.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const Et=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Tt=Et!==void 0?Et.length:0;let Kt=0;pt.morphAttributes.position!==void 0&&(Kt=1),pt.morphAttributes.normal!==void 0&&(Kt=2),pt.morphAttributes.color!==void 0&&(Kt=3);let ne,T,I,ut;if(xt){const Re=Qi[xt];ne=Re.vertexShader,T=Re.fragmentShader}else ne=D.vertexShader,T=D.fragmentShader,p.update(D),I=p.getVertexShaderID(D),ut=p.getFragmentShaderID(D);const et=o.getRenderTarget(),_t=o.state.buffers.depth.getReversed(),Dt=nt.isInstancedMesh===!0,bt=nt.isBatchedMesh===!0,Mt=!!D.map,wt=!!D.matcap,qt=!!rt,F=!!D.aoMap,Ae=!!D.lightMap,Qt=!!D.bumpMap,Wt=!!D.normalMap,Rt=!!D.displacementMap,ue=!!D.emissiveMap,kt=!!D.metalnessMap,N=!!D.roughnessMap,A=D.anisotropy>0,at=D.clearcoat>0,mt=D.dispersion>0,St=D.iridescence>0,ht=D.sheen>0,jt=D.transmission>0,Pt=A&&!!D.anisotropyMap,zt=at&&!!D.clearcoatMap,pe=at&&!!D.clearcoatNormalMap,Ct=at&&!!D.clearcoatRoughnessMap,$=St&&!!D.iridescenceMap,Bt=St&&!!D.iridescenceThicknessMap,Jt=ht&&!!D.sheenColorMap,Ot=ht&&!!D.sheenRoughnessMap,oe=!!D.specularMap,re=!!D.specularColorMap,De=!!D.specularIntensityMap,k=jt&&!!D.transmissionMap,Gt=jt&&!!D.thicknessMap,dt=!!D.gradientMap,yt=!!D.alphaMap,Vt=D.alphaTest>0,Xt=!!D.alphaHash,fe=!!D.extensions;let Qe=pr;D.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Qe=o.toneMapping);const _n={shaderID:xt,shaderType:D.type,shaderName:D.name,vertexShader:ne,fragmentShader:T,defines:D.defines,customVertexShaderID:I,customFragmentShaderID:ut,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:bt,batchingColor:bt&&nt._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&nt.instanceColor!==null,instancingMorph:Dt&&nt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:et===null?o.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:uo,alphaToCoverage:!!D.alphaToCoverage,map:Mt,matcap:wt,envMap:qt,envMapMode:qt&&rt.mapping,envMapCubeUVHeight:j,aoMap:F,lightMap:Ae,bumpMap:Qt,normalMap:Wt,displacementMap:x&&Rt,emissiveMap:ue,normalMapObjectSpace:Wt&&D.normalMapType===SE,normalMapTangentSpace:Wt&&D.normalMapType===xE,metalnessMap:kt,roughnessMap:N,anisotropy:A,anisotropyMap:Pt,clearcoat:at,clearcoatMap:zt,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ct,dispersion:mt,iridescence:St,iridescenceMap:$,iridescenceThicknessMap:Bt,sheen:ht,sheenColorMap:Jt,sheenRoughnessMap:Ot,specularMap:oe,specularColorMap:re,specularIntensityMap:De,transmission:jt,transmissionMap:k,thicknessMap:Gt,gradientMap:dt,opaque:D.transparent===!1&&D.blending===eo&&D.alphaToCoverage===!1,alphaMap:yt,alphaTest:Vt,alphaHash:Xt,combine:D.combine,mapUv:Mt&&w(D.map.channel),aoMapUv:F&&w(D.aoMap.channel),lightMapUv:Ae&&w(D.lightMap.channel),bumpMapUv:Qt&&w(D.bumpMap.channel),normalMapUv:Wt&&w(D.normalMap.channel),displacementMapUv:Rt&&w(D.displacementMap.channel),emissiveMapUv:ue&&w(D.emissiveMap.channel),metalnessMapUv:kt&&w(D.metalnessMap.channel),roughnessMapUv:N&&w(D.roughnessMap.channel),anisotropyMapUv:Pt&&w(D.anisotropyMap.channel),clearcoatMapUv:zt&&w(D.clearcoatMap.channel),clearcoatNormalMapUv:pe&&w(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&w(D.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&w(D.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&w(D.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&w(D.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&w(D.sheenRoughnessMap.channel),specularMapUv:oe&&w(D.specularMap.channel),specularColorMapUv:re&&w(D.specularColorMap.channel),specularIntensityMapUv:De&&w(D.specularIntensityMap.channel),transmissionMapUv:k&&w(D.transmissionMap.channel),thicknessMapUv:Gt&&w(D.thicknessMap.channel),alphaMapUv:yt&&w(D.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(Wt||A),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:nt.isPoints===!0&&!!pt.attributes.uv&&(Mt||yt),fog:!!J,useFog:D.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:_t,skinning:nt.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Kt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Mt&&D.map.isVideoTexture===!0&&Le.getTransfer(D.map.colorSpace)===Ge,decodeVideoTextureEmissive:ue&&D.emissiveMap.isVideoTexture===!0&&Le.getTransfer(D.emissiveMap.colorSpace)===Ge,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ya,flipSided:D.side===Jn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:fe&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&D.extensions.multiDraw===!0||bt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return _n.vertexUv1s=g.has(1),_n.vertexUv2s=g.has(2),_n.vertexUv3s=g.has(3),g.clear(),_n}function S(D){const R=[];if(D.shaderID?R.push(D.shaderID):(R.push(D.customVertexShaderID),R.push(D.customFragmentShaderID)),D.defines!==void 0)for(const B in D.defines)R.push(B),R.push(D.defines[B]);return D.isRawShaderMaterial===!1&&(O(R,D),L(R,D),R.push(o.outputColorSpace)),R.push(D.customProgramCacheKey),R.join()}function O(D,R){D.push(R.precision),D.push(R.outputColorSpace),D.push(R.envMapMode),D.push(R.envMapCubeUVHeight),D.push(R.mapUv),D.push(R.alphaMapUv),D.push(R.lightMapUv),D.push(R.aoMapUv),D.push(R.bumpMapUv),D.push(R.normalMapUv),D.push(R.displacementMapUv),D.push(R.emissiveMapUv),D.push(R.metalnessMapUv),D.push(R.roughnessMapUv),D.push(R.anisotropyMapUv),D.push(R.clearcoatMapUv),D.push(R.clearcoatNormalMapUv),D.push(R.clearcoatRoughnessMapUv),D.push(R.iridescenceMapUv),D.push(R.iridescenceThicknessMapUv),D.push(R.sheenColorMapUv),D.push(R.sheenRoughnessMapUv),D.push(R.specularMapUv),D.push(R.specularColorMapUv),D.push(R.specularIntensityMapUv),D.push(R.transmissionMapUv),D.push(R.thicknessMapUv),D.push(R.combine),D.push(R.fogExp2),D.push(R.sizeAttenuation),D.push(R.morphTargetsCount),D.push(R.morphAttributeCount),D.push(R.numDirLights),D.push(R.numPointLights),D.push(R.numSpotLights),D.push(R.numSpotLightMaps),D.push(R.numHemiLights),D.push(R.numRectAreaLights),D.push(R.numDirLightShadows),D.push(R.numPointLightShadows),D.push(R.numSpotLightShadows),D.push(R.numSpotLightShadowsWithMaps),D.push(R.numLightProbes),D.push(R.shadowMapType),D.push(R.toneMapping),D.push(R.numClippingPlanes),D.push(R.numClipIntersection),D.push(R.depthPacking)}function L(D,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),D.push(d.mask)}function U(D){const R=b[D.type];let B;if(R){const ft=Qi[R];B=Oc.clone(ft.uniforms)}else B=D.uniforms;return B}function X(D,R){let B;for(let ft=0,nt=_.length;ft<nt;ft++){const J=_[ft];if(J.cacheKey===R){B=J,++B.usedTimes;break}}return B===void 0&&(B=new z2(o,R,D,f),_.push(B)),B}function G(D){if(--D.usedTimes===0){const R=_.indexOf(D);_[R]=_[_.length-1],_.pop(),D.destroy()}}function P(D){p.remove(D)}function H(){p.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:U,acquireProgram:X,releaseProgram:G,releaseShaderCache:P,programs:_,dispose:H}}function G2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:u,dispose:f}}function V2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ax(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function rx(){const o=[];let e=0;const i=[],s=[],u=[];function f(){e=0,i.length=0,s.length=0,u.length=0}function h(m,x,M,b,w,y){let S=o[e];return S===void 0?(S={id:m.id,object:m,geometry:x,material:M,groupOrder:b,renderOrder:m.renderOrder,z:w,group:y},o[e]=S):(S.id=m.id,S.object=m,S.geometry=x,S.material=M,S.groupOrder=b,S.renderOrder=m.renderOrder,S.z=w,S.group=y),e++,S}function d(m,x,M,b,w,y){const S=h(m,x,M,b,w,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):i.push(S)}function p(m,x,M,b,w,y){const S=h(m,x,M,b,w,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):i.unshift(S)}function g(m,x){i.length>1&&i.sort(m||V2),s.length>1&&s.sort(x||ax),u.length>1&&u.sort(x||ax)}function _(){for(let m=e,x=o.length;m<x;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:u,init:f,push:d,unshift:p,finish:_,sort:g}}function X2(){let o=new WeakMap;function e(s,u){const f=o.get(s);let h;return f===void 0?(h=new rx,o.set(s,[h])):u>=f.length?(h=new rx,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function k2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new lt,color:new ae};break;case"SpotLight":i={position:new lt,direction:new lt,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new lt,color:new ae,distance:0,decay:0};break;case"HemisphereLight":i={direction:new lt,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":i={color:new ae,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[e.id]=i,i}}}function Y2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let q2=0;function W2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function j2(o){const e=new k2,i=Y2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new lt);const u=new lt,f=new on,h=new on;function d(g){let _=0,m=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,b=0,w=0,y=0,S=0,O=0,L=0,U=0,X=0,G=0,P=0;g.sort(W2);for(let D=0,R=g.length;D<R;D++){const B=g[D],ft=B.color,nt=B.intensity,J=B.distance,pt=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)_+=ft.r*nt,m+=ft.g*nt,x+=ft.b*nt;else if(B.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(B.sh.coefficients[Y],nt);P++}else if(B.isDirectionalLight){const Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const rt=B.shadow,j=i.get(B);j.shadowIntensity=rt.intensity,j.shadowBias=rt.bias,j.shadowNormalBias=rt.normalBias,j.shadowRadius=rt.radius,j.shadowMapSize=rt.mapSize,s.directionalShadow[M]=j,s.directionalShadowMap[M]=pt,s.directionalShadowMatrix[M]=B.shadow.matrix,O++}s.directional[M]=Y,M++}else if(B.isSpotLight){const Y=e.get(B);Y.position.setFromMatrixPosition(B.matrixWorld),Y.color.copy(ft).multiplyScalar(nt),Y.distance=J,Y.coneCos=Math.cos(B.angle),Y.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Y.decay=B.decay,s.spot[w]=Y;const rt=B.shadow;if(B.map&&(s.spotLightMap[X]=B.map,X++,rt.updateMatrices(B),B.castShadow&&G++),s.spotLightMatrix[w]=rt.matrix,B.castShadow){const j=i.get(B);j.shadowIntensity=rt.intensity,j.shadowBias=rt.bias,j.shadowNormalBias=rt.normalBias,j.shadowRadius=rt.radius,j.shadowMapSize=rt.mapSize,s.spotShadow[w]=j,s.spotShadowMap[w]=pt,U++}w++}else if(B.isRectAreaLight){const Y=e.get(B);Y.color.copy(ft).multiplyScalar(nt),Y.halfWidth.set(B.width*.5,0,0),Y.halfHeight.set(0,B.height*.5,0),s.rectArea[y]=Y,y++}else if(B.isPointLight){const Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),Y.distance=B.distance,Y.decay=B.decay,B.castShadow){const rt=B.shadow,j=i.get(B);j.shadowIntensity=rt.intensity,j.shadowBias=rt.bias,j.shadowNormalBias=rt.normalBias,j.shadowRadius=rt.radius,j.shadowMapSize=rt.mapSize,j.shadowCameraNear=rt.camera.near,j.shadowCameraFar=rt.camera.far,s.pointShadow[b]=j,s.pointShadowMap[b]=pt,s.pointShadowMatrix[b]=B.shadow.matrix,L++}s.point[b]=Y,b++}else if(B.isHemisphereLight){const Y=e.get(B);Y.skyColor.copy(B.color).multiplyScalar(nt),Y.groundColor.copy(B.groundColor).multiplyScalar(nt),s.hemi[S]=Y,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=m,s.ambient[2]=x;const H=s.hash;(H.directionalLength!==M||H.pointLength!==b||H.spotLength!==w||H.rectAreaLength!==y||H.hemiLength!==S||H.numDirectionalShadows!==O||H.numPointShadows!==L||H.numSpotShadows!==U||H.numSpotMaps!==X||H.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=w,s.rectArea.length=y,s.point.length=b,s.hemi.length=S,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=U+X-G,s.spotLightMap.length=X,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=P,H.directionalLength=M,H.pointLength=b,H.spotLength=w,H.rectAreaLength=y,H.hemiLength=S,H.numDirectionalShadows=O,H.numPointShadows=L,H.numSpotShadows=U,H.numSpotMaps=X,H.numLightProbes=P,s.version=q2++)}function p(g,_){let m=0,x=0,M=0,b=0,w=0;const y=_.matrixWorldInverse;for(let S=0,O=g.length;S<O;S++){const L=g[S];if(L.isDirectionalLight){const U=s.directional[m];U.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),m++}else if(L.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const U=s.rectArea[b];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(y),h.identity(),f.copy(L.matrixWorld),f.premultiply(y),h.extractRotation(f),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),b++}else if(L.isPointLight){const U=s.point[x];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(y),x++}else if(L.isHemisphereLight){const U=s.hemi[w];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(y),w++}}}return{setup:d,setupView:p,state:s}}function sx(o){const e=new j2(o),i=[],s=[];function u(_){g.camera=_,i.length=0,s.length=0}function f(_){i.push(_)}function h(_){s.push(_)}function d(){e.setup(i)}function p(_){e.setupView(i,_)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function Z2(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new sx(o),e.set(u,[d])):f>=h.length?(d=new sx(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const Q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function J2(o,e,i){let s=new Ix;const u=new _e,f=new _e,h=new sn,d=new ET({depthPacking:_E}),p=new TT,g={},_=i.maxTextureSize,m={[mr]:Jn,[Jn]:mr,[ya]:ya},x=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Q2,fragmentShader:K2}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const b=new Bi;b.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Oi(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dx;let S=this.type;this.render=function(G,P,H){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||G.length===0)return;const D=o.getRenderTarget(),R=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),ft=o.state;ft.setBlending(ba),ft.buffers.color.setClear(1,1,1,1),ft.buffers.depth.setTest(!0),ft.setScissorTest(!1);const nt=S!==Sa&&this.type===Sa,J=S===Sa&&this.type!==Sa;for(let pt=0,Y=G.length;pt<Y;pt++){const rt=G[pt],j=rt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;u.copy(j.mapSize);const xt=j.getFrameExtents();if(u.multiply(xt),f.copy(j.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/xt.x),u.x=f.x*xt.x,j.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/xt.y),u.y=f.y*xt.y,j.mapSize.y=f.y)),j.map===null||nt===!0||J===!0){const Tt=this.type!==Sa?{minFilter:Pi,magFilter:Pi}:{};j.map!==null&&j.map.dispose(),j.map=new zi(u.x,u.y,Tt),j.map.texture.name=rt.name+".shadowMap",j.camera.updateProjectionMatrix()}o.setRenderTarget(j.map),o.clear();const Et=j.getViewportCount();for(let Tt=0;Tt<Et;Tt++){const Kt=j.getViewport(Tt);h.set(f.x*Kt.x,f.y*Kt.y,f.x*Kt.z,f.y*Kt.w),ft.viewport(h),j.updateMatrices(rt,Tt),s=j.getFrustum(),U(P,H,j.camera,rt,this.type)}j.isPointLightShadow!==!0&&this.type===Sa&&O(j,H),j.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(D,R,B)};function O(G,P){const H=e.update(w);x.defines.VSM_SAMPLES!==G.blurSamples&&(x.defines.VSM_SAMPLES=G.blurSamples,M.defines.VSM_SAMPLES=G.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new zi(u.x,u.y)),x.uniforms.shadow_pass.value=G.map.texture,x.uniforms.resolution.value=G.mapSize,x.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(P,null,H,x,w,null),M.uniforms.shadow_pass.value=G.mapPass.texture,M.uniforms.resolution.value=G.mapSize,M.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(P,null,H,M,w,null)}function L(G,P,H,D){let R=null;const B=H.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(B!==void 0)R=B;else if(R=H.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const ft=R.uuid,nt=P.uuid;let J=g[ft];J===void 0&&(J={},g[ft]=J);let pt=J[nt];pt===void 0&&(pt=R.clone(),J[nt]=pt,P.addEventListener("dispose",X)),R=pt}if(R.visible=P.visible,R.wireframe=P.wireframe,D===Sa?R.side=P.shadowSide!==null?P.shadowSide:P.side:R.side=P.shadowSide!==null?P.shadowSide:m[P.side],R.alphaMap=P.alphaMap,R.alphaTest=P.alphaTest,R.map=P.map,R.clipShadows=P.clipShadows,R.clippingPlanes=P.clippingPlanes,R.clipIntersection=P.clipIntersection,R.displacementMap=P.displacementMap,R.displacementScale=P.displacementScale,R.displacementBias=P.displacementBias,R.wireframeLinewidth=P.wireframeLinewidth,R.linewidth=P.linewidth,H.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ft=o.properties.get(R);ft.light=H}return R}function U(G,P,H,D,R){if(G.visible===!1)return;if(G.layers.test(P.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&R===Sa)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,G.matrixWorld);const nt=e.update(G),J=G.material;if(Array.isArray(J)){const pt=nt.groups;for(let Y=0,rt=pt.length;Y<rt;Y++){const j=pt[Y],xt=J[j.materialIndex];if(xt&&xt.visible){const Et=L(G,xt,D,R);G.onBeforeShadow(o,G,P,H,nt,Et,j),o.renderBufferDirect(H,null,nt,Et,G,j),G.onAfterShadow(o,G,P,H,nt,Et,j)}}}else if(J.visible){const pt=L(G,J,D,R);G.onBeforeShadow(o,G,P,H,nt,pt,null),o.renderBufferDirect(H,null,nt,pt,G,null),G.onAfterShadow(o,G,P,H,nt,pt,null)}}const ft=G.children;for(let nt=0,J=ft.length;nt<J;nt++)U(ft[nt],P,H,D,R)}function X(G){G.target.removeEventListener("dispose",X);for(const H in g){const D=g[H],R=G.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}const $2={[jd]:Zd,[Qd]:$d,[Kd]:tp,[ao]:Jd,[Zd]:jd,[$d]:Qd,[tp]:Kd,[Jd]:ao};function tR(o,e){function i(){let k=!1;const Gt=new sn;let dt=null;const yt=new sn(0,0,0,0);return{setMask:function(Vt){dt!==Vt&&!k&&(o.colorMask(Vt,Vt,Vt,Vt),dt=Vt)},setLocked:function(Vt){k=Vt},setClear:function(Vt,Xt,fe,Qe,_n){_n===!0&&(Vt*=Qe,Xt*=Qe,fe*=Qe),Gt.set(Vt,Xt,fe,Qe),yt.equals(Gt)===!1&&(o.clearColor(Vt,Xt,fe,Qe),yt.copy(Gt))},reset:function(){k=!1,dt=null,yt.set(-1,0,0,0)}}}function s(){let k=!1,Gt=!1,dt=null,yt=null,Vt=null;return{setReversed:function(Xt){if(Gt!==Xt){const fe=e.get("EXT_clip_control");Gt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT);const Qe=Vt;Vt=null,this.setClear(Qe)}Gt=Xt},getReversed:function(){return Gt},setTest:function(Xt){Xt?et(o.DEPTH_TEST):_t(o.DEPTH_TEST)},setMask:function(Xt){dt!==Xt&&!k&&(o.depthMask(Xt),dt=Xt)},setFunc:function(Xt){if(Gt&&(Xt=$2[Xt]),yt!==Xt){switch(Xt){case jd:o.depthFunc(o.NEVER);break;case Zd:o.depthFunc(o.ALWAYS);break;case Qd:o.depthFunc(o.LESS);break;case ao:o.depthFunc(o.LEQUAL);break;case Kd:o.depthFunc(o.EQUAL);break;case Jd:o.depthFunc(o.GEQUAL);break;case $d:o.depthFunc(o.GREATER);break;case tp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}yt=Xt}},setLocked:function(Xt){k=Xt},setClear:function(Xt){Vt!==Xt&&(Gt&&(Xt=1-Xt),o.clearDepth(Xt),Vt=Xt)},reset:function(){k=!1,dt=null,yt=null,Vt=null,Gt=!1}}}function u(){let k=!1,Gt=null,dt=null,yt=null,Vt=null,Xt=null,fe=null,Qe=null,_n=null;return{setTest:function(Re){k||(Re?et(o.STENCIL_TEST):_t(o.STENCIL_TEST))},setMask:function(Re){Gt!==Re&&!k&&(o.stencilMask(Re),Gt=Re)},setFunc:function(Re,je,xn){(dt!==Re||yt!==je||Vt!==xn)&&(o.stencilFunc(Re,je,xn),dt=Re,yt=je,Vt=xn)},setOp:function(Re,je,xn){(Xt!==Re||fe!==je||Qe!==xn)&&(o.stencilOp(Re,je,xn),Xt=Re,fe=je,Qe=xn)},setLocked:function(Re){k=Re},setClear:function(Re){_n!==Re&&(o.clearStencil(Re),_n=Re)},reset:function(){k=!1,Gt=null,dt=null,yt=null,Vt=null,Xt=null,fe=null,Qe=null,_n=null}}}const f=new i,h=new s,d=new u,p=new WeakMap,g=new WeakMap;let _={},m={},x=new WeakMap,M=[],b=null,w=!1,y=null,S=null,O=null,L=null,U=null,X=null,G=null,P=new ae(0,0,0),H=0,D=!1,R=null,B=null,ft=null,nt=null,J=null;const pt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,rt=0;const j=o.getParameter(o.VERSION);j.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=rt>=1):j.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=rt>=2);let xt=null,Et={};const Tt=o.getParameter(o.SCISSOR_BOX),Kt=o.getParameter(o.VIEWPORT),ne=new sn().fromArray(Tt),T=new sn().fromArray(Kt);function I(k,Gt,dt,yt){const Vt=new Uint8Array(4),Xt=o.createTexture();o.bindTexture(k,Xt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let fe=0;fe<dt;fe++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(Gt,0,o.RGBA,1,1,yt,0,o.RGBA,o.UNSIGNED_BYTE,Vt):o.texImage2D(Gt+fe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Vt);return Xt}const ut={};ut[o.TEXTURE_2D]=I(o.TEXTURE_2D,o.TEXTURE_2D,1),ut[o.TEXTURE_CUBE_MAP]=I(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[o.TEXTURE_2D_ARRAY]=I(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ut[o.TEXTURE_3D]=I(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),et(o.DEPTH_TEST),h.setFunc(ao),Qt(!1),Wt(u_),et(o.CULL_FACE),F(ba);function et(k){_[k]!==!0&&(o.enable(k),_[k]=!0)}function _t(k){_[k]!==!1&&(o.disable(k),_[k]=!1)}function Dt(k,Gt){return m[k]!==Gt?(o.bindFramebuffer(k,Gt),m[k]=Gt,k===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Gt),k===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Gt),!0):!1}function bt(k,Gt){let dt=M,yt=!1;if(k){dt=x.get(Gt),dt===void 0&&(dt=[],x.set(Gt,dt));const Vt=k.textures;if(dt.length!==Vt.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Xt=0,fe=Vt.length;Xt<fe;Xt++)dt[Xt]=o.COLOR_ATTACHMENT0+Xt;dt.length=Vt.length,yt=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,yt=!0);yt&&o.drawBuffers(dt)}function Mt(k){return b!==k?(o.useProgram(k),b=k,!0):!1}const wt={[jr]:o.FUNC_ADD,[YM]:o.FUNC_SUBTRACT,[qM]:o.FUNC_REVERSE_SUBTRACT};wt[WM]=o.MIN,wt[jM]=o.MAX;const qt={[ZM]:o.ZERO,[QM]:o.ONE,[KM]:o.SRC_COLOR,[qd]:o.SRC_ALPHA,[iE]:o.SRC_ALPHA_SATURATE,[eE]:o.DST_COLOR,[$M]:o.DST_ALPHA,[JM]:o.ONE_MINUS_SRC_COLOR,[Wd]:o.ONE_MINUS_SRC_ALPHA,[nE]:o.ONE_MINUS_DST_COLOR,[tE]:o.ONE_MINUS_DST_ALPHA,[aE]:o.CONSTANT_COLOR,[rE]:o.ONE_MINUS_CONSTANT_COLOR,[sE]:o.CONSTANT_ALPHA,[oE]:o.ONE_MINUS_CONSTANT_ALPHA};function F(k,Gt,dt,yt,Vt,Xt,fe,Qe,_n,Re){if(k===ba){w===!0&&(_t(o.BLEND),w=!1);return}if(w===!1&&(et(o.BLEND),w=!0),k!==kM){if(k!==y||Re!==D){if((S!==jr||U!==jr)&&(o.blendEquation(o.FUNC_ADD),S=jr,U=jr),Re)switch(k){case eo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case _l:o.blendFunc(o.ONE,o.ONE);break;case c_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case f_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case eo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case _l:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case c_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case f_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}O=null,L=null,X=null,G=null,P.set(0,0,0),H=0,y=k,D=Re}return}Vt=Vt||Gt,Xt=Xt||dt,fe=fe||yt,(Gt!==S||Vt!==U)&&(o.blendEquationSeparate(wt[Gt],wt[Vt]),S=Gt,U=Vt),(dt!==O||yt!==L||Xt!==X||fe!==G)&&(o.blendFuncSeparate(qt[dt],qt[yt],qt[Xt],qt[fe]),O=dt,L=yt,X=Xt,G=fe),(Qe.equals(P)===!1||_n!==H)&&(o.blendColor(Qe.r,Qe.g,Qe.b,_n),P.copy(Qe),H=_n),y=k,D=!1}function Ae(k,Gt){k.side===ya?_t(o.CULL_FACE):et(o.CULL_FACE);let dt=k.side===Jn;Gt&&(dt=!dt),Qt(dt),k.blending===eo&&k.transparent===!1?F(ba):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),f.setMask(k.colorWrite);const yt=k.stencilWrite;d.setTest(yt),yt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ue(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?et(o.SAMPLE_ALPHA_TO_COVERAGE):_t(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(k){R!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),R=k)}function Wt(k){k!==GM?(et(o.CULL_FACE),k!==B&&(k===u_?o.cullFace(o.BACK):k===VM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):_t(o.CULL_FACE),B=k}function Rt(k){k!==ft&&(Y&&o.lineWidth(k),ft=k)}function ue(k,Gt,dt){k?(et(o.POLYGON_OFFSET_FILL),(nt!==Gt||J!==dt)&&(o.polygonOffset(Gt,dt),nt=Gt,J=dt)):_t(o.POLYGON_OFFSET_FILL)}function kt(k){k?et(o.SCISSOR_TEST):_t(o.SCISSOR_TEST)}function N(k){k===void 0&&(k=o.TEXTURE0+pt-1),xt!==k&&(o.activeTexture(k),xt=k)}function A(k,Gt,dt){dt===void 0&&(xt===null?dt=o.TEXTURE0+pt-1:dt=xt);let yt=Et[dt];yt===void 0&&(yt={type:void 0,texture:void 0},Et[dt]=yt),(yt.type!==k||yt.texture!==Gt)&&(xt!==dt&&(o.activeTexture(dt),xt=dt),o.bindTexture(k,Gt||ut[k]),yt.type=k,yt.texture=Gt)}function at(){const k=Et[xt];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function mt(){try{o.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{o.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{o.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{o.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{o.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{o.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{o.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{o.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{o.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{o.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(k){ne.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),ne.copy(k))}function Ot(k){T.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),T.copy(k))}function oe(k,Gt){let dt=g.get(Gt);dt===void 0&&(dt=new WeakMap,g.set(Gt,dt));let yt=dt.get(k);yt===void 0&&(yt=o.getUniformBlockIndex(Gt,k.name),dt.set(k,yt))}function re(k,Gt){const yt=g.get(Gt).get(k);p.get(Gt)!==yt&&(o.uniformBlockBinding(Gt,yt,k.__bindingPointIndex),p.set(Gt,yt))}function De(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},xt=null,Et={},m={},x=new WeakMap,M=[],b=null,w=!1,y=null,S=null,O=null,L=null,U=null,X=null,G=null,P=new ae(0,0,0),H=0,D=!1,R=null,B=null,ft=null,nt=null,J=null,ne.set(0,0,o.canvas.width,o.canvas.height),T.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:et,disable:_t,bindFramebuffer:Dt,drawBuffers:bt,useProgram:Mt,setBlending:F,setMaterial:Ae,setFlipSided:Qt,setCullFace:Wt,setLineWidth:Rt,setPolygonOffset:ue,setScissorTest:kt,activeTexture:N,bindTexture:A,unbindTexture:at,compressedTexImage2D:mt,compressedTexImage3D:St,texImage2D:$,texImage3D:Bt,updateUBOMapping:oe,uniformBlockBinding:re,texStorage2D:pe,texStorage3D:Ct,texSubImage2D:ht,texSubImage3D:jt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:zt,scissor:Jt,viewport:Ot,reset:De}}function eR(o,e,i,s,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new _e,_=new WeakMap;let m;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,A){return M?new OffscreenCanvas(N,A):Lc("canvas")}function w(N,A,at){let mt=1;const St=kt(N);if((St.width>at||St.height>at)&&(mt=at/Math.max(St.width,St.height)),mt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ht=Math.floor(mt*St.width),jt=Math.floor(mt*St.height);m===void 0&&(m=b(ht,jt));const Pt=A?b(ht,jt):m;return Pt.width=ht,Pt.height=jt,Pt.getContext("2d").drawImage(N,0,0,ht,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+ht+"x"+jt+")."),Pt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),N;return N}function y(N){return N.generateMipmaps}function S(N){o.generateMipmap(N)}function O(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(N,A,at,mt,St=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ht=A;if(A===o.RED&&(at===o.FLOAT&&(ht=o.R32F),at===o.HALF_FLOAT&&(ht=o.R16F),at===o.UNSIGNED_BYTE&&(ht=o.R8)),A===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.R8UI),at===o.UNSIGNED_SHORT&&(ht=o.R16UI),at===o.UNSIGNED_INT&&(ht=o.R32UI),at===o.BYTE&&(ht=o.R8I),at===o.SHORT&&(ht=o.R16I),at===o.INT&&(ht=o.R32I)),A===o.RG&&(at===o.FLOAT&&(ht=o.RG32F),at===o.HALF_FLOAT&&(ht=o.RG16F),at===o.UNSIGNED_BYTE&&(ht=o.RG8)),A===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RG8UI),at===o.UNSIGNED_SHORT&&(ht=o.RG16UI),at===o.UNSIGNED_INT&&(ht=o.RG32UI),at===o.BYTE&&(ht=o.RG8I),at===o.SHORT&&(ht=o.RG16I),at===o.INT&&(ht=o.RG32I)),A===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),at===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),at===o.UNSIGNED_INT&&(ht=o.RGB32UI),at===o.BYTE&&(ht=o.RGB8I),at===o.SHORT&&(ht=o.RGB16I),at===o.INT&&(ht=o.RGB32I)),A===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),at===o.UNSIGNED_INT&&(ht=o.RGBA32UI),at===o.BYTE&&(ht=o.RGBA8I),at===o.SHORT&&(ht=o.RGBA16I),at===o.INT&&(ht=o.RGBA32I)),A===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),A===o.RGBA){const jt=St?Uc:Le.getTransfer(mt);at===o.FLOAT&&(ht=o.RGBA32F),at===o.HALF_FLOAT&&(ht=o.RGBA16F),at===o.UNSIGNED_BYTE&&(ht=jt===Ge?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function U(N,A){let at;return N?A===null||A===Qr||A===oo?at=o.DEPTH24_STENCIL8:A===Ea?at=o.DEPTH32F_STENCIL8:A===xl&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qr||A===oo?at=o.DEPTH_COMPONENT24:A===Ea?at=o.DEPTH_COMPONENT32F:A===xl&&(at=o.DEPTH_COMPONENT16),at}function X(N,A){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Pi&&N.minFilter!==Ni?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function G(N){const A=N.target;A.removeEventListener("dispose",G),H(A),A.isVideoTexture&&_.delete(A)}function P(N){const A=N.target;A.removeEventListener("dispose",P),R(A)}function H(N){const A=s.get(N);if(A.__webglInit===void 0)return;const at=N.source,mt=x.get(at);if(mt){const St=mt[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&D(N),Object.keys(mt).length===0&&x.delete(at)}s.remove(N)}function D(N){const A=s.get(N);o.deleteTexture(A.__webglTexture);const at=N.source,mt=x.get(at);delete mt[A.__cacheKey],h.memory.textures--}function R(N){const A=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(A.__webglFramebuffer[mt]))for(let St=0;St<A.__webglFramebuffer[mt].length;St++)o.deleteFramebuffer(A.__webglFramebuffer[mt][St]);else o.deleteFramebuffer(A.__webglFramebuffer[mt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[mt])}else{if(Array.isArray(A.__webglFramebuffer))for(let mt=0;mt<A.__webglFramebuffer.length;mt++)o.deleteFramebuffer(A.__webglFramebuffer[mt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let mt=0;mt<A.__webglColorRenderbuffer.length;mt++)A.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[mt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const at=N.textures;for(let mt=0,St=at.length;mt<St;mt++){const ht=s.get(at[mt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),h.memory.textures--),s.remove(at[mt])}s.remove(N)}let B=0;function ft(){B=0}function nt(){const N=B;return N>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),B+=1,N}function J(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function pt(N,A){const at=s.get(N);if(N.isVideoTexture&&Rt(N),N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){const mt=N.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{T(at,N,A);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+A)}function Y(N,A){const at=s.get(N);if(N.version>0&&at.__version!==N.version){T(at,N,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+A)}function rt(N,A){const at=s.get(N);if(N.version>0&&at.__version!==N.version){T(at,N,A);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+A)}function j(N,A){const at=s.get(N);if(N.version>0&&at.__version!==N.version){I(at,N,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+A)}const xt={[ip]:o.REPEAT,[Ma]:o.CLAMP_TO_EDGE,[ap]:o.MIRRORED_REPEAT},Et={[Pi]:o.NEAREST,[gE]:o.NEAREST_MIPMAP_NEAREST,[Ku]:o.NEAREST_MIPMAP_LINEAR,[Ni]:o.LINEAR,[gd]:o.LINEAR_MIPMAP_NEAREST,[dr]:o.LINEAR_MIPMAP_LINEAR},Tt={[yE]:o.NEVER,[RE]:o.ALWAYS,[ME]:o.LESS,[Rx]:o.LEQUAL,[EE]:o.EQUAL,[AE]:o.GEQUAL,[TE]:o.GREATER,[bE]:o.NOTEQUAL};function Kt(N,A){if(A.type===Ea&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ni||A.magFilter===gd||A.magFilter===Ku||A.magFilter===dr||A.minFilter===Ni||A.minFilter===gd||A.minFilter===Ku||A.minFilter===dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,xt[A.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,xt[A.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,xt[A.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,Et[A.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,Et[A.minFilter]),A.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Tt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pi||A.minFilter!==Ku&&A.minFilter!==dr||A.type===Ea&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,u.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function ne(N,A){let at=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",G));const mt=A.source;let St=x.get(mt);St===void 0&&(St={},x.set(mt,St));const ht=J(A);if(ht!==N.__cacheKey){St[ht]===void 0&&(St[ht]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),St[ht].usedTimes++;const jt=St[N.__cacheKey];jt!==void 0&&(St[N.__cacheKey].usedTimes--,jt.usedTimes===0&&D(A)),N.__cacheKey=ht,N.__webglTexture=St[ht].texture}return at}function T(N,A,at){let mt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(mt=o.TEXTURE_3D);const St=ne(N,A),ht=A.source;i.bindTexture(mt,N.__webglTexture,o.TEXTURE0+at);const jt=s.get(ht);if(ht.version!==jt.__version||St===!0){i.activeTexture(o.TEXTURE0+at);const Pt=Le.getPrimaries(Le.workingColorSpace),zt=A.colorSpace===hr?null:Le.getPrimaries(A.colorSpace),pe=A.colorSpace===hr||Pt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Ct=w(A.image,!1,u.maxTextureSize);Ct=ue(A,Ct);const $=f.convert(A.format,A.colorSpace),Bt=f.convert(A.type);let Jt=L(A.internalFormat,$,Bt,A.colorSpace,A.isVideoTexture);Kt(mt,A);let Ot;const oe=A.mipmaps,re=A.isVideoTexture!==!0,De=jt.__version===void 0||St===!0,k=ht.dataReady,Gt=X(A,Ct);if(A.isDepthTexture)Jt=U(A.format===lo,A.type),De&&(re?i.texStorage2D(o.TEXTURE_2D,1,Jt,Ct.width,Ct.height):i.texImage2D(o.TEXTURE_2D,0,Jt,Ct.width,Ct.height,0,$,Bt,null));else if(A.isDataTexture)if(oe.length>0){re&&De&&i.texStorage2D(o.TEXTURE_2D,Gt,Jt,oe[0].width,oe[0].height);for(let dt=0,yt=oe.length;dt<yt;dt++)Ot=oe[dt],re?k&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Ot.width,Ot.height,$,Bt,Ot.data):i.texImage2D(o.TEXTURE_2D,dt,Jt,Ot.width,Ot.height,0,$,Bt,Ot.data);A.generateMipmaps=!1}else re?(De&&i.texStorage2D(o.TEXTURE_2D,Gt,Jt,Ct.width,Ct.height),k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ct.width,Ct.height,$,Bt,Ct.data)):i.texImage2D(o.TEXTURE_2D,0,Jt,Ct.width,Ct.height,0,$,Bt,Ct.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){re&&De&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Jt,oe[0].width,oe[0].height,Ct.depth);for(let dt=0,yt=oe.length;dt<yt;dt++)if(Ot=oe[dt],A.format!==Li)if($!==null)if(re){if(k)if(A.layerUpdates.size>0){const Vt=z_(Ot.width,Ot.height,A.format,A.type);for(const Xt of A.layerUpdates){const fe=Ot.data.subarray(Xt*Vt/Ot.data.BYTES_PER_ELEMENT,(Xt+1)*Vt/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,Xt,Ot.width,Ot.height,1,$,fe)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,Ot.width,Ot.height,Ct.depth,$,Ot.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,dt,Jt,Ot.width,Ot.height,Ct.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?k&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,Ot.width,Ot.height,Ct.depth,$,Bt,Ot.data):i.texImage3D(o.TEXTURE_2D_ARRAY,dt,Jt,Ot.width,Ot.height,Ct.depth,0,$,Bt,Ot.data)}else{re&&De&&i.texStorage2D(o.TEXTURE_2D,Gt,Jt,oe[0].width,oe[0].height);for(let dt=0,yt=oe.length;dt<yt;dt++)Ot=oe[dt],A.format!==Li?$!==null?re?k&&i.compressedTexSubImage2D(o.TEXTURE_2D,dt,0,0,Ot.width,Ot.height,$,Ot.data):i.compressedTexImage2D(o.TEXTURE_2D,dt,Jt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?k&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Ot.width,Ot.height,$,Bt,Ot.data):i.texImage2D(o.TEXTURE_2D,dt,Jt,Ot.width,Ot.height,0,$,Bt,Ot.data)}else if(A.isDataArrayTexture)if(re){if(De&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Jt,Ct.width,Ct.height,Ct.depth),k)if(A.layerUpdates.size>0){const dt=z_(Ct.width,Ct.height,A.format,A.type);for(const yt of A.layerUpdates){const Vt=Ct.data.subarray(yt*dt/Ct.data.BYTES_PER_ELEMENT,(yt+1)*dt/Ct.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,Ct.width,Ct.height,1,$,Bt,Vt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,$,Bt,Ct.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Jt,Ct.width,Ct.height,Ct.depth,0,$,Bt,Ct.data);else if(A.isData3DTexture)re?(De&&i.texStorage3D(o.TEXTURE_3D,Gt,Jt,Ct.width,Ct.height,Ct.depth),k&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,$,Bt,Ct.data)):i.texImage3D(o.TEXTURE_3D,0,Jt,Ct.width,Ct.height,Ct.depth,0,$,Bt,Ct.data);else if(A.isFramebufferTexture){if(De)if(re)i.texStorage2D(o.TEXTURE_2D,Gt,Jt,Ct.width,Ct.height);else{let dt=Ct.width,yt=Ct.height;for(let Vt=0;Vt<Gt;Vt++)i.texImage2D(o.TEXTURE_2D,Vt,Jt,dt,yt,0,$,Bt,null),dt>>=1,yt>>=1}}else if(oe.length>0){if(re&&De){const dt=kt(oe[0]);i.texStorage2D(o.TEXTURE_2D,Gt,Jt,dt.width,dt.height)}for(let dt=0,yt=oe.length;dt<yt;dt++)Ot=oe[dt],re?k&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,$,Bt,Ot):i.texImage2D(o.TEXTURE_2D,dt,Jt,$,Bt,Ot);A.generateMipmaps=!1}else if(re){if(De){const dt=kt(Ct);i.texStorage2D(o.TEXTURE_2D,Gt,Jt,dt.width,dt.height)}k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,$,Bt,Ct)}else i.texImage2D(o.TEXTURE_2D,0,Jt,$,Bt,Ct);y(A)&&S(mt),jt.__version=ht.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function I(N,A,at){if(A.image.length!==6)return;const mt=ne(N,A),St=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+at);const ht=s.get(St);if(St.version!==ht.__version||mt===!0){i.activeTexture(o.TEXTURE0+at);const jt=Le.getPrimaries(Le.workingColorSpace),Pt=A.colorSpace===hr?null:Le.getPrimaries(A.colorSpace),zt=A.colorSpace===hr||jt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const pe=A.isCompressedTexture||A.image[0].isCompressedTexture,Ct=A.image[0]&&A.image[0].isDataTexture,$=[];for(let yt=0;yt<6;yt++)!pe&&!Ct?$[yt]=w(A.image[yt],!0,u.maxCubemapSize):$[yt]=Ct?A.image[yt].image:A.image[yt],$[yt]=ue(A,$[yt]);const Bt=$[0],Jt=f.convert(A.format,A.colorSpace),Ot=f.convert(A.type),oe=L(A.internalFormat,Jt,Ot,A.colorSpace),re=A.isVideoTexture!==!0,De=ht.__version===void 0||mt===!0,k=St.dataReady;let Gt=X(A,Bt);Kt(o.TEXTURE_CUBE_MAP,A);let dt;if(pe){re&&De&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,oe,Bt.width,Bt.height);for(let yt=0;yt<6;yt++){dt=$[yt].mipmaps;for(let Vt=0;Vt<dt.length;Vt++){const Xt=dt[Vt];A.format!==Li?Jt!==null?re?k&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,0,0,Xt.width,Xt.height,Jt,Xt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,oe,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,0,0,Xt.width,Xt.height,Jt,Ot,Xt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,oe,Xt.width,Xt.height,0,Jt,Ot,Xt.data)}}}else{if(dt=A.mipmaps,re&&De){dt.length>0&&Gt++;const yt=kt($[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,oe,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Ct){re?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,$[yt].width,$[yt].height,Jt,Ot,$[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,oe,$[yt].width,$[yt].height,0,Jt,Ot,$[yt].data);for(let Vt=0;Vt<dt.length;Vt++){const fe=dt[Vt].image[yt].image;re?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,0,0,fe.width,fe.height,Jt,Ot,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,oe,fe.width,fe.height,0,Jt,Ot,fe.data)}}else{re?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Jt,Ot,$[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,oe,Jt,Ot,$[yt]);for(let Vt=0;Vt<dt.length;Vt++){const Xt=dt[Vt];re?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,0,0,Jt,Ot,Xt.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,oe,Jt,Ot,Xt.image[yt])}}}y(A)&&S(o.TEXTURE_CUBE_MAP),ht.__version=St.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ut(N,A,at,mt,St,ht){const jt=f.convert(at.format,at.colorSpace),Pt=f.convert(at.type),zt=L(at.internalFormat,jt,Pt,at.colorSpace),pe=s.get(A),Ct=s.get(at);if(Ct.__renderTarget=A,!pe.__hasExternalTextures){const $=Math.max(1,A.width>>ht),Bt=Math.max(1,A.height>>ht);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,ht,zt,$,Bt,A.depth,0,jt,Pt,null):i.texImage2D(St,ht,zt,$,Bt,0,jt,Pt,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Wt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,St,Ct.__webglTexture,0,Qt(A)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,St,Ct.__webglTexture,ht),i.bindFramebuffer(o.FRAMEBUFFER,null)}function et(N,A,at){if(o.bindRenderbuffer(o.RENDERBUFFER,N),A.depthBuffer){const mt=A.depthTexture,St=mt&&mt.isDepthTexture?mt.type:null,ht=U(A.stencilBuffer,St),jt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=Qt(A);Wt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Pt,ht,A.width,A.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,ht,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,ht,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,N)}else{const mt=A.textures;for(let St=0;St<mt.length;St++){const ht=mt[St],jt=f.convert(ht.format,ht.colorSpace),Pt=f.convert(ht.type),zt=L(ht.internalFormat,jt,Pt,ht.colorSpace),pe=Qt(A);at&&Wt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,zt,A.width,A.height):Wt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,pe,zt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,zt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function _t(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(A.depthTexture);mt.__renderTarget=A,(!mt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),pt(A.depthTexture,0);const St=mt.__webglTexture,ht=Qt(A);if(A.depthTexture.format===no)Wt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(A.depthTexture.format===lo)Wt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Dt(N){const A=s.get(N),at=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const mt=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),mt){const St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,mt.removeEventListener("dispose",St)};mt.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=mt}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");_t(A.__webglFramebuffer,N)}else if(at){A.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[mt]),A.__webglDepthbuffer[mt]===void 0)A.__webglDepthbuffer[mt]=o.createRenderbuffer(),et(A.__webglDepthbuffer[mt],N,!1);else{const St=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ht)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),et(A.__webglDepthbuffer,N,!1);else{const mt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,St),o.framebufferRenderbuffer(o.FRAMEBUFFER,mt,o.RENDERBUFFER,St)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function bt(N,A,at){const mt=s.get(N);A!==void 0&&ut(mt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&Dt(N)}function Mt(N){const A=N.texture,at=s.get(N),mt=s.get(A);N.addEventListener("dispose",P);const St=N.textures,ht=N.isWebGLCubeRenderTarget===!0,jt=St.length>1;if(jt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=A.version,h.memory.textures++),ht){at.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer[Pt]=[];for(let zt=0;zt<A.mipmaps.length;zt++)at.__webglFramebuffer[Pt][zt]=o.createFramebuffer()}else at.__webglFramebuffer[Pt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)at.__webglFramebuffer[Pt]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Pt=0,zt=St.length;Pt<zt;Pt++){const pe=s.get(St[Pt]);pe.__webglTexture===void 0&&(pe.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&Wt(N)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Pt=0;Pt<St.length;Pt++){const zt=St[Pt];at.__webglColorRenderbuffer[Pt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Pt]);const pe=f.convert(zt.format,zt.colorSpace),Ct=f.convert(zt.type),$=L(zt.internalFormat,pe,Ct,zt.colorSpace,N.isXRRenderTarget===!0),Bt=Qt(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,Bt,$,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,at.__webglColorRenderbuffer[Pt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),et(at.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),Kt(o.TEXTURE_CUBE_MAP,A);for(let Pt=0;Pt<6;Pt++)if(A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)ut(at.__webglFramebuffer[Pt][zt],N,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt);else ut(at.__webglFramebuffer[Pt],N,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);y(A)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Pt=0,zt=St.length;Pt<zt;Pt++){const pe=St[Pt],Ct=s.get(pe);i.bindTexture(o.TEXTURE_2D,Ct.__webglTexture),Kt(o.TEXTURE_2D,pe),ut(at.__webglFramebuffer,N,pe,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,0),y(pe)&&S(o.TEXTURE_2D)}i.unbindTexture()}else{let Pt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Pt,mt.__webglTexture),Kt(Pt,A),A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)ut(at.__webglFramebuffer[zt],N,A,o.COLOR_ATTACHMENT0,Pt,zt);else ut(at.__webglFramebuffer,N,A,o.COLOR_ATTACHMENT0,Pt,0);y(A)&&S(Pt),i.unbindTexture()}N.depthBuffer&&Dt(N)}function wt(N){const A=N.textures;for(let at=0,mt=A.length;at<mt;at++){const St=A[at];if(y(St)){const ht=O(N),jt=s.get(St).__webglTexture;i.bindTexture(ht,jt),S(ht),i.unbindTexture()}}}const qt=[],F=[];function Ae(N){if(N.samples>0){if(Wt(N)===!1){const A=N.textures,at=N.width,mt=N.height;let St=o.COLOR_BUFFER_BIT;const ht=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(N),Pt=A.length>1;if(Pt)for(let zt=0;zt<A.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let zt=0;zt<A.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Pt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[zt]);const pe=s.get(A[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,pe,0)}o.blitFramebuffer(0,0,at,mt,0,0,at,mt,St,o.NEAREST),p===!0&&(qt.length=0,F.length=0,qt.push(o.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(qt.push(ht),F.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,F)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,qt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Pt)for(let zt=0;zt<A.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[zt]);const pe=s.get(A[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,pe,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const A=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function Qt(N){return Math.min(u.maxSamples,N.samples)}function Wt(N){const A=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Rt(N){const A=h.render.frame;_.get(N)!==A&&(_.set(N,A),N.update())}function ue(N,A){const at=N.colorSpace,mt=N.format,St=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||at!==uo&&at!==hr&&(Le.getTransfer(at)===Ge?(mt!==Li||St!==wa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),A}function kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(g.width=N.naturalWidth||N.width,g.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(g.width=N.displayWidth,g.height=N.displayHeight):(g.width=N.width,g.height=N.height),g}this.allocateTextureUnit=nt,this.resetTextureUnits=ft,this.setTexture2D=pt,this.setTexture2DArray=Y,this.setTexture3D=rt,this.setTextureCube=j,this.rebindTextures=bt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Wt}function nR(o,e){function i(s,u=hr){let f;const h=Le.getTransfer(u);if(s===wa)return o.UNSIGNED_BYTE;if(s===Fp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Hp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===xx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===vx)return o.BYTE;if(s===_x)return o.SHORT;if(s===xl)return o.UNSIGNED_SHORT;if(s===Ip)return o.INT;if(s===Qr)return o.UNSIGNED_INT;if(s===Ea)return o.FLOAT;if(s===Aa)return o.HALF_FLOAT;if(s===Sx)return o.ALPHA;if(s===yx)return o.RGB;if(s===Li)return o.RGBA;if(s===Mx)return o.LUMINANCE;if(s===Ex)return o.LUMINANCE_ALPHA;if(s===no)return o.DEPTH_COMPONENT;if(s===lo)return o.DEPTH_STENCIL;if(s===Tx)return o.RED;if(s===Gp)return o.RED_INTEGER;if(s===bx)return o.RG;if(s===Vp)return o.RG_INTEGER;if(s===Xp)return o.RGBA_INTEGER;if(s===Tc||s===bc||s===Ac||s===Rc)if(h===Ge)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Tc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ac)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Rc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Tc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ac)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Rc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===rp||s===sp||s===op||s===lp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===rp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===sp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===op)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===lp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===up||s===cp||s===fp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===up||s===cp)return h===Ge?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===fp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===hp||s===dp||s===pp||s===mp||s===gp||s===vp||s===_p||s===xp||s===Sp||s===yp||s===Mp||s===Ep||s===Tp||s===bp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===hp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===dp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===pp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===mp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===gp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===vp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===_p)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===xp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Sp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===yp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Mp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ep)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Tp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===bp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Cc||s===Ap||s===Rp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Cc)return h===Ge?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ap)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Rp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ax||s===Cp||s===wp||s===Dp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Cc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Cp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===wp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Dp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===oo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const iR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class rR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const u=new qn,f=e.properties.get(u);f.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=u}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new In({vertexShader:iR,fragmentShader:aR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Oi(new Al(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sR extends ho{constructor(e,i){super();const s=this;let u=null,f=1,h=null,d="local-floor",p=1,g=null,_=null,m=null,x=null,M=null,b=null;const w=new rR,y=i.getContextAttributes();let S=null,O=null;const L=[],U=[],X=new _e;let G=null;const P=new yi;P.viewport=new sn;const H=new yi;H.viewport=new sn;const D=[P,H],R=new AT;let B=null,ft=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let I=L[T];return I===void 0&&(I=new zd,L[T]=I),I.getTargetRaySpace()},this.getControllerGrip=function(T){let I=L[T];return I===void 0&&(I=new zd,L[T]=I),I.getGripSpace()},this.getHand=function(T){let I=L[T];return I===void 0&&(I=new zd,L[T]=I),I.getHandSpace()};function nt(T){const I=U.indexOf(T.inputSource);if(I===-1)return;const ut=L[I];ut!==void 0&&(ut.update(T.inputSource,T.frame,g||h),ut.dispatchEvent({type:T.type,data:T.inputSource}))}function J(){u.removeEventListener("select",nt),u.removeEventListener("selectstart",nt),u.removeEventListener("selectend",nt),u.removeEventListener("squeeze",nt),u.removeEventListener("squeezestart",nt),u.removeEventListener("squeezeend",nt),u.removeEventListener("end",J),u.removeEventListener("inputsourceschange",pt);for(let T=0;T<L.length;T++){const I=U[T];I!==null&&(U[T]=null,L[T].disconnect(I))}B=null,ft=null,w.reset(),e.setRenderTarget(S),M=null,x=null,m=null,u=null,O=null,ne.stop(),s.isPresenting=!1,e.setPixelRatio(G),e.setSize(X.width,X.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){f=T,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){d=T,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(T){g=T},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return m},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(T){if(u=T,u!==null){if(S=e.getRenderTarget(),u.addEventListener("select",nt),u.addEventListener("selectstart",nt),u.addEventListener("selectend",nt),u.addEventListener("squeeze",nt),u.addEventListener("squeezestart",nt),u.addEventListener("squeezeend",nt),u.addEventListener("end",J),u.addEventListener("inputsourceschange",pt),y.xrCompatible!==!0&&await i.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(X),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,et=null,_t=null;y.depth&&(_t=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ut=y.stencil?lo:no,et=y.stencil?oo:Qr);const Dt={colorFormat:i.RGBA8,depthFormat:_t,scaleFactor:f};m=new XRWebGLBinding(u,i),x=m.createProjectionLayer(Dt),u.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),O=new zi(x.textureWidth,x.textureHeight,{format:Li,type:wa,depthTexture:new Fx(x.textureWidth,x.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const ut={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,ut),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new zi(M.framebufferWidth,M.framebufferHeight,{format:Li,type:wa,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await u.requestReferenceSpace(d),ne.setContext(u),ne.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function pt(T){for(let I=0;I<T.removed.length;I++){const ut=T.removed[I],et=U.indexOf(ut);et>=0&&(U[et]=null,L[et].disconnect(ut))}for(let I=0;I<T.added.length;I++){const ut=T.added[I];let et=U.indexOf(ut);if(et===-1){for(let Dt=0;Dt<L.length;Dt++)if(Dt>=U.length){U.push(ut),et=Dt;break}else if(U[Dt]===null){U[Dt]=ut,et=Dt;break}if(et===-1)break}const _t=L[et];_t&&_t.connect(ut)}}const Y=new lt,rt=new lt;function j(T,I,ut){Y.setFromMatrixPosition(I.matrixWorld),rt.setFromMatrixPosition(ut.matrixWorld);const et=Y.distanceTo(rt),_t=I.projectionMatrix.elements,Dt=ut.projectionMatrix.elements,bt=_t[14]/(_t[10]-1),Mt=_t[14]/(_t[10]+1),wt=(_t[9]+1)/_t[5],qt=(_t[9]-1)/_t[5],F=(_t[8]-1)/_t[0],Ae=(Dt[8]+1)/Dt[0],Qt=bt*F,Wt=bt*Ae,Rt=et/(-F+Ae),ue=Rt*-F;if(I.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(ue),T.translateZ(Rt),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),_t[10]===-1)T.projectionMatrix.copy(I.projectionMatrix),T.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{const kt=bt+Rt,N=Mt+Rt,A=Qt-ue,at=Wt+(et-ue),mt=wt*Mt/N*kt,St=qt*Mt/N*kt;T.projectionMatrix.makePerspective(A,at,mt,St,kt,N),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}}function xt(T,I){I===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(I.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(u===null)return;let I=T.near,ut=T.far;w.texture!==null&&(w.depthNear>0&&(I=w.depthNear),w.depthFar>0&&(ut=w.depthFar)),R.near=H.near=P.near=I,R.far=H.far=P.far=ut,(B!==R.near||ft!==R.far)&&(u.updateRenderState({depthNear:R.near,depthFar:R.far}),B=R.near,ft=R.far),P.layers.mask=T.layers.mask|2,H.layers.mask=T.layers.mask|4,R.layers.mask=P.layers.mask|H.layers.mask;const et=T.parent,_t=R.cameras;xt(R,et);for(let Dt=0;Dt<_t.length;Dt++)xt(_t[Dt],et);_t.length===2?j(R,P,H):R.projectionMatrix.copy(P.projectionMatrix),Et(T,R,et)};function Et(T,I,ut){ut===null?T.matrix.copy(I.matrixWorld):(T.matrix.copy(ut.matrixWorld),T.matrix.invert(),T.matrix.multiply(I.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(I.projectionMatrix),T.projectionMatrixInverse.copy(I.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Sl*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(T){p=T,x!==null&&(x.fixedFoveation=T),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=T)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(R)};let Tt=null;function Kt(T,I){if(_=I.getViewerPose(g||h),b=I,_!==null){const ut=_.views;M!==null&&(e.setRenderTargetFramebuffer(O,M.framebuffer),e.setRenderTarget(O));let et=!1;ut.length!==R.cameras.length&&(R.cameras.length=0,et=!0);for(let bt=0;bt<ut.length;bt++){const Mt=ut[bt];let wt=null;if(M!==null)wt=M.getViewport(Mt);else{const F=m.getViewSubImage(x,Mt);wt=F.viewport,bt===0&&(e.setRenderTargetTextures(O,F.colorTexture,x.ignoreDepthValues?void 0:F.depthStencilTexture),e.setRenderTarget(O))}let qt=D[bt];qt===void 0&&(qt=new yi,qt.layers.enable(bt),qt.viewport=new sn,D[bt]=qt),qt.matrix.fromArray(Mt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Mt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(wt.x,wt.y,wt.width,wt.height),bt===0&&(R.matrix.copy(qt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),et===!0&&R.cameras.push(qt)}const _t=u.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&m){const bt=m.getDepthInformation(ut[0]);bt&&bt.isValid&&bt.texture&&w.init(e,bt,u.renderState)}}for(let ut=0;ut<L.length;ut++){const et=U[ut],_t=L[ut];et!==null&&_t!==void 0&&_t.update(et,I,g||h)}Tt&&Tt(T,I),I.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:I}),b=null}const ne=new Gx;ne.setAnimationLoop(Kt),this.setAnimationLoop=function(T){Tt=T},this.dispose=function(){}}}const kr=new Da,oR=new on;function lR(o,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,Px(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,O,L,U){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),m(y,S)):S.isMeshPhongMaterial?(f(y,S),_(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,U)):S.isMeshMatcapMaterial?(f(y,S),b(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),w(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(h(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?p(y,S,O,L):S.isSpriteMaterial?g(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Jn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Jn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const O=e.get(S),L=O.envMap,U=O.envMapRotation;L&&(y.envMap.value=L,kr.copy(U),kr.x*=-1,kr.y*=-1,kr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),y.envMapRotation.value.setFromMatrix4(oR.makeRotationFromEuler(kr)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function p(y,S,O,L){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*O,y.scale.value=L*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function g(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function _(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function m(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,O){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Jn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=O.texture,y.transmissionSamplerSize.value.set(O.width,O.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,S){S.matcap&&(y.matcap.value=S.matcap)}function w(y,S){const O=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(O.matrixWorld),y.nearDistance.value=O.shadow.camera.near,y.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function uR(o,e,i,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,L){const U=L.program;s.uniformBlockBinding(O,U)}function g(O,L){let U=u[O.id];U===void 0&&(b(O),U=_(O),u[O.id]=U,O.addEventListener("dispose",y));const X=L.program;s.updateUBOMapping(O,X);const G=e.render.frame;f[O.id]!==G&&(x(O),f[O.id]=G)}function _(O){const L=m();O.__bindingPointIndex=L;const U=o.createBuffer(),X=O.__size,G=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,X,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,U),U}function m(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const L=u[O.id],U=O.uniforms,X=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let G=0,P=U.length;G<P;G++){const H=Array.isArray(U[G])?U[G]:[U[G]];for(let D=0,R=H.length;D<R;D++){const B=H[D];if(M(B,G,D,X)===!0){const ft=B.__offset,nt=Array.isArray(B.value)?B.value:[B.value];let J=0;for(let pt=0;pt<nt.length;pt++){const Y=nt[pt],rt=w(Y);typeof Y=="number"||typeof Y=="boolean"?(B.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,ft+J,B.__data)):Y.isMatrix3?(B.__data[0]=Y.elements[0],B.__data[1]=Y.elements[1],B.__data[2]=Y.elements[2],B.__data[3]=0,B.__data[4]=Y.elements[3],B.__data[5]=Y.elements[4],B.__data[6]=Y.elements[5],B.__data[7]=0,B.__data[8]=Y.elements[6],B.__data[9]=Y.elements[7],B.__data[10]=Y.elements[8],B.__data[11]=0):(Y.toArray(B.__data,J),J+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ft,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(O,L,U,X){const G=O.value,P=L+"_"+U;if(X[P]===void 0)return typeof G=="number"||typeof G=="boolean"?X[P]=G:X[P]=G.clone(),!0;{const H=X[P];if(typeof G=="number"||typeof G=="boolean"){if(H!==G)return X[P]=G,!0}else if(H.equals(G)===!1)return H.copy(G),!0}return!1}function b(O){const L=O.uniforms;let U=0;const X=16;for(let P=0,H=L.length;P<H;P++){const D=Array.isArray(L[P])?L[P]:[L[P]];for(let R=0,B=D.length;R<B;R++){const ft=D[R],nt=Array.isArray(ft.value)?ft.value:[ft.value];for(let J=0,pt=nt.length;J<pt;J++){const Y=nt[J],rt=w(Y),j=U%X,xt=j%rt.boundary,Et=j+xt;U+=xt,Et!==0&&X-Et<rt.storage&&(U+=X-Et),ft.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),ft.__offset=U,U+=rt.storage}}}const G=U%X;return G>0&&(U+=X-G),O.__size=U,O.__cache={},this}function w(O){const L={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(L.boundary=4,L.storage=4):O.isVector2?(L.boundary=8,L.storage=8):O.isVector3||O.isColor?(L.boundary=16,L.storage=12):O.isVector4?(L.boundary=16,L.storage=16):O.isMatrix3?(L.boundary=48,L.storage=48):O.isMatrix4?(L.boundary=64,L.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),L}function y(O){const L=O.target;L.removeEventListener("dispose",y);const U=h.indexOf(L.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(u[L.id]),delete u[L.id],delete f[L.id]}function S(){for(const O in u)o.deleteBuffer(u[O]);h=[],u={},f={}}return{bind:p,update:g,dispose:S}}class cR{constructor(e={}){const{canvas:i=kE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),w=new Int32Array(4);let y=null,S=null;const O=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=pr,this.toneMappingExposure=1;const U=this;let X=!1,G=0,P=0,H=null,D=-1,R=null;const B=new sn,ft=new sn;let nt=null;const J=new ae(0);let pt=0,Y=i.width,rt=i.height,j=1,xt=null,Et=null;const Tt=new sn(0,0,Y,rt),Kt=new sn(0,0,Y,rt);let ne=!1;const T=new Ix;let I=!1,ut=!1;this.transmissionResolutionScale=1;const et=new on,_t=new on,Dt=new lt,bt=new sn,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function qt(){return H===null?j:1}let F=s;function Ae(C,Q){return i.getContext(C,Q)}try{const C={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Bp}`),i.addEventListener("webglcontextlost",yt,!1),i.addEventListener("webglcontextrestored",Vt,!1),i.addEventListener("webglcontextcreationerror",Xt,!1),F===null){const Q="webgl2";if(F=Ae(Q,C),F===null)throw Ae(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Qt,Wt,Rt,ue,kt,N,A,at,mt,St,ht,jt,Pt,zt,pe,Ct,$,Bt,Jt,Ot,oe,re,De,k;function Gt(){Qt=new SA(F),Qt.init(),re=new nR(F,Qt),Wt=new dA(F,Qt,e,re),Rt=new tR(F,Qt),Wt.reverseDepthBuffer&&x&&Rt.buffers.depth.setReversed(!0),ue=new EA(F),kt=new G2,N=new eR(F,Qt,Rt,kt,Wt,re,ue),A=new mA(U),at=new xA(U),mt=new wT(F),De=new fA(F,mt),St=new yA(F,mt,ue,De),ht=new bA(F,St,mt,ue),Jt=new TA(F,Wt,N),Ct=new pA(kt),jt=new H2(U,A,at,Qt,Wt,De,Ct),Pt=new lR(U,kt),zt=new X2,pe=new Z2(Qt),Bt=new cA(U,A,at,Rt,ht,M,p),$=new J2(U,ht,Wt),k=new uR(F,ue,Wt,Rt),Ot=new hA(F,Qt,ue),oe=new MA(F,Qt,ue),ue.programs=jt.programs,U.capabilities=Wt,U.extensions=Qt,U.properties=kt,U.renderLists=zt,U.shadowMap=$,U.state=Rt,U.info=ue}Gt();const dt=new sR(U,F);this.xr=dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=Qt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Qt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize(Y,rt,!1))},this.getSize=function(C){return C.set(Y,rt)},this.setSize=function(C,Q,ot=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=C,rt=Q,i.width=Math.floor(C*j),i.height=Math.floor(Q*j),ot===!0&&(i.style.width=C+"px",i.style.height=Q+"px"),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(Y*j,rt*j).floor()},this.setDrawingBufferSize=function(C,Q,ot){Y=C,rt=Q,j=ot,i.width=Math.floor(C*ot),i.height=Math.floor(Q*ot),this.setViewport(0,0,C,Q)},this.getCurrentViewport=function(C){return C.copy(B)},this.getViewport=function(C){return C.copy(Tt)},this.setViewport=function(C,Q,ot,ct){C.isVector4?Tt.set(C.x,C.y,C.z,C.w):Tt.set(C,Q,ot,ct),Rt.viewport(B.copy(Tt).multiplyScalar(j).round())},this.getScissor=function(C){return C.copy(Kt)},this.setScissor=function(C,Q,ot,ct){C.isVector4?Kt.set(C.x,C.y,C.z,C.w):Kt.set(C,Q,ot,ct),Rt.scissor(ft.copy(Kt).multiplyScalar(j).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(C){Rt.setScissorTest(ne=C)},this.setOpaqueSort=function(C){xt=C},this.setTransparentSort=function(C){Et=C},this.getClearColor=function(C){return C.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(C=!0,Q=!0,ot=!0){let ct=0;if(C){let K=!1;if(H!==null){const At=H.texture.format;K=At===Xp||At===Vp||At===Gp}if(K){const At=H.texture.type,Nt=At===wa||At===Qr||At===xl||At===oo||At===Fp||At===Hp,Ut=Bt.getClearColor(),It=Bt.getClearAlpha(),ie=Ut.r,le=Ut.g,ee=Ut.b;Nt?(b[0]=ie,b[1]=le,b[2]=ee,b[3]=It,F.clearBufferuiv(F.COLOR,0,b)):(w[0]=ie,w[1]=le,w[2]=ee,w[3]=It,F.clearBufferiv(F.COLOR,0,w))}else ct|=F.COLOR_BUFFER_BIT}Q&&(ct|=F.DEPTH_BUFFER_BIT),ot&&(ct|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",yt,!1),i.removeEventListener("webglcontextrestored",Vt,!1),i.removeEventListener("webglcontextcreationerror",Xt,!1),Bt.dispose(),zt.dispose(),pe.dispose(),kt.dispose(),A.dispose(),at.dispose(),ht.dispose(),De.dispose(),k.dispose(),jt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ln),dt.removeEventListener("sessionend",Cl),Ki.stop()};function yt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;const C=ue.autoReset,Q=$.enabled,ot=$.autoUpdate,ct=$.needsUpdate,K=$.type;Gt(),ue.autoReset=C,$.enabled=Q,$.autoUpdate=ot,$.needsUpdate=ct,$.type=K}function Xt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function fe(C){const Q=C.target;Q.removeEventListener("dispose",fe),Qe(Q)}function Qe(C){_n(C),kt.remove(C)}function _n(C){const Q=kt.get(C).programs;Q!==void 0&&(Q.forEach(function(ot){jt.releaseProgram(ot)}),C.isShaderMaterial&&jt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,ot,ct,K,At){Q===null&&(Q=Mt);const Nt=K.isMesh&&K.matrixWorld.determinant()<0,Ut=Bc(C,Q,ot,ct,K);Rt.setMaterial(ct,Nt);let It=ot.index,ie=1;if(ct.wireframe===!0){if(It=St.getWireframeAttribute(ot),It===void 0)return;ie=2}const le=ot.drawRange,ee=ot.attributes.position;let Ce=le.start*ie,Ue=(le.start+le.count)*ie;At!==null&&(Ce=Math.max(Ce,At.start*ie),Ue=Math.min(Ue,(At.start+At.count)*ie)),It!==null?(Ce=Math.max(Ce,0),Ue=Math.min(Ue,It.count)):ee!=null&&(Ce=Math.max(Ce,0),Ue=Math.min(Ue,ee.count));const Ye=Ue-Ce;if(Ye<0||Ye===1/0)return;De.setup(K,ct,Ut,ot,It);let Ve,xe=Ot;if(It!==null&&(Ve=mt.get(It),xe=oe,xe.setIndex(Ve)),K.isMesh)ct.wireframe===!0?(Rt.setLineWidth(ct.wireframeLinewidth*qt()),xe.setMode(F.LINES)):xe.setMode(F.TRIANGLES);else if(K.isLine){let $t=ct.linewidth;$t===void 0&&($t=1),Rt.setLineWidth($t*qt()),K.isLineSegments?xe.setMode(F.LINES):K.isLineLoop?xe.setMode(F.LINE_LOOP):xe.setMode(F.LINE_STRIP)}else K.isPoints?xe.setMode(F.POINTS):K.isSprite&&xe.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))xe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const $t=K._multiDrawStarts,Ke=K._multiDrawCounts,Me=K._multiDrawCount,Sn=It?mt.get(It).bytesPerElement:1,Ze=kt.get(ct).currentProgram.getUniforms();for(let On=0;On<Me;On++)Ze.setValue(F,"_gl_DrawID",On),xe.render($t[On]/Sn,Ke[On])}else if(K.isInstancedMesh)xe.renderInstances(Ce,Ye,K.count);else if(ot.isInstancedBufferGeometry){const $t=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ke=Math.min(ot.instanceCount,$t);xe.renderInstances(Ce,Ye,Ke)}else xe.render(Ce,Ye)};function Re(C,Q,ot){C.transparent===!0&&C.side===ya&&C.forceSinglePass===!1?(C.side=Jn,C.needsUpdate=!0,$i(C,Q,ot),C.side=mr,C.needsUpdate=!0,$i(C,Q,ot),C.side=ya):$i(C,Q,ot)}this.compile=function(C,Q,ot=null){ot===null&&(ot=C),S=pe.get(ot),S.init(Q),L.push(S),ot.traverseVisible(function(K){K.isLight&&K.layers.test(Q.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),C!==ot&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Q.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights();const ct=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const At=K.material;if(At)if(Array.isArray(At))for(let Nt=0;Nt<At.length;Nt++){const Ut=At[Nt];Re(Ut,ot,K),ct.add(Ut)}else Re(At,ot,K),ct.add(At)}),S=L.pop(),ct},this.compileAsync=function(C,Q,ot=null){const ct=this.compile(C,Q,ot);return new Promise(K=>{function At(){if(ct.forEach(function(Nt){kt.get(Nt).currentProgram.isReady()&&ct.delete(Nt)}),ct.size===0){K(C);return}setTimeout(At,10)}Qt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let je=null;function xn(C){je&&je(C)}function Ln(){Ki.stop()}function Cl(){Ki.start()}const Ki=new Gx;Ki.setAnimationLoop(xn),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(C){je=C,dt.setAnimationLoop(C),C===null?Ki.stop():Ki.start()},dt.addEventListener("sessionstart",Ln),dt.addEventListener("sessionend",Cl),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(Q),Q=dt.getCamera()),C.isScene===!0&&C.onBeforeRender(U,C,Q,H),S=pe.get(C,L.length),S.init(Q),L.push(S),_t.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),T.setFromProjectionMatrix(_t),ut=this.localClippingEnabled,I=Ct.init(this.clippingPlanes,ut),y=zt.get(C,O.length),y.init(),O.push(y),dt.enabled===!0&&dt.isPresenting===!0){const At=U.xr.getDepthSensingMesh();At!==null&&go(At,Q,-1/0,U.sortObjects)}go(C,Q,0,U.sortObjects),y.finish(),U.sortObjects===!0&&y.sort(xt,Et),wt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,wt&&Bt.addToRenderList(y,C),this.info.render.frame++,I===!0&&Ct.beginShadows();const ot=S.state.shadowsArray;$.render(ot,C,Q),I===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=y.opaque,K=y.transmissive;if(S.setupLights(),Q.isArrayCamera){const At=Q.cameras;if(K.length>0)for(let Nt=0,Ut=At.length;Nt<Ut;Nt++){const It=At[Nt];vr(ct,K,C,It)}wt&&Bt.render(C);for(let Nt=0,Ut=At.length;Nt<Ut;Nt++){const It=At[Nt];gr(y,C,It,It.viewport)}}else K.length>0&&vr(ct,K,C,Q),wt&&Bt.render(C),gr(y,C,Q);H!==null&&P===0&&(N.updateMultisampleRenderTarget(H),N.updateRenderTargetMipmap(H)),C.isScene===!0&&C.onAfterRender(U,C,Q),De.resetDefaultState(),D=-1,R=null,L.pop(),L.length>0?(S=L[L.length-1],I===!0&&Ct.setGlobalState(U.clippingPlanes,S.state.camera)):S=null,O.pop(),O.length>0?y=O[O.length-1]:y=null};function go(C,Q,ot,ct){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||T.intersectsSprite(C)){ct&&bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_t);const Nt=ht.update(C),Ut=C.material;Ut.visible&&y.push(C,Nt,Ut,ot,bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||T.intersectsObject(C))){const Nt=ht.update(C),Ut=C.material;if(ct&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),bt.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),bt.copy(Nt.boundingSphere.center)),bt.applyMatrix4(C.matrixWorld).applyMatrix4(_t)),Array.isArray(Ut)){const It=Nt.groups;for(let ie=0,le=It.length;ie<le;ie++){const ee=It[ie],Ce=Ut[ee.materialIndex];Ce&&Ce.visible&&y.push(C,Nt,Ce,ot,bt.z,ee)}}else Ut.visible&&y.push(C,Nt,Ut,ot,bt.z,null)}}const At=C.children;for(let Nt=0,Ut=At.length;Nt<Ut;Nt++)go(At[Nt],Q,ot,ct)}function gr(C,Q,ot,ct){const K=C.opaque,At=C.transmissive,Nt=C.transparent;S.setupLightsView(ot),I===!0&&Ct.setGlobalState(U.clippingPlanes,ot),ct&&Rt.viewport(B.copy(ct)),K.length>0&&Ji(K,Q,ot),At.length>0&&Ji(At,Q,ot),Nt.length>0&&Ji(Nt,Q,ot),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function vr(C,Q,ot,ct){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[ct.id]===void 0&&(S.state.transmissionRenderTarget[ct.id]=new zi(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Aa:wa,minFilter:dr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const At=S.state.transmissionRenderTarget[ct.id],Nt=ct.viewport||B;At.setSize(Nt.z*U.transmissionResolutionScale,Nt.w*U.transmissionResolutionScale);const Ut=U.getRenderTarget();U.setRenderTarget(At),U.getClearColor(J),pt=U.getClearAlpha(),pt<1&&U.setClearColor(16777215,.5),U.clear(),wt&&Bt.render(ot);const It=U.toneMapping;U.toneMapping=pr;const ie=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),S.setupLightsView(ct),I===!0&&Ct.setGlobalState(U.clippingPlanes,ct),Ji(C,ot,ct),N.updateMultisampleRenderTarget(At),N.updateRenderTargetMipmap(At),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ee=0,Ce=Q.length;ee<Ce;ee++){const Ue=Q[ee],Ye=Ue.object,Ve=Ue.geometry,xe=Ue.material,$t=Ue.group;if(xe.side===ya&&Ye.layers.test(ct.layers)){const Ke=xe.side;xe.side=Jn,xe.needsUpdate=!0,Ii(Ye,ot,ct,Ve,xe,$t),xe.side=Ke,xe.needsUpdate=!0,le=!0}}le===!0&&(N.updateMultisampleRenderTarget(At),N.updateRenderTargetMipmap(At))}U.setRenderTarget(Ut),U.setClearColor(J,pt),ie!==void 0&&(ct.viewport=ie),U.toneMapping=It}function Ji(C,Q,ot){const ct=Q.isScene===!0?Q.overrideMaterial:null;for(let K=0,At=C.length;K<At;K++){const Nt=C[K],Ut=Nt.object,It=Nt.geometry,ie=ct===null?Nt.material:ct,le=Nt.group;Ut.layers.test(ot.layers)&&Ii(Ut,Q,ot,It,ie,le)}}function Ii(C,Q,ot,ct,K,At){C.onBeforeRender(U,Q,ot,ct,K,At),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(U,Q,ot,ct,C,At),K.transparent===!0&&K.side===ya&&K.forceSinglePass===!1?(K.side=Jn,K.needsUpdate=!0,U.renderBufferDirect(ot,Q,ct,K,C,At),K.side=mr,K.needsUpdate=!0,U.renderBufferDirect(ot,Q,ct,K,C,At),K.side=ya):U.renderBufferDirect(ot,Q,ct,K,C,At),C.onAfterRender(U,Q,ot,ct,K,At)}function $i(C,Q,ot){Q.isScene!==!0&&(Q=Mt);const ct=kt.get(C),K=S.state.lights,At=S.state.shadowsArray,Nt=K.state.version,Ut=jt.getParameters(C,K.state,At,Q,ot),It=jt.getProgramCacheKey(Ut);let ie=ct.programs;ct.environment=C.isMeshStandardMaterial?Q.environment:null,ct.fog=Q.fog,ct.envMap=(C.isMeshStandardMaterial?at:A).get(C.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&C.envMap===null?Q.environmentRotation:C.envMapRotation,ie===void 0&&(C.addEventListener("dispose",fe),ie=new Map,ct.programs=ie);let le=ie.get(It);if(le!==void 0){if(ct.currentProgram===le&&ct.lightsStateVersion===Nt)return vo(C,Ut),le}else Ut.uniforms=jt.getUniforms(C),C.onBeforeCompile(Ut,U),le=jt.acquireProgram(Ut,It),ie.set(It,le),ct.uniforms=Ut.uniforms;const ee=ct.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ee.clippingPlanes=Ct.uniform),vo(C,Ut),ct.needsLights=_o(C),ct.lightsStateVersion=Nt,ct.needsLights&&(ee.ambientLightColor.value=K.state.ambient,ee.lightProbe.value=K.state.probe,ee.directionalLights.value=K.state.directional,ee.directionalLightShadows.value=K.state.directionalShadow,ee.spotLights.value=K.state.spot,ee.spotLightShadows.value=K.state.spotShadow,ee.rectAreaLights.value=K.state.rectArea,ee.ltc_1.value=K.state.rectAreaLTC1,ee.ltc_2.value=K.state.rectAreaLTC2,ee.pointLights.value=K.state.point,ee.pointLightShadows.value=K.state.pointShadow,ee.hemisphereLights.value=K.state.hemi,ee.directionalShadowMap.value=K.state.directionalShadowMap,ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ee.spotShadowMap.value=K.state.spotShadowMap,ee.spotLightMatrix.value=K.state.spotLightMatrix,ee.spotLightMap.value=K.state.spotLightMap,ee.pointShadowMap.value=K.state.pointShadowMap,ee.pointShadowMatrix.value=K.state.pointShadowMatrix),ct.currentProgram=le,ct.uniformsList=null,le}function Ua(C){if(C.uniformsList===null){const Q=C.currentProgram.getUniforms();C.uniformsList=wc.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function vo(C,Q){const ot=kt.get(C);ot.outputColorSpace=Q.outputColorSpace,ot.batching=Q.batching,ot.batchingColor=Q.batchingColor,ot.instancing=Q.instancing,ot.instancingColor=Q.instancingColor,ot.instancingMorph=Q.instancingMorph,ot.skinning=Q.skinning,ot.morphTargets=Q.morphTargets,ot.morphNormals=Q.morphNormals,ot.morphColors=Q.morphColors,ot.morphTargetsCount=Q.morphTargetsCount,ot.numClippingPlanes=Q.numClippingPlanes,ot.numIntersection=Q.numClipIntersection,ot.vertexAlphas=Q.vertexAlphas,ot.vertexTangents=Q.vertexTangents,ot.toneMapping=Q.toneMapping}function Bc(C,Q,ot,ct,K){Q.isScene!==!0&&(Q=Mt),N.resetTextureUnits();const At=Q.fog,Nt=ct.isMeshStandardMaterial?Q.environment:null,Ut=H===null?U.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:uo,It=(ct.isMeshStandardMaterial?at:A).get(ct.envMap||Nt),ie=ct.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,le=!!ot.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),ee=!!ot.morphAttributes.position,Ce=!!ot.morphAttributes.normal,Ue=!!ot.morphAttributes.color;let Ye=pr;ct.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ye=U.toneMapping);const Ve=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,xe=Ve!==void 0?Ve.length:0,$t=kt.get(ct),Ke=S.state.lights;if(I===!0&&(ut===!0||C!==R)){const bn=C===R&&ct.id===D;Ct.setState(ct,C,bn)}let Me=!1;ct.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ke.state.version||$t.outputColorSpace!==Ut||K.isBatchedMesh&&$t.batching===!1||!K.isBatchedMesh&&$t.batching===!0||K.isBatchedMesh&&$t.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&$t.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&$t.instancing===!1||!K.isInstancedMesh&&$t.instancing===!0||K.isSkinnedMesh&&$t.skinning===!1||!K.isSkinnedMesh&&$t.skinning===!0||K.isInstancedMesh&&$t.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&$t.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&$t.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&$t.instancingMorph===!1&&K.morphTexture!==null||$t.envMap!==It||ct.fog===!0&&$t.fog!==At||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Ct.numPlanes||$t.numIntersection!==Ct.numIntersection)||$t.vertexAlphas!==ie||$t.vertexTangents!==le||$t.morphTargets!==ee||$t.morphNormals!==Ce||$t.morphColors!==Ue||$t.toneMapping!==Ye||$t.morphTargetsCount!==xe)&&(Me=!0):(Me=!0,$t.__version=ct.version);let Sn=$t.currentProgram;Me===!0&&(Sn=$i(ct,Q,K));let Ze=!1,On=!1,Na=!1;const Xe=Sn.getUniforms(),ln=$t.uniforms;if(Rt.useProgram(Sn.program)&&(Ze=!0,On=!0,Na=!0),ct.id!==D&&(D=ct.id,On=!0),Ze||R!==C){Rt.buffers.depth.getReversed()?(et.copy(C.projectionMatrix),qE(et),WE(et),Xe.setValue(F,"projectionMatrix",et)):Xe.setValue(F,"projectionMatrix",C.projectionMatrix),Xe.setValue(F,"viewMatrix",C.matrixWorldInverse);const An=Xe.map.cameraPosition;An!==void 0&&An.setValue(F,Dt.setFromMatrixPosition(C.matrixWorld)),Wt.logarithmicDepthBuffer&&Xe.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Xe.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,On=!0,Na=!0)}if(K.isSkinnedMesh){Xe.setOptional(F,K,"bindMatrix"),Xe.setOptional(F,K,"bindMatrixInverse");const bn=K.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Xe.setValue(F,"boneTexture",bn.boneTexture,N))}K.isBatchedMesh&&(Xe.setOptional(F,K,"batchingTexture"),Xe.setValue(F,"batchingTexture",K._matricesTexture,N),Xe.setOptional(F,K,"batchingIdTexture"),Xe.setValue(F,"batchingIdTexture",K._indirectTexture,N),Xe.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&Xe.setValue(F,"batchingColorTexture",K._colorsTexture,N));const pn=ot.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Jt.update(K,ot,Sn),(On||$t.receiveShadow!==K.receiveShadow)&&($t.receiveShadow=K.receiveShadow,Xe.setValue(F,"receiveShadow",K.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(ln.envMap.value=It,ln.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Q.environment!==null&&(ln.envMapIntensity.value=Q.environmentIntensity),On&&(Xe.setValue(F,"toneMappingExposure",U.toneMappingExposure),$t.needsLights&&wl(ln,Na),At&&ct.fog===!0&&Pt.refreshFogUniforms(ln,At),Pt.refreshMaterialUniforms(ln,ct,j,rt,S.state.transmissionRenderTarget[C.id]),wc.upload(F,Ua($t),ln,N)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(wc.upload(F,Ua($t),ln,N),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Xe.setValue(F,"center",K.center),Xe.setValue(F,"modelViewMatrix",K.modelViewMatrix),Xe.setValue(F,"normalMatrix",K.normalMatrix),Xe.setValue(F,"modelMatrix",K.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const bn=ct.uniformsGroups;for(let An=0,Kr=bn.length;An<Kr;An++){const ta=bn[An];k.update(ta,Sn),k.bind(ta,Sn)}}return Sn}function wl(C,Q){C.ambientLightColor.needsUpdate=Q,C.lightProbe.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function _o(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,Q,ot){kt.get(C.texture).__webglTexture=Q,kt.get(C.depthTexture).__webglTexture=ot;const ct=kt.get(C);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=ot===void 0,ct.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Q){const ot=kt.get(C);ot.__webglFramebuffer=Q,ot.__useDefaultFramebuffer=Q===void 0};const _r=F.createFramebuffer();this.setRenderTarget=function(C,Q=0,ot=0){H=C,G=Q,P=ot;let ct=!0,K=null,At=!1,Nt=!1;if(C){const It=kt.get(C);if(It.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(F.FRAMEBUFFER,null),ct=!1;else if(It.__webglFramebuffer===void 0)N.setupRenderTarget(C);else if(It.__hasExternalTextures)N.rebindTextures(C,kt.get(C.texture).__webglTexture,kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ee=C.depthTexture;if(It.__boundDepthTexture!==ee){if(ee!==null&&kt.has(ee)&&(C.width!==ee.image.width||C.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(C)}}const ie=C.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Nt=!0);const le=kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(le[Q])?K=le[Q][ot]:K=le[Q],At=!0):C.samples>0&&N.useMultisampledRTT(C)===!1?K=kt.get(C).__webglMultisampledFramebuffer:Array.isArray(le)?K=le[ot]:K=le,B.copy(C.viewport),ft.copy(C.scissor),nt=C.scissorTest}else B.copy(Tt).multiplyScalar(j).floor(),ft.copy(Kt).multiplyScalar(j).floor(),nt=ne;if(ot!==0&&(K=_r),Rt.bindFramebuffer(F.FRAMEBUFFER,K)&&ct&&Rt.drawBuffers(C,K),Rt.viewport(B),Rt.scissor(ft),Rt.setScissorTest(nt),At){const It=kt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It.__webglTexture,ot)}else if(Nt){const It=kt.get(C.texture),ie=Q;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.__webglTexture,ot,ie)}else if(C!==null&&ot!==0){const It=kt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,It.__webglTexture,ot)}D=-1},this.readRenderTargetPixels=function(C,Q,ot,ct,K,At,Nt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){Rt.bindFramebuffer(F.FRAMEBUFFER,Ut);try{const It=C.texture,ie=It.format,le=It.type;if(!Wt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-ct&&ot>=0&&ot<=C.height-K&&F.readPixels(Q,ot,ct,K,re.convert(ie),re.convert(le),At)}finally{const It=H!==null?kt.get(H).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(C,Q,ot,ct,K,At,Nt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){const It=C.texture,ie=It.format,le=It.type;if(!Wt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=C.width-ct&&ot>=0&&ot<=C.height-K){Rt.bindFramebuffer(F.FRAMEBUFFER,Ut);const ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.bufferData(F.PIXEL_PACK_BUFFER,At.byteLength,F.STREAM_READ),F.readPixels(Q,ot,ct,K,re.convert(ie),re.convert(le),0);const Ce=H!==null?kt.get(H).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,Ce);const Ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await YE(F,Ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,At),F.deleteBuffer(ee),F.deleteSync(Ue),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Q=null,ot=0){C.isTexture!==!0&&(Yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,C=arguments[1]);const ct=Math.pow(2,-ot),K=Math.floor(C.image.width*ct),At=Math.floor(C.image.height*ct),Nt=Q!==null?Q.x:0,Ut=Q!==null?Q.y:0;N.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,ot,0,0,Nt,Ut,K,At),Rt.unbindTexture()};const Ic=F.createFramebuffer(),Dl=F.createFramebuffer();this.copyTextureToTexture=function(C,Q,ot=null,ct=null,K=0,At=null){C.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,C=arguments[1],Q=arguments[2],At=arguments[3]||0,ot=null),At===null&&(K!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=K,K=0):At=0);let Nt,Ut,It,ie,le,ee,Ce,Ue,Ye;const Ve=C.isCompressedTexture?C.mipmaps[At]:C.image;if(ot!==null)Nt=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,It=ot.isBox3?ot.max.z-ot.min.z:1,ie=ot.min.x,le=ot.min.y,ee=ot.isBox3?ot.min.z:0;else{const pn=Math.pow(2,-K);Nt=Math.floor(Ve.width*pn),Ut=Math.floor(Ve.height*pn),C.isDataArrayTexture?It=Ve.depth:C.isData3DTexture?It=Math.floor(Ve.depth*pn):It=1,ie=0,le=0,ee=0}ct!==null?(Ce=ct.x,Ue=ct.y,Ye=ct.z):(Ce=0,Ue=0,Ye=0);const xe=re.convert(Q.format),$t=re.convert(Q.type);let Ke;Q.isData3DTexture?(N.setTexture3D(Q,0),Ke=F.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(N.setTexture2DArray(Q,0),Ke=F.TEXTURE_2D_ARRAY):(N.setTexture2D(Q,0),Ke=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Q.unpackAlignment);const Me=F.getParameter(F.UNPACK_ROW_LENGTH),Sn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ze=F.getParameter(F.UNPACK_SKIP_PIXELS),On=F.getParameter(F.UNPACK_SKIP_ROWS),Na=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ve.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ve.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ie),F.pixelStorei(F.UNPACK_SKIP_ROWS,le),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ee);const Xe=C.isDataArrayTexture||C.isData3DTexture,ln=Q.isDataArrayTexture||Q.isData3DTexture;if(C.isDepthTexture){const pn=kt.get(C),bn=kt.get(Q),An=kt.get(pn.__renderTarget),Kr=kt.get(bn.__renderTarget);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,An.__webglFramebuffer),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let ta=0;ta<It;ta++)Xe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(C).__webglTexture,K,ee+ta),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(Q).__webglTexture,At,Ye+ta)),F.blitFramebuffer(ie,le,Nt,Ut,Ce,Ue,Nt,Ut,F.DEPTH_BUFFER_BIT,F.NEAREST);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||kt.has(C)){const pn=kt.get(C),bn=kt.get(Q);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,Ic),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Dl);for(let An=0;An<It;An++)Xe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pn.__webglTexture,K,ee+An):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pn.__webglTexture,K),ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bn.__webglTexture,At,Ye+An):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bn.__webglTexture,At),K!==0?F.blitFramebuffer(ie,le,Nt,Ut,Ce,Ue,Nt,Ut,F.COLOR_BUFFER_BIT,F.NEAREST):ln?F.copyTexSubImage3D(Ke,At,Ce,Ue,Ye+An,ie,le,Nt,Ut):F.copyTexSubImage2D(Ke,At,Ce,Ue,ie,le,Nt,Ut);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ln?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Ke,At,Ce,Ue,Ye,Nt,Ut,It,xe,$t,Ve.data):Q.isCompressedArrayTexture?F.compressedTexSubImage3D(Ke,At,Ce,Ue,Ye,Nt,Ut,It,xe,Ve.data):F.texSubImage3D(Ke,At,Ce,Ue,Ye,Nt,Ut,It,xe,$t,Ve):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,At,Ce,Ue,Nt,Ut,xe,$t,Ve.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,At,Ce,Ue,Ve.width,Ve.height,xe,Ve.data):F.texSubImage2D(F.TEXTURE_2D,At,Ce,Ue,Nt,Ut,xe,$t,Ve);F.pixelStorei(F.UNPACK_ROW_LENGTH,Me),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Sn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,On),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Na),At===0&&Q.generateMipmaps&&F.generateMipmap(Ke),Rt.unbindTexture()},this.copyTextureToTexture3D=function(C,Q,ot=null,ct=null,K=0){return C.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,ct=arguments[1]||null,C=arguments[2],Q=arguments[3],K=arguments[4]||0),Yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Q,ot,ct,K)},this.initRenderTarget=function(C){kt.get(C).__webglFramebuffer===void 0&&N.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),Rt.unbindTexture()},this.resetState=function(){G=0,P=0,H=null,Rt.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const qx={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Rl{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fR=new Hx(-1,1,1,-1,0,1);class hR extends Bi{constructor(){super(),this.setAttribute("position",new Ca([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ca([0,2,0,0,2,0],2))}}const dR=new hR;class Wx{constructor(e){this._mesh=new Oi(dR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class pR extends Rl{constructor(e,i){super(),this.textureID=i!==void 0?i:"tDiffuse",e instanceof In?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Oc.clone(e.uniforms),this.material=new In({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Wx(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ox extends Rl{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const u=e.getContext(),f=e.state;f.buffers.color.setMask(!1),f.buffers.depth.setMask(!1),f.buffers.color.setLocked(!0),f.buffers.depth.setLocked(!0);let h,d;this.inverse?(h=0,d=1):(h=1,d=0),f.buffers.stencil.setTest(!0),f.buffers.stencil.setOp(u.REPLACE,u.REPLACE,u.REPLACE),f.buffers.stencil.setFunc(u.ALWAYS,h,4294967295),f.buffers.stencil.setClear(d),f.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),f.buffers.color.setLocked(!1),f.buffers.depth.setLocked(!1),f.buffers.color.setMask(!0),f.buffers.depth.setMask(!0),f.buffers.stencil.setLocked(!1),f.buffers.stencil.setFunc(u.EQUAL,1,4294967295),f.buffers.stencil.setOp(u.KEEP,u.KEEP,u.KEEP),f.buffers.stencil.setLocked(!0)}}class mR extends Rl{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class gR{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new _e);this._width=s.width,this._height=s.height,i=new zi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Aa}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pR(qx),this.copyPass.material.blending=ba,this.clock=new RT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let u=0,f=this.passes.length;u<f;u++){const h=this.passes[u];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(u),h.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),h.needsSwap){if(s){const d=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),p.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}ox!==void 0&&(h instanceof ox?s=!0:h instanceof mR&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,u=this._height*this._pixelRatio;this.renderTarget1.setSize(s,u),this.renderTarget2.setSize(s,u);for(let f=0;f<this.passes.length;f++)this.passes[f].setSize(s,u)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class vR extends Rl{constructor(e,i,s=null,u=null,f=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=u,this.clearAlpha=f,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ae}render(e,i,s){const u=e.autoClear;e.autoClear=!1;let f,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(f=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(f),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),e.autoClear=u}}const _R={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ae(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class fo extends Rl{constructor(e,i,s,u){super(),this.strength=i!==void 0?i:1,this.radius=s,this.threshold=u,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let f=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new zi(f,h,{type:Aa}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const x=new zi(f,h,{type:Aa});x.texture.name="UnrealBloomPass.h"+m,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);const M=new zi(f,h,{type:Aa});M.texture.name="UnrealBloomPass.v"+m,M.texture.generateMipmaps=!1,this.renderTargetsVertical.push(M),f=Math.round(f/2),h=Math.round(h/2)}const d=_R;this.highPassUniforms=Oc.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=u,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new In({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const p=[3,5,7,9,11];f=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(p[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new _e(1/f,1/h),f=Math.round(f/2),h=Math.round(h/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new lt(1,1,1),new lt(1,1,1),new lt(1,1,1),new lt(1,1,1),new lt(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const _=qx;this.copyUniforms=Oc.clone(_.uniforms),this.blendMaterial=new In({uniforms:this.copyUniforms,vertexShader:_.vertexShader,fragmentShader:_.fragmentShader,blending:_l,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ae,this.oldClearAlpha=1,this.basic=new qp,this.fsQuad=new Wx(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),u=Math.round(i/2);this.renderTargetBright.setSize(s,u);for(let f=0;f<this.nMips;f++)this.renderTargetsHorizontal[f].setSize(s,u),this.renderTargetsVertical[f].setSize(s,u),this.separableBlurMaterials[f].uniforms.invSize.value=new _e(1/s,1/u),s=Math.round(s/2),u=Math.round(u/2)}render(e,i,s,u,f){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const h=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),f&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let d=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this.fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[p].uniforms.direction.value=fo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[p]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=fo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[p]),e.clear(),this.fsQuad.render(e),d=this.renderTargetsVertical[p];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,f&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=h}getSeparableBlurMaterial(e){const i=[];for(let s=0;s<e;s++)i.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new In({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new In({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}fo.BlurDirectionX=new _e(1,0);fo.BlurDirectionY=new _e(0,1);const $e=32e3,xR=117,SR="Мен сені сүйемін",Lp=[{lang:"English",text:"I love you"},{lang:"French",text:"Je t'aime"},{lang:"Spanish",text:"Te amo"},{lang:"Portuguese",text:"Eu te amo"},{lang:"Italian",text:"Ti amo"},{lang:"German",text:"Ich liebe dich"},{lang:"Japanese",text:"愛してる"},{lang:"Korean",text:"사랑해"},{lang:"Chinese (Simplified)",text:"我爱你"},{lang:"Chinese (Traditional)",text:"我愛你"},{lang:"Arabic",text:"أحبك"},{lang:"Russian",text:"Я тебя люблю"},{lang:"Ukrainian",text:"Я тебе кохаю"},{lang:"Hindi",text:"मैं तुमसे प्यार करता हूँ"},{lang:"Bengali",text:"আমি তোমায় ভালোবাসি"},{lang:"Nepali",text:"म तिमीलाई माया गर्छु"},{lang:"Serbian",text:"Волим те"},{lang:"Georgian",text:"მიყვარხარ"},{lang:"Hebrew",text:"אני אוהב אותך"},{lang:"Yiddish",text:"איך האָב דיך ליב"},{lang:"Greek",text:"Σ' αγαπώ"},{lang:"Turkish",text:"Seni seviyorum"},{lang:"Polish",text:"Kocham cię"},{lang:"Czech",text:"Miluji tě"},{lang:"Dutch",text:"Ik hou van jou"},{lang:"Swedish",text:"Jag älskar dig"},{lang:"Norwegian",text:"Jeg elsker deg"},{lang:"Danish",text:"Jeg elsker dig"},{lang:"Finnish",text:"Minä rakastan sinua"},{lang:"Hungarian",text:"Szeretlek"},{lang:"Romanian",text:"Te iubesc"},{lang:"Bulgarian",text:"Обичам те"},{lang:"Croatian",text:"Volim te"},{lang:"Slovak",text:"Ľúbim ťa"},{lang:"Slovenian",text:"Ljubim te"},{lang:"Lithuanian",text:"Aš tave myliu"},{lang:"Latvian",text:"Es tevi mīlu"},{lang:"Estonian",text:"Ma armastan sind"},{lang:"Icelandic",text:"Ég elska þig"},{lang:"Irish",text:"Gráim thú"},{lang:"Welsh",text:"Rwy'n dy garu di"},{lang:"Basque",text:"Maite zaitut"},{lang:"Catalan",text:"T'estimo"},{lang:"Galician",text:"Quérote"},{lang:"Maltese",text:"Inħobbok"},{lang:"Albanian",text:"Të dua"},{lang:"Macedonian",text:"Те сакам"},{lang:"Bosnian",text:"Volim te"},{lang:"Belarusian",text:"Я цябе кахаю"},{lang:"Kazakh",text:"Мен сені жақсы көремін"},{lang:"Uzbek",text:"Men seni sevaman"},{lang:"Azerbaijani",text:"Səni sevirəm"},{lang:"Armenian",text:"Ես քեզ սիրում եմ"},{lang:"Persian",text:"دوستت دارم"},{lang:"Urdu",text:"میں تم سے پیار کرتا ہوں"},{lang:"Punjabi",text:"ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"},{lang:"Gujarati",text:"હું તને પ્રેમ કરું છું"},{lang:"Marathi",text:"मी तुझ्यावर प्रेम करतो"},{lang:"Tamil",text:"நான் உன்னை காதலிக்கிறேன்"},{lang:"Telugu",text:"నేను నిన్ను ప్రేమిస్తున్నాను"},{lang:"Kannada",text:"ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ"},{lang:"Malayalam",text:"ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"},{lang:"Sinhala",text:"මම ඔයාට ආදරෙයි"},{lang:"Thai",text:"ฉันรักคุณ"},{lang:"Vietnamese",text:"Anh yêu em"},{lang:"Indonesian",text:"Aku cinta kamu"},{lang:"Malay",text:"Saya cinta padamu"},{lang:"Tagalog",text:"Mahal kita"},{lang:"Cebuano",text:"Gihigugma ko ikaw"},{lang:"Burmese",text:"မင်းကိုချစ်တယ်"},{lang:"Khmer",text:"ខ្ញុំស្រឡាញ់អ្នក"},{lang:"Lao",text:"ຂ້ອຍຮັກເຈົ້າ"},{lang:"Mongolian",text:"Би чамд хайртай"},{lang:"Swahili",text:"Nakupenda"},{lang:"Amharic",text:"አፈቅርሃለሁ"},{lang:"Yoruba",text:"Mo nife re"},{lang:"Igbo",text:"A hụrụ m gị n’anya"},{lang:"Hausa",text:"Ina son ki"},{lang:"Zulu",text:"Ngiyakuthanda"},{lang:"Xhosa",text:"Ndiyakuthanda"},{lang:"Afrikaans",text:"Ek is lief vir jou"},{lang:"Somali",text:"Waan ku jeclahay"},{lang:"Malagasy",text:"Tiako ianao"},{lang:"Shona",text:"Ndinokuda"},{lang:"Kinyarwanda",text:"Ndagukunda"},{lang:"Luganda",text:"Nkwagala"},{lang:"Chichewa",text:"Ndimakukonda"},{lang:"Maori",text:"Aroha ahau ki a koe"},{lang:"Hawaiian",text:"Aloha au iā ʻoe"},{lang:"Samoan",text:"Ou te alofa ia te oe"},{lang:"Tongan",text:"Oku ou ofa atu"},{lang:"Fijian",text:"Au domoni iko"},{lang:"Esperanto",text:"Mi amas vin"},{lang:"Latin",text:"Te amo"},{lang:"Quechua",text:"Kuyayki"},{lang:"Guarani",text:"Rohayhu"},{lang:"Kurdish",text:"Ez ji te hez dikim"},{lang:"Pashto",text:"زه تا سره مینه لرم"},{lang:"Tajik",text:"Ман туро дӯст медорам"},{lang:"Kyrgyz",text:"Мен сени сүйөм"},{lang:"Turkmen",text:"Men seni söýýärin"},{lang:"Tatar",text:"Мин сине яратам"},{lang:"Javanese",text:"Aku tresna sampeyan"},{lang:"Sundanese",text:"Abdi bogoh ka anjeun"},{lang:"Luxembourgish",text:"Ech hunn dech gär"},{lang:"Frisian",text:"Ik hâld fan dy"},{lang:"Corsican",text:"Ti tengu caru"},{lang:"Scottish Gaelic",text:"Tha gaol agam ort"},{lang:"Occitan",text:"T'aimi"},{lang:"Breton",text:"Da garout a ran"},{lang:"Faroese",text:"Eg elski teg"},{lang:"Swazi",text:"Ngiyakutsandza"},{lang:"Tswana",text:"Ke a go rata"},{lang:"Sesotho",text:"Ke a o rata"},{lang:"Wolof",text:"Dama la bëgg"},{lang:"Bambara",text:"N b’i fɛ"},{lang:"Lingala",text:"Nalingi yo"}];[...Lp.map((o,e)=>{const i=e<Lp.length-1?",":"";return`  { "lang": "${o.lang}", "text": "${o.text}" }${i}`})];const Op=2048,Pp=2048,$s=4,Dc=30,dl=Op/$s,kd=Pp/Dc,lx='"SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "PingFang TC", "Hiragino Sans", "Apple SD Gothic Neo", "Geeza Pro", "Kohinoor Devanagari", "Kohinoor Bangla", "Noto Sans", "Arial Unicode MS", sans-serif';function yR(){const o=document.createElement("canvas");o.width=Op,o.height=Pp;const e=o.getContext("2d");e.clearRect(0,0,Op,Pp),e.textAlign="center",e.textBaseline="middle";const i=[...Lp.map(_=>_.text),SR],s=i.length,u=new Float32Array(s),f=new Float32Array(s),h=new Float32Array(s*4),d=dl-36,p=36;for(let _=0;_<s;_++){const m=_%$s,x=Math.floor(_/$s),M=m*dl+dl*.5,b=x*kd+kd*.5,w=i[_];let y=p;e.font=`600 ${y}px ${lx}`;let S=e.measureText(w);for(;S.width>d&&y>16;)y-=2,e.font=`600 ${y}px ${lx}`,S=e.measureText(w);const O=Math.min(dl-12,Math.max(48,S.width+18)),L=kd-8;e.save(),e.fillStyle="#ffffff",e.shadowColor="rgba(255, 255, 255, 0.45)",e.shadowBlur=4,e.fillText(w,M,b+1),e.shadowBlur=0,e.fillStyle="#ffffff",e.fillText(w,M,b+1),e.restore();const U=Math.min(.49,O*.5/dl),X=.04,G=(m+.5)/$s,P=U/$s,H=G-P,D=G+P,R=1-(x+X)/Dc,B=1-(x+1-X)/Dc;h[_*4+0]=H,h[_*4+1]=B,h[_*4+2]=D,h[_*4+3]=R,u[_]=Math.max(1.5,Math.min(5.6,O/L)),f[_]=U}const g=new MT(o);return g.flipY=!0,g.generateMipmaps=!0,g.minFilter=dr,g.magFilter=Ni,g.wrapS=Ma,g.wrapT=Ma,g.anisotropy=8,g.colorSpace=ci,g.needsUpdate=!0,{texture:g,cols:$s,rows:Dc,aspectRatios:u,uvHalfWidths:f,cellUV:h,count:s}}const MR=Math.PI*(3-Math.sqrt(5));function ER(o=20261227){let e=o>>>0;return()=>{e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Yd(o,e,i){return o+(e-o)*i}function Ks(o,e,i){o[e*3+0]=i.r,o[e*3+1]=i.g,o[e*3+2]=i.b}function jx(o,e,i,s){const u=Math.cos(s),f=Math.sin(s);return[o*u+i*f,e,-o*f+i*u]}function ux(o){const e=(o+4.3)/4.1;return[Math.sin(e*Math.PI*1.15)*.14,Math.cos(e*Math.PI*.9)*.08-.04]}function yc(o,e,i,s,u,f,h,d,p){const g=Math.pow(Math.sin(Math.pow(e,.65)*Math.PI),.78),_=Math.sin(o*3.8+f*2)*.055*e*e,m=o*o*.42*u*(1-e*.35),x=Math.pow(e,2.4)*(.28+i*.46),M=o*u*.5*g,b=e*s,w=-m+x+_,y=Math.cos(i),S=Math.sin(i),O=M,L=b*y-w*S,U=p+b*S+w*y,X=h*e;return jx(O,d+L,U,f+X)}const Mc=[{count:5,share:.1,budOpen:.1,bloomOpen:.34,budLen:1.5,bloomLen:1.48,budW:.8,bloomW:.92,baseY:.22,baseR:.22,twist:.22},{count:6,share:.13,budOpen:.18,bloomOpen:.56,budLen:1.66,bloomLen:1.76,budW:.94,bloomW:1.12,baseY:.12,baseR:.3,twist:.2},{count:7,share:.16,budOpen:.26,bloomOpen:.8,budLen:1.8,bloomLen:2.04,budW:1.06,bloomW:1.28,baseY:.02,baseR:.38,twist:.17},{count:8,share:.19,budOpen:.34,bloomOpen:1.04,budLen:1.9,bloomLen:2.3,budW:1.14,bloomW:1.44,baseY:-.06,baseR:.45,twist:.14},{count:9,share:.2,budOpen:.42,bloomOpen:1.26,budLen:1.98,bloomLen:2.52,budW:1.2,bloomW:1.56,baseY:-.14,baseR:.5,twist:.1},{count:10,share:.22,budOpen:.48,bloomOpen:1.46,budLen:2.02,bloomLen:2.68,budW:1.26,bloomW:1.66,baseY:-.22,baseR:.55,twist:.07}];function TR(o,e){const i=ER(20261227),s=o.length,u=new Float32Array($e*3),f=new Float32Array($e*3),h=new Float32Array($e*3),d=new Float32Array($e*3),p=new Float32Array($e*2),g=new Float32Array($e*4),_=new Float32Array($e),m=new Float32Array($e),x=new Float32Array($e),M=new ae("#16a34a"),b=new ae("#4ade80"),w=new ae("#86efac"),y=new ae("#34d399"),S=new ae("#be185d"),O=new ae("#ec4899"),L=new ae("#f472b6"),U=new ae("#f9a8d4"),X=new ae("#fce7f3"),G=new ae("#fde68a"),P=new ae("#fda4af"),H=new ae("#fbcfe8"),D=new ae,R=49,B=Math.min(s-1,117),ft=[R,R,B,B,R,B,0,1,2,3,5,6,7,8,10,11,12,13,14,16,17,18,21,22,32,50,73,83,84],nt=(T,I,ut,et,_t,Dt)=>{const bt=o[I];p[T*2+0]=ut*bt,p[T*2+1]=ut,g[T*4+0]=e[I*4+0],g[T*4+1]=e[I*4+1],g[T*4+2]=e[I*4+2],g[T*4+3]=e[I*4+3],m[T]=et,x[T]=_t,_[T]=Dt;const Mt=i()*Math.PI*2,wt=2.8+Math.pow(i(),.68)*9.5,qt=(i()-.5)*10.6;u[T*3+0]=Math.cos(Mt)*wt*1.22,u[T*3+1]=qt,u[T*3+2]=Math.sin(Mt)*wt*.92};let J=0;const pt=3750;for(let T=0;T<pt;T++,J++){const I=T<240,ut=Math.pow(i(),.92),et=Yd(-4.25,-.22,ut),[_t,Dt]=ux(et),bt=Yd(.24,.16,ut),Mt=I?bt+.25+i()*.95:bt*(.28+Math.pow(i(),.55)*.85),wt=i()*Math.PI*2,qt=_t+Math.cos(wt)*Mt,F=Dt+Math.sin(wt)*Mt;f[J*3+0]=qt,f[J*3+1]=et,f[J*3+2]=F,h[J*3+0]=qt,h[J*3+1]=et,h[J*3+2]=F;const Ae=i();Ae<.35?D.copy(M).lerp(b,i()):Ae<.75?D.copy(b).lerp(w,i()):D.copy(y).lerp(w,i()),Ks(d,J,D);const Qt=I?ft[Math.floor(i()*ft.length)]:i()<.08?i()<.5?R:B:Math.floor(i()*s),Wt=I?.105+i()*.06:.034+i()*.024,Rt=I?.56+i()*.16:.11+i()*.09;nt(J,Qt,Wt,Rt,0,ut*.55+i()*.25)}const Y=[{baseY:-2.45,phi:.45,len:2.35,width:1.02,droop:.48},{baseY:-1.78,phi:2.65,len:2.15,width:.96,droop:.36},{baseY:-1.25,phi:4.55,len:1.78,width:.82,droop:.28}],rt=2150;for(let T=0;T<rt;T++,J++){const I=Y[T%Y.length],[ut,et]=ux(I.baseY),_t=Math.pow(i(),.78),Dt=(i()-.5)*2,bt=Math.sin(Math.pow(_t,.65)*Math.PI),Mt=T<110,qt=_t*I.len,F=Math.sin(_t*Math.PI*.65)*.45-Math.pow(_t,2)*I.droop+(Mt?(i()-.5)*.18:0),Ae=Dt*I.width*.5*bt,[Qt,Wt,Rt]=jx(qt,F,Ae,I.phi),ue=_t*.48;f[J*3+0]=ut+Qt*.76,f[J*3+1]=I.baseY+Wt+ue,f[J*3+2]=et+Rt*.76,h[J*3+0]=ut+Qt,h[J*3+1]=I.baseY+Wt,h[J*3+2]=et+Rt,D.copy(M).lerp(w,.25+_t*.55+(1-Math.abs(Dt))*.15),Ks(d,J,D);const kt=Mt?ft[Math.floor(i()*ft.length)]:i()<.08?i()<.5?R:B:Math.floor(i()*s),N=Mt?.1+i()*.048:.036+i()*.023,A=Mt?.52+i()*.16:.12+i()*.085;nt(J,kt,N,A,0,.25+_t*.45+i()*.2)}const j=1e3;for(let T=0;T<j;T++,J++){const ut=T%5/5*Math.PI*2+.3,et=i(),_t=(i()-.5)*2,[Dt,bt,Mt]=yc(_t,et,.52,1.32,.58,ut,.04,-.32,.22),[wt,qt,F]=yc(_t,et,1.56,1.48,.62,ut,.02,-.32,.28);f[J*3+0]=Dt,f[J*3+1]=bt,f[J*3+2]=Mt,h[J*3+0]=wt,h[J*3+1]=qt,h[J*3+2]=F,D.copy(M).lerp(b,et*.7+i()*.3),Ks(d,J,D);const Ae=Math.floor(i()*s);nt(J,Ae,.034+i()*.02,.125+i()*.075,0,.3+et*.35)}const xt=2600;for(let T=0;T<xt;T++,J++){const I=T/xt,ut=T*MR,et=Math.sqrt(I)*.78,_t=.08+(1-I)*.72+(i()-.5)*.22,Dt=Math.cos(ut)*et,bt=Math.sin(ut)*et;f[J*3+0]=Dt*.55,f[J*3+1]=_t+.16,f[J*3+2]=bt*.55,h[J*3+0]=Dt*1.15,h[J*3+1]=_t*.85,h[J*3+2]=bt*1.15,I<.35?D.copy(G).lerp(P,I/.35):D.copy(P).lerp(H,(I-.35)/.65),Ks(d,J,D);const Mt=Math.floor(i()*s);nt(J,Mt,.03+i()*.018,.068+(1-I)*.065,1,.15+i()*.4)}const Tt=$e-J-600;let Kt=0,ne=0;for(let T=0;T<Mc.length;T++){const I=Mc[T],et=T===Mc.length-1?Tt-Kt:Math.round(Tt*I.share),_t=T*.71;for(let Dt=0;Dt<et;Dt++,J++,Kt++){const Mt=Dt%I.count/I.count*Math.PI*2+_t+(i()-.5)*.06,wt=i()<.46,qt=wt?.52+Math.pow(i(),.55)*.48:Math.pow(i(),.85),F=(i()-.5)*2,Ae=wt?Math.sign(F||1)*(.68+i()*.32):Math.sign(F)*Math.pow(Math.abs(F),.72),Qt=(i()-.5)*.04,Wt=(i()-.5)*.04,[Rt,ue,kt]=yc(Ae,qt,I.budOpen+(i()-.5)*.04,I.budLen,I.budW,Mt,I.twist,I.baseY+.08,I.baseR*.85),[N,A,at]=yc(Ae,qt,I.bloomOpen+(i()-.5)*.06,I.bloomLen,I.bloomW,Mt,I.twist*.7,I.baseY,I.baseR);f[J*3+0]=Rt+Qt,f[J*3+1]=ue+Wt,f[J*3+2]=kt+Qt,h[J*3+0]=N+Qt,h[J*3+1]=A+Wt,h[J*3+2]=at+Qt;const mt=T/(Mc.length-1),St=Math.max(Math.abs(Ae),Math.pow(qt,1.6));St>.82?D.copy(U).lerp(X,Math.min(1,(St-.82)*4)):mt>.55?D.copy(S).lerp(O,Math.min(1,qt*.85)):mt>.25?D.copy(O).lerp(L,Math.min(1,qt*.9)):D.copy(L).lerp(U,Math.min(1,qt*.85)),Ks(d,J,D);const ht=St>.88&&i()<.04,jt=ht?ft[Math.floor(i()*ft.length)]:i()<.08?i()<.5?R:B:Math.floor(i()*s),Pt=ht?.064+i()*.028:.027+i()*.018+mt*.006,zt=ht?.49+i()*.14:.046+qt*.08+(St>.8?.135:0)+i()*.025,pe=.2+mt*.42+qt*.22+i()*.16;nt(J,jt,Pt,zt,2+mt*.5,pe)}ne+=I.count}for(;J<$e;){const T=i()*Math.PI*2,I=2.4+i()*3.1,ut=Yd(-3.8,2.8,i()),et=Math.cos(T)*I,_t=Math.sin(T)*I;f[J*3+0]=et*.92,f[J*3+1]=ut,f[J*3+2]=_t*.92,h[J*3+0]=et*1.08,h[J*3+1]=ut+(i()-.5)*.25,h[J*3+2]=_t*1.08,ut<-.5?D.copy(b).lerp(w,i()):D.copy(L).lerp(X,i()),Ks(d,J,D);const bt=ft[Math.floor(i()*ft.length)],Mt=.07+i()*.075,wt=.28+i()*.28;nt(J,bt,Mt,wt,3,.35+i()*.6),J++}return{scatterPos:u,budPos:f,bloomPos:h,colors:d,scales:p,uvRects:g,delays:_,brightness:m,roles:x,totalPetals:ne}}const bR=`
  // Packed instanced attributes (total 10 attributes — well under WebGL's 16 limit)
  attribute vec4 aScatterDelay;      // xyz = scatterPos, w = delay
  attribute vec4 aBudRole;           // xyz = budPos, w = role
  attribute vec3 aBloomPos;          // xyz = bloomPos
  attribute vec4 aColorBright;       // rgb = flowerColor, w = flowerBrightness
  attribute vec4 aScales;            // xy = flowerScale, zw = portraitScale
  attribute vec4 aUvRect;            // xy = uvMin, zw = uvMax

  attribute vec4 aPortraitPosOrder;  // xyz = portraitPos, w = bit7(isBack) + stagger
  attribute vec4 aPortraitColBright; // rgb = portraitColor, w = portraitBrightness

  uniform float uTime;
  uniform float uIdleTime;
  uniform float uIdleBlend; // 1.0 before Play, 0.0 once started
  uniform vec3 uCamDir;     // normalized camera direction from origin

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vBrightness;
  varying float vAlpha;

  float easeOutCubic(float t) {
    float f = 1.0 - t;
    return 1.0 - f * f * f;
  }

  float easeInOutCubic(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }

  vec3 rotateY(vec3 p, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  }

  void main() {
    vec3 aScatterPos = aScatterDelay.xyz;
    float aDelay = aScatterDelay.w;
    vec3 aBudPos = aBudRole.xyz;
    float aRole = aBudRole.w;
    vec3 aColor = aColorBright.rgb;
    float aBrightness = aColorBright.w;
    vec2 aScale = aScales.xy;
    vec2 aPortraitScale = aScales.zw;
    vec3 aPortraitPos = aPortraitPosOrder.xyz;

    // Decode packed hemisphere flag (0 = front portrait, 1 = back/side 3D volume) and morph stagger
    float rawOrder = aPortraitPosOrder.w;
    float isBack = step(0.5, rawOrder);
    float aPortraitOrder = fract(rawOrder * 2.0);

    vec3 aPortraitColor = aPortraitColBright.rgb;
    float aPortraitBright = aPortraitColBright.w;

    // 1. Graceful assembly phase: 0.0s -> 5.2s
    float startA = aDelay * 1.35;
    float assembleRaw = clamp((uTime - startA) / 3.85, 0.0, 1.0);
    float assembleT = easeOutCubic(assembleRaw) * (1.0 - uIdleBlend);

    float swirlAngle = pow(1.0 - assembleT, 2.0) * (2.6 + aDelay * 2.2)
                     + uIdleBlend * (uIdleTime * 0.045 + aDelay * 0.35);
    vec3 swirledScatter = rotateY(aScatterPos, swirlAngle);
    swirledScatter.xz *= 1.0 + (1.0 - assembleT) * 0.22;

    // 2. Bloom phase: 4.8s -> 11.2s
    float ringLag = max(0.0, aRole - 2.0) * 1.45;
    float startB = 4.8 + ringLag * 0.95 + aDelay * 0.45;
    float bloomRaw = clamp((uTime - startB) / 4.8, 0.0, 1.0);
    float bloomT = easeInOutCubic(bloomRaw) * (1.0 - uIdleBlend);

    vec3 targetFlower = mix(aBudPos, aBloomPos, bloomT);
    vec3 flowerPos = mix(swirledScatter, targetFlower, assembleT);

    // 3. Morph phase (flower -> 3D volumetric portrait): 20.2s -> 26.2s
    float morphStart = 20.2 + aPortraitOrder * 1.65;
    float morphRaw = clamp((uTime - morphStart) / 4.15, 0.0, 1.0);
    float morphT = easeInOutCubic(morphRaw) * (1.0 - uIdleBlend);

    // Dreamy helical vortex swirl at mid-morph
    float vortexEnv = sin(morphT * 3.14159265);
    vec3 morphedPos = mix(flowerPos, aPortraitPos, morphT);
    if (vortexEnv > 0.001) {
      float vAngle = vortexEnv * (1.15 + aPortraitOrder * 1.45);
      morphedPos = rotateY(morphedPos, vAngle);
      morphedPos.xz *= 1.0 + vortexEnv * 0.28;
      morphedPos.y += vortexEnv * (sin(aDelay * 14.0) * 0.35);
    }

    // Gentle living breath
    float motionT = mix(uTime, uIdleTime, uIdleBlend);
    float flowerBreath = 0.015 + (aRole > 2.5 ? 0.095 : 0.014);
    float portraitBreath = 0.006;
    float breathAmp = mix(mix(flowerBreath, portraitBreath, morphT), 0.16, uIdleBlend);
    float phase = aDelay * 18.0 + morphedPos.x * 0.65 + morphedPos.y * 0.45;
    morphedPos.y += sin(motionT * 0.9 + phase) * breathAmp;
    morphedPos.x += cos(motionT * 0.68 + phase * 1.3) * breathAmp * 0.55;
    if (aRole > 2.5 && morphT < 0.5) {
      morphedPos = rotateY(morphedPos, motionT * 0.055 * (1.0 - morphT * 2.0));
    }

    // Hemisphere visibility so front face stays razor crisp from 0° and back/side volume shines at 65°–180°
    float frontVis = mix(0.16, 1.0, smoothstep(-0.38, 0.18, uCamDir.z));
    float backVis = mix(0.12, 1.0, smoothstep(0.32, -0.18, uCamDir.z));
    // Soft transition boost around side profile (|z| near 0) so 3D silhouette stays full from 65°–110°
    float sideBoost = (1.0 - smoothstep(0.0, 0.55, abs(uCamDir.z))) * 0.26;
    float hemiVis = mix(1.0, min(1.0, mix(frontVis, backVis, isBack) + sideBoost), morphT);

    // Billboard horizontally toward camera while preserving 3D perspective
    vec3 camRight = vec3(modelViewMatrix[0][0], modelViewMatrix[1][0], modelViewMatrix[2][0]);
    vec3 camUp = vec3(modelViewMatrix[0][1], modelViewMatrix[1][1], modelViewMatrix[2][1]);

    float flowerSizeMul = mix(1.42, 1.0, assembleT);
    if (aRole > 1.5 && aRole < 2.6) {
      flowerSizeMul *= mix(0.92, 1.05, bloomT);
    }
    vec2 curScale = mix(aScale * flowerSizeMul, aPortraitScale, morphT);
    curScale *= mix(1.0, 0.9, uIdleBlend);

    vec3 worldOffset = camRight * (position.x * curScale.x)
                     + camUp * (position.y * curScale.y);

    vec4 mvPosition = modelViewMatrix * vec4(morphedPos + worldOffset, 1.0);
    float dist = max(0.01, -mvPosition.z);

    float nearFade = smoothstep(0.75, 1.9, dist);
    float farFade = 1.0 - smoothstep(13.0, 28.0, dist);

    float introFade = mix(smoothstep(0.0, 0.55, uTime + (1.0 - aDelay) * 0.25), 1.0, uIdleBlend);
    float densityFade = mix(mix(0.45, 1.0, assembleT), 0.26, uIdleBlend);
    float roleAlpha = mix(aRole > 2.5 ? 0.68 : 1.0, 1.0, morphT);

    float idleHeroBoost = (aRole > 2.5 || aBrightness > 0.42) ? 1.0 : 0.42;
    float idleMask = mix(1.0, idleHeroBoost, uIdleBlend);

    vUv = vec2(
      mix(aUvRect.x, aUvRect.z, uv.x),
      mix(aUvRect.y, aUvRect.w, uv.y)
    );
    vColor = mix(aColor, aPortraitColor, morphT);
    float fBright = aBrightness * mix(1.08, 1.0, bloomT * 0.12);
    vBrightness = mix(fBright, aPortraitBright, morphT) + vortexEnv * 0.08;
    vAlpha = nearFade * farFade * introFade * densityFade * roleAlpha * idleMask * hemiVis;

    gl_Position = projectionMatrix * mvPosition;
  }
`,AR=`
  uniform sampler2D uAtlas;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vBrightness;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uAtlas, vUv);
    float alpha = tex.a * vAlpha;
    if (alpha < 0.03) discard;

    vec3 col = vColor * tex.rgb * vBrightness;
    gl_FragColor = vec4(col, alpha * 0.48);
  }
`,RR=`
  attribute float aSize;
  attribute float aSeed;
  attribute vec3 aColor;
  uniform float uTime;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.28 + aSeed * 12.0) * 0.22;
    p.x += cos(uTime * 0.2 + aSeed * 9.0) * 0.16;
    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * (190.0 / max(1.0, -mvPos.z));
    gl_Position = projectionMatrix * mvPos;
    vColor = aColor;
    vAlpha = 0.28 + 0.34 * sin(uTime * 1.2 + aSeed * 25.0);
  }
`,CR=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    float falloff = smoothstep(1.0, 0.0, d);
    falloff = pow(falloff, 2.2);
    if (falloff < 0.02) discard;
    gl_FragColor = vec4(vColor, falloff * vAlpha);
  }
`,wR=28.5;function ml(o,e,i){const s=Math.max(0,Math.min(1,(i-o)/(e-o)));return s*s*(3-2*s)}function DR(o){return o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2}function UR(o,e){const i=new DataView(o),s=Math.min($e,Math.floor(o.byteLength/12)),u=new Float32Array($e*4),f=new Float32Array($e*4),h=new Float32Array($e*4);for(let d=0;d<s;d++){const p=d*12,g=i.getInt16(p+0,!0)/4096,_=i.getInt16(p+2,!0)/4096,m=i.getInt16(p+4,!0)/4096,x=i.getUint8(p+6)/255,M=i.getUint8(p+7)/255,b=i.getUint8(p+8)/255,w=.008+i.getUint8(p+9)/255*.068,y=i.getUint8(p+10)/255,S=i.getUint8(p+11)/255;u[d*4+0]=g,u[d*4+1]=_,u[d*4+2]=m,u[d*4+3]=S,f[d*4+0]=x,f[d*4+1]=M,f[d*4+2]=b,f[d*4+3]=y;const O=e[d*2+0],L=Math.max(.001,e[d*2+1]),U=O/L,X=w*Math.min(1,2.95/Math.max(1,U));h[d*4+0]=O,h[d*4+1]=L,h[d*4+2]=X*U,h[d*4+3]=X}return{pPosOrder:u,pColBright:f,packedScales:h}}function NR(o,e,i,s,u,f,h,d,p){const g=e<.85?Math.pow(.85/Math.max(.42,e),.86):1;let _=9,m=0,x=0,M=-.5;if(i)x=o*.055,_=9.6*g,m=.04,M=-.2;else if(o<5.2){const O=ml(0,5.2,o);x=ze.lerp(-.12,.24,O),_=ze.lerp(9.6,7.9,O)*g,m=ze.lerp(-.02,.01,O),M=ze.lerp(-.9,-.58,O)}else if(o<11.2){const O=DR((o-5.2)/6);x=ze.lerp(.24,.92,O),_=ze.lerp(7.9,6.7,O)*g,m=ze.lerp(.01,.24,O),M=ze.lerp(-.58,.12,O)}else if(o<15.8){const O=ml(11.2,15.8,o);x=ze.lerp(.92,2.08,O);const L=e<.85?ze.lerp(1,g,.55):1;_=(ze.lerp(6.7,3.9,Math.min(1,O*1.25))-Math.sin(O*Math.PI)*.2)*L,m=ze.lerp(.24,-.28,Math.min(1,O*1.15))+Math.max(0,O-.58)*.62,M=ze.lerp(.12,-.82,Math.sin(O*Math.PI*.85))}else if(o<20.2){const O=ml(15.8,20.2,o);x=ze.lerp(2.08,3.45,O),_=ze.lerp(3.9,7.6,O)*g,m=ze.lerp(.22,.72,O),M=ze.lerp(.1,.05,O)}else if(o<26.2){const O=ml(20.2,26.2,o);x=ze.lerp(3.45,Math.PI*2,O);const L=e<.85?6.8*Math.pow(.85/Math.max(.42,e),.78):6.9,U=7.6*g;_=ze.lerp(U,L,O),m=ze.lerp(.72,.05,O);const X=e<.85?-.58:-.18;M=ze.lerp(.05,X,O)}else{const O=o-26.2;x=Math.PI*2+(h?0:Math.sin(O*.28)*.14),_=(e<.85?6.8*Math.pow(.85/Math.max(.42,e),.78):6.9)+(h?0:Math.sin(O*.2)*.16),m=.05+(h?0:Math.cos(O*.24)*.025),M=e<.85?-.58:-.18}const b=x+s,w=ze.clamp(m+u,-1.05,1.25),y=ze.clamp(_*f,2.6,22),S=Math.cos(w);d.set(Math.sin(b)*S*y,M+Math.sin(w)*y,Math.cos(b)*S*y),p.set(0,M,0)}function LR({renderApiRef:o,onReady:e}){const i=an.useRef(null);return an.useEffect(()=>{const s=i.current;if(!s)return;let u=!1;const f=Math.max(1,s.clientWidth),h=Math.max(1,s.clientHeight),d=new cR({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.setSize(f,h),d.setClearColor(131590,1),d.toneMapping=mx,d.toneMappingExposure=.98,s.appendChild(d.domElement);const p=new vT;p.background=new ae(131590);const g=new yi(46,f/h,.1,100),_=new lt,m=new lt,x=new lt(0,0,1),M=560,b=new Float32Array(M*3),w=new Float32Array(M),y=new Float32Array(M),S=new Float32Array(M*3);let O=1337;const L=()=>(O=O*16807%2147483647,(O-1)/2147483646),U=new ae("#f9a8d4"),X=new ae("#f8fafc"),G=new ae("#fde68a"),P=new ae;for(let $=0;$<M;$++){const Bt=4.2+L()*17.5,Jt=L()*Math.PI*2,Ot=Math.acos(2*L()-1);b[$*3+0]=Bt*Math.sin(Ot)*Math.cos(Jt),b[$*3+1]=Bt*Math.cos(Ot)*.9,b[$*3+2]=Bt*Math.sin(Ot)*Math.sin(Jt),w[$]=.08+L()*.24,y[$]=L();const oe=L();oe<.45?P.copy(U):oe<.8?P.copy(X):P.copy(G),S[$*3+0]=P.r,S[$*3+1]=P.g,S[$*3+2]=P.b}const H=new Bi;H.setAttribute("position",new Yn(b,3)),H.setAttribute("aSize",new Yn(w,1)),H.setAttribute("aSeed",new Yn(y,1)),H.setAttribute("aColor",new Yn(S,3));const D=new In({uniforms:{uTime:{value:0}},vertexShader:RR,fragmentShader:CR,transparent:!0,depthWrite:!1,blending:_l});p.add(new yT(H,D));const R=yR(),B=TR(R.aspectRatios,R.cellUV),ft=new Al(1,1),nt=new bT;nt.index=ft.index,nt.attributes.position=ft.attributes.position,nt.attributes.uv=ft.attributes.uv,nt.instanceCount=$e;const J=new Float32Array($e*4),pt=new Float32Array($e*4),Y=new Float32Array($e*4),rt=new Float32Array($e*4),j=new Float32Array($e*4),xt=new Float32Array($e*4);for(let $=0;$<$e;$++)J[$*4+0]=B.scatterPos[$*3+0],J[$*4+1]=B.scatterPos[$*3+1],J[$*4+2]=B.scatterPos[$*3+2],J[$*4+3]=B.delays[$],pt[$*4+0]=B.budPos[$*3+0],pt[$*4+1]=B.budPos[$*3+1],pt[$*4+2]=B.budPos[$*3+2],pt[$*4+3]=B.roles[$],Y[$*4+0]=B.colors[$*3+0],Y[$*4+1]=B.colors[$*3+1],Y[$*4+2]=B.colors[$*3+2],Y[$*4+3]=B.brightness[$],rt[$*4+0]=B.scales[$*2+0],rt[$*4+1]=B.scales[$*2+1],rt[$*4+2]=B.scales[$*2+0],rt[$*4+3]=B.scales[$*2+1],j[$*4+0]=B.bloomPos[$*3+0],j[$*4+1]=B.bloomPos[$*3+1],j[$*4+2]=B.bloomPos[$*3+2],j[$*4+3]=0,xt[$*4+0]=B.colors[$*3+0],xt[$*4+1]=B.colors[$*3+1],xt[$*4+2]=B.colors[$*3+2],xt[$*4+3]=B.brightness[$];nt.setAttribute("aScatterDelay",new fr(J,4)),nt.setAttribute("aBudRole",new fr(pt,4)),nt.setAttribute("aBloomPos",new fr(B.bloomPos,3)),nt.setAttribute("aColorBright",new fr(Y,4)),nt.setAttribute("aUvRect",new fr(B.uvRects,4));const Et=new fr(rt,4),Tt=new fr(j,4),Kt=new fr(xt,4);nt.setAttribute("aScales",Et),nt.setAttribute("aPortraitPosOrder",Tt),nt.setAttribute("aPortraitColBright",Kt),nt.boundingSphere=new El(new lt(0,0,0),34);const ne=new In({uniforms:{uTime:{value:0},uIdleTime:{value:0},uIdleBlend:{value:1},uCamDir:{value:x},uAtlas:{value:R.texture}},vertexShader:bR,fragmentShader:AR,transparent:!0,depthWrite:!1,depthTest:!1,blending:_l}),T=new Oi(nt,ne);T.frustumCulled=!1,p.add(T);const I=new gR(d);I.addPass(new vR(p,g));const ut=new fo(new _e(f,h),.3,.4,.46);I.addPass(ut);const et=new Map;let _t=null,Dt=!1,bt=0,Mt=0,wt=0,qt=0,F=1,Ae=0,Qt=0,Wt=1,Rt=0,ue=0,kt=!1;const N=()=>{const $=Array.from(et.values());return $.length<2?null:Math.hypot($[1].x-$[0].x,$[1].y-$[0].y)},A=$=>{et.set($.pointerId,{x:$.clientX,y:$.clientY}),et.size===1?(Dt=!0,bt=$.clientX,Mt=$.clientY,Rt=0,ue=0):et.size===2&&(Dt=!1,_t=N())},at=$=>{if(!et.has($.pointerId))return;if(et.set($.pointerId,{x:$.clientX,y:$.clientY}),et.size===2){const re=N();if(re&&_t){const De=_t/Math.max(10,re);Wt=ze.clamp(Wt*De,.55,1.85),kt=!0}_t=re;return}if(!Dt)return;const Bt=$.clientX-bt,Jt=$.clientY-Mt;bt=$.clientX,Mt=$.clientY;const Ot=-Bt*.0068,oe=Jt*.0046;Ae+=Ot,Qt=ze.clamp(Qt+oe,-1.05,1.25),Rt=Ot*.85,ue=oe*.85,kt=!0},mt=$=>{et.delete($.pointerId),et.size<2&&(_t=null),et.size===0&&(Dt=!1)},St=$=>{$.preventDefault();const Bt=Math.exp($.deltaY*.0012);Wt=ze.clamp(Wt*Bt,.55,1.85),kt=!0},ht=d.domElement;ht.style.touchAction="none",ht.addEventListener("pointerdown",A),ht.addEventListener("wheel",St,{passive:!1}),window.addEventListener("pointermove",at),window.addEventListener("pointerup",mt),window.addEventListener("pointercancel",mt);let jt=1;const Pt=()=>{Ae=0,Qt=0,Wt=1,Rt=0,ue=0,kt=!1},zt=($,Bt={})=>{const Jt=!!Bt.idle,Ot=!!Bt.instant,oe=Jt?1:0;jt=Ot?oe:ze.lerp(jt,oe,.06),!Dt&&!Ot&&(Ae+=Rt,Qt=ze.clamp(Qt+ue,-1.05,1.25),Rt*=.92,ue*=.92),Ot?(wt=typeof Bt.yawOffset=="number"?Bt.yawOffset:0,qt=typeof Bt.pitchOffset=="number"?Bt.pitchOffset:0,F=typeof Bt.zoom=="number"?Bt.zoom:1):(wt+=(Ae-wt)*.14,qt+=(Qt-qt)*.14,F+=(Wt-F)*.14);const re=typeof Bt.idleTime=="number"?Bt.idleTime:$;ne.uniforms.uTime.value=Jt?0:$,ne.uniforms.uIdleTime.value=re,ne.uniforms.uIdleBlend.value=jt,D.uniforms.uTime.value=Jt?re:$;const De=Jt?0:ml(20.2,26.2,$);ut.strength=ze.lerp(.3,.28,De),ut.threshold=ze.lerp(.46,.44,De),NR(Jt?re:$,g.aspect,Jt,wt,qt,F,kt||Ot,_,m),g.position.copy(_),g.lookAt(m),x.copy(_).sub(m).normalize(),ne.uniforms.uCamDir.value.copy(x),I.render()},pe=()=>{if(!s)return;const $=Math.max(1,s.clientWidth),Bt=Math.max(1,s.clientHeight);g.aspect=$/Bt,g.updateProjectionMatrix(),d.setSize($,Bt),I.setSize($,Bt),ut.resolution.set($,Bt)},Ct=new ResizeObserver(pe);return Ct.observe(s),o&&(o.current={renderAtTime:zt,resetCamera:Pt}),fetch("./portrait.bin").then($=>$.ok?$.arrayBuffer():Promise.reject(new Error(`portrait.bin HTTP ${$.status}`))).then($=>{if(u)return;const Bt=UR($,B.scales);Tt.array.set(Bt.pPosOrder),Kt.array.set(Bt.pColBright),Et.array.set(Bt.packedScales),Tt.needsUpdate=!0,Kt.needsUpdate=!0,Et.needsUpdate=!0}).catch($=>{console.warn("[FlowerScene] Could not load portrait.bin:",$)}).finally(()=>{u||(zt(0,{idle:!0,instant:!0}),e&&e())}),()=>{u=!0,Ct.disconnect(),ht.removeEventListener("pointerdown",A),ht.removeEventListener("wheel",St),window.removeEventListener("pointermove",at),window.removeEventListener("pointerup",mt),window.removeEventListener("pointercancel",mt),o&&(o.current=null),ft.dispose(),nt.dispose(),ne.dispose(),R.texture.dispose(),H.dispose(),D.dispose(),ut.dispose(),I.dispose(),d.dispose(),ht.parentNode===s&&s.removeChild(ht)}},[o,e]),Ft.jsx("div",{ref:i,className:"scene-canvas-host"})}const Ec=[[174.61,220,261.63,329.63,392],[146.83,220,261.63,329.63,349.23],[116.54,174.61,220,293.66,523.25],[130.81,196,293.66,329.63,392]],OR=6.5;function PR(o,e=3.8,i=2.6){const s=o.sampleRate,u=Math.floor(s*e),f=o.createBuffer(2,u,s);for(let h=0;h<2;h++){const d=f.getChannelData(h);for(let p=0;p<u;p++){const g=Math.pow(1-p/u,i);d[p]=(Math.random()*2-1)*g}}return f}function zR(){let o=null,e=null,i=null,s=null,u=null,f=[],h=0,d=!1,p=!1,g=!1,_=!1,m=!1,x=!1;const M=()=>{if(o)return o;const L=window.AudioContext||window.webkitAudioContext;if(!L)return null;o=new L,e=o.createGain(),e.gain.setValueAtTime(1e-4,o.currentTime),i=o.createBiquadFilter(),i.type="lowpass",i.frequency.setValueAtTime(520,o.currentTime),i.Q.setValueAtTime(.7,o.currentTime),s=o.createConvolver(),s.buffer=PR(o,4,2.5);const U=o.createGain();U.gain.setValueAtTime(.42,o.currentTime);const X=o.createGain();return X.gain.setValueAtTime(.72,o.currentTime),i.connect(U),i.connect(s),s.connect(X),U.connect(e),X.connect(e),e.connect(o.destination),o},b=(L=1.6)=>{if(!o)return;const U=o.currentTime,X=f;f=[];for(const G of X)try{G.gain.gain.cancelScheduledValues(U),G.gain.gain.setValueAtTime(Math.max(1e-4,G.gain.gain.value),U),G.gain.gain.linearRampToValueAtTime(1e-4,U+L),G.osc.stop(U+L+.08)}catch{}},w=L=>{if(!o||!i)return;const U=o.currentTime;b(2.4),L.forEach((X,G)=>{(G<2?[0]:[-4.5,4.5]).forEach(H=>{const D=o.createOscillator(),R=o.createGain();D.type=G===0?"sine":"triangle",D.frequency.setValueAtTime(X,U),D.detune.setValueAtTime(H,U);const B=G===0?.075:G===L.length-1?.024:.032;R.gain.setValueAtTime(1e-4,U),R.gain.linearRampToValueAtTime(B,U+2.4),D.connect(R),R.connect(i),D.start(U),f.push({osc:D,gain:R})})})},y=(L,U=.035)=>{if(!o||!s||d||g)return;const X=o.currentTime;L.forEach((G,P)=>{const H=X+P*.28,D=o.createOscillator(),R=o.createGain();D.type="sine",D.frequency.setValueAtTime(G,H),R.gain.setValueAtTime(1e-4,H),R.gain.linearRampToValueAtTime(U,H+.04),R.gain.exponentialRampToValueAtTime(1e-4,H+3.4),D.connect(R),R.connect(s),D.start(H),D.stop(H+3.6)})},S=()=>{u&&clearInterval(u),w(Ec[h%Ec.length]),h++,u=setInterval(()=>{!p||g||(w(Ec[h%Ec.length]),h++)},OR*1e3)},O=(L=.6)=>{if(!o||!e)return;const U=o.currentTime,X=d||g||!p?1e-4:.85;e.gain.cancelScheduledValues(U),e.gain.setValueAtTime(Math.max(1e-4,e.gain.value),U),e.gain.linearRampToValueAtTime(X,U+L)};return{start(){const L=M();L&&(L.state==="suspended"&&L.resume().catch(()=>{}),p=!0,g=!1,_=!1,m=!1,x=!1,h=0,i.frequency.setValueAtTime(480,L.currentTime),S(),O(1.6))},restart(){if(_=!1,m=!1,x=!1,h=0,!p){this.start();return}g=!1,o&&o.state==="suspended"&&o.resume().catch(()=>{}),o&&i&&(i.frequency.cancelScheduledValues(o.currentTime),i.frequency.linearRampToValueAtTime(480,o.currentTime+.8)),S(),O(.8)},updateTime(L){if(!o||!i||!p||g)return;const X=460+Math.min(1,Math.max(0,L/14))*720;i.frequency.setTargetAtTime(X,o.currentTime,.45),!_&&L>=6&&(_=!0,y([523.25,659.25,783.99],.025)),!m&&L>=21&&(m=!0,y([440,554.37,659.25,880],.024)),!x&&L>=27.5&&(x=!0,y([587.33,698.46,880,1046.5],.022))},setPaused(L){g=L,O(.35)},toggleMute(){return d=!d,O(.28),d},isMuted(){return d},dispose(){u&&clearInterval(u),b(.1),o&&(o.close().catch(()=>{}),o=null)}}}const cx={kz:{eyebrow:"117 тіл · 32 000 сөз",forYou:o=>`Саған арналады, ${o}`,hint:"дыбысты қосып, Play батырмасын бас",sentencesLabel:"сөйлем",languagesLabel:"тіл",phases:[{id:"bud",label:"бүршік",start:0},{id:"stem",label:"сабақ",start:2.8},{id:"bloom",label:"гүл",start:5.2},{id:"you",label:"сен",start:20.2},{id:"quote",label:"сөз",start:27.2}],quoteLine1:"117 тілде 32 000 рет «Мен сені жақсы көремін».",quoteLine2:"Бірақ бұл да аз.",rotateHint:"Саусақпен айналдырып, жақындатуға болады",replay:"Қайта көру"},ru:{eyebrow:"117 языков · 32 000 фраз",forYou:o=>`Для тебя, ${o}`,hint:"включи звук и нажми Play",sentencesLabel:"sentences",languagesLabel:"languages",phases:[{id:"bud",label:"bud",start:0},{id:"stem",label:"stem",start:2.8},{id:"bloom",label:"bloom",start:5.2},{id:"you",label:"you",start:20.2},{id:"quote",label:"quote",start:27.2}],quoteLine1:"32 000 раз «Я тебя люблю» на 117 языках.",quoteLine2:"И всё равно мало.",rotateHint:"Можно покрутить и приблизить пальцами",replay:"Смотреть сначала"}};function fx(o){const e=1-o;return 1-e*e*e}function BR(){return Ft.jsx("svg",{viewBox:"0 0 24 24",width:"28",height:"28",fill:"currentColor","aria-hidden":"true",children:Ft.jsx("path",{d:"M7.5 5.2v13.6a.9.9 0 0 0 1.38.76l10.9-6.8a.9.9 0 0 0 0-1.52l-10.9-6.8A.9.9 0 0 0 7.5 5.2Z"})})}function IR(){return Ft.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:[Ft.jsx("rect",{x:"6",y:"5",width:"4",height:"14",rx:"1.2"}),Ft.jsx("rect",{x:"14",y:"5",width:"4",height:"14",rx:"1.2"})]})}function FR(){return Ft.jsx("svg",{viewBox:"0 0 24 24",width:"15",height:"15",fill:"currentColor","aria-hidden":"true",children:Ft.jsx("path",{d:"M7 5.2v13.6a.8.8 0 0 0 1.24.67l10.6-6.8a.8.8 0 0 0 0-1.34L8.24 4.53A.8.8 0 0 0 7 5.2Z"})})}function HR({muted:o}){return o?Ft.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[Ft.jsx("path",{d:"M11 5 6 9H3v6h3l5 4V5Z"}),Ft.jsx("path",{d:"m16 9 5 6M21 9l-5 6"})]}):Ft.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[Ft.jsx("path",{d:"M11 5 6 9H3v6h3l5 4V5Z"}),Ft.jsx("path",{d:"M15.5 8.5a5 5 0 0 1 0 7"}),Ft.jsx("path",{d:"M18.8 5.8a9 9 0 0 1 0 12.4"})]})}function hx(){return Ft.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[Ft.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),Ft.jsx("path",{d:"M3 3v5h5"})]})}function GR(){const o=an.useMemo(()=>typeof window>"u"?new URLSearchParams:new URLSearchParams(window.location.search),[]),e=o.get("capture")==="1",i=(o.get("to")||"").trim().slice(0,48),s=(o.get("msg")||"").trim().slice(0,180),u=o.get("lang")==="kz"?"kz":"ru",f=an.useRef(null),h=an.useRef(null),d=an.useRef(0),p=an.useRef(0),g=an.useRef(!1),_=an.useRef(!1),m=an.useRef(null),x=an.useRef(null),M=an.useRef(!1),[b,w]=an.useState(u),[y,S]=an.useState(!1),[O,L]=an.useState(!1),[U,X]=an.useState(!1),[G,P]=an.useState(0),H=cx[b]||cx.ru;an.useEffect(()=>{const Tt=zR();return h.current=Tt,()=>{Tt.dispose(),h.current=null}},[]),an.useEffect(()=>{if(e)return window.__READY__=M.current?Promise.resolve(!0):new Promise(Tt=>{x.current=Tt}),window.__SET_VIEW__=({started:Tt=!1,time:Kt=0,yawOffset:ne=0,pitchOffset:T=0,zoom:I=1,lang:ut}={})=>{const et=Math.max(0,Number(Kt)||0);return g.current=!!Tt,d.current=et,p.current=et,(ut==="kz"||ut==="ru")&&w(ut),S(!!Tt),P(et),f.current&&f.current.renderAtTime(et,{idle:!Tt,idleTime:et,instant:!0,yawOffset:ne,pitchOffset:T,zoom:I}),!0},()=>{delete window.__SET_VIEW__,delete window.__READY__}},[e]);const D=an.useCallback(()=>{M.current=!0,x.current&&x.current(!0)},[]);an.useEffect(()=>{if(e)return;let Tt=0,Kt=0;const ne=T=>{m.current===null&&(m.current=T);const I=Math.min(.1,(T-m.current)/1e3);m.current=T,g.current?(_.current||(d.current+=I,h.current&&h.current.updateTime(d.current)),f.current&&f.current.renderAtTime(d.current,{idle:!1}),T-Kt>36&&(P(d.current),Kt=T)):(p.current+=I,f.current&&f.current.renderAtTime(0,{idle:!0,idleTime:p.current})),Tt=requestAnimationFrame(ne)};return Tt=requestAnimationFrame(ne),()=>cancelAnimationFrame(Tt)},[e]);const R=()=>{h.current&&h.current.start(),f.current&&f.current.resetCamera(),g.current=!0,_.current=!1,d.current=0,m.current=null,S(!0),L(!1),P(0)},B=()=>{d.current=0,_.current=!1,m.current=null,L(!1),P(0),h.current&&h.current.restart(),f.current&&(f.current.resetCamera(),f.current.renderAtTime(0,{idle:!1}))},ft=()=>{const Tt=!_.current;_.current=Tt,L(Tt),h.current&&h.current.setPaused(Tt)},nt=()=>{h.current&&X(h.current.toggleMute())},J=Tt=>{d.current=Tt,P(Tt),f.current&&(f.current.resetCamera(),f.current.renderAtTime(Tt,{idle:!1}))},pt=fx(Math.min(1,G/5.2)),Y=Math.round(pt*$e),rt=fx(Math.min(1,G/2.2)),j=Math.max(1,Math.round(rt*xR)),xt=Math.min(100,G/wR*100),Et=y&&G>=27.2;return Ft.jsxs("main",{className:"experience",children:[Ft.jsx(LR,{renderApiRef:f,onReady:D}),Ft.jsx("div",{className:"vignette","aria-hidden":"true"}),Ft.jsxs("section",{className:`start-overlay ${y?"hidden":""}`,"aria-hidden":y,children:[Ft.jsxs("div",{className:"lang-pill start-lang",role:"group","aria-label":"Language switch",children:[Ft.jsx("button",{type:"button",className:b==="kz"?"active":"",onClick:()=>w("kz"),children:"ҚАЗ"}),Ft.jsx("button",{type:"button",className:b==="ru"?"active":"",onClick:()=>w("ru"),children:"РУС"})]}),Ft.jsx("p",{className:"start-eyebrow",children:H.eyebrow}),i&&Ft.jsx("p",{className:"start-for",children:H.forYou(i)}),Ft.jsx("h1",{className:"start-title",children:"Language of Love"}),Ft.jsxs("button",{type:"button",className:"play-orb",onClick:R,"aria-label":"Play",children:[Ft.jsx("span",{className:"play-ring ring-a","aria-hidden":"true"}),Ft.jsx("span",{className:"play-ring ring-b","aria-hidden":"true"}),Ft.jsx("span",{className:"play-core",children:Ft.jsx(BR,{})})]}),Ft.jsx("p",{className:"start-hint",children:H.hint})]}),Ft.jsxs("header",{className:`top-hud ${y?"visible":""} ${Et?"soft":""}`,children:[Ft.jsxs("div",{className:"hud-counters",children:[Ft.jsxs("div",{className:"hud-block",children:[Ft.jsx("span",{className:"hud-label",children:H.sentencesLabel}),Ft.jsxs("div",{className:"hud-value-row",children:[Ft.jsx("span",{className:"hud-value",children:Y.toLocaleString("en-US")}),Ft.jsx("span",{className:"hud-total",children:"/ 32,000"})]})]}),Ft.jsxs("div",{className:"hud-block",children:[Ft.jsx("span",{className:"hud-label",children:H.languagesLabel}),Ft.jsxs("div",{className:"hud-value-row",children:[Ft.jsx("span",{className:"hud-value",children:j}),Ft.jsx("span",{className:"hud-total",children:"/ 117"})]})]})]}),Ft.jsxs("div",{className:"controls",children:[Ft.jsxs("div",{className:"lang-pill compact",role:"group","aria-label":"Language switch",children:[Ft.jsx("button",{type:"button",className:b==="kz"?"active":"",onClick:()=>w("kz"),children:"ҚАЗ"}),Ft.jsx("button",{type:"button",className:b==="ru"?"active":"",onClick:()=>w("ru"),children:"РУС"})]}),Ft.jsx("button",{type:"button",className:"icon-btn",onClick:nt,"aria-label":U?"Sound on":"Mute",children:Ft.jsx(HR,{muted:U})}),Ft.jsx("button",{type:"button",className:"icon-btn",onClick:ft,"aria-label":O?"Play":"Pause",children:O?Ft.jsx(FR,{}):Ft.jsx(IR,{})}),Ft.jsx("button",{type:"button",className:"icon-btn",onClick:B,"aria-label":H.replay,children:Ft.jsx(hx,{})})]})]}),Ft.jsx("section",{className:`quote-overlay ${Et?"visible":""}`,"aria-live":"polite",children:Ft.jsxs("div",{className:"quote-card",children:[i&&Ft.jsx("p",{className:"quote-for",children:H.forYou(i)}),s?Ft.jsx("p",{className:"quote-text",children:s}):Ft.jsxs("p",{className:"quote-text",children:[H.quoteLine1,Ft.jsx("br",{}),Ft.jsx("span",{children:H.quoteLine2})]}),Ft.jsx("p",{className:"rotate-hint",children:H.rotateHint}),Ft.jsxs("button",{type:"button",className:"replay-pill",onClick:B,children:[Ft.jsx(hx,{}),Ft.jsx("span",{children:H.replay})]})]})}),Ft.jsxs("footer",{className:`bottom-hud ${y?"visible":""}`,children:[Ft.jsx("div",{className:"progress-track",children:Ft.jsx("div",{className:"progress-fill",style:{width:`${xt}%`}})}),Ft.jsx("div",{className:"phase-dots",children:H.phases.map((Tt,Kt)=>{const ne=H.phases[Kt+1],T=G>=Tt.start&&(!ne||G<ne.start),I=G>=Tt.start;return Ft.jsxs("button",{type:"button",className:`phase-btn ${T?"active":I?"past":""}`,onClick:()=>J(Tt.start),children:[Ft.jsx("span",{className:"phase-dot"}),Ft.jsx("span",{children:Tt.label})]},Tt.id)})})]})]})}HM.createRoot(document.getElementById("root")).render(Ft.jsx(LM.StrictMode,{children:Ft.jsx(GR,{})}));
