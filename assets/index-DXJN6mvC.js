(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();var iu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Dh(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Cx={exports:{}},Hu={},Rx={exports:{}},Ye={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var La=Symbol.for("react.element"),zS=Symbol.for("react.portal"),HS=Symbol.for("react.fragment"),VS=Symbol.for("react.strict_mode"),GS=Symbol.for("react.profiler"),WS=Symbol.for("react.provider"),XS=Symbol.for("react.context"),jS=Symbol.for("react.forward_ref"),qS=Symbol.for("react.suspense"),$S=Symbol.for("react.memo"),YS=Symbol.for("react.lazy"),Sm=Symbol.iterator;function KS(t){return t===null||typeof t!="object"?null:(t=Sm&&t[Sm]||t["@@iterator"],typeof t=="function"?t:null)}var Px={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Lx=Object.assign,Ix={};function ys(t,e,n){this.props=t,this.context=e,this.refs=Ix,this.updater=n||Px}ys.prototype.isReactComponent={};ys.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ys.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function kx(){}kx.prototype=ys.prototype;function Nh(t,e,n){this.props=t,this.context=e,this.refs=Ix,this.updater=n||Px}var Fh=Nh.prototype=new kx;Fh.constructor=Nh;Lx(Fh,ys.prototype);Fh.isPureReactComponent=!0;var Mm=Array.isArray,Dx=Object.prototype.hasOwnProperty,Uh={current:null},Nx={key:!0,ref:!0,__self:!0,__source:!0};function Fx(t,e,n){var i,r={},o=null,s=null;if(e!=null)for(i in e.ref!==void 0&&(s=e.ref),e.key!==void 0&&(o=""+e.key),e)Dx.call(e,i)&&!Nx.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:La,type:t,key:o,ref:s,props:r,_owner:Uh.current}}function ZS(t,e){return{$$typeof:La,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Oh(t){return typeof t=="object"&&t!==null&&t.$$typeof===La}function QS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Em=/\/+/g;function gc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?QS(""+t.key):e.toString(36)}function Ul(t,e,n,i,r){var o=typeof t;(o==="undefined"||o==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(o){case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case La:case zS:s=!0}}if(s)return s=t,r=r(s),t=i===""?"."+gc(s,0):i,Mm(r)?(n="",t!=null&&(n=t.replace(Em,"$&/")+"/"),Ul(r,e,n,"",function(u){return u})):r!=null&&(Oh(r)&&(r=ZS(r,n+(!r.key||s&&s.key===r.key?"":(""+r.key).replace(Em,"$&/")+"/")+t)),e.push(r)),1;if(s=0,i=i===""?".":i+":",Mm(t))for(var a=0;a<t.length;a++){o=t[a];var l=i+gc(o,a);s+=Ul(o,e,n,l,r)}else if(l=KS(t),typeof l=="function")for(t=l.call(t),a=0;!(o=t.next()).done;)o=o.value,l=i+gc(o,a++),s+=Ul(o,e,n,l,r);else if(o==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return s}function Xa(t,e,n){if(t==null)return t;var i=[],r=0;return Ul(t,i,"","",function(o){return e.call(n,o,r++)}),i}function JS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var yn={current:null},Ol={transition:null},e1={ReactCurrentDispatcher:yn,ReactCurrentBatchConfig:Ol,ReactCurrentOwner:Uh};function Ux(){throw Error("act(...) is not supported in production builds of React.")}Ye.Children={map:Xa,forEach:function(t,e,n){Xa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Xa(t,function(){e++}),e},toArray:function(t){return Xa(t,function(e){return e})||[]},only:function(t){if(!Oh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ye.Component=ys;Ye.Fragment=HS;Ye.Profiler=GS;Ye.PureComponent=Nh;Ye.StrictMode=VS;Ye.Suspense=qS;Ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=e1;Ye.act=Ux;Ye.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Lx({},t.props),r=t.key,o=t.ref,s=t._owner;if(e!=null){if(e.ref!==void 0&&(o=e.ref,s=Uh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Dx.call(e,l)&&!Nx.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:La,type:t.type,key:r,ref:o,props:i,_owner:s}};Ye.createContext=function(t){return t={$$typeof:XS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:WS,_context:t},t.Consumer=t};Ye.createElement=Fx;Ye.createFactory=function(t){var e=Fx.bind(null,t);return e.type=t,e};Ye.createRef=function(){return{current:null}};Ye.forwardRef=function(t){return{$$typeof:jS,render:t}};Ye.isValidElement=Oh;Ye.lazy=function(t){return{$$typeof:YS,_payload:{_status:-1,_result:t},_init:JS}};Ye.memo=function(t,e){return{$$typeof:$S,type:t,compare:e===void 0?null:e}};Ye.startTransition=function(t){var e=Ol.transition;Ol.transition={};try{t()}finally{Ol.transition=e}};Ye.unstable_act=Ux;Ye.useCallback=function(t,e){return yn.current.useCallback(t,e)};Ye.useContext=function(t){return yn.current.useContext(t)};Ye.useDebugValue=function(){};Ye.useDeferredValue=function(t){return yn.current.useDeferredValue(t)};Ye.useEffect=function(t,e){return yn.current.useEffect(t,e)};Ye.useId=function(){return yn.current.useId()};Ye.useImperativeHandle=function(t,e,n){return yn.current.useImperativeHandle(t,e,n)};Ye.useInsertionEffect=function(t,e){return yn.current.useInsertionEffect(t,e)};Ye.useLayoutEffect=function(t,e){return yn.current.useLayoutEffect(t,e)};Ye.useMemo=function(t,e){return yn.current.useMemo(t,e)};Ye.useReducer=function(t,e,n){return yn.current.useReducer(t,e,n)};Ye.useRef=function(t){return yn.current.useRef(t)};Ye.useState=function(t){return yn.current.useState(t)};Ye.useSyncExternalStore=function(t,e,n){return yn.current.useSyncExternalStore(t,e,n)};Ye.useTransition=function(){return yn.current.useTransition()};Ye.version="18.3.1";Rx.exports=Ye;var rt=Rx.exports;const t1=Dh(rt);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n1=rt,i1=Symbol.for("react.element"),r1=Symbol.for("react.fragment"),o1=Object.prototype.hasOwnProperty,s1=n1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a1={key:!0,ref:!0,__self:!0,__source:!0};function Ox(t,e,n){var i,r={},o=null,s=null;n!==void 0&&(o=""+n),e.key!==void 0&&(o=""+e.key),e.ref!==void 0&&(s=e.ref);for(i in e)o1.call(e,i)&&!a1.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:i1,type:t,key:o,ref:s,props:r,_owner:s1.current}}Hu.Fragment=r1;Hu.jsx=Ox;Hu.jsxs=Ox;Cx.exports=Hu;var Q=Cx.exports,Of={},Bx={exports:{}},Gn={},zx={exports:{}},Hx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,Y){var A=H.length;H.push(Y);e:for(;0<A;){var re=A-1>>>1,fe=H[re];if(0<r(fe,Y))H[re]=Y,H[A]=fe,A=re;else break e}}function n(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var Y=H[0],A=H.pop();if(A!==Y){H[0]=A;e:for(var re=0,fe=H.length,k=fe>>>1;re<k;){var Ne=2*(re+1)-1,Pe=H[Ne],Z=Ne+1,he=H[Z];if(0>r(Pe,A))Z<fe&&0>r(he,Pe)?(H[re]=he,H[Z]=A,re=Z):(H[re]=Pe,H[Ne]=A,re=Ne);else if(Z<fe&&0>r(he,A))H[re]=he,H[Z]=A,re=Z;else break e}}return Y}function r(H,Y){var A=H.sortIndex-Y.sortIndex;return A!==0?A:H.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;t.unstable_now=function(){return o.now()}}else{var s=Date,a=s.now();t.unstable_now=function(){return s.now()-a}}var l=[],u=[],f=1,c=null,d=3,h=!1,m=!1,v=!1,x=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(H){for(var Y=n(u);Y!==null;){if(Y.callback===null)i(u);else if(Y.startTime<=H)i(u),Y.sortIndex=Y.expirationTime,e(l,Y);else break;Y=n(u)}}function w(H){if(v=!1,_(H),!m)if(n(l)!==null)m=!0,G(C);else{var Y=n(u);Y!==null&&z(w,Y.startTime-H)}}function C(H,Y){m=!1,v&&(v=!1,p(S),S=-1),h=!0;var A=d;try{for(_(Y),c=n(l);c!==null&&(!(c.expirationTime>Y)||H&&!L());){var re=c.callback;if(typeof re=="function"){c.callback=null,d=c.priorityLevel;var fe=re(c.expirationTime<=Y);Y=t.unstable_now(),typeof fe=="function"?c.callback=fe:c===n(l)&&i(l),_(Y)}else i(l);c=n(l)}if(c!==null)var k=!0;else{var Ne=n(u);Ne!==null&&z(w,Ne.startTime-Y),k=!1}return k}finally{c=null,d=A,h=!1}}var M=!1,R=null,S=-1,P=5,T=-1;function L(){return!(t.unstable_now()-T<P)}function D(){if(R!==null){var H=t.unstable_now();T=H;var Y=!0;try{Y=R(!0,H)}finally{Y?V():(M=!1,R=null)}}else M=!1}var V;if(typeof g=="function")V=function(){g(D)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,N=$.port2;$.port1.onmessage=D,V=function(){N.postMessage(null)}}else V=function(){x(D,0)};function G(H){R=H,M||(M=!0,V())}function z(H,Y){S=x(function(){H(t.unstable_now())},Y)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){m||h||(m=!0,G(C))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(H){switch(d){case 1:case 2:case 3:var Y=3;break;default:Y=d}var A=d;d=Y;try{return H()}finally{d=A}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,Y){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var A=d;d=H;try{return Y()}finally{d=A}},t.unstable_scheduleCallback=function(H,Y,A){var re=t.unstable_now();switch(typeof A=="object"&&A!==null?(A=A.delay,A=typeof A=="number"&&0<A?re+A:re):A=re,H){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=A+fe,H={id:f++,callback:Y,priorityLevel:H,startTime:A,expirationTime:fe,sortIndex:-1},A>re?(H.sortIndex=A,e(u,H),n(l)===null&&H===n(u)&&(v?(p(S),S=-1):v=!0,z(w,A-re))):(H.sortIndex=fe,e(l,H),m||h||(m=!0,G(C))),H},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(H){var Y=d;return function(){var A=d;d=Y;try{return H.apply(this,arguments)}finally{d=A}}}})(Hx);zx.exports=Hx;var l1=zx.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u1=rt,Vn=l1;function se(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Vx=new Set,ua={};function _o(t,e){ls(t,e),ls(t+"Capture",e)}function ls(t,e){for(ua[t]=e,t=0;t<e.length;t++)Vx.add(e[t])}var Ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Bf=Object.prototype.hasOwnProperty,c1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,wm={},Tm={};function f1(t){return Bf.call(Tm,t)?!0:Bf.call(wm,t)?!1:c1.test(t)?Tm[t]=!0:(wm[t]=!0,!1)}function d1(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function h1(t,e,n,i){if(e===null||typeof e>"u"||d1(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Sn(t,e,n,i,r,o,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=o,this.removeEmptyString=s}var tn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){tn[t]=new Sn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];tn[e]=new Sn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){tn[t]=new Sn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){tn[t]=new Sn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){tn[t]=new Sn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){tn[t]=new Sn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){tn[t]=new Sn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){tn[t]=new Sn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){tn[t]=new Sn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Bh=/[\-:]([a-z])/g;function zh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Bh,zh);tn[e]=new Sn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Bh,zh);tn[e]=new Sn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Bh,zh);tn[e]=new Sn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){tn[t]=new Sn(t,1,!1,t.toLowerCase(),null,!1,!1)});tn.xlinkHref=new Sn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){tn[t]=new Sn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Hh(t,e,n,i){var r=tn.hasOwnProperty(e)?tn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(h1(e,n,r,i)&&(n=null),i||r===null?f1(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var sr=u1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ja=Symbol.for("react.element"),Ho=Symbol.for("react.portal"),Vo=Symbol.for("react.fragment"),Vh=Symbol.for("react.strict_mode"),zf=Symbol.for("react.profiler"),Gx=Symbol.for("react.provider"),Wx=Symbol.for("react.context"),Gh=Symbol.for("react.forward_ref"),Hf=Symbol.for("react.suspense"),Vf=Symbol.for("react.suspense_list"),Wh=Symbol.for("react.memo"),vr=Symbol.for("react.lazy"),Xx=Symbol.for("react.offscreen"),bm=Symbol.iterator;function As(t){return t===null||typeof t!="object"?null:(t=bm&&t[bm]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Object.assign,xc;function Xs(t){if(xc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);xc=e&&e[1]||""}return`
`+xc+t}var _c=!1;function vc(t,e){if(!t||_c)return"";_c=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),o=i.stack.split(`
`),s=r.length-1,a=o.length-1;1<=s&&0<=a&&r[s]!==o[a];)a--;for(;1<=s&&0<=a;s--,a--)if(r[s]!==o[a]){if(s!==1||a!==1)do if(s--,a--,0>a||r[s]!==o[a]){var l=`
`+r[s].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=s&&0<=a);break}}}finally{_c=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Xs(t):""}function p1(t){switch(t.tag){case 5:return Xs(t.type);case 16:return Xs("Lazy");case 13:return Xs("Suspense");case 19:return Xs("SuspenseList");case 0:case 2:case 15:return t=vc(t.type,!1),t;case 11:return t=vc(t.type.render,!1),t;case 1:return t=vc(t.type,!0),t;default:return""}}function Gf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Vo:return"Fragment";case Ho:return"Portal";case zf:return"Profiler";case Vh:return"StrictMode";case Hf:return"Suspense";case Vf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Wx:return(t.displayName||"Context")+".Consumer";case Gx:return(t._context.displayName||"Context")+".Provider";case Gh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Wh:return e=t.displayName||null,e!==null?e:Gf(t.type)||"Memo";case vr:e=t._payload,t=t._init;try{return Gf(t(e))}catch{}}return null}function m1(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Gf(e);case 8:return e===Vh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Nr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jx(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function g1(t){var e=jx(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,o=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(s){i=""+s,o.call(this,s)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function qa(t){t._valueTracker||(t._valueTracker=g1(t))}function qx(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=jx(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ru(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Wf(t,e){var n=e.checked;return Rt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Am(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Nr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function $x(t,e){e=e.checked,e!=null&&Hh(t,"checked",e,!1)}function Xf(t,e){$x(t,e);var n=Nr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?jf(t,e.type,n):e.hasOwnProperty("defaultValue")&&jf(t,e.type,Nr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Cm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function jf(t,e,n){(e!=="number"||ru(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var js=Array.isArray;function es(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Nr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function qf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(se(91));return Rt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Rm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(se(92));if(js(n)){if(1<n.length)throw Error(se(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Nr(n)}}function Yx(t,e){var n=Nr(e.value),i=Nr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Pm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Kx(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $f(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Kx(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var $a,Zx=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for($a=$a||document.createElement("div"),$a.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=$a.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function ca(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Zs={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},x1=["Webkit","ms","Moz","O"];Object.keys(Zs).forEach(function(t){x1.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Zs[e]=Zs[t]})});function Qx(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Zs.hasOwnProperty(t)&&Zs[t]?(""+e).trim():e+"px"}function Jx(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Qx(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var _1=Rt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Yf(t,e){if(e){if(_1[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(se(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(se(62))}}function Kf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Zf=null;function Xh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Qf=null,ts=null,ns=null;function Lm(t){if(t=Da(t)){if(typeof Qf!="function")throw Error(se(280));var e=t.stateNode;e&&(e=ju(e),Qf(t.stateNode,t.type,e))}}function e_(t){ts?ns?ns.push(t):ns=[t]:ts=t}function t_(){if(ts){var t=ts,e=ns;if(ns=ts=null,Lm(t),e)for(t=0;t<e.length;t++)Lm(e[t])}}function n_(t,e){return t(e)}function i_(){}var yc=!1;function r_(t,e,n){if(yc)return t(e,n);yc=!0;try{return n_(t,e,n)}finally{yc=!1,(ts!==null||ns!==null)&&(i_(),t_())}}function fa(t,e){var n=t.stateNode;if(n===null)return null;var i=ju(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(se(231,e,typeof n));return n}var Jf=!1;if(Ji)try{var Cs={};Object.defineProperty(Cs,"passive",{get:function(){Jf=!0}}),window.addEventListener("test",Cs,Cs),window.removeEventListener("test",Cs,Cs)}catch{Jf=!1}function v1(t,e,n,i,r,o,s,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var Qs=!1,ou=null,su=!1,ed=null,y1={onError:function(t){Qs=!0,ou=t}};function S1(t,e,n,i,r,o,s,a,l){Qs=!1,ou=null,v1.apply(y1,arguments)}function M1(t,e,n,i,r,o,s,a,l){if(S1.apply(this,arguments),Qs){if(Qs){var u=ou;Qs=!1,ou=null}else throw Error(se(198));su||(su=!0,ed=u)}}function vo(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function o_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Im(t){if(vo(t)!==t)throw Error(se(188))}function E1(t){var e=t.alternate;if(!e){if(e=vo(t),e===null)throw Error(se(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var o=r.alternate;if(o===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===n)return Im(r),t;if(o===i)return Im(r),e;o=o.sibling}throw Error(se(188))}if(n.return!==i.return)n=r,i=o;else{for(var s=!1,a=r.child;a;){if(a===n){s=!0,n=r,i=o;break}if(a===i){s=!0,i=r,n=o;break}a=a.sibling}if(!s){for(a=o.child;a;){if(a===n){s=!0,n=o,i=r;break}if(a===i){s=!0,i=o,n=r;break}a=a.sibling}if(!s)throw Error(se(189))}}if(n.alternate!==i)throw Error(se(190))}if(n.tag!==3)throw Error(se(188));return n.stateNode.current===n?t:e}function s_(t){return t=E1(t),t!==null?a_(t):null}function a_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=a_(t);if(e!==null)return e;t=t.sibling}return null}var l_=Vn.unstable_scheduleCallback,km=Vn.unstable_cancelCallback,w1=Vn.unstable_shouldYield,T1=Vn.unstable_requestPaint,Ut=Vn.unstable_now,b1=Vn.unstable_getCurrentPriorityLevel,jh=Vn.unstable_ImmediatePriority,u_=Vn.unstable_UserBlockingPriority,au=Vn.unstable_NormalPriority,A1=Vn.unstable_LowPriority,c_=Vn.unstable_IdlePriority,Vu=null,Ci=null;function C1(t){if(Ci&&typeof Ci.onCommitFiberRoot=="function")try{Ci.onCommitFiberRoot(Vu,t,void 0,(t.current.flags&128)===128)}catch{}}var hi=Math.clz32?Math.clz32:L1,R1=Math.log,P1=Math.LN2;function L1(t){return t>>>=0,t===0?32:31-(R1(t)/P1|0)|0}var Ya=64,Ka=4194304;function qs(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function lu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,o=t.pingedLanes,s=n&268435455;if(s!==0){var a=s&~r;a!==0?i=qs(a):(o&=s,o!==0&&(i=qs(o)))}else s=n&~r,s!==0?i=qs(s):o!==0&&(i=qs(o));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,o=e&-e,r>=o||r===16&&(o&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-hi(e),r=1<<n,i|=t[n],e&=~r;return i}function I1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function k1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,o=t.pendingLanes;0<o;){var s=31-hi(o),a=1<<s,l=r[s];l===-1?(!(a&n)||a&i)&&(r[s]=I1(a,e)):l<=e&&(t.expiredLanes|=a),o&=~a}}function td(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function f_(){var t=Ya;return Ya<<=1,!(Ya&4194240)&&(Ya=64),t}function Sc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ia(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-hi(e),t[e]=n}function D1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-hi(n),o=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~o}}function qh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-hi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var lt=0;function d_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var h_,$h,p_,m_,g_,nd=!1,Za=[],Ar=null,Cr=null,Rr=null,da=new Map,ha=new Map,Sr=[],N1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Dm(t,e){switch(t){case"focusin":case"focusout":Ar=null;break;case"dragenter":case"dragleave":Cr=null;break;case"mouseover":case"mouseout":Rr=null;break;case"pointerover":case"pointerout":da.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ha.delete(e.pointerId)}}function Rs(t,e,n,i,r,o){return t===null||t.nativeEvent!==o?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:o,targetContainers:[r]},e!==null&&(e=Da(e),e!==null&&$h(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function F1(t,e,n,i,r){switch(e){case"focusin":return Ar=Rs(Ar,t,e,n,i,r),!0;case"dragenter":return Cr=Rs(Cr,t,e,n,i,r),!0;case"mouseover":return Rr=Rs(Rr,t,e,n,i,r),!0;case"pointerover":var o=r.pointerId;return da.set(o,Rs(da.get(o)||null,t,e,n,i,r)),!0;case"gotpointercapture":return o=r.pointerId,ha.set(o,Rs(ha.get(o)||null,t,e,n,i,r)),!0}return!1}function x_(t){var e=eo(t.target);if(e!==null){var n=vo(e);if(n!==null){if(e=n.tag,e===13){if(e=o_(n),e!==null){t.blockedOn=e,g_(t.priority,function(){p_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Bl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=id(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Zf=i,n.target.dispatchEvent(i),Zf=null}else return e=Da(n),e!==null&&$h(e),t.blockedOn=n,!1;e.shift()}return!0}function Nm(t,e,n){Bl(t)&&n.delete(e)}function U1(){nd=!1,Ar!==null&&Bl(Ar)&&(Ar=null),Cr!==null&&Bl(Cr)&&(Cr=null),Rr!==null&&Bl(Rr)&&(Rr=null),da.forEach(Nm),ha.forEach(Nm)}function Ps(t,e){t.blockedOn===e&&(t.blockedOn=null,nd||(nd=!0,Vn.unstable_scheduleCallback(Vn.unstable_NormalPriority,U1)))}function pa(t){function e(r){return Ps(r,t)}if(0<Za.length){Ps(Za[0],t);for(var n=1;n<Za.length;n++){var i=Za[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ar!==null&&Ps(Ar,t),Cr!==null&&Ps(Cr,t),Rr!==null&&Ps(Rr,t),da.forEach(e),ha.forEach(e),n=0;n<Sr.length;n++)i=Sr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Sr.length&&(n=Sr[0],n.blockedOn===null);)x_(n),n.blockedOn===null&&Sr.shift()}var is=sr.ReactCurrentBatchConfig,uu=!0;function O1(t,e,n,i){var r=lt,o=is.transition;is.transition=null;try{lt=1,Yh(t,e,n,i)}finally{lt=r,is.transition=o}}function B1(t,e,n,i){var r=lt,o=is.transition;is.transition=null;try{lt=4,Yh(t,e,n,i)}finally{lt=r,is.transition=o}}function Yh(t,e,n,i){if(uu){var r=id(t,e,n,i);if(r===null)Lc(t,e,i,cu,n),Dm(t,i);else if(F1(r,t,e,n,i))i.stopPropagation();else if(Dm(t,i),e&4&&-1<N1.indexOf(t)){for(;r!==null;){var o=Da(r);if(o!==null&&h_(o),o=id(t,e,n,i),o===null&&Lc(t,e,i,cu,n),o===r)break;r=o}r!==null&&i.stopPropagation()}else Lc(t,e,i,null,n)}}var cu=null;function id(t,e,n,i){if(cu=null,t=Xh(i),t=eo(t),t!==null)if(e=vo(t),e===null)t=null;else if(n=e.tag,n===13){if(t=o_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return cu=t,null}function __(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(b1()){case jh:return 1;case u_:return 4;case au:case A1:return 16;case c_:return 536870912;default:return 16}default:return 16}}var wr=null,Kh=null,zl=null;function v_(){if(zl)return zl;var t,e=Kh,n=e.length,i,r="value"in wr?wr.value:wr.textContent,o=r.length;for(t=0;t<n&&e[t]===r[t];t++);var s=n-t;for(i=1;i<=s&&e[n-i]===r[o-i];i++);return zl=r.slice(t,1<i?1-i:void 0)}function Hl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Qa(){return!0}function Fm(){return!1}function Wn(t){function e(n,i,r,o,s){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Qa:Fm,this.isPropagationStopped=Fm,this}return Rt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Qa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Qa)},persist:function(){},isPersistent:Qa}),e}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zh=Wn(Ss),ka=Rt({},Ss,{view:0,detail:0}),z1=Wn(ka),Mc,Ec,Ls,Gu=Rt({},ka,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ls&&(Ls&&t.type==="mousemove"?(Mc=t.screenX-Ls.screenX,Ec=t.screenY-Ls.screenY):Ec=Mc=0,Ls=t),Mc)},movementY:function(t){return"movementY"in t?t.movementY:Ec}}),Um=Wn(Gu),H1=Rt({},Gu,{dataTransfer:0}),V1=Wn(H1),G1=Rt({},ka,{relatedTarget:0}),wc=Wn(G1),W1=Rt({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),X1=Wn(W1),j1=Rt({},Ss,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),q1=Wn(j1),$1=Rt({},Ss,{data:0}),Om=Wn($1),Y1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},K1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Z1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Q1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Z1[t])?!!e[t]:!1}function Qh(){return Q1}var J1=Rt({},ka,{key:function(t){if(t.key){var e=Y1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?K1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qh,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),eM=Wn(J1),tM=Rt({},Gu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bm=Wn(tM),nM=Rt({},ka,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qh}),iM=Wn(nM),rM=Rt({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),oM=Wn(rM),sM=Rt({},Gu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),aM=Wn(sM),lM=[9,13,27,32],Jh=Ji&&"CompositionEvent"in window,Js=null;Ji&&"documentMode"in document&&(Js=document.documentMode);var uM=Ji&&"TextEvent"in window&&!Js,y_=Ji&&(!Jh||Js&&8<Js&&11>=Js),zm=" ",Hm=!1;function S_(t,e){switch(t){case"keyup":return lM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function M_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Go=!1;function cM(t,e){switch(t){case"compositionend":return M_(e);case"keypress":return e.which!==32?null:(Hm=!0,zm);case"textInput":return t=e.data,t===zm&&Hm?null:t;default:return null}}function fM(t,e){if(Go)return t==="compositionend"||!Jh&&S_(t,e)?(t=v_(),zl=Kh=wr=null,Go=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return y_&&e.locale!=="ko"?null:e.data;default:return null}}var dM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!dM[t.type]:e==="textarea"}function E_(t,e,n,i){e_(i),e=fu(e,"onChange"),0<e.length&&(n=new Zh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ea=null,ma=null;function hM(t){D_(t,0)}function Wu(t){var e=jo(t);if(qx(e))return t}function pM(t,e){if(t==="change")return e}var w_=!1;if(Ji){var Tc;if(Ji){var bc="oninput"in document;if(!bc){var Gm=document.createElement("div");Gm.setAttribute("oninput","return;"),bc=typeof Gm.oninput=="function"}Tc=bc}else Tc=!1;w_=Tc&&(!document.documentMode||9<document.documentMode)}function Wm(){ea&&(ea.detachEvent("onpropertychange",T_),ma=ea=null)}function T_(t){if(t.propertyName==="value"&&Wu(ma)){var e=[];E_(e,ma,t,Xh(t)),r_(hM,e)}}function mM(t,e,n){t==="focusin"?(Wm(),ea=e,ma=n,ea.attachEvent("onpropertychange",T_)):t==="focusout"&&Wm()}function gM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wu(ma)}function xM(t,e){if(t==="click")return Wu(e)}function _M(t,e){if(t==="input"||t==="change")return Wu(e)}function vM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var gi=typeof Object.is=="function"?Object.is:vM;function ga(t,e){if(gi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Bf.call(e,r)||!gi(t[r],e[r]))return!1}return!0}function Xm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function jm(t,e){var n=Xm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Xm(n)}}function b_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?b_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function A_(){for(var t=window,e=ru();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ru(t.document)}return e}function ep(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function yM(t){var e=A_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&b_(n.ownerDocument.documentElement,n)){if(i!==null&&ep(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,o=Math.min(i.start,r);i=i.end===void 0?o:Math.min(i.end,r),!t.extend&&o>i&&(r=i,i=o,o=r),r=jm(n,o);var s=jm(n,i);r&&s&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==s.node||t.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),o>i?(t.addRange(e),t.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var SM=Ji&&"documentMode"in document&&11>=document.documentMode,Wo=null,rd=null,ta=null,od=!1;function qm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;od||Wo==null||Wo!==ru(i)||(i=Wo,"selectionStart"in i&&ep(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ta&&ga(ta,i)||(ta=i,i=fu(rd,"onSelect"),0<i.length&&(e=new Zh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Wo)))}function Ja(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Xo={animationend:Ja("Animation","AnimationEnd"),animationiteration:Ja("Animation","AnimationIteration"),animationstart:Ja("Animation","AnimationStart"),transitionend:Ja("Transition","TransitionEnd")},Ac={},C_={};Ji&&(C_=document.createElement("div").style,"AnimationEvent"in window||(delete Xo.animationend.animation,delete Xo.animationiteration.animation,delete Xo.animationstart.animation),"TransitionEvent"in window||delete Xo.transitionend.transition);function Xu(t){if(Ac[t])return Ac[t];if(!Xo[t])return t;var e=Xo[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in C_)return Ac[t]=e[n];return t}var R_=Xu("animationend"),P_=Xu("animationiteration"),L_=Xu("animationstart"),I_=Xu("transitionend"),k_=new Map,$m="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Or(t,e){k_.set(t,e),_o(e,[t])}for(var Cc=0;Cc<$m.length;Cc++){var Rc=$m[Cc],MM=Rc.toLowerCase(),EM=Rc[0].toUpperCase()+Rc.slice(1);Or(MM,"on"+EM)}Or(R_,"onAnimationEnd");Or(P_,"onAnimationIteration");Or(L_,"onAnimationStart");Or("dblclick","onDoubleClick");Or("focusin","onFocus");Or("focusout","onBlur");Or(I_,"onTransitionEnd");ls("onMouseEnter",["mouseout","mouseover"]);ls("onMouseLeave",["mouseout","mouseover"]);ls("onPointerEnter",["pointerout","pointerover"]);ls("onPointerLeave",["pointerout","pointerover"]);_o("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_o("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_o("onBeforeInput",["compositionend","keypress","textInput","paste"]);_o("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_o("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_o("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $s="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wM=new Set("cancel close invalid load scroll toggle".split(" ").concat($s));function Ym(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,M1(i,e,void 0,t),t.currentTarget=null}function D_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var o=void 0;if(e)for(var s=i.length-1;0<=s;s--){var a=i[s],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==o&&r.isPropagationStopped())break e;Ym(r,a,u),o=l}else for(s=0;s<i.length;s++){if(a=i[s],l=a.instance,u=a.currentTarget,a=a.listener,l!==o&&r.isPropagationStopped())break e;Ym(r,a,u),o=l}}}if(su)throw t=ed,su=!1,ed=null,t}function Et(t,e){var n=e[cd];n===void 0&&(n=e[cd]=new Set);var i=t+"__bubble";n.has(i)||(N_(e,t,2,!1),n.add(i))}function Pc(t,e,n){var i=0;e&&(i|=4),N_(n,t,i,e)}var el="_reactListening"+Math.random().toString(36).slice(2);function xa(t){if(!t[el]){t[el]=!0,Vx.forEach(function(n){n!=="selectionchange"&&(wM.has(n)||Pc(n,!1,t),Pc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[el]||(e[el]=!0,Pc("selectionchange",!1,e))}}function N_(t,e,n,i){switch(__(e)){case 1:var r=O1;break;case 4:r=B1;break;default:r=Yh}n=r.bind(null,e,n,t),r=void 0,!Jf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Lc(t,e,n,i,r){var o=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;s=s.return}for(;a!==null;){if(s=eo(a),s===null)return;if(l=s.tag,l===5||l===6){i=o=s;continue e}a=a.parentNode}}i=i.return}r_(function(){var u=o,f=Xh(n),c=[];e:{var d=k_.get(t);if(d!==void 0){var h=Zh,m=t;switch(t){case"keypress":if(Hl(n)===0)break e;case"keydown":case"keyup":h=eM;break;case"focusin":m="focus",h=wc;break;case"focusout":m="blur",h=wc;break;case"beforeblur":case"afterblur":h=wc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=V1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=iM;break;case R_:case P_:case L_:h=X1;break;case I_:h=oM;break;case"scroll":h=z1;break;case"wheel":h=aM;break;case"copy":case"cut":case"paste":h=q1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Bm}var v=(e&4)!==0,x=!v&&t==="scroll",p=v?d!==null?d+"Capture":null:d;v=[];for(var g=u,_;g!==null;){_=g;var w=_.stateNode;if(_.tag===5&&w!==null&&(_=w,p!==null&&(w=fa(g,p),w!=null&&v.push(_a(g,w,_)))),x)break;g=g.return}0<v.length&&(d=new h(d,m,null,n,f),c.push({event:d,listeners:v}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",d&&n!==Zf&&(m=n.relatedTarget||n.fromElement)&&(eo(m)||m[er]))break e;if((h||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,h?(m=n.relatedTarget||n.toElement,h=u,m=m?eo(m):null,m!==null&&(x=vo(m),m!==x||m.tag!==5&&m.tag!==6)&&(m=null)):(h=null,m=u),h!==m)){if(v=Um,w="onMouseLeave",p="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(v=Bm,w="onPointerLeave",p="onPointerEnter",g="pointer"),x=h==null?d:jo(h),_=m==null?d:jo(m),d=new v(w,g+"leave",h,n,f),d.target=x,d.relatedTarget=_,w=null,eo(f)===u&&(v=new v(p,g+"enter",m,n,f),v.target=_,v.relatedTarget=x,w=v),x=w,h&&m)t:{for(v=h,p=m,g=0,_=v;_;_=wo(_))g++;for(_=0,w=p;w;w=wo(w))_++;for(;0<g-_;)v=wo(v),g--;for(;0<_-g;)p=wo(p),_--;for(;g--;){if(v===p||p!==null&&v===p.alternate)break t;v=wo(v),p=wo(p)}v=null}else v=null;h!==null&&Km(c,d,h,v,!1),m!==null&&x!==null&&Km(c,x,m,v,!0)}}e:{if(d=u?jo(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var C=pM;else if(Vm(d))if(w_)C=_M;else{C=gM;var M=mM}else(h=d.nodeName)&&h.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(C=xM);if(C&&(C=C(t,u))){E_(c,C,n,f);break e}M&&M(t,d,u),t==="focusout"&&(M=d._wrapperState)&&M.controlled&&d.type==="number"&&jf(d,"number",d.value)}switch(M=u?jo(u):window,t){case"focusin":(Vm(M)||M.contentEditable==="true")&&(Wo=M,rd=u,ta=null);break;case"focusout":ta=rd=Wo=null;break;case"mousedown":od=!0;break;case"contextmenu":case"mouseup":case"dragend":od=!1,qm(c,n,f);break;case"selectionchange":if(SM)break;case"keydown":case"keyup":qm(c,n,f)}var R;if(Jh)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Go?S_(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(y_&&n.locale!=="ko"&&(Go||S!=="onCompositionStart"?S==="onCompositionEnd"&&Go&&(R=v_()):(wr=f,Kh="value"in wr?wr.value:wr.textContent,Go=!0)),M=fu(u,S),0<M.length&&(S=new Om(S,t,null,n,f),c.push({event:S,listeners:M}),R?S.data=R:(R=M_(n),R!==null&&(S.data=R)))),(R=uM?cM(t,n):fM(t,n))&&(u=fu(u,"onBeforeInput"),0<u.length&&(f=new Om("onBeforeInput","beforeinput",null,n,f),c.push({event:f,listeners:u}),f.data=R))}D_(c,e)})}function _a(t,e,n){return{instance:t,listener:e,currentTarget:n}}function fu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,o=r.stateNode;r.tag===5&&o!==null&&(r=o,o=fa(t,n),o!=null&&i.unshift(_a(t,o,r)),o=fa(t,e),o!=null&&i.push(_a(t,o,r))),t=t.return}return i}function wo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Km(t,e,n,i,r){for(var o=e._reactName,s=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=fa(n,o),l!=null&&s.unshift(_a(n,l,a))):r||(l=fa(n,o),l!=null&&s.push(_a(n,l,a)))),n=n.return}s.length!==0&&t.push({event:e,listeners:s})}var TM=/\r\n?/g,bM=/\u0000|\uFFFD/g;function Zm(t){return(typeof t=="string"?t:""+t).replace(TM,`
`).replace(bM,"")}function tl(t,e,n){if(e=Zm(e),Zm(t)!==e&&n)throw Error(se(425))}function du(){}var sd=null,ad=null;function ld(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ud=typeof setTimeout=="function"?setTimeout:void 0,AM=typeof clearTimeout=="function"?clearTimeout:void 0,Qm=typeof Promise=="function"?Promise:void 0,CM=typeof queueMicrotask=="function"?queueMicrotask:typeof Qm<"u"?function(t){return Qm.resolve(null).then(t).catch(RM)}:ud;function RM(t){setTimeout(function(){throw t})}function Ic(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),pa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);pa(e)}function Pr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Jm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ms=Math.random().toString(36).slice(2),Ti="__reactFiber$"+Ms,va="__reactProps$"+Ms,er="__reactContainer$"+Ms,cd="__reactEvents$"+Ms,PM="__reactListeners$"+Ms,LM="__reactHandles$"+Ms;function eo(t){var e=t[Ti];if(e)return e;for(var n=t.parentNode;n;){if(e=n[er]||n[Ti]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Jm(t);t!==null;){if(n=t[Ti])return n;t=Jm(t)}return e}t=n,n=t.parentNode}return null}function Da(t){return t=t[Ti]||t[er],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function jo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(se(33))}function ju(t){return t[va]||null}var fd=[],qo=-1;function Br(t){return{current:t}}function wt(t){0>qo||(t.current=fd[qo],fd[qo]=null,qo--)}function vt(t,e){qo++,fd[qo]=t.current,t.current=e}var Fr={},hn=Br(Fr),bn=Br(!1),lo=Fr;function us(t,e){var n=t.type.contextTypes;if(!n)return Fr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},o;for(o in n)r[o]=e[o];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function An(t){return t=t.childContextTypes,t!=null}function hu(){wt(bn),wt(hn)}function eg(t,e,n){if(hn.current!==Fr)throw Error(se(168));vt(hn,e),vt(bn,n)}function F_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(se(108,m1(t)||"Unknown",r));return Rt({},n,i)}function pu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Fr,lo=hn.current,vt(hn,t),vt(bn,bn.current),!0}function tg(t,e,n){var i=t.stateNode;if(!i)throw Error(se(169));n?(t=F_(t,e,lo),i.__reactInternalMemoizedMergedChildContext=t,wt(bn),wt(hn),vt(hn,t)):wt(bn),vt(bn,n)}var Xi=null,qu=!1,kc=!1;function U_(t){Xi===null?Xi=[t]:Xi.push(t)}function IM(t){qu=!0,U_(t)}function zr(){if(!kc&&Xi!==null){kc=!0;var t=0,e=lt;try{var n=Xi;for(lt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Xi=null,qu=!1}catch(r){throw Xi!==null&&(Xi=Xi.slice(t+1)),l_(jh,zr),r}finally{lt=e,kc=!1}}return null}var $o=[],Yo=0,mu=null,gu=0,Yn=[],Kn=0,uo=null,qi=1,$i="";function $r(t,e){$o[Yo++]=gu,$o[Yo++]=mu,mu=t,gu=e}function O_(t,e,n){Yn[Kn++]=qi,Yn[Kn++]=$i,Yn[Kn++]=uo,uo=t;var i=qi;t=$i;var r=32-hi(i)-1;i&=~(1<<r),n+=1;var o=32-hi(e)+r;if(30<o){var s=r-r%5;o=(i&(1<<s)-1).toString(32),i>>=s,r-=s,qi=1<<32-hi(e)+r|n<<r|i,$i=o+t}else qi=1<<o|n<<r|i,$i=t}function tp(t){t.return!==null&&($r(t,1),O_(t,1,0))}function np(t){for(;t===mu;)mu=$o[--Yo],$o[Yo]=null,gu=$o[--Yo],$o[Yo]=null;for(;t===uo;)uo=Yn[--Kn],Yn[Kn]=null,$i=Yn[--Kn],Yn[Kn]=null,qi=Yn[--Kn],Yn[Kn]=null}var Bn=null,On=null,bt=!1,ci=null;function B_(t,e){var n=ei(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function ng(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Bn=t,On=Pr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Bn=t,On=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=uo!==null?{id:qi,overflow:$i}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ei(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Bn=t,On=null,!0):!1;default:return!1}}function dd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function hd(t){if(bt){var e=On;if(e){var n=e;if(!ng(t,e)){if(dd(t))throw Error(se(418));e=Pr(n.nextSibling);var i=Bn;e&&ng(t,e)?B_(i,n):(t.flags=t.flags&-4097|2,bt=!1,Bn=t)}}else{if(dd(t))throw Error(se(418));t.flags=t.flags&-4097|2,bt=!1,Bn=t}}}function ig(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Bn=t}function nl(t){if(t!==Bn)return!1;if(!bt)return ig(t),bt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!ld(t.type,t.memoizedProps)),e&&(e=On)){if(dd(t))throw z_(),Error(se(418));for(;e;)B_(t,e),e=Pr(e.nextSibling)}if(ig(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){On=Pr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}On=null}}else On=Bn?Pr(t.stateNode.nextSibling):null;return!0}function z_(){for(var t=On;t;)t=Pr(t.nextSibling)}function cs(){On=Bn=null,bt=!1}function ip(t){ci===null?ci=[t]:ci.push(t)}var kM=sr.ReactCurrentBatchConfig;function Is(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(se(309));var i=n.stateNode}if(!i)throw Error(se(147,t));var r=i,o=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===o?e.ref:(e=function(s){var a=r.refs;s===null?delete a[o]:a[o]=s},e._stringRef=o,e)}if(typeof t!="string")throw Error(se(284));if(!n._owner)throw Error(se(290,t))}return t}function il(t,e){throw t=Object.prototype.toString.call(e),Error(se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function rg(t){var e=t._init;return e(t._payload)}function H_(t){function e(p,g){if(t){var _=p.deletions;_===null?(p.deletions=[g],p.flags|=16):_.push(g)}}function n(p,g){if(!t)return null;for(;g!==null;)e(p,g),g=g.sibling;return null}function i(p,g){for(p=new Map;g!==null;)g.key!==null?p.set(g.key,g):p.set(g.index,g),g=g.sibling;return p}function r(p,g){return p=Dr(p,g),p.index=0,p.sibling=null,p}function o(p,g,_){return p.index=_,t?(_=p.alternate,_!==null?(_=_.index,_<g?(p.flags|=2,g):_):(p.flags|=2,g)):(p.flags|=1048576,g)}function s(p){return t&&p.alternate===null&&(p.flags|=2),p}function a(p,g,_,w){return g===null||g.tag!==6?(g=zc(_,p.mode,w),g.return=p,g):(g=r(g,_),g.return=p,g)}function l(p,g,_,w){var C=_.type;return C===Vo?f(p,g,_.props.children,w,_.key):g!==null&&(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===vr&&rg(C)===g.type)?(w=r(g,_.props),w.ref=Is(p,g,_),w.return=p,w):(w=$l(_.type,_.key,_.props,null,p.mode,w),w.ref=Is(p,g,_),w.return=p,w)}function u(p,g,_,w){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=Hc(_,p.mode,w),g.return=p,g):(g=r(g,_.children||[]),g.return=p,g)}function f(p,g,_,w,C){return g===null||g.tag!==7?(g=so(_,p.mode,w,C),g.return=p,g):(g=r(g,_),g.return=p,g)}function c(p,g,_){if(typeof g=="string"&&g!==""||typeof g=="number")return g=zc(""+g,p.mode,_),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ja:return _=$l(g.type,g.key,g.props,null,p.mode,_),_.ref=Is(p,null,g),_.return=p,_;case Ho:return g=Hc(g,p.mode,_),g.return=p,g;case vr:var w=g._init;return c(p,w(g._payload),_)}if(js(g)||As(g))return g=so(g,p.mode,_,null),g.return=p,g;il(p,g)}return null}function d(p,g,_,w){var C=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return C!==null?null:a(p,g,""+_,w);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ja:return _.key===C?l(p,g,_,w):null;case Ho:return _.key===C?u(p,g,_,w):null;case vr:return C=_._init,d(p,g,C(_._payload),w)}if(js(_)||As(_))return C!==null?null:f(p,g,_,w,null);il(p,_)}return null}function h(p,g,_,w,C){if(typeof w=="string"&&w!==""||typeof w=="number")return p=p.get(_)||null,a(g,p,""+w,C);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case ja:return p=p.get(w.key===null?_:w.key)||null,l(g,p,w,C);case Ho:return p=p.get(w.key===null?_:w.key)||null,u(g,p,w,C);case vr:var M=w._init;return h(p,g,_,M(w._payload),C)}if(js(w)||As(w))return p=p.get(_)||null,f(g,p,w,C,null);il(g,w)}return null}function m(p,g,_,w){for(var C=null,M=null,R=g,S=g=0,P=null;R!==null&&S<_.length;S++){R.index>S?(P=R,R=null):P=R.sibling;var T=d(p,R,_[S],w);if(T===null){R===null&&(R=P);break}t&&R&&T.alternate===null&&e(p,R),g=o(T,g,S),M===null?C=T:M.sibling=T,M=T,R=P}if(S===_.length)return n(p,R),bt&&$r(p,S),C;if(R===null){for(;S<_.length;S++)R=c(p,_[S],w),R!==null&&(g=o(R,g,S),M===null?C=R:M.sibling=R,M=R);return bt&&$r(p,S),C}for(R=i(p,R);S<_.length;S++)P=h(R,p,S,_[S],w),P!==null&&(t&&P.alternate!==null&&R.delete(P.key===null?S:P.key),g=o(P,g,S),M===null?C=P:M.sibling=P,M=P);return t&&R.forEach(function(L){return e(p,L)}),bt&&$r(p,S),C}function v(p,g,_,w){var C=As(_);if(typeof C!="function")throw Error(se(150));if(_=C.call(_),_==null)throw Error(se(151));for(var M=C=null,R=g,S=g=0,P=null,T=_.next();R!==null&&!T.done;S++,T=_.next()){R.index>S?(P=R,R=null):P=R.sibling;var L=d(p,R,T.value,w);if(L===null){R===null&&(R=P);break}t&&R&&L.alternate===null&&e(p,R),g=o(L,g,S),M===null?C=L:M.sibling=L,M=L,R=P}if(T.done)return n(p,R),bt&&$r(p,S),C;if(R===null){for(;!T.done;S++,T=_.next())T=c(p,T.value,w),T!==null&&(g=o(T,g,S),M===null?C=T:M.sibling=T,M=T);return bt&&$r(p,S),C}for(R=i(p,R);!T.done;S++,T=_.next())T=h(R,p,S,T.value,w),T!==null&&(t&&T.alternate!==null&&R.delete(T.key===null?S:T.key),g=o(T,g,S),M===null?C=T:M.sibling=T,M=T);return t&&R.forEach(function(D){return e(p,D)}),bt&&$r(p,S),C}function x(p,g,_,w){if(typeof _=="object"&&_!==null&&_.type===Vo&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case ja:e:{for(var C=_.key,M=g;M!==null;){if(M.key===C){if(C=_.type,C===Vo){if(M.tag===7){n(p,M.sibling),g=r(M,_.props.children),g.return=p,p=g;break e}}else if(M.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===vr&&rg(C)===M.type){n(p,M.sibling),g=r(M,_.props),g.ref=Is(p,M,_),g.return=p,p=g;break e}n(p,M);break}else e(p,M);M=M.sibling}_.type===Vo?(g=so(_.props.children,p.mode,w,_.key),g.return=p,p=g):(w=$l(_.type,_.key,_.props,null,p.mode,w),w.ref=Is(p,g,_),w.return=p,p=w)}return s(p);case Ho:e:{for(M=_.key;g!==null;){if(g.key===M)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){n(p,g.sibling),g=r(g,_.children||[]),g.return=p,p=g;break e}else{n(p,g);break}else e(p,g);g=g.sibling}g=Hc(_,p.mode,w),g.return=p,p=g}return s(p);case vr:return M=_._init,x(p,g,M(_._payload),w)}if(js(_))return m(p,g,_,w);if(As(_))return v(p,g,_,w);il(p,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,g!==null&&g.tag===6?(n(p,g.sibling),g=r(g,_),g.return=p,p=g):(n(p,g),g=zc(_,p.mode,w),g.return=p,p=g),s(p)):n(p,g)}return x}var fs=H_(!0),V_=H_(!1),xu=Br(null),_u=null,Ko=null,rp=null;function op(){rp=Ko=_u=null}function sp(t){var e=xu.current;wt(xu),t._currentValue=e}function pd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function rs(t,e){_u=t,rp=Ko=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Tn=!0),t.firstContext=null)}function ni(t){var e=t._currentValue;if(rp!==t)if(t={context:t,memoizedValue:e,next:null},Ko===null){if(_u===null)throw Error(se(308));Ko=t,_u.dependencies={lanes:0,firstContext:t}}else Ko=Ko.next=t;return e}var to=null;function ap(t){to===null?to=[t]:to.push(t)}function G_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,ap(e)):(n.next=r.next,r.next=n),e.interleaved=n,tr(t,i)}function tr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var yr=!1;function lp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function W_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ki(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Lr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,nt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,tr(t,n)}return r=i.interleaved,r===null?(e.next=e,ap(i)):(e.next=r.next,r.next=e),i.interleaved=e,tr(t,n)}function Vl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,qh(t,n)}}function og(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?r=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?r=o=e:o=o.next=e}else r=o=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function vu(t,e,n,i){var r=t.updateQueue;yr=!1;var o=r.firstBaseUpdate,s=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,s===null?o=u:s.next=u,s=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==s&&(a===null?f.firstBaseUpdate=u:a.next=u,f.lastBaseUpdate=l))}if(o!==null){var c=r.baseState;s=0,f=u=l=null,a=o;do{var d=a.lane,h=a.eventTime;if((i&d)===d){f!==null&&(f=f.next={eventTime:h,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=t,v=a;switch(d=e,h=n,v.tag){case 1:if(m=v.payload,typeof m=="function"){c=m.call(h,c,d);break e}c=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=v.payload,d=typeof m=="function"?m.call(h,c,d):m,d==null)break e;c=Rt({},c,d);break e;case 2:yr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else h={eventTime:h,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(u=f=h,l=c):f=f.next=h,s|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(f===null&&(l=c),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do s|=r.lane,r=r.next;while(r!==e)}else o===null&&(r.shared.lanes=0);fo|=s,t.lanes=s,t.memoizedState=c}}function sg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(se(191,r));r.call(i)}}}var Na={},Ri=Br(Na),ya=Br(Na),Sa=Br(Na);function no(t){if(t===Na)throw Error(se(174));return t}function up(t,e){switch(vt(Sa,e),vt(ya,t),vt(Ri,Na),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:$f(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=$f(e,t)}wt(Ri),vt(Ri,e)}function ds(){wt(Ri),wt(ya),wt(Sa)}function X_(t){no(Sa.current);var e=no(Ri.current),n=$f(e,t.type);e!==n&&(vt(ya,t),vt(Ri,n))}function cp(t){ya.current===t&&(wt(Ri),wt(ya))}var At=Br(0);function yu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Dc=[];function fp(){for(var t=0;t<Dc.length;t++)Dc[t]._workInProgressVersionPrimary=null;Dc.length=0}var Gl=sr.ReactCurrentDispatcher,Nc=sr.ReactCurrentBatchConfig,co=0,Ct=null,Wt=null,Kt=null,Su=!1,na=!1,Ma=0,DM=0;function on(){throw Error(se(321))}function dp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!gi(t[n],e[n]))return!1;return!0}function hp(t,e,n,i,r,o){if(co=o,Ct=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Gl.current=t===null||t.memoizedState===null?OM:BM,t=n(i,r),na){o=0;do{if(na=!1,Ma=0,25<=o)throw Error(se(301));o+=1,Kt=Wt=null,e.updateQueue=null,Gl.current=zM,t=n(i,r)}while(na)}if(Gl.current=Mu,e=Wt!==null&&Wt.next!==null,co=0,Kt=Wt=Ct=null,Su=!1,e)throw Error(se(300));return t}function pp(){var t=Ma!==0;return Ma=0,t}function Mi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Kt===null?Ct.memoizedState=Kt=t:Kt=Kt.next=t,Kt}function ii(){if(Wt===null){var t=Ct.alternate;t=t!==null?t.memoizedState:null}else t=Wt.next;var e=Kt===null?Ct.memoizedState:Kt.next;if(e!==null)Kt=e,Wt=t;else{if(t===null)throw Error(se(310));Wt=t,t={memoizedState:Wt.memoizedState,baseState:Wt.baseState,baseQueue:Wt.baseQueue,queue:Wt.queue,next:null},Kt===null?Ct.memoizedState=Kt=t:Kt=Kt.next=t}return Kt}function Ea(t,e){return typeof e=="function"?e(t):e}function Fc(t){var e=ii(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=Wt,r=i.baseQueue,o=n.pending;if(o!==null){if(r!==null){var s=r.next;r.next=o.next,o.next=s}i.baseQueue=r=o,n.pending=null}if(r!==null){o=r.next,i=i.baseState;var a=s=null,l=null,u=o;do{var f=u.lane;if((co&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var c={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=c,s=i):l=l.next=c,Ct.lanes|=f,fo|=f}u=u.next}while(u!==null&&u!==o);l===null?s=i:l.next=a,gi(i,e.memoizedState)||(Tn=!0),e.memoizedState=i,e.baseState=s,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do o=r.lane,Ct.lanes|=o,fo|=o,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Uc(t){var e=ii(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,o=e.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do o=t(o,s.action),s=s.next;while(s!==r);gi(o,e.memoizedState)||(Tn=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),n.lastRenderedState=o}return[o,i]}function j_(){}function q_(t,e){var n=Ct,i=ii(),r=e(),o=!gi(i.memoizedState,r);if(o&&(i.memoizedState=r,Tn=!0),i=i.queue,mp(K_.bind(null,n,i,t),[t]),i.getSnapshot!==e||o||Kt!==null&&Kt.memoizedState.tag&1){if(n.flags|=2048,wa(9,Y_.bind(null,n,i,r,e),void 0,null),Zt===null)throw Error(se(349));co&30||$_(n,e,r)}return r}function $_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Y_(t,e,n,i){e.value=n,e.getSnapshot=i,Z_(e)&&Q_(t)}function K_(t,e,n){return n(function(){Z_(e)&&Q_(t)})}function Z_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!gi(t,n)}catch{return!0}}function Q_(t){var e=tr(t,1);e!==null&&pi(e,t,1,-1)}function ag(t){var e=Mi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:t},e.queue=t,t=t.dispatch=UM.bind(null,Ct,t),[e.memoizedState,t]}function wa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function J_(){return ii().memoizedState}function Wl(t,e,n,i){var r=Mi();Ct.flags|=t,r.memoizedState=wa(1|e,n,void 0,i===void 0?null:i)}function $u(t,e,n,i){var r=ii();i=i===void 0?null:i;var o=void 0;if(Wt!==null){var s=Wt.memoizedState;if(o=s.destroy,i!==null&&dp(i,s.deps)){r.memoizedState=wa(e,n,o,i);return}}Ct.flags|=t,r.memoizedState=wa(1|e,n,o,i)}function lg(t,e){return Wl(8390656,8,t,e)}function mp(t,e){return $u(2048,8,t,e)}function ev(t,e){return $u(4,2,t,e)}function tv(t,e){return $u(4,4,t,e)}function nv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function iv(t,e,n){return n=n!=null?n.concat([t]):null,$u(4,4,nv.bind(null,e,t),n)}function gp(){}function rv(t,e){var n=ii();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&dp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function ov(t,e){var n=ii();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&dp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function sv(t,e,n){return co&21?(gi(n,e)||(n=f_(),Ct.lanes|=n,fo|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Tn=!0),t.memoizedState=n)}function NM(t,e){var n=lt;lt=n!==0&&4>n?n:4,t(!0);var i=Nc.transition;Nc.transition={};try{t(!1),e()}finally{lt=n,Nc.transition=i}}function av(){return ii().memoizedState}function FM(t,e,n){var i=kr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},lv(t))uv(e,n);else if(n=G_(t,e,n,i),n!==null){var r=_n();pi(n,t,i,r),cv(n,e,i)}}function UM(t,e,n){var i=kr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(lv(t))uv(e,r);else{var o=t.alternate;if(t.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var s=e.lastRenderedState,a=o(s,n);if(r.hasEagerState=!0,r.eagerState=a,gi(a,s)){var l=e.interleaved;l===null?(r.next=r,ap(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=G_(t,e,r,i),n!==null&&(r=_n(),pi(n,t,i,r),cv(n,e,i))}}function lv(t){var e=t.alternate;return t===Ct||e!==null&&e===Ct}function uv(t,e){na=Su=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function cv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,qh(t,n)}}var Mu={readContext:ni,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},OM={readContext:ni,useCallback:function(t,e){return Mi().memoizedState=[t,e===void 0?null:e],t},useContext:ni,useEffect:lg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Wl(4194308,4,nv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Wl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Wl(4,2,t,e)},useMemo:function(t,e){var n=Mi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Mi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=FM.bind(null,Ct,t),[i.memoizedState,t]},useRef:function(t){var e=Mi();return t={current:t},e.memoizedState=t},useState:ag,useDebugValue:gp,useDeferredValue:function(t){return Mi().memoizedState=t},useTransition:function(){var t=ag(!1),e=t[0];return t=NM.bind(null,t[1]),Mi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ct,r=Mi();if(bt){if(n===void 0)throw Error(se(407));n=n()}else{if(n=e(),Zt===null)throw Error(se(349));co&30||$_(i,e,n)}r.memoizedState=n;var o={value:n,getSnapshot:e};return r.queue=o,lg(K_.bind(null,i,o,t),[t]),i.flags|=2048,wa(9,Y_.bind(null,i,o,n,e),void 0,null),n},useId:function(){var t=Mi(),e=Zt.identifierPrefix;if(bt){var n=$i,i=qi;n=(i&~(1<<32-hi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ma++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=DM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},BM={readContext:ni,useCallback:rv,useContext:ni,useEffect:mp,useImperativeHandle:iv,useInsertionEffect:ev,useLayoutEffect:tv,useMemo:ov,useReducer:Fc,useRef:J_,useState:function(){return Fc(Ea)},useDebugValue:gp,useDeferredValue:function(t){var e=ii();return sv(e,Wt.memoizedState,t)},useTransition:function(){var t=Fc(Ea)[0],e=ii().memoizedState;return[t,e]},useMutableSource:j_,useSyncExternalStore:q_,useId:av,unstable_isNewReconciler:!1},zM={readContext:ni,useCallback:rv,useContext:ni,useEffect:mp,useImperativeHandle:iv,useInsertionEffect:ev,useLayoutEffect:tv,useMemo:ov,useReducer:Uc,useRef:J_,useState:function(){return Uc(Ea)},useDebugValue:gp,useDeferredValue:function(t){var e=ii();return Wt===null?e.memoizedState=t:sv(e,Wt.memoizedState,t)},useTransition:function(){var t=Uc(Ea)[0],e=ii().memoizedState;return[t,e]},useMutableSource:j_,useSyncExternalStore:q_,useId:av,unstable_isNewReconciler:!1};function li(t,e){if(t&&t.defaultProps){e=Rt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function md(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Rt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Yu={isMounted:function(t){return(t=t._reactInternals)?vo(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=_n(),r=kr(t),o=Ki(i,r);o.payload=e,n!=null&&(o.callback=n),e=Lr(t,o,r),e!==null&&(pi(e,t,r,i),Vl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=_n(),r=kr(t),o=Ki(i,r);o.tag=1,o.payload=e,n!=null&&(o.callback=n),e=Lr(t,o,r),e!==null&&(pi(e,t,r,i),Vl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=_n(),i=kr(t),r=Ki(n,i);r.tag=2,e!=null&&(r.callback=e),e=Lr(t,r,i),e!==null&&(pi(e,t,i,n),Vl(e,t,i))}};function ug(t,e,n,i,r,o,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,o,s):e.prototype&&e.prototype.isPureReactComponent?!ga(n,i)||!ga(r,o):!0}function fv(t,e,n){var i=!1,r=Fr,o=e.contextType;return typeof o=="object"&&o!==null?o=ni(o):(r=An(e)?lo:hn.current,i=e.contextTypes,o=(i=i!=null)?us(t,r):Fr),e=new e(n,o),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Yu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=o),e}function cg(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Yu.enqueueReplaceState(e,e.state,null)}function gd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},lp(t);var o=e.contextType;typeof o=="object"&&o!==null?r.context=ni(o):(o=An(e)?lo:hn.current,r.context=us(t,o)),r.state=t.memoizedState,o=e.getDerivedStateFromProps,typeof o=="function"&&(md(t,e,o,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Yu.enqueueReplaceState(r,r.state,null),vu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function hs(t,e){try{var n="",i=e;do n+=p1(i),i=i.return;while(i);var r=n}catch(o){r=`
Error generating stack: `+o.message+`
`+o.stack}return{value:t,source:e,stack:r,digest:null}}function Oc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function xd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var HM=typeof WeakMap=="function"?WeakMap:Map;function dv(t,e,n){n=Ki(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){wu||(wu=!0,Ad=i),xd(t,e)},n}function hv(t,e,n){n=Ki(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){xd(t,e)}}var o=t.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){xd(t,e),typeof i!="function"&&(Ir===null?Ir=new Set([this]):Ir.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),n}function fg(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new HM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=tE.bind(null,t,e,n),e.then(t,t))}function dg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function hg(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ki(-1,1),e.tag=2,Lr(n,e,1))),n.lanes|=1),t)}var VM=sr.ReactCurrentOwner,Tn=!1;function gn(t,e,n,i){e.child=t===null?V_(e,null,n,i):fs(e,t.child,n,i)}function pg(t,e,n,i,r){n=n.render;var o=e.ref;return rs(e,r),i=hp(t,e,n,i,o,r),n=pp(),t!==null&&!Tn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,nr(t,e,r)):(bt&&n&&tp(e),e.flags|=1,gn(t,e,i,r),e.child)}function mg(t,e,n,i,r){if(t===null){var o=n.type;return typeof o=="function"&&!wp(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=o,pv(t,e,o,i,r)):(t=$l(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(o=t.child,!(t.lanes&r)){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:ga,n(s,i)&&t.ref===e.ref)return nr(t,e,r)}return e.flags|=1,t=Dr(o,i),t.ref=e.ref,t.return=e,e.child=t}function pv(t,e,n,i,r){if(t!==null){var o=t.memoizedProps;if(ga(o,i)&&t.ref===e.ref)if(Tn=!1,e.pendingProps=i=o,(t.lanes&r)!==0)t.flags&131072&&(Tn=!0);else return e.lanes=t.lanes,nr(t,e,r)}return _d(t,e,n,i,r)}function mv(t,e,n){var i=e.pendingProps,r=i.children,o=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},vt(Qo,Un),Un|=n;else{if(!(n&1073741824))return t=o!==null?o.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,vt(Qo,Un),Un|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=o!==null?o.baseLanes:n,vt(Qo,Un),Un|=i}else o!==null?(i=o.baseLanes|n,e.memoizedState=null):i=n,vt(Qo,Un),Un|=i;return gn(t,e,r,n),e.child}function gv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function _d(t,e,n,i,r){var o=An(n)?lo:hn.current;return o=us(e,o),rs(e,r),n=hp(t,e,n,i,o,r),i=pp(),t!==null&&!Tn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,nr(t,e,r)):(bt&&i&&tp(e),e.flags|=1,gn(t,e,n,r),e.child)}function gg(t,e,n,i,r){if(An(n)){var o=!0;pu(e)}else o=!1;if(rs(e,r),e.stateNode===null)Xl(t,e),fv(e,n,i),gd(e,n,i,r),i=!0;else if(t===null){var s=e.stateNode,a=e.memoizedProps;s.props=a;var l=s.context,u=n.contextType;typeof u=="object"&&u!==null?u=ni(u):(u=An(n)?lo:hn.current,u=us(e,u));var f=n.getDerivedStateFromProps,c=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function";c||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==i||l!==u)&&cg(e,s,i,u),yr=!1;var d=e.memoizedState;s.state=d,vu(e,i,s,r),l=e.memoizedState,a!==i||d!==l||bn.current||yr?(typeof f=="function"&&(md(e,n,f,i),l=e.memoizedState),(a=yr||ug(e,n,a,i,d,l,u))?(c||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),s.props=i,s.state=l,s.context=u,i=a):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,W_(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:li(e.type,a),s.props=u,c=e.pendingProps,d=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=ni(l):(l=An(n)?lo:hn.current,l=us(e,l));var h=n.getDerivedStateFromProps;(f=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==c||d!==l)&&cg(e,s,i,l),yr=!1,d=e.memoizedState,s.state=d,vu(e,i,s,r);var m=e.memoizedState;a!==c||d!==m||bn.current||yr?(typeof h=="function"&&(md(e,n,h,i),m=e.memoizedState),(u=yr||ug(e,n,u,i,d,m,l)||!1)?(f||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,m,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,m,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),s.props=i,s.state=m,s.context=l,i=u):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return vd(t,e,n,i,o,r)}function vd(t,e,n,i,r,o){gv(t,e);var s=(e.flags&128)!==0;if(!i&&!s)return r&&tg(e,n,!1),nr(t,e,o);i=e.stateNode,VM.current=e;var a=s&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&s?(e.child=fs(e,t.child,null,o),e.child=fs(e,null,a,o)):gn(t,e,a,o),e.memoizedState=i.state,r&&tg(e,n,!0),e.child}function xv(t){var e=t.stateNode;e.pendingContext?eg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&eg(t,e.context,!1),up(t,e.containerInfo)}function xg(t,e,n,i,r){return cs(),ip(r),e.flags|=256,gn(t,e,n,i),e.child}var yd={dehydrated:null,treeContext:null,retryLane:0};function Sd(t){return{baseLanes:t,cachePool:null,transitions:null}}function _v(t,e,n){var i=e.pendingProps,r=At.current,o=!1,s=(e.flags&128)!==0,a;if((a=s)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(o=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),vt(At,r&1),t===null)return hd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(s=i.children,t=i.fallback,o?(i=e.mode,o=e.child,s={mode:"hidden",children:s},!(i&1)&&o!==null?(o.childLanes=0,o.pendingProps=s):o=Qu(s,i,0,null),t=so(t,i,n,null),o.return=e,t.return=e,o.sibling=t,e.child=o,e.child.memoizedState=Sd(n),e.memoizedState=yd,t):xp(e,s));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return GM(t,e,s,i,a,r,n);if(o){o=i.fallback,s=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(s&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Dr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?o=Dr(a,o):(o=so(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,i=o,o=e.child,s=t.child.memoizedState,s=s===null?Sd(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=t.childLanes&~n,e.memoizedState=yd,i}return o=t.child,t=o.sibling,i=Dr(o,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function xp(t,e){return e=Qu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function rl(t,e,n,i){return i!==null&&ip(i),fs(e,t.child,null,n),t=xp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function GM(t,e,n,i,r,o,s){if(n)return e.flags&256?(e.flags&=-257,i=Oc(Error(se(422))),rl(t,e,s,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(o=i.fallback,r=e.mode,i=Qu({mode:"visible",children:i.children},r,0,null),o=so(o,r,s,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,e.mode&1&&fs(e,t.child,null,s),e.child.memoizedState=Sd(s),e.memoizedState=yd,o);if(!(e.mode&1))return rl(t,e,s,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,o=Error(se(419)),i=Oc(o,i,void 0),rl(t,e,s,i)}if(a=(s&t.childLanes)!==0,Tn||a){if(i=Zt,i!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|s)?0:r,r!==0&&r!==o.retryLane&&(o.retryLane=r,tr(t,r),pi(i,t,r,-1))}return Ep(),i=Oc(Error(se(421))),rl(t,e,s,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=nE.bind(null,t),r._reactRetry=e,null):(t=o.treeContext,On=Pr(r.nextSibling),Bn=e,bt=!0,ci=null,t!==null&&(Yn[Kn++]=qi,Yn[Kn++]=$i,Yn[Kn++]=uo,qi=t.id,$i=t.overflow,uo=e),e=xp(e,i.children),e.flags|=4096,e)}function _g(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),pd(t.return,e,n)}function Bc(t,e,n,i,r){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=n,o.tailMode=r)}function vv(t,e,n){var i=e.pendingProps,r=i.revealOrder,o=i.tail;if(gn(t,e,i.children,n),i=At.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&_g(t,n,e);else if(t.tag===19)_g(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(vt(At,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&yu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Bc(e,!1,r,n,o);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&yu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Bc(e,!0,n,null,o);break;case"together":Bc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Xl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function nr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),fo|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(se(153));if(e.child!==null){for(t=e.child,n=Dr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Dr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function WM(t,e,n){switch(e.tag){case 3:xv(e),cs();break;case 5:X_(e);break;case 1:An(e.type)&&pu(e);break;case 4:up(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;vt(xu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(vt(At,At.current&1),e.flags|=128,null):n&e.child.childLanes?_v(t,e,n):(vt(At,At.current&1),t=nr(t,e,n),t!==null?t.sibling:null);vt(At,At.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return vv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),vt(At,At.current),i)break;return null;case 22:case 23:return e.lanes=0,mv(t,e,n)}return nr(t,e,n)}var yv,Md,Sv,Mv;yv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Md=function(){};Sv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,no(Ri.current);var o=null;switch(n){case"input":r=Wf(t,r),i=Wf(t,i),o=[];break;case"select":r=Rt({},r,{value:void 0}),i=Rt({},i,{value:void 0}),o=[];break;case"textarea":r=qf(t,r),i=qf(t,i),o=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=du)}Yf(n,i);var s;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(s in a)a.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ua.hasOwnProperty(u)?o||(o=[]):(o=o||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(s in a)!a.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in l)l.hasOwnProperty(s)&&a[s]!==l[s]&&(n||(n={}),n[s]=l[s])}else n||(o||(o=[]),o.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(o=o||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ua.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Et("scroll",t),o||a===l||(o=[])):(o=o||[]).push(u,l))}n&&(o=o||[]).push("style",n);var u=o;(e.updateQueue=u)&&(e.flags|=4)}};Mv=function(t,e,n,i){n!==i&&(e.flags|=4)};function ks(t,e){if(!bt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function sn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function XM(t,e,n){var i=e.pendingProps;switch(np(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(e),null;case 1:return An(e.type)&&hu(),sn(e),null;case 3:return i=e.stateNode,ds(),wt(bn),wt(hn),fp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(nl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ci!==null&&(Pd(ci),ci=null))),Md(t,e),sn(e),null;case 5:cp(e);var r=no(Sa.current);if(n=e.type,t!==null&&e.stateNode!=null)Sv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(se(166));return sn(e),null}if(t=no(Ri.current),nl(e)){i=e.stateNode,n=e.type;var o=e.memoizedProps;switch(i[Ti]=e,i[va]=o,t=(e.mode&1)!==0,n){case"dialog":Et("cancel",i),Et("close",i);break;case"iframe":case"object":case"embed":Et("load",i);break;case"video":case"audio":for(r=0;r<$s.length;r++)Et($s[r],i);break;case"source":Et("error",i);break;case"img":case"image":case"link":Et("error",i),Et("load",i);break;case"details":Et("toggle",i);break;case"input":Am(i,o),Et("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!o.multiple},Et("invalid",i);break;case"textarea":Rm(i,o),Et("invalid",i)}Yf(n,o),r=null;for(var s in o)if(o.hasOwnProperty(s)){var a=o[s];s==="children"?typeof a=="string"?i.textContent!==a&&(o.suppressHydrationWarning!==!0&&tl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&tl(i.textContent,a,t),r=["children",""+a]):ua.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&Et("scroll",i)}switch(n){case"input":qa(i),Cm(i,o,!0);break;case"textarea":qa(i),Pm(i);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(i.onclick=du)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Kx(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=s.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=s.createElement(n,{is:i.is}):(t=s.createElement(n),n==="select"&&(s=t,i.multiple?s.multiple=!0:i.size&&(s.size=i.size))):t=s.createElementNS(t,n),t[Ti]=e,t[va]=i,yv(t,e,!1,!1),e.stateNode=t;e:{switch(s=Kf(n,i),n){case"dialog":Et("cancel",t),Et("close",t),r=i;break;case"iframe":case"object":case"embed":Et("load",t),r=i;break;case"video":case"audio":for(r=0;r<$s.length;r++)Et($s[r],t);r=i;break;case"source":Et("error",t),r=i;break;case"img":case"image":case"link":Et("error",t),Et("load",t),r=i;break;case"details":Et("toggle",t),r=i;break;case"input":Am(t,i),r=Wf(t,i),Et("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Rt({},i,{value:void 0}),Et("invalid",t);break;case"textarea":Rm(t,i),r=qf(t,i),Et("invalid",t);break;default:r=i}Yf(n,r),a=r;for(o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="style"?Jx(t,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Zx(t,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ca(t,l):typeof l=="number"&&ca(t,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(ua.hasOwnProperty(o)?l!=null&&o==="onScroll"&&Et("scroll",t):l!=null&&Hh(t,o,l,s))}switch(n){case"input":qa(t),Cm(t,i,!1);break;case"textarea":qa(t),Pm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Nr(i.value));break;case"select":t.multiple=!!i.multiple,o=i.value,o!=null?es(t,!!i.multiple,o,!1):i.defaultValue!=null&&es(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=du)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return sn(e),null;case 6:if(t&&e.stateNode!=null)Mv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(se(166));if(n=no(Sa.current),no(Ri.current),nl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ti]=e,(o=i.nodeValue!==n)&&(t=Bn,t!==null))switch(t.tag){case 3:tl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&tl(i.nodeValue,n,(t.mode&1)!==0)}o&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ti]=e,e.stateNode=i}return sn(e),null;case 13:if(wt(At),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(bt&&On!==null&&e.mode&1&&!(e.flags&128))z_(),cs(),e.flags|=98560,o=!1;else if(o=nl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!o)throw Error(se(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(se(317));o[Ti]=e}else cs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;sn(e),o=!1}else ci!==null&&(Pd(ci),ci=null),o=!0;if(!o)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||At.current&1?Xt===0&&(Xt=3):Ep())),e.updateQueue!==null&&(e.flags|=4),sn(e),null);case 4:return ds(),Md(t,e),t===null&&xa(e.stateNode.containerInfo),sn(e),null;case 10:return sp(e.type._context),sn(e),null;case 17:return An(e.type)&&hu(),sn(e),null;case 19:if(wt(At),o=e.memoizedState,o===null)return sn(e),null;if(i=(e.flags&128)!==0,s=o.rendering,s===null)if(i)ks(o,!1);else{if(Xt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=yu(t),s!==null){for(e.flags|=128,ks(o,!1),i=s.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)o=n,t=i,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=t,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,t=s.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return vt(At,At.current&1|2),e.child}t=t.sibling}o.tail!==null&&Ut()>ps&&(e.flags|=128,i=!0,ks(o,!1),e.lanes=4194304)}else{if(!i)if(t=yu(s),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ks(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!bt)return sn(e),null}else 2*Ut()-o.renderingStartTime>ps&&n!==1073741824&&(e.flags|=128,i=!0,ks(o,!1),e.lanes=4194304);o.isBackwards?(s.sibling=e.child,e.child=s):(n=o.last,n!==null?n.sibling=s:e.child=s,o.last=s)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Ut(),e.sibling=null,n=At.current,vt(At,i?n&1|2:n&1),e):(sn(e),null);case 22:case 23:return Mp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Un&1073741824&&(sn(e),e.subtreeFlags&6&&(e.flags|=8192)):sn(e),null;case 24:return null;case 25:return null}throw Error(se(156,e.tag))}function jM(t,e){switch(np(e),e.tag){case 1:return An(e.type)&&hu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ds(),wt(bn),wt(hn),fp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return cp(e),null;case 13:if(wt(At),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(se(340));cs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return wt(At),null;case 4:return ds(),null;case 10:return sp(e.type._context),null;case 22:case 23:return Mp(),null;case 24:return null;default:return null}}var ol=!1,cn=!1,qM=typeof WeakSet=="function"?WeakSet:Set,we=null;function Zo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){It(t,e,i)}else n.current=null}function Ed(t,e,n){try{n()}catch(i){It(t,e,i)}}var vg=!1;function $M(t,e){if(sd=uu,t=A_(),ep(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,a=-1,l=-1,u=0,f=0,c=t,d=null;t:for(;;){for(var h;c!==n||r!==0&&c.nodeType!==3||(a=s+r),c!==o||i!==0&&c.nodeType!==3||(l=s+i),c.nodeType===3&&(s+=c.nodeValue.length),(h=c.firstChild)!==null;)d=c,c=h;for(;;){if(c===t)break t;if(d===n&&++u===r&&(a=s),d===o&&++f===i&&(l=s),(h=c.nextSibling)!==null)break;c=d,d=c.parentNode}c=h}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(ad={focusedElem:t,selectionRange:n},uu=!1,we=e;we!==null;)if(e=we,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,we=t;else for(;we!==null;){e=we;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var v=m.memoizedProps,x=m.memoizedState,p=e.stateNode,g=p.getSnapshotBeforeUpdate(e.elementType===e.type?v:li(e.type,v),x);p.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(se(163))}}catch(w){It(e,e.return,w)}if(t=e.sibling,t!==null){t.return=e.return,we=t;break}we=e.return}return m=vg,vg=!1,m}function ia(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var o=r.destroy;r.destroy=void 0,o!==void 0&&Ed(e,n,o)}r=r.next}while(r!==i)}}function Ku(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function wd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Ev(t){var e=t.alternate;e!==null&&(t.alternate=null,Ev(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ti],delete e[va],delete e[cd],delete e[PM],delete e[LM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function wv(t){return t.tag===5||t.tag===3||t.tag===4}function yg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||wv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Td(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=du));else if(i!==4&&(t=t.child,t!==null))for(Td(t,e,n),t=t.sibling;t!==null;)Td(t,e,n),t=t.sibling}function bd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(bd(t,e,n),t=t.sibling;t!==null;)bd(t,e,n),t=t.sibling}var Qt=null,ui=!1;function fr(t,e,n){for(n=n.child;n!==null;)Tv(t,e,n),n=n.sibling}function Tv(t,e,n){if(Ci&&typeof Ci.onCommitFiberUnmount=="function")try{Ci.onCommitFiberUnmount(Vu,n)}catch{}switch(n.tag){case 5:cn||Zo(n,e);case 6:var i=Qt,r=ui;Qt=null,fr(t,e,n),Qt=i,ui=r,Qt!==null&&(ui?(t=Qt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Qt.removeChild(n.stateNode));break;case 18:Qt!==null&&(ui?(t=Qt,n=n.stateNode,t.nodeType===8?Ic(t.parentNode,n):t.nodeType===1&&Ic(t,n),pa(t)):Ic(Qt,n.stateNode));break;case 4:i=Qt,r=ui,Qt=n.stateNode.containerInfo,ui=!0,fr(t,e,n),Qt=i,ui=r;break;case 0:case 11:case 14:case 15:if(!cn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var o=r,s=o.destroy;o=o.tag,s!==void 0&&(o&2||o&4)&&Ed(n,e,s),r=r.next}while(r!==i)}fr(t,e,n);break;case 1:if(!cn&&(Zo(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){It(n,e,a)}fr(t,e,n);break;case 21:fr(t,e,n);break;case 22:n.mode&1?(cn=(i=cn)||n.memoizedState!==null,fr(t,e,n),cn=i):fr(t,e,n);break;default:fr(t,e,n)}}function Sg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new qM),e.forEach(function(i){var r=iE.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ri(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var o=t,s=e,a=s;e:for(;a!==null;){switch(a.tag){case 5:Qt=a.stateNode,ui=!1;break e;case 3:Qt=a.stateNode.containerInfo,ui=!0;break e;case 4:Qt=a.stateNode.containerInfo,ui=!0;break e}a=a.return}if(Qt===null)throw Error(se(160));Tv(o,s,r),Qt=null,ui=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){It(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)bv(e,t),e=e.sibling}function bv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ri(e,t),vi(t),i&4){try{ia(3,t,t.return),Ku(3,t)}catch(v){It(t,t.return,v)}try{ia(5,t,t.return)}catch(v){It(t,t.return,v)}}break;case 1:ri(e,t),vi(t),i&512&&n!==null&&Zo(n,n.return);break;case 5:if(ri(e,t),vi(t),i&512&&n!==null&&Zo(n,n.return),t.flags&32){var r=t.stateNode;try{ca(r,"")}catch(v){It(t,t.return,v)}}if(i&4&&(r=t.stateNode,r!=null)){var o=t.memoizedProps,s=n!==null?n.memoizedProps:o,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&$x(r,o),Kf(a,s);var u=Kf(a,o);for(s=0;s<l.length;s+=2){var f=l[s],c=l[s+1];f==="style"?Jx(r,c):f==="dangerouslySetInnerHTML"?Zx(r,c):f==="children"?ca(r,c):Hh(r,f,c,u)}switch(a){case"input":Xf(r,o);break;case"textarea":Yx(r,o);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!o.multiple;var h=o.value;h!=null?es(r,!!o.multiple,h,!1):d!==!!o.multiple&&(o.defaultValue!=null?es(r,!!o.multiple,o.defaultValue,!0):es(r,!!o.multiple,o.multiple?[]:"",!1))}r[va]=o}catch(v){It(t,t.return,v)}}break;case 6:if(ri(e,t),vi(t),i&4){if(t.stateNode===null)throw Error(se(162));r=t.stateNode,o=t.memoizedProps;try{r.nodeValue=o}catch(v){It(t,t.return,v)}}break;case 3:if(ri(e,t),vi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{pa(e.containerInfo)}catch(v){It(t,t.return,v)}break;case 4:ri(e,t),vi(t);break;case 13:ri(e,t),vi(t),r=t.child,r.flags&8192&&(o=r.memoizedState!==null,r.stateNode.isHidden=o,!o||r.alternate!==null&&r.alternate.memoizedState!==null||(yp=Ut())),i&4&&Sg(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(cn=(u=cn)||f,ri(e,t),cn=u):ri(e,t),vi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(we=t,f=t.child;f!==null;){for(c=we=f;we!==null;){switch(d=we,h=d.child,d.tag){case 0:case 11:case 14:case 15:ia(4,d,d.return);break;case 1:Zo(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(v){It(i,n,v)}}break;case 5:Zo(d,d.return);break;case 22:if(d.memoizedState!==null){Eg(c);continue}}h!==null?(h.return=d,we=h):Eg(c)}f=f.sibling}e:for(f=null,c=t;;){if(c.tag===5){if(f===null){f=c;try{r=c.stateNode,u?(o=r.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=c.stateNode,l=c.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Qx("display",s))}catch(v){It(t,t.return,v)}}}else if(c.tag===6){if(f===null)try{c.stateNode.nodeValue=u?"":c.memoizedProps}catch(v){It(t,t.return,v)}}else if((c.tag!==22&&c.tag!==23||c.memoizedState===null||c===t)&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break e;for(;c.sibling===null;){if(c.return===null||c.return===t)break e;f===c&&(f=null),c=c.return}f===c&&(f=null),c.sibling.return=c.return,c=c.sibling}}break;case 19:ri(e,t),vi(t),i&4&&Sg(t);break;case 21:break;default:ri(e,t),vi(t)}}function vi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(wv(n)){var i=n;break e}n=n.return}throw Error(se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ca(r,""),i.flags&=-33);var o=yg(t);bd(t,o,r);break;case 3:case 4:var s=i.stateNode.containerInfo,a=yg(t);Td(t,a,s);break;default:throw Error(se(161))}}catch(l){It(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function YM(t,e,n){we=t,Av(t)}function Av(t,e,n){for(var i=(t.mode&1)!==0;we!==null;){var r=we,o=r.child;if(r.tag===22&&i){var s=r.memoizedState!==null||ol;if(!s){var a=r.alternate,l=a!==null&&a.memoizedState!==null||cn;a=ol;var u=cn;if(ol=s,(cn=l)&&!u)for(we=r;we!==null;)s=we,l=s.child,s.tag===22&&s.memoizedState!==null?wg(r):l!==null?(l.return=s,we=l):wg(r);for(;o!==null;)we=o,Av(o),o=o.sibling;we=r,ol=a,cn=u}Mg(t)}else r.subtreeFlags&8772&&o!==null?(o.return=r,we=o):Mg(t)}}function Mg(t){for(;we!==null;){var e=we;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:cn||Ku(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!cn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:li(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var o=e.updateQueue;o!==null&&sg(e,o,i);break;case 3:var s=e.updateQueue;if(s!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}sg(e,s,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var c=f.dehydrated;c!==null&&pa(c)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(se(163))}cn||e.flags&512&&wd(e)}catch(d){It(e,e.return,d)}}if(e===t){we=null;break}if(n=e.sibling,n!==null){n.return=e.return,we=n;break}we=e.return}}function Eg(t){for(;we!==null;){var e=we;if(e===t){we=null;break}var n=e.sibling;if(n!==null){n.return=e.return,we=n;break}we=e.return}}function wg(t){for(;we!==null;){var e=we;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ku(4,e)}catch(l){It(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){It(e,r,l)}}var o=e.return;try{wd(e)}catch(l){It(e,o,l)}break;case 5:var s=e.return;try{wd(e)}catch(l){It(e,s,l)}}}catch(l){It(e,e.return,l)}if(e===t){we=null;break}var a=e.sibling;if(a!==null){a.return=e.return,we=a;break}we=e.return}}var KM=Math.ceil,Eu=sr.ReactCurrentDispatcher,_p=sr.ReactCurrentOwner,ti=sr.ReactCurrentBatchConfig,nt=0,Zt=null,Ht=null,en=0,Un=0,Qo=Br(0),Xt=0,Ta=null,fo=0,Zu=0,vp=0,ra=null,wn=null,yp=0,ps=1/0,Wi=null,wu=!1,Ad=null,Ir=null,sl=!1,Tr=null,Tu=0,oa=0,Cd=null,jl=-1,ql=0;function _n(){return nt&6?Ut():jl!==-1?jl:jl=Ut()}function kr(t){return t.mode&1?nt&2&&en!==0?en&-en:kM.transition!==null?(ql===0&&(ql=f_()),ql):(t=lt,t!==0||(t=window.event,t=t===void 0?16:__(t.type)),t):1}function pi(t,e,n,i){if(50<oa)throw oa=0,Cd=null,Error(se(185));Ia(t,n,i),(!(nt&2)||t!==Zt)&&(t===Zt&&(!(nt&2)&&(Zu|=n),Xt===4&&Mr(t,en)),Cn(t,i),n===1&&nt===0&&!(e.mode&1)&&(ps=Ut()+500,qu&&zr()))}function Cn(t,e){var n=t.callbackNode;k1(t,e);var i=lu(t,t===Zt?en:0);if(i===0)n!==null&&km(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&km(n),e===1)t.tag===0?IM(Tg.bind(null,t)):U_(Tg.bind(null,t)),CM(function(){!(nt&6)&&zr()}),n=null;else{switch(d_(i)){case 1:n=jh;break;case 4:n=u_;break;case 16:n=au;break;case 536870912:n=c_;break;default:n=au}n=Nv(n,Cv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Cv(t,e){if(jl=-1,ql=0,nt&6)throw Error(se(327));var n=t.callbackNode;if(os()&&t.callbackNode!==n)return null;var i=lu(t,t===Zt?en:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=bu(t,i);else{e=i;var r=nt;nt|=2;var o=Pv();(Zt!==t||en!==e)&&(Wi=null,ps=Ut()+500,oo(t,e));do try{JM();break}catch(a){Rv(t,a)}while(!0);op(),Eu.current=o,nt=r,Ht!==null?e=0:(Zt=null,en=0,e=Xt)}if(e!==0){if(e===2&&(r=td(t),r!==0&&(i=r,e=Rd(t,r))),e===1)throw n=Ta,oo(t,0),Mr(t,i),Cn(t,Ut()),n;if(e===6)Mr(t,i);else{if(r=t.current.alternate,!(i&30)&&!ZM(r)&&(e=bu(t,i),e===2&&(o=td(t),o!==0&&(i=o,e=Rd(t,o))),e===1))throw n=Ta,oo(t,0),Mr(t,i),Cn(t,Ut()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(se(345));case 2:Yr(t,wn,Wi);break;case 3:if(Mr(t,i),(i&130023424)===i&&(e=yp+500-Ut(),10<e)){if(lu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){_n(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=ud(Yr.bind(null,t,wn,Wi),e);break}Yr(t,wn,Wi);break;case 4:if(Mr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var s=31-hi(i);o=1<<s,s=e[s],s>r&&(r=s),i&=~o}if(i=r,i=Ut()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*KM(i/1960))-i,10<i){t.timeoutHandle=ud(Yr.bind(null,t,wn,Wi),i);break}Yr(t,wn,Wi);break;case 5:Yr(t,wn,Wi);break;default:throw Error(se(329))}}}return Cn(t,Ut()),t.callbackNode===n?Cv.bind(null,t):null}function Rd(t,e){var n=ra;return t.current.memoizedState.isDehydrated&&(oo(t,e).flags|=256),t=bu(t,e),t!==2&&(e=wn,wn=n,e!==null&&Pd(e)),t}function Pd(t){wn===null?wn=t:wn.push.apply(wn,t)}function ZM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],o=r.getSnapshot;r=r.value;try{if(!gi(o(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Mr(t,e){for(e&=~vp,e&=~Zu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-hi(e),i=1<<n;t[n]=-1,e&=~i}}function Tg(t){if(nt&6)throw Error(se(327));os();var e=lu(t,0);if(!(e&1))return Cn(t,Ut()),null;var n=bu(t,e);if(t.tag!==0&&n===2){var i=td(t);i!==0&&(e=i,n=Rd(t,i))}if(n===1)throw n=Ta,oo(t,0),Mr(t,e),Cn(t,Ut()),n;if(n===6)throw Error(se(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Yr(t,wn,Wi),Cn(t,Ut()),null}function Sp(t,e){var n=nt;nt|=1;try{return t(e)}finally{nt=n,nt===0&&(ps=Ut()+500,qu&&zr())}}function ho(t){Tr!==null&&Tr.tag===0&&!(nt&6)&&os();var e=nt;nt|=1;var n=ti.transition,i=lt;try{if(ti.transition=null,lt=1,t)return t()}finally{lt=i,ti.transition=n,nt=e,!(nt&6)&&zr()}}function Mp(){Un=Qo.current,wt(Qo)}function oo(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,AM(n)),Ht!==null)for(n=Ht.return;n!==null;){var i=n;switch(np(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&hu();break;case 3:ds(),wt(bn),wt(hn),fp();break;case 5:cp(i);break;case 4:ds();break;case 13:wt(At);break;case 19:wt(At);break;case 10:sp(i.type._context);break;case 22:case 23:Mp()}n=n.return}if(Zt=t,Ht=t=Dr(t.current,null),en=Un=e,Xt=0,Ta=null,vp=Zu=fo=0,wn=ra=null,to!==null){for(e=0;e<to.length;e++)if(n=to[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,o=n.pending;if(o!==null){var s=o.next;o.next=r,i.next=s}n.pending=i}to=null}return t}function Rv(t,e){do{var n=Ht;try{if(op(),Gl.current=Mu,Su){for(var i=Ct.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Su=!1}if(co=0,Kt=Wt=Ct=null,na=!1,Ma=0,_p.current=null,n===null||n.return===null){Xt=1,Ta=e,Ht=null;break}e:{var o=t,s=n.return,a=n,l=e;if(e=en,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=a,c=f.tag;if(!(f.mode&1)&&(c===0||c===11||c===15)){var d=f.alternate;d?(f.updateQueue=d.updateQueue,f.memoizedState=d.memoizedState,f.lanes=d.lanes):(f.updateQueue=null,f.memoizedState=null)}var h=dg(s);if(h!==null){h.flags&=-257,hg(h,s,a,o,e),h.mode&1&&fg(o,u,e),e=h,l=u;var m=e.updateQueue;if(m===null){var v=new Set;v.add(l),e.updateQueue=v}else m.add(l);break e}else{if(!(e&1)){fg(o,u,e),Ep();break e}l=Error(se(426))}}else if(bt&&a.mode&1){var x=dg(s);if(x!==null){!(x.flags&65536)&&(x.flags|=256),hg(x,s,a,o,e),ip(hs(l,a));break e}}o=l=hs(l,a),Xt!==4&&(Xt=2),ra===null?ra=[o]:ra.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,e&=-e,o.lanes|=e;var p=dv(o,l,e);og(o,p);break e;case 1:a=l;var g=o.type,_=o.stateNode;if(!(o.flags&128)&&(typeof g.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Ir===null||!Ir.has(_)))){o.flags|=65536,e&=-e,o.lanes|=e;var w=hv(o,a,e);og(o,w);break e}}o=o.return}while(o!==null)}Iv(n)}catch(C){e=C,Ht===n&&n!==null&&(Ht=n=n.return);continue}break}while(!0)}function Pv(){var t=Eu.current;return Eu.current=Mu,t===null?Mu:t}function Ep(){(Xt===0||Xt===3||Xt===2)&&(Xt=4),Zt===null||!(fo&268435455)&&!(Zu&268435455)||Mr(Zt,en)}function bu(t,e){var n=nt;nt|=2;var i=Pv();(Zt!==t||en!==e)&&(Wi=null,oo(t,e));do try{QM();break}catch(r){Rv(t,r)}while(!0);if(op(),nt=n,Eu.current=i,Ht!==null)throw Error(se(261));return Zt=null,en=0,Xt}function QM(){for(;Ht!==null;)Lv(Ht)}function JM(){for(;Ht!==null&&!w1();)Lv(Ht)}function Lv(t){var e=Dv(t.alternate,t,Un);t.memoizedProps=t.pendingProps,e===null?Iv(t):Ht=e,_p.current=null}function Iv(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=jM(n,e),n!==null){n.flags&=32767,Ht=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Xt=6,Ht=null;return}}else if(n=XM(n,e,Un),n!==null){Ht=n;return}if(e=e.sibling,e!==null){Ht=e;return}Ht=e=t}while(e!==null);Xt===0&&(Xt=5)}function Yr(t,e,n){var i=lt,r=ti.transition;try{ti.transition=null,lt=1,eE(t,e,n,i)}finally{ti.transition=r,lt=i}return null}function eE(t,e,n,i){do os();while(Tr!==null);if(nt&6)throw Error(se(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(se(177));t.callbackNode=null,t.callbackPriority=0;var o=n.lanes|n.childLanes;if(D1(t,o),t===Zt&&(Ht=Zt=null,en=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||sl||(sl=!0,Nv(au,function(){return os(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=ti.transition,ti.transition=null;var s=lt;lt=1;var a=nt;nt|=4,_p.current=null,$M(t,n),bv(n,t),yM(ad),uu=!!sd,ad=sd=null,t.current=n,YM(n),T1(),nt=a,lt=s,ti.transition=o}else t.current=n;if(sl&&(sl=!1,Tr=t,Tu=r),o=t.pendingLanes,o===0&&(Ir=null),C1(n.stateNode),Cn(t,Ut()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(wu)throw wu=!1,t=Ad,Ad=null,t;return Tu&1&&t.tag!==0&&os(),o=t.pendingLanes,o&1?t===Cd?oa++:(oa=0,Cd=t):oa=0,zr(),null}function os(){if(Tr!==null){var t=d_(Tu),e=ti.transition,n=lt;try{if(ti.transition=null,lt=16>t?16:t,Tr===null)var i=!1;else{if(t=Tr,Tr=null,Tu=0,nt&6)throw Error(se(331));var r=nt;for(nt|=4,we=t.current;we!==null;){var o=we,s=o.child;if(we.flags&16){var a=o.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(we=u;we!==null;){var f=we;switch(f.tag){case 0:case 11:case 15:ia(8,f,o)}var c=f.child;if(c!==null)c.return=f,we=c;else for(;we!==null;){f=we;var d=f.sibling,h=f.return;if(Ev(f),f===u){we=null;break}if(d!==null){d.return=h,we=d;break}we=h}}}var m=o.alternate;if(m!==null){var v=m.child;if(v!==null){m.child=null;do{var x=v.sibling;v.sibling=null,v=x}while(v!==null)}}we=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,we=s;else e:for(;we!==null;){if(o=we,o.flags&2048)switch(o.tag){case 0:case 11:case 15:ia(9,o,o.return)}var p=o.sibling;if(p!==null){p.return=o.return,we=p;break e}we=o.return}}var g=t.current;for(we=g;we!==null;){s=we;var _=s.child;if(s.subtreeFlags&2064&&_!==null)_.return=s,we=_;else e:for(s=g;we!==null;){if(a=we,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ku(9,a)}}catch(C){It(a,a.return,C)}if(a===s){we=null;break e}var w=a.sibling;if(w!==null){w.return=a.return,we=w;break e}we=a.return}}if(nt=r,zr(),Ci&&typeof Ci.onPostCommitFiberRoot=="function")try{Ci.onPostCommitFiberRoot(Vu,t)}catch{}i=!0}return i}finally{lt=n,ti.transition=e}}return!1}function bg(t,e,n){e=hs(n,e),e=dv(t,e,1),t=Lr(t,e,1),e=_n(),t!==null&&(Ia(t,1,e),Cn(t,e))}function It(t,e,n){if(t.tag===3)bg(t,t,n);else for(;e!==null;){if(e.tag===3){bg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ir===null||!Ir.has(i))){t=hs(n,t),t=hv(e,t,1),e=Lr(e,t,1),t=_n(),e!==null&&(Ia(e,1,t),Cn(e,t));break}}e=e.return}}function tE(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=_n(),t.pingedLanes|=t.suspendedLanes&n,Zt===t&&(en&n)===n&&(Xt===4||Xt===3&&(en&130023424)===en&&500>Ut()-yp?oo(t,0):vp|=n),Cn(t,e)}function kv(t,e){e===0&&(t.mode&1?(e=Ka,Ka<<=1,!(Ka&130023424)&&(Ka=4194304)):e=1);var n=_n();t=tr(t,e),t!==null&&(Ia(t,e,n),Cn(t,n))}function nE(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),kv(t,n)}function iE(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(se(314))}i!==null&&i.delete(e),kv(t,n)}var Dv;Dv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||bn.current)Tn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Tn=!1,WM(t,e,n);Tn=!!(t.flags&131072)}else Tn=!1,bt&&e.flags&1048576&&O_(e,gu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Xl(t,e),t=e.pendingProps;var r=us(e,hn.current);rs(e,n),r=hp(null,e,i,t,r,n);var o=pp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,An(i)?(o=!0,pu(e)):o=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,lp(e),r.updater=Yu,e.stateNode=r,r._reactInternals=e,gd(e,i,t,n),e=vd(null,e,i,!0,o,n)):(e.tag=0,bt&&o&&tp(e),gn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Xl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=oE(i),t=li(i,t),r){case 0:e=_d(null,e,i,t,n);break e;case 1:e=gg(null,e,i,t,n);break e;case 11:e=pg(null,e,i,t,n);break e;case 14:e=mg(null,e,i,li(i.type,t),n);break e}throw Error(se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:li(i,r),_d(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:li(i,r),gg(t,e,i,r,n);case 3:e:{if(xv(e),t===null)throw Error(se(387));i=e.pendingProps,o=e.memoizedState,r=o.element,W_(t,e),vu(e,i,null,n);var s=e.memoizedState;if(i=s.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){r=hs(Error(se(423)),e),e=xg(t,e,i,n,r);break e}else if(i!==r){r=hs(Error(se(424)),e),e=xg(t,e,i,n,r);break e}else for(On=Pr(e.stateNode.containerInfo.firstChild),Bn=e,bt=!0,ci=null,n=V_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(cs(),i===r){e=nr(t,e,n);break e}gn(t,e,i,n)}e=e.child}return e;case 5:return X_(e),t===null&&hd(e),i=e.type,r=e.pendingProps,o=t!==null?t.memoizedProps:null,s=r.children,ld(i,r)?s=null:o!==null&&ld(i,o)&&(e.flags|=32),gv(t,e),gn(t,e,s,n),e.child;case 6:return t===null&&hd(e),null;case 13:return _v(t,e,n);case 4:return up(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=fs(e,null,i,n):gn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:li(i,r),pg(t,e,i,r,n);case 7:return gn(t,e,e.pendingProps,n),e.child;case 8:return gn(t,e,e.pendingProps.children,n),e.child;case 12:return gn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,o=e.memoizedProps,s=r.value,vt(xu,i._currentValue),i._currentValue=s,o!==null)if(gi(o.value,s)){if(o.children===r.children&&!bn.current){e=nr(t,e,n);break e}}else for(o=e.child,o!==null&&(o.return=e);o!==null;){var a=o.dependencies;if(a!==null){s=o.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(o.tag===1){l=Ki(-1,n&-n),l.tag=2;var u=o.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),pd(o.return,n,e),a.lanes|=n;break}l=l.next}}else if(o.tag===10)s=o.type===e.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(se(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),pd(s,n,e),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===e){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}gn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,rs(e,n),r=ni(r),i=i(r),e.flags|=1,gn(t,e,i,n),e.child;case 14:return i=e.type,r=li(i,e.pendingProps),r=li(i.type,r),mg(t,e,i,r,n);case 15:return pv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:li(i,r),Xl(t,e),e.tag=1,An(i)?(t=!0,pu(e)):t=!1,rs(e,n),fv(e,i,r),gd(e,i,r,n),vd(null,e,i,!0,t,n);case 19:return vv(t,e,n);case 22:return mv(t,e,n)}throw Error(se(156,e.tag))};function Nv(t,e){return l_(t,e)}function rE(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,e,n,i){return new rE(t,e,n,i)}function wp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oE(t){if(typeof t=="function")return wp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Gh)return 11;if(t===Wh)return 14}return 2}function Dr(t,e){var n=t.alternate;return n===null?(n=ei(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function $l(t,e,n,i,r,o){var s=2;if(i=t,typeof t=="function")wp(t)&&(s=1);else if(typeof t=="string")s=5;else e:switch(t){case Vo:return so(n.children,r,o,e);case Vh:s=8,r|=8;break;case zf:return t=ei(12,n,e,r|2),t.elementType=zf,t.lanes=o,t;case Hf:return t=ei(13,n,e,r),t.elementType=Hf,t.lanes=o,t;case Vf:return t=ei(19,n,e,r),t.elementType=Vf,t.lanes=o,t;case Xx:return Qu(n,r,o,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Gx:s=10;break e;case Wx:s=9;break e;case Gh:s=11;break e;case Wh:s=14;break e;case vr:s=16,i=null;break e}throw Error(se(130,t==null?t:typeof t,""))}return e=ei(s,n,e,r),e.elementType=t,e.type=i,e.lanes=o,e}function so(t,e,n,i){return t=ei(7,t,i,e),t.lanes=n,t}function Qu(t,e,n,i){return t=ei(22,t,i,e),t.elementType=Xx,t.lanes=n,t.stateNode={isHidden:!1},t}function zc(t,e,n){return t=ei(6,t,null,e),t.lanes=n,t}function Hc(t,e,n){return e=ei(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function sE(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Sc(0),this.expirationTimes=Sc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Tp(t,e,n,i,r,o,s,a,l){return t=new sE(t,e,n,a,l),e===1?(e=1,o===!0&&(e|=8)):e=0,o=ei(3,null,null,e),t.current=o,o.stateNode=t,o.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},lp(o),t}function aE(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ho,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Fv(t){if(!t)return Fr;t=t._reactInternals;e:{if(vo(t)!==t||t.tag!==1)throw Error(se(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(An(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(se(171))}if(t.tag===1){var n=t.type;if(An(n))return F_(t,n,e)}return e}function Uv(t,e,n,i,r,o,s,a,l){return t=Tp(n,i,!0,t,r,o,s,a,l),t.context=Fv(null),n=t.current,i=_n(),r=kr(n),o=Ki(i,r),o.callback=e??null,Lr(n,o,r),t.current.lanes=r,Ia(t,r,i),Cn(t,i),t}function Ju(t,e,n,i){var r=e.current,o=_n(),s=kr(r);return n=Fv(n),e.context===null?e.context=n:e.pendingContext=n,e=Ki(o,s),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Lr(r,e,s),t!==null&&(pi(t,r,s,o),Vl(t,r,s)),s}function Au(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Ag(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function bp(t,e){Ag(t,e),(t=t.alternate)&&Ag(t,e)}function lE(){return null}var Ov=typeof reportError=="function"?reportError:function(t){console.error(t)};function Ap(t){this._internalRoot=t}ec.prototype.render=Ap.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(se(409));Ju(t,e,null,null)};ec.prototype.unmount=Ap.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ho(function(){Ju(null,t,null,null)}),e[er]=null}};function ec(t){this._internalRoot=t}ec.prototype.unstable_scheduleHydration=function(t){if(t){var e=m_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Sr.length&&e!==0&&e<Sr[n].priority;n++);Sr.splice(n,0,t),n===0&&x_(t)}};function Cp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function tc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Cg(){}function uE(t,e,n,i,r){if(r){if(typeof i=="function"){var o=i;i=function(){var u=Au(s);o.call(u)}}var s=Uv(e,i,t,0,null,!1,!1,"",Cg);return t._reactRootContainer=s,t[er]=s.current,xa(t.nodeType===8?t.parentNode:t),ho(),s}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Au(l);a.call(u)}}var l=Tp(t,0,!1,null,null,!1,!1,"",Cg);return t._reactRootContainer=l,t[er]=l.current,xa(t.nodeType===8?t.parentNode:t),ho(function(){Ju(e,l,n,i)}),l}function nc(t,e,n,i,r){var o=n._reactRootContainer;if(o){var s=o;if(typeof r=="function"){var a=r;r=function(){var l=Au(s);a.call(l)}}Ju(e,s,t,r)}else s=uE(n,e,t,r,i);return Au(s)}h_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=qs(e.pendingLanes);n!==0&&(qh(e,n|1),Cn(e,Ut()),!(nt&6)&&(ps=Ut()+500,zr()))}break;case 13:ho(function(){var i=tr(t,1);if(i!==null){var r=_n();pi(i,t,1,r)}}),bp(t,1)}};$h=function(t){if(t.tag===13){var e=tr(t,134217728);if(e!==null){var n=_n();pi(e,t,134217728,n)}bp(t,134217728)}};p_=function(t){if(t.tag===13){var e=kr(t),n=tr(t,e);if(n!==null){var i=_n();pi(n,t,e,i)}bp(t,e)}};m_=function(){return lt};g_=function(t,e){var n=lt;try{return lt=t,e()}finally{lt=n}};Qf=function(t,e,n){switch(e){case"input":if(Xf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=ju(i);if(!r)throw Error(se(90));qx(i),Xf(i,r)}}}break;case"textarea":Yx(t,n);break;case"select":e=n.value,e!=null&&es(t,!!n.multiple,e,!1)}};n_=Sp;i_=ho;var cE={usingClientEntryPoint:!1,Events:[Da,jo,ju,e_,t_,Sp]},Ds={findFiberByHostInstance:eo,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},fE={bundleType:Ds.bundleType,version:Ds.version,rendererPackageName:Ds.rendererPackageName,rendererConfig:Ds.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:sr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=s_(t),t===null?null:t.stateNode},findFiberByHostInstance:Ds.findFiberByHostInstance||lE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Vu=al.inject(fE),Ci=al}catch{}}Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cE;Gn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Cp(e))throw Error(se(200));return aE(t,e,null,n)};Gn.createRoot=function(t,e){if(!Cp(t))throw Error(se(299));var n=!1,i="",r=Ov;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Tp(t,1,!1,null,null,n,!1,i,r),t[er]=e.current,xa(t.nodeType===8?t.parentNode:t),new Ap(e)};Gn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(se(188)):(t=Object.keys(t).join(","),Error(se(268,t)));return t=s_(e),t=t===null?null:t.stateNode,t};Gn.flushSync=function(t){return ho(t)};Gn.hydrate=function(t,e,n){if(!tc(e))throw Error(se(200));return nc(null,t,e,!0,n)};Gn.hydrateRoot=function(t,e,n){if(!Cp(t))throw Error(se(405));var i=n!=null&&n.hydratedSources||null,r=!1,o="",s=Ov;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),e=Uv(e,null,t,1,n??null,r,!1,o,s),t[er]=e.current,xa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new ec(e)};Gn.render=function(t,e,n){if(!tc(e))throw Error(se(200));return nc(null,t,e,!1,n)};Gn.unmountComponentAtNode=function(t){if(!tc(t))throw Error(se(40));return t._reactRootContainer?(ho(function(){nc(null,null,t,!1,function(){t._reactRootContainer=null,t[er]=null})}),!0):!1};Gn.unstable_batchedUpdates=Sp;Gn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!tc(n))throw Error(se(200));if(t==null||t._reactInternals===void 0)throw Error(se(38));return nc(t,e,n,!1,i)};Gn.version="18.3.1-next-f1338f8080-20240426";function Bv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bv)}catch(t){console.error(t)}}Bv(),Bx.exports=Gn;var dE=Bx.exports,Rg=dE;Of.createRoot=Rg.createRoot,Of.hydrateRoot=Rg.hydrateRoot;/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),zv=(...t)=>t.filter((e,n,i)=>!!e&&i.indexOf(e)===n).join(" ");/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=rt.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:o,iconNode:s,...a},l)=>rt.createElement("svg",{ref:l,...pE,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:zv("lucide",r),...a},[...s.map(([u,f])=>rt.createElement(u,f)),...Array.isArray(o)?o:[o]]));/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=(t,e)=>{const n=rt.forwardRef(({className:i,...r},o)=>rt.createElement(mE,{ref:o,iconNode:e,className:zv(`lucide-${hE(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=$t("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=$t("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xE=$t("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _E=$t("CircleCheckBig",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=$t("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=$t("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vv=$t("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=$t("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SE=$t("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=$t("Loader",[["path",{d:"M12 2v4",key:"3427ic"}],["path",{d:"m16.2 7.8 2.9-2.9",key:"r700ao"}],["path",{d:"M18 12h4",key:"wj9ykh"}],["path",{d:"m16.2 16.2 2.9 2.9",key:"1bxg5t"}],["path",{d:"M12 18v4",key:"jadmvz"}],["path",{d:"m4.9 19.1 2.9-2.9",key:"bwix9q"}],["path",{d:"M2 12h4",key:"j09sii"}],["path",{d:"m4.9 4.9 2.9 2.9",key:"giyufr"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EE=$t("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=$t("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=$t("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bE=$t("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=$t("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AE=$t("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CE=$t("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RE=$t("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=$t("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),PE=["Football","Basketball","Cricket","Kabaddi","Hockey","Volleyball","Rugby","Baseball"];function LE({onSubmit:t,isRunning:e,onAbort:n,onSportChange:i}){const[r,o]=rt.useState(""),[s,a]=rt.useState(""),[l,u]=rt.useState("Football"),[f,c]=rt.useState([""]),[d,h]=rt.useState(""),m=()=>c(_=>[..._,""]),v=_=>c(w=>w.filter((C,M)=>M!==_)),x=(_,w)=>c(C=>C.map((M,R)=>R===_?w:M)),p=()=>{const _=f.filter(w=>w.trim());!r.trim()||!_.length||t({team_name:r,our_team_name:s||"Our Team",sport:l,video_urls:_,notes:d})},g=r.trim()&&f.some(_=>_.trim());return Q.jsxs("div",{style:Mt.card,className:"glass-panel",children:[Q.jsxs("h2",{style:Mt.title,children:[Q.jsx(yE,{size:18,color:"var(--accent-cyan)",style:{marginRight:8,display:"inline"}}),"New Scouting Mission"]}),Q.jsxs("div",{style:Mt.row,children:[Q.jsxs("div",{style:Mt.field,children:[Q.jsx("label",{style:Mt.label,children:"Opponent Team"}),Q.jsx("input",{style:Mt.input,className:"glass-input",value:r,onChange:_=>o(_.target.value),placeholder:"e.g. FC Barcelona B"})]}),Q.jsxs("div",{style:Mt.field,children:[Q.jsx("label",{style:Mt.label,children:"Our Team (optional)"}),Q.jsx("input",{style:Mt.input,className:"glass-input",value:s,onChange:_=>a(_.target.value),placeholder:"e.g. City United"})]})]}),Q.jsxs("div",{style:{...Mt.field,marginBottom:18},children:[Q.jsx("label",{style:Mt.label,children:"Sport Category"}),Q.jsx("div",{style:Mt.sportGrid,children:PE.map(_=>{const w=l===_;return Q.jsx("button",{onClick:()=>{u(_),i&&i(_)},style:{...Mt.sportBtn,...w?Mt.sportActive:{}},children:_},_)})})]}),Q.jsxs("div",{style:{...Mt.field,marginBottom:18},children:[Q.jsx("label",{style:Mt.label,children:"Video Sources (YouTube, raw match uploads)"}),f.map((_,w)=>Q.jsxs("div",{style:Mt.urlRow,children:[Q.jsx("input",{style:{...Mt.input,flex:1},className:"glass-input",value:_,onChange:C=>x(w,C.target.value),placeholder:"https://youtube.com/watch?v=..."}),f.length>1&&Q.jsx("button",{onClick:()=>v(w),style:Mt.iconBtn,children:Q.jsx(CE,{size:15,color:"var(--red)"})})]},w)),Q.jsxs("button",{onClick:m,style:Mt.addBtn,children:[Q.jsx(wE,{size:14})," Add another match source"]})]}),Q.jsxs("div",{style:{...Mt.field,marginBottom:24},children:[Q.jsx("label",{style:Mt.label,children:"Coach Notes & Requests (optional)"}),Q.jsx("textarea",{style:{...Mt.input,height:80,resize:"vertical",fontFamily:"inherit"},className:"glass-input",value:d,onChange:_=>h(_.target.value),placeholder:"e.g. Pay extra attention to their left fullback's stamina and set piece targets..."})]}),e?Q.jsxs("button",{onClick:n,style:Mt.abortBtn,className:"animate-pulse-glow",children:[Q.jsx(xE,{size:16,style:{marginRight:8}})," Stop Analysis"]}):Q.jsxs("button",{onClick:p,style:{...Mt.submitBtn,opacity:g?1:.45,cursor:g?"pointer":"not-allowed",boxShadow:g?"0 0 16px var(--accent-cyan-glow)":"none"},disabled:!g,children:[Q.jsx(EE,{size:16,fill:"white"})," Launch Scouting Crew"]})]})}const Mt={card:{borderRadius:20,padding:32},title:{display:"flex",alignItems:"center",fontSize:18,fontWeight:700,marginBottom:24,color:"var(--text)",letterSpacing:"-0.01em"},row:{display:"flex",gap:16,marginBottom:18},field:{display:"flex",flexDirection:"column",flex:1},label:{fontSize:10,fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--text-muted)",marginBottom:8},input:{border:"1px solid var(--border)",borderRadius:10,padding:"12px 16px",color:"var(--text)",fontSize:14,outline:"none",width:"100%"},sportGrid:{display:"flex",flexWrap:"wrap",gap:8},sportBtn:{padding:"8px 14px",background:"rgba(255,255,255,0.02)",border:"1px solid var(--border)",borderRadius:8,color:"var(--text-muted)",fontSize:12,fontWeight:500,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s"},sportActive:{background:"rgba(0, 242, 254, 0.08)",border:"1px solid var(--accent-cyan)",color:"var(--accent-cyan)",boxShadow:"0 0 10px rgba(0, 242, 254, 0.25)"},urlRow:{display:"flex",gap:10,marginBottom:10},iconBtn:{background:"rgba(239, 68, 68, 0.08)",border:"1px solid rgba(239, 68, 68, 0.25)",borderRadius:10,padding:"0 12px",cursor:"pointer",display:"flex",alignItems:"center",transition:"all 0.2s"},addBtn:{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",color:"var(--accent-cyan)",fontSize:12,fontWeight:600,cursor:"pointer",padding:0,fontFamily:"inherit",marginTop:4,transition:"color 0.2s"},submitBtn:{display:"flex",alignItems:"center",gap:8,width:"100%",justifyContent:"center",background:"linear-gradient(135deg, var(--accent-blue) 0%, var(--accent-cyan) 100%)",border:"none",borderRadius:12,padding:"14px 0",color:"white",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all 0.3s"},abortBtn:{display:"flex",alignItems:"center",justifyContent:"center",width:"100%",background:"rgba(239, 68, 68, 0.1)",border:"1px solid var(--red)",borderRadius:12,padding:"14px 0",color:"var(--red)",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all 0.3s"}},IE={"Video Scout":Rp,"Pattern Analyst":Hv,"Tactical Writer":Vv,"HF Validator":Pp},kE={"Gemini 2.5 Flash":"var(--accent-mint)","Gemini 2.5 Flash (free)":"var(--accent-mint)","Groq Llama 3.3 70B (free)":"var(--accent-cyan)","Groq Llama 3.3 70B":"var(--accent-cyan)","BART-large-MNLI":"var(--accent-pink)","BART-large-MNLI (free)":"var(--accent-pink)"};function DE({agents:t}){return Q.jsxs("div",{style:jn.wrap,children:[Q.jsx("p",{style:jn.label,children:"Live Agent Pipeline"}),Q.jsx("div",{style:jn.timeline,children:t.map((e,n)=>{const i=IE[e.agent]||Rp,r=kE[e.model]||"#06b6d4",o=e.status==="done",s=e.status==="running";let a="glass-panel";return s&&(a+=e.agent==="Video Scout"?" animate-pulse-mint":" animate-pulse-glow"),Q.jsxs("div",{className:a,style:{...jn.row,animation:`slideLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${n*.1}s both`,borderColor:o?"rgba(0, 255, 135, 0.25)":s?"rgba(0, 242, 254, 0.45)":"var(--border)"},children:[Q.jsx("div",{style:{...jn.iconWrap,background:o?"rgba(16, 185, 129, 0.08)":s?"rgba(139, 92, 246, 0.08)":"rgba(255,255,255,0.02)",borderColor:o?"rgba(16, 185, 129, 0.3)":s?"rgba(139, 92, 246, 0.3)":"var(--border)"},children:s?Q.jsx(ME,{size:16,color:"var(--accent-violet)",style:{animation:"spin 1.2s linear infinite"}}):Q.jsx(i,{size:16,color:o?"var(--green)":"var(--text-dark)"})}),Q.jsxs("div",{style:jn.info,children:[Q.jsxs("div",{style:jn.agentRow,children:[Q.jsx("span",{style:{...jn.agentName,color:o?"var(--text)":s?"var(--accent-violet)":"var(--text-dark)"},children:e.agent}),Q.jsx("span",{style:{...jn.modelBadge,color:r,borderColor:r+"33",background:r+"11"},children:e.model})]}),Q.jsx("span",{style:jn.message,children:e.message})]}),o&&Q.jsxs("div",{style:jn.checkWrap,children:[Q.jsx(_E,{size:16,color:"var(--green)"}),Q.jsx("span",{style:jn.doneLabel,children:"Complete"})]})]},n)})}),Q.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})]})}const jn={wrap:{marginBottom:8},label:{fontSize:10,fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--text-muted)",marginBottom:12},timeline:{display:"flex",flexDirection:"column",gap:10},row:{display:"flex",alignItems:"center",gap:16,padding:"14px 20px",borderRadius:12},iconWrap:{width:36,height:36,borderRadius:10,border:"1px solid",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},info:{flex:1,minWidth:0},agentRow:{display:"flex",alignItems:"center",gap:10,marginBottom:3},agentName:{fontSize:13,fontWeight:700},modelBadge:{fontSize:9,fontWeight:600,padding:"2px 8px",borderRadius:5,border:"1px solid",letterSpacing:"0.04em"},message:{fontSize:12,color:"var(--text-muted)"},checkWrap:{display:"flex",alignItems:"center",gap:6,flexShrink:0},doneLabel:{fontSize:10,fontWeight:700,color:"var(--green)",letterSpacing:"0.04em",textTransform:"uppercase"}};function NE(t,e){const n={};return(t[t.length-1]===""?[...t,""]:t).join((n.padRight?" ":"")+","+(n.padLeft===!1?"":" ")).trim()}const FE=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,UE=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,OE={};function Pg(t,e){return(OE.jsx?UE:FE).test(t)}const BE=/[ \t\n\f\r]/g;function zE(t){return typeof t=="object"?t.type==="text"?Lg(t.value):!1:Lg(t)}function Lg(t){return t.replace(BE,"")===""}class Fa{constructor(e,n,i){this.normal=n,this.property=e,i&&(this.space=i)}}Fa.prototype.normal={};Fa.prototype.property={};Fa.prototype.space=void 0;function Wv(t,e){const n={},i={};for(const r of t)Object.assign(n,r.property),Object.assign(i,r.normal);return new Fa(n,i,e)}function Ld(t){return t.toLowerCase()}class In{constructor(e,n){this.attribute=n,this.property=e}}In.prototype.attribute="";In.prototype.booleanish=!1;In.prototype.boolean=!1;In.prototype.commaOrSpaceSeparated=!1;In.prototype.commaSeparated=!1;In.prototype.defined=!1;In.prototype.mustUseProperty=!1;In.prototype.number=!1;In.prototype.overloadedBoolean=!1;In.prototype.property="";In.prototype.spaceSeparated=!1;In.prototype.space=void 0;let HE=0;const Fe=yo(),zt=yo(),Id=yo(),ae=yo(),gt=yo(),ao=yo(),Fn=yo();function yo(){return 2**++HE}const kd=Object.freeze(Object.defineProperty({__proto__:null,boolean:Fe,booleanish:zt,commaOrSpaceSeparated:Fn,commaSeparated:ao,number:ae,overloadedBoolean:Id,spaceSeparated:gt},Symbol.toStringTag,{value:"Module"})),Vc=Object.keys(kd);class Lp extends In{constructor(e,n,i,r){let o=-1;if(super(e,n),Ig(this,"space",r),typeof i=="number")for(;++o<Vc.length;){const s=Vc[o];Ig(this,Vc[o],(i&kd[s])===kd[s])}}}Lp.prototype.defined=!0;function Ig(t,e,n){n&&(t[e]=n)}function Es(t){const e={},n={};for(const[i,r]of Object.entries(t.properties)){const o=new Lp(i,t.transform(t.attributes||{},i),r,t.space);t.mustUseProperty&&t.mustUseProperty.includes(i)&&(o.mustUseProperty=!0),e[i]=o,n[Ld(i)]=i,n[Ld(o.attribute)]=i}return new Fa(e,n,t.space)}const Xv=Es({properties:{ariaActiveDescendant:null,ariaAtomic:zt,ariaAutoComplete:null,ariaBusy:zt,ariaChecked:zt,ariaColCount:ae,ariaColIndex:ae,ariaColSpan:ae,ariaControls:gt,ariaCurrent:null,ariaDescribedBy:gt,ariaDetails:null,ariaDisabled:zt,ariaDropEffect:gt,ariaErrorMessage:null,ariaExpanded:zt,ariaFlowTo:gt,ariaGrabbed:zt,ariaHasPopup:null,ariaHidden:zt,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:gt,ariaLevel:ae,ariaLive:null,ariaModal:zt,ariaMultiLine:zt,ariaMultiSelectable:zt,ariaOrientation:null,ariaOwns:gt,ariaPlaceholder:null,ariaPosInSet:ae,ariaPressed:zt,ariaReadOnly:zt,ariaRelevant:null,ariaRequired:zt,ariaRoleDescription:gt,ariaRowCount:ae,ariaRowIndex:ae,ariaRowSpan:ae,ariaSelected:zt,ariaSetSize:ae,ariaSort:null,ariaValueMax:ae,ariaValueMin:ae,ariaValueNow:ae,ariaValueText:null,role:null},transform(t,e){return e==="role"?e:"aria-"+e.slice(4).toLowerCase()}});function jv(t,e){return e in t?t[e]:e}function qv(t,e){return jv(t,e.toLowerCase())}const VE=Es({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:ao,acceptCharset:gt,accessKey:gt,action:null,allow:null,allowFullScreen:Fe,allowPaymentRequest:Fe,allowUserMedia:Fe,alpha:Fe,alt:null,as:null,async:Fe,autoCapitalize:null,autoComplete:gt,autoFocus:Fe,autoPlay:Fe,blocking:gt,capture:null,charSet:null,checked:Fe,cite:null,className:gt,closedBy:null,colorSpace:null,cols:ae,colSpan:ae,command:null,commandFor:null,content:null,contentEditable:zt,controls:Fe,controlsList:gt,coords:ae|ao,crossOrigin:null,data:null,dateTime:null,decoding:null,default:Fe,defer:Fe,dir:null,dirName:null,disabled:Fe,download:Id,draggable:zt,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:Fe,formTarget:null,headers:gt,height:ae,hidden:Id,high:ae,href:null,hrefLang:null,htmlFor:gt,httpEquiv:gt,id:null,imageSizes:null,imageSrcSet:null,inert:Fe,inputMode:null,integrity:null,is:null,isMap:Fe,itemId:null,itemProp:gt,itemRef:gt,itemScope:Fe,itemType:gt,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:Fe,low:ae,manifest:null,max:null,maxLength:ae,media:null,method:null,min:null,minLength:ae,multiple:Fe,muted:Fe,name:null,nonce:null,noModule:Fe,noValidate:Fe,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:Fe,optimum:ae,pattern:null,ping:gt,placeholder:null,playsInline:Fe,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:Fe,referrerPolicy:null,rel:gt,required:Fe,reversed:Fe,rows:ae,rowSpan:ae,sandbox:gt,scope:null,scoped:Fe,seamless:Fe,selected:Fe,shadowRootClonable:Fe,shadowRootCustomElementRegistry:Fe,shadowRootDelegatesFocus:Fe,shadowRootMode:null,shadowRootSerializable:Fe,shape:null,size:ae,sizes:null,slot:null,span:ae,spellCheck:zt,src:null,srcDoc:null,srcLang:null,srcSet:null,start:ae,step:null,style:null,tabIndex:ae,target:null,title:null,translate:null,type:null,typeMustMatch:Fe,useMap:null,value:zt,width:ae,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:gt,axis:null,background:null,bgColor:null,border:ae,borderColor:null,bottomMargin:ae,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:Fe,declare:Fe,event:null,face:null,frame:null,frameBorder:null,hSpace:ae,leftMargin:ae,link:null,longDesc:null,lowSrc:null,marginHeight:ae,marginWidth:ae,noResize:Fe,noHref:Fe,noShade:Fe,noWrap:Fe,object:null,profile:null,prompt:null,rev:null,rightMargin:ae,rules:null,scheme:null,scrolling:zt,standby:null,summary:null,text:null,topMargin:ae,valueType:null,version:null,vAlign:null,vLink:null,vSpace:ae,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:Fe,disablePictureInPicture:Fe,disableRemotePlayback:Fe,exportParts:ao,part:gt,prefix:null,property:null,results:ae,security:null,unselectable:null},space:"html",transform:qv}),GE=Es({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:Fn,accentHeight:ae,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:ae,amplitude:ae,arabicForm:null,ascent:ae,attributeName:null,attributeType:null,azimuth:ae,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:ae,by:null,calcMode:null,capHeight:ae,className:gt,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:ae,diffuseConstant:ae,direction:null,display:null,dur:null,divisor:ae,dominantBaseline:null,download:Fe,dx:null,dy:null,edgeMode:null,editable:null,elevation:ae,enableBackground:null,end:null,event:null,exponent:ae,externalResourcesRequired:null,fill:null,fillOpacity:ae,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:ao,g2:ao,glyphName:ao,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:ae,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:ae,horizOriginX:ae,horizOriginY:ae,id:null,ideographic:ae,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:ae,k:ae,k1:ae,k2:ae,k3:ae,k4:ae,kernelMatrix:Fn,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:ae,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:ae,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:ae,overlineThickness:ae,paintOrder:null,panose1:null,path:null,pathLength:ae,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:gt,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:ae,pointsAtY:ae,pointsAtZ:ae,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:Fn,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:Fn,rev:Fn,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:Fn,requiredFeatures:Fn,requiredFonts:Fn,requiredFormats:Fn,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:ae,specularExponent:ae,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:ae,strikethroughThickness:ae,string:null,stroke:null,strokeDashArray:Fn,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:ae,strokeOpacity:ae,strokeWidth:null,style:null,surfaceScale:ae,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:Fn,tabIndex:ae,tableValues:null,target:null,targetX:ae,targetY:ae,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:Fn,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:ae,underlineThickness:ae,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:ae,values:null,vAlphabetic:ae,vMathematical:ae,vectorEffect:null,vHanging:ae,vIdeographic:ae,version:null,vertAdvY:ae,vertOriginX:ae,vertOriginY:ae,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:ae,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:jv}),$v=Es({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(t,e){return"xlink:"+e.slice(5).toLowerCase()}}),Yv=Es({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:qv}),Kv=Es({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(t,e){return"xml:"+e.slice(3).toLowerCase()}}),WE={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"},XE=/[A-Z]/g,kg=/-[a-z]/g,jE=/^data[-\w.:]+$/i;function qE(t,e){const n=Ld(e);let i=e,r=In;if(n in t.normal)return t.property[t.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&jE.test(e)){if(e.charAt(4)==="-"){const o=e.slice(5).replace(kg,YE);i="data"+o.charAt(0).toUpperCase()+o.slice(1)}else{const o=e.slice(4);if(!kg.test(o)){let s=o.replace(XE,$E);s.charAt(0)!=="-"&&(s="-"+s),e="data"+s}}r=Lp}return new r(i,e)}function $E(t){return"-"+t.toLowerCase()}function YE(t){return t.charAt(1).toUpperCase()}const KE=Wv([Xv,VE,$v,Yv,Kv],"html"),Ip=Wv([Xv,GE,$v,Yv,Kv],"svg");function ZE(t){return t.join(" ").trim()}var kp={},Dg=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,QE=/\n/g,JE=/^\s*/,ew=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,tw=/^:\s*/,nw=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,iw=/^[;\s]*/,rw=/^\s+|\s+$/g,ow=`
`,Ng="/",Fg="*",Zr="",sw="comment",aw="declaration";function lw(t,e){if(typeof t!="string")throw new TypeError("First argument must be a string");if(!t)return[];e=e||{};var n=1,i=1;function r(m){var v=m.match(QE);v&&(n+=v.length);var x=m.lastIndexOf(ow);i=~x?m.length-x:i+m.length}function o(){var m={line:n,column:i};return function(v){return v.position=new s(m),u(),v}}function s(m){this.start=m,this.end={line:n,column:i},this.source=e.source}s.prototype.content=t;function a(m){var v=new Error(e.source+":"+n+":"+i+": "+m);if(v.reason=m,v.filename=e.source,v.line=n,v.column=i,v.source=t,!e.silent)throw v}function l(m){var v=m.exec(t);if(v){var x=v[0];return r(x),t=t.slice(x.length),v}}function u(){l(JE)}function f(m){var v;for(m=m||[];v=c();)v!==!1&&m.push(v);return m}function c(){var m=o();if(!(Ng!=t.charAt(0)||Fg!=t.charAt(1))){for(var v=2;Zr!=t.charAt(v)&&(Fg!=t.charAt(v)||Ng!=t.charAt(v+1));)++v;if(v+=2,Zr===t.charAt(v-1))return a("End of comment missing");var x=t.slice(2,v-2);return i+=2,r(x),t=t.slice(v),i+=2,m({type:sw,comment:x})}}function d(){var m=o(),v=l(ew);if(v){if(c(),!l(tw))return a("property missing ':'");var x=l(nw),p=m({type:aw,property:Ug(v[0].replace(Dg,Zr)),value:x?Ug(x[0].replace(Dg,Zr)):Zr});return l(iw),p}}function h(){var m=[];f(m);for(var v;v=d();)v!==!1&&(m.push(v),f(m));return m}return u(),h()}function Ug(t){return t?t.replace(rw,Zr):Zr}var uw=lw,cw=iu&&iu.__importDefault||function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(kp,"__esModule",{value:!0});kp.default=dw;const fw=cw(uw);function dw(t,e){let n=null;if(!t||typeof t!="string")return n;const i=(0,fw.default)(t),r=typeof e=="function";return i.forEach(o=>{if(o.type!=="declaration")return;const{property:s,value:a}=o;r?e(s,a,o):a&&(n=n||{},n[s]=a)}),n}var ic={};Object.defineProperty(ic,"__esModule",{value:!0});ic.camelCase=void 0;var hw=/^--[a-zA-Z0-9_-]+$/,pw=/-([a-z])/g,mw=/^[^-]+$/,gw=/^-(webkit|moz|ms|o|khtml)-/,xw=/^-(ms)-/,_w=function(t){return!t||mw.test(t)||hw.test(t)},vw=function(t,e){return e.toUpperCase()},Og=function(t,e){return"".concat(e,"-")},yw=function(t,e){return e===void 0&&(e={}),_w(t)?t:(t=t.toLowerCase(),e.reactCompat?t=t.replace(xw,Og):t=t.replace(gw,Og),t.replace(pw,vw))};ic.camelCase=yw;var Sw=iu&&iu.__importDefault||function(t){return t&&t.__esModule?t:{default:t}},Mw=Sw(kp),Ew=ic;function Dd(t,e){var n={};return!t||typeof t!="string"||(0,Mw.default)(t,function(i,r){i&&r&&(n[(0,Ew.camelCase)(i,e)]=r)}),n}Dd.default=Dd;var ww=Dd;const Tw=Dh(ww),Zv=Qv("end"),Dp=Qv("start");function Qv(t){return e;function e(n){const i=n&&n.position&&n.position[t]||{};if(typeof i.line=="number"&&i.line>0&&typeof i.column=="number"&&i.column>0)return{line:i.line,column:i.column,offset:typeof i.offset=="number"&&i.offset>-1?i.offset:void 0}}}function bw(t){const e=Dp(t),n=Zv(t);if(e&&n)return{start:e,end:n}}function sa(t){return!t||typeof t!="object"?"":"position"in t||"type"in t?Bg(t.position):"start"in t||"end"in t?Bg(t):"line"in t||"column"in t?Nd(t):""}function Nd(t){return zg(t&&t.line)+":"+zg(t&&t.column)}function Bg(t){return Nd(t&&t.start)+"-"+Nd(t&&t.end)}function zg(t){return t&&typeof t=="number"?t:1}class pn extends Error{constructor(e,n,i){super(),typeof n=="string"&&(i=n,n=void 0);let r="",o={},s=!1;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof e=="string"?r=e:!o.cause&&e&&(s=!0,r=e.message,o.cause=e),!o.ruleId&&!o.source&&typeof i=="string"){const l=i.indexOf(":");l===-1?o.ruleId=i:(o.source=i.slice(0,l),o.ruleId=i.slice(l+1))}if(!o.place&&o.ancestors&&o.ancestors){const l=o.ancestors[o.ancestors.length-1];l&&(o.place=l.position)}const a=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=a?a.column:void 0,this.fatal=void 0,this.file="",this.message=r,this.line=a?a.line:void 0,this.name=sa(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=s&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}}pn.prototype.file="";pn.prototype.name="";pn.prototype.reason="";pn.prototype.message="";pn.prototype.stack="";pn.prototype.column=void 0;pn.prototype.line=void 0;pn.prototype.ancestors=void 0;pn.prototype.cause=void 0;pn.prototype.fatal=void 0;pn.prototype.place=void 0;pn.prototype.ruleId=void 0;pn.prototype.source=void 0;const Np={}.hasOwnProperty,Aw=new Map,Cw=/[A-Z]/g,Rw=new Set(["table","tbody","thead","tfoot","tr"]),Pw=new Set(["td","th"]),Jv="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function Lw(t,e){if(!e||e.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");const n=e.filePath||void 0;let i;if(e.development){if(typeof e.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");i=Bw(n,e.jsxDEV)}else{if(typeof e.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof e.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");i=Ow(n,e.jsx,e.jsxs)}const r={Fragment:e.Fragment,ancestors:[],components:e.components||{},create:i,elementAttributeNameCase:e.elementAttributeNameCase||"react",evaluater:e.createEvaluater?e.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:e.ignoreInvalidStyle||!1,passKeys:e.passKeys!==!1,passNode:e.passNode||!1,schema:e.space==="svg"?Ip:KE,stylePropertyNameCase:e.stylePropertyNameCase||"dom",tableCellAlignToStyle:e.tableCellAlignToStyle!==!1},o=ey(r,t,void 0);return o&&typeof o!="string"?o:r.create(t,r.Fragment,{children:o||void 0},void 0)}function ey(t,e,n){if(e.type==="element")return Iw(t,e,n);if(e.type==="mdxFlowExpression"||e.type==="mdxTextExpression")return kw(t,e);if(e.type==="mdxJsxFlowElement"||e.type==="mdxJsxTextElement")return Nw(t,e,n);if(e.type==="mdxjsEsm")return Dw(t,e);if(e.type==="root")return Fw(t,e,n);if(e.type==="text")return Uw(t,e)}function Iw(t,e,n){const i=t.schema;let r=i;e.tagName.toLowerCase()==="svg"&&i.space==="html"&&(r=Ip,t.schema=r),t.ancestors.push(e);const o=ny(t,e.tagName,!1),s=zw(t,e);let a=Up(t,e);return Rw.has(e.tagName)&&(a=a.filter(function(l){return typeof l=="string"?!zE(l):!0})),ty(t,s,o,e),Fp(s,a),t.ancestors.pop(),t.schema=i,t.create(e,o,s,n)}function kw(t,e){if(e.data&&e.data.estree&&t.evaluater){const i=e.data.estree.body[0];return i.type,t.evaluater.evaluateExpression(i.expression)}ba(t,e.position)}function Dw(t,e){if(e.data&&e.data.estree&&t.evaluater)return t.evaluater.evaluateProgram(e.data.estree);ba(t,e.position)}function Nw(t,e,n){const i=t.schema;let r=i;e.name==="svg"&&i.space==="html"&&(r=Ip,t.schema=r),t.ancestors.push(e);const o=e.name===null?t.Fragment:ny(t,e.name,!0),s=Hw(t,e),a=Up(t,e);return ty(t,s,o,e),Fp(s,a),t.ancestors.pop(),t.schema=i,t.create(e,o,s,n)}function Fw(t,e,n){const i={};return Fp(i,Up(t,e)),t.create(e,t.Fragment,i,n)}function Uw(t,e){return e.value}function ty(t,e,n,i){typeof n!="string"&&n!==t.Fragment&&t.passNode&&(e.node=i)}function Fp(t,e){if(e.length>0){const n=e.length>1?e:e[0];n&&(t.children=n)}}function Ow(t,e,n){return i;function i(r,o,s,a){const u=Array.isArray(s.children)?n:e;return a?u(o,s,a):u(o,s)}}function Bw(t,e){return n;function n(i,r,o,s){const a=Array.isArray(o.children),l=Dp(i);return e(r,o,s,a,{columnNumber:l?l.column-1:void 0,fileName:t,lineNumber:l?l.line:void 0},void 0)}}function zw(t,e){const n={};let i,r;for(r in e.properties)if(r!=="children"&&Np.call(e.properties,r)){const o=Vw(t,r,e.properties[r]);if(o){const[s,a]=o;t.tableCellAlignToStyle&&s==="align"&&typeof a=="string"&&Pw.has(e.tagName)?i=a:n[s]=a}}if(i){const o=n.style||(n.style={});o[t.stylePropertyNameCase==="css"?"text-align":"textAlign"]=i}return n}function Hw(t,e){const n={};for(const i of e.attributes)if(i.type==="mdxJsxExpressionAttribute")if(i.data&&i.data.estree&&t.evaluater){const o=i.data.estree.body[0];o.type;const s=o.expression;s.type;const a=s.properties[0];a.type,Object.assign(n,t.evaluater.evaluateExpression(a.argument))}else ba(t,e.position);else{const r=i.name;let o;if(i.value&&typeof i.value=="object")if(i.value.data&&i.value.data.estree&&t.evaluater){const a=i.value.data.estree.body[0];a.type,o=t.evaluater.evaluateExpression(a.expression)}else ba(t,e.position);else o=i.value===null?!0:i.value;n[r]=o}return n}function Up(t,e){const n=[];let i=-1;const r=t.passKeys?new Map:Aw;for(;++i<e.children.length;){const o=e.children[i];let s;if(t.passKeys){const l=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(l){const u=r.get(l)||0;s=l+"-"+u,r.set(l,u+1)}}const a=ey(t,o,s);a!==void 0&&n.push(a)}return n}function Vw(t,e,n){const i=qE(t.schema,e);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=i.commaSeparated?NE(n):ZE(n)),i.property==="style"){let r=typeof n=="object"?n:Gw(t,String(n));return t.stylePropertyNameCase==="css"&&(r=Ww(r)),["style",r]}return[t.elementAttributeNameCase==="react"&&i.space?WE[i.property]||i.property:i.attribute,n]}}function Gw(t,e){try{return Tw(e,{reactCompat:!0})}catch(n){if(t.ignoreInvalidStyle)return{};const i=n,r=new pn("Cannot parse `style` attribute",{ancestors:t.ancestors,cause:i,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw r.file=t.filePath||void 0,r.url=Jv+"#cannot-parse-style-attribute",r}}function ny(t,e,n){let i;if(!n)i={type:"Literal",value:e};else if(e.includes(".")){const r=e.split(".");let o=-1,s;for(;++o<r.length;){const a=Pg(r[o])?{type:"Identifier",name:r[o]}:{type:"Literal",value:r[o]};s=s?{type:"MemberExpression",object:s,property:a,computed:!!(o&&a.type==="Literal"),optional:!1}:a}i=s}else i=Pg(e)&&!/^[a-z]/.test(e)?{type:"Identifier",name:e}:{type:"Literal",value:e};if(i.type==="Literal"){const r=i.value;return Np.call(t.components,r)?t.components[r]:r}if(t.evaluater)return t.evaluater.evaluateExpression(i);ba(t)}function ba(t,e){const n=new pn("Cannot handle MDX estrees without `createEvaluater`",{ancestors:t.ancestors,place:e,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=t.filePath||void 0,n.url=Jv+"#cannot-handle-mdx-estrees-without-createevaluater",n}function Ww(t){const e={};let n;for(n in t)Np.call(t,n)&&(e[Xw(n)]=t[n]);return e}function Xw(t){let e=t.replace(Cw,jw);return e.slice(0,3)==="ms-"&&(e="-"+e),e}function jw(t){return"-"+t.toLowerCase()}const Gc={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]},qw={};function Op(t,e){const n=qw,i=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:!0,r=typeof n.includeHtml=="boolean"?n.includeHtml:!0;return iy(t,i,r)}function iy(t,e,n){if($w(t)){if("value"in t)return t.type==="html"&&!n?"":t.value;if(e&&"alt"in t&&t.alt)return t.alt;if("children"in t)return Hg(t.children,e,n)}return Array.isArray(t)?Hg(t,e,n):""}function Hg(t,e,n){const i=[];let r=-1;for(;++r<t.length;)i[r]=iy(t[r],e,n);return i.join("")}function $w(t){return!!(t&&typeof t=="object")}const Vg=document.createElement("i");function Bp(t){const e="&"+t+";";Vg.innerHTML=e;const n=Vg.textContent;return n.charCodeAt(n.length-1)===59&&t!=="semi"||n===e?!1:n}function zn(t,e,n,i){const r=t.length;let o=0,s;if(e<0?e=-e>r?0:r+e:e=e>r?r:e,n=n>0?n:0,i.length<1e4)s=Array.from(i),s.unshift(e,n),t.splice(...s);else for(n&&t.splice(e,n);o<i.length;)s=i.slice(o,o+1e4),s.unshift(e,0),t.splice(...s),o+=1e4,e+=1e4}function Zn(t,e){return t.length>0?(zn(t,t.length,0,e),t):e}const Gg={}.hasOwnProperty;function ry(t){const e={};let n=-1;for(;++n<t.length;)Yw(e,t[n]);return e}function Yw(t,e){let n;for(n in e){const r=(Gg.call(t,n)?t[n]:void 0)||(t[n]={}),o=e[n];let s;if(o)for(s in o){Gg.call(r,s)||(r[s]=[]);const a=o[s];Kw(r[s],Array.isArray(a)?a:a?[a]:[])}}}function Kw(t,e){let n=-1;const i=[];for(;++n<e.length;)(e[n].add==="after"?t:i).push(e[n]);zn(t,0,0,i)}function oy(t,e){const n=Number.parseInt(t,e);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"�":String.fromCodePoint(n)}function mi(t){return t.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}const xn=Hr(/[A-Za-z]/),fn=Hr(/[\dA-Za-z]/),Zw=Hr(/[#-'*+\--9=?A-Z^-~]/);function Cu(t){return t!==null&&(t<32||t===127)}const Fd=Hr(/\d/),Qw=Hr(/[\dA-Fa-f]/),Jw=Hr(/[!-/:-@[-`{-~]/);function Ie(t){return t!==null&&t<-2}function xt(t){return t!==null&&(t<0||t===32)}function $e(t){return t===-2||t===-1||t===32}const rc=Hr(new RegExp("\\p{P}|\\p{S}","u")),po=Hr(/\s/);function Hr(t){return e;function e(n){return n!==null&&n>-1&&t.test(String.fromCharCode(n))}}function ws(t){const e=[];let n=-1,i=0,r=0;for(;++n<t.length;){const o=t.charCodeAt(n);let s="";if(o===37&&fn(t.charCodeAt(n+1))&&fn(t.charCodeAt(n+2)))r=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(s=String.fromCharCode(o));else if(o>55295&&o<57344){const a=t.charCodeAt(n+1);o<56320&&a>56319&&a<57344?(s=String.fromCharCode(o,a),r=1):s="�"}else s=String.fromCharCode(o);s&&(e.push(t.slice(i,n),encodeURIComponent(s)),i=n+r+1,s=""),r&&(n+=r,r=0)}return e.join("")+t.slice(i)}function Qe(t,e,n,i){const r=i?i-1:Number.POSITIVE_INFINITY;let o=0;return s;function s(l){return $e(l)?(t.enter(n),a(l)):e(l)}function a(l){return $e(l)&&o++<r?(t.consume(l),a):(t.exit(n),e(l))}}const eT={tokenize:tT};function tT(t){const e=t.attempt(this.parser.constructs.contentInitial,i,r);let n;return e;function i(a){if(a===null){t.consume(a);return}return t.enter("lineEnding"),t.consume(a),t.exit("lineEnding"),Qe(t,e,"linePrefix")}function r(a){return t.enter("paragraph"),o(a)}function o(a){const l=t.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=l),n=l,s(a)}function s(a){if(a===null){t.exit("chunkText"),t.exit("paragraph"),t.consume(a);return}return Ie(a)?(t.consume(a),t.exit("chunkText"),o):(t.consume(a),s)}}const nT={tokenize:iT},Wg={tokenize:rT};function iT(t){const e=this,n=[];let i=0,r,o,s;return a;function a(_){if(i<n.length){const w=n[i];return e.containerState=w[1],t.attempt(w[0].continuation,l,u)(_)}return u(_)}function l(_){if(i++,e.containerState._closeFlow){e.containerState._closeFlow=void 0,r&&g();const w=e.events.length;let C=w,M;for(;C--;)if(e.events[C][0]==="exit"&&e.events[C][1].type==="chunkFlow"){M=e.events[C][1].end;break}p(i);let R=w;for(;R<e.events.length;)e.events[R][1].end={...M},R++;return zn(e.events,C+1,0,e.events.slice(w)),e.events.length=R,u(_)}return a(_)}function u(_){if(i===n.length){if(!r)return d(_);if(r.currentConstruct&&r.currentConstruct.concrete)return m(_);e.interrupt=!!(r.currentConstruct&&!r._gfmTableDynamicInterruptHack)}return e.containerState={},t.check(Wg,f,c)(_)}function f(_){return r&&g(),p(i),d(_)}function c(_){return e.parser.lazy[e.now().line]=i!==n.length,s=e.now().offset,m(_)}function d(_){return e.containerState={},t.attempt(Wg,h,m)(_)}function h(_){return i++,n.push([e.currentConstruct,e.containerState]),d(_)}function m(_){if(_===null){r&&g(),p(0),t.consume(_);return}return r=r||e.parser.flow(e.now()),t.enter("chunkFlow",{_tokenizer:r,contentType:"flow",previous:o}),v(_)}function v(_){if(_===null){x(t.exit("chunkFlow"),!0),p(0),t.consume(_);return}return Ie(_)?(t.consume(_),x(t.exit("chunkFlow")),i=0,e.interrupt=void 0,a):(t.consume(_),v)}function x(_,w){const C=e.sliceStream(_);if(w&&C.push(null),_.previous=o,o&&(o.next=_),o=_,r.defineSkip(_.start),r.write(C),e.parser.lazy[_.start.line]){let M=r.events.length;for(;M--;)if(r.events[M][1].start.offset<s&&(!r.events[M][1].end||r.events[M][1].end.offset>s))return;const R=e.events.length;let S=R,P,T;for(;S--;)if(e.events[S][0]==="exit"&&e.events[S][1].type==="chunkFlow"){if(P){T=e.events[S][1].end;break}P=!0}for(p(i),M=R;M<e.events.length;)e.events[M][1].end={...T},M++;zn(e.events,S+1,0,e.events.slice(R)),e.events.length=M}}function p(_){let w=n.length;for(;w-- >_;){const C=n[w];e.containerState=C[1],C[0].exit.call(e,t)}n.length=_}function g(){r.write([null]),o=void 0,r=void 0,e.containerState._closeFlow=void 0}}function rT(t,e,n){return Qe(t,t.attempt(this.parser.constructs.document,e,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function ms(t){if(t===null||xt(t)||po(t))return 1;if(rc(t))return 2}function oc(t,e,n){const i=[];let r=-1;for(;++r<t.length;){const o=t[r].resolveAll;o&&!i.includes(o)&&(e=o(e,n),i.push(o))}return e}const Ud={name:"attention",resolveAll:oT,tokenize:sT};function oT(t,e){let n=-1,i,r,o,s,a,l,u,f;for(;++n<t.length;)if(t[n][0]==="enter"&&t[n][1].type==="attentionSequence"&&t[n][1]._close){for(i=n;i--;)if(t[i][0]==="exit"&&t[i][1].type==="attentionSequence"&&t[i][1]._open&&e.sliceSerialize(t[i][1]).charCodeAt(0)===e.sliceSerialize(t[n][1]).charCodeAt(0)){if((t[i][1]._close||t[n][1]._open)&&(t[n][1].end.offset-t[n][1].start.offset)%3&&!((t[i][1].end.offset-t[i][1].start.offset+t[n][1].end.offset-t[n][1].start.offset)%3))continue;l=t[i][1].end.offset-t[i][1].start.offset>1&&t[n][1].end.offset-t[n][1].start.offset>1?2:1;const c={...t[i][1].end},d={...t[n][1].start};Xg(c,-l),Xg(d,l),s={type:l>1?"strongSequence":"emphasisSequence",start:c,end:{...t[i][1].end}},a={type:l>1?"strongSequence":"emphasisSequence",start:{...t[n][1].start},end:d},o={type:l>1?"strongText":"emphasisText",start:{...t[i][1].end},end:{...t[n][1].start}},r={type:l>1?"strong":"emphasis",start:{...s.start},end:{...a.end}},t[i][1].end={...s.start},t[n][1].start={...a.end},u=[],t[i][1].end.offset-t[i][1].start.offset&&(u=Zn(u,[["enter",t[i][1],e],["exit",t[i][1],e]])),u=Zn(u,[["enter",r,e],["enter",s,e],["exit",s,e],["enter",o,e]]),u=Zn(u,oc(e.parser.constructs.insideSpan.null,t.slice(i+1,n),e)),u=Zn(u,[["exit",o,e],["enter",a,e],["exit",a,e],["exit",r,e]]),t[n][1].end.offset-t[n][1].start.offset?(f=2,u=Zn(u,[["enter",t[n][1],e],["exit",t[n][1],e]])):f=0,zn(t,i-1,n-i+3,u),n=i+u.length-f-2;break}}for(n=-1;++n<t.length;)t[n][1].type==="attentionSequence"&&(t[n][1].type="data");return t}function sT(t,e){const n=this.parser.constructs.attentionMarkers.null,i=this.previous,r=ms(i);let o;return s;function s(l){return o=l,t.enter("attentionSequence"),a(l)}function a(l){if(l===o)return t.consume(l),a;const u=t.exit("attentionSequence"),f=ms(l),c=!f||f===2&&r||n.includes(l),d=!r||r===2&&f||n.includes(i);return u._open=!!(o===42?c:c&&(r||!d)),u._close=!!(o===42?d:d&&(f||!c)),e(l)}}function Xg(t,e){t.column+=e,t.offset+=e,t._bufferIndex+=e}const aT={name:"autolink",tokenize:lT};function lT(t,e,n){let i=0;return r;function r(h){return t.enter("autolink"),t.enter("autolinkMarker"),t.consume(h),t.exit("autolinkMarker"),t.enter("autolinkProtocol"),o}function o(h){return xn(h)?(t.consume(h),s):h===64?n(h):u(h)}function s(h){return h===43||h===45||h===46||fn(h)?(i=1,a(h)):u(h)}function a(h){return h===58?(t.consume(h),i=0,l):(h===43||h===45||h===46||fn(h))&&i++<32?(t.consume(h),a):(i=0,u(h))}function l(h){return h===62?(t.exit("autolinkProtocol"),t.enter("autolinkMarker"),t.consume(h),t.exit("autolinkMarker"),t.exit("autolink"),e):h===null||h===32||h===60||Cu(h)?n(h):(t.consume(h),l)}function u(h){return h===64?(t.consume(h),f):Zw(h)?(t.consume(h),u):n(h)}function f(h){return fn(h)?c(h):n(h)}function c(h){return h===46?(t.consume(h),i=0,f):h===62?(t.exit("autolinkProtocol").type="autolinkEmail",t.enter("autolinkMarker"),t.consume(h),t.exit("autolinkMarker"),t.exit("autolink"),e):d(h)}function d(h){if((h===45||fn(h))&&i++<63){const m=h===45?d:c;return t.consume(h),m}return n(h)}}const Ua={partial:!0,tokenize:uT};function uT(t,e,n){return i;function i(o){return $e(o)?Qe(t,r,"linePrefix")(o):r(o)}function r(o){return o===null||Ie(o)?e(o):n(o)}}const sy={continuation:{tokenize:fT},exit:dT,name:"blockQuote",tokenize:cT};function cT(t,e,n){const i=this;return r;function r(s){if(s===62){const a=i.containerState;return a.open||(t.enter("blockQuote",{_container:!0}),a.open=!0),t.enter("blockQuotePrefix"),t.enter("blockQuoteMarker"),t.consume(s),t.exit("blockQuoteMarker"),o}return n(s)}function o(s){return $e(s)?(t.enter("blockQuotePrefixWhitespace"),t.consume(s),t.exit("blockQuotePrefixWhitespace"),t.exit("blockQuotePrefix"),e):(t.exit("blockQuotePrefix"),e(s))}}function fT(t,e,n){const i=this;return r;function r(s){return $e(s)?Qe(t,o,"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(s):o(s)}function o(s){return t.attempt(sy,e,n)(s)}}function dT(t){t.exit("blockQuote")}const ay={name:"characterEscape",tokenize:hT};function hT(t,e,n){return i;function i(o){return t.enter("characterEscape"),t.enter("escapeMarker"),t.consume(o),t.exit("escapeMarker"),r}function r(o){return Jw(o)?(t.enter("characterEscapeValue"),t.consume(o),t.exit("characterEscapeValue"),t.exit("characterEscape"),e):n(o)}}const ly={name:"characterReference",tokenize:pT};function pT(t,e,n){const i=this;let r=0,o,s;return a;function a(c){return t.enter("characterReference"),t.enter("characterReferenceMarker"),t.consume(c),t.exit("characterReferenceMarker"),l}function l(c){return c===35?(t.enter("characterReferenceMarkerNumeric"),t.consume(c),t.exit("characterReferenceMarkerNumeric"),u):(t.enter("characterReferenceValue"),o=31,s=fn,f(c))}function u(c){return c===88||c===120?(t.enter("characterReferenceMarkerHexadecimal"),t.consume(c),t.exit("characterReferenceMarkerHexadecimal"),t.enter("characterReferenceValue"),o=6,s=Qw,f):(t.enter("characterReferenceValue"),o=7,s=Fd,f(c))}function f(c){if(c===59&&r){const d=t.exit("characterReferenceValue");return s===fn&&!Bp(i.sliceSerialize(d))?n(c):(t.enter("characterReferenceMarker"),t.consume(c),t.exit("characterReferenceMarker"),t.exit("characterReference"),e)}return s(c)&&r++<o?(t.consume(c),f):n(c)}}const jg={partial:!0,tokenize:gT},qg={concrete:!0,name:"codeFenced",tokenize:mT};function mT(t,e,n){const i=this,r={partial:!0,tokenize:C};let o=0,s=0,a;return l;function l(M){return u(M)}function u(M){const R=i.events[i.events.length-1];return o=R&&R[1].type==="linePrefix"?R[2].sliceSerialize(R[1],!0).length:0,a=M,t.enter("codeFenced"),t.enter("codeFencedFence"),t.enter("codeFencedFenceSequence"),f(M)}function f(M){return M===a?(s++,t.consume(M),f):s<3?n(M):(t.exit("codeFencedFenceSequence"),$e(M)?Qe(t,c,"whitespace")(M):c(M))}function c(M){return M===null||Ie(M)?(t.exit("codeFencedFence"),i.interrupt?e(M):t.check(jg,v,w)(M)):(t.enter("codeFencedFenceInfo"),t.enter("chunkString",{contentType:"string"}),d(M))}function d(M){return M===null||Ie(M)?(t.exit("chunkString"),t.exit("codeFencedFenceInfo"),c(M)):$e(M)?(t.exit("chunkString"),t.exit("codeFencedFenceInfo"),Qe(t,h,"whitespace")(M)):M===96&&M===a?n(M):(t.consume(M),d)}function h(M){return M===null||Ie(M)?c(M):(t.enter("codeFencedFenceMeta"),t.enter("chunkString",{contentType:"string"}),m(M))}function m(M){return M===null||Ie(M)?(t.exit("chunkString"),t.exit("codeFencedFenceMeta"),c(M)):M===96&&M===a?n(M):(t.consume(M),m)}function v(M){return t.attempt(r,w,x)(M)}function x(M){return t.enter("lineEnding"),t.consume(M),t.exit("lineEnding"),p}function p(M){return o>0&&$e(M)?Qe(t,g,"linePrefix",o+1)(M):g(M)}function g(M){return M===null||Ie(M)?t.check(jg,v,w)(M):(t.enter("codeFlowValue"),_(M))}function _(M){return M===null||Ie(M)?(t.exit("codeFlowValue"),g(M)):(t.consume(M),_)}function w(M){return t.exit("codeFenced"),e(M)}function C(M,R,S){let P=0;return T;function T(N){return M.enter("lineEnding"),M.consume(N),M.exit("lineEnding"),L}function L(N){return M.enter("codeFencedFence"),$e(N)?Qe(M,D,"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(N):D(N)}function D(N){return N===a?(M.enter("codeFencedFenceSequence"),V(N)):S(N)}function V(N){return N===a?(P++,M.consume(N),V):P>=s?(M.exit("codeFencedFenceSequence"),$e(N)?Qe(M,$,"whitespace")(N):$(N)):S(N)}function $(N){return N===null||Ie(N)?(M.exit("codeFencedFence"),R(N)):S(N)}}}function gT(t,e,n){const i=this;return r;function r(s){return s===null?n(s):(t.enter("lineEnding"),t.consume(s),t.exit("lineEnding"),o)}function o(s){return i.parser.lazy[i.now().line]?n(s):e(s)}}const Wc={name:"codeIndented",tokenize:_T},xT={partial:!0,tokenize:vT};function _T(t,e,n){const i=this;return r;function r(u){return t.enter("codeIndented"),Qe(t,o,"linePrefix",5)(u)}function o(u){const f=i.events[i.events.length-1];return f&&f[1].type==="linePrefix"&&f[2].sliceSerialize(f[1],!0).length>=4?s(u):n(u)}function s(u){return u===null?l(u):Ie(u)?t.attempt(xT,s,l)(u):(t.enter("codeFlowValue"),a(u))}function a(u){return u===null||Ie(u)?(t.exit("codeFlowValue"),s(u)):(t.consume(u),a)}function l(u){return t.exit("codeIndented"),e(u)}}function vT(t,e,n){const i=this;return r;function r(s){return i.parser.lazy[i.now().line]?n(s):Ie(s)?(t.enter("lineEnding"),t.consume(s),t.exit("lineEnding"),r):Qe(t,o,"linePrefix",5)(s)}function o(s){const a=i.events[i.events.length-1];return a&&a[1].type==="linePrefix"&&a[2].sliceSerialize(a[1],!0).length>=4?e(s):Ie(s)?r(s):n(s)}}const yT={name:"codeText",previous:MT,resolve:ST,tokenize:ET};function ST(t){let e=t.length-4,n=3,i,r;if((t[n][1].type==="lineEnding"||t[n][1].type==="space")&&(t[e][1].type==="lineEnding"||t[e][1].type==="space")){for(i=n;++i<e;)if(t[i][1].type==="codeTextData"){t[n][1].type="codeTextPadding",t[e][1].type="codeTextPadding",n+=2,e-=2;break}}for(i=n-1,e++;++i<=e;)r===void 0?i!==e&&t[i][1].type!=="lineEnding"&&(r=i):(i===e||t[i][1].type==="lineEnding")&&(t[r][1].type="codeTextData",i!==r+2&&(t[r][1].end=t[i-1][1].end,t.splice(r+2,i-r-2),e-=i-r-2,i=r+2),r=void 0);return t}function MT(t){return t!==96||this.events[this.events.length-1][1].type==="characterEscape"}function ET(t,e,n){let i=0,r,o;return s;function s(c){return t.enter("codeText"),t.enter("codeTextSequence"),a(c)}function a(c){return c===96?(t.consume(c),i++,a):(t.exit("codeTextSequence"),l(c))}function l(c){return c===null?n(c):c===32?(t.enter("space"),t.consume(c),t.exit("space"),l):c===96?(o=t.enter("codeTextSequence"),r=0,f(c)):Ie(c)?(t.enter("lineEnding"),t.consume(c),t.exit("lineEnding"),l):(t.enter("codeTextData"),u(c))}function u(c){return c===null||c===32||c===96||Ie(c)?(t.exit("codeTextData"),l(c)):(t.consume(c),u)}function f(c){return c===96?(t.consume(c),r++,f):r===i?(t.exit("codeTextSequence"),t.exit("codeText"),e(c)):(o.type="codeTextData",u(c))}}class wT{constructor(e){this.left=e?[...e]:[],this.right=[]}get(e){if(e<0||e>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+e+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return e<this.left.length?this.left[e]:this.right[this.right.length-e+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(e,n){const i=n??Number.POSITIVE_INFINITY;return i<this.left.length?this.left.slice(e,i):e>this.left.length?this.right.slice(this.right.length-i+this.left.length,this.right.length-e+this.left.length).reverse():this.left.slice(e).concat(this.right.slice(this.right.length-i+this.left.length).reverse())}splice(e,n,i){const r=n||0;this.setCursor(Math.trunc(e));const o=this.right.splice(this.right.length-r,Number.POSITIVE_INFINITY);return i&&Ns(this.left,i),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(e){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(e)}pushMany(e){this.setCursor(Number.POSITIVE_INFINITY),Ns(this.left,e)}unshift(e){this.setCursor(0),this.right.push(e)}unshiftMany(e){this.setCursor(0),Ns(this.right,e.reverse())}setCursor(e){if(!(e===this.left.length||e>this.left.length&&this.right.length===0||e<0&&this.left.length===0))if(e<this.left.length){const n=this.left.splice(e,Number.POSITIVE_INFINITY);Ns(this.right,n.reverse())}else{const n=this.right.splice(this.left.length+this.right.length-e,Number.POSITIVE_INFINITY);Ns(this.left,n.reverse())}}}function Ns(t,e){let n=0;if(e.length<1e4)t.push(...e);else for(;n<e.length;)t.push(...e.slice(n,n+1e4)),n+=1e4}function uy(t){const e={};let n=-1,i,r,o,s,a,l,u;const f=new wT(t);for(;++n<f.length;){for(;n in e;)n=e[n];if(i=f.get(n),n&&i[1].type==="chunkFlow"&&f.get(n-1)[1].type==="listItemPrefix"&&(l=i[1]._tokenizer.events,o=0,o<l.length&&l[o][1].type==="lineEndingBlank"&&(o+=2),o<l.length&&l[o][1].type==="content"))for(;++o<l.length&&l[o][1].type!=="content";)l[o][1].type==="chunkText"&&(l[o][1]._isInFirstContentOfListItem=!0,o++);if(i[0]==="enter")i[1].contentType&&(Object.assign(e,TT(f,n)),n=e[n],u=!0);else if(i[1]._container){for(o=n,r=void 0;o--;)if(s=f.get(o),s[1].type==="lineEnding"||s[1].type==="lineEndingBlank")s[0]==="enter"&&(r&&(f.get(r)[1].type="lineEndingBlank"),s[1].type="lineEnding",r=o);else if(!(s[1].type==="linePrefix"||s[1].type==="listItemIndent"))break;r&&(i[1].end={...f.get(r)[1].start},a=f.slice(r,n),a.unshift(i),f.splice(r,n-r+1,a))}}return zn(t,0,Number.POSITIVE_INFINITY,f.slice(0)),!u}function TT(t,e){const n=t.get(e)[1],i=t.get(e)[2];let r=e-1;const o=[];let s=n._tokenizer;s||(s=i.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(s._contentTypeTextTrailing=!0));const a=s.events,l=[],u={};let f,c,d=-1,h=n,m=0,v=0;const x=[v];for(;h;){for(;t.get(++r)[1]!==h;);o.push(r),h._tokenizer||(f=i.sliceStream(h),h.next||f.push(null),c&&s.defineSkip(h.start),h._isInFirstContentOfListItem&&(s._gfmTasklistFirstContentOfListItem=!0),s.write(f),h._isInFirstContentOfListItem&&(s._gfmTasklistFirstContentOfListItem=void 0)),c=h,h=h.next}for(h=n;++d<a.length;)a[d][0]==="exit"&&a[d-1][0]==="enter"&&a[d][1].type===a[d-1][1].type&&a[d][1].start.line!==a[d][1].end.line&&(v=d+1,x.push(v),h._tokenizer=void 0,h.previous=void 0,h=h.next);for(s.events=[],h?(h._tokenizer=void 0,h.previous=void 0):x.pop(),d=x.length;d--;){const p=a.slice(x[d],x[d+1]),g=o.pop();l.push([g,g+p.length-1]),t.splice(g,2,p)}for(l.reverse(),d=-1;++d<l.length;)u[m+l[d][0]]=m+l[d][1],m+=l[d][1]-l[d][0]-1;return u}const bT={resolve:CT,tokenize:RT},AT={partial:!0,tokenize:PT};function CT(t){return uy(t),t}function RT(t,e){let n;return i;function i(a){return t.enter("content"),n=t.enter("chunkContent",{contentType:"content"}),r(a)}function r(a){return a===null?o(a):Ie(a)?t.check(AT,s,o)(a):(t.consume(a),r)}function o(a){return t.exit("chunkContent"),t.exit("content"),e(a)}function s(a){return t.consume(a),t.exit("chunkContent"),n.next=t.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,r}}function PT(t,e,n){const i=this;return r;function r(s){return t.exit("chunkContent"),t.enter("lineEnding"),t.consume(s),t.exit("lineEnding"),Qe(t,o,"linePrefix")}function o(s){if(s===null||Ie(s))return n(s);const a=i.events[i.events.length-1];return!i.parser.constructs.disable.null.includes("codeIndented")&&a&&a[1].type==="linePrefix"&&a[2].sliceSerialize(a[1],!0).length>=4?e(s):t.interrupt(i.parser.constructs.flow,n,e)(s)}}function cy(t,e,n,i,r,o,s,a,l){const u=l||Number.POSITIVE_INFINITY;let f=0;return c;function c(p){return p===60?(t.enter(i),t.enter(r),t.enter(o),t.consume(p),t.exit(o),d):p===null||p===32||p===41||Cu(p)?n(p):(t.enter(i),t.enter(s),t.enter(a),t.enter("chunkString",{contentType:"string"}),v(p))}function d(p){return p===62?(t.enter(o),t.consume(p),t.exit(o),t.exit(r),t.exit(i),e):(t.enter(a),t.enter("chunkString",{contentType:"string"}),h(p))}function h(p){return p===62?(t.exit("chunkString"),t.exit(a),d(p)):p===null||p===60||Ie(p)?n(p):(t.consume(p),p===92?m:h)}function m(p){return p===60||p===62||p===92?(t.consume(p),h):h(p)}function v(p){return!f&&(p===null||p===41||xt(p))?(t.exit("chunkString"),t.exit(a),t.exit(s),t.exit(i),e(p)):f<u&&p===40?(t.consume(p),f++,v):p===41?(t.consume(p),f--,v):p===null||p===32||p===40||Cu(p)?n(p):(t.consume(p),p===92?x:v)}function x(p){return p===40||p===41||p===92?(t.consume(p),v):v(p)}}function fy(t,e,n,i,r,o){const s=this;let a=0,l;return u;function u(h){return t.enter(i),t.enter(r),t.consume(h),t.exit(r),t.enter(o),f}function f(h){return a>999||h===null||h===91||h===93&&!l||h===94&&!a&&"_hiddenFootnoteSupport"in s.parser.constructs?n(h):h===93?(t.exit(o),t.enter(r),t.consume(h),t.exit(r),t.exit(i),e):Ie(h)?(t.enter("lineEnding"),t.consume(h),t.exit("lineEnding"),f):(t.enter("chunkString",{contentType:"string"}),c(h))}function c(h){return h===null||h===91||h===93||Ie(h)||a++>999?(t.exit("chunkString"),f(h)):(t.consume(h),l||(l=!$e(h)),h===92?d:c)}function d(h){return h===91||h===92||h===93?(t.consume(h),a++,c):c(h)}}function dy(t,e,n,i,r,o){let s;return a;function a(d){return d===34||d===39||d===40?(t.enter(i),t.enter(r),t.consume(d),t.exit(r),s=d===40?41:d,l):n(d)}function l(d){return d===s?(t.enter(r),t.consume(d),t.exit(r),t.exit(i),e):(t.enter(o),u(d))}function u(d){return d===s?(t.exit(o),l(s)):d===null?n(d):Ie(d)?(t.enter("lineEnding"),t.consume(d),t.exit("lineEnding"),Qe(t,u,"linePrefix")):(t.enter("chunkString",{contentType:"string"}),f(d))}function f(d){return d===s||d===null||Ie(d)?(t.exit("chunkString"),u(d)):(t.consume(d),d===92?c:f)}function c(d){return d===s||d===92?(t.consume(d),f):f(d)}}function aa(t,e){let n;return i;function i(r){return Ie(r)?(t.enter("lineEnding"),t.consume(r),t.exit("lineEnding"),n=!0,i):$e(r)?Qe(t,i,n?"linePrefix":"lineSuffix")(r):e(r)}}const LT={name:"definition",tokenize:kT},IT={partial:!0,tokenize:DT};function kT(t,e,n){const i=this;let r;return o;function o(h){return t.enter("definition"),s(h)}function s(h){return fy.call(i,t,a,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(h)}function a(h){return r=mi(i.sliceSerialize(i.events[i.events.length-1][1]).slice(1,-1)),h===58?(t.enter("definitionMarker"),t.consume(h),t.exit("definitionMarker"),l):n(h)}function l(h){return xt(h)?aa(t,u)(h):u(h)}function u(h){return cy(t,f,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(h)}function f(h){return t.attempt(IT,c,c)(h)}function c(h){return $e(h)?Qe(t,d,"whitespace")(h):d(h)}function d(h){return h===null||Ie(h)?(t.exit("definition"),i.parser.defined.push(r),e(h)):n(h)}}function DT(t,e,n){return i;function i(a){return xt(a)?aa(t,r)(a):n(a)}function r(a){return dy(t,o,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(a)}function o(a){return $e(a)?Qe(t,s,"whitespace")(a):s(a)}function s(a){return a===null||Ie(a)?e(a):n(a)}}const NT={name:"hardBreakEscape",tokenize:FT};function FT(t,e,n){return i;function i(o){return t.enter("hardBreakEscape"),t.consume(o),r}function r(o){return Ie(o)?(t.exit("hardBreakEscape"),e(o)):n(o)}}const UT={name:"headingAtx",resolve:OT,tokenize:BT};function OT(t,e){let n=t.length-2,i=3,r,o;return t[i][1].type==="whitespace"&&(i+=2),n-2>i&&t[n][1].type==="whitespace"&&(n-=2),t[n][1].type==="atxHeadingSequence"&&(i===n-1||n-4>i&&t[n-2][1].type==="whitespace")&&(n-=i+1===n?2:4),n>i&&(r={type:"atxHeadingText",start:t[i][1].start,end:t[n][1].end},o={type:"chunkText",start:t[i][1].start,end:t[n][1].end,contentType:"text"},zn(t,i,n-i+1,[["enter",r,e],["enter",o,e],["exit",o,e],["exit",r,e]])),t}function BT(t,e,n){let i=0;return r;function r(f){return t.enter("atxHeading"),o(f)}function o(f){return t.enter("atxHeadingSequence"),s(f)}function s(f){return f===35&&i++<6?(t.consume(f),s):f===null||xt(f)?(t.exit("atxHeadingSequence"),a(f)):n(f)}function a(f){return f===35?(t.enter("atxHeadingSequence"),l(f)):f===null||Ie(f)?(t.exit("atxHeading"),e(f)):$e(f)?Qe(t,a,"whitespace")(f):(t.enter("atxHeadingText"),u(f))}function l(f){return f===35?(t.consume(f),l):(t.exit("atxHeadingSequence"),a(f))}function u(f){return f===null||f===35||xt(f)?(t.exit("atxHeadingText"),a(f)):(t.consume(f),u)}}const zT=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],$g=["pre","script","style","textarea"],HT={concrete:!0,name:"htmlFlow",resolveTo:WT,tokenize:XT},VT={partial:!0,tokenize:qT},GT={partial:!0,tokenize:jT};function WT(t){let e=t.length;for(;e--&&!(t[e][0]==="enter"&&t[e][1].type==="htmlFlow"););return e>1&&t[e-2][1].type==="linePrefix"&&(t[e][1].start=t[e-2][1].start,t[e+1][1].start=t[e-2][1].start,t.splice(e-2,2)),t}function XT(t,e,n){const i=this;let r,o,s,a,l;return u;function u(k){return f(k)}function f(k){return t.enter("htmlFlow"),t.enter("htmlFlowData"),t.consume(k),c}function c(k){return k===33?(t.consume(k),d):k===47?(t.consume(k),o=!0,v):k===63?(t.consume(k),r=3,i.interrupt?e:A):xn(k)?(t.consume(k),s=String.fromCharCode(k),x):n(k)}function d(k){return k===45?(t.consume(k),r=2,h):k===91?(t.consume(k),r=5,a=0,m):xn(k)?(t.consume(k),r=4,i.interrupt?e:A):n(k)}function h(k){return k===45?(t.consume(k),i.interrupt?e:A):n(k)}function m(k){const Ne="CDATA[";return k===Ne.charCodeAt(a++)?(t.consume(k),a===Ne.length?i.interrupt?e:D:m):n(k)}function v(k){return xn(k)?(t.consume(k),s=String.fromCharCode(k),x):n(k)}function x(k){if(k===null||k===47||k===62||xt(k)){const Ne=k===47,Pe=s.toLowerCase();return!Ne&&!o&&$g.includes(Pe)?(r=1,i.interrupt?e(k):D(k)):zT.includes(s.toLowerCase())?(r=6,Ne?(t.consume(k),p):i.interrupt?e(k):D(k)):(r=7,i.interrupt&&!i.parser.lazy[i.now().line]?n(k):o?g(k):_(k))}return k===45||fn(k)?(t.consume(k),s+=String.fromCharCode(k),x):n(k)}function p(k){return k===62?(t.consume(k),i.interrupt?e:D):n(k)}function g(k){return $e(k)?(t.consume(k),g):T(k)}function _(k){return k===47?(t.consume(k),T):k===58||k===95||xn(k)?(t.consume(k),w):$e(k)?(t.consume(k),_):T(k)}function w(k){return k===45||k===46||k===58||k===95||fn(k)?(t.consume(k),w):C(k)}function C(k){return k===61?(t.consume(k),M):$e(k)?(t.consume(k),C):_(k)}function M(k){return k===null||k===60||k===61||k===62||k===96?n(k):k===34||k===39?(t.consume(k),l=k,R):$e(k)?(t.consume(k),M):S(k)}function R(k){return k===l?(t.consume(k),l=null,P):k===null||Ie(k)?n(k):(t.consume(k),R)}function S(k){return k===null||k===34||k===39||k===47||k===60||k===61||k===62||k===96||xt(k)?C(k):(t.consume(k),S)}function P(k){return k===47||k===62||$e(k)?_(k):n(k)}function T(k){return k===62?(t.consume(k),L):n(k)}function L(k){return k===null||Ie(k)?D(k):$e(k)?(t.consume(k),L):n(k)}function D(k){return k===45&&r===2?(t.consume(k),G):k===60&&r===1?(t.consume(k),z):k===62&&r===4?(t.consume(k),re):k===63&&r===3?(t.consume(k),A):k===93&&r===5?(t.consume(k),Y):Ie(k)&&(r===6||r===7)?(t.exit("htmlFlowData"),t.check(VT,fe,V)(k)):k===null||Ie(k)?(t.exit("htmlFlowData"),V(k)):(t.consume(k),D)}function V(k){return t.check(GT,$,fe)(k)}function $(k){return t.enter("lineEnding"),t.consume(k),t.exit("lineEnding"),N}function N(k){return k===null||Ie(k)?V(k):(t.enter("htmlFlowData"),D(k))}function G(k){return k===45?(t.consume(k),A):D(k)}function z(k){return k===47?(t.consume(k),s="",H):D(k)}function H(k){if(k===62){const Ne=s.toLowerCase();return $g.includes(Ne)?(t.consume(k),re):D(k)}return xn(k)&&s.length<8?(t.consume(k),s+=String.fromCharCode(k),H):D(k)}function Y(k){return k===93?(t.consume(k),A):D(k)}function A(k){return k===62?(t.consume(k),re):k===45&&r===2?(t.consume(k),A):D(k)}function re(k){return k===null||Ie(k)?(t.exit("htmlFlowData"),fe(k)):(t.consume(k),re)}function fe(k){return t.exit("htmlFlow"),e(k)}}function jT(t,e,n){const i=this;return r;function r(s){return Ie(s)?(t.enter("lineEnding"),t.consume(s),t.exit("lineEnding"),o):n(s)}function o(s){return i.parser.lazy[i.now().line]?n(s):e(s)}}function qT(t,e,n){return i;function i(r){return t.enter("lineEnding"),t.consume(r),t.exit("lineEnding"),t.attempt(Ua,e,n)}}const $T={name:"htmlText",tokenize:YT};function YT(t,e,n){const i=this;let r,o,s;return a;function a(A){return t.enter("htmlText"),t.enter("htmlTextData"),t.consume(A),l}function l(A){return A===33?(t.consume(A),u):A===47?(t.consume(A),C):A===63?(t.consume(A),_):xn(A)?(t.consume(A),S):n(A)}function u(A){return A===45?(t.consume(A),f):A===91?(t.consume(A),o=0,m):xn(A)?(t.consume(A),g):n(A)}function f(A){return A===45?(t.consume(A),h):n(A)}function c(A){return A===null?n(A):A===45?(t.consume(A),d):Ie(A)?(s=c,z(A)):(t.consume(A),c)}function d(A){return A===45?(t.consume(A),h):c(A)}function h(A){return A===62?G(A):A===45?d(A):c(A)}function m(A){const re="CDATA[";return A===re.charCodeAt(o++)?(t.consume(A),o===re.length?v:m):n(A)}function v(A){return A===null?n(A):A===93?(t.consume(A),x):Ie(A)?(s=v,z(A)):(t.consume(A),v)}function x(A){return A===93?(t.consume(A),p):v(A)}function p(A){return A===62?G(A):A===93?(t.consume(A),p):v(A)}function g(A){return A===null||A===62?G(A):Ie(A)?(s=g,z(A)):(t.consume(A),g)}function _(A){return A===null?n(A):A===63?(t.consume(A),w):Ie(A)?(s=_,z(A)):(t.consume(A),_)}function w(A){return A===62?G(A):_(A)}function C(A){return xn(A)?(t.consume(A),M):n(A)}function M(A){return A===45||fn(A)?(t.consume(A),M):R(A)}function R(A){return Ie(A)?(s=R,z(A)):$e(A)?(t.consume(A),R):G(A)}function S(A){return A===45||fn(A)?(t.consume(A),S):A===47||A===62||xt(A)?P(A):n(A)}function P(A){return A===47?(t.consume(A),G):A===58||A===95||xn(A)?(t.consume(A),T):Ie(A)?(s=P,z(A)):$e(A)?(t.consume(A),P):G(A)}function T(A){return A===45||A===46||A===58||A===95||fn(A)?(t.consume(A),T):L(A)}function L(A){return A===61?(t.consume(A),D):Ie(A)?(s=L,z(A)):$e(A)?(t.consume(A),L):P(A)}function D(A){return A===null||A===60||A===61||A===62||A===96?n(A):A===34||A===39?(t.consume(A),r=A,V):Ie(A)?(s=D,z(A)):$e(A)?(t.consume(A),D):(t.consume(A),$)}function V(A){return A===r?(t.consume(A),r=void 0,N):A===null?n(A):Ie(A)?(s=V,z(A)):(t.consume(A),V)}function $(A){return A===null||A===34||A===39||A===60||A===61||A===96?n(A):A===47||A===62||xt(A)?P(A):(t.consume(A),$)}function N(A){return A===47||A===62||xt(A)?P(A):n(A)}function G(A){return A===62?(t.consume(A),t.exit("htmlTextData"),t.exit("htmlText"),e):n(A)}function z(A){return t.exit("htmlTextData"),t.enter("lineEnding"),t.consume(A),t.exit("lineEnding"),H}function H(A){return $e(A)?Qe(t,Y,"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(A):Y(A)}function Y(A){return t.enter("htmlTextData"),s(A)}}const zp={name:"labelEnd",resolveAll:JT,resolveTo:eb,tokenize:tb},KT={tokenize:nb},ZT={tokenize:ib},QT={tokenize:rb};function JT(t){let e=-1;const n=[];for(;++e<t.length;){const i=t[e][1];if(n.push(t[e]),i.type==="labelImage"||i.type==="labelLink"||i.type==="labelEnd"){const r=i.type==="labelImage"?4:2;i.type="data",e+=r}}return t.length!==n.length&&zn(t,0,t.length,n),t}function eb(t,e){let n=t.length,i=0,r,o,s,a;for(;n--;)if(r=t[n][1],o){if(r.type==="link"||r.type==="labelLink"&&r._inactive)break;t[n][0]==="enter"&&r.type==="labelLink"&&(r._inactive=!0)}else if(s){if(t[n][0]==="enter"&&(r.type==="labelImage"||r.type==="labelLink")&&!r._balanced&&(o=n,r.type!=="labelLink")){i=2;break}}else r.type==="labelEnd"&&(s=n);const l={type:t[o][1].type==="labelLink"?"link":"image",start:{...t[o][1].start},end:{...t[t.length-1][1].end}},u={type:"label",start:{...t[o][1].start},end:{...t[s][1].end}},f={type:"labelText",start:{...t[o+i+2][1].end},end:{...t[s-2][1].start}};return a=[["enter",l,e],["enter",u,e]],a=Zn(a,t.slice(o+1,o+i+3)),a=Zn(a,[["enter",f,e]]),a=Zn(a,oc(e.parser.constructs.insideSpan.null,t.slice(o+i+4,s-3),e)),a=Zn(a,[["exit",f,e],t[s-2],t[s-1],["exit",u,e]]),a=Zn(a,t.slice(s+1)),a=Zn(a,[["exit",l,e]]),zn(t,o,t.length,a),t}function tb(t,e,n){const i=this;let r=i.events.length,o,s;for(;r--;)if((i.events[r][1].type==="labelImage"||i.events[r][1].type==="labelLink")&&!i.events[r][1]._balanced){o=i.events[r][1];break}return a;function a(d){return o?o._inactive?c(d):(s=i.parser.defined.includes(mi(i.sliceSerialize({start:o.end,end:i.now()}))),t.enter("labelEnd"),t.enter("labelMarker"),t.consume(d),t.exit("labelMarker"),t.exit("labelEnd"),l):n(d)}function l(d){return d===40?t.attempt(KT,f,s?f:c)(d):d===91?t.attempt(ZT,f,s?u:c)(d):s?f(d):c(d)}function u(d){return t.attempt(QT,f,c)(d)}function f(d){return e(d)}function c(d){return o._balanced=!0,n(d)}}function nb(t,e,n){return i;function i(c){return t.enter("resource"),t.enter("resourceMarker"),t.consume(c),t.exit("resourceMarker"),r}function r(c){return xt(c)?aa(t,o)(c):o(c)}function o(c){return c===41?f(c):cy(t,s,a,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(c)}function s(c){return xt(c)?aa(t,l)(c):f(c)}function a(c){return n(c)}function l(c){return c===34||c===39||c===40?dy(t,u,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(c):f(c)}function u(c){return xt(c)?aa(t,f)(c):f(c)}function f(c){return c===41?(t.enter("resourceMarker"),t.consume(c),t.exit("resourceMarker"),t.exit("resource"),e):n(c)}}function ib(t,e,n){const i=this;return r;function r(a){return fy.call(i,t,o,s,"reference","referenceMarker","referenceString")(a)}function o(a){return i.parser.defined.includes(mi(i.sliceSerialize(i.events[i.events.length-1][1]).slice(1,-1)))?e(a):n(a)}function s(a){return n(a)}}function rb(t,e,n){return i;function i(o){return t.enter("reference"),t.enter("referenceMarker"),t.consume(o),t.exit("referenceMarker"),r}function r(o){return o===93?(t.enter("referenceMarker"),t.consume(o),t.exit("referenceMarker"),t.exit("reference"),e):n(o)}}const ob={name:"labelStartImage",resolveAll:zp.resolveAll,tokenize:sb};function sb(t,e,n){const i=this;return r;function r(a){return t.enter("labelImage"),t.enter("labelImageMarker"),t.consume(a),t.exit("labelImageMarker"),o}function o(a){return a===91?(t.enter("labelMarker"),t.consume(a),t.exit("labelMarker"),t.exit("labelImage"),s):n(a)}function s(a){return a===94&&"_hiddenFootnoteSupport"in i.parser.constructs?n(a):e(a)}}const ab={name:"labelStartLink",resolveAll:zp.resolveAll,tokenize:lb};function lb(t,e,n){const i=this;return r;function r(s){return t.enter("labelLink"),t.enter("labelMarker"),t.consume(s),t.exit("labelMarker"),t.exit("labelLink"),o}function o(s){return s===94&&"_hiddenFootnoteSupport"in i.parser.constructs?n(s):e(s)}}const Xc={name:"lineEnding",tokenize:ub};function ub(t,e){return n;function n(i){return t.enter("lineEnding"),t.consume(i),t.exit("lineEnding"),Qe(t,e,"linePrefix")}}const Yl={name:"thematicBreak",tokenize:cb};function cb(t,e,n){let i=0,r;return o;function o(u){return t.enter("thematicBreak"),s(u)}function s(u){return r=u,a(u)}function a(u){return u===r?(t.enter("thematicBreakSequence"),l(u)):i>=3&&(u===null||Ie(u))?(t.exit("thematicBreak"),e(u)):n(u)}function l(u){return u===r?(t.consume(u),i++,l):(t.exit("thematicBreakSequence"),$e(u)?Qe(t,a,"whitespace")(u):a(u))}}const En={continuation:{tokenize:pb},exit:gb,name:"list",tokenize:hb},fb={partial:!0,tokenize:xb},db={partial:!0,tokenize:mb};function hb(t,e,n){const i=this,r=i.events[i.events.length-1];let o=r&&r[1].type==="linePrefix"?r[2].sliceSerialize(r[1],!0).length:0,s=0;return a;function a(h){const m=i.containerState.type||(h===42||h===43||h===45?"listUnordered":"listOrdered");if(m==="listUnordered"?!i.containerState.marker||h===i.containerState.marker:Fd(h)){if(i.containerState.type||(i.containerState.type=m,t.enter(m,{_container:!0})),m==="listUnordered")return t.enter("listItemPrefix"),h===42||h===45?t.check(Yl,n,u)(h):u(h);if(!i.interrupt||h===49)return t.enter("listItemPrefix"),t.enter("listItemValue"),l(h)}return n(h)}function l(h){return Fd(h)&&++s<10?(t.consume(h),l):(!i.interrupt||s<2)&&(i.containerState.marker?h===i.containerState.marker:h===41||h===46)?(t.exit("listItemValue"),u(h)):n(h)}function u(h){return t.enter("listItemMarker"),t.consume(h),t.exit("listItemMarker"),i.containerState.marker=i.containerState.marker||h,t.check(Ua,i.interrupt?n:f,t.attempt(fb,d,c))}function f(h){return i.containerState.initialBlankLine=!0,o++,d(h)}function c(h){return $e(h)?(t.enter("listItemPrefixWhitespace"),t.consume(h),t.exit("listItemPrefixWhitespace"),d):n(h)}function d(h){return i.containerState.size=o+i.sliceSerialize(t.exit("listItemPrefix"),!0).length,e(h)}}function pb(t,e,n){const i=this;return i.containerState._closeFlow=void 0,t.check(Ua,r,o);function r(a){return i.containerState.furtherBlankLines=i.containerState.furtherBlankLines||i.containerState.initialBlankLine,Qe(t,e,"listItemIndent",i.containerState.size+1)(a)}function o(a){return i.containerState.furtherBlankLines||!$e(a)?(i.containerState.furtherBlankLines=void 0,i.containerState.initialBlankLine=void 0,s(a)):(i.containerState.furtherBlankLines=void 0,i.containerState.initialBlankLine=void 0,t.attempt(db,e,s)(a))}function s(a){return i.containerState._closeFlow=!0,i.interrupt=void 0,Qe(t,t.attempt(En,e,n),"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(a)}}function mb(t,e,n){const i=this;return Qe(t,r,"listItemIndent",i.containerState.size+1);function r(o){const s=i.events[i.events.length-1];return s&&s[1].type==="listItemIndent"&&s[2].sliceSerialize(s[1],!0).length===i.containerState.size?e(o):n(o)}}function gb(t){t.exit(this.containerState.type)}function xb(t,e,n){const i=this;return Qe(t,r,"listItemPrefixWhitespace",i.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function r(o){const s=i.events[i.events.length-1];return!$e(o)&&s&&s[1].type==="listItemPrefixWhitespace"?e(o):n(o)}}const Yg={name:"setextUnderline",resolveTo:_b,tokenize:vb};function _b(t,e){let n=t.length,i,r,o;for(;n--;)if(t[n][0]==="enter"){if(t[n][1].type==="content"){i=n;break}t[n][1].type==="paragraph"&&(r=n)}else t[n][1].type==="content"&&t.splice(n,1),!o&&t[n][1].type==="definition"&&(o=n);const s={type:"setextHeading",start:{...t[i][1].start},end:{...t[t.length-1][1].end}};return t[r][1].type="setextHeadingText",o?(t.splice(r,0,["enter",s,e]),t.splice(o+1,0,["exit",t[i][1],e]),t[i][1].end={...t[o][1].end}):t[i][1]=s,t.push(["exit",s,e]),t}function vb(t,e,n){const i=this;let r;return o;function o(u){let f=i.events.length,c;for(;f--;)if(i.events[f][1].type!=="lineEnding"&&i.events[f][1].type!=="linePrefix"&&i.events[f][1].type!=="content"){c=i.events[f][1].type==="paragraph";break}return!i.parser.lazy[i.now().line]&&(i.interrupt||c)?(t.enter("setextHeadingLine"),r=u,s(u)):n(u)}function s(u){return t.enter("setextHeadingLineSequence"),a(u)}function a(u){return u===r?(t.consume(u),a):(t.exit("setextHeadingLineSequence"),$e(u)?Qe(t,l,"lineSuffix")(u):l(u))}function l(u){return u===null||Ie(u)?(t.exit("setextHeadingLine"),e(u)):n(u)}}const yb={tokenize:Sb};function Sb(t){const e=this,n=t.attempt(Ua,i,t.attempt(this.parser.constructs.flowInitial,r,Qe(t,t.attempt(this.parser.constructs.flow,r,t.attempt(bT,r)),"linePrefix")));return n;function i(o){if(o===null){t.consume(o);return}return t.enter("lineEndingBlank"),t.consume(o),t.exit("lineEndingBlank"),e.currentConstruct=void 0,n}function r(o){if(o===null){t.consume(o);return}return t.enter("lineEnding"),t.consume(o),t.exit("lineEnding"),e.currentConstruct=void 0,n}}const Mb={resolveAll:py()},Eb=hy("string"),wb=hy("text");function hy(t){return{resolveAll:py(t==="text"?Tb:void 0),tokenize:e};function e(n){const i=this,r=this.parser.constructs[t],o=n.attempt(r,s,a);return s;function s(f){return u(f)?o(f):a(f)}function a(f){if(f===null){n.consume(f);return}return n.enter("data"),n.consume(f),l}function l(f){return u(f)?(n.exit("data"),o(f)):(n.consume(f),l)}function u(f){if(f===null)return!0;const c=r[f];let d=-1;if(c)for(;++d<c.length;){const h=c[d];if(!h.previous||h.previous.call(i,i.previous))return!0}return!1}}}function py(t){return e;function e(n,i){let r=-1,o;for(;++r<=n.length;)o===void 0?n[r]&&n[r][1].type==="data"&&(o=r,r++):(!n[r]||n[r][1].type!=="data")&&(r!==o+2&&(n[o][1].end=n[r-1][1].end,n.splice(o+2,r-o-2),r=o+2),o=void 0);return t?t(n,i):n}}function Tb(t,e){let n=0;for(;++n<=t.length;)if((n===t.length||t[n][1].type==="lineEnding")&&t[n-1][1].type==="data"){const i=t[n-1][1],r=e.sliceStream(i);let o=r.length,s=-1,a=0,l;for(;o--;){const u=r[o];if(typeof u=="string"){for(s=u.length;u.charCodeAt(s-1)===32;)a++,s--;if(s)break;s=-1}else if(u===-2)l=!0,a++;else if(u!==-1){o++;break}}if(e._contentTypeTextTrailing&&n===t.length&&(a=0),a){const u={type:n===t.length||l||a<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:o?s:i.start._bufferIndex+s,_index:i.start._index+o,line:i.end.line,column:i.end.column-a,offset:i.end.offset-a},end:{...i.end}};i.end={...u.start},i.start.offset===i.end.offset?Object.assign(i,u):(t.splice(n,0,["enter",u,e],["exit",u,e]),n+=2)}n++}return t}const bb={42:En,43:En,45:En,48:En,49:En,50:En,51:En,52:En,53:En,54:En,55:En,56:En,57:En,62:sy},Ab={91:LT},Cb={[-2]:Wc,[-1]:Wc,32:Wc},Rb={35:UT,42:Yl,45:[Yg,Yl],60:HT,61:Yg,95:Yl,96:qg,126:qg},Pb={38:ly,92:ay},Lb={[-5]:Xc,[-4]:Xc,[-3]:Xc,33:ob,38:ly,42:Ud,60:[aT,$T],91:ab,92:[NT,ay],93:zp,95:Ud,96:yT},Ib={null:[Ud,Mb]},kb={null:[42,95]},Db={null:[]},Nb=Object.freeze(Object.defineProperty({__proto__:null,attentionMarkers:kb,contentInitial:Ab,disable:Db,document:bb,flow:Rb,flowInitial:Cb,insideSpan:Ib,string:Pb,text:Lb},Symbol.toStringTag,{value:"Module"}));function Fb(t,e,n){let i={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0};const r={},o=[];let s=[],a=[];const l={attempt:R(C),check:R(M),consume:g,enter:_,exit:w,interrupt:R(M,{interrupt:!0})},u={code:null,containerState:{},defineSkip:v,events:[],now:m,parser:t,previous:null,sliceSerialize:d,sliceStream:h,write:c};let f=e.tokenize.call(u,l);return e.resolveAll&&o.push(e),u;function c(L){return s=Zn(s,L),x(),s[s.length-1]!==null?[]:(S(e,0),u.events=oc(o,u.events,u),u.events)}function d(L,D){return Ob(h(L),D)}function h(L){return Ub(s,L)}function m(){const{_bufferIndex:L,_index:D,line:V,column:$,offset:N}=i;return{_bufferIndex:L,_index:D,line:V,column:$,offset:N}}function v(L){r[L.line]=L.column,T()}function x(){let L;for(;i._index<s.length;){const D=s[i._index];if(typeof D=="string")for(L=i._index,i._bufferIndex<0&&(i._bufferIndex=0);i._index===L&&i._bufferIndex<D.length;)p(D.charCodeAt(i._bufferIndex));else p(D)}}function p(L){f=f(L)}function g(L){Ie(L)?(i.line++,i.column=1,i.offset+=L===-3?2:1,T()):L!==-1&&(i.column++,i.offset++),i._bufferIndex<0?i._index++:(i._bufferIndex++,i._bufferIndex===s[i._index].length&&(i._bufferIndex=-1,i._index++)),u.previous=L}function _(L,D){const V=D||{};return V.type=L,V.start=m(),u.events.push(["enter",V,u]),a.push(V),V}function w(L){const D=a.pop();return D.end=m(),u.events.push(["exit",D,u]),D}function C(L,D){S(L,D.from)}function M(L,D){D.restore()}function R(L,D){return V;function V($,N,G){let z,H,Y,A;return Array.isArray($)?fe($):"tokenize"in $?fe([$]):re($);function re(Z){return he;function he(le){const Ce=le!==null&&Z[le],ke=le!==null&&Z.null,Le=[...Array.isArray(Ce)?Ce:Ce?[Ce]:[],...Array.isArray(ke)?ke:ke?[ke]:[]];return fe(Le)(le)}}function fe(Z){return z=Z,H=0,Z.length===0?G:k(Z[H])}function k(Z){return he;function he(le){return A=P(),Y=Z,Z.partial||(u.currentConstruct=Z),Z.name&&u.parser.constructs.disable.null.includes(Z.name)?Pe():Z.tokenize.call(D?Object.assign(Object.create(u),D):u,l,Ne,Pe)(le)}}function Ne(Z){return L(Y,A),N}function Pe(Z){return A.restore(),++H<z.length?k(z[H]):G}}}function S(L,D){L.resolveAll&&!o.includes(L)&&o.push(L),L.resolve&&zn(u.events,D,u.events.length-D,L.resolve(u.events.slice(D),u)),L.resolveTo&&(u.events=L.resolveTo(u.events,u))}function P(){const L=m(),D=u.previous,V=u.currentConstruct,$=u.events.length,N=Array.from(a);return{from:$,restore:G};function G(){i=L,u.previous=D,u.currentConstruct=V,u.events.length=$,a=N,T()}}function T(){i.line in r&&i.column<2&&(i.column=r[i.line],i.offset+=r[i.line]-1)}}function Ub(t,e){const n=e.start._index,i=e.start._bufferIndex,r=e.end._index,o=e.end._bufferIndex;let s;if(n===r)s=[t[n].slice(i,o)];else{if(s=t.slice(n,r),i>-1){const a=s[0];typeof a=="string"?s[0]=a.slice(i):s.shift()}o>0&&s.push(t[r].slice(0,o))}return s}function Ob(t,e){let n=-1;const i=[];let r;for(;++n<t.length;){const o=t[n];let s;if(typeof o=="string")s=o;else switch(o){case-5:{s="\r";break}case-4:{s=`
`;break}case-3:{s=`\r
`;break}case-2:{s=e?" ":"	";break}case-1:{if(!e&&r)continue;s=" ";break}default:s=String.fromCharCode(o)}r=o===-2,i.push(s)}return i.join("")}function Bb(t){const i={constructs:ry([Nb,...(t||{}).extensions||[]]),content:r(eT),defined:[],document:r(nT),flow:r(yb),lazy:{},string:r(Eb),text:r(wb)};return i;function r(o){return s;function s(a){return Fb(i,o,a)}}}function zb(t){for(;!uy(t););return t}const Kg=/[\0\t\n\r]/g;function Hb(){let t=1,e="",n=!0,i;return r;function r(o,s,a){const l=[];let u,f,c,d,h;for(o=e+(typeof o=="string"?o.toString():new TextDecoder(s||void 0).decode(o)),c=0,e="",n&&(o.charCodeAt(0)===65279&&c++,n=void 0);c<o.length;){if(Kg.lastIndex=c,u=Kg.exec(o),d=u&&u.index!==void 0?u.index:o.length,h=o.charCodeAt(d),!u){e=o.slice(c);break}if(h===10&&c===d&&i)l.push(-3),i=void 0;else switch(i&&(l.push(-5),i=void 0),c<d&&(l.push(o.slice(c,d)),t+=d-c),h){case 0:{l.push(65533),t++;break}case 9:{for(f=Math.ceil(t/4)*4,l.push(-2);t++<f;)l.push(-1);break}case 10:{l.push(-4),t=1;break}default:i=!0,t=1}c=d+1}return a&&(i&&l.push(-5),e&&l.push(e),l.push(null)),l}}const Vb=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function Gb(t){return t.replace(Vb,Wb)}function Wb(t,e,n){if(e)return e;if(n.charCodeAt(0)===35){const r=n.charCodeAt(1),o=r===120||r===88;return oy(n.slice(o?2:1),o?16:10)}return Bp(n)||t}const my={}.hasOwnProperty;function Xb(t,e,n){return e&&typeof e=="object"&&(n=e,e=void 0),jb(n)(zb(Bb(n).document().write(Hb()(t,e,!0))))}function jb(t){const e={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:o(nn),autolinkProtocol:P,autolinkEmail:P,atxHeading:o(ut),blockQuote:o(ke),characterEscape:P,characterReference:P,codeFenced:o(Le),codeFencedFenceInfo:s,codeFencedFenceMeta:s,codeIndented:o(Le,s),codeText:o(yt,s),codeTextData:P,data:P,codeFlowValue:P,definition:o(je),definitionDestinationString:s,definitionLabelString:s,definitionTitleString:s,emphasis:o(ot),hardBreakEscape:o(Ge),hardBreakTrailing:o(Ge),htmlFlow:o(Pt,s),htmlFlowData:P,htmlText:o(Pt,s),htmlTextData:P,image:o(St),label:s,link:o(nn),listItem:o(kt),listItemValue:d,listOrdered:o(O,c),listUnordered:o(O),paragraph:o(qe),reference:k,referenceString:s,resourceDestinationString:s,resourceTitleString:s,setextHeading:o(ut),strong:o(ct),thematicBreak:o(Tt)},exit:{atxHeading:l(),atxHeadingSequence:C,autolink:l(),autolinkEmail:Ce,autolinkProtocol:le,blockQuote:l(),characterEscapeValue:T,characterReferenceMarkerHexadecimal:Pe,characterReferenceMarkerNumeric:Pe,characterReferenceValue:Z,characterReference:he,codeFenced:l(x),codeFencedFence:v,codeFencedFenceInfo:h,codeFencedFenceMeta:m,codeFlowValue:T,codeIndented:l(p),codeText:l(N),codeTextData:T,data:T,definition:l(),definitionDestinationString:w,definitionLabelString:g,definitionTitleString:_,emphasis:l(),hardBreakEscape:l(D),hardBreakTrailing:l(D),htmlFlow:l(V),htmlFlowData:T,htmlText:l($),htmlTextData:T,image:l(z),label:Y,labelText:H,lineEnding:L,link:l(G),listItem:l(),listOrdered:l(),listUnordered:l(),paragraph:l(),referenceString:Ne,resourceDestinationString:A,resourceTitleString:re,resource:fe,setextHeading:l(S),setextHeadingLineSequence:R,setextHeadingText:M,strong:l(),thematicBreak:l()}};gy(e,(t||{}).mdastExtensions||[]);const n={};return i;function i(E){let y={type:"root",children:[]};const F={stack:[y],tokenStack:[],config:e,enter:a,exit:u,buffer:s,resume:f,data:n},j=[];let J=-1;for(;++J<E.length;)if(E[J][1].type==="listOrdered"||E[J][1].type==="listUnordered")if(E[J][0]==="enter")j.push(J);else{const ie=j.pop();J=r(E,ie,J)}for(J=-1;++J<E.length;){const ie=e[E[J][0]];my.call(ie,E[J][1].type)&&ie[E[J][1].type].call(Object.assign({sliceSerialize:E[J][2].sliceSerialize},F),E[J][1])}if(F.tokenStack.length>0){const ie=F.tokenStack[F.tokenStack.length-1];(ie[1]||Zg).call(F,void 0,ie[0])}for(y.position={start:dr(E.length>0?E[0][1].start:{line:1,column:1,offset:0}),end:dr(E.length>0?E[E.length-2][1].end:{line:1,column:1,offset:0})},J=-1;++J<e.transforms.length;)y=e.transforms[J](y)||y;return y}function r(E,y,F){let j=y-1,J=-1,ie=!1,ue,K,ee,ge;for(;++j<=F;){const me=E[j];switch(me[1].type){case"listUnordered":case"listOrdered":case"blockQuote":{me[0]==="enter"?J++:J--,ge=void 0;break}case"lineEndingBlank":{me[0]==="enter"&&(ue&&!ge&&!J&&!ee&&(ee=j),ge=void 0);break}case"linePrefix":case"listItemValue":case"listItemMarker":case"listItemPrefix":case"listItemPrefixWhitespace":break;default:ge=void 0}if(!J&&me[0]==="enter"&&me[1].type==="listItemPrefix"||J===-1&&me[0]==="exit"&&(me[1].type==="listUnordered"||me[1].type==="listOrdered")){if(ue){let ce=j;for(K=void 0;ce--;){const oe=E[ce];if(oe[1].type==="lineEnding"||oe[1].type==="lineEndingBlank"){if(oe[0]==="exit")continue;K&&(E[K][1].type="lineEndingBlank",ie=!0),oe[1].type="lineEnding",K=ce}else if(!(oe[1].type==="linePrefix"||oe[1].type==="blockQuotePrefix"||oe[1].type==="blockQuotePrefixWhitespace"||oe[1].type==="blockQuoteMarker"||oe[1].type==="listItemIndent"))break}ee&&(!K||ee<K)&&(ue._spread=!0),ue.end=Object.assign({},K?E[K][1].start:me[1].end),E.splice(K||j,0,["exit",ue,me[2]]),j++,F++}if(me[1].type==="listItemPrefix"){const ce={type:"listItem",_spread:!1,start:Object.assign({},me[1].start),end:void 0};ue=ce,E.splice(j,0,["enter",ce,me[2]]),j++,F++,ee=void 0,ge=!0}}}return E[y][1]._spread=ie,F}function o(E,y){return F;function F(j){a.call(this,E(j),j),y&&y.call(this,j)}}function s(){this.stack.push({type:"fragment",children:[]})}function a(E,y,F){this.stack[this.stack.length-1].children.push(E),this.stack.push(E),this.tokenStack.push([y,F||void 0]),E.position={start:dr(y.start),end:void 0}}function l(E){return y;function y(F){E&&E.call(this,F),u.call(this,F)}}function u(E,y){const F=this.stack.pop(),j=this.tokenStack.pop();if(j)j[0].type!==E.type&&(y?y.call(this,E,j[0]):(j[1]||Zg).call(this,E,j[0]));else throw new Error("Cannot close `"+E.type+"` ("+sa({start:E.start,end:E.end})+"): it’s not open");F.position.end=dr(E.end)}function f(){return Op(this.stack.pop())}function c(){this.data.expectingFirstListItemValue=!0}function d(E){if(this.data.expectingFirstListItemValue){const y=this.stack[this.stack.length-2];y.start=Number.parseInt(this.sliceSerialize(E),10),this.data.expectingFirstListItemValue=void 0}}function h(){const E=this.resume(),y=this.stack[this.stack.length-1];y.lang=E}function m(){const E=this.resume(),y=this.stack[this.stack.length-1];y.meta=E}function v(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)}function x(){const E=this.resume(),y=this.stack[this.stack.length-1];y.value=E.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0}function p(){const E=this.resume(),y=this.stack[this.stack.length-1];y.value=E.replace(/(\r?\n|\r)$/g,"")}function g(E){const y=this.resume(),F=this.stack[this.stack.length-1];F.label=y,F.identifier=mi(this.sliceSerialize(E)).toLowerCase()}function _(){const E=this.resume(),y=this.stack[this.stack.length-1];y.title=E}function w(){const E=this.resume(),y=this.stack[this.stack.length-1];y.url=E}function C(E){const y=this.stack[this.stack.length-1];if(!y.depth){const F=this.sliceSerialize(E).length;y.depth=F}}function M(){this.data.setextHeadingSlurpLineEnding=!0}function R(E){const y=this.stack[this.stack.length-1];y.depth=this.sliceSerialize(E).codePointAt(0)===61?1:2}function S(){this.data.setextHeadingSlurpLineEnding=void 0}function P(E){const F=this.stack[this.stack.length-1].children;let j=F[F.length-1];(!j||j.type!=="text")&&(j=xe(),j.position={start:dr(E.start),end:void 0},F.push(j)),this.stack.push(j)}function T(E){const y=this.stack.pop();y.value+=this.sliceSerialize(E),y.position.end=dr(E.end)}function L(E){const y=this.stack[this.stack.length-1];if(this.data.atHardBreak){const F=y.children[y.children.length-1];F.position.end=dr(E.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&e.canContainEols.includes(y.type)&&(P.call(this,E),T.call(this,E))}function D(){this.data.atHardBreak=!0}function V(){const E=this.resume(),y=this.stack[this.stack.length-1];y.value=E}function $(){const E=this.resume(),y=this.stack[this.stack.length-1];y.value=E}function N(){const E=this.resume(),y=this.stack[this.stack.length-1];y.value=E}function G(){const E=this.stack[this.stack.length-1];if(this.data.inReference){const y=this.data.referenceType||"shortcut";E.type+="Reference",E.referenceType=y,delete E.url,delete E.title}else delete E.identifier,delete E.label;this.data.referenceType=void 0}function z(){const E=this.stack[this.stack.length-1];if(this.data.inReference){const y=this.data.referenceType||"shortcut";E.type+="Reference",E.referenceType=y,delete E.url,delete E.title}else delete E.identifier,delete E.label;this.data.referenceType=void 0}function H(E){const y=this.sliceSerialize(E),F=this.stack[this.stack.length-2];F.label=Gb(y),F.identifier=mi(y).toLowerCase()}function Y(){const E=this.stack[this.stack.length-1],y=this.resume(),F=this.stack[this.stack.length-1];if(this.data.inReference=!0,F.type==="link"){const j=E.children;F.children=j}else F.alt=y}function A(){const E=this.resume(),y=this.stack[this.stack.length-1];y.url=E}function re(){const E=this.resume(),y=this.stack[this.stack.length-1];y.title=E}function fe(){this.data.inReference=void 0}function k(){this.data.referenceType="collapsed"}function Ne(E){const y=this.resume(),F=this.stack[this.stack.length-1];F.label=y,F.identifier=mi(this.sliceSerialize(E)).toLowerCase(),this.data.referenceType="full"}function Pe(E){this.data.characterReferenceType=E.type}function Z(E){const y=this.sliceSerialize(E),F=this.data.characterReferenceType;let j;F?(j=oy(y,F==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):j=Bp(y);const J=this.stack[this.stack.length-1];J.value+=j}function he(E){const y=this.stack.pop();y.position.end=dr(E.end)}function le(E){T.call(this,E);const y=this.stack[this.stack.length-1];y.url=this.sliceSerialize(E)}function Ce(E){T.call(this,E);const y=this.stack[this.stack.length-1];y.url="mailto:"+this.sliceSerialize(E)}function ke(){return{type:"blockquote",children:[]}}function Le(){return{type:"code",lang:null,meta:null,value:""}}function yt(){return{type:"inlineCode",value:""}}function je(){return{type:"definition",identifier:"",label:null,title:null,url:""}}function ot(){return{type:"emphasis",children:[]}}function ut(){return{type:"heading",depth:0,children:[]}}function Ge(){return{type:"break"}}function Pt(){return{type:"html",value:""}}function St(){return{type:"image",title:null,url:"",alt:null}}function nn(){return{type:"link",title:null,url:"",children:[]}}function O(E){return{type:"list",ordered:E.type==="listOrdered",start:null,spread:E._spread,children:[]}}function kt(E){return{type:"listItem",spread:E._spread,checked:null,children:[]}}function qe(){return{type:"paragraph",children:[]}}function ct(){return{type:"strong",children:[]}}function xe(){return{type:"text",value:""}}function Tt(){return{type:"thematicBreak"}}}function dr(t){return{line:t.line,column:t.column,offset:t.offset}}function gy(t,e){let n=-1;for(;++n<e.length;){const i=e[n];Array.isArray(i)?gy(t,i):qb(t,i)}}function qb(t,e){let n;for(n in e)if(my.call(e,n))switch(n){case"canContainEols":{const i=e[n];i&&t[n].push(...i);break}case"transforms":{const i=e[n];i&&t[n].push(...i);break}case"enter":case"exit":{const i=e[n];i&&Object.assign(t[n],i);break}}}function Zg(t,e){throw t?new Error("Cannot close `"+t.type+"` ("+sa({start:t.start,end:t.end})+"): a different token (`"+e.type+"`, "+sa({start:e.start,end:e.end})+") is open"):new Error("Cannot close document, a token (`"+e.type+"`, "+sa({start:e.start,end:e.end})+") is still open")}function $b(t){const e=this;e.parser=n;function n(i){return Xb(i,{...e.data("settings"),...t,extensions:e.data("micromarkExtensions")||[],mdastExtensions:e.data("fromMarkdownExtensions")||[]})}}function Yb(t,e){const n={type:"element",tagName:"blockquote",properties:{},children:t.wrap(t.all(e),!0)};return t.patch(e,n),t.applyData(e,n)}function Kb(t,e){const n={type:"element",tagName:"br",properties:{},children:[]};return t.patch(e,n),[t.applyData(e,n),{type:"text",value:`
`}]}function Zb(t,e){const n=e.value?e.value+`
`:"",i={},r=e.lang?e.lang.split(/\s+/):[];r.length>0&&(i.className=["language-"+r[0]]);let o={type:"element",tagName:"code",properties:i,children:[{type:"text",value:n}]};return e.meta&&(o.data={meta:e.meta}),t.patch(e,o),o=t.applyData(e,o),o={type:"element",tagName:"pre",properties:{},children:[o]},t.patch(e,o),o}function Qb(t,e){const n={type:"element",tagName:"del",properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}function Jb(t,e){const n={type:"element",tagName:"em",properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}function eA(t,e){const n=typeof t.options.clobberPrefix=="string"?t.options.clobberPrefix:"user-content-",i=String(e.identifier).toUpperCase(),r=ws(i.toLowerCase()),o=t.footnoteOrder.indexOf(i);let s,a=t.footnoteCounts.get(i);a===void 0?(a=0,t.footnoteOrder.push(i),s=t.footnoteOrder.length):s=o+1,a+=1,t.footnoteCounts.set(i,a);const l={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+r,id:n+"fnref-"+r+(a>1?"-"+a:""),dataFootnoteRef:!0,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(s)}]};t.patch(e,l);const u={type:"element",tagName:"sup",properties:{},children:[l]};return t.patch(e,u),t.applyData(e,u)}function tA(t,e){const n={type:"element",tagName:"h"+e.depth,properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}function nA(t,e){if(t.options.allowDangerousHtml){const n={type:"raw",value:e.value};return t.patch(e,n),t.applyData(e,n)}}function xy(t,e){const n=e.referenceType;let i="]";if(n==="collapsed"?i+="[]":n==="full"&&(i+="["+(e.label||e.identifier)+"]"),e.type==="imageReference")return[{type:"text",value:"!["+e.alt+i}];const r=t.all(e),o=r[0];o&&o.type==="text"?o.value="["+o.value:r.unshift({type:"text",value:"["});const s=r[r.length-1];return s&&s.type==="text"?s.value+=i:r.push({type:"text",value:i}),r}function iA(t,e){const n=String(e.identifier).toUpperCase(),i=t.definitionById.get(n);if(!i)return xy(t,e);const r={src:ws(i.url||""),alt:e.alt};i.title!==null&&i.title!==void 0&&(r.title=i.title);const o={type:"element",tagName:"img",properties:r,children:[]};return t.patch(e,o),t.applyData(e,o)}function rA(t,e){const n={src:ws(e.url)};e.alt!==null&&e.alt!==void 0&&(n.alt=e.alt),e.title!==null&&e.title!==void 0&&(n.title=e.title);const i={type:"element",tagName:"img",properties:n,children:[]};return t.patch(e,i),t.applyData(e,i)}function oA(t,e){const n={type:"text",value:e.value.replace(/\r?\n|\r/g," ")};t.patch(e,n);const i={type:"element",tagName:"code",properties:{},children:[n]};return t.patch(e,i),t.applyData(e,i)}function sA(t,e){const n=String(e.identifier).toUpperCase(),i=t.definitionById.get(n);if(!i)return xy(t,e);const r={href:ws(i.url||"")};i.title!==null&&i.title!==void 0&&(r.title=i.title);const o={type:"element",tagName:"a",properties:r,children:t.all(e)};return t.patch(e,o),t.applyData(e,o)}function aA(t,e){const n={href:ws(e.url)};e.title!==null&&e.title!==void 0&&(n.title=e.title);const i={type:"element",tagName:"a",properties:n,children:t.all(e)};return t.patch(e,i),t.applyData(e,i)}function lA(t,e,n){const i=t.all(e),r=n?uA(n):_y(e),o={},s=[];if(typeof e.checked=="boolean"){const f=i[0];let c;f&&f.type==="element"&&f.tagName==="p"?c=f:(c={type:"element",tagName:"p",properties:{},children:[]},i.unshift(c)),c.children.length>0&&c.children.unshift({type:"text",value:" "}),c.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:e.checked,disabled:!0},children:[]}),o.className=["task-list-item"]}let a=-1;for(;++a<i.length;){const f=i[a];(r||a!==0||f.type!=="element"||f.tagName!=="p")&&s.push({type:"text",value:`
`}),f.type==="element"&&f.tagName==="p"&&!r?s.push(...f.children):s.push(f)}const l=i[i.length-1];l&&(r||l.type!=="element"||l.tagName!=="p")&&s.push({type:"text",value:`
`});const u={type:"element",tagName:"li",properties:o,children:s};return t.patch(e,u),t.applyData(e,u)}function uA(t){let e=!1;if(t.type==="list"){e=t.spread||!1;const n=t.children;let i=-1;for(;!e&&++i<n.length;)e=_y(n[i])}return e}function _y(t){const e=t.spread;return e??t.children.length>1}function cA(t,e){const n={},i=t.all(e);let r=-1;for(typeof e.start=="number"&&e.start!==1&&(n.start=e.start);++r<i.length;){const s=i[r];if(s.type==="element"&&s.tagName==="li"&&s.properties&&Array.isArray(s.properties.className)&&s.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}const o={type:"element",tagName:e.ordered?"ol":"ul",properties:n,children:t.wrap(i,!0)};return t.patch(e,o),t.applyData(e,o)}function fA(t,e){const n={type:"element",tagName:"p",properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}function dA(t,e){const n={type:"root",children:t.wrap(t.all(e))};return t.patch(e,n),t.applyData(e,n)}function hA(t,e){const n={type:"element",tagName:"strong",properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}function pA(t,e){const n=t.all(e),i=n.shift(),r=[];if(i){const s={type:"element",tagName:"thead",properties:{},children:t.wrap([i],!0)};t.patch(e.children[0],s),r.push(s)}if(n.length>0){const s={type:"element",tagName:"tbody",properties:{},children:t.wrap(n,!0)},a=Dp(e.children[1]),l=Zv(e.children[e.children.length-1]);a&&l&&(s.position={start:a,end:l}),r.push(s)}const o={type:"element",tagName:"table",properties:{},children:t.wrap(r,!0)};return t.patch(e,o),t.applyData(e,o)}function mA(t,e,n){const i=n?n.children:void 0,o=(i?i.indexOf(e):1)===0?"th":"td",s=n&&n.type==="table"?n.align:void 0,a=s?s.length:e.children.length;let l=-1;const u=[];for(;++l<a;){const c=e.children[l],d={},h=s?s[l]:void 0;h&&(d.align=h);let m={type:"element",tagName:o,properties:d,children:[]};c&&(m.children=t.all(c),t.patch(c,m),m=t.applyData(c,m)),u.push(m)}const f={type:"element",tagName:"tr",properties:{},children:t.wrap(u,!0)};return t.patch(e,f),t.applyData(e,f)}function gA(t,e){const n={type:"element",tagName:"td",properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}const Qg=9,Jg=32;function xA(t){const e=String(t),n=/\r?\n|\r/g;let i=n.exec(e),r=0;const o=[];for(;i;)o.push(e0(e.slice(r,i.index),r>0,!0),i[0]),r=i.index+i[0].length,i=n.exec(e);return o.push(e0(e.slice(r),r>0,!1)),o.join("")}function e0(t,e,n){let i=0,r=t.length;if(e){let o=t.codePointAt(i);for(;o===Qg||o===Jg;)i++,o=t.codePointAt(i)}if(n){let o=t.codePointAt(r-1);for(;o===Qg||o===Jg;)r--,o=t.codePointAt(r-1)}return r>i?t.slice(i,r):""}function _A(t,e){const n={type:"text",value:xA(String(e.value))};return t.patch(e,n),t.applyData(e,n)}function vA(t,e){const n={type:"element",tagName:"hr",properties:{},children:[]};return t.patch(e,n),t.applyData(e,n)}const yA={blockquote:Yb,break:Kb,code:Zb,delete:Qb,emphasis:Jb,footnoteReference:eA,heading:tA,html:nA,imageReference:iA,image:rA,inlineCode:oA,linkReference:sA,link:aA,listItem:lA,list:cA,paragraph:fA,root:dA,strong:hA,table:pA,tableCell:gA,tableRow:mA,text:_A,thematicBreak:vA,toml:ll,yaml:ll,definition:ll,footnoteDefinition:ll};function ll(){}const vy=-1,sc=0,la=1,Ru=2,Hp=3,Vp=4,Gp=5,Wp=6,yy=7,Sy=8,SA=typeof self=="object"?self:globalThis,t0=(t,e)=>{switch(t){case"Function":case"SharedWorker":case"Worker":case"eval":case"setInterval":case"setTimeout":throw new TypeError("unable to deserialize "+t)}return new SA[t](e)},MA=(t,e)=>{const n=(r,o)=>(t.set(o,r),r),i=r=>{if(t.has(r))return t.get(r);const[o,s]=e[r];switch(o){case sc:case vy:return n(s,r);case la:{const a=n([],r);for(const l of s)a.push(i(l));return a}case Ru:{const a=n({},r);for(const[l,u]of s)a[i(l)]=i(u);return a}case Hp:return n(new Date(s),r);case Vp:{const{source:a,flags:l}=s;return n(new RegExp(a,l),r)}case Gp:{const a=n(new Map,r);for(const[l,u]of s)a.set(i(l),i(u));return a}case Wp:{const a=n(new Set,r);for(const l of s)a.add(i(l));return a}case yy:{const{name:a,message:l}=s;return n(t0(a,l),r)}case Sy:return n(BigInt(s),r);case"BigInt":return n(Object(BigInt(s)),r);case"ArrayBuffer":return n(new Uint8Array(s).buffer,s);case"DataView":{const{buffer:a}=new Uint8Array(s);return n(new DataView(a),s)}}return n(t0(o,s),r)};return i},n0=t=>MA(new Map,t)(0),To="",{toString:EA}={},{keys:wA}=Object,Fs=t=>{const e=typeof t;if(e!=="object"||!t)return[sc,e];const n=EA.call(t).slice(8,-1);switch(n){case"Array":return[la,To];case"Object":return[Ru,To];case"Date":return[Hp,To];case"RegExp":return[Vp,To];case"Map":return[Gp,To];case"Set":return[Wp,To];case"DataView":return[la,n]}return n.includes("Array")?[la,n]:n.includes("Error")?[yy,n]:[Ru,n]},ul=([t,e])=>t===sc&&(e==="function"||e==="symbol"),TA=(t,e,n,i)=>{const r=(s,a)=>{const l=i.push(s)-1;return n.set(a,l),l},o=s=>{if(n.has(s))return n.get(s);let[a,l]=Fs(s);switch(a){case sc:{let f=s;switch(l){case"bigint":a=Sy,f=s.toString();break;case"function":case"symbol":if(t)throw new TypeError("unable to serialize "+l);f=null;break;case"undefined":return r([vy],s)}return r([a,f],s)}case la:{if(l){let d=s;return l==="DataView"?d=new Uint8Array(s.buffer):l==="ArrayBuffer"&&(d=new Uint8Array(s)),r([l,[...d]],s)}const f=[],c=r([a,f],s);for(const d of s)f.push(o(d));return c}case Ru:{if(l)switch(l){case"BigInt":return r([l,s.toString()],s);case"Boolean":case"Number":case"String":return r([l,s.valueOf()],s)}if(e&&"toJSON"in s)return o(s.toJSON());const f=[],c=r([a,f],s);for(const d of wA(s))(t||!ul(Fs(s[d])))&&f.push([o(d),o(s[d])]);return c}case Hp:return r([a,s.toISOString()],s);case Vp:{const{source:f,flags:c}=s;return r([a,{source:f,flags:c}],s)}case Gp:{const f=[],c=r([a,f],s);for(const[d,h]of s)(t||!(ul(Fs(d))||ul(Fs(h))))&&f.push([o(d),o(h)]);return c}case Wp:{const f=[],c=r([a,f],s);for(const d of s)(t||!ul(Fs(d)))&&f.push(o(d));return c}}const{message:u}=s;return r([a,{name:l,message:u}],s)};return o},i0=(t,{json:e,lossy:n}={})=>{const i=[];return TA(!(e||n),!!e,new Map,i)(t),i},Pu=typeof structuredClone=="function"?(t,e)=>e&&("json"in e||"lossy"in e)?n0(i0(t,e)):structuredClone(t):(t,e)=>n0(i0(t,e));function bA(t,e){const n=[{type:"text",value:"↩"}];return e>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(e)}]}),n}function AA(t,e){return"Back to reference "+(t+1)+(e>1?"-"+e:"")}function CA(t){const e=typeof t.options.clobberPrefix=="string"?t.options.clobberPrefix:"user-content-",n=t.options.footnoteBackContent||bA,i=t.options.footnoteBackLabel||AA,r=t.options.footnoteLabel||"Footnotes",o=t.options.footnoteLabelTagName||"h2",s=t.options.footnoteLabelProperties||{className:["sr-only"]},a=[];let l=-1;for(;++l<t.footnoteOrder.length;){const u=t.footnoteById.get(t.footnoteOrder[l]);if(!u)continue;const f=t.all(u),c=String(u.identifier).toUpperCase(),d=ws(c.toLowerCase());let h=0;const m=[],v=t.footnoteCounts.get(c);for(;v!==void 0&&++h<=v;){m.length>0&&m.push({type:"text",value:" "});let g=typeof n=="string"?n:n(l,h);typeof g=="string"&&(g={type:"text",value:g}),m.push({type:"element",tagName:"a",properties:{href:"#"+e+"fnref-"+d+(h>1?"-"+h:""),dataFootnoteBackref:"",ariaLabel:typeof i=="string"?i:i(l,h),className:["data-footnote-backref"]},children:Array.isArray(g)?g:[g]})}const x=f[f.length-1];if(x&&x.type==="element"&&x.tagName==="p"){const g=x.children[x.children.length-1];g&&g.type==="text"?g.value+=" ":x.children.push({type:"text",value:" "}),x.children.push(...m)}else f.push(...m);const p={type:"element",tagName:"li",properties:{id:e+"fn-"+d},children:t.wrap(f,!0)};t.patch(u,p),a.push(p)}if(a.length!==0)return{type:"element",tagName:"section",properties:{dataFootnotes:!0,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...Pu(s),id:"footnote-label"},children:[{type:"text",value:r}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:t.wrap(a,!0)},{type:"text",value:`
`}]}}const ac=function(t){if(t==null)return IA;if(typeof t=="function")return lc(t);if(typeof t=="object")return Array.isArray(t)?RA(t):PA(t);if(typeof t=="string")return LA(t);throw new Error("Expected function, string, or object as test")};function RA(t){const e=[];let n=-1;for(;++n<t.length;)e[n]=ac(t[n]);return lc(i);function i(...r){let o=-1;for(;++o<e.length;)if(e[o].apply(this,r))return!0;return!1}}function PA(t){const e=t;return lc(n);function n(i){const r=i;let o;for(o in t)if(r[o]!==e[o])return!1;return!0}}function LA(t){return lc(e);function e(n){return n&&n.type===t}}function lc(t){return e;function e(n,i,r){return!!(kA(n)&&t.call(this,n,typeof i=="number"?i:void 0,r||void 0))}}function IA(){return!0}function kA(t){return t!==null&&typeof t=="object"&&"type"in t}const My=[],DA=!0,Od=!1,NA="skip";function Ey(t,e,n,i){let r;typeof e=="function"&&typeof n!="function"?(i=n,n=e):r=e;const o=ac(r),s=i?-1:1;a(t,void 0,[])();function a(l,u,f){const c=l&&typeof l=="object"?l:{};if(typeof c.type=="string"){const h=typeof c.tagName=="string"?c.tagName:typeof c.name=="string"?c.name:void 0;Object.defineProperty(d,"name",{value:"node ("+(l.type+(h?"<"+h+">":""))+")"})}return d;function d(){let h=My,m,v,x;if((!e||o(l,u,f[f.length-1]||void 0))&&(h=FA(n(l,f)),h[0]===Od))return h;if("children"in l&&l.children){const p=l;if(p.children&&h[0]!==NA)for(v=(i?p.children.length:-1)+s,x=f.concat(p);v>-1&&v<p.children.length;){const g=p.children[v];if(m=a(g,v,x)(),m[0]===Od)return m;v=typeof m[1]=="number"?m[1]:v+s}}return h}}}function FA(t){return Array.isArray(t)?t:typeof t=="number"?[DA,t]:t==null?My:[t]}function Xp(t,e,n,i){let r,o,s;typeof e=="function"&&typeof n!="function"?(o=void 0,s=e,r=n):(o=e,s=n,r=i),Ey(t,o,a,r);function a(l,u){const f=u[u.length-1],c=f?f.children.indexOf(l):void 0;return s(l,c,f)}}const Bd={}.hasOwnProperty,UA={};function OA(t,e){const n=e||UA,i=new Map,r=new Map,o=new Map,s={...yA,...n.handlers},a={all:u,applyData:zA,definitionById:i,footnoteById:r,footnoteCounts:o,footnoteOrder:[],handlers:s,one:l,options:n,patch:BA,wrap:VA};return Xp(t,function(f){if(f.type==="definition"||f.type==="footnoteDefinition"){const c=f.type==="definition"?i:r,d=String(f.identifier).toUpperCase();c.has(d)||c.set(d,f)}}),a;function l(f,c){const d=f.type,h=a.handlers[d];if(Bd.call(a.handlers,d)&&h)return h(a,f,c);if(a.options.passThrough&&a.options.passThrough.includes(d)){if("children"in f){const{children:v,...x}=f,p=Pu(x);return p.children=a.all(f),p}return Pu(f)}return(a.options.unknownHandler||HA)(a,f,c)}function u(f){const c=[];if("children"in f){const d=f.children;let h=-1;for(;++h<d.length;){const m=a.one(d[h],f);if(m){if(h&&d[h-1].type==="break"&&(!Array.isArray(m)&&m.type==="text"&&(m.value=r0(m.value)),!Array.isArray(m)&&m.type==="element")){const v=m.children[0];v&&v.type==="text"&&(v.value=r0(v.value))}Array.isArray(m)?c.push(...m):c.push(m)}}}return c}}function BA(t,e){t.position&&(e.position=bw(t))}function zA(t,e){let n=e;if(t&&t.data){const i=t.data.hName,r=t.data.hChildren,o=t.data.hProperties;if(typeof i=="string")if(n.type==="element")n.tagName=i;else{const s="children"in n?n.children:[n];n={type:"element",tagName:i,properties:{},children:s}}n.type==="element"&&o&&Object.assign(n.properties,Pu(o)),"children"in n&&n.children&&r!==null&&r!==void 0&&(n.children=r)}return n}function HA(t,e){const n=e.data||{},i="value"in e&&!(Bd.call(n,"hProperties")||Bd.call(n,"hChildren"))?{type:"text",value:e.value}:{type:"element",tagName:"div",properties:{},children:t.all(e)};return t.patch(e,i),t.applyData(e,i)}function VA(t,e){const n=[];let i=-1;for(e&&n.push({type:"text",value:`
`});++i<t.length;)i&&n.push({type:"text",value:`
`}),n.push(t[i]);return e&&t.length>0&&n.push({type:"text",value:`
`}),n}function r0(t){let e=0,n=t.charCodeAt(e);for(;n===9||n===32;)e++,n=t.charCodeAt(e);return t.slice(e)}function o0(t,e){const n=OA(t,e),i=n.one(t,void 0),r=CA(n),o=Array.isArray(i)?{type:"root",children:i}:i||{type:"root",children:[]};return r&&o.children.push({type:"text",value:`
`},r),o}function GA(t,e){return t&&"run"in t?async function(n,i){const r=o0(n,{file:i,...e});await t.run(r,i)}:function(n,i){return o0(n,{file:i,...t||e})}}function s0(t){if(t)throw t}var Kl=Object.prototype.hasOwnProperty,wy=Object.prototype.toString,a0=Object.defineProperty,l0=Object.getOwnPropertyDescriptor,u0=function(e){return typeof Array.isArray=="function"?Array.isArray(e):wy.call(e)==="[object Array]"},c0=function(e){if(!e||wy.call(e)!=="[object Object]")return!1;var n=Kl.call(e,"constructor"),i=e.constructor&&e.constructor.prototype&&Kl.call(e.constructor.prototype,"isPrototypeOf");if(e.constructor&&!n&&!i)return!1;var r;for(r in e);return typeof r>"u"||Kl.call(e,r)},f0=function(e,n){a0&&n.name==="__proto__"?a0(e,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):e[n.name]=n.newValue},d0=function(e,n){if(n==="__proto__")if(Kl.call(e,n)){if(l0)return l0(e,n).value}else return;return e[n]},WA=function t(){var e,n,i,r,o,s,a=arguments[0],l=1,u=arguments.length,f=!1;for(typeof a=="boolean"&&(f=a,a=arguments[1]||{},l=2),(a==null||typeof a!="object"&&typeof a!="function")&&(a={});l<u;++l)if(e=arguments[l],e!=null)for(n in e)i=d0(a,n),r=d0(e,n),a!==r&&(f&&r&&(c0(r)||(o=u0(r)))?(o?(o=!1,s=i&&u0(i)?i:[]):s=i&&c0(i)?i:{},f0(a,{name:n,newValue:t(f,s,r)})):typeof r<"u"&&f0(a,{name:n,newValue:r}));return a};const jc=Dh(WA);function zd(t){if(typeof t!="object"||t===null)return!1;const e=Object.getPrototypeOf(t);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in t)&&!(Symbol.iterator in t)}function XA(){const t=[],e={run:n,use:i};return e;function n(...r){let o=-1;const s=r.pop();if(typeof s!="function")throw new TypeError("Expected function as last argument, not "+s);a(null,...r);function a(l,...u){const f=t[++o];let c=-1;if(l){s(l);return}for(;++c<r.length;)(u[c]===null||u[c]===void 0)&&(u[c]=r[c]);r=u,f?jA(f,a)(...u):s(null,...u)}}function i(r){if(typeof r!="function")throw new TypeError("Expected `middelware` to be a function, not "+r);return t.push(r),e}}function jA(t,e){let n;return i;function i(...s){const a=t.length>s.length;let l;a&&s.push(r);try{l=t.apply(this,s)}catch(u){const f=u;if(a&&n)throw f;return r(f)}a||(l&&l.then&&typeof l.then=="function"?l.then(o,r):l instanceof Error?r(l):o(l))}function r(s,...a){n||(n=!0,e(s,...a))}function o(s){r(null,s)}}const Ei={basename:qA,dirname:$A,extname:YA,join:KA,sep:"/"};function qA(t,e){if(e!==void 0&&typeof e!="string")throw new TypeError('"ext" argument must be a string');Oa(t);let n=0,i=-1,r=t.length,o;if(e===void 0||e.length===0||e.length>t.length){for(;r--;)if(t.codePointAt(r)===47){if(o){n=r+1;break}}else i<0&&(o=!0,i=r+1);return i<0?"":t.slice(n,i)}if(e===t)return"";let s=-1,a=e.length-1;for(;r--;)if(t.codePointAt(r)===47){if(o){n=r+1;break}}else s<0&&(o=!0,s=r+1),a>-1&&(t.codePointAt(r)===e.codePointAt(a--)?a<0&&(i=r):(a=-1,i=s));return n===i?i=s:i<0&&(i=t.length),t.slice(n,i)}function $A(t){if(Oa(t),t.length===0)return".";let e=-1,n=t.length,i;for(;--n;)if(t.codePointAt(n)===47){if(i){e=n;break}}else i||(i=!0);return e<0?t.codePointAt(0)===47?"/":".":e===1&&t.codePointAt(0)===47?"//":t.slice(0,e)}function YA(t){Oa(t);let e=t.length,n=-1,i=0,r=-1,o=0,s;for(;e--;){const a=t.codePointAt(e);if(a===47){if(s){i=e+1;break}continue}n<0&&(s=!0,n=e+1),a===46?r<0?r=e:o!==1&&(o=1):r>-1&&(o=-1)}return r<0||n<0||o===0||o===1&&r===n-1&&r===i+1?"":t.slice(r,n)}function KA(...t){let e=-1,n;for(;++e<t.length;)Oa(t[e]),t[e]&&(n=n===void 0?t[e]:n+"/"+t[e]);return n===void 0?".":ZA(n)}function ZA(t){Oa(t);const e=t.codePointAt(0)===47;let n=QA(t,!e);return n.length===0&&!e&&(n="."),n.length>0&&t.codePointAt(t.length-1)===47&&(n+="/"),e?"/"+n:n}function QA(t,e){let n="",i=0,r=-1,o=0,s=-1,a,l;for(;++s<=t.length;){if(s<t.length)a=t.codePointAt(s);else{if(a===47)break;a=47}if(a===47){if(!(r===s-1||o===1))if(r!==s-1&&o===2){if(n.length<2||i!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(l=n.lastIndexOf("/"),l!==n.length-1){l<0?(n="",i=0):(n=n.slice(0,l),i=n.length-1-n.lastIndexOf("/")),r=s,o=0;continue}}else if(n.length>0){n="",i=0,r=s,o=0;continue}}e&&(n=n.length>0?n+"/..":"..",i=2)}else n.length>0?n+="/"+t.slice(r+1,s):n=t.slice(r+1,s),i=s-r-1;r=s,o=0}else a===46&&o>-1?o++:o=-1}return n}function Oa(t){if(typeof t!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(t))}const JA={cwd:eC};function eC(){return"/"}function Hd(t){return!!(t!==null&&typeof t=="object"&&"href"in t&&t.href&&"protocol"in t&&t.protocol&&t.auth===void 0)}function tC(t){if(typeof t=="string")t=new URL(t);else if(!Hd(t)){const e=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+t+"`");throw e.code="ERR_INVALID_ARG_TYPE",e}if(t.protocol!=="file:"){const e=new TypeError("The URL must be of scheme file");throw e.code="ERR_INVALID_URL_SCHEME",e}return nC(t)}function nC(t){if(t.hostname!==""){const i=new TypeError('File URL host must be "localhost" or empty on darwin');throw i.code="ERR_INVALID_FILE_URL_HOST",i}const e=t.pathname;let n=-1;for(;++n<e.length;)if(e.codePointAt(n)===37&&e.codePointAt(n+1)===50){const i=e.codePointAt(n+2);if(i===70||i===102){const r=new TypeError("File URL path must not include encoded / characters");throw r.code="ERR_INVALID_FILE_URL_PATH",r}}return decodeURIComponent(e)}const qc=["history","path","basename","stem","extname","dirname"];class Ty{constructor(e){let n;e?Hd(e)?n={path:e}:typeof e=="string"||iC(e)?n={value:e}:n=e:n={},this.cwd="cwd"in n?"":JA.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let i=-1;for(;++i<qc.length;){const o=qc[i];o in n&&n[o]!==void 0&&n[o]!==null&&(this[o]=o==="history"?[...n[o]]:n[o])}let r;for(r in n)qc.includes(r)||(this[r]=n[r])}get basename(){return typeof this.path=="string"?Ei.basename(this.path):void 0}set basename(e){Yc(e,"basename"),$c(e,"basename"),this.path=Ei.join(this.dirname||"",e)}get dirname(){return typeof this.path=="string"?Ei.dirname(this.path):void 0}set dirname(e){h0(this.basename,"dirname"),this.path=Ei.join(e||"",this.basename)}get extname(){return typeof this.path=="string"?Ei.extname(this.path):void 0}set extname(e){if($c(e,"extname"),h0(this.dirname,"extname"),e){if(e.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(e.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Ei.join(this.dirname,this.stem+(e||""))}get path(){return this.history[this.history.length-1]}set path(e){Hd(e)&&(e=tC(e)),Yc(e,"path"),this.path!==e&&this.history.push(e)}get stem(){return typeof this.path=="string"?Ei.basename(this.path,this.extname):void 0}set stem(e){Yc(e,"stem"),$c(e,"stem"),this.path=Ei.join(this.dirname||"",e+(this.extname||""))}fail(e,n,i){const r=this.message(e,n,i);throw r.fatal=!0,r}info(e,n,i){const r=this.message(e,n,i);return r.fatal=void 0,r}message(e,n,i){const r=new pn(e,n,i);return this.path&&(r.name=this.path+":"+r.name,r.file=this.path),r.fatal=!1,this.messages.push(r),r}toString(e){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(e||void 0).decode(this.value)}}function $c(t,e){if(t&&t.includes(Ei.sep))throw new Error("`"+e+"` cannot be a path: did not expect `"+Ei.sep+"`")}function Yc(t,e){if(!t)throw new Error("`"+e+"` cannot be empty")}function h0(t,e){if(!t)throw new Error("Setting `"+e+"` requires `path` to be set too")}function iC(t){return!!(t&&typeof t=="object"&&"byteLength"in t&&"byteOffset"in t)}const rC=function(t){const i=this.constructor.prototype,r=i[t],o=function(){return r.apply(o,arguments)};return Object.setPrototypeOf(o,i),o},oC={}.hasOwnProperty;class jp extends rC{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=XA()}copy(){const e=new jp;let n=-1;for(;++n<this.attachers.length;){const i=this.attachers[n];e.use(...i)}return e.data(jc(!0,{},this.namespace)),e}data(e,n){return typeof e=="string"?arguments.length===2?(Qc("data",this.frozen),this.namespace[e]=n,this):oC.call(this.namespace,e)&&this.namespace[e]||void 0:e?(Qc("data",this.frozen),this.namespace=e,this):this.namespace}freeze(){if(this.frozen)return this;const e=this;for(;++this.freezeIndex<this.attachers.length;){const[n,...i]=this.attachers[this.freezeIndex];if(i[0]===!1)continue;i[0]===!0&&(i[0]=void 0);const r=n.call(e,...i);typeof r=="function"&&this.transformers.use(r)}return this.frozen=!0,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(e){this.freeze();const n=cl(e),i=this.parser||this.Parser;return Kc("parse",i),i(String(n),n)}process(e,n){const i=this;return this.freeze(),Kc("process",this.parser||this.Parser),Zc("process",this.compiler||this.Compiler),n?r(void 0,n):new Promise(r);function r(o,s){const a=cl(e),l=i.parse(a);i.run(l,a,function(f,c,d){if(f||!c||!d)return u(f);const h=c,m=i.stringify(h,d);lC(m)?d.value=m:d.result=m,u(f,d)});function u(f,c){f||!c?s(f):o?o(c):n(void 0,c)}}}processSync(e){let n=!1,i;return this.freeze(),Kc("processSync",this.parser||this.Parser),Zc("processSync",this.compiler||this.Compiler),this.process(e,r),m0("processSync","process",n),i;function r(o,s){n=!0,s0(o),i=s}}run(e,n,i){p0(e),this.freeze();const r=this.transformers;return!i&&typeof n=="function"&&(i=n,n=void 0),i?o(void 0,i):new Promise(o);function o(s,a){const l=cl(n);r.run(e,l,u);function u(f,c,d){const h=c||e;f?a(f):s?s(h):i(void 0,h,d)}}}runSync(e,n){let i=!1,r;return this.run(e,n,o),m0("runSync","run",i),r;function o(s,a){s0(s),r=a,i=!0}}stringify(e,n){this.freeze();const i=cl(n),r=this.compiler||this.Compiler;return Zc("stringify",r),p0(e),r(e,i)}use(e,...n){const i=this.attachers,r=this.namespace;if(Qc("use",this.frozen),e!=null)if(typeof e=="function")l(e,n);else if(typeof e=="object")Array.isArray(e)?a(e):s(e);else throw new TypeError("Expected usable value, not `"+e+"`");return this;function o(u){if(typeof u=="function")l(u,[]);else if(typeof u=="object")if(Array.isArray(u)){const[f,...c]=u;l(f,c)}else s(u);else throw new TypeError("Expected usable value, not `"+u+"`")}function s(u){if(!("plugins"in u)&&!("settings"in u))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");a(u.plugins),u.settings&&(r.settings=jc(!0,r.settings,u.settings))}function a(u){let f=-1;if(u!=null)if(Array.isArray(u))for(;++f<u.length;){const c=u[f];o(c)}else throw new TypeError("Expected a list of plugins, not `"+u+"`")}function l(u,f){let c=-1,d=-1;for(;++c<i.length;)if(i[c][0]===u){d=c;break}if(d===-1)i.push([u,...f]);else if(f.length>0){let[h,...m]=f;const v=i[d][1];zd(v)&&zd(h)&&(h=jc(!0,v,h)),i[d]=[u,h,...m]}}}}const sC=new jp().freeze();function Kc(t,e){if(typeof e!="function")throw new TypeError("Cannot `"+t+"` without `parser`")}function Zc(t,e){if(typeof e!="function")throw new TypeError("Cannot `"+t+"` without `compiler`")}function Qc(t,e){if(e)throw new Error("Cannot call `"+t+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function p0(t){if(!zd(t)||typeof t.type!="string")throw new TypeError("Expected node, got `"+t+"`")}function m0(t,e,n){if(!n)throw new Error("`"+t+"` finished async. Use `"+e+"` instead")}function cl(t){return aC(t)?t:new Ty(t)}function aC(t){return!!(t&&typeof t=="object"&&"message"in t&&"messages"in t)}function lC(t){return typeof t=="string"||uC(t)}function uC(t){return!!(t&&typeof t=="object"&&"byteLength"in t&&"byteOffset"in t)}const cC="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",g0=[],x0={allowDangerousHtml:!0},fC=/^(https?|ircs?|mailto|xmpp)$/i,dC=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function hC(t){const e=pC(t),n=mC(t);return gC(e.runSync(e.parse(n),n),t)}function pC(t){const e=t.rehypePlugins||g0,n=t.remarkPlugins||g0,i=t.remarkRehypeOptions?{...t.remarkRehypeOptions,...x0}:x0;return sC().use($b).use(n).use(GA,i).use(e)}function mC(t){const e=t.children||"",n=new Ty;return typeof e=="string"&&(n.value=e),n}function gC(t,e){const n=e.allowedElements,i=e.allowElement,r=e.components,o=e.disallowedElements,s=e.skipHtml,a=e.unwrapDisallowed,l=e.urlTransform||xC;for(const f of dC)Object.hasOwn(e,f.from)&&(""+f.from+(f.to?"use `"+f.to+"` instead":"remove it")+cC+f.id,void 0);return e.className&&(t={type:"element",tagName:"div",properties:{className:e.className},children:t.type==="root"?t.children:[t]}),Xp(t,u),Lw(t,{Fragment:Q.Fragment,components:r,ignoreInvalidStyle:!0,jsx:Q.jsx,jsxs:Q.jsxs,passKeys:!0,passNode:!0});function u(f,c,d){if(f.type==="raw"&&d&&typeof c=="number")return s?d.children.splice(c,1):d.children[c]={type:"text",value:f.value},c;if(f.type==="element"){let h;for(h in Gc)if(Object.hasOwn(Gc,h)&&Object.hasOwn(f.properties,h)){const m=f.properties[h],v=Gc[h];(v===null||v.includes(f.tagName))&&(f.properties[h]=l(String(m||""),h,f))}}if(f.type==="element"){let h=n?!n.includes(f.tagName):o?o.includes(f.tagName):!1;if(!h&&i&&typeof c=="number"&&(h=!i(f,c,d)),h&&d&&typeof c=="number")return a&&f.children?d.children.splice(c,1,...f.children):d.children.splice(c,1),c}}}function xC(t){const e=t.indexOf(":"),n=t.indexOf("?"),i=t.indexOf("#"),r=t.indexOf("/");return e===-1||r!==-1&&e>r||n!==-1&&e>n||i!==-1&&e>i||fC.test(t.slice(0,e))?t:""}function _0(t,e){const n=String(t);if(typeof e!="string")throw new TypeError("Expected character");let i=0,r=n.indexOf(e);for(;r!==-1;)i++,r=n.indexOf(e,r+e.length);return i}function _C(t){if(typeof t!="string")throw new TypeError("Expected a string");return t.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function vC(t,e,n){const r=ac((n||{}).ignore||[]),o=yC(e);let s=-1;for(;++s<o.length;)Ey(t,"text",a);function a(u,f){let c=-1,d;for(;++c<f.length;){const h=f[c],m=d?d.children:void 0;if(r(h,m?m.indexOf(h):void 0,d))return;d=h}if(d)return l(u,f)}function l(u,f){const c=f[f.length-1],d=o[s][0],h=o[s][1];let m=0;const x=c.children.indexOf(u);let p=!1,g=[];d.lastIndex=0;let _=d.exec(u.value);for(;_;){const w=_.index,C={index:_.index,input:_.input,stack:[...f,u]};let M=h(..._,C);if(typeof M=="string"&&(M=M.length>0?{type:"text",value:M}:void 0),M===!1?d.lastIndex=w+1:(m!==w&&g.push({type:"text",value:u.value.slice(m,w)}),Array.isArray(M)?g.push(...M):M&&g.push(M),m=w+_[0].length,p=!0),!d.global)break;_=d.exec(u.value)}return p?(m<u.value.length&&g.push({type:"text",value:u.value.slice(m)}),c.children.splice(x,1,...g)):g=[u],x+g.length}}function yC(t){const e=[];if(!Array.isArray(t))throw new TypeError("Expected find and replace tuple or list of tuples");const n=!t[0]||Array.isArray(t[0])?t:[t];let i=-1;for(;++i<n.length;){const r=n[i];e.push([SC(r[0]),MC(r[1])])}return e}function SC(t){return typeof t=="string"?new RegExp(_C(t),"g"):t}function MC(t){return typeof t=="function"?t:function(){return t}}const Jc="phrasing",ef=["autolink","link","image","label"];function EC(){return{transforms:[PC],enter:{literalAutolink:TC,literalAutolinkEmail:tf,literalAutolinkHttp:tf,literalAutolinkWww:tf},exit:{literalAutolink:RC,literalAutolinkEmail:CC,literalAutolinkHttp:bC,literalAutolinkWww:AC}}}function wC(){return{unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Jc,notInConstruct:ef},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Jc,notInConstruct:ef},{character:":",before:"[ps]",after:"\\/",inConstruct:Jc,notInConstruct:ef}]}}function TC(t){this.enter({type:"link",title:null,url:"",children:[]},t)}function tf(t){this.config.enter.autolinkProtocol.call(this,t)}function bC(t){this.config.exit.autolinkProtocol.call(this,t)}function AC(t){this.config.exit.data.call(this,t);const e=this.stack[this.stack.length-1];e.type,e.url="http://"+this.sliceSerialize(t)}function CC(t){this.config.exit.autolinkEmail.call(this,t)}function RC(t){this.exit(t)}function PC(t){vC(t,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,LC],[new RegExp("(?<=^|\\s|\\p{P}|\\p{S})([-.\\w+]+)@([-\\w]+(?:\\.[-\\w]+)+)","gu"),IC]],{ignore:["link","linkReference"]})}function LC(t,e,n,i,r){let o="";if(!by(r)||(/^w/i.test(e)&&(n=e+n,e="",o="http://"),!kC(n)))return!1;const s=DC(n+i);if(!s[0])return!1;const a={type:"link",title:null,url:o+e+s[0],children:[{type:"text",value:e+s[0]}]};return s[1]?[a,{type:"text",value:s[1]}]:a}function IC(t,e,n,i){return!by(i,!0)||/[-\d_]$/.test(n)?!1:{type:"link",title:null,url:"mailto:"+e+"@"+n,children:[{type:"text",value:e+"@"+n}]}}function kC(t){const e=t.split(".");return!(e.length<2||e[e.length-1]&&(/_/.test(e[e.length-1])||!/[a-zA-Z\d]/.test(e[e.length-1]))||e[e.length-2]&&(/_/.test(e[e.length-2])||!/[a-zA-Z\d]/.test(e[e.length-2])))}function DC(t){const e=/[!"&'),.:;<>?\]}]+$/.exec(t);if(!e)return[t,void 0];t=t.slice(0,e.index);let n=e[0],i=n.indexOf(")");const r=_0(t,"(");let o=_0(t,")");for(;i!==-1&&r>o;)t+=n.slice(0,i+1),n=n.slice(i+1),i=n.indexOf(")"),o++;return[t,n]}function by(t,e){const n=t.input.charCodeAt(t.index-1);return(t.index===0||po(n)||rc(n))&&(!e||n!==47)}Ay.peek=GC;function NC(){this.buffer()}function FC(t){this.enter({type:"footnoteReference",identifier:"",label:""},t)}function UC(){this.buffer()}function OC(t){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},t)}function BC(t){const e=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=mi(this.sliceSerialize(t)).toLowerCase(),n.label=e}function zC(t){this.exit(t)}function HC(t){const e=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=mi(this.sliceSerialize(t)).toLowerCase(),n.label=e}function VC(t){this.exit(t)}function GC(){return"["}function Ay(t,e,n,i){const r=n.createTracker(i);let o=r.move("[^");const s=n.enter("footnoteReference"),a=n.enter("reference");return o+=r.move(n.safe(n.associationId(t),{after:"]",before:o})),a(),s(),o+=r.move("]"),o}function WC(){return{enter:{gfmFootnoteCallString:NC,gfmFootnoteCall:FC,gfmFootnoteDefinitionLabelString:UC,gfmFootnoteDefinition:OC},exit:{gfmFootnoteCallString:BC,gfmFootnoteCall:zC,gfmFootnoteDefinitionLabelString:HC,gfmFootnoteDefinition:VC}}}function XC(t){let e=!1;return t&&t.firstLineBlank&&(e=!0),{handlers:{footnoteDefinition:n,footnoteReference:Ay},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(i,r,o,s){const a=o.createTracker(s);let l=a.move("[^");const u=o.enter("footnoteDefinition"),f=o.enter("label");return l+=a.move(o.safe(o.associationId(i),{before:l,after:"]"})),f(),l+=a.move("]:"),i.children&&i.children.length>0&&(a.shift(4),l+=a.move((e?`
`:" ")+o.indentLines(o.containerFlow(i,a.current()),e?Cy:jC))),u(),l}}function jC(t,e,n){return e===0?t:Cy(t,e,n)}function Cy(t,e,n){return(n?"":"    ")+t}const qC=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Ry.peek=QC;function $C(){return{canContainEols:["delete"],enter:{strikethrough:KC},exit:{strikethrough:ZC}}}function YC(){return{unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:qC}],handlers:{delete:Ry}}}function KC(t){this.enter({type:"delete",children:[]},t)}function ZC(t){this.exit(t)}function Ry(t,e,n,i){const r=n.createTracker(i),o=n.enter("strikethrough");let s=r.move("~~");return s+=n.containerPhrasing(t,{...r.current(),before:s,after:"~"}),s+=r.move("~~"),o(),s}function QC(){return"~"}function JC(t){return t.length}function e2(t,e){const n=e||{},i=(n.align||[]).concat(),r=n.stringLength||JC,o=[],s=[],a=[],l=[];let u=0,f=-1;for(;++f<t.length;){const v=[],x=[];let p=-1;for(t[f].length>u&&(u=t[f].length);++p<t[f].length;){const g=t2(t[f][p]);if(n.alignDelimiters!==!1){const _=r(g);x[p]=_,(l[p]===void 0||_>l[p])&&(l[p]=_)}v.push(g)}s[f]=v,a[f]=x}let c=-1;if(typeof i=="object"&&"length"in i)for(;++c<u;)o[c]=v0(i[c]);else{const v=v0(i);for(;++c<u;)o[c]=v}c=-1;const d=[],h=[];for(;++c<u;){const v=o[c];let x="",p="";v===99?(x=":",p=":"):v===108?x=":":v===114&&(p=":");let g=n.alignDelimiters===!1?1:Math.max(1,l[c]-x.length-p.length);const _=x+"-".repeat(g)+p;n.alignDelimiters!==!1&&(g=x.length+g+p.length,g>l[c]&&(l[c]=g),h[c]=g),d[c]=_}s.splice(1,0,d),a.splice(1,0,h),f=-1;const m=[];for(;++f<s.length;){const v=s[f],x=a[f];c=-1;const p=[];for(;++c<u;){const g=v[c]||"";let _="",w="";if(n.alignDelimiters!==!1){const C=l[c]-(x[c]||0),M=o[c];M===114?_=" ".repeat(C):M===99?C%2?(_=" ".repeat(C/2+.5),w=" ".repeat(C/2-.5)):(_=" ".repeat(C/2),w=_):w=" ".repeat(C)}n.delimiterStart!==!1&&!c&&p.push("|"),n.padding!==!1&&!(n.alignDelimiters===!1&&g==="")&&(n.delimiterStart!==!1||c)&&p.push(" "),n.alignDelimiters!==!1&&p.push(_),p.push(g),n.alignDelimiters!==!1&&p.push(w),n.padding!==!1&&p.push(" "),(n.delimiterEnd!==!1||c!==u-1)&&p.push("|")}m.push(n.delimiterEnd===!1?p.join("").replace(/ +$/,""):p.join(""))}return m.join(`
`)}function t2(t){return t==null?"":String(t)}function v0(t){const e=typeof t=="string"?t.codePointAt(0):0;return e===67||e===99?99:e===76||e===108?108:e===82||e===114?114:0}function n2(t,e,n,i){const r=n.enter("blockquote"),o=n.createTracker(i);o.move("> "),o.shift(2);const s=n.indentLines(n.containerFlow(t,o.current()),i2);return r(),s}function i2(t,e,n){return">"+(n?"":" ")+t}function r2(t,e){return y0(t,e.inConstruct,!0)&&!y0(t,e.notInConstruct,!1)}function y0(t,e,n){if(typeof e=="string"&&(e=[e]),!e||e.length===0)return n;let i=-1;for(;++i<e.length;)if(t.includes(e[i]))return!0;return!1}function S0(t,e,n,i){let r=-1;for(;++r<n.unsafe.length;)if(n.unsafe[r].character===`
`&&r2(n.stack,n.unsafe[r]))return/[ \t]/.test(i.before)?"":" ";return`\\
`}function o2(t,e){const n=String(t);let i=n.indexOf(e),r=i,o=0,s=0;if(typeof e!="string")throw new TypeError("Expected substring");for(;i!==-1;)i===r?++o>s&&(s=o):o=1,r=i+e.length,i=n.indexOf(e,r);return s}function s2(t,e){return!!(e.options.fences===!1&&t.value&&!t.lang&&/[^ \r\n]/.test(t.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(t.value))}function a2(t){const e=t.options.fence||"`";if(e!=="`"&&e!=="~")throw new Error("Cannot serialize code with `"+e+"` for `options.fence`, expected `` ` `` or `~`");return e}function l2(t,e,n,i){const r=a2(n),o=t.value||"",s=r==="`"?"GraveAccent":"Tilde";if(s2(t,n)){const c=n.enter("codeIndented"),d=n.indentLines(o,u2);return c(),d}const a=n.createTracker(i),l=r.repeat(Math.max(o2(o,r)+1,3)),u=n.enter("codeFenced");let f=a.move(l);if(t.lang){const c=n.enter(`codeFencedLang${s}`);f+=a.move(n.safe(t.lang,{before:f,after:" ",encode:["`"],...a.current()})),c()}if(t.lang&&t.meta){const c=n.enter(`codeFencedMeta${s}`);f+=a.move(" "),f+=a.move(n.safe(t.meta,{before:f,after:`
`,encode:["`"],...a.current()})),c()}return f+=a.move(`
`),o&&(f+=a.move(o+`
`)),f+=a.move(l),u(),f}function u2(t,e,n){return(n?"":"    ")+t}function qp(t){const e=t.options.quote||'"';if(e!=='"'&&e!=="'")throw new Error("Cannot serialize title with `"+e+"` for `options.quote`, expected `\"`, or `'`");return e}function c2(t,e,n,i){const r=qp(n),o=r==='"'?"Quote":"Apostrophe",s=n.enter("definition");let a=n.enter("label");const l=n.createTracker(i);let u=l.move("[");return u+=l.move(n.safe(n.associationId(t),{before:u,after:"]",...l.current()})),u+=l.move("]: "),a(),!t.url||/[\0- \u007F]/.test(t.url)?(a=n.enter("destinationLiteral"),u+=l.move("<"),u+=l.move(n.safe(t.url,{before:u,after:">",...l.current()})),u+=l.move(">")):(a=n.enter("destinationRaw"),u+=l.move(n.safe(t.url,{before:u,after:t.title?" ":`
`,...l.current()}))),a(),t.title&&(a=n.enter(`title${o}`),u+=l.move(" "+r),u+=l.move(n.safe(t.title,{before:u,after:r,...l.current()})),u+=l.move(r),a()),s(),u}function f2(t){const e=t.options.emphasis||"*";if(e!=="*"&&e!=="_")throw new Error("Cannot serialize emphasis with `"+e+"` for `options.emphasis`, expected `*`, or `_`");return e}function Aa(t){return"&#x"+t.toString(16).toUpperCase()+";"}function Lu(t,e,n){const i=ms(t),r=ms(e);return i===void 0?r===void 0?n==="_"?{inside:!0,outside:!0}:{inside:!1,outside:!1}:r===1?{inside:!0,outside:!0}:{inside:!1,outside:!0}:i===1?r===void 0?{inside:!1,outside:!1}:r===1?{inside:!0,outside:!0}:{inside:!1,outside:!1}:r===void 0?{inside:!1,outside:!1}:r===1?{inside:!0,outside:!1}:{inside:!1,outside:!1}}Py.peek=d2;function Py(t,e,n,i){const r=f2(n),o=n.enter("emphasis"),s=n.createTracker(i),a=s.move(r);let l=s.move(n.containerPhrasing(t,{after:r,before:a,...s.current()}));const u=l.charCodeAt(0),f=Lu(i.before.charCodeAt(i.before.length-1),u,r);f.inside&&(l=Aa(u)+l.slice(1));const c=l.charCodeAt(l.length-1),d=Lu(i.after.charCodeAt(0),c,r);d.inside&&(l=l.slice(0,-1)+Aa(c));const h=s.move(r);return o(),n.attentionEncodeSurroundingInfo={after:d.outside,before:f.outside},a+l+h}function d2(t,e,n){return n.options.emphasis||"*"}function h2(t,e){let n=!1;return Xp(t,function(i){if("value"in i&&/\r?\n|\r/.test(i.value)||i.type==="break")return n=!0,Od}),!!((!t.depth||t.depth<3)&&Op(t)&&(e.options.setext||n))}function p2(t,e,n,i){const r=Math.max(Math.min(6,t.depth||1),1),o=n.createTracker(i);if(h2(t,n)){const f=n.enter("headingSetext"),c=n.enter("phrasing"),d=n.containerPhrasing(t,{...o.current(),before:`
`,after:`
`});return c(),f(),d+`
`+(r===1?"=":"-").repeat(d.length-(Math.max(d.lastIndexOf("\r"),d.lastIndexOf(`
`))+1))}const s="#".repeat(r),a=n.enter("headingAtx"),l=n.enter("phrasing");o.move(s+" ");let u=n.containerPhrasing(t,{before:"# ",after:`
`,...o.current()});return/^[\t ]/.test(u)&&(u=Aa(u.charCodeAt(0))+u.slice(1)),u=u?s+" "+u:s,n.options.closeAtx&&(u+=" "+s),l(),a(),u}Ly.peek=m2;function Ly(t){return t.value||""}function m2(){return"<"}Iy.peek=g2;function Iy(t,e,n,i){const r=qp(n),o=r==='"'?"Quote":"Apostrophe",s=n.enter("image");let a=n.enter("label");const l=n.createTracker(i);let u=l.move("![");return u+=l.move(n.safe(t.alt,{before:u,after:"]",...l.current()})),u+=l.move("]("),a(),!t.url&&t.title||/[\0- \u007F]/.test(t.url)?(a=n.enter("destinationLiteral"),u+=l.move("<"),u+=l.move(n.safe(t.url,{before:u,after:">",...l.current()})),u+=l.move(">")):(a=n.enter("destinationRaw"),u+=l.move(n.safe(t.url,{before:u,after:t.title?" ":")",...l.current()}))),a(),t.title&&(a=n.enter(`title${o}`),u+=l.move(" "+r),u+=l.move(n.safe(t.title,{before:u,after:r,...l.current()})),u+=l.move(r),a()),u+=l.move(")"),s(),u}function g2(){return"!"}ky.peek=x2;function ky(t,e,n,i){const r=t.referenceType,o=n.enter("imageReference");let s=n.enter("label");const a=n.createTracker(i);let l=a.move("![");const u=n.safe(t.alt,{before:l,after:"]",...a.current()});l+=a.move(u+"]["),s();const f=n.stack;n.stack=[],s=n.enter("reference");const c=n.safe(n.associationId(t),{before:l,after:"]",...a.current()});return s(),n.stack=f,o(),r==="full"||!u||u!==c?l+=a.move(c+"]"):r==="shortcut"?l=l.slice(0,-1):l+=a.move("]"),l}function x2(){return"!"}Dy.peek=_2;function Dy(t,e,n){let i=t.value||"",r="`",o=-1;for(;new RegExp("(^|[^`])"+r+"([^`]|$)").test(i);)r+="`";for(/[^ \r\n]/.test(i)&&(/^[ \r\n]/.test(i)&&/[ \r\n]$/.test(i)||/^`|`$/.test(i))&&(i=" "+i+" ");++o<n.unsafe.length;){const s=n.unsafe[o],a=n.compilePattern(s);let l;if(s.atBreak)for(;l=a.exec(i);){let u=l.index;i.charCodeAt(u)===10&&i.charCodeAt(u-1)===13&&u--,i=i.slice(0,u)+" "+i.slice(l.index+1)}}return r+i+r}function _2(){return"`"}function Ny(t,e){const n=Op(t);return!!(!e.options.resourceLink&&t.url&&!t.title&&t.children&&t.children.length===1&&t.children[0].type==="text"&&(n===t.url||"mailto:"+n===t.url)&&/^[a-z][a-z+.-]+:/i.test(t.url)&&!/[\0- <>\u007F]/.test(t.url))}Fy.peek=v2;function Fy(t,e,n,i){const r=qp(n),o=r==='"'?"Quote":"Apostrophe",s=n.createTracker(i);let a,l;if(Ny(t,n)){const f=n.stack;n.stack=[],a=n.enter("autolink");let c=s.move("<");return c+=s.move(n.containerPhrasing(t,{before:c,after:">",...s.current()})),c+=s.move(">"),a(),n.stack=f,c}a=n.enter("link"),l=n.enter("label");let u=s.move("[");return u+=s.move(n.containerPhrasing(t,{before:u,after:"](",...s.current()})),u+=s.move("]("),l(),!t.url&&t.title||/[\0- \u007F]/.test(t.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(t.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(t.url,{before:u,after:t.title?" ":")",...s.current()}))),l(),t.title&&(l=n.enter(`title${o}`),u+=s.move(" "+r),u+=s.move(n.safe(t.title,{before:u,after:r,...s.current()})),u+=s.move(r),l()),u+=s.move(")"),a(),u}function v2(t,e,n){return Ny(t,n)?"<":"["}Uy.peek=y2;function Uy(t,e,n,i){const r=t.referenceType,o=n.enter("linkReference");let s=n.enter("label");const a=n.createTracker(i);let l=a.move("[");const u=n.containerPhrasing(t,{before:l,after:"]",...a.current()});l+=a.move(u+"]["),s();const f=n.stack;n.stack=[],s=n.enter("reference");const c=n.safe(n.associationId(t),{before:l,after:"]",...a.current()});return s(),n.stack=f,o(),r==="full"||!u||u!==c?l+=a.move(c+"]"):r==="shortcut"?l=l.slice(0,-1):l+=a.move("]"),l}function y2(){return"["}function $p(t){const e=t.options.bullet||"*";if(e!=="*"&&e!=="+"&&e!=="-")throw new Error("Cannot serialize items with `"+e+"` for `options.bullet`, expected `*`, `+`, or `-`");return e}function S2(t){const e=$p(t),n=t.options.bulletOther;if(!n)return e==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===e)throw new Error("Expected `bullet` (`"+e+"`) and `bulletOther` (`"+n+"`) to be different");return n}function M2(t){const e=t.options.bulletOrdered||".";if(e!=="."&&e!==")")throw new Error("Cannot serialize items with `"+e+"` for `options.bulletOrdered`, expected `.` or `)`");return e}function Oy(t){const e=t.options.rule||"*";if(e!=="*"&&e!=="-"&&e!=="_")throw new Error("Cannot serialize rules with `"+e+"` for `options.rule`, expected `*`, `-`, or `_`");return e}function E2(t,e,n,i){const r=n.enter("list"),o=n.bulletCurrent;let s=t.ordered?M2(n):$p(n);const a=t.ordered?s==="."?")":".":S2(n);let l=e&&n.bulletLastUsed?s===n.bulletLastUsed:!1;if(!t.ordered){const f=t.children?t.children[0]:void 0;if((s==="*"||s==="-")&&f&&(!f.children||!f.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(l=!0),Oy(n)===s&&f){let c=-1;for(;++c<t.children.length;){const d=t.children[c];if(d&&d.type==="listItem"&&d.children&&d.children[0]&&d.children[0].type==="thematicBreak"){l=!0;break}}}}l&&(s=a),n.bulletCurrent=s;const u=n.containerFlow(t,i);return n.bulletLastUsed=s,n.bulletCurrent=o,r(),u}function w2(t){const e=t.options.listItemIndent||"one";if(e!=="tab"&&e!=="one"&&e!=="mixed")throw new Error("Cannot serialize items with `"+e+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return e}function T2(t,e,n,i){const r=w2(n);let o=n.bulletCurrent||$p(n);e&&e.type==="list"&&e.ordered&&(o=(typeof e.start=="number"&&e.start>-1?e.start:1)+(n.options.incrementListMarker===!1?0:e.children.indexOf(t))+o);let s=o.length+1;(r==="tab"||r==="mixed"&&(e&&e.type==="list"&&e.spread||t.spread))&&(s=Math.ceil(s/4)*4);const a=n.createTracker(i);a.move(o+" ".repeat(s-o.length)),a.shift(s);const l=n.enter("listItem"),u=n.indentLines(n.containerFlow(t,a.current()),f);return l(),u;function f(c,d,h){return d?(h?"":" ".repeat(s))+c:(h?o:o+" ".repeat(s-o.length))+c}}function b2(t,e,n,i){const r=n.enter("paragraph"),o=n.enter("phrasing"),s=n.containerPhrasing(t,i);return o(),r(),s}const A2=ac(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function C2(t,e,n,i){return(t.children.some(function(s){return A2(s)})?n.containerPhrasing:n.containerFlow).call(n,t,i)}function R2(t){const e=t.options.strong||"*";if(e!=="*"&&e!=="_")throw new Error("Cannot serialize strong with `"+e+"` for `options.strong`, expected `*`, or `_`");return e}By.peek=P2;function By(t,e,n,i){const r=R2(n),o=n.enter("strong"),s=n.createTracker(i),a=s.move(r+r);let l=s.move(n.containerPhrasing(t,{after:r,before:a,...s.current()}));const u=l.charCodeAt(0),f=Lu(i.before.charCodeAt(i.before.length-1),u,r);f.inside&&(l=Aa(u)+l.slice(1));const c=l.charCodeAt(l.length-1),d=Lu(i.after.charCodeAt(0),c,r);d.inside&&(l=l.slice(0,-1)+Aa(c));const h=s.move(r+r);return o(),n.attentionEncodeSurroundingInfo={after:d.outside,before:f.outside},a+l+h}function P2(t,e,n){return n.options.strong||"*"}function L2(t,e,n,i){return n.safe(t.value,i)}function I2(t){const e=t.options.ruleRepetition||3;if(e<3)throw new Error("Cannot serialize rules with repetition `"+e+"` for `options.ruleRepetition`, expected `3` or more");return e}function k2(t,e,n){const i=(Oy(n)+(n.options.ruleSpaces?" ":"")).repeat(I2(n));return n.options.ruleSpaces?i.slice(0,-1):i}const zy={blockquote:n2,break:S0,code:l2,definition:c2,emphasis:Py,hardBreak:S0,heading:p2,html:Ly,image:Iy,imageReference:ky,inlineCode:Dy,link:Fy,linkReference:Uy,list:E2,listItem:T2,paragraph:b2,root:C2,strong:By,text:L2,thematicBreak:k2};function D2(){return{enter:{table:N2,tableData:M0,tableHeader:M0,tableRow:U2},exit:{codeText:O2,table:F2,tableData:nf,tableHeader:nf,tableRow:nf}}}function N2(t){const e=t._align;this.enter({type:"table",align:e.map(function(n){return n==="none"?null:n}),children:[]},t),this.data.inTable=!0}function F2(t){this.exit(t),this.data.inTable=void 0}function U2(t){this.enter({type:"tableRow",children:[]},t)}function nf(t){this.exit(t)}function M0(t){this.enter({type:"tableCell",children:[]},t)}function O2(t){let e=this.resume();this.data.inTable&&(e=e.replace(/\\([\\|])/g,B2));const n=this.stack[this.stack.length-1];n.type,n.value=e,this.exit(t)}function B2(t,e){return e==="|"?e:t}function z2(t){const e=t||{},n=e.tableCellPadding,i=e.tablePipeAlign,r=e.stringLength,o=n?" ":"|";return{unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:!0,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:!0,character:":",after:"-"},{atBreak:!0,character:"-",after:"[:|-]"}],handlers:{inlineCode:d,table:s,tableCell:l,tableRow:a}};function s(h,m,v,x){return u(f(h,v,x),h.align)}function a(h,m,v,x){const p=c(h,v,x),g=u([p]);return g.slice(0,g.indexOf(`
`))}function l(h,m,v,x){const p=v.enter("tableCell"),g=v.enter("phrasing"),_=v.containerPhrasing(h,{...x,before:o,after:o});return g(),p(),_}function u(h,m){return e2(h,{align:m,alignDelimiters:i,padding:n,stringLength:r})}function f(h,m,v){const x=h.children;let p=-1;const g=[],_=m.enter("table");for(;++p<x.length;)g[p]=c(x[p],m,v);return _(),g}function c(h,m,v){const x=h.children;let p=-1;const g=[],_=m.enter("tableRow");for(;++p<x.length;)g[p]=l(x[p],h,m,v);return _(),g}function d(h,m,v){let x=zy.inlineCode(h,m,v);return v.stack.includes("tableCell")&&(x=x.replace(/\|/g,"\\$&")),x}}function H2(){return{exit:{taskListCheckValueChecked:E0,taskListCheckValueUnchecked:E0,paragraph:G2}}}function V2(){return{unsafe:[{atBreak:!0,character:"-",after:"[:|-]"}],handlers:{listItem:W2}}}function E0(t){const e=this.stack[this.stack.length-2];e.type,e.checked=t.type==="taskListCheckValueChecked"}function G2(t){const e=this.stack[this.stack.length-2];if(e&&e.type==="listItem"&&typeof e.checked=="boolean"){const n=this.stack[this.stack.length-1];n.type;const i=n.children[0];if(i&&i.type==="text"){const r=e.children;let o=-1,s;for(;++o<r.length;){const a=r[o];if(a.type==="paragraph"){s=a;break}}s===n&&(i.value=i.value.slice(1),i.value.length===0?n.children.shift():n.position&&i.position&&typeof i.position.start.offset=="number"&&(i.position.start.column++,i.position.start.offset++,n.position.start=Object.assign({},i.position.start)))}}this.exit(t)}function W2(t,e,n,i){const r=t.children[0],o=typeof t.checked=="boolean"&&r&&r.type==="paragraph",s="["+(t.checked?"x":" ")+"] ",a=n.createTracker(i);o&&a.move(s);let l=zy.listItem(t,e,n,{...i,...a.current()});return o&&(l=l.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,u)),l;function u(f){return f+s}}function X2(){return[EC(),WC(),$C(),D2(),H2()]}function j2(t){return{extensions:[wC(),XC(t),YC(),z2(t),V2()]}}const q2={tokenize:J2,partial:!0},Hy={tokenize:eR,partial:!0},Vy={tokenize:tR,partial:!0},Gy={tokenize:nR,partial:!0},$2={tokenize:iR,partial:!0},Wy={name:"wwwAutolink",tokenize:Z2,previous:jy},Xy={name:"protocolAutolink",tokenize:Q2,previous:qy},ar={name:"emailAutolink",tokenize:K2,previous:$y},Ui={};function Y2(){return{text:Ui}}let Gr=48;for(;Gr<123;)Ui[Gr]=ar,Gr++,Gr===58?Gr=65:Gr===91&&(Gr=97);Ui[43]=ar;Ui[45]=ar;Ui[46]=ar;Ui[95]=ar;Ui[72]=[ar,Xy];Ui[104]=[ar,Xy];Ui[87]=[ar,Wy];Ui[119]=[ar,Wy];function K2(t,e,n){const i=this;let r,o;return s;function s(c){return!Vd(c)||!$y.call(i,i.previous)||Yp(i.events)?n(c):(t.enter("literalAutolink"),t.enter("literalAutolinkEmail"),a(c))}function a(c){return Vd(c)?(t.consume(c),a):c===64?(t.consume(c),l):n(c)}function l(c){return c===46?t.check($2,f,u)(c):c===45||c===95||fn(c)?(o=!0,t.consume(c),l):f(c)}function u(c){return t.consume(c),r=!0,l}function f(c){return o&&r&&xn(i.previous)?(t.exit("literalAutolinkEmail"),t.exit("literalAutolink"),e(c)):n(c)}}function Z2(t,e,n){const i=this;return r;function r(s){return s!==87&&s!==119||!jy.call(i,i.previous)||Yp(i.events)?n(s):(t.enter("literalAutolink"),t.enter("literalAutolinkWww"),t.check(q2,t.attempt(Hy,t.attempt(Vy,o),n),n)(s))}function o(s){return t.exit("literalAutolinkWww"),t.exit("literalAutolink"),e(s)}}function Q2(t,e,n){const i=this;let r="",o=!1;return s;function s(c){return(c===72||c===104)&&qy.call(i,i.previous)&&!Yp(i.events)?(t.enter("literalAutolink"),t.enter("literalAutolinkHttp"),r+=String.fromCodePoint(c),t.consume(c),a):n(c)}function a(c){if(xn(c)&&r.length<5)return r+=String.fromCodePoint(c),t.consume(c),a;if(c===58){const d=r.toLowerCase();if(d==="http"||d==="https")return t.consume(c),l}return n(c)}function l(c){return c===47?(t.consume(c),o?u:(o=!0,l)):n(c)}function u(c){return c===null||Cu(c)||xt(c)||po(c)||rc(c)?n(c):t.attempt(Hy,t.attempt(Vy,f),n)(c)}function f(c){return t.exit("literalAutolinkHttp"),t.exit("literalAutolink"),e(c)}}function J2(t,e,n){let i=0;return r;function r(s){return(s===87||s===119)&&i<3?(i++,t.consume(s),r):s===46&&i===3?(t.consume(s),o):n(s)}function o(s){return s===null?n(s):e(s)}}function eR(t,e,n){let i,r,o;return s;function s(u){return u===46||u===95?t.check(Gy,l,a)(u):u===null||xt(u)||po(u)||u!==45&&rc(u)?l(u):(o=!0,t.consume(u),s)}function a(u){return u===95?i=!0:(r=i,i=void 0),t.consume(u),s}function l(u){return r||i||!o?n(u):e(u)}}function tR(t,e){let n=0,i=0;return r;function r(s){return s===40?(n++,t.consume(s),r):s===41&&i<n?o(s):s===33||s===34||s===38||s===39||s===41||s===42||s===44||s===46||s===58||s===59||s===60||s===63||s===93||s===95||s===126?t.check(Gy,e,o)(s):s===null||xt(s)||po(s)?e(s):(t.consume(s),r)}function o(s){return s===41&&i++,t.consume(s),r}}function nR(t,e,n){return i;function i(a){return a===33||a===34||a===39||a===41||a===42||a===44||a===46||a===58||a===59||a===63||a===95||a===126?(t.consume(a),i):a===38?(t.consume(a),o):a===93?(t.consume(a),r):a===60||a===null||xt(a)||po(a)?e(a):n(a)}function r(a){return a===null||a===40||a===91||xt(a)||po(a)?e(a):i(a)}function o(a){return xn(a)?s(a):n(a)}function s(a){return a===59?(t.consume(a),i):xn(a)?(t.consume(a),s):n(a)}}function iR(t,e,n){return i;function i(o){return t.consume(o),r}function r(o){return fn(o)?n(o):e(o)}}function jy(t){return t===null||t===40||t===42||t===95||t===91||t===93||t===126||xt(t)}function qy(t){return!xn(t)}function $y(t){return!(t===47||Vd(t))}function Vd(t){return t===43||t===45||t===46||t===95||fn(t)}function Yp(t){let e=t.length,n=!1;for(;e--;){const i=t[e][1];if((i.type==="labelLink"||i.type==="labelImage")&&!i._balanced){n=!0;break}if(i._gfmAutolinkLiteralWalkedInto){n=!1;break}}return t.length>0&&!n&&(t[t.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),n}const rR={tokenize:dR,partial:!0};function oR(){return{document:{91:{name:"gfmFootnoteDefinition",tokenize:uR,continuation:{tokenize:cR},exit:fR}},text:{91:{name:"gfmFootnoteCall",tokenize:lR},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:sR,resolveTo:aR}}}}function sR(t,e,n){const i=this;let r=i.events.length;const o=i.parser.gfmFootnotes||(i.parser.gfmFootnotes=[]);let s;for(;r--;){const l=i.events[r][1];if(l.type==="labelImage"){s=l;break}if(l.type==="gfmFootnoteCall"||l.type==="labelLink"||l.type==="label"||l.type==="image"||l.type==="link")break}return a;function a(l){if(!s||!s._balanced)return n(l);const u=mi(i.sliceSerialize({start:s.end,end:i.now()}));return u.codePointAt(0)!==94||!o.includes(u.slice(1))?n(l):(t.enter("gfmFootnoteCallLabelMarker"),t.consume(l),t.exit("gfmFootnoteCallLabelMarker"),e(l))}}function aR(t,e){let n=t.length;for(;n--;)if(t[n][1].type==="labelImage"&&t[n][0]==="enter"){t[n][1];break}t[n+1][1].type="data",t[n+3][1].type="gfmFootnoteCallLabelMarker";const i={type:"gfmFootnoteCall",start:Object.assign({},t[n+3][1].start),end:Object.assign({},t[t.length-1][1].end)},r={type:"gfmFootnoteCallMarker",start:Object.assign({},t[n+3][1].end),end:Object.assign({},t[n+3][1].end)};r.end.column++,r.end.offset++,r.end._bufferIndex++;const o={type:"gfmFootnoteCallString",start:Object.assign({},r.end),end:Object.assign({},t[t.length-1][1].start)},s={type:"chunkString",contentType:"string",start:Object.assign({},o.start),end:Object.assign({},o.end)},a=[t[n+1],t[n+2],["enter",i,e],t[n+3],t[n+4],["enter",r,e],["exit",r,e],["enter",o,e],["enter",s,e],["exit",s,e],["exit",o,e],t[t.length-2],t[t.length-1],["exit",i,e]];return t.splice(n,t.length-n+1,...a),t}function lR(t,e,n){const i=this,r=i.parser.gfmFootnotes||(i.parser.gfmFootnotes=[]);let o=0,s;return a;function a(c){return t.enter("gfmFootnoteCall"),t.enter("gfmFootnoteCallLabelMarker"),t.consume(c),t.exit("gfmFootnoteCallLabelMarker"),l}function l(c){return c!==94?n(c):(t.enter("gfmFootnoteCallMarker"),t.consume(c),t.exit("gfmFootnoteCallMarker"),t.enter("gfmFootnoteCallString"),t.enter("chunkString").contentType="string",u)}function u(c){if(o>999||c===93&&!s||c===null||c===91||xt(c))return n(c);if(c===93){t.exit("chunkString");const d=t.exit("gfmFootnoteCallString");return r.includes(mi(i.sliceSerialize(d)))?(t.enter("gfmFootnoteCallLabelMarker"),t.consume(c),t.exit("gfmFootnoteCallLabelMarker"),t.exit("gfmFootnoteCall"),e):n(c)}return xt(c)||(s=!0),o++,t.consume(c),c===92?f:u}function f(c){return c===91||c===92||c===93?(t.consume(c),o++,u):u(c)}}function uR(t,e,n){const i=this,r=i.parser.gfmFootnotes||(i.parser.gfmFootnotes=[]);let o,s=0,a;return l;function l(m){return t.enter("gfmFootnoteDefinition")._container=!0,t.enter("gfmFootnoteDefinitionLabel"),t.enter("gfmFootnoteDefinitionLabelMarker"),t.consume(m),t.exit("gfmFootnoteDefinitionLabelMarker"),u}function u(m){return m===94?(t.enter("gfmFootnoteDefinitionMarker"),t.consume(m),t.exit("gfmFootnoteDefinitionMarker"),t.enter("gfmFootnoteDefinitionLabelString"),t.enter("chunkString").contentType="string",f):n(m)}function f(m){if(s>999||m===93&&!a||m===null||m===91||xt(m))return n(m);if(m===93){t.exit("chunkString");const v=t.exit("gfmFootnoteDefinitionLabelString");return o=mi(i.sliceSerialize(v)),t.enter("gfmFootnoteDefinitionLabelMarker"),t.consume(m),t.exit("gfmFootnoteDefinitionLabelMarker"),t.exit("gfmFootnoteDefinitionLabel"),d}return xt(m)||(a=!0),s++,t.consume(m),m===92?c:f}function c(m){return m===91||m===92||m===93?(t.consume(m),s++,f):f(m)}function d(m){return m===58?(t.enter("definitionMarker"),t.consume(m),t.exit("definitionMarker"),r.includes(o)||r.push(o),Qe(t,h,"gfmFootnoteDefinitionWhitespace")):n(m)}function h(m){return e(m)}}function cR(t,e,n){return t.check(Ua,e,t.attempt(rR,e,n))}function fR(t){t.exit("gfmFootnoteDefinition")}function dR(t,e,n){const i=this;return Qe(t,r,"gfmFootnoteDefinitionIndent",5);function r(o){const s=i.events[i.events.length-1];return s&&s[1].type==="gfmFootnoteDefinitionIndent"&&s[2].sliceSerialize(s[1],!0).length===4?e(o):n(o)}}function hR(t){let n=(t||{}).singleTilde;const i={name:"strikethrough",tokenize:o,resolveAll:r};return n==null&&(n=!0),{text:{126:i},insideSpan:{null:[i]},attentionMarkers:{null:[126]}};function r(s,a){let l=-1;for(;++l<s.length;)if(s[l][0]==="enter"&&s[l][1].type==="strikethroughSequenceTemporary"&&s[l][1]._close){let u=l;for(;u--;)if(s[u][0]==="exit"&&s[u][1].type==="strikethroughSequenceTemporary"&&s[u][1]._open&&s[l][1].end.offset-s[l][1].start.offset===s[u][1].end.offset-s[u][1].start.offset){s[l][1].type="strikethroughSequence",s[u][1].type="strikethroughSequence";const f={type:"strikethrough",start:Object.assign({},s[u][1].start),end:Object.assign({},s[l][1].end)},c={type:"strikethroughText",start:Object.assign({},s[u][1].end),end:Object.assign({},s[l][1].start)},d=[["enter",f,a],["enter",s[u][1],a],["exit",s[u][1],a],["enter",c,a]],h=a.parser.constructs.insideSpan.null;h&&zn(d,d.length,0,oc(h,s.slice(u+1,l),a)),zn(d,d.length,0,[["exit",c,a],["enter",s[l][1],a],["exit",s[l][1],a],["exit",f,a]]),zn(s,u-1,l-u+3,d),l=u+d.length-2;break}}for(l=-1;++l<s.length;)s[l][1].type==="strikethroughSequenceTemporary"&&(s[l][1].type="data");return s}function o(s,a,l){const u=this.previous,f=this.events;let c=0;return d;function d(m){return u===126&&f[f.length-1][1].type!=="characterEscape"?l(m):(s.enter("strikethroughSequenceTemporary"),h(m))}function h(m){const v=ms(u);if(m===126)return c>1?l(m):(s.consume(m),c++,h);if(c<2&&!n)return l(m);const x=s.exit("strikethroughSequenceTemporary"),p=ms(m);return x._open=!p||p===2&&!!v,x._close=!v||v===2&&!!p,a(m)}}}class pR{constructor(){this.map=[]}add(e,n,i){mR(this,e,n,i)}consume(e){if(this.map.sort(function(o,s){return o[0]-s[0]}),this.map.length===0)return;let n=this.map.length;const i=[];for(;n>0;)n-=1,i.push(e.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),e.length=this.map[n][0];i.push(e.slice()),e.length=0;let r=i.pop();for(;r;){for(const o of r)e.push(o);r=i.pop()}this.map.length=0}}function mR(t,e,n,i){let r=0;if(!(n===0&&i.length===0)){for(;r<t.map.length;){if(t.map[r][0]===e){t.map[r][1]+=n,t.map[r][2].push(...i);return}r+=1}t.map.push([e,n,i])}}function gR(t,e){let n=!1;const i=[];for(;e<t.length;){const r=t[e];if(n){if(r[0]==="enter")r[1].type==="tableContent"&&i.push(t[e+1][1].type==="tableDelimiterMarker"?"left":"none");else if(r[1].type==="tableContent"){if(t[e-1][1].type==="tableDelimiterMarker"){const o=i.length-1;i[o]=i[o]==="left"?"center":"right"}}else if(r[1].type==="tableDelimiterRow")break}else r[0]==="enter"&&r[1].type==="tableDelimiterRow"&&(n=!0);e+=1}return i}function xR(){return{flow:{null:{name:"table",tokenize:_R,resolveAll:vR}}}}function _R(t,e,n){const i=this;let r=0,o=0,s;return a;function a(T){let L=i.events.length-1;for(;L>-1;){const $=i.events[L][1].type;if($==="lineEnding"||$==="linePrefix")L--;else break}const D=L>-1?i.events[L][1].type:null,V=D==="tableHead"||D==="tableRow"?M:l;return V===M&&i.parser.lazy[i.now().line]?n(T):V(T)}function l(T){return t.enter("tableHead"),t.enter("tableRow"),u(T)}function u(T){return T===124||(s=!0,o+=1),f(T)}function f(T){return T===null?n(T):Ie(T)?o>1?(o=0,i.interrupt=!0,t.exit("tableRow"),t.enter("lineEnding"),t.consume(T),t.exit("lineEnding"),h):n(T):$e(T)?Qe(t,f,"whitespace")(T):(o+=1,s&&(s=!1,r+=1),T===124?(t.enter("tableCellDivider"),t.consume(T),t.exit("tableCellDivider"),s=!0,f):(t.enter("data"),c(T)))}function c(T){return T===null||T===124||xt(T)?(t.exit("data"),f(T)):(t.consume(T),T===92?d:c)}function d(T){return T===92||T===124?(t.consume(T),c):c(T)}function h(T){return i.interrupt=!1,i.parser.lazy[i.now().line]?n(T):(t.enter("tableDelimiterRow"),s=!1,$e(T)?Qe(t,m,"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(T):m(T))}function m(T){return T===45||T===58?x(T):T===124?(s=!0,t.enter("tableCellDivider"),t.consume(T),t.exit("tableCellDivider"),v):C(T)}function v(T){return $e(T)?Qe(t,x,"whitespace")(T):x(T)}function x(T){return T===58?(o+=1,s=!0,t.enter("tableDelimiterMarker"),t.consume(T),t.exit("tableDelimiterMarker"),p):T===45?(o+=1,p(T)):T===null||Ie(T)?w(T):C(T)}function p(T){return T===45?(t.enter("tableDelimiterFiller"),g(T)):C(T)}function g(T){return T===45?(t.consume(T),g):T===58?(s=!0,t.exit("tableDelimiterFiller"),t.enter("tableDelimiterMarker"),t.consume(T),t.exit("tableDelimiterMarker"),_):(t.exit("tableDelimiterFiller"),_(T))}function _(T){return $e(T)?Qe(t,w,"whitespace")(T):w(T)}function w(T){return T===124?m(T):T===null||Ie(T)?!s||r!==o?C(T):(t.exit("tableDelimiterRow"),t.exit("tableHead"),e(T)):C(T)}function C(T){return n(T)}function M(T){return t.enter("tableRow"),R(T)}function R(T){return T===124?(t.enter("tableCellDivider"),t.consume(T),t.exit("tableCellDivider"),R):T===null||Ie(T)?(t.exit("tableRow"),e(T)):$e(T)?Qe(t,R,"whitespace")(T):(t.enter("data"),S(T))}function S(T){return T===null||T===124||xt(T)?(t.exit("data"),R(T)):(t.consume(T),T===92?P:S)}function P(T){return T===92||T===124?(t.consume(T),S):S(T)}}function vR(t,e){let n=-1,i=!0,r=0,o=[0,0,0,0],s=[0,0,0,0],a=!1,l=0,u,f,c;const d=new pR;for(;++n<t.length;){const h=t[n],m=h[1];h[0]==="enter"?m.type==="tableHead"?(a=!1,l!==0&&(w0(d,e,l,u,f),f=void 0,l=0),u={type:"table",start:Object.assign({},m.start),end:Object.assign({},m.end)},d.add(n,0,[["enter",u,e]])):m.type==="tableRow"||m.type==="tableDelimiterRow"?(i=!0,c=void 0,o=[0,0,0,0],s=[0,n+1,0,0],a&&(a=!1,f={type:"tableBody",start:Object.assign({},m.start),end:Object.assign({},m.end)},d.add(n,0,[["enter",f,e]])),r=m.type==="tableDelimiterRow"?2:f?3:1):r&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")?(i=!1,s[2]===0&&(o[1]!==0&&(s[0]=s[1],c=fl(d,e,o,r,void 0,c),o=[0,0,0,0]),s[2]=n)):m.type==="tableCellDivider"&&(i?i=!1:(o[1]!==0&&(s[0]=s[1],c=fl(d,e,o,r,void 0,c)),o=s,s=[o[1],n,0,0])):m.type==="tableHead"?(a=!0,l=n):m.type==="tableRow"||m.type==="tableDelimiterRow"?(l=n,o[1]!==0?(s[0]=s[1],c=fl(d,e,o,r,n,c)):s[1]!==0&&(c=fl(d,e,s,r,n,c)),r=0):r&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")&&(s[3]=n)}for(l!==0&&w0(d,e,l,u,f),d.consume(e.events),n=-1;++n<e.events.length;){const h=e.events[n];h[0]==="enter"&&h[1].type==="table"&&(h[1]._align=gR(e.events,n))}return t}function fl(t,e,n,i,r,o){const s=i===1?"tableHeader":i===2?"tableDelimiter":"tableData",a="tableContent";n[0]!==0&&(o.end=Object.assign({},zo(e.events,n[0])),t.add(n[0],0,[["exit",o,e]]));const l=zo(e.events,n[1]);if(o={type:s,start:Object.assign({},l),end:Object.assign({},l)},t.add(n[1],0,[["enter",o,e]]),n[2]!==0){const u=zo(e.events,n[2]),f=zo(e.events,n[3]),c={type:a,start:Object.assign({},u),end:Object.assign({},f)};if(t.add(n[2],0,[["enter",c,e]]),i!==2){const d=e.events[n[2]],h=e.events[n[3]];if(d[1].end=Object.assign({},h[1].end),d[1].type="chunkText",d[1].contentType="text",n[3]>n[2]+1){const m=n[2]+1,v=n[3]-n[2]-1;t.add(m,v,[])}}t.add(n[3]+1,0,[["exit",c,e]])}return r!==void 0&&(o.end=Object.assign({},zo(e.events,r)),t.add(r,0,[["exit",o,e]]),o=void 0),o}function w0(t,e,n,i,r){const o=[],s=zo(e.events,n);r&&(r.end=Object.assign({},s),o.push(["exit",r,e])),i.end=Object.assign({},s),o.push(["exit",i,e]),t.add(n+1,0,o)}function zo(t,e){const n=t[e],i=n[0]==="enter"?"start":"end";return n[1][i]}const yR={name:"tasklistCheck",tokenize:MR};function SR(){return{text:{91:yR}}}function MR(t,e,n){const i=this;return r;function r(l){return i.previous!==null||!i._gfmTasklistFirstContentOfListItem?n(l):(t.enter("taskListCheck"),t.enter("taskListCheckMarker"),t.consume(l),t.exit("taskListCheckMarker"),o)}function o(l){return xt(l)?(t.enter("taskListCheckValueUnchecked"),t.consume(l),t.exit("taskListCheckValueUnchecked"),s):l===88||l===120?(t.enter("taskListCheckValueChecked"),t.consume(l),t.exit("taskListCheckValueChecked"),s):n(l)}function s(l){return l===93?(t.enter("taskListCheckMarker"),t.consume(l),t.exit("taskListCheckMarker"),t.exit("taskListCheck"),a):n(l)}function a(l){return Ie(l)?e(l):$e(l)?t.check({tokenize:ER},e,n)(l):n(l)}}function ER(t,e,n){return Qe(t,i,"whitespace");function i(r){return r===null?n(r):e(r)}}function wR(t){return ry([Y2(),oR(),hR(t),xR(),SR()])}const TR={};function bR(t){const e=this,n=t||TR,i=e.data(),r=i.micromarkExtensions||(i.micromarkExtensions=[]),o=i.fromMarkdownExtensions||(i.fromMarkdownExtensions=[]),s=i.toMarkdownExtensions||(i.toMarkdownExtensions=[]);r.push(wR(n)),o.push(X2()),s.push(j2(n))}function dl({icon:t,label:e,value:n,color:i}){return Q.jsxs("div",{className:"glass-panel",style:{border:`1px solid ${i}33`,borderRadius:14,padding:"16px 20px",background:`linear-gradient(135deg, rgba(16, 16, 32, 0.5) 0%, ${i}0b 100%)`,boxShadow:"0 8px 24px rgba(0, 0, 0, 0.2)"},children:[Q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[Q.jsx(t,{size:14,color:i}),Q.jsx("span",{style:{fontSize:10,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text-muted)"},children:e})]}),Q.jsx("span",{style:{fontSize:22,fontWeight:800,color:i,letterSpacing:"-0.02em"},children:n})]})}function AR({reportText:t,patterns:e,hfScore:n,teamName:i,status:r,activeTab:o}){var f,c;const s=rt.useRef(null);rt.useEffect(()=>{var d;r==="running"&&((d=s.current)==null||d.scrollIntoView({behavior:"smooth"}))},[t,r]);const a=()=>{const d=new Blob([t],{type:"text/markdown"}),h=URL.createObjectURL(d),m=document.createElement("a");m.href=h,m.download=`${i.replace(/\s+/g,"_")}_scout_report.md`,m.click(),URL.revokeObjectURL(h)};if(!t)return null;const l=(e==null?void 0:e.confidence_score)??75,u=((f=e==null?void 0:e.critical_vulnerabilities)==null?void 0:f.length)??0;return Q.jsxs("div",{style:an.wrap,className:"animate-fade-in",children:[o==="report"&&Q.jsxs("div",{style:an.reportCard,className:"glass-panel",children:[Q.jsxs("div",{style:an.reportHeader,children:[Q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[Q.jsx(Gv,{size:14,color:"var(--accent-cyan)"}),Q.jsx("span",{style:an.reportTitle,children:"LOCKER-ROOM SCOUTING REPORT"})]}),r==="done"&&Q.jsxs("button",{onClick:a,style:an.downloadBtn,children:[Q.jsx(vE,{size:14,style:{marginRight:6}})," Download Markdown"]})]}),Q.jsxs("div",{style:an.markdown,className:"markdown-body",children:[Q.jsx(hC,{remarkPlugins:[bR],children:t}),r==="running"&&Q.jsx("span",{style:an.cursor,children:"▊"})]}),Q.jsx("div",{ref:s})]}),o==="insights"&&Q.jsxs(Q.Fragment,{children:[e&&Q.jsxs("div",{style:an.statsRow,children:[Q.jsx(dl,{icon:bE,label:"Confidence",value:`${l}%`,color:l>70?"var(--green)":"var(--amber)"}),Q.jsx(dl,{icon:RE,label:"Vulnerabilities",value:u,color:"var(--amber)"}),Q.jsx(dl,{icon:AE,label:"Rec. Formation",value:e.recommended_formation||"—",color:"var(--accent-blue)"}),Q.jsx(dl,{icon:Pp,label:"Scorer Tone",value:n?`${Math.round(n.actionability*100)}% Action`:"Generating…",color:"var(--accent-cyan)"})]}),((c=e==null?void 0:e.critical_vulnerabilities)==null?void 0:c.length)>0&&r==="done"&&Q.jsxs("div",{style:an.vulnSection,children:[Q.jsx("p",{style:an.sectionLabel,children:"CRITICAL OPPONENT WEAKNESSES"}),Q.jsx("div",{style:an.vulnGrid,children:e.critical_vulnerabilities.map((d,h)=>{const m=d.confidence.toLowerCase(),v=m==="high",x=m==="medium",p=v?"rgba(255, 117, 140, 0.45)":x?"rgba(251, 191, 36, 0.45)":"rgba(0, 242, 254, 0.25)",g=v?"rgba(255, 117, 140, 0.04)":x?"rgba(251, 191, 36, 0.04)":"rgba(0, 242, 254, 0.04)",_=v?"var(--red)":x?"var(--amber)":"var(--accent-cyan)",w=v?"rgba(255, 117, 140, 0.1)":x?"rgba(251, 191, 36, 0.1)":"rgba(0, 242, 254, 0.1)";return Q.jsxs("div",{className:"glass-panel",style:{...an.vulnCard,borderColor:p,background:`linear-gradient(135deg, rgba(14, 22, 38, 0.5) 0%, ${g} 100%)`,transform:"translateY(0)",transition:"all 0.3s cubic-bezier(0.16, 1, 0.3, 1)"},onMouseEnter:C=>{C.currentTarget.style.transform="translateY(-4px)",C.currentTarget.style.boxShadow=`0 12px 24px ${p}22`},onMouseLeave:C=>{C.currentTarget.style.transform="translateY(0)",C.currentTarget.style.boxShadow="none"},children:[Q.jsx("div",{style:an.vulnTop,children:Q.jsxs("span",{style:{...an.confBadge,background:w,color:_,border:`1px solid ${_}33`},children:[m," CONFIDENCE"]})}),Q.jsx("p",{style:an.vulnTitle,children:d.vulnerability}),Q.jsx("p",{style:an.vulnHow,children:d.how_to_exploit})]},h)})})]})]})]})}const an={wrap:{display:"flex",flexDirection:"column",gap:24},statsRow:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:16},reportCard:{borderRadius:20,overflow:"hidden"},reportHeader:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"20px 28px",borderBottom:"1px solid var(--border)",background:"rgba(4, 6, 10, 0.4)"},reportTitle:{fontSize:11,fontWeight:700,color:"var(--text-muted)",letterSpacing:"0.12em"},downloadBtn:{display:"flex",alignItems:"center",background:"rgba(0, 242, 254, 0.06)",border:"1px solid rgba(0, 242, 254, 0.25)",borderRadius:8,padding:"8px 16px",color:"var(--accent-cyan)",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s"},markdown:{padding:"32px 36px",lineHeight:1.8,fontSize:14,color:"#e2e8f0"},cursor:{animation:"blink 1s step-end infinite",color:"var(--accent-cyan)",marginLeft:4,fontSize:16,verticalAlign:"middle"},sectionLabel:{fontSize:10,fontWeight:700,letterSpacing:"0.12em",color:"var(--text-muted)",marginBottom:16},vulnSection:{},vulnGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",gap:16},vulnCard:{borderRadius:16,padding:20,border:"1px solid"},vulnTop:{marginBottom:12},confBadge:{fontSize:9,fontWeight:800,padding:"3px 8px",borderRadius:4,letterSpacing:"0.06em"},vulnTitle:{fontSize:14,fontWeight:700,color:"var(--text)",marginBottom:8,lineHeight:1.5},vulnHow:{fontSize:12,color:"var(--text-muted)",lineHeight:1.6}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kp="184",CR=0,T0=1,RR=2,Zl=1,PR=2,Ys=3,Ur=0,Rn=1,ji=2,Zi=0,ss=1,b0=2,A0=3,C0=4,LR=5,Qr=100,IR=101,kR=102,DR=103,NR=104,FR=200,UR=201,OR=202,BR=203,Gd=204,Wd=205,zR=206,HR=207,VR=208,GR=209,WR=210,XR=211,jR=212,qR=213,$R=214,Xd=0,jd=1,qd=2,gs=3,$d=4,Yd=5,Kd=6,Zd=7,Yy=0,YR=1,KR=2,Pi=0,Ky=1,Zy=2,Qy=3,Jy=4,eS=5,tS=6,nS=7,iS=300,mo=301,xs=302,rf=303,of=304,uc=306,Qd=1e3,Yi=1001,Jd=1002,Jt=1003,ZR=1004,hl=1005,dn=1006,sf=1007,io=1008,Jn=1009,rS=1010,oS=1011,Ca=1012,Zp=1013,ki=1014,bi=1015,ir=1016,Qp=1017,Jp=1018,Ra=1020,sS=35902,aS=35899,lS=1021,uS=1022,di=1023,rr=1026,ro=1027,cS=1028,em=1029,go=1030,tm=1031,nm=1033,Ql=33776,Jl=33777,eu=33778,tu=33779,eh=35840,th=35841,nh=35842,ih=35843,rh=36196,oh=37492,sh=37496,ah=37488,lh=37489,Iu=37490,uh=37491,ch=37808,fh=37809,dh=37810,hh=37811,ph=37812,mh=37813,gh=37814,xh=37815,_h=37816,vh=37817,yh=37818,Sh=37819,Mh=37820,Eh=37821,wh=36492,Th=36494,bh=36495,Ah=36283,Ch=36284,ku=36285,Rh=36286,QR=3200,R0=0,JR=1,Er="",$n="srgb",Du="srgb-linear",Nu="linear",st="srgb",bo=7680,P0=519,e3=512,t3=513,n3=514,im=515,i3=516,r3=517,rm=518,o3=519,L0=35044,I0="300 es",Ai=2e3,Fu=2001;function s3(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Uu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function a3(){const t=Uu("canvas");return t.style.display="block",t}const k0={};function D0(...t){const e="THREE."+t.shift();console.log(e,...t)}function fS(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function De(...t){t=fS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function et(...t){t=fS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Ph(...t){const e=t.join(" ");e in k0||(k0[e]=!0,De(...t))}function l3(t,e,n){return new Promise(function(i,r){function o(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}const u3={[Xd]:jd,[qd]:Kd,[$d]:Zd,[gs]:Yd,[jd]:Xd,[Kd]:qd,[Zd]:$d,[Yd]:gs};class So{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=Math.PI/180,Lh=180/Math.PI;function Ba(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[t&255]+ln[t>>8&255]+ln[t>>16&255]+ln[t>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[n&63|128]+ln[n>>8&255]+"-"+ln[n>>16&255]+ln[n>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function Ze(t,e,n){return Math.max(e,Math.min(n,t))}function c3(t,e){return(t%e+e)%e}function lf(t,e,n){return(1-n)*t+n*e}function Us(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Mn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const lm=class lm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lm.prototype.isVector2=!0;let ht=lm;class Ts{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,o,s,a){let l=i[r+0],u=i[r+1],f=i[r+2],c=i[r+3],d=o[s+0],h=o[s+1],m=o[s+2],v=o[s+3];if(c!==v||l!==d||u!==h||f!==m){let x=l*d+u*h+f*m+c*v;x<0&&(d=-d,h=-h,m=-m,v=-v,x=-x);let p=1-a;if(x<.9995){const g=Math.acos(x),_=Math.sin(g);p=Math.sin(p*g)/_,a=Math.sin(a*g)/_,l=l*p+d*a,u=u*p+h*a,f=f*p+m*a,c=c*p+v*a}else{l=l*p+d*a,u=u*p+h*a,f=f*p+m*a,c=c*p+v*a;const g=1/Math.sqrt(l*l+u*u+f*f+c*c);l*=g,u*=g,f*=g,c*=g}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=c}static multiplyQuaternionsFlat(e,n,i,r,o,s){const a=i[r],l=i[r+1],u=i[r+2],f=i[r+3],c=o[s],d=o[s+1],h=o[s+2],m=o[s+3];return e[n]=a*m+f*c+l*h-u*d,e[n+1]=l*m+f*d+u*c-a*h,e[n+2]=u*m+f*h+a*d-l*c,e[n+3]=f*m-a*c-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,u=a(i/2),f=a(r/2),c=a(o/2),d=l(i/2),h=l(r/2),m=l(o/2);switch(s){case"XYZ":this._x=d*f*c+u*h*m,this._y=u*h*c-d*f*m,this._z=u*f*m+d*h*c,this._w=u*f*c-d*h*m;break;case"YXZ":this._x=d*f*c+u*h*m,this._y=u*h*c-d*f*m,this._z=u*f*m-d*h*c,this._w=u*f*c+d*h*m;break;case"ZXY":this._x=d*f*c-u*h*m,this._y=u*h*c+d*f*m,this._z=u*f*m+d*h*c,this._w=u*f*c-d*h*m;break;case"ZYX":this._x=d*f*c-u*h*m,this._y=u*h*c+d*f*m,this._z=u*f*m-d*h*c,this._w=u*f*c+d*h*m;break;case"YZX":this._x=d*f*c+u*h*m,this._y=u*h*c+d*f*m,this._z=u*f*m-d*h*c,this._w=u*f*c-d*h*m;break;case"XZY":this._x=d*f*c-u*h*m,this._y=u*h*c-d*f*m,this._z=u*f*m+d*h*c,this._w=u*f*c+d*h*m;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],o=n[8],s=n[1],a=n[5],l=n[9],u=n[2],f=n[6],c=n[10],d=i+a+c;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(o-u)*h,this._z=(s-r)*h}else if(i>a&&i>c){const h=2*Math.sqrt(1+i-a-c);this._w=(f-l)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(o+u)/h}else if(a>c){const h=2*Math.sqrt(1+a-i-c);this._w=(o-u)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+c-i-a);this._w=(s-r)/h,this._x=(o+u)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,o=e._z,s=e._w,a=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+s*a+r*u-o*l,this._y=r*f+s*l+o*a-i*u,this._z=o*f+s*u+i*l-r*a,this._w=s*f-i*a-r*l-o*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,o=-o,s=-s,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,n=Math.sin(n*u)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+o*n,this._w=this._w*l+s*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+o*n,this._w=this._w*l+s*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(n),o*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const um=class um{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(N0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(N0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,u=2*(s*r-a*i),f=2*(a*n-o*r),c=2*(o*i-s*n);return this.x=n+l*u+s*c-a*f,this.y=i+l*f+a*u-o*c,this.z=r+l*c+o*f-s*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,o=e.z,s=n.x,a=n.y,l=n.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uf.copy(this).projectOnVector(e),this.sub(uf)}reflect(e){return this.sub(uf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};um.prototype.isVector3=!0;let I=um;const uf=new I,N0=new Ts,cm=class cm{constructor(e,n,i,r,o,s,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,u)}set(e,n,i,r,o,s,a,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=o,f[5]=l,f[6]=i,f[7]=s,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[3],l=i[6],u=i[1],f=i[4],c=i[7],d=i[2],h=i[5],m=i[8],v=r[0],x=r[3],p=r[6],g=r[1],_=r[4],w=r[7],C=r[2],M=r[5],R=r[8];return o[0]=s*v+a*g+l*C,o[3]=s*x+a*_+l*M,o[6]=s*p+a*w+l*R,o[1]=u*v+f*g+c*C,o[4]=u*x+f*_+c*M,o[7]=u*p+f*w+c*R,o[2]=d*v+h*g+m*C,o[5]=d*x+h*_+m*M,o[8]=d*p+h*w+m*R,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return n*s*f-n*a*u-i*o*f+i*a*l+r*o*u-r*s*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],u=e[7],f=e[8],c=f*s-a*u,d=a*l-f*o,h=u*o-s*l,m=n*c+i*d+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=c*v,e[1]=(r*u-f*i)*v,e[2]=(a*i-r*s)*v,e[3]=d*v,e[4]=(f*n-r*l)*v,e[5]=(r*o-a*n)*v,e[6]=h*v,e[7]=(i*l-u*n)*v,e[8]=(s*n-i*o)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,o,s,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*s+u*a)+s+e,-r*u,r*l,-r*(-u*s+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(cf.makeScale(e,n)),this}rotate(e){return this.premultiply(cf.makeRotation(-e)),this}translate(e,n){return this.premultiply(cf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cm.prototype.isMatrix3=!0;let Oe=cm;const cf=new Oe,F0=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),U0=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f3(){const t={enabled:!0,workingColorSpace:Du,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===st&&(r.r=Qi(r.r),r.g=Qi(r.g),r.b=Qi(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===st&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Er?Nu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Ph("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Ph("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Du]:{primaries:e,whitePoint:i,transfer:Nu,toXYZ:F0,fromXYZ:U0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:i,transfer:st,toXYZ:F0,fromXYZ:U0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),t}const Ke=f3();function Qi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function as(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ao;class d3{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ao===void 0&&(Ao=Uu("canvas")),Ao.width=e.width,Ao.height=e.height;const r=Ao.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ao}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Uu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Qi(o[s]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Qi(n[i]/255)*255):n[i]=Qi(n[i]);return{data:n,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let h3=0;class om{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h3++}),this.uuid=Ba(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(ff(r[s].image)):o.push(ff(r[s]))}else o=ff(r);i.url=o}return n||(e.images[this.uuid]=i),i}}function ff(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?d3.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let p3=0;const df=new I;class vn extends So{constructor(e=vn.DEFAULT_IMAGE,n=vn.DEFAULT_MAPPING,i=Yi,r=Yi,o=dn,s=io,a=di,l=Jn,u=vn.DEFAULT_ANISOTROPY,f=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p3++}),this.uuid=Ba(),this.name="",this.source=new om(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){De(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){De(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qd:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case Jd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qd:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case Jd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=iS;vn.DEFAULT_ANISOTROPY=1;const fm=class fm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*n+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*n+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*n+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,o;const l=e.elements,u=l[0],f=l[4],c=l[8],d=l[1],h=l[5],m=l[9],v=l[2],x=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(c-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(c+v)<.1&&Math.abs(m+x)<.1&&Math.abs(u+h+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(u+1)/2,w=(h+1)/2,C=(p+1)/2,M=(f+d)/4,R=(c+v)/4,S=(m+x)/4;return _>w&&_>C?_<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(_),r=M/i,o=R/i):w>C?w<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(w),i=M/r,o=S/r):C<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(C),i=R/o,r=S/o),this.set(i,r,o,n),this}let g=Math.sqrt((x-m)*(x-m)+(c-v)*(c-v)+(d-f)*(d-f));return Math.abs(g)<.001&&(g=1),this.x=(x-m)/g,this.y=(c-v)/g,this.z=(d-f)/g,this.w=Math.acos((u+h+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this.w=Ze(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this.w=Ze(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fm.prototype.isVector4=!0;let Ot=fm;class m3 extends So{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ot(0,0,e,n),this.scissorTest=!1,this.viewport=new Ot(0,0,e,n),this.textures=[];const r={width:e,height:n,depth:i.depth},o=new vn(r),s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new om(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends m3{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class dS extends vn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class g3 extends vn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zu=class zu{constructor(e,n,i,r,o,s,a,l,u,f,c,d,h,m,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,u,f,c,d,h,m,v,x)}set(e,n,i,r,o,s,a,l,u,f,c,d,h,m,v,x){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=o,p[5]=s,p[9]=a,p[13]=l,p[2]=u,p[6]=f,p[10]=c,p[14]=d,p[3]=h,p[7]=m,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Co.setFromMatrixColumn(e,0).length(),o=1/Co.setFromMatrixColumn(e,1).length(),s=1/Co.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(o),c=Math.sin(o);if(e.order==="XYZ"){const d=s*f,h=s*c,m=a*f,v=a*c;n[0]=l*f,n[4]=-l*c,n[8]=u,n[1]=h+m*u,n[5]=d-v*u,n[9]=-a*l,n[2]=v-d*u,n[6]=m+h*u,n[10]=s*l}else if(e.order==="YXZ"){const d=l*f,h=l*c,m=u*f,v=u*c;n[0]=d+v*a,n[4]=m*a-h,n[8]=s*u,n[1]=s*c,n[5]=s*f,n[9]=-a,n[2]=h*a-m,n[6]=v+d*a,n[10]=s*l}else if(e.order==="ZXY"){const d=l*f,h=l*c,m=u*f,v=u*c;n[0]=d-v*a,n[4]=-s*c,n[8]=m+h*a,n[1]=h+m*a,n[5]=s*f,n[9]=v-d*a,n[2]=-s*u,n[6]=a,n[10]=s*l}else if(e.order==="ZYX"){const d=s*f,h=s*c,m=a*f,v=a*c;n[0]=l*f,n[4]=m*u-h,n[8]=d*u+v,n[1]=l*c,n[5]=v*u+d,n[9]=h*u-m,n[2]=-u,n[6]=a*l,n[10]=s*l}else if(e.order==="YZX"){const d=s*l,h=s*u,m=a*l,v=a*u;n[0]=l*f,n[4]=v-d*c,n[8]=m*c+h,n[1]=c,n[5]=s*f,n[9]=-a*f,n[2]=-u*f,n[6]=h*c+m,n[10]=d-v*c}else if(e.order==="XZY"){const d=s*l,h=s*u,m=a*l,v=a*u;n[0]=l*f,n[4]=-c,n[8]=u*f,n[1]=d*c+v,n[5]=s*f,n[9]=h*c-m,n[2]=m*c-h,n[6]=a*f,n[10]=v*c+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x3,e,_3)}lookAt(e,n,i){const r=this.elements;return Dn.subVectors(e,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),hr.crossVectors(i,Dn),hr.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),hr.crossVectors(i,Dn)),hr.normalize(),pl.crossVectors(Dn,hr),r[0]=hr.x,r[4]=pl.x,r[8]=Dn.x,r[1]=hr.y,r[5]=pl.y,r[9]=Dn.y,r[2]=hr.z,r[6]=pl.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[4],l=i[8],u=i[12],f=i[1],c=i[5],d=i[9],h=i[13],m=i[2],v=i[6],x=i[10],p=i[14],g=i[3],_=i[7],w=i[11],C=i[15],M=r[0],R=r[4],S=r[8],P=r[12],T=r[1],L=r[5],D=r[9],V=r[13],$=r[2],N=r[6],G=r[10],z=r[14],H=r[3],Y=r[7],A=r[11],re=r[15];return o[0]=s*M+a*T+l*$+u*H,o[4]=s*R+a*L+l*N+u*Y,o[8]=s*S+a*D+l*G+u*A,o[12]=s*P+a*V+l*z+u*re,o[1]=f*M+c*T+d*$+h*H,o[5]=f*R+c*L+d*N+h*Y,o[9]=f*S+c*D+d*G+h*A,o[13]=f*P+c*V+d*z+h*re,o[2]=m*M+v*T+x*$+p*H,o[6]=m*R+v*L+x*N+p*Y,o[10]=m*S+v*D+x*G+p*A,o[14]=m*P+v*V+x*z+p*re,o[3]=g*M+_*T+w*$+C*H,o[7]=g*R+_*L+w*N+C*Y,o[11]=g*S+_*D+w*G+C*A,o[15]=g*P+_*V+w*z+C*re,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],u=e[13],f=e[2],c=e[6],d=e[10],h=e[14],m=e[3],v=e[7],x=e[11],p=e[15],g=l*h-u*d,_=a*h-u*c,w=a*d-l*c,C=s*h-u*f,M=s*d-l*f,R=s*c-a*f;return n*(v*g-x*_+p*w)-i*(m*g-x*C+p*M)+r*(m*_-v*C+p*R)-o*(m*w-v*M+x*R)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],u=e[7],f=e[8],c=e[9],d=e[10],h=e[11],m=e[12],v=e[13],x=e[14],p=e[15],g=n*a-i*s,_=n*l-r*s,w=n*u-o*s,C=i*l-r*a,M=i*u-o*a,R=r*u-o*l,S=f*v-c*m,P=f*x-d*m,T=f*p-h*m,L=c*x-d*v,D=c*p-h*v,V=d*p-h*x,$=g*V-_*D+w*L+C*T-M*P+R*S;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/$;return e[0]=(a*V-l*D+u*L)*N,e[1]=(r*D-i*V-o*L)*N,e[2]=(v*R-x*M+p*C)*N,e[3]=(d*M-c*R-h*C)*N,e[4]=(l*T-s*V-u*P)*N,e[5]=(n*V-r*T+o*P)*N,e[6]=(x*w-m*R-p*_)*N,e[7]=(f*R-d*w+h*_)*N,e[8]=(s*D-a*T+u*S)*N,e[9]=(i*T-n*D-o*S)*N,e[10]=(m*M-v*w+p*g)*N,e[11]=(c*w-f*M-h*g)*N,e[12]=(a*P-s*L-l*S)*N,e[13]=(n*L-i*P+r*S)*N,e[14]=(v*_-m*C-x*g)*N,e[15]=(f*C-c*_+d*g)*N,this}scale(e){const n=this.elements,i=e.x,r=e.y,o=e.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),o=1-i,s=e.x,a=e.y,l=e.z,u=o*s,f=o*a;return this.set(u*s+i,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+i,f*l-r*s,0,u*l-r*a,f*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,o=n._x,s=n._y,a=n._z,l=n._w,u=o+o,f=s+s,c=a+a,d=o*u,h=o*f,m=o*c,v=s*f,x=s*c,p=a*c,g=l*u,_=l*f,w=l*c,C=i.x,M=i.y,R=i.z;return r[0]=(1-(v+p))*C,r[1]=(h+w)*C,r[2]=(m-_)*C,r[3]=0,r[4]=(h-w)*M,r[5]=(1-(d+p))*M,r[6]=(x+g)*M,r[7]=0,r[8]=(m+_)*R,r[9]=(x-g)*R,r[10]=(1-(d+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const o=this.determinant();if(o===0)return i.set(1,1,1),n.identity(),this;let s=Co.set(r[0],r[1],r[2]).length();const a=Co.set(r[4],r[5],r[6]).length(),l=Co.set(r[8],r[9],r[10]).length();o<0&&(s=-s),oi.copy(this);const u=1/s,f=1/a,c=1/l;return oi.elements[0]*=u,oi.elements[1]*=u,oi.elements[2]*=u,oi.elements[4]*=f,oi.elements[5]*=f,oi.elements[6]*=f,oi.elements[8]*=c,oi.elements[9]*=c,oi.elements[10]*=c,n.setFromRotationMatrix(oi),i.x=s,i.y=a,i.z=l,this}makePerspective(e,n,i,r,o,s,a=Ai,l=!1){const u=this.elements,f=2*o/(n-e),c=2*o/(i-r),d=(n+e)/(n-e),h=(i+r)/(i-r);let m,v;if(l)m=o/(s-o),v=s*o/(s-o);else if(a===Ai)m=-(s+o)/(s-o),v=-2*s*o/(s-o);else if(a===Fu)m=-s/(s-o),v=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=c,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,o,s,a=Ai,l=!1){const u=this.elements,f=2/(n-e),c=2/(i-r),d=-(n+e)/(n-e),h=-(i+r)/(i-r);let m,v;if(l)m=1/(s-o),v=s/(s-o);else if(a===Ai)m=-2/(s-o),v=-(s+o)/(s-o);else if(a===Fu)m=-1/(s-o),v=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=c,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};zu.prototype.isMatrix4=!0;let Vt=zu;const Co=new I,oi=new Vt,x3=new I(0,0,0),_3=new I(1,1,1),hr=new I,pl=new I,Dn=new I,O0=new Vt,B0=new Ts;class xo{constructor(e=0,n=0,i=0,r=xo.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],u=r[5],f=r[9],c=r[2],d=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,h),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-c,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,h),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return O0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return B0.setFromEuler(this),this.setFromQuaternion(B0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xo.DEFAULT_ORDER="XYZ";class hS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let v3=0;const z0=new I,Ro=new Ts,Bi=new Vt,ml=new I,Os=new I,y3=new I,S3=new Ts,H0=new I(1,0,0),V0=new I(0,1,0),G0=new I(0,0,1),W0={type:"added"},M3={type:"removed"},Po={type:"childadded",child:null},hf={type:"childremoved",child:null};class Pn extends So{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v3++}),this.uuid=Ba(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pn.DEFAULT_UP.clone();const e=new I,n=new xo,i=new Ts,r=new I(1,1,1);function o(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Oe}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ro.setFromAxisAngle(e,n),this.quaternion.multiply(Ro),this}rotateOnWorldAxis(e,n){return Ro.setFromAxisAngle(e,n),this.quaternion.premultiply(Ro),this}rotateX(e){return this.rotateOnAxis(H0,e)}rotateY(e){return this.rotateOnAxis(V0,e)}rotateZ(e){return this.rotateOnAxis(G0,e)}translateOnAxis(e,n){return z0.copy(e).applyQuaternion(this.quaternion),this.position.add(z0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(H0,e)}translateY(e){return this.translateOnAxis(V0,e)}translateZ(e){return this.translateOnAxis(G0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ml.copy(e):ml.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Os,ml,this.up):Bi.lookAt(ml,Os,this.up),this.quaternion.setFromRotationMatrix(Bi),r&&(Bi.extractRotation(r.matrixWorld),Ro.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ro.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(W0),Po.child=e,this.dispatchEvent(Po),Po.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(M3),hf.child=e,this.dispatchEvent(hf),hf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(W0),Po.child=e,this.dispatchEvent(Po),Po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,y3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,S3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=n-o[0]*n-o[4]*i-o[8]*r,o[13]+=i-o[1]*n-o[5]*i-o[9]*r,o[14]+=r-o[2]*n-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const c=l[u];o(e.shapes,c)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(o(e.animations,l))}}if(n){const a=s(e.geometries),l=s(e.materials),u=s(e.textures),f=s(e.images),c=s(e.shapes),d=s(e.skeletons),h=s(e.animations),m=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Pn.DEFAULT_UP=new I(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jo extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const E3={type:"move"};class pf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,o=null,s=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){s=!0;for(const v of e.hand.values()){const x=n.getJointPose(v,i),p=this._getHandJoint(u,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const f=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],d=f.position.distanceTo(c.position),h=.02,m=.005;u.inputState.pinching&&d>h+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=n.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E3)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Jo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const pS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},gl={h:0,s:0,l:0};function mf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class at{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Ke.workingColorSpace){return this.r=e,this.g=n,this.b=i,Ke.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Ke.workingColorSpace){if(e=c3(e,1),n=Ze(n,0,1),i=Ze(i,0,1),n===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+n):i+n-i*n,s=2*i-o;this.r=mf(s,o,e+1/3),this.g=mf(s,o,e),this.b=mf(s,o,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,n=$n){function i(o){o!==void 0&&parseFloat(o)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:De("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(o,16),n);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=$n){const i=pS[e.toLowerCase()];return i!==void 0?this.setHex(i,n):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return Ke.workingToColorSpace(un.copy(this),e),Math.round(Ze(un.r*255,0,255))*65536+Math.round(Ze(un.g*255,0,255))*256+Math.round(Ze(un.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ke.workingColorSpace){Ke.workingToColorSpace(un.copy(this),n);const i=un.r,r=un.g,o=un.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let l,u;const f=(a+s)/2;if(a===s)l=0,u=0;else{const c=s-a;switch(u=f<=.5?c/(s+a):c/(2-s-a),s){case i:l=(r-o)/c+(r<o?6:0);break;case r:l=(o-i)/c+2;break;case o:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=Ke.workingColorSpace){return Ke.workingToColorSpace(un.copy(this),n),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=$n){Ke.workingToColorSpace(un.copy(this),e);const n=un.r,i=un.g,r=un.b;return e!==$n?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+n,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(pr),e.getHSL(gl);const i=lf(pr.h,gl.h,n),r=lf(pr.s,gl.s,n),o=lf(pr.l,gl.l,n);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new at;at.NAMES=pS;class w3 extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xo,this.environmentIntensity=1,this.environmentRotation=new xo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const si=new I,zi=new I,gf=new I,Hi=new I,Lo=new I,Io=new I,X0=new I,xf=new I,_f=new I,vf=new I,yf=new Ot,Sf=new Ot,Mf=new Ot;class fi{constructor(e=new I,n=new I,i=new I){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),si.subVectors(e,n),r.cross(si);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,n,i,r,o){si.subVectors(r,n),zi.subVectors(i,n),gf.subVectors(e,n);const s=si.dot(si),a=si.dot(zi),l=si.dot(gf),u=zi.dot(zi),f=zi.dot(gf),c=s*u-a*a;if(c===0)return o.set(0,0,0),null;const d=1/c,h=(u*l-a*f)*d,m=(s*f-a*l)*d;return o.set(1-h-m,m,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,n,i,r,o,s,a,l){return this.getBarycoord(e,n,i,r,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Hi.x),l.addScaledVector(s,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,n,i,r,o,s){return yf.setScalar(0),Sf.setScalar(0),Mf.setScalar(0),yf.fromBufferAttribute(e,n),Sf.fromBufferAttribute(e,i),Mf.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(yf,o.x),s.addScaledVector(Sf,o.y),s.addScaledVector(Mf,o.z),s}static isFrontFacing(e,n,i,r){return si.subVectors(i,n),zi.subVectors(e,n),si.cross(zi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),si.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,o){return fi.getInterpolation(e,this.a,this.b,this.c,n,i,r,o)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,o=this.c;let s,a;Lo.subVectors(r,i),Io.subVectors(o,i),xf.subVectors(e,i);const l=Lo.dot(xf),u=Io.dot(xf);if(l<=0&&u<=0)return n.copy(i);_f.subVectors(e,r);const f=Lo.dot(_f),c=Io.dot(_f);if(f>=0&&c<=f)return n.copy(r);const d=l*c-f*u;if(d<=0&&l>=0&&f<=0)return s=l/(l-f),n.copy(i).addScaledVector(Lo,s);vf.subVectors(e,o);const h=Lo.dot(vf),m=Io.dot(vf);if(m>=0&&h<=m)return n.copy(o);const v=h*u-l*m;if(v<=0&&u>=0&&m<=0)return a=u/(u-m),n.copy(i).addScaledVector(Io,a);const x=f*m-h*c;if(x<=0&&c-f>=0&&h-m>=0)return X0.subVectors(o,r),a=(c-f)/(c-f+(h-m)),n.copy(r).addScaledVector(X0,a);const p=1/(x+v+d);return s=v*p,a=d*p,n.copy(i).addScaledVector(Lo,s).addScaledVector(Io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class za{constructor(e=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ai.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ai.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ai.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(n===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,ai):ai.fromBufferAttribute(o,s),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xl.copy(i.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),_l.subVectors(this.max,Bs),ko.subVectors(e.a,Bs),Do.subVectors(e.b,Bs),No.subVectors(e.c,Bs),mr.subVectors(Do,ko),gr.subVectors(No,Do),Wr.subVectors(ko,No);let n=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Wr.z,Wr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Wr.z,0,-Wr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Wr.y,Wr.x,0];return!Ef(n,ko,Do,No,_l)||(n=[1,0,0,0,1,0,0,0,1],!Ef(n,ko,Do,No,_l))?!1:(vl.crossVectors(mr,gr),n=[vl.x,vl.y,vl.z],Ef(n,ko,Do,No,_l))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vi=[new I,new I,new I,new I,new I,new I,new I,new I],ai=new I,xl=new za,ko=new I,Do=new I,No=new I,mr=new I,gr=new I,Wr=new I,Bs=new I,_l=new I,vl=new I,Xr=new I;function Ef(t,e,n,i,r){for(let o=0,s=t.length-3;o<=s;o+=3){Xr.fromArray(t,o);const a=r.x*Math.abs(Xr.x)+r.y*Math.abs(Xr.y)+r.z*Math.abs(Xr.z),l=e.dot(Xr),u=n.dot(Xr),f=i.dot(Xr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const Bt=new I,yl=new ht;let T3=0;class Ii extends So{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T3++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=L0,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)yl.fromBufferAttribute(this,n),yl.applyMatrix3(e),this.setXY(n,yl.x,yl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix3(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix4(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyNormalMatrix(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.transformDirection(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Us(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Mn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Us(n,this.array)),n}setX(e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Us(n,this.array)),n}setY(e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Us(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Us(n,this.array)),n}setW(e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array),r=Mn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,o){return e*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array),r=Mn(r,this.array),o=Mn(o,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==L0&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class mS extends Ii{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class gS extends Ii{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ln extends Ii{constructor(e,n,i){super(new Float32Array(e),n,i)}}const b3=new za,zs=new I,wf=new I;class cc{constructor(e=new I,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):b3.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);const n=zs.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(zs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(wf)),this.expandByPoint(zs.copy(e.center).sub(wf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let A3=0;const qn=new Vt,Tf=new Pn,Fo=new I,Nn=new za,Hs=new za,Yt=new I;class Gt extends So{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A3++}),this.uuid=Ba(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(s3(e)?gS:mS)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Oe().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,n,i){return qn.makeTranslation(e,n,i),this.applyMatrix4(qn),this}scale(e,n,i){return qn.makeScale(e,n,i),this.applyMatrix4(qn),this}lookAt(e){return Tf.lookAt(e),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ln(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const o=e[r];n.setXYZ(r,o.x,o.y,o.z||0)}e.length>n.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new za);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const o=n[i];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),n)for(let o=0,s=n.length;o<s;o++){const a=n[o];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Nn.min,Hs.min),Nn.expandByPoint(Yt),Yt.addVectors(Nn.max,Hs.max),Nn.expandByPoint(Yt)):(Nn.expandByPoint(Hs.min),Nn.expandByPoint(Hs.max))}Nn.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)Yt.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(Yt));if(n)for(let o=0,s=n.length;o<s;o++){const a=n[o],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)Yt.fromBufferAttribute(a,u),l&&(Fo.fromBufferAttribute(e,u),Yt.add(Fo)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ii(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new I,l[S]=new I;const u=new I,f=new I,c=new I,d=new ht,h=new ht,m=new ht,v=new I,x=new I;function p(S,P,T){u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,P),c.fromBufferAttribute(i,T),d.fromBufferAttribute(o,S),h.fromBufferAttribute(o,P),m.fromBufferAttribute(o,T),f.sub(u),c.sub(u),h.sub(d),m.sub(d);const L=1/(h.x*m.y-m.x*h.y);isFinite(L)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(c,-h.y).multiplyScalar(L),x.copy(c).multiplyScalar(h.x).addScaledVector(f,-m.x).multiplyScalar(L),a[S].add(v),a[P].add(v),a[T].add(v),l[S].add(x),l[P].add(x),l[T].add(x))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let S=0,P=g.length;S<P;++S){const T=g[S],L=T.start,D=T.count;for(let V=L,$=L+D;V<$;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const _=new I,w=new I,C=new I,M=new I;function R(S){C.fromBufferAttribute(r,S),M.copy(C);const P=a[S];_.copy(P),_.sub(C.multiplyScalar(C.dot(P))).normalize(),w.crossVectors(M,P);const L=w.dot(l[S])<0?-1:1;s.setXYZW(S,_.x,_.y,_.z,L)}for(let S=0,P=g.length;S<P;++S){const T=g[S],L=T.start,D=T.count;for(let V=L,$=L+D;V<$;V+=3)R(e.getX(V+0)),R(e.getX(V+1)),R(e.getX(V+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ii(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const r=new I,o=new I,s=new I,a=new I,l=new I,u=new I,f=new I,c=new I;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);r.fromBufferAttribute(n,m),o.fromBufferAttribute(n,v),s.fromBufferAttribute(n,x),f.subVectors(s,o),c.subVectors(r,o),f.cross(c),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,x),a.add(f),l.add(f),u.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,h=n.count;d<h;d+=3)r.fromBufferAttribute(n,d+0),o.fromBufferAttribute(n,d+1),s.fromBufferAttribute(n,d+2),f.subVectors(s,o),c.subVectors(r,o),f.cross(c),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Yt.fromBufferAttribute(e,n),Yt.normalize(),e.setXYZ(n,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){const u=a.array,f=a.itemSize,c=a.normalized,d=new u.constructor(l.length*f);let h=0,m=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*f;for(let p=0;p<f;p++)d[m++]=u[h++]}return new Ii(d,f,c)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Gt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let f=0,c=u.length;f<c;f++){const d=u[f],h=e(d,i);l.push(h)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const u=s[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let c=0,d=u.length;c<d;c++){const h=u[c];f.push(h.toJSON(e.data))}f.length>0&&(r[l]=f,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const o=e.morphAttributes;for(const u in o){const f=[],c=o[u];for(let d=0,h=c.length;d<h;d++)f.push(c[d].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let u=0,f=s.length;u<f;u++){const c=s[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let C3=0;class Ha extends So{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C3++}),this.uuid=Ba(),this.name="",this.type="Material",this.blending=ss,this.side=Ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gd,this.blendDst=Wd,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=P0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){De(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){De(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==Ur&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gd&&(i.blendSrc=this.blendSrc),this.blendDst!==Wd&&(i.blendDst=this.blendDst),this.blendEquation!==Qr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==P0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const l=o[a];delete l.metadata,s.push(l)}return s}if(n){const o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gi=new I,bf=new I,Sl=new I,xr=new I,Af=new I,Ml=new I,Cf=new I;class xS{constructor(e=new I,n=new I(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Gi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,n),Gi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){bf.copy(e).add(n).multiplyScalar(.5),Sl.copy(n).sub(e).normalize(),xr.copy(this.origin).sub(bf);const o=e.distanceTo(n)*.5,s=-this.direction.dot(Sl),a=xr.dot(this.direction),l=-xr.dot(Sl),u=xr.lengthSq(),f=Math.abs(1-s*s);let c,d,h,m;if(f>0)if(c=s*l-a,d=s*a-l,m=o*f,c>=0)if(d>=-m)if(d<=m){const v=1/f;c*=v,d*=v,h=c*(c+s*d+2*a)+d*(s*c+d+2*l)+u}else d=o,c=Math.max(0,-(s*d+a)),h=-c*c+d*(d+2*l)+u;else d=-o,c=Math.max(0,-(s*d+a)),h=-c*c+d*(d+2*l)+u;else d<=-m?(c=Math.max(0,-(-s*o+a)),d=c>0?-o:Math.min(Math.max(-o,-l),o),h=-c*c+d*(d+2*l)+u):d<=m?(c=0,d=Math.min(Math.max(-o,-l),o),h=d*(d+2*l)+u):(c=Math.max(0,-(s*o+a)),d=c>0?o:Math.min(Math.max(-o,-l),o),h=-c*c+d*(d+2*l)+u);else d=s>0?-o:o,c=Math.max(0,-(s*d+a)),h=-c*c+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(bf).addScaledVector(Sl,d),h}intersectSphere(e,n){Gi.subVectors(e.center,this.origin);const i=Gi.dot(this.direction),r=Gi.dot(Gi)-i*i,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,o,s,a,l;const u=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),f>=0?(o=(e.min.y-d.y)*f,s=(e.max.y-d.y)*f):(o=(e.max.y-d.y)*f,s=(e.min.y-d.y)*f),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),c>=0?(a=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(a=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,n,i,r,o){Af.subVectors(n,e),Ml.subVectors(i,e),Cf.crossVectors(Af,Ml);let s=this.direction.dot(Cf),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;xr.subVectors(this.origin,e);const l=a*this.direction.dot(Ml.crossVectors(xr,Ml));if(l<0)return null;const u=a*this.direction.dot(Af.cross(xr));if(u<0||l+u>s)return null;const f=-a*xr.dot(Cf);return f<0?null:this.at(f/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sm extends Ha{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xo,this.combine=Yy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const j0=new Vt,jr=new xS,El=new cc,q0=new I,wl=new I,Tl=new I,bl=new I,Rf=new I,Al=new I,$0=new I,Cl=new I;class Di extends Pn{constructor(e=new Gt,n=new sm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){Al.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const f=a[l],c=o[l];f!==0&&(Rf.fromBufferAttribute(c,e),s?Al.addScaledVector(Rf,f):Al.addScaledVector(Rf.sub(n),f))}n.add(Al)}return n}raycast(e,n){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(o),jr.copy(e.ray).recast(e.near),!(El.containsPoint(jr.origin)===!1&&(jr.intersectSphere(El,q0)===null||jr.origin.distanceToSquared(q0)>(e.far-e.near)**2))&&(j0.copy(o).invert(),jr.copy(e.ray).applyMatrix4(j0),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,jr)))}_computeIntersections(e,n,i){let r;const o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,f=o.attributes.uv1,c=o.attributes.normal,d=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){const x=d[m],p=s[x.materialIndex],g=Math.max(x.start,h.start),_=Math.min(a.count,Math.min(x.start+x.count,h.start+h.count));for(let w=g,C=_;w<C;w+=3){const M=a.getX(w),R=a.getX(w+1),S=a.getX(w+2);r=Rl(this,p,e,i,u,f,c,M,R,S),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let x=m,p=v;x<p;x+=3){const g=a.getX(x),_=a.getX(x+1),w=a.getX(x+2);r=Rl(this,s,e,i,u,f,c,g,_,w),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){const x=d[m],p=s[x.materialIndex],g=Math.max(x.start,h.start),_=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let w=g,C=_;w<C;w+=3){const M=w,R=w+1,S=w+2;r=Rl(this,p,e,i,u,f,c,M,R,S),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let x=m,p=v;x<p;x+=3){const g=x,_=x+1,w=x+2;r=Rl(this,s,e,i,u,f,c,g,_,w),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}}}function R3(t,e,n,i,r,o,s,a){let l;if(e.side===Rn?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===Ur,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Cl);return u<n.near||u>n.far?null:{distance:u,point:Cl.clone(),object:t}}function Rl(t,e,n,i,r,o,s,a,l,u){t.getVertexPosition(a,wl),t.getVertexPosition(l,Tl),t.getVertexPosition(u,bl);const f=R3(t,e,n,i,wl,Tl,bl,$0);if(f){const c=new I;fi.getBarycoord($0,wl,Tl,bl,c),r&&(f.uv=fi.getInterpolatedAttribute(r,a,l,u,c,new ht)),o&&(f.uv1=fi.getInterpolatedAttribute(o,a,l,u,c,new ht)),s&&(f.normal=fi.getInterpolatedAttribute(s,a,l,u,c,new I),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new I,materialIndex:0};fi.getNormal(wl,Tl,bl,d.normal),f.face=d,f.barycoord=c}return f}class P3 extends vn{constructor(e=null,n=1,i=1,r,o,s,a,l,u=Jt,f=Jt,c,d){super(null,s,a,l,u,f,r,o,c,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Pf=new I,L3=new I,I3=new Oe;class Kr{constructor(e=new I(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Pf.subVectors(i,n).cross(L3.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Pf),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(s<0||s>1)?null:n.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||I3.getNormalMatrix(e),r=this.coplanarPoint(Pf).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qr=new cc,k3=new ht(.5,.5),Pl=new I;class _S{constructor(e=new Kr,n=new Kr,i=new Kr,r=new Kr,o=new Kr,s=new Kr){this.planes=[e,n,i,r,o,s]}set(e,n,i,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ai,i=!1){const r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],u=o[3],f=o[4],c=o[5],d=o[6],h=o[7],m=o[8],v=o[9],x=o[10],p=o[11],g=o[12],_=o[13],w=o[14],C=o[15];if(r[0].setComponents(u-s,h-f,p-m,C-g).normalize(),r[1].setComponents(u+s,h+f,p+m,C+g).normalize(),r[2].setComponents(u+a,h+c,p+v,C+_).normalize(),r[3].setComponents(u-a,h-c,p-v,C-_).normalize(),i)r[4].setComponents(l,d,x,w).normalize(),r[5].setComponents(u-l,h-d,p-x,C-w).normalize();else if(r[4].setComponents(u-l,h-d,p-x,C-w).normalize(),n===Ai)r[5].setComponents(u+l,h+d,p+x,C+w).normalize();else if(n===Fu)r[5].setComponents(l,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){qr.center.set(0,0,0);const n=k3.distanceTo(e.center);return qr.radius=.7071067811865476+n,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Pl.x=r.normal.x>0?e.max.x:e.min.x,Pl.y=r.normal.y>0?e.max.y:e.min.y,Pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ni extends Ha{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ou=new I,Bu=new I,Y0=new Vt,Vs=new xS,Ll=new cc,Lf=new I,K0=new I;class or extends Pn{constructor(e=new Gt,n=new Ni){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,o=n.count;r<o;r++)Ou.fromBufferAttribute(n,r-1),Bu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Ou.distanceTo(Bu);e.setAttribute("lineDistance",new Ln(i,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(r),Ll.radius+=o,e.ray.intersectsSphere(Ll)===!1)return;Y0.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(Y0);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){const h=Math.max(0,s.start),m=Math.min(f.count,s.start+s.count);for(let v=h,x=m-1;v<x;v+=u){const p=f.getX(v),g=f.getX(v+1),_=Il(this,e,Vs,l,p,g,v);_&&n.push(_)}if(this.isLineLoop){const v=f.getX(m-1),x=f.getX(h),p=Il(this,e,Vs,l,v,x,m-1);p&&n.push(p)}}else{const h=Math.max(0,s.start),m=Math.min(d.count,s.start+s.count);for(let v=h,x=m-1;v<x;v+=u){const p=Il(this,e,Vs,l,v,v+1,v);p&&n.push(p)}if(this.isLineLoop){const v=Il(this,e,Vs,l,m-1,h,m-1);v&&n.push(v)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Il(t,e,n,i,r,o,s){const a=t.geometry.attributes.position;if(Ou.fromBufferAttribute(a,r),Bu.fromBufferAttribute(a,o),n.distanceSqToSegment(Ou,Bu,Lf,K0)>i)return;Lf.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(Lf);if(!(u<e.near||u>e.far))return{distance:u,point:K0.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}const Z0=new I,Q0=new I;class D3 extends or{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,o=n.count;r<o;r+=2)Z0.fromBufferAttribute(n,r),Q0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Z0.distanceTo(Q0);e.setAttribute("lineDistance",new Ln(i,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vS extends vn{constructor(e=[],n=mo,i,r,o,s,a,l,u,f){super(e,n,i,r,o,s,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _s extends vn{constructor(e,n,i=ki,r,o,s,a=Jt,l=Jt,u,f=rr,c=1){if(f!==rr&&f!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:c};super(d,r,o,s,a,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new om(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class N3 extends _s{constructor(e,n=ki,i=mo,r,o,s=Jt,a=Jt,l,u=rr){const f={width:e,height:e,depth:1},c=[f,f,f,f,f,f];super(e,e,n,i,r,o,s,a,l,u),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class yS extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Va extends Gt{constructor(e=1,n=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const l=[],u=[],f=[],c=[];let d=0,h=0;m("z","y","x",-1,-1,i,n,e,s,o,0),m("z","y","x",1,-1,i,n,-e,s,o,1),m("x","z","y",1,1,e,i,n,r,s,2),m("x","z","y",1,-1,e,i,-n,r,s,3),m("x","y","z",1,-1,e,n,i,r,o,4),m("x","y","z",-1,-1,e,n,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new Ln(u,3)),this.setAttribute("normal",new Ln(f,3)),this.setAttribute("uv",new Ln(c,2));function m(v,x,p,g,_,w,C,M,R,S,P){const T=w/R,L=C/S,D=w/2,V=C/2,$=M/2,N=R+1,G=S+1;let z=0,H=0;const Y=new I;for(let A=0;A<G;A++){const re=A*L-V;for(let fe=0;fe<N;fe++){const k=fe*T-D;Y[v]=k*g,Y[x]=re*_,Y[p]=$,u.push(Y.x,Y.y,Y.z),Y[v]=0,Y[x]=0,Y[p]=M>0?1:-1,f.push(Y.x,Y.y,Y.z),c.push(fe/R),c.push(1-A/S),z+=1}}for(let A=0;A<S;A++)for(let re=0;re<R;re++){const fe=d+re+N*A,k=d+re+N*(A+1),Ne=d+(re+1)+N*(A+1),Pe=d+(re+1)+N*A;l.push(fe,k,Pe),l.push(k,Ne,Pe),H+=6}a.addGroup(h,H,P),h+=H,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class fc extends Gt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const o=e/2,s=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,f=l+1,c=e/a,d=n/l,h=[],m=[],v=[],x=[];for(let p=0;p<f;p++){const g=p*d-s;for(let _=0;_<u;_++){const w=_*c-o;m.push(w,-g,0),v.push(0,0,1),x.push(_/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<a;g++){const _=g+u*p,w=g+u*(p+1),C=g+1+u*(p+1),M=g+1+u*p;h.push(_,w,M),h.push(w,C,M)}this.setIndex(h),this.setAttribute("position",new Ln(m,3)),this.setAttribute("normal",new Ln(v,3)),this.setAttribute("uv",new Ln(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fc(e.width,e.height,e.widthSegments,e.heightSegments)}}class am extends Gt{constructor(e=1,n=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(s+a,Math.PI);let u=0;const f=[],c=new I,d=new I,h=[],m=[],v=[],x=[];for(let p=0;p<=i;p++){const g=[],_=p/i;let w=0;p===0&&s===0?w=.5/n:p===i&&l===Math.PI&&(w=-.5/n);for(let C=0;C<=n;C++){const M=C/n;c.x=-e*Math.cos(r+M*o)*Math.sin(s+_*a),c.y=e*Math.cos(s+_*a),c.z=e*Math.sin(r+M*o)*Math.sin(s+_*a),m.push(c.x,c.y,c.z),d.copy(c).normalize(),v.push(d.x,d.y,d.z),x.push(M+w,1-_),g.push(u++)}f.push(g)}for(let p=0;p<i;p++)for(let g=0;g<n;g++){const _=f[p][g+1],w=f[p][g],C=f[p+1][g],M=f[p+1][g+1];(p!==0||s>0)&&h.push(_,w,M),(p!==i-1||l<Math.PI)&&h.push(w,C,M)}this.setIndex(h),this.setAttribute("position",new Ln(m,3)),this.setAttribute("normal",new Ln(v,3)),this.setAttribute("uv",new Ln(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new am(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function vs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(J0(r))r.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(J0(r[0])){const o=[];for(let s=0,a=r.length;s<a;s++)o[s]=r[s].clone();e[n][i]=o}else e[n][i]=r.slice();else e[n][i]=r}}return e}function mn(t){const e={};for(let n=0;n<t.length;n++){const i=vs(t[n]);for(const r in i)e[r]=i[r]}return e}function J0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function F3(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function SS(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const U3={clone:vs,merge:mn};var O3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fi extends Ha{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O3,this.fragmentShader=B3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=F3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class z3 extends Fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class H3 extends Ha{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=QR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class V3 extends Ha{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kl=new I,Dl=new Ts,yi=new I;class MS extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kl,Dl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Dl,yi.set(1,1,1)).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorld.decompose(kl,Dl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Dl,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _r=new I,ex=new ht,tx=new ht;class Qn extends MS{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Lh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(af*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lh*2*Math.atan(Math.tan(af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,n){return this.getViewBounds(e,ex,tx),n.subVectors(tx,ex)}setViewOffset(e,n,i,r,o,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(af*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,u=s.fullHeight;o+=s.offsetX*r/l,n-=s.offsetY*i/u,r*=s.width/l,i*=s.height/u}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class ES extends MS{constructor(e=-1,n=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,s=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,s=o+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Uo=-90,Oo=1;class G3 extends Pn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Qn(Uo,Oo,e,n);r.layers=this.layers,this.add(r);const o=new Qn(Uo,Oo,e,n);o.layers=this.layers,this.add(o);const s=new Qn(Uo,Oo,e,n);s.layers=this.layers,this.add(s);const a=new Qn(Uo,Oo,e,n);a.layers=this.layers,this.add(a);const l=new Qn(Uo,Oo,e,n);l.layers=this.layers,this.add(l);const u=new Qn(Uo,Oo,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,o,s,a,l]=n;for(const u of n)this.remove(u);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fu)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,l,u,f]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(c,d,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class W3 extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class X3{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,De("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}const dm=class dm{constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){const o=this.elements;return o[0]=e,o[2]=n,o[1]=i,o[3]=r,this}};dm.prototype.isMatrix2=!0;let nx=dm;function ix(t,e,n,i){const r=j3(i);switch(n){case lS:return t*e;case cS:return t*e/r.components*r.byteLength;case em:return t*e/r.components*r.byteLength;case go:return t*e*2/r.components*r.byteLength;case tm:return t*e*2/r.components*r.byteLength;case uS:return t*e*3/r.components*r.byteLength;case di:return t*e*4/r.components*r.byteLength;case nm:return t*e*4/r.components*r.byteLength;case Ql:case Jl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case eu:case tu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(t,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(t,8)*Math.max(e,8)/2;case rh:case oh:case ah:case lh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case sh:case Iu:case uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case hh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case ph:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case mh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case xh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case _h:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case vh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case wh:case Th:case bh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ah:case Ch:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ku:case Rh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function j3(t){switch(t){case Jn:case rS:return{byteLength:1,components:1};case Ca:case oS:case ir:return{byteLength:2,components:1};case Qp:case Jp:return{byteLength:2,components:4};case ki:case Zp:case bi:return{byteLength:4,components:1};case sS:case aS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kp}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wS(){let t=null,e=!1,n=null,i=null;function r(o,s){n(o,s),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){n=o},setContext:function(o){t=o}}}function q3(t){const e=new WeakMap;function n(a,l){const u=a.array,f=a.usage,c=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,f),a.onUploadCallback();let h;if(u instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=t.SHORT;else if(u instanceof Uint32Array)h=t.UNSIGNED_INT;else if(u instanceof Int32Array)h=t.INT;else if(u instanceof Int8Array)h=t.BYTE;else if(u instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function i(a,l,u){const f=l.array,c=l.updateRanges;if(t.bindBuffer(u,a),c.length===0)t.bufferSubData(u,0,f);else{c.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<c.length;h++){const m=c[d],v=c[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,c[d]=v)}c.length=d+1;for(let h=0,m=c.length;h<m;h++){const v=c[h];t.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:o,update:s}}var $3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y3=`#ifdef USE_ALPHAHASH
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
#endif`,K3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eP=`#ifdef USE_AOMAP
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
#endif`,tP=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nP=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,iP=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rP=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oP=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sP=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aP=`#ifdef USE_IRIDESCENCE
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
#endif`,lP=`#ifdef USE_BUMPMAP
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
#endif`,uP=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dP=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xP=`#define PI 3.141592653589793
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
} // validated`,_P=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vP=`vec3 transformedNormal = objectNormal;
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
#endif`,yP=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,SP=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MP=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,EP=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wP="gl_FragColor = linearToOutputTexel( gl_FragColor );",TP=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bP=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,AP=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,CP=`#ifdef USE_ENVMAP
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
#endif`,RP=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PP=`#ifdef USE_ENVMAP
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
#endif`,LP=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IP=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kP=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DP=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,NP=`#ifdef USE_GRADIENTMAP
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
}`,FP=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UP=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BP=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,zP=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,HP=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GP=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XP=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,jP=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qP=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$P=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,YP=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KP=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ZP=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QP=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JP=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eL=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tL=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nL=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iL=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rL=`#if defined( USE_POINTS_UV )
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
#endif`,oL=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sL=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aL=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lL=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uL=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cL=`#ifdef USE_MORPHTARGETS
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
#endif`,fL=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dL=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hL=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pL=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mL=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gL=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xL=`#ifdef USE_NORMALMAP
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
#endif`,_L=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vL=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yL=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,SL=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ML=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EL=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,wL=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TL=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bL=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AL=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CL=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RL=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PL=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,LL=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IL=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,kL=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,DL=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NL=`#ifdef USE_SKINNING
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
#endif`,FL=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UL=`#ifdef USE_SKINNING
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
#endif`,OL=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BL=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zL=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HL=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VL=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,GL=`#ifdef USE_TRANSMISSION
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
#endif`,WL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qL=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $L=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YL=`uniform sampler2D t2D;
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
}`,KL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZL=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JL=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eI=`#include <common>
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
}`,tI=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nI=`#define DISTANCE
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
}`,iI=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,rI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sI=`uniform float scale;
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
}`,aI=`uniform vec3 diffuse;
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
}`,lI=`#include <common>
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
}`,uI=`uniform vec3 diffuse;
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
}`,cI=`#define LAMBERT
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
}`,fI=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,dI=`#define MATCAP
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
}`,hI=`#define MATCAP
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
}`,pI=`#define NORMAL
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
}`,mI=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gI=`#define PHONG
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
}`,xI=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,_I=`#define STANDARD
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
}`,vI=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,yI=`#define TOON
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
}`,SI=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,MI=`uniform float size;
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
}`,EI=`uniform vec3 diffuse;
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
}`,wI=`#include <common>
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
}`,TI=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,bI=`uniform float rotation;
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
}`,AI=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:$3,alphahash_pars_fragment:Y3,alphamap_fragment:K3,alphamap_pars_fragment:Z3,alphatest_fragment:Q3,alphatest_pars_fragment:J3,aomap_fragment:eP,aomap_pars_fragment:tP,batching_pars_vertex:nP,batching_vertex:iP,begin_vertex:rP,beginnormal_vertex:oP,bsdfs:sP,iridescence_fragment:aP,bumpmap_pars_fragment:lP,clipping_planes_fragment:uP,clipping_planes_pars_fragment:cP,clipping_planes_pars_vertex:fP,clipping_planes_vertex:dP,color_fragment:hP,color_pars_fragment:pP,color_pars_vertex:mP,color_vertex:gP,common:xP,cube_uv_reflection_fragment:_P,defaultnormal_vertex:vP,displacementmap_pars_vertex:yP,displacementmap_vertex:SP,emissivemap_fragment:MP,emissivemap_pars_fragment:EP,colorspace_fragment:wP,colorspace_pars_fragment:TP,envmap_fragment:bP,envmap_common_pars_fragment:AP,envmap_pars_fragment:CP,envmap_pars_vertex:RP,envmap_physical_pars_fragment:zP,envmap_vertex:PP,fog_vertex:LP,fog_pars_vertex:IP,fog_fragment:kP,fog_pars_fragment:DP,gradientmap_pars_fragment:NP,lightmap_pars_fragment:FP,lights_lambert_fragment:UP,lights_lambert_pars_fragment:OP,lights_pars_begin:BP,lights_toon_fragment:HP,lights_toon_pars_fragment:VP,lights_phong_fragment:GP,lights_phong_pars_fragment:WP,lights_physical_fragment:XP,lights_physical_pars_fragment:jP,lights_fragment_begin:qP,lights_fragment_maps:$P,lights_fragment_end:YP,lightprobes_pars_fragment:KP,logdepthbuf_fragment:ZP,logdepthbuf_pars_fragment:QP,logdepthbuf_pars_vertex:JP,logdepthbuf_vertex:eL,map_fragment:tL,map_pars_fragment:nL,map_particle_fragment:iL,map_particle_pars_fragment:rL,metalnessmap_fragment:oL,metalnessmap_pars_fragment:sL,morphinstance_vertex:aL,morphcolor_vertex:lL,morphnormal_vertex:uL,morphtarget_pars_vertex:cL,morphtarget_vertex:fL,normal_fragment_begin:dL,normal_fragment_maps:hL,normal_pars_fragment:pL,normal_pars_vertex:mL,normal_vertex:gL,normalmap_pars_fragment:xL,clearcoat_normal_fragment_begin:_L,clearcoat_normal_fragment_maps:vL,clearcoat_pars_fragment:yL,iridescence_pars_fragment:SL,opaque_fragment:ML,packing:EL,premultiplied_alpha_fragment:wL,project_vertex:TL,dithering_fragment:bL,dithering_pars_fragment:AL,roughnessmap_fragment:CL,roughnessmap_pars_fragment:RL,shadowmap_pars_fragment:PL,shadowmap_pars_vertex:LL,shadowmap_vertex:IL,shadowmask_pars_fragment:kL,skinbase_vertex:DL,skinning_pars_vertex:NL,skinning_vertex:FL,skinnormal_vertex:UL,specularmap_fragment:OL,specularmap_pars_fragment:BL,tonemapping_fragment:zL,tonemapping_pars_fragment:HL,transmission_fragment:VL,transmission_pars_fragment:GL,uv_pars_fragment:WL,uv_pars_vertex:XL,uv_vertex:jL,worldpos_vertex:qL,background_vert:$L,background_frag:YL,backgroundCube_vert:KL,backgroundCube_frag:ZL,cube_vert:QL,cube_frag:JL,depth_vert:eI,depth_frag:tI,distance_vert:nI,distance_frag:iI,equirect_vert:rI,equirect_frag:oI,linedashed_vert:sI,linedashed_frag:aI,meshbasic_vert:lI,meshbasic_frag:uI,meshlambert_vert:cI,meshlambert_frag:fI,meshmatcap_vert:dI,meshmatcap_frag:hI,meshnormal_vert:pI,meshnormal_frag:mI,meshphong_vert:gI,meshphong_frag:xI,meshphysical_vert:_I,meshphysical_frag:vI,meshtoon_vert:yI,meshtoon_frag:SI,points_vert:MI,points_frag:EI,shadow_vert:wI,shadow_frag:TI,sprite_vert:bI,sprite_frag:AI},_e={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},wi={basic:{uniforms:mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:mn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:mn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new at(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:mn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:mn([_e.points,_e.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:mn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:mn([_e.common,_e.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:mn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:mn([_e.sprite,_e.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:mn([_e.common,_e.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:mn([_e.lights,_e.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};wi.physical={uniforms:mn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Nl={r:0,b:0,g:0},CI=new Vt,TS=new Oe;TS.set(-1,0,0,0,1,0,0,0,1);function RI(t,e,n,i,r,o){const s=new at(0);let a=r===!0?0:1,l,u,f=null,c=0,d=null;function h(g){let _=g.isScene===!0?g.background:null;if(_&&_.isTexture){const w=g.backgroundBlurriness>0;_=e.get(_,w)}return _}function m(g){let _=!1;const w=h(g);w===null?x(s,a):w&&w.isColor&&(x(w,1),_=!0);const C=t.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(t.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(g,_){const w=h(_);w&&(w.isCubeTexture||w.mapping===uc)?(u===void 0&&(u=new Di(new Va(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:vs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=w,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(CI.makeRotationFromEuler(_.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(TS),u.material.toneMapped=Ke.getTransfer(w.colorSpace)!==st,(f!==w||c!==w.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,f=w,c=w.version,d=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Di(new fc(2,2),new Fi({name:"BackgroundMaterial",uniforms:vs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(w.colorSpace)!==st,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||c!==w.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,f=w,c=w.version,d=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function x(g,_){g.getRGB(Nl,SS(t)),n.buffers.color.setClear(Nl.r,Nl.g,Nl.b,_,o)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(g,_=1){s.set(g),a=_,x(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,x(s,a)},render:m,addToRenderList:v,dispose:p}}function PI(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let o=r,s=!1;function a(L,D,V,$,N){let G=!1;const z=c(L,$,V,D);o!==z&&(o=z,u(o.object)),G=h(L,$,V,N),G&&m(L,$,V,N),N!==null&&e.update(N,t.ELEMENT_ARRAY_BUFFER),(G||s)&&(s=!1,w(L,D,V,$),N!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return t.createVertexArray()}function u(L){return t.bindVertexArray(L)}function f(L){return t.deleteVertexArray(L)}function c(L,D,V,$){const N=$.wireframe===!0;let G=i[D.id];G===void 0&&(G={},i[D.id]=G);const z=L.isInstancedMesh===!0?L.id:0;let H=G[z];H===void 0&&(H={},G[z]=H);let Y=H[V.id];Y===void 0&&(Y={},H[V.id]=Y);let A=Y[N];return A===void 0&&(A=d(l()),Y[N]=A),A}function d(L){const D=[],V=[],$=[];for(let N=0;N<n;N++)D[N]=0,V[N]=0,$[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:$,object:L,attributes:{},index:null}}function h(L,D,V,$){const N=o.attributes,G=D.attributes;let z=0;const H=V.getAttributes();for(const Y in H)if(H[Y].location>=0){const re=N[Y];let fe=G[Y];if(fe===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(fe=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(fe=L.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;z++}return o.attributesNum!==z||o.index!==$}function m(L,D,V,$){const N={},G=D.attributes;let z=0;const H=V.getAttributes();for(const Y in H)if(H[Y].location>=0){let re=G[Y];re===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(re=L.instanceColor));const fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),N[Y]=fe,z++}o.attributes=N,o.attributesNum=z,o.index=$}function v(){const L=o.newAttributes;for(let D=0,V=L.length;D<V;D++)L[D]=0}function x(L){p(L,0)}function p(L,D){const V=o.newAttributes,$=o.enabledAttributes,N=o.attributeDivisors;V[L]=1,$[L]===0&&(t.enableVertexAttribArray(L),$[L]=1),N[L]!==D&&(t.vertexAttribDivisor(L,D),N[L]=D)}function g(){const L=o.newAttributes,D=o.enabledAttributes;for(let V=0,$=D.length;V<$;V++)D[V]!==L[V]&&(t.disableVertexAttribArray(V),D[V]=0)}function _(L,D,V,$,N,G,z){z===!0?t.vertexAttribIPointer(L,D,V,N,G):t.vertexAttribPointer(L,D,V,$,N,G)}function w(L,D,V,$){v();const N=$.attributes,G=V.getAttributes(),z=D.defaultAttributeValues;for(const H in G){const Y=G[H];if(Y.location>=0){let A=N[H];if(A===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(A=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(A=L.instanceColor)),A!==void 0){const re=A.normalized,fe=A.itemSize,k=e.get(A);if(k===void 0)continue;const Ne=k.buffer,Pe=k.type,Z=k.bytesPerElement,he=Pe===t.INT||Pe===t.UNSIGNED_INT||A.gpuType===Zp;if(A.isInterleavedBufferAttribute){const le=A.data,Ce=le.stride,ke=A.offset;if(le.isInstancedInterleavedBuffer){for(let Le=0;Le<Y.locationSize;Le++)p(Y.location+Le,le.meshPerAttribute);L.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Le=0;Le<Y.locationSize;Le++)x(Y.location+Le);t.bindBuffer(t.ARRAY_BUFFER,Ne);for(let Le=0;Le<Y.locationSize;Le++)_(Y.location+Le,fe/Y.locationSize,Pe,re,Ce*Z,(ke+fe/Y.locationSize*Le)*Z,he)}else{if(A.isInstancedBufferAttribute){for(let le=0;le<Y.locationSize;le++)p(Y.location+le,A.meshPerAttribute);L.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let le=0;le<Y.locationSize;le++)x(Y.location+le);t.bindBuffer(t.ARRAY_BUFFER,Ne);for(let le=0;le<Y.locationSize;le++)_(Y.location+le,fe/Y.locationSize,Pe,re,fe*Z,fe/Y.locationSize*le*Z,he)}}else if(z!==void 0){const re=z[H];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(Y.location,re);break;case 3:t.vertexAttrib3fv(Y.location,re);break;case 4:t.vertexAttrib4fv(Y.location,re);break;default:t.vertexAttrib1fv(Y.location,re)}}}}g()}function C(){P();for(const L in i){const D=i[L];for(const V in D){const $=D[V];for(const N in $){const G=$[N];for(const z in G)f(G[z].object),delete G[z];delete $[N]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;const D=i[L.id];for(const V in D){const $=D[V];for(const N in $){const G=$[N];for(const z in G)f(G[z].object),delete G[z];delete $[N]}}delete i[L.id]}function R(L){for(const D in i){const V=i[D];for(const $ in V){const N=V[$];if(N[L.id]===void 0)continue;const G=N[L.id];for(const z in G)f(G[z].object),delete G[z];delete N[L.id]}}}function S(L){for(const D in i){const V=i[D],$=L.isInstancedMesh===!0?L.id:0,N=V[$];if(N!==void 0){for(const G in N){const z=N[G];for(const H in z)f(z[H].object),delete z[H];delete N[G]}delete V[$],Object.keys(V).length===0&&delete i[D]}}}function P(){T(),s=!0,o!==r&&(o=r,u(o.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:x,disableUnusedAttributes:g}}function LI(t,e,n){let i;function r(l){i=l}function o(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function s(l,u,f){f!==0&&(t.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let h=0;h<f;h++)d+=u[h];n.update(d,i,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a}function II(t,e,n,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(R){return!(R!==di&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const S=R===ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Jn&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==bi&&!S)}function l(R){if(R==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(De("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const c=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control");n.reversedDepthBuffer===!0&&d===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:w,maxSamples:C,samples:M}}function kI(t){const e=this;let n=null,i=0,r=!1,o=!1;const s=new Kr,a=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const h=c.length!==0||d||i!==0||r;return r=d,i=c.length,h},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(c,d){n=f(c,d,0)},this.setState=function(c,d,h){const m=c.clippingPlanes,v=c.clipIntersection,x=c.clipShadows,p=t.get(c);if(!r||m===null||m.length===0||o&&!x)o?f(null):u();else{const g=o?0:i,_=g*4;let w=p.clippingState||null;l.value=w,w=f(m,d,_,h);for(let C=0;C!==_;++C)w[C]=n[C];p.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(c,d,h,m){const v=c!==null?c.length:0;let x=null;if(v!==0){if(x=l.value,m!==!0||x===null){const p=h+v*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(x===null||x.length<p)&&(x=new Float32Array(p));for(let _=0,w=h;_!==v;++_,w+=4)s.copy(c[_]).applyMatrix4(g,a),s.normal.toArray(x,w),x[w+3]=s.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}const br=4,rx=[.125,.215,.35,.446,.526,.582],Jr=20,DI=256,Gs=new ES,ox=new at;let If=null,kf=0,Df=0,Nf=!1;const NI=new I;class sx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,o={}){const{size:s=256,position:a=NI}=o;If=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),Df=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ux(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(If,kf,Df),this._renderer.xr.enabled=Nf,e.scissorTest=!1,Bo(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===mo||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),If=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),Df=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:ir,format:di,colorSpace:Du,depthBuffer:!1},r=ax(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ax(e,n,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=FI(o)),this._blurMaterial=OI(o,e,n),this._ggxMaterial=UI(o,e,n)}return r}_compileMaterial(e){const n=new Di(new Gt,e);this._renderer.compile(n,Gs)}_sceneToCubeUV(e,n,i,r,o){const l=new Qn(90,1,n,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,h=c.toneMapping;c.getClearColor(ox),c.toneMapping=Pi,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Di(new Va,new sm({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,x=v.material;let p=!1;const g=e.background;g?g.isColor&&(x.color.copy(g),e.background=null,p=!0):(x.color.copy(ox),p=!0);for(let _=0;_<6;_++){const w=_%3;w===0?(l.up.set(0,u[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+f[_],o.y,o.z)):w===1?(l.up.set(0,0,u[_]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+f[_],o.z)):(l.up.set(0,u[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+f[_]));const C=this._cubeSize;Bo(r,w*C,_>2?C:0,C,C),c.setRenderTarget(r),p&&c.render(v,l),c.render(e,l)}c.toneMapping=h,c.autoClear=d,e.background=g}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===mo||e.mapping===xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ux()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lx());const o=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;Bo(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(s,Gs)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let o=1;o<r;o++)this._applyGGXFilter(e,o-1,o);n.autoClear=i}_applyGGXFilter(e,n,i){const r=this._renderer,o=this._pingPongRenderTarget,s=this._ggxMaterial,a=this._lodMeshes[i];a.material=s;const l=s.uniforms,u=i/(this._lodMeshes.length-1),f=n/(this._lodMeshes.length-1),c=Math.sqrt(u*u-f*f),d=0+u*1.25,h=c*d,{_lodMax:m}=this,v=this._sizeLods[i],x=3*v*(i>m-br?i-m+br:0),p=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=m-n,Bo(o,x,p,3*v,2*v),r.setRenderTarget(o),r.render(a,Gs),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,Bo(e,x,p,3*v,2*v),r.setRenderTarget(e),r.render(a,Gs)}_blur(e,n,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,n,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,n,i,r,o,s,a){const l=this._renderer,u=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&et("blur direction must be either latitudinal or longitudinal!");const f=3,c=this._lodMeshes[r];c.material=u;const d=u.uniforms,h=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*Jr-1),v=o/m,x=isFinite(o)?1+Math.floor(f*v):Jr;x>Jr&&De(`sigmaRadians, ${o}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Jr}`);const p=[];let g=0;for(let R=0;R<Jr;++R){const S=R/v,P=Math.exp(-S*S/2);p.push(P),R===0?g+=P:R<x&&(g+=2*P)}for(let R=0;R<p.length;R++)p[R]=p[R]/g;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=s==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;const w=this._sizeLods[r],C=3*w*(r>_-br?r-_+br:0),M=4*(this._cubeSize-w);Bo(n,C,M,3*w,2*w),l.setRenderTarget(n),l.render(c,Gs)}}function FI(t){const e=[],n=[],i=[];let r=t;const o=t-br+1+rx.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);e.push(a);let l=1/a;s>t-br?l=rx[s-t+br-1]:s===0&&(l=0),n.push(l);const u=1/(a-2),f=-u,c=1+u,d=[f,f,c,f,c,c,f,f,c,c,f,c],h=6,m=6,v=3,x=2,p=1,g=new Float32Array(v*m*h),_=new Float32Array(x*m*h),w=new Float32Array(p*m*h);for(let M=0;M<h;M++){const R=M%3*2/3-1,S=M>2?0:-1,P=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];g.set(P,v*m*M),_.set(d,x*m*M);const T=[M,M,M,M,M,M];w.set(T,p*m*M)}const C=new Gt;C.setAttribute("position",new Ii(g,v)),C.setAttribute("uv",new Ii(_,x)),C.setAttribute("faceIndex",new Ii(w,p)),i.push(new Di(C,null)),r>br&&r--}return{lodMeshes:i,sizeLods:e,sigmas:n}}function ax(t,e,n){const i=new Li(t,e,n);return i.texture.mapping=uc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bo(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function UI(t,e,n){return new Fi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:DI,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:dc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function OI(t,e,n){const i=new Float32Array(Jr),r=new I(0,1,0);return new Fi({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:dc(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function lx(){return new Fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function ux(){return new Fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}class bS extends Li{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vS(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Va(5,5,5),o=new Fi({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Zi});o.uniforms.tEquirect.value=n;const s=new Di(r,o),a=n.minFilter;return n.minFilter===io&&(n.minFilter=dn),new G3(1,10,this).update(e,s),n.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,i,r);e.setRenderTarget(o)}}function BI(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?s(d):o(d)}function o(d){if(d&&d.isTexture){const h=d.mapping;if(h===rf||h===of)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new bS(m.height);return v.fromEquirectangularTexture(t,d),e.set(d,v),d.addEventListener("dispose",u),a(v.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture){const h=d.mapping,m=h===rf||h===of,v=h===mo||h===xs;if(m||v){let x=n.get(d);const p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new sx(t)),x=m?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),x.texture;if(x!==void 0)return x.texture;{const g=d.image;return m&&g&&g.height>0||v&&g&&l(g)?(i===null&&(i=new sx(t)),x=m?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),d.addEventListener("dispose",f),x.texture):null}}}return d}function a(d,h){return h===rf?d.mapping=mo:h===of&&(d.mapping=xs),d}function l(d){let h=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&h++;return h===m}function u(d){const h=d.target;h.removeEventListener("dispose",u);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function f(d){const h=d.target;h.removeEventListener("dispose",f);const m=n.get(h);m!==void 0&&(n.delete(h),m.dispose())}function c(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:c}}function zI(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Ph("WebGLRenderer: "+i+" extension not supported."),r}}}function HI(t,e,n,i){const r={},o=new WeakMap;function s(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",s),delete r[d.id];const h=o.get(d);h&&(e.remove(h),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(c,d){return r[d.id]===!0||(d.addEventListener("dispose",s),r[d.id]=!0,n.memory.geometries++),d}function l(c){const d=c.attributes;for(const h in d)e.update(d[h],t.ARRAY_BUFFER)}function u(c){const d=[],h=c.index,m=c.attributes.position;let v=0;if(m===void 0)return;if(h!==null){const g=h.array;v=h.version;for(let _=0,w=g.length;_<w;_+=3){const C=g[_+0],M=g[_+1],R=g[_+2];d.push(C,M,M,R,R,C)}}else{const g=m.array;v=m.version;for(let _=0,w=g.length/3-1;_<w;_+=3){const C=_+0,M=_+1,R=_+2;d.push(C,M,M,R,R,C)}}const x=new(m.count>=65535?gS:mS)(d,1);x.version=v;const p=o.get(c);p&&e.remove(p),o.set(c,x)}function f(c){const d=o.get(c);if(d){const h=c.index;h!==null&&d.version<h.version&&u(c)}else u(c);return o.get(c)}return{get:a,update:l,getWireframeAttribute:f}}function VI(t,e,n){let i;function r(c){i=c}let o,s;function a(c){o=c.type,s=c.bytesPerElement}function l(c,d){t.drawElements(i,d,o,c*s),n.update(d,i,1)}function u(c,d,h){h!==0&&(t.drawElementsInstanced(i,d,o,c*s,h),n.update(d,i,h))}function f(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,c,0,h);let v=0;for(let x=0;x<h;x++)v+=d[x];n.update(v,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function GI(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=a*(o/3);break;case t.LINES:n.lines+=a*(o/2);break;case t.LINE_STRIP:n.lines+=a*(o-1);break;case t.LINE_LOOP:n.lines+=a*o;break;case t.POINTS:n.points+=a*o;break;default:et("WebGLInfo: Unknown draw mode:",s);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function WI(t,e,n){const i=new WeakMap,r=new Ot;function o(s,a,l){const u=s.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=f!==void 0?f.length:0;let d=i.get(a);if(d===void 0||d.count!==c){let T=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var h=T;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let w=0;m===!0&&(w=1),v===!0&&(w=2),x===!0&&(w=3);let C=a.attributes.position.count*w,M=1;C>e.maxTextureSize&&(M=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const R=new Float32Array(C*M*4*c),S=new dS(R,C,M,c);S.type=bi,S.needsUpdate=!0;const P=w*4;for(let L=0;L<c;L++){const D=p[L],V=g[L],$=_[L],N=C*M*4*L;for(let G=0;G<D.count;G++){const z=G*P;m===!0&&(r.fromBufferAttribute(D,G),R[N+z+0]=r.x,R[N+z+1]=r.y,R[N+z+2]=r.z,R[N+z+3]=0),v===!0&&(r.fromBufferAttribute(V,G),R[N+z+4]=r.x,R[N+z+5]=r.y,R[N+z+6]=r.z,R[N+z+7]=0),x===!0&&(r.fromBufferAttribute($,G),R[N+z+8]=r.x,R[N+z+9]=r.y,R[N+z+10]=r.z,R[N+z+11]=$.itemSize===4?r.w:1)}}d={count:c,texture:S,size:new ht(C,M)},i.set(a,d),a.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let m=0;for(let x=0;x<u.length;x++)m+=u[x];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",v),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:o}}function XI(t,e,n,i,r){let o=new WeakMap;function s(u){const f=r.render.frame,c=u.geometry,d=e.get(u,c);if(o.get(d)!==f&&(e.update(d),o.set(d,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==f&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),o.set(u,f))),u.isSkinnedMesh){const h=u.skeleton;o.get(h)!==f&&(h.update(),o.set(h,f))}return d}function a(){o=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:s,dispose:a}}const jI={[Ky]:"LINEAR_TONE_MAPPING",[Zy]:"REINHARD_TONE_MAPPING",[Qy]:"CINEON_TONE_MAPPING",[Jy]:"ACES_FILMIC_TONE_MAPPING",[tS]:"AGX_TONE_MAPPING",[nS]:"NEUTRAL_TONE_MAPPING",[eS]:"CUSTOM_TONE_MAPPING"};function qI(t,e,n,i,r){const o=new Li(e,n,{type:t,depthBuffer:i,stencilBuffer:r,depthTexture:i?new _s(e,n):void 0}),s=new Li(e,n,{type:ir,depthBuffer:!1,stencilBuffer:!1}),a=new Gt;a.setAttribute("position",new Ln([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Ln([0,2,0,0,2,0],2));const l=new z3({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Di(a,l),f=new ES(-1,1,1,-1,0,1);let c=null,d=null,h=!1,m,v=null,x=[],p=!1;this.setSize=function(g,_){o.setSize(g,_),s.setSize(g,_);for(let w=0;w<x.length;w++){const C=x[w];C.setSize&&C.setSize(g,_)}},this.setEffects=function(g){x=g,p=x.length>0&&x[0].isRenderPass===!0;const _=o.width,w=o.height;for(let C=0;C<x.length;C++){const M=x[C];M.setSize&&M.setSize(_,w)}},this.begin=function(g,_){if(h||g.toneMapping===Pi&&x.length===0)return!1;if(v=_,_!==null){const w=_.width,C=_.height;(o.width!==w||o.height!==C)&&this.setSize(w,C)}return p===!1&&g.setRenderTarget(o),m=g.toneMapping,g.toneMapping=Pi,!0},this.hasRenderPass=function(){return p},this.end=function(g,_){g.toneMapping=m,h=!0;let w=o,C=s;for(let M=0;M<x.length;M++){const R=x[M];if(R.enabled!==!1&&(R.render(g,C,w,_),R.needsSwap!==!1)){const S=w;w=C,C=S}}if(c!==g.outputColorSpace||d!==g.toneMapping){c=g.outputColorSpace,d=g.toneMapping,l.defines={},Ke.getTransfer(c)===st&&(l.defines.SRGB_TRANSFER="");const M=jI[d];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,g.setRenderTarget(v),g.render(u,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),a.dispose(),l.dispose()}}const AS=new vn,Ih=new _s(1,1),CS=new dS,RS=new g3,PS=new vS,cx=[],fx=[],dx=new Float32Array(16),hx=new Float32Array(9),px=new Float32Array(4);function bs(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let o=cx[r];if(o===void 0&&(o=new Float32Array(r),cx[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=n,t[s].toArray(o,a)}return o}function jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function hc(t,e){let n=fx[e];n===void 0&&(n=new Int32Array(e),fx[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function $I(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function YI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2fv(this.addr,e),qt(n,e)}}function KI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(jt(n,e))return;t.uniform3fv(this.addr,e),qt(n,e)}}function ZI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4fv(this.addr,e),qt(n,e)}}function QI(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),qt(n,e)}else{if(jt(n,i))return;px.set(i),t.uniformMatrix2fv(this.addr,!1,px),qt(n,i)}}function JI(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),qt(n,e)}else{if(jt(n,i))return;hx.set(i),t.uniformMatrix3fv(this.addr,!1,hx),qt(n,i)}}function ek(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),qt(n,e)}else{if(jt(n,i))return;dx.set(i),t.uniformMatrix4fv(this.addr,!1,dx),qt(n,i)}}function tk(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function nk(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2iv(this.addr,e),qt(n,e)}}function ik(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3iv(this.addr,e),qt(n,e)}}function rk(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4iv(this.addr,e),qt(n,e)}}function ok(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function sk(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2uiv(this.addr,e),qt(n,e)}}function ak(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3uiv(this.addr,e),qt(n,e)}}function lk(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4uiv(this.addr,e),qt(n,e)}}function uk(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let o;this.type===t.SAMPLER_2D_SHADOW?(Ih.compareFunction=n.isReversedDepthBuffer()?rm:im,o=Ih):o=AS,n.setTexture2D(e||o,r)}function ck(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||RS,r)}function fk(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||PS,r)}function dk(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||CS,r)}function hk(t){switch(t){case 5126:return $I;case 35664:return YI;case 35665:return KI;case 35666:return ZI;case 35674:return QI;case 35675:return JI;case 35676:return ek;case 5124:case 35670:return tk;case 35667:case 35671:return nk;case 35668:case 35672:return ik;case 35669:case 35673:return rk;case 5125:return ok;case 36294:return sk;case 36295:return ak;case 36296:return lk;case 35678:case 36198:case 36298:case 36306:case 35682:return uk;case 35679:case 36299:case 36307:return ck;case 35680:case 36300:case 36308:case 36293:return fk;case 36289:case 36303:case 36311:case 36292:return dk}}function pk(t,e){t.uniform1fv(this.addr,e)}function mk(t,e){const n=bs(e,this.size,2);t.uniform2fv(this.addr,n)}function gk(t,e){const n=bs(e,this.size,3);t.uniform3fv(this.addr,n)}function xk(t,e){const n=bs(e,this.size,4);t.uniform4fv(this.addr,n)}function _k(t,e){const n=bs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function vk(t,e){const n=bs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function yk(t,e){const n=bs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Sk(t,e){t.uniform1iv(this.addr,e)}function Mk(t,e){t.uniform2iv(this.addr,e)}function Ek(t,e){t.uniform3iv(this.addr,e)}function wk(t,e){t.uniform4iv(this.addr,e)}function Tk(t,e){t.uniform1uiv(this.addr,e)}function bk(t,e){t.uniform2uiv(this.addr,e)}function Ak(t,e){t.uniform3uiv(this.addr,e)}function Ck(t,e){t.uniform4uiv(this.addr,e)}function Rk(t,e,n){const i=this.cache,r=e.length,o=hc(n,r);jt(i,o)||(t.uniform1iv(this.addr,o),qt(i,o));let s;this.type===t.SAMPLER_2D_SHADOW?s=Ih:s=AS;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||s,o[a])}function Pk(t,e,n){const i=this.cache,r=e.length,o=hc(n,r);jt(i,o)||(t.uniform1iv(this.addr,o),qt(i,o));for(let s=0;s!==r;++s)n.setTexture3D(e[s]||RS,o[s])}function Lk(t,e,n){const i=this.cache,r=e.length,o=hc(n,r);jt(i,o)||(t.uniform1iv(this.addr,o),qt(i,o));for(let s=0;s!==r;++s)n.setTextureCube(e[s]||PS,o[s])}function Ik(t,e,n){const i=this.cache,r=e.length,o=hc(n,r);jt(i,o)||(t.uniform1iv(this.addr,o),qt(i,o));for(let s=0;s!==r;++s)n.setTexture2DArray(e[s]||CS,o[s])}function kk(t){switch(t){case 5126:return pk;case 35664:return mk;case 35665:return gk;case 35666:return xk;case 35674:return _k;case 35675:return vk;case 35676:return yk;case 5124:case 35670:return Sk;case 35667:case 35671:return Mk;case 35668:case 35672:return Ek;case 35669:case 35673:return wk;case 5125:return Tk;case 36294:return bk;case 36295:return Ak;case 36296:return Ck;case 35678:case 36198:case 36298:case 36306:case 35682:return Rk;case 35679:case 36299:case 36307:return Pk;case 35680:case 36300:case 36308:case 36293:return Lk;case 36289:case 36303:case 36311:case 36292:return Ik}}class Dk{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=hk(n.type)}}class Nk{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=kk(n.type)}}class Fk{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(e,n[a.id],i)}}}const Ff=/(\w+)(\])?(\[|\.)?/g;function mx(t,e){t.seq.push(e),t.map[e.id]=e}function Uk(t,e,n){const i=t.name,r=i.length;for(Ff.lastIndex=0;;){const o=Ff.exec(i),s=Ff.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&s+2===r){mx(n,u===void 0?new Dk(a,t,e):new Nk(a,t,e));break}else{let c=n.map[a];c===void 0&&(c=new Fk(a),mx(n,c)),n=c}}}class nu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(n,s),l=e.getUniformLocation(n,a.name);Uk(a,l,this)}const r=[],o=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(e,n,i,r){const o=this.map[n];o!==void 0&&o.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let o=0,s=n.length;o!==s;++o){const a=n[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,o=e.length;r!==o;++r){const s=e[r];s.id in n&&i.push(s)}return i}}function gx(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Ok=37297;let Bk=0;function zk(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,n.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${n[s]}`)}return i.join(`
`)}const xx=new Oe;function Hk(t){Ke._getMatrix(xx,Ke.workingColorSpace,t);const e=`mat3( ${xx.elements.map(n=>n.toFixed(4))} )`;switch(Ke.getTransfer(t)){case Nu:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function _x(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),o=(t.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+o+`

`+zk(t.getShaderSource(e),a)}else return o}function Vk(t,e){const n=Hk(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const Gk={[Ky]:"Linear",[Zy]:"Reinhard",[Qy]:"Cineon",[Jy]:"ACESFilmic",[tS]:"AgX",[nS]:"Neutral",[eS]:"Custom"};function Wk(t,e){const n=Gk[e];return n===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Fl=new I;function Xk(){Ke.getLuminanceCoefficients(Fl);const t=Fl.x.toFixed(4),e=Fl.y.toFixed(4),n=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jk(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function qk(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function $k(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=t.getActiveAttrib(e,r),s=o.name;let a=1;o.type===t.FLOAT_MAT2&&(a=2),o.type===t.FLOAT_MAT3&&(a=3),o.type===t.FLOAT_MAT4&&(a=4),n[s]={type:o.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}function Ks(t){return t!==""}function vx(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yx(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Yk=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(t){return t.replace(Yk,Zk)}const Kk=new Map;function Zk(t,e){let n=We[e];if(n===void 0){const i=Kk.get(e);if(i!==void 0)n=We[i],De('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return kh(n)}const Qk=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sx(t){return t.replace(Qk,Jk)}function Jk(t,e,n,i){let r="";for(let o=parseInt(e);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Mx(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const eD={[Zl]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function tD(t){return eD[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const nD={[mo]:"ENVMAP_TYPE_CUBE",[xs]:"ENVMAP_TYPE_CUBE",[uc]:"ENVMAP_TYPE_CUBE_UV"};function iD(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":nD[t.envMapMode]||"ENVMAP_TYPE_CUBE"}const rD={[xs]:"ENVMAP_MODE_REFRACTION"};function oD(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":rD[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sD={[Yy]:"ENVMAP_BLENDING_MULTIPLY",[YR]:"ENVMAP_BLENDING_MIX",[KR]:"ENVMAP_BLENDING_ADD"};function aD(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":sD[t.combine]||"ENVMAP_BLENDING_NONE"}function lD(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function uD(t,e,n,i){const r=t.getContext(),o=n.defines;let s=n.vertexShader,a=n.fragmentShader;const l=tD(n),u=iD(n),f=oD(n),c=aD(n),d=lD(n),h=jk(n),m=qk(o),v=r.createProgram();let x,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ks).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(x=[Mx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[Mx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Pi?"#define TONE_MAPPING":"",n.toneMapping!==Pi?We.tonemapping_pars_fragment:"",n.toneMapping!==Pi?Wk("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Vk("linearToOutputTexel",n.outputColorSpace),Xk(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ks).join(`
`)),s=kh(s),s=vx(s,n),s=yx(s,n),a=kh(a),a=vx(a,n),a=yx(a,n),s=Sx(s),a=Sx(a),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",n.glslVersion===I0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===I0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=g+x+s,w=g+p+a,C=gx(r,r.VERTEX_SHADER,_),M=gx(r,r.FRAGMENT_SHADER,w);r.attachShader(v,C),r.attachShader(v,M),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(L){if(t.debug.checkShaderErrors){const D=r.getProgramInfoLog(v)||"",V=r.getShaderInfoLog(C)||"",$=r.getShaderInfoLog(M)||"",N=D.trim(),G=V.trim(),z=$.trim();let H=!0,Y=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,C,M);else{const A=_x(r,C,"vertex"),re=_x(r,M,"fragment");et("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+A+`
`+re)}else N!==""?De("WebGLProgram: Program Info Log:",N):(G===""||z==="")&&(Y=!1);Y&&(L.diagnostics={runnable:H,programLog:N,vertexShader:{log:G,prefix:x},fragmentShader:{log:z,prefix:p}})}r.deleteShader(C),r.deleteShader(M),S=new nu(r,v),P=$k(r,v)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let P;this.getAttributes=function(){return P===void 0&&R(this),P};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(v,Ok)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Bk++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=M,this}let cD=0;class fD{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new dD(e),n.set(e,i)),i}}class dD{constructor(e){this.id=cD++,this.code=e,this.usedTimes=0}}function hD(t){return t===go||t===Iu||t===ku}function pD(t,e,n,i,r,o){const s=new hS,a=new fD,l=new Set,u=[],f=new Map,c=i.logarithmicDepthBuffer;let d=i.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return l.add(S),S===0?"uv":`uv${S}`}function v(S,P,T,L,D,V){const $=L.fog,N=D.geometry,G=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,z=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,H=e.get(S.envMap||G,z),Y=H&&H.mapping===uc?H.image.height:null,A=h[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&De("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const re=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,fe=re!==void 0?re.length:0;let k=0;N.morphAttributes.position!==void 0&&(k=1),N.morphAttributes.normal!==void 0&&(k=2),N.morphAttributes.color!==void 0&&(k=3);let Ne,Pe,Z,he;if(A){const Be=wi[A];Ne=Be.vertexShader,Pe=Be.fragmentShader}else Ne=S.vertexShader,Pe=S.fragmentShader,a.update(S),Z=a.getVertexShaderID(S),he=a.getFragmentShaderID(S);const le=t.getRenderTarget(),Ce=t.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,Le=D.isBatchedMesh===!0,yt=!!S.map,je=!!S.matcap,ot=!!H,ut=!!S.aoMap,Ge=!!S.lightMap,Pt=!!S.bumpMap,St=!!S.normalMap,nn=!!S.displacementMap,O=!!S.emissiveMap,kt=!!S.metalnessMap,qe=!!S.roughnessMap,ct=S.anisotropy>0,xe=S.clearcoat>0,Tt=S.dispersion>0,E=S.iridescence>0,y=S.sheen>0,F=S.transmission>0,j=ct&&!!S.anisotropyMap,J=xe&&!!S.clearcoatMap,ie=xe&&!!S.clearcoatNormalMap,ue=xe&&!!S.clearcoatRoughnessMap,K=E&&!!S.iridescenceMap,ee=E&&!!S.iridescenceThicknessMap,ge=y&&!!S.sheenColorMap,me=y&&!!S.sheenRoughnessMap,ce=!!S.specularMap,oe=!!S.specularColorMap,Ue=!!S.specularIntensityMap,He=F&&!!S.transmissionMap,it=F&&!!S.thicknessMap,U=!!S.gradientMap,de=!!S.alphaMap,te=S.alphaTest>0,Se=!!S.alphaHash,pe=!!S.extensions;let ne=Pi;S.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ne=t.toneMapping);const be={shaderID:A,shaderType:S.type,shaderName:S.name,vertexShader:Ne,fragmentShader:Pe,defines:S.defines,customVertexShaderID:Z,customFragmentShaderID:he,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Le,batchingColor:Le&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,outputColorSpace:le===null?t.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:yt,matcap:je,envMap:ot,envMapMode:ot&&H.mapping,envMapCubeUVHeight:Y,aoMap:ut,lightMap:Ge,bumpMap:Pt,normalMap:St,displacementMap:nn,emissiveMap:O,normalMapObjectSpace:St&&S.normalMapType===JR,normalMapTangentSpace:St&&S.normalMapType===R0,packedNormalMap:St&&S.normalMapType===R0&&hD(S.normalMap.format),metalnessMap:kt,roughnessMap:qe,anisotropy:ct,anisotropyMap:j,clearcoat:xe,clearcoatMap:J,clearcoatNormalMap:ie,clearcoatRoughnessMap:ue,dispersion:Tt,iridescence:E,iridescenceMap:K,iridescenceThicknessMap:ee,sheen:y,sheenColorMap:ge,sheenRoughnessMap:me,specularMap:ce,specularColorMap:oe,specularIntensityMap:Ue,transmission:F,transmissionMap:He,thicknessMap:it,gradientMap:U,opaque:S.transparent===!1&&S.blending===ss&&S.alphaToCoverage===!1,alphaMap:de,alphaTest:te,alphaHash:Se,combine:S.combine,mapUv:yt&&m(S.map.channel),aoMapUv:ut&&m(S.aoMap.channel),lightMapUv:Ge&&m(S.lightMap.channel),bumpMapUv:Pt&&m(S.bumpMap.channel),normalMapUv:St&&m(S.normalMap.channel),displacementMapUv:nn&&m(S.displacementMap.channel),emissiveMapUv:O&&m(S.emissiveMap.channel),metalnessMapUv:kt&&m(S.metalnessMap.channel),roughnessMapUv:qe&&m(S.roughnessMap.channel),anisotropyMapUv:j&&m(S.anisotropyMap.channel),clearcoatMapUv:J&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:ie&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:me&&m(S.sheenRoughnessMap.channel),specularMapUv:ce&&m(S.specularMap.channel),specularColorMapUv:oe&&m(S.specularColorMap.channel),specularIntensityMapUv:Ue&&m(S.specularIntensityMap.channel),transmissionMapUv:He&&m(S.transmissionMap.channel),thicknessMapUv:it&&m(S.thicknessMap.channel),alphaMapUv:de&&m(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||ct),vertexNormals:!!N.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(yt||de),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||N.attributes.normal===void 0&&St===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Ce,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:k,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&T.length>0,shadowMapType:t.shadowMap.type,toneMapping:ne,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&Ke.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:O&&S.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ji,flipSided:S.side===Rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:pe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&S.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function x(S){const P=[];if(S.shaderID?P.push(S.shaderID):(P.push(S.customVertexShaderID),P.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)P.push(T),P.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(p(P,S),g(P,S),P.push(t.outputColorSpace)),P.push(S.customProgramCacheKey),P.join()}function p(S,P){S.push(P.precision),S.push(P.outputColorSpace),S.push(P.envMapMode),S.push(P.envMapCubeUVHeight),S.push(P.mapUv),S.push(P.alphaMapUv),S.push(P.lightMapUv),S.push(P.aoMapUv),S.push(P.bumpMapUv),S.push(P.normalMapUv),S.push(P.displacementMapUv),S.push(P.emissiveMapUv),S.push(P.metalnessMapUv),S.push(P.roughnessMapUv),S.push(P.anisotropyMapUv),S.push(P.clearcoatMapUv),S.push(P.clearcoatNormalMapUv),S.push(P.clearcoatRoughnessMapUv),S.push(P.iridescenceMapUv),S.push(P.iridescenceThicknessMapUv),S.push(P.sheenColorMapUv),S.push(P.sheenRoughnessMapUv),S.push(P.specularMapUv),S.push(P.specularColorMapUv),S.push(P.specularIntensityMapUv),S.push(P.transmissionMapUv),S.push(P.thicknessMapUv),S.push(P.combine),S.push(P.fogExp2),S.push(P.sizeAttenuation),S.push(P.morphTargetsCount),S.push(P.morphAttributeCount),S.push(P.numDirLights),S.push(P.numPointLights),S.push(P.numSpotLights),S.push(P.numSpotLightMaps),S.push(P.numHemiLights),S.push(P.numRectAreaLights),S.push(P.numDirLightShadows),S.push(P.numPointLightShadows),S.push(P.numSpotLightShadows),S.push(P.numSpotLightShadowsWithMaps),S.push(P.numLightProbes),S.push(P.shadowMapType),S.push(P.toneMapping),S.push(P.numClippingPlanes),S.push(P.numClipIntersection),S.push(P.depthPacking)}function g(S,P){s.disableAll(),P.instancing&&s.enable(0),P.instancingColor&&s.enable(1),P.instancingMorph&&s.enable(2),P.matcap&&s.enable(3),P.envMap&&s.enable(4),P.normalMapObjectSpace&&s.enable(5),P.normalMapTangentSpace&&s.enable(6),P.clearcoat&&s.enable(7),P.iridescence&&s.enable(8),P.alphaTest&&s.enable(9),P.vertexColors&&s.enable(10),P.vertexAlphas&&s.enable(11),P.vertexUv1s&&s.enable(12),P.vertexUv2s&&s.enable(13),P.vertexUv3s&&s.enable(14),P.vertexTangents&&s.enable(15),P.anisotropy&&s.enable(16),P.alphaHash&&s.enable(17),P.batching&&s.enable(18),P.dispersion&&s.enable(19),P.batchingColor&&s.enable(20),P.gradientMap&&s.enable(21),P.packedNormalMap&&s.enable(22),P.vertexNormals&&s.enable(23),S.push(s.mask),s.disableAll(),P.fog&&s.enable(0),P.useFog&&s.enable(1),P.flatShading&&s.enable(2),P.logarithmicDepthBuffer&&s.enable(3),P.reversedDepthBuffer&&s.enable(4),P.skinning&&s.enable(5),P.morphTargets&&s.enable(6),P.morphNormals&&s.enable(7),P.morphColors&&s.enable(8),P.premultipliedAlpha&&s.enable(9),P.shadowMapEnabled&&s.enable(10),P.doubleSided&&s.enable(11),P.flipSided&&s.enable(12),P.useDepthPacking&&s.enable(13),P.dithering&&s.enable(14),P.transmission&&s.enable(15),P.sheen&&s.enable(16),P.opaque&&s.enable(17),P.pointsUvs&&s.enable(18),P.decodeVideoTexture&&s.enable(19),P.decodeVideoTextureEmissive&&s.enable(20),P.alphaToCoverage&&s.enable(21),P.numLightProbeGrids>0&&s.enable(22),S.push(s.mask)}function _(S){const P=h[S.type];let T;if(P){const L=wi[P];T=U3.clone(L.uniforms)}else T=S.uniforms;return T}function w(S,P){let T=f.get(P);return T!==void 0?++T.usedTimes:(T=new uD(t,P,S,r),u.push(T),f.set(P,T)),T}function C(S){if(--S.usedTimes===0){const P=u.indexOf(S);u[P]=u[u.length-1],u.pop(),f.delete(S.cacheKey),S.destroy()}}function M(S){a.remove(S)}function R(){a.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:C,releaseShaderCache:M,programs:u,dispose:R}}function mD(){let t=new WeakMap;function e(s){return t.has(s)}function n(s){let a=t.get(s);return a===void 0&&(a={},t.set(s,a)),a}function i(s){t.delete(s)}function r(s,a,l){t.get(s)[a]=l}function o(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:o}}function gD(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Ex(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function wx(){const t=[];let e=0;const n=[],i=[],r=[];function o(){e=0,n.length=0,i.length=0,r.length=0}function s(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,m,v,x,p){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:h,material:m,materialVariant:s(d),groupOrder:v,renderOrder:d.renderOrder,z:x,group:p},t[e]=g):(g.id=d.id,g.object=d,g.geometry=h,g.material=m,g.materialVariant=s(d),g.groupOrder=v,g.renderOrder=d.renderOrder,g.z=x,g.group=p),e++,g}function l(d,h,m,v,x,p){const g=a(d,h,m,v,x,p);m.transmission>0?i.push(g):m.transparent===!0?r.push(g):n.push(g)}function u(d,h,m,v,x,p){const g=a(d,h,m,v,x,p);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):n.unshift(g)}function f(d,h){n.length>1&&n.sort(d||gD),i.length>1&&i.sort(h||Ex),r.length>1&&r.sort(h||Ex)}function c(){for(let d=e,h=t.length;d<h;d++){const m=t[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:l,unshift:u,finish:c,sort:f}}function xD(){let t=new WeakMap;function e(i,r){const o=t.get(i);let s;return o===void 0?(s=new wx,t.set(i,[s])):r>=o.length?(s=new wx,o.push(s)):s=o[r],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function _D(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new I,color:new at};break;case"SpotLight":n={position:new I,direction:new I,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new at,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new at,groundColor:new at};break;case"RectAreaLight":n={color:new at,position:new I,halfWidth:new I,halfHeight:new I};break}return t[e.id]=n,n}}}function vD(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let yD=0;function SD(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function MD(t){const e=new _D,n=vD(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new I);const r=new I,o=new Vt,s=new Vt;function a(u){let f=0,c=0,d=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let h=0,m=0,v=0,x=0,p=0,g=0,_=0,w=0,C=0,M=0,R=0;u.sort(SD);for(let P=0,T=u.length;P<T;P++){const L=u[P],D=L.color,V=L.intensity,$=L.distance;let N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===go?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=D.r*V,c+=D.g*V,d+=D.b*V;else if(L.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(L.sh.coefficients[G],V);R++}else if(L.isDirectionalLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const z=L.shadow,H=n.get(L);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,i.directionalShadow[h]=H,i.directionalShadowMap[h]=N,i.directionalShadowMatrix[h]=L.shadow.matrix,g++}i.directional[h]=G,h++}else if(L.isSpotLight){const G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(D).multiplyScalar(V),G.distance=$,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,i.spot[v]=G;const z=L.shadow;if(L.map&&(i.spotLightMap[C]=L.map,C++,z.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[v]=z.matrix,L.castShadow){const H=n.get(L);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=N,w++}v++}else if(L.isRectAreaLight){const G=e.get(L);G.color.copy(D).multiplyScalar(V),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=G,x++}else if(L.isPointLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const z=L.shadow,H=n.get(L);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,H.shadowCameraNear=z.camera.near,H.shadowCameraFar=z.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=L.shadow.matrix,_++}i.point[m]=G,m++}else if(L.isHemisphereLight){const G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(V),G.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[p]=G,p++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=c,i.ambient[2]=d;const S=i.hash;(S.directionalLength!==h||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==x||S.hemiLength!==p||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==w||S.numSpotMaps!==C||S.numLightProbes!==R)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=w+C-M,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,S.directionalLength=h,S.pointLength=m,S.spotLength=v,S.rectAreaLength=x,S.hemiLength=p,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=w,S.numSpotMaps=C,S.numLightProbes=R,i.version=yD++)}function l(u,f){let c=0,d=0,h=0,m=0,v=0;const x=f.matrixWorldInverse;for(let p=0,g=u.length;p<g;p++){const _=u[p];if(_.isDirectionalLight){const w=i.directional[c];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(x),c++}else if(_.isSpotLight){const w=i.spot[h];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(x),h++}else if(_.isRectAreaLight){const w=i.rectArea[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),s.identity(),o.copy(_.matrixWorld),o.premultiply(x),s.extractRotation(o),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(s),w.halfHeight.applyMatrix4(s),m++}else if(_.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:i}}function Tx(t){const e=new MD(t),n=[],i=[],r=[];function o(d){c.camera=d,n.length=0,i.length=0,r.length=0}function s(d){n.push(d)}function a(d){i.push(d)}function l(d){r.push(d)}function u(){e.setup(n)}function f(d){e.setupView(n,d)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:c,setupLights:u,setupLightsView:f,pushLight:s,pushShadow:a,pushLightProbeGrid:l}}function ED(t){let e=new WeakMap;function n(r,o=0){const s=e.get(r);let a;return s===void 0?(a=new Tx(t),e.set(r,[a])):o>=s.length?(a=new Tx(t),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const wD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TD=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bD=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],AD=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],bx=new Vt,Ws=new I,Uf=new I;function CD(t,e,n){let i=new _S;const r=new ht,o=new ht,s=new Ot,a=new H3,l=new V3,u={},f=n.maxTextureSize,c={[Ur]:Rn,[Rn]:Ur,[ji]:ji},d=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:wD,fragmentShader:TD}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new Gt;m.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Di(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let p=this.type;this.render=function(M,R,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===PR&&(De("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Zl);const P=t.getRenderTarget(),T=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Zi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const V=p!==this.type;V&&R.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(N=>N.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,N=M.length;$<N;$++){const G=M[$],z=G.shadow;if(z===void 0){De("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const H=z.getFrameExtents();r.multiply(H),o.copy(z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/H.x),r.x=o.x*H.x,z.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/H.y),r.y=o.y*H.y,z.mapSize.y=o.y));const Y=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||V===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ys){if(G.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Li(r.x,r.y,{format:go,type:ir,minFilter:dn,magFilter:dn,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new _s(r.x,r.y,bi),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=rr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Jt,z.map.depthTexture.magFilter=Jt}else G.isPointLight?(z.map=new bS(r.x),z.map.depthTexture=new N3(r.x,ki)):(z.map=new Li(r.x,r.y),z.map.depthTexture=new _s(r.x,r.y,ki)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=rr,this.type===Zl?(z.map.depthTexture.compareFunction=Y?rm:im,z.map.depthTexture.minFilter=dn,z.map.depthTexture.magFilter=dn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Jt,z.map.depthTexture.magFilter=Jt);z.camera.updateProjectionMatrix()}const A=z.map.isWebGLCubeRenderTarget?6:1;for(let re=0;re<A;re++){if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,re),t.clear();else{re===0&&(t.setRenderTarget(z.map),t.clear());const fe=z.getViewport(re);s.set(o.x*fe.x,o.y*fe.y,o.x*fe.z,o.y*fe.w),D.viewport(s)}if(G.isPointLight){const fe=z.camera,k=z.matrix,Ne=G.distance||fe.far;Ne!==fe.far&&(fe.far=Ne,fe.updateProjectionMatrix()),Ws.setFromMatrixPosition(G.matrixWorld),fe.position.copy(Ws),Uf.copy(fe.position),Uf.add(bD[re]),fe.up.copy(AD[re]),fe.lookAt(Uf),fe.updateMatrixWorld(),k.makeTranslation(-Ws.x,-Ws.y,-Ws.z),bx.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),z._frustum.setFromProjectionMatrix(bx,fe.coordinateSystem,fe.reversedDepth)}else z.updateMatrices(G);i=z.getFrustum(),w(R,S,z.camera,G,this.type)}z.isPointLightShadow!==!0&&this.type===Ys&&g(z,S),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,t.setRenderTarget(P,T,L)};function g(M,R){const S=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Li(r.x,r.y,{format:go,type:ir})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(R,null,S,d,v,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(R,null,S,h,v,null)}function _(M,R,S,P){let T=null;const L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)T=L;else if(T=S.isPointLight===!0?l:a,t.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=T.uuid,V=R.uuid;let $=u[D];$===void 0&&($={},u[D]=$);let N=$[V];N===void 0&&(N=T.clone(),$[V]=N,R.addEventListener("dispose",C)),T=N}if(T.visible=R.visible,T.wireframe=R.wireframe,P===Ys?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:c[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const D=t.properties.get(T);D.light=S}return T}function w(M,R,S,P,T){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===Ys)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const V=e.update(M),$=M.material;if(Array.isArray($)){const N=V.groups;for(let G=0,z=N.length;G<z;G++){const H=N[G],Y=$[H.materialIndex];if(Y&&Y.visible){const A=_(M,Y,P,T);M.onBeforeShadow(t,M,R,S,V,A,H),t.renderBufferDirect(S,null,V,A,M,H),M.onAfterShadow(t,M,R,S,V,A,H)}}}else if($.visible){const N=_(M,$,P,T);M.onBeforeShadow(t,M,R,S,V,N,null),t.renderBufferDirect(S,null,V,N,M,null),M.onAfterShadow(t,M,R,S,V,N,null)}}const D=M.children;for(let V=0,$=D.length;V<$;V++)w(D[V],R,S,P,T)}function C(M){M.target.removeEventListener("dispose",C);for(const S in u){const P=u[S],T=M.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function RD(t,e){function n(){let U=!1;const de=new Ot;let te=null;const Se=new Ot(0,0,0,0);return{setMask:function(pe){te!==pe&&!U&&(t.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){U=pe},setClear:function(pe,ne,be,Be,Dt){Dt===!0&&(pe*=Be,ne*=Be,be*=Be),de.set(pe,ne,be,Be),Se.equals(de)===!1&&(t.clearColor(pe,ne,be,Be),Se.copy(de))},reset:function(){U=!1,te=null,Se.set(-1,0,0,0)}}}function i(){let U=!1,de=!1,te=null,Se=null,pe=null;return{setReversed:function(ne){if(de!==ne){const be=e.get("EXT_clip_control");ne?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),de=ne;const Be=pe;pe=null,this.setClear(Be)}},getReversed:function(){return de},setTest:function(ne){ne?le(t.DEPTH_TEST):Ce(t.DEPTH_TEST)},setMask:function(ne){te!==ne&&!U&&(t.depthMask(ne),te=ne)},setFunc:function(ne){if(de&&(ne=u3[ne]),Se!==ne){switch(ne){case Xd:t.depthFunc(t.NEVER);break;case jd:t.depthFunc(t.ALWAYS);break;case qd:t.depthFunc(t.LESS);break;case gs:t.depthFunc(t.LEQUAL);break;case $d:t.depthFunc(t.EQUAL);break;case Yd:t.depthFunc(t.GEQUAL);break;case Kd:t.depthFunc(t.GREATER);break;case Zd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Se=ne}},setLocked:function(ne){U=ne},setClear:function(ne){pe!==ne&&(pe=ne,de&&(ne=1-ne),t.clearDepth(ne))},reset:function(){U=!1,te=null,Se=null,pe=null,de=!1}}}function r(){let U=!1,de=null,te=null,Se=null,pe=null,ne=null,be=null,Be=null,Dt=null;return{setTest:function(ft){U||(ft?le(t.STENCIL_TEST):Ce(t.STENCIL_TEST))},setMask:function(ft){de!==ft&&!U&&(t.stencilMask(ft),de=ft)},setFunc:function(ft,Oi,xi){(te!==ft||Se!==Oi||pe!==xi)&&(t.stencilFunc(ft,Oi,xi),te=ft,Se=Oi,pe=xi)},setOp:function(ft,Oi,xi){(ne!==ft||be!==Oi||Be!==xi)&&(t.stencilOp(ft,Oi,xi),ne=ft,be=Oi,Be=xi)},setLocked:function(ft){U=ft},setClear:function(ft){Dt!==ft&&(t.clearStencil(ft),Dt=ft)},reset:function(){U=!1,de=null,te=null,Se=null,pe=null,ne=null,be=null,Be=null,Dt=null}}}const o=new n,s=new i,a=new r,l=new WeakMap,u=new WeakMap;let f={},c={},d={},h=new WeakMap,m=[],v=null,x=!1,p=null,g=null,_=null,w=null,C=null,M=null,R=null,S=new at(0,0,0),P=0,T=!1,L=null,D=null,V=null,$=null,N=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=H>=1):Y.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=H>=2);let A=null,re={};const fe=t.getParameter(t.SCISSOR_BOX),k=t.getParameter(t.VIEWPORT),Ne=new Ot().fromArray(fe),Pe=new Ot().fromArray(k);function Z(U,de,te,Se){const pe=new Uint8Array(4),ne=t.createTexture();t.bindTexture(U,ne),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let be=0;be<te;be++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(de,0,t.RGBA,1,1,Se,0,t.RGBA,t.UNSIGNED_BYTE,pe):t.texImage2D(de+be,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,pe);return ne}const he={};he[t.TEXTURE_2D]=Z(t.TEXTURE_2D,t.TEXTURE_2D,1),he[t.TEXTURE_CUBE_MAP]=Z(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[t.TEXTURE_2D_ARRAY]=Z(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),he[t.TEXTURE_3D]=Z(t.TEXTURE_3D,t.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),le(t.DEPTH_TEST),s.setFunc(gs),Pt(!1),St(T0),le(t.CULL_FACE),ut(Zi);function le(U){f[U]!==!0&&(t.enable(U),f[U]=!0)}function Ce(U){f[U]!==!1&&(t.disable(U),f[U]=!1)}function ke(U,de){return d[U]!==de?(t.bindFramebuffer(U,de),d[U]=de,U===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=de),U===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=de),!0):!1}function Le(U,de){let te=m,Se=!1;if(U){te=h.get(de),te===void 0&&(te=[],h.set(de,te));const pe=U.textures;if(te.length!==pe.length||te[0]!==t.COLOR_ATTACHMENT0){for(let ne=0,be=pe.length;ne<be;ne++)te[ne]=t.COLOR_ATTACHMENT0+ne;te.length=pe.length,Se=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,Se=!0);Se&&t.drawBuffers(te)}function yt(U){return v!==U?(t.useProgram(U),v=U,!0):!1}const je={[Qr]:t.FUNC_ADD,[IR]:t.FUNC_SUBTRACT,[kR]:t.FUNC_REVERSE_SUBTRACT};je[DR]=t.MIN,je[NR]=t.MAX;const ot={[FR]:t.ZERO,[UR]:t.ONE,[OR]:t.SRC_COLOR,[Gd]:t.SRC_ALPHA,[WR]:t.SRC_ALPHA_SATURATE,[VR]:t.DST_COLOR,[zR]:t.DST_ALPHA,[BR]:t.ONE_MINUS_SRC_COLOR,[Wd]:t.ONE_MINUS_SRC_ALPHA,[GR]:t.ONE_MINUS_DST_COLOR,[HR]:t.ONE_MINUS_DST_ALPHA,[XR]:t.CONSTANT_COLOR,[jR]:t.ONE_MINUS_CONSTANT_COLOR,[qR]:t.CONSTANT_ALPHA,[$R]:t.ONE_MINUS_CONSTANT_ALPHA};function ut(U,de,te,Se,pe,ne,be,Be,Dt,ft){if(U===Zi){x===!0&&(Ce(t.BLEND),x=!1);return}if(x===!1&&(le(t.BLEND),x=!0),U!==LR){if(U!==p||ft!==T){if((g!==Qr||C!==Qr)&&(t.blendEquation(t.FUNC_ADD),g=Qr,C=Qr),ft)switch(U){case ss:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case b0:t.blendFunc(t.ONE,t.ONE);break;case A0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case C0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:et("WebGLState: Invalid blending: ",U);break}else switch(U){case ss:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case b0:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case A0:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case C0:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",U);break}_=null,w=null,M=null,R=null,S.set(0,0,0),P=0,p=U,T=ft}return}pe=pe||de,ne=ne||te,be=be||Se,(de!==g||pe!==C)&&(t.blendEquationSeparate(je[de],je[pe]),g=de,C=pe),(te!==_||Se!==w||ne!==M||be!==R)&&(t.blendFuncSeparate(ot[te],ot[Se],ot[ne],ot[be]),_=te,w=Se,M=ne,R=be),(Be.equals(S)===!1||Dt!==P)&&(t.blendColor(Be.r,Be.g,Be.b,Dt),S.copy(Be),P=Dt),p=U,T=!1}function Ge(U,de){U.side===ji?Ce(t.CULL_FACE):le(t.CULL_FACE);let te=U.side===Rn;de&&(te=!te),Pt(te),U.blending===ss&&U.transparent===!1?ut(Zi):ut(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),o.setMask(U.colorWrite);const Se=U.stencilWrite;a.setTest(Se),Se&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),O(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(t.SAMPLE_ALPHA_TO_COVERAGE):Ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(U){L!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),L=U)}function St(U){U!==CR?(le(t.CULL_FACE),U!==D&&(U===T0?t.cullFace(t.BACK):U===RR?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ce(t.CULL_FACE),D=U}function nn(U){U!==V&&(z&&t.lineWidth(U),V=U)}function O(U,de,te){U?(le(t.POLYGON_OFFSET_FILL),($!==de||N!==te)&&($=de,N=te,s.getReversed()&&(de=-de),t.polygonOffset(de,te))):Ce(t.POLYGON_OFFSET_FILL)}function kt(U){U?le(t.SCISSOR_TEST):Ce(t.SCISSOR_TEST)}function qe(U){U===void 0&&(U=t.TEXTURE0+G-1),A!==U&&(t.activeTexture(U),A=U)}function ct(U,de,te){te===void 0&&(A===null?te=t.TEXTURE0+G-1:te=A);let Se=re[te];Se===void 0&&(Se={type:void 0,texture:void 0},re[te]=Se),(Se.type!==U||Se.texture!==de)&&(A!==te&&(t.activeTexture(te),A=te),t.bindTexture(U,de||he[U]),Se.type=U,Se.texture=de)}function xe(){const U=re[A];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Tt(){try{t.compressedTexImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function E(){try{t.compressedTexImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function y(){try{t.texSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function F(){try{t.texSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function j(){try{t.compressedTexSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function J(){try{t.compressedTexSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function ie(){try{t.texStorage2D(...arguments)}catch(U){et("WebGLState:",U)}}function ue(){try{t.texStorage3D(...arguments)}catch(U){et("WebGLState:",U)}}function K(){try{t.texImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function ee(){try{t.texImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function ge(U){return c[U]!==void 0?c[U]:t.getParameter(U)}function me(U,de){c[U]!==de&&(t.pixelStorei(U,de),c[U]=de)}function ce(U){Ne.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),Ne.copy(U))}function oe(U){Pe.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),Pe.copy(U))}function Ue(U,de){let te=u.get(de);te===void 0&&(te=new WeakMap,u.set(de,te));let Se=te.get(U);Se===void 0&&(Se=t.getUniformBlockIndex(de,U.name),te.set(U,Se))}function He(U,de){const Se=u.get(de).get(U);l.get(de)!==Se&&(t.uniformBlockBinding(de,Se,U.__bindingPointIndex),l.set(de,Se))}function it(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},c={},A=null,re={},d={},h=new WeakMap,m=[],v=null,x=!1,p=null,g=null,_=null,w=null,C=null,M=null,R=null,S=new at(0,0,0),P=0,T=!1,L=null,D=null,V=null,$=null,N=null,Ne.set(0,0,t.canvas.width,t.canvas.height),Pe.set(0,0,t.canvas.width,t.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:le,disable:Ce,bindFramebuffer:ke,drawBuffers:Le,useProgram:yt,setBlending:ut,setMaterial:Ge,setFlipSided:Pt,setCullFace:St,setLineWidth:nn,setPolygonOffset:O,setScissorTest:kt,activeTexture:qe,bindTexture:ct,unbindTexture:xe,compressedTexImage2D:Tt,compressedTexImage3D:E,texImage2D:K,texImage3D:ee,pixelStorei:me,getParameter:ge,updateUBOMapping:Ue,uniformBlockBinding:He,texStorage2D:ie,texStorage3D:ue,texSubImage2D:y,texSubImage3D:F,compressedTexSubImage2D:j,compressedTexSubImage3D:J,scissor:ce,viewport:oe,reset:it}}function PD(t,e,n,i,r,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ht,f=new WeakMap,c=new Set;let d;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,y){return m?new OffscreenCanvas(E,y):Uu("canvas")}function x(E,y,F){let j=1;const J=Tt(E);if((J.width>F||J.height>F)&&(j=F/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const ie=Math.floor(j*J.width),ue=Math.floor(j*J.height);d===void 0&&(d=v(ie,ue));const K=y?v(ie,ue):d;return K.width=ie,K.height=ue,K.getContext("2d").drawImage(E,0,0,ie,ue),De("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ie+"x"+ue+")."),K}else return"data"in E&&De("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function p(E){return E.generateMipmaps}function g(E){t.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?t.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(E,y,F,j,J,ie=!1){if(E!==null){if(t[E]!==void 0)return t[E];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ue;j&&(ue=e.get("EXT_texture_norm16"),ue||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===t.RED&&(F===t.FLOAT&&(K=t.R32F),F===t.HALF_FLOAT&&(K=t.R16F),F===t.UNSIGNED_BYTE&&(K=t.R8),F===t.UNSIGNED_SHORT&&ue&&(K=ue.R16_EXT),F===t.SHORT&&ue&&(K=ue.R16_SNORM_EXT)),y===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(K=t.R8UI),F===t.UNSIGNED_SHORT&&(K=t.R16UI),F===t.UNSIGNED_INT&&(K=t.R32UI),F===t.BYTE&&(K=t.R8I),F===t.SHORT&&(K=t.R16I),F===t.INT&&(K=t.R32I)),y===t.RG&&(F===t.FLOAT&&(K=t.RG32F),F===t.HALF_FLOAT&&(K=t.RG16F),F===t.UNSIGNED_BYTE&&(K=t.RG8),F===t.UNSIGNED_SHORT&&ue&&(K=ue.RG16_EXT),F===t.SHORT&&ue&&(K=ue.RG16_SNORM_EXT)),y===t.RG_INTEGER&&(F===t.UNSIGNED_BYTE&&(K=t.RG8UI),F===t.UNSIGNED_SHORT&&(K=t.RG16UI),F===t.UNSIGNED_INT&&(K=t.RG32UI),F===t.BYTE&&(K=t.RG8I),F===t.SHORT&&(K=t.RG16I),F===t.INT&&(K=t.RG32I)),y===t.RGB_INTEGER&&(F===t.UNSIGNED_BYTE&&(K=t.RGB8UI),F===t.UNSIGNED_SHORT&&(K=t.RGB16UI),F===t.UNSIGNED_INT&&(K=t.RGB32UI),F===t.BYTE&&(K=t.RGB8I),F===t.SHORT&&(K=t.RGB16I),F===t.INT&&(K=t.RGB32I)),y===t.RGBA_INTEGER&&(F===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),F===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),F===t.UNSIGNED_INT&&(K=t.RGBA32UI),F===t.BYTE&&(K=t.RGBA8I),F===t.SHORT&&(K=t.RGBA16I),F===t.INT&&(K=t.RGBA32I)),y===t.RGB&&(F===t.UNSIGNED_SHORT&&ue&&(K=ue.RGB16_EXT),F===t.SHORT&&ue&&(K=ue.RGB16_SNORM_EXT),F===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),F===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),y===t.RGBA){const ee=ie?Nu:Ke.getTransfer(J);F===t.FLOAT&&(K=t.RGBA32F),F===t.HALF_FLOAT&&(K=t.RGBA16F),F===t.UNSIGNED_BYTE&&(K=ee===st?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT&&ue&&(K=ue.RGBA16_EXT),F===t.SHORT&&ue&&(K=ue.RGBA16_SNORM_EXT),F===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function C(E,y){let F;return E?y===null||y===ki||y===Ra?F=t.DEPTH24_STENCIL8:y===bi?F=t.DEPTH32F_STENCIL8:y===Ca&&(F=t.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ki||y===Ra?F=t.DEPTH_COMPONENT24:y===bi?F=t.DEPTH_COMPONENT32F:y===Ca&&(F=t.DEPTH_COMPONENT16),F}function M(E,y){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Jt&&E.minFilter!==dn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function R(E){const y=E.target;y.removeEventListener("dispose",R),P(y),y.isVideoTexture&&f.delete(y),y.isHTMLTexture&&c.delete(y)}function S(E){const y=E.target;y.removeEventListener("dispose",S),L(y)}function P(E){const y=i.get(E);if(y.__webglInit===void 0)return;const F=E.source,j=h.get(F);if(j){const J=j[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&T(E),Object.keys(j).length===0&&h.delete(F)}i.remove(E)}function T(E){const y=i.get(E);t.deleteTexture(y.__webglTexture);const F=E.source,j=h.get(F);delete j[y.__cacheKey],s.memory.textures--}function L(E){const y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let J=0;J<y.__webglFramebuffer[j].length;J++)t.deleteFramebuffer(y.__webglFramebuffer[j][J]);else t.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)t.deleteFramebuffer(y.__webglFramebuffer[j]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&t.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&t.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const F=E.textures;for(let j=0,J=F.length;j<J;j++){const ie=i.get(F[j]);ie.__webglTexture&&(t.deleteTexture(ie.__webglTexture),s.memory.textures--),i.remove(F[j])}i.remove(E)}let D=0;function V(){D=0}function $(){return D}function N(E){D=E}function G(){const E=D;return E>=r.maxTextures&&De("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),D+=1,E}function z(E){const y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function H(E,y){const F=i.get(E);if(E.isVideoTexture&&ct(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){const j=E.image;if(j===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(F,E,y);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+y)}function Y(E,y){const F=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Ce(F,E,y);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+y)}function A(E,y){const F=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Ce(F,E,y);return}n.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+y)}function re(E,y){const F=i.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&F.__version!==E.version){ke(F,E,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+y)}const fe={[Qd]:t.REPEAT,[Yi]:t.CLAMP_TO_EDGE,[Jd]:t.MIRRORED_REPEAT},k={[Jt]:t.NEAREST,[ZR]:t.NEAREST_MIPMAP_NEAREST,[hl]:t.NEAREST_MIPMAP_LINEAR,[dn]:t.LINEAR,[sf]:t.LINEAR_MIPMAP_NEAREST,[io]:t.LINEAR_MIPMAP_LINEAR},Ne={[e3]:t.NEVER,[o3]:t.ALWAYS,[t3]:t.LESS,[im]:t.LEQUAL,[n3]:t.EQUAL,[rm]:t.GEQUAL,[i3]:t.GREATER,[r3]:t.NOTEQUAL};function Pe(E,y){if(y.type===bi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===dn||y.magFilter===sf||y.magFilter===hl||y.magFilter===io||y.minFilter===dn||y.minFilter===sf||y.minFilter===hl||y.minFilter===io)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(E,t.TEXTURE_WRAP_S,fe[y.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,fe[y.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,fe[y.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,k[y.magFilter]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,k[y.minFilter]),y.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Ne[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Jt||y.minFilter!==hl&&y.minFilter!==io||y.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Z(E,y){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",R));const j=y.source;let J=h.get(j);J===void 0&&(J={},h.set(j,J));const ie=z(y);if(ie!==E.__cacheKey){J[ie]===void 0&&(J[ie]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,F=!0),J[ie].usedTimes++;const ue=J[E.__cacheKey];ue!==void 0&&(J[E.__cacheKey].usedTimes--,ue.usedTimes===0&&T(y)),E.__cacheKey=ie,E.__webglTexture=J[ie].texture}return F}function he(E,y,F){return Math.floor(Math.floor(E/F)/y)}function le(E,y,F,j){const ie=E.updateRanges;if(ie.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,y.width,y.height,F,j,y.data);else{ie.sort((me,ce)=>me.start-ce.start);let ue=0;for(let me=1;me<ie.length;me++){const ce=ie[ue],oe=ie[me],Ue=ce.start+ce.count,He=he(oe.start,y.width,4),it=he(ce.start,y.width,4);oe.start<=Ue+1&&He===it&&he(oe.start+oe.count-1,y.width,4)===He?ce.count=Math.max(ce.count,oe.start+oe.count-ce.start):(++ue,ie[ue]=oe)}ie.length=ue+1;const K=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),ge=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,y.width);for(let me=0,ce=ie.length;me<ce;me++){const oe=ie[me],Ue=Math.floor(oe.start/4),He=Math.ceil(oe.count/4),it=Ue%y.width,U=Math.floor(Ue/y.width),de=He,te=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,it),n.pixelStorei(t.UNPACK_SKIP_ROWS,U),n.texSubImage2D(t.TEXTURE_2D,0,it,U,de,te,F,j,y.data)}E.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,ge)}}function Ce(E,y,F){let j=t.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=t.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=t.TEXTURE_3D);const J=Z(E,y),ie=y.source;n.bindTexture(j,E.__webglTexture,t.TEXTURE0+F);const ue=i.get(ie);if(ie.version!==ue.__version||J===!0){if(n.activeTexture(t.TEXTURE0+F),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const te=Ke.getPrimaries(Ke.workingColorSpace),Se=y.colorSpace===Er?null:Ke.getPrimaries(y.colorSpace),pe=y.colorSpace===Er||te===Se?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment);let ee=x(y.image,!1,r.maxTextureSize);ee=xe(y,ee);const ge=o.convert(y.format,y.colorSpace),me=o.convert(y.type);let ce=w(y.internalFormat,ge,me,y.normalized,y.colorSpace,y.isVideoTexture);Pe(j,y);let oe;const Ue=y.mipmaps,He=y.isVideoTexture!==!0,it=ue.__version===void 0||J===!0,U=ie.dataReady,de=M(y,ee);if(y.isDepthTexture)ce=C(y.format===ro,y.type),it&&(He?n.texStorage2D(t.TEXTURE_2D,1,ce,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,ce,ee.width,ee.height,0,ge,me,null));else if(y.isDataTexture)if(Ue.length>0){He&&it&&n.texStorage2D(t.TEXTURE_2D,de,ce,Ue[0].width,Ue[0].height);for(let te=0,Se=Ue.length;te<Se;te++)oe=Ue[te],He?U&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,oe.width,oe.height,ge,me,oe.data):n.texImage2D(t.TEXTURE_2D,te,ce,oe.width,oe.height,0,ge,me,oe.data);y.generateMipmaps=!1}else He?(it&&n.texStorage2D(t.TEXTURE_2D,de,ce,ee.width,ee.height),U&&le(y,ee,ge,me)):n.texImage2D(t.TEXTURE_2D,0,ce,ee.width,ee.height,0,ge,me,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){He&&it&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,ce,Ue[0].width,Ue[0].height,ee.depth);for(let te=0,Se=Ue.length;te<Se;te++)if(oe=Ue[te],y.format!==di)if(ge!==null)if(He){if(U)if(y.layerUpdates.size>0){const pe=ix(oe.width,oe.height,y.format,y.type);for(const ne of y.layerUpdates){const be=oe.data.subarray(ne*pe/oe.data.BYTES_PER_ELEMENT,(ne+1)*pe/oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,ne,oe.width,oe.height,1,ge,be)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,ee.depth,ge,oe.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,te,ce,oe.width,oe.height,ee.depth,0,oe.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?U&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,ee.depth,ge,me,oe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,te,ce,oe.width,oe.height,ee.depth,0,ge,me,oe.data)}else{He&&it&&n.texStorage2D(t.TEXTURE_2D,de,ce,Ue[0].width,Ue[0].height);for(let te=0,Se=Ue.length;te<Se;te++)oe=Ue[te],y.format!==di?ge!==null?He?U&&n.compressedTexSubImage2D(t.TEXTURE_2D,te,0,0,oe.width,oe.height,ge,oe.data):n.compressedTexImage2D(t.TEXTURE_2D,te,ce,oe.width,oe.height,0,oe.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?U&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,oe.width,oe.height,ge,me,oe.data):n.texImage2D(t.TEXTURE_2D,te,ce,oe.width,oe.height,0,ge,me,oe.data)}else if(y.isDataArrayTexture)if(He){if(it&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,ce,ee.width,ee.height,ee.depth),U)if(y.layerUpdates.size>0){const te=ix(ee.width,ee.height,y.format,y.type);for(const Se of y.layerUpdates){const pe=ee.data.subarray(Se*te/ee.data.BYTES_PER_ELEMENT,(Se+1)*te/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Se,ee.width,ee.height,1,ge,me,pe)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,me,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ce,ee.width,ee.height,ee.depth,0,ge,me,ee.data);else if(y.isData3DTexture)He?(it&&n.texStorage3D(t.TEXTURE_3D,de,ce,ee.width,ee.height,ee.depth),U&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,me,ee.data)):n.texImage3D(t.TEXTURE_3D,0,ce,ee.width,ee.height,ee.depth,0,ge,me,ee.data);else if(y.isFramebufferTexture){if(it)if(He)n.texStorage2D(t.TEXTURE_2D,de,ce,ee.width,ee.height);else{let te=ee.width,Se=ee.height;for(let pe=0;pe<de;pe++)n.texImage2D(t.TEXTURE_2D,pe,ce,te,Se,0,ge,me,null),te>>=1,Se>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in t){const te=t.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ee.parentNode!==te){te.appendChild(ee),c.add(y),te.onpaint=Be=>{const Dt=Be.changedElements;for(const ft of c)Dt.includes(ft.image)&&(ft.needsUpdate=!0)},te.requestPaint();return}const Se=0,pe=t.RGBA,ne=t.RGBA,be=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,Se,pe,ne,be,ee),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(He&&it){const te=Tt(Ue[0]);n.texStorage2D(t.TEXTURE_2D,de,ce,te.width,te.height)}for(let te=0,Se=Ue.length;te<Se;te++)oe=Ue[te],He?U&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,ge,me,oe):n.texImage2D(t.TEXTURE_2D,te,ce,ge,me,oe);y.generateMipmaps=!1}else if(He){if(it){const te=Tt(ee);n.texStorage2D(t.TEXTURE_2D,de,ce,te.width,te.height)}U&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,me,ee)}else n.texImage2D(t.TEXTURE_2D,0,ce,ge,me,ee);p(y)&&g(j),ue.__version=ie.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ke(E,y,F){if(y.image.length!==6)return;const j=Z(E,y),J=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+F);const ie=i.get(J);if(J.version!==ie.__version||j===!0){n.activeTexture(t.TEXTURE0+F);const ue=Ke.getPrimaries(Ke.workingColorSpace),K=y.colorSpace===Er?null:Ke.getPrimaries(y.colorSpace),ee=y.colorSpace===Er||ue===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const ge=y.isCompressedTexture||y.image[0].isCompressedTexture,me=y.image[0]&&y.image[0].isDataTexture,ce=[];for(let ne=0;ne<6;ne++)!ge&&!me?ce[ne]=x(y.image[ne],!0,r.maxCubemapSize):ce[ne]=me?y.image[ne].image:y.image[ne],ce[ne]=xe(y,ce[ne]);const oe=ce[0],Ue=o.convert(y.format,y.colorSpace),He=o.convert(y.type),it=w(y.internalFormat,Ue,He,y.normalized,y.colorSpace),U=y.isVideoTexture!==!0,de=ie.__version===void 0||j===!0,te=J.dataReady;let Se=M(y,oe);Pe(t.TEXTURE_CUBE_MAP,y);let pe;if(ge){U&&de&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,it,oe.width,oe.height);for(let ne=0;ne<6;ne++){pe=ce[ne].mipmaps;for(let be=0;be<pe.length;be++){const Be=pe[be];y.format!==di?Ue!==null?U?te&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,0,0,Be.width,Be.height,Ue,Be.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,it,Be.width,Be.height,0,Be.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,0,0,Be.width,Be.height,Ue,He,Be.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,it,Be.width,Be.height,0,Ue,He,Be.data)}}}else{if(pe=y.mipmaps,U&&de){pe.length>0&&Se++;const ne=Tt(ce[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,it,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(me){U?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ce[ne].width,ce[ne].height,Ue,He,ce[ne].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,it,ce[ne].width,ce[ne].height,0,Ue,He,ce[ne].data);for(let be=0;be<pe.length;be++){const Dt=pe[be].image[ne].image;U?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,0,0,Dt.width,Dt.height,Ue,He,Dt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,it,Dt.width,Dt.height,0,Ue,He,Dt.data)}}else{U?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ue,He,ce[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,it,Ue,He,ce[ne]);for(let be=0;be<pe.length;be++){const Be=pe[be];U?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,0,0,Ue,He,Be.image[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,it,Ue,He,Be.image[ne])}}}p(y)&&g(t.TEXTURE_CUBE_MAP),ie.__version=J.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Le(E,y,F,j,J,ie){const ue=o.convert(F.format,F.colorSpace),K=o.convert(F.type),ee=w(F.internalFormat,ue,K,F.normalized,F.colorSpace),ge=i.get(y),me=i.get(F);if(me.__renderTarget=y,!ge.__hasExternalTextures){const ce=Math.max(1,y.width>>ie),oe=Math.max(1,y.height>>ie);J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?n.texImage3D(J,ie,ee,ce,oe,y.depth,0,ue,K,null):n.texImage2D(J,ie,ee,ce,oe,0,ue,K,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),qe(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,j,J,me.__webglTexture,0,kt(y)):(J===t.TEXTURE_2D||J>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,j,J,me.__webglTexture,ie),n.bindFramebuffer(t.FRAMEBUFFER,null)}function yt(E,y,F){if(t.bindRenderbuffer(t.RENDERBUFFER,E),y.depthBuffer){const j=y.depthTexture,J=j&&j.isDepthTexture?j.type:null,ie=C(y.stencilBuffer,J),ue=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;qe(y)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,kt(y),ie,y.width,y.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,kt(y),ie,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,ie,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,E)}else{const j=y.textures;for(let J=0;J<j.length;J++){const ie=j[J],ue=o.convert(ie.format,ie.colorSpace),K=o.convert(ie.type),ee=w(ie.internalFormat,ue,K,ie.normalized,ie.colorSpace);qe(y)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,kt(y),ee,y.width,y.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,kt(y),ee,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,ee,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function je(E,y,F){const j=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(y.depthTexture);if(J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),j){if(J.__webglInit===void 0&&(J.__webglInit=!0,y.depthTexture.addEventListener("dispose",R)),J.__webglTexture===void 0){J.__webglTexture=t.createTexture(),n.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture),Pe(t.TEXTURE_CUBE_MAP,y.depthTexture);const ge=o.convert(y.depthTexture.format),me=o.convert(y.depthTexture.type);let ce;y.depthTexture.format===rr?ce=t.DEPTH_COMPONENT24:y.depthTexture.format===ro&&(ce=t.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ce,y.width,y.height,0,ge,me,null)}}else H(y.depthTexture,0);const ie=J.__webglTexture,ue=kt(y),K=j?t.TEXTURE_CUBE_MAP_POSITIVE_X+F:t.TEXTURE_2D,ee=y.depthTexture.format===ro?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(y.depthTexture.format===rr)qe(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,K,ie,0,ue):t.framebufferTexture2D(t.FRAMEBUFFER,ee,K,ie,0);else if(y.depthTexture.format===ro)qe(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,K,ie,0,ue):t.framebufferTexture2D(t.FRAMEBUFFER,ee,K,ie,0);else throw new Error("Unknown depthTexture format")}function ot(E){const y=i.get(E),F=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){const j=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=j}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(F)for(let j=0;j<6;j++)je(y.__webglFramebuffer[j],E,j);else{const j=E.texture.mipmaps;j&&j.length>0?je(y.__webglFramebuffer[0],E,0):je(y.__webglFramebuffer,E,0)}else if(F){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=t.createRenderbuffer(),yt(y.__webglDepthbuffer[j],E,!1);else{const J=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[j];t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,ie)}}else{const j=E.texture.mipmaps;if(j&&j.length>0?n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),yt(y.__webglDepthbuffer,E,!1);else{const J=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,ie)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ut(E,y,F){const j=i.get(E);y!==void 0&&Le(j.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&ot(E)}function Ge(E){const y=E.texture,F=i.get(E),j=i.get(y);E.addEventListener("dispose",S);const J=E.textures,ie=E.isWebGLCubeRenderTarget===!0,ue=J.length>1;if(ue||(j.__webglTexture===void 0&&(j.__webglTexture=t.createTexture()),j.__version=y.version,s.memory.textures++),ie){F.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[K]=[];for(let ee=0;ee<y.mipmaps.length;ee++)F.__webglFramebuffer[K][ee]=t.createFramebuffer()}else F.__webglFramebuffer[K]=t.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)F.__webglFramebuffer[K]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(ue)for(let K=0,ee=J.length;K<ee;K++){const ge=i.get(J[K]);ge.__webglTexture===void 0&&(ge.__webglTexture=t.createTexture(),s.memory.textures++)}if(E.samples>0&&qe(E)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){const ee=J[K];F.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[K]);const ge=o.convert(ee.format,ee.colorSpace),me=o.convert(ee.type),ce=w(ee.internalFormat,ge,me,ee.normalized,ee.colorSpace,E.isXRRenderTarget===!0),oe=kt(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,oe,ce,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,F.__webglColorRenderbuffer[K])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),yt(F.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ie){n.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture),Pe(t.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps&&y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Le(F.__webglFramebuffer[K][ee],E,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee);else Le(F.__webglFramebuffer[K],E,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);p(y)&&g(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ue){for(let K=0,ee=J.length;K<ee;K++){const ge=J[K],me=i.get(ge);let ce=t.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ce,me.__webglTexture),Pe(ce,ge),Le(F.__webglFramebuffer,E,ge,t.COLOR_ATTACHMENT0+K,ce,0),p(ge)&&g(ce)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,j.__webglTexture),Pe(K,y),y.mipmaps&&y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Le(F.__webglFramebuffer[ee],E,y,t.COLOR_ATTACHMENT0,K,ee);else Le(F.__webglFramebuffer,E,y,t.COLOR_ATTACHMENT0,K,0);p(y)&&g(K),n.unbindTexture()}E.depthBuffer&&ot(E)}function Pt(E){const y=E.textures;for(let F=0,j=y.length;F<j;F++){const J=y[F];if(p(J)){const ie=_(E),ue=i.get(J).__webglTexture;n.bindTexture(ie,ue),g(ie),n.unbindTexture()}}}const St=[],nn=[];function O(E){if(E.samples>0){if(qe(E)===!1){const y=E.textures,F=E.width,j=E.height;let J=t.COLOR_BUFFER_BIT;const ie=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=i.get(E),K=y.length>1;if(K)for(let ge=0;ge<y.length;ge++)n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);const ee=E.texture.mipmaps;ee&&ee.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=t.STENCIL_BUFFER_BIT)),K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ue.__webglColorRenderbuffer[ge]);const me=i.get(y[ge]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,me,0)}t.blitFramebuffer(0,0,F,j,0,0,F,j,J,t.NEAREST),l===!0&&(St.length=0,nn.length=0,St.push(t.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.resolveDepthBuffer===!1&&(St.push(ie),nn.push(ie),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,nn)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,St))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let ge=0;ge<y.length;ge++){n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,ue.__webglColorRenderbuffer[ge]);const me=i.get(y[ge]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,me,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const y=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function kt(E){return Math.min(r.maxSamples,E.samples)}function qe(E){const y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ct(E){const y=s.render.frame;f.get(E)!==y&&(f.set(E,y),E.update())}function xe(E,y){const F=E.colorSpace,j=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Du&&F!==Er&&(Ke.getTransfer(F)===st?(j!==di||J!==Jn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",F)),y}function Tt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(u.width=E.naturalWidth||E.width,u.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(u.width=E.displayWidth,u.height=E.displayHeight):(u.width=E.width,u.height=E.height),u}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.getTextureUnits=$,this.setTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=A,this.setTextureCube=re,this.rebindTextures=ut,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=qe,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function LD(t,e){function n(i,r=Er){let o;const s=Ke.getTransfer(r);if(i===Jn)return t.UNSIGNED_BYTE;if(i===Qp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Jp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===sS)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===aS)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===rS)return t.BYTE;if(i===oS)return t.SHORT;if(i===Ca)return t.UNSIGNED_SHORT;if(i===Zp)return t.INT;if(i===ki)return t.UNSIGNED_INT;if(i===bi)return t.FLOAT;if(i===ir)return t.HALF_FLOAT;if(i===lS)return t.ALPHA;if(i===uS)return t.RGB;if(i===di)return t.RGBA;if(i===rr)return t.DEPTH_COMPONENT;if(i===ro)return t.DEPTH_STENCIL;if(i===cS)return t.RED;if(i===em)return t.RED_INTEGER;if(i===go)return t.RG;if(i===tm)return t.RG_INTEGER;if(i===nm)return t.RGBA_INTEGER;if(i===Ql||i===Jl||i===eu||i===tu)if(s===st)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ql)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ql)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eu)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===th||i===nh||i===ih)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===eh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===th)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===oh||i===sh||i===ah||i===lh||i===Iu||i===uh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===rh||i===oh)return s===st?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===sh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===ah)return o.COMPRESSED_R11_EAC;if(i===lh)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Iu)return o.COMPRESSED_RG11_EAC;if(i===uh)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ch||i===fh||i===dh||i===hh||i===ph||i===mh||i===gh||i===xh||i===_h||i===vh||i===yh||i===Sh||i===Mh||i===Eh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ch)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Th||i===bh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===wh)return s===st?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Ch||i===ku||i===Rh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Ah)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ku)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ra?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const ID=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kD=`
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

}`;class DD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new yS(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Fi({vertexShader:ID,fragmentShader:kD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Di(new fc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ND extends So{constructor(e,n){super();const i=this;let r=null,o=1,s=null,a="local-floor",l=1,u=null,f=null,c=null,d=null,h=null,m=null;const v=typeof XRWebGLBinding<"u",x=new DD,p={},g=n.getContextAttributes();let _=null,w=null;const C=[],M=[],R=new ht;let S=null;const P=new Qn;P.viewport=new Ot;const T=new Qn;T.viewport=new Ot;const L=[P,T],D=new W3;let V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=C[Z];return he===void 0&&(he=new pf,C[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=C[Z];return he===void 0&&(he=new pf,C[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=C[Z];return he===void 0&&(he=new pf,C[Z]=he),he.getHandSpace()};function N(Z){const he=M.indexOf(Z.inputSource);if(he===-1)return;const le=C[he];le!==void 0&&(le.update(Z.inputSource,Z.frame,u||s),le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",z);for(let Z=0;Z<C.length;Z++){const he=M[Z];he!==null&&(M[Z]=null,C[Z].disconnect(he))}V=null,$=null,x.reset();for(const Z in p)delete p[Z];e.setRenderTarget(_),h=null,d=null,c=null,r=null,w=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(r,n)),c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",G),r.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ce=null,ke=null;g.depth&&(ke=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,le=g.stencil?ro:rr,Ce=g.stencil?Ra:ki);const Le={colorFormat:n.RGBA8,depthFormat:ke,scaleFactor:o};c=this.getBinding(),d=c.createProjectionLayer(Le),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Li(d.textureWidth,d.textureHeight,{format:di,type:Jn,depthTexture:new _s(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(r,n,le),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new Li(h.framebufferWidth,h.framebufferHeight,{format:di,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await r.requestReferenceSpace(a),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(Z){for(let he=0;he<Z.removed.length;he++){const le=Z.removed[he],Ce=M.indexOf(le);Ce>=0&&(M[Ce]=null,C[Ce].disconnect(le))}for(let he=0;he<Z.added.length;he++){const le=Z.added[he];let Ce=M.indexOf(le);if(Ce===-1){for(let Le=0;Le<C.length;Le++)if(Le>=M.length){M.push(le),Ce=Le;break}else if(M[Le]===null){M[Le]=le,Ce=Le;break}if(Ce===-1)break}const ke=C[Ce];ke&&ke.connect(le)}}const H=new I,Y=new I;function A(Z,he,le){H.setFromMatrixPosition(he.matrixWorld),Y.setFromMatrixPosition(le.matrixWorld);const Ce=H.distanceTo(Y),ke=he.projectionMatrix.elements,Le=le.projectionMatrix.elements,yt=ke[14]/(ke[10]-1),je=ke[14]/(ke[10]+1),ot=(ke[9]+1)/ke[5],ut=(ke[9]-1)/ke[5],Ge=(ke[8]-1)/ke[0],Pt=(Le[8]+1)/Le[0],St=yt*Ge,nn=yt*Pt,O=Ce/(-Ge+Pt),kt=O*-Ge;if(he.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(kt),Z.translateZ(O),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ke[10]===-1)Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const qe=yt+O,ct=je+O,xe=St-kt,Tt=nn+(Ce-kt),E=ot*je/ct*qe,y=ut*je/ct*qe;Z.projectionMatrix.makePerspective(xe,Tt,E,y,qe,ct),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function re(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let he=Z.near,le=Z.far;x.texture!==null&&(x.depthNear>0&&(he=x.depthNear),x.depthFar>0&&(le=x.depthFar)),D.near=T.near=P.near=he,D.far=T.far=P.far=le,(V!==D.near||$!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,$=D.far),D.layers.mask=Z.layers.mask|6,P.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;const Ce=Z.parent,ke=D.cameras;re(D,Ce);for(let Le=0;Le<ke.length;Le++)re(ke[Le],Ce);ke.length===2?A(D,P,T):D.projectionMatrix.copy(P.projectionMatrix),fe(Z,D,Ce)};function fe(Z,he,le){le===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Lh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let k=null;function Ne(Z,he){if(f=he.getViewerPose(u||s),m=he,f!==null){const le=f.views;h!==null&&(e.setRenderTargetFramebuffer(w,h.framebuffer),e.setRenderTarget(w));let Ce=!1;le.length!==D.cameras.length&&(D.cameras.length=0,Ce=!0);for(let je=0;je<le.length;je++){const ot=le[je];let ut=null;if(h!==null)ut=h.getViewport(ot);else{const Pt=c.getViewSubImage(d,ot);ut=Pt.viewport,je===0&&(e.setRenderTargetTextures(w,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(w))}let Ge=L[je];Ge===void 0&&(Ge=new Qn,Ge.layers.enable(je),Ge.viewport=new Ot,L[je]=Ge),Ge.matrix.fromArray(ot.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(ot.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(ut.x,ut.y,ut.width,ut.height),je===0&&(D.matrix.copy(Ge.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ce===!0&&D.cameras.push(Ge)}const ke=r.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){c=i.getBinding();const je=c.getDepthInformation(le[0]);je&&je.isValid&&je.texture&&x.init(je,r.renderState)}if(ke&&ke.includes("camera-access")&&v){e.state.unbindTexture(),c=i.getBinding();for(let je=0;je<le.length;je++){const ot=le[je].camera;if(ot){let ut=p[ot];ut||(ut=new yS,p[ot]=ut);const Ge=c.getCameraImage(ot);ut.sourceTexture=Ge}}}}for(let le=0;le<C.length;le++){const Ce=M[le],ke=C[le];Ce!==null&&ke!==void 0&&ke.update(Ce,he,u||s)}k&&k(Z,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),m=null}const Pe=new wS;Pe.setAnimationLoop(Ne),this.setAnimationLoop=function(Z){k=Z},this.dispose=function(){}}}const FD=new Vt,LS=new Oe;LS.set(-1,0,0,0,1,0,0,0,1);function UD(t,e){function n(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,SS(t)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,g,_,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?o(x,p):p.isMeshLambertMaterial?(o(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(o(x,p),c(x,p)):p.isMeshPhongMaterial?(o(x,p),f(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(o(x,p),d(x,p),p.isMeshPhysicalMaterial&&h(x,p,w)):p.isMeshMatcapMaterial?(o(x,p),m(x,p)):p.isMeshDepthMaterial?o(x,p):p.isMeshDistanceMaterial?(o(x,p),v(x,p)):p.isMeshNormalMaterial?o(x,p):p.isLineBasicMaterial?(s(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,g,_):p.isSpriteMaterial?u(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,n(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,n(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Rn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,n(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Rn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,n(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,n(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const g=e.get(p),_=g.envMap,w=g.envMapRotation;_&&(x.envMap.value=_,x.envMapRotation.value.setFromMatrix4(FD.makeRotationFromEuler(w)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(LS),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,x.aoMapTransform))}function s(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,n(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,g,_){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*g,x.scale.value=_*.5,p.map&&(x.map.value=p.map,n(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,n(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function c(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function h(x,p,g){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=g.texture,x.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){const g=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(g.matrixWorld),x.nearDistance.value=g.shadow.camera.near,x.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function OD(t,e,n,i){let r={},o={},s=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,_){const w=_.program;i.uniformBlockBinding(g,w)}function u(g,_){let w=r[g.id];w===void 0&&(m(g),w=f(g),r[g.id]=w,g.addEventListener("dispose",x));const C=_.program;i.updateUBOMapping(g,C);const M=e.render.frame;o[g.id]!==M&&(d(g),o[g.id]=M)}function f(g){const _=c();g.__bindingPointIndex=_;const w=t.createBuffer(),C=g.__size,M=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,C,M),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,w),w}function c(){for(let g=0;g<a;g++)if(s.indexOf(g)===-1)return s.push(g),g;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){const _=r[g.id],w=g.uniforms,C=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let M=0,R=w.length;M<R;M++){const S=Array.isArray(w[M])?w[M]:[w[M]];for(let P=0,T=S.length;P<T;P++){const L=S[P];if(h(L,M,P,C)===!0){const D=L.__offset,V=Array.isArray(L.value)?L.value:[L.value];let $=0;for(let N=0;N<V.length;N++){const G=V[N],z=v(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,t.bufferSubData(t.UNIFORM_BUFFER,D+$,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):ArrayBuffer.isView(G)?L.__data.set(new G.constructor(G.buffer,G.byteOffset,L.__data.length)):(G.toArray(L.__data,$),$+=z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,D,L.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,_,w,C){const M=g.value,R=_+"_"+w;if(C[R]===void 0)return typeof M=="number"||typeof M=="boolean"?C[R]=M:ArrayBuffer.isView(M)?C[R]=M.slice():C[R]=M.clone(),!0;{const S=C[R];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return C[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function m(g){const _=g.uniforms;let w=0;const C=16;for(let R=0,S=_.length;R<S;R++){const P=Array.isArray(_[R])?_[R]:[_[R]];for(let T=0,L=P.length;T<L;T++){const D=P[T],V=Array.isArray(D.value)?D.value:[D.value];for(let $=0,N=V.length;$<N;$++){const G=V[$],z=v(G),H=w%C,Y=H%z.boundary,A=H+Y;w+=Y,A!==0&&C-A<z.storage&&(w+=C-A),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=w,w+=z.storage}}}const M=w%C;return M>0&&(w+=C-M),g.__size=w,g.__cache={},this}function v(g){const _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=48,_.storage=48):g.isMatrix4?(_.boundary=64,_.storage=64):g.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(_.boundary=16,_.storage=g.byteLength):De("WebGLRenderer: Unsupported uniform value type.",g),_}function x(g){const _=g.target;_.removeEventListener("dispose",x);const w=s.indexOf(_.__bindingPointIndex);s.splice(w,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete o[_.id]}function p(){for(const g in r)t.deleteBuffer(r[g]);s=[],r={},o={}}return{bind:l,update:u,dispose:p}}const BD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Si=null;function zD(){return Si===null&&(Si=new P3(BD,16,16,go,ir),Si.name="DFG_LUT",Si.minFilter=dn,Si.magFilter=dn,Si.wrapS=Yi,Si.wrapT=Yi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}class HD{constructor(e={}){const{canvas:n=a3(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Jn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;const v=h,x=new Set([nm,tm,em]),p=new Set([Jn,ki,Ca,Ra,Qp,Jp]),g=new Uint32Array(4),_=new Int32Array(4),w=new I;let C=null,M=null;const R=[],S=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let L=!1,D=null;this._outputColorSpace=$n;let V=0,$=0,N=null,G=-1,z=null;const H=new Ot,Y=new Ot;let A=null;const re=new at(0);let fe=0,k=n.width,Ne=n.height,Pe=1,Z=null,he=null;const le=new Ot(0,0,k,Ne),Ce=new Ot(0,0,k,Ne);let ke=!1;const Le=new _S;let yt=!1,je=!1;const ot=new Vt,ut=new I,Ge=new Ot,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function nn(){return N===null?Pe:1}let O=i;function kt(b,B){return n.getContext(b,B)}try{const b={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Kp}`),n.addEventListener("webglcontextlost",ne,!1),n.addEventListener("webglcontextrestored",be,!1),n.addEventListener("webglcontextcreationerror",Be,!1),O===null){const B="webgl2";if(O=kt(B,b),O===null)throw kt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw et("WebGLRenderer: "+b.message),b}let qe,ct,xe,Tt,E,y,F,j,J,ie,ue,K,ee,ge,me,ce,oe,Ue,He,it,U,de,te;function Se(){qe=new zI(O),qe.init(),U=new LD(O,qe),ct=new II(O,qe,e,U),xe=new RD(O,qe),ct.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),Tt=new GI(O),E=new mD,y=new PD(O,qe,xe,E,ct,U,Tt),F=new BI(T),j=new q3(O),de=new PI(O,j),J=new HI(O,j,Tt,de),ie=new XI(O,J,j,de,Tt),Ue=new WI(O,ct,y),me=new kI(E),ue=new pD(T,F,qe,ct,de,me),K=new UD(T,E),ee=new xD,ge=new ED(qe),oe=new RI(T,F,xe,ie,m,l),ce=new CD(T,ie,ct),te=new OD(O,Tt,ct,xe),He=new LI(O,qe,Tt),it=new VI(O,qe,Tt),Tt.programs=ue.programs,T.capabilities=ct,T.extensions=qe,T.properties=E,T.renderLists=ee,T.shadowMap=ce,T.state=xe,T.info=Tt}Se(),v!==Jn&&(P=new qI(v,n.width,n.height,r,o));const pe=new ND(T,O);this.xr=pe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=qe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=qe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(b){b!==void 0&&(Pe=b,this.setSize(k,Ne,!1))},this.getSize=function(b){return b.set(k,Ne)},this.setSize=function(b,B,q=!0){if(pe.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,Ne=B,n.width=Math.floor(b*Pe),n.height=Math.floor(B*Pe),q===!0&&(n.style.width=b+"px",n.style.height=B+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(k*Pe,Ne*Pe).floor()},this.setDrawingBufferSize=function(b,B,q){k=b,Ne=B,Pe=q,n.width=Math.floor(b*q),n.height=Math.floor(B*q),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(v===Jn){et("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){De("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(H)},this.getViewport=function(b){return b.copy(le)},this.setViewport=function(b,B,q,W){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,B,q,W),xe.viewport(H.copy(le).multiplyScalar(Pe).round())},this.getScissor=function(b){return b.copy(Ce)},this.setScissor=function(b,B,q,W){b.isVector4?Ce.set(b.x,b.y,b.z,b.w):Ce.set(b,B,q,W),xe.scissor(Y.copy(Ce).multiplyScalar(Pe).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(b){xe.setScissorTest(ke=b)},this.setOpaqueSort=function(b){Z=b},this.setTransparentSort=function(b){he=b},this.getClearColor=function(b){return b.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,q=!0){let W=0;if(b){let X=!1;if(N!==null){const ye=N.texture.format;X=x.has(ye)}if(X){const ye=N.texture.type,Ee=p.has(ye),ve=oe.getClearColor(),Te=oe.getClearAlpha(),Ae=ve.r,ze=ve.g,Xe=ve.b;Ee?(g[0]=Ae,g[1]=ze,g[2]=Xe,g[3]=Te,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Ae,_[1]=ze,_[2]=Xe,_[3]=Te,O.clearBufferiv(O.COLOR,0,_))}else W|=O.COLOR_BUFFER_BIT}B&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){n.removeEventListener("webglcontextlost",ne,!1),n.removeEventListener("webglcontextrestored",be,!1),n.removeEventListener("webglcontextcreationerror",Be,!1),oe.dispose(),ee.dispose(),ge.dispose(),E.dispose(),F.dispose(),ie.dispose(),de.dispose(),te.dispose(),ue.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",hm),pe.removeEventListener("sessionend",pm),Vr.stop()};function ne(b){b.preventDefault(),D0("WebGLRenderer: Context Lost."),L=!0}function be(){D0("WebGLRenderer: Context Restored."),L=!1;const b=Tt.autoReset,B=ce.enabled,q=ce.autoUpdate,W=ce.needsUpdate,X=ce.type;Se(),Tt.autoReset=b,ce.enabled=B,ce.autoUpdate=q,ce.needsUpdate=W,ce.type=X}function Be(b){et("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Dt(b){const B=b.target;B.removeEventListener("dispose",Dt),ft(B)}function ft(b){Oi(b),E.remove(b)}function Oi(b){const B=E.get(b).programs;B!==void 0&&(B.forEach(function(q){ue.releaseProgram(q)}),b.isShaderMaterial&&ue.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,q,W,X,ye){B===null&&(B=Pt);const Ee=X.isMesh&&X.matrixWorld.determinant()<0,ve=DS(b,B,q,W,X);xe.setMaterial(W,Ee);let Te=q.index,Ae=1;if(W.wireframe===!0){if(Te=J.getWireframeAttribute(q),Te===void 0)return;Ae=2}const ze=q.drawRange,Xe=q.attributes.position;let Re=ze.start*Ae,dt=(ze.start+ze.count)*Ae;ye!==null&&(Re=Math.max(Re,ye.start*Ae),dt=Math.min(dt,(ye.start+ye.count)*Ae)),Te!==null?(Re=Math.max(Re,0),dt=Math.min(dt,Te.count)):Xe!=null&&(Re=Math.max(Re,0),dt=Math.min(dt,Xe.count));const Nt=dt-Re;if(Nt<0||Nt===1/0)return;de.setup(X,W,ve,q,Te);let Lt,pt=He;if(Te!==null&&(Lt=j.get(Te),pt=it,pt.setIndex(Lt)),X.isMesh)W.wireframe===!0?(xe.setLineWidth(W.wireframeLinewidth*nn()),pt.setMode(O.LINES)):pt.setMode(O.TRIANGLES);else if(X.isLine){let rn=W.linewidth;rn===void 0&&(rn=1),xe.setLineWidth(rn*nn()),X.isLineSegments?pt.setMode(O.LINES):X.isLineLoop?pt.setMode(O.LINE_LOOP):pt.setMode(O.LINE_STRIP)}else X.isPoints?pt.setMode(O.POINTS):X.isSprite&&pt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))pt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const rn=X._multiDrawStarts,Me=X._multiDrawCounts,kn=X._multiDrawCount,Je=Te?j.get(Te).bytesPerElement:1,Xn=E.get(W).currentProgram.getUniforms();for(let _i=0;_i<kn;_i++)Xn.setValue(O,"_gl_DrawID",_i),pt.render(rn[_i]/Je,Me[_i])}else if(X.isInstancedMesh)pt.renderInstances(Re,Nt,X.count);else if(q.isInstancedBufferGeometry){const rn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Me=Math.min(q.instanceCount,rn);pt.renderInstances(Re,Nt,Me)}else pt.render(Re,Nt)};function xi(b,B,q){b.transparent===!0&&b.side===ji&&b.forceSinglePass===!1?(b.side=Rn,b.needsUpdate=!0,Wa(b,B,q),b.side=Ur,b.needsUpdate=!0,Wa(b,B,q),b.side=ji):Wa(b,B,q)}this.compile=function(b,B,q=null){q===null&&(q=b),M=ge.get(q),M.init(B),S.push(M),q.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),b!==q&&b.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights();const W=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ye=X.material;if(ye)if(Array.isArray(ye))for(let Ee=0;Ee<ye.length;Ee++){const ve=ye[Ee];xi(ve,q,X),W.add(ve)}else xi(ye,q,X),W.add(ye)}),M=S.pop(),W},this.compileAsync=function(b,B,q=null){const W=this.compile(b,B,q);return new Promise(X=>{function ye(){if(W.forEach(function(Ee){E.get(Ee).currentProgram.isReady()&&W.delete(Ee)}),W.size===0){X(b);return}setTimeout(ye,10)}qe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let pc=null;function IS(b){pc&&pc(b)}function hm(){Vr.stop()}function pm(){Vr.start()}const Vr=new wS;Vr.setAnimationLoop(IS),typeof self<"u"&&Vr.setContext(self),this.setAnimationLoop=function(b){pc=b,pe.setAnimationLoop(b),b===null?Vr.stop():Vr.start()},pe.addEventListener("sessionstart",hm),pe.addEventListener("sessionend",pm),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(b,B);const q=pe.enabled===!0&&pe.isPresenting===!0,W=P!==null&&(N===null||q)&&P.begin(T,N);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,B,N),M=ge.get(b,S.length),M.init(B),M.state.textureUnits=y.getTextureUnits(),S.push(M),ot.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Le.setFromProjectionMatrix(ot,Ai,B.reversedDepth),je=this.localClippingEnabled,yt=me.init(this.clippingPlanes,je),C=ee.get(b,R.length),C.init(),R.push(C),pe.enabled===!0&&pe.isPresenting===!0){const Ee=T.xr.getDepthSensingMesh();Ee!==null&&mc(Ee,B,-1/0,T.sortObjects)}mc(b,B,0,T.sortObjects),C.finish(),T.sortObjects===!0&&C.sort(Z,he),St=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,St&&oe.addToRenderList(C,b),this.info.render.frame++,yt===!0&&me.beginShadows();const X=M.state.shadowsArray;if(ce.render(X,b,B),yt===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&P.hasRenderPass())===!1){const Ee=C.opaque,ve=C.transmissive;if(M.setupLights(),B.isArrayCamera){const Te=B.cameras;if(ve.length>0)for(let Ae=0,ze=Te.length;Ae<ze;Ae++){const Xe=Te[Ae];gm(Ee,ve,b,Xe)}St&&oe.render(b);for(let Ae=0,ze=Te.length;Ae<ze;Ae++){const Xe=Te[Ae];mm(C,b,Xe,Xe.viewport)}}else ve.length>0&&gm(Ee,ve,b,B),St&&oe.render(b),mm(C,b,B)}N!==null&&$===0&&(y.updateMultisampleRenderTarget(N),y.updateRenderTargetMipmap(N)),W&&P.end(T),b.isScene===!0&&b.onAfterRender(T,b,B),de.resetDefaultState(),G=-1,z=null,S.pop(),S.length>0?(M=S[S.length-1],y.setTextureUnits(M.state.textureUnits),yt===!0&&me.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,R.pop(),R.length>0?C=R[R.length-1]:C=null,D!==null&&D.renderEnd()};function mc(b,B,q,W){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLightProbeGrid)M.pushLightProbeGrid(b);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Le.intersectsSprite(b)){W&&Ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ot);const Ee=ie.update(b),ve=b.material;ve.visible&&C.push(b,Ee,ve,q,Ge.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Le.intersectsObject(b))){const Ee=ie.update(b),ve=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ge.copy(b.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ge.copy(Ee.boundingSphere.center)),Ge.applyMatrix4(b.matrixWorld).applyMatrix4(ot)),Array.isArray(ve)){const Te=Ee.groups;for(let Ae=0,ze=Te.length;Ae<ze;Ae++){const Xe=Te[Ae],Re=ve[Xe.materialIndex];Re&&Re.visible&&C.push(b,Ee,Re,q,Ge.z,Xe)}}else ve.visible&&C.push(b,Ee,ve,q,Ge.z,null)}}const ye=b.children;for(let Ee=0,ve=ye.length;Ee<ve;Ee++)mc(ye[Ee],B,q,W)}function mm(b,B,q,W){const{opaque:X,transmissive:ye,transparent:Ee}=b;M.setupLightsView(q),yt===!0&&me.setGlobalState(T.clippingPlanes,q),W&&xe.viewport(H.copy(W)),X.length>0&&Ga(X,B,q),ye.length>0&&Ga(ye,B,q),Ee.length>0&&Ga(Ee,B,q),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function gm(b,B,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){const Re=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Li(1,1,{generateMipmaps:!0,type:Re?ir:Jn,minFilter:io,samples:Math.max(4,ct.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const ye=M.state.transmissionRenderTarget[W.id],Ee=W.viewport||H;ye.setSize(Ee.z*T.transmissionResolutionScale,Ee.w*T.transmissionResolutionScale);const ve=T.getRenderTarget(),Te=T.getActiveCubeFace(),Ae=T.getActiveMipmapLevel();T.setRenderTarget(ye),T.getClearColor(re),fe=T.getClearAlpha(),fe<1&&T.setClearColor(16777215,.5),T.clear(),St&&oe.render(q);const ze=T.toneMapping;T.toneMapping=Pi;const Xe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),yt===!0&&me.setGlobalState(T.clippingPlanes,W),Ga(b,q,W),y.updateMultisampleRenderTarget(ye),y.updateRenderTargetMipmap(ye),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let dt=0,Nt=B.length;dt<Nt;dt++){const Lt=B[dt],{object:pt,geometry:rn,material:Me,group:kn}=Lt;if(Me.side===ji&&pt.layers.test(W.layers)){const Je=Me.side;Me.side=Rn,Me.needsUpdate=!0,xm(pt,q,W,rn,Me,kn),Me.side=Je,Me.needsUpdate=!0,Re=!0}}Re===!0&&(y.updateMultisampleRenderTarget(ye),y.updateRenderTargetMipmap(ye))}T.setRenderTarget(ve,Te,Ae),T.setClearColor(re,fe),Xe!==void 0&&(W.viewport=Xe),T.toneMapping=ze}function Ga(b,B,q){const W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,ye=b.length;X<ye;X++){const Ee=b[X],{object:ve,geometry:Te,group:Ae}=Ee;let ze=Ee.material;ze.allowOverride===!0&&W!==null&&(ze=W),ve.layers.test(q.layers)&&xm(ve,B,q,Te,ze,Ae)}}function xm(b,B,q,W,X,ye){b.onBeforeRender(T,B,q,W,X,ye),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(T,B,q,W,b,ye),X.transparent===!0&&X.side===ji&&X.forceSinglePass===!1?(X.side=Rn,X.needsUpdate=!0,T.renderBufferDirect(q,B,W,X,b,ye),X.side=Ur,X.needsUpdate=!0,T.renderBufferDirect(q,B,W,X,b,ye),X.side=ji):T.renderBufferDirect(q,B,W,X,b,ye),b.onAfterRender(T,B,q,W,X,ye)}function Wa(b,B,q){B.isScene!==!0&&(B=Pt);const W=E.get(b),X=M.state.lights,ye=M.state.shadowsArray,Ee=X.state.version,ve=ue.getParameters(b,X.state,ye,B,q,M.state.lightProbeGridArray),Te=ue.getProgramCacheKey(ve);let Ae=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;const ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=F.get(b.envMap||W.environment,ze),W.envMapRotation=W.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Ae===void 0&&(b.addEventListener("dispose",Dt),Ae=new Map,W.programs=Ae);let Xe=Ae.get(Te);if(Xe!==void 0){if(W.currentProgram===Xe&&W.lightsStateVersion===Ee)return vm(b,ve),Xe}else ve.uniforms=ue.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,q,ve),b.onBeforeCompile(ve,T),Xe=ue.acquireProgram(ve,Te),Ae.set(Te,Xe),W.uniforms=ve.uniforms;const Re=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Re.clippingPlanes=me.uniform),vm(b,ve),W.needsLights=FS(b),W.lightsStateVersion=Ee,W.needsLights&&(Re.ambientLightColor.value=X.state.ambient,Re.lightProbe.value=X.state.probe,Re.directionalLights.value=X.state.directional,Re.directionalLightShadows.value=X.state.directionalShadow,Re.spotLights.value=X.state.spot,Re.spotLightShadows.value=X.state.spotShadow,Re.rectAreaLights.value=X.state.rectArea,Re.ltc_1.value=X.state.rectAreaLTC1,Re.ltc_2.value=X.state.rectAreaLTC2,Re.pointLights.value=X.state.point,Re.pointLightShadows.value=X.state.pointShadow,Re.hemisphereLights.value=X.state.hemi,Re.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Re.spotLightMatrix.value=X.state.spotLightMatrix,Re.spotLightMap.value=X.state.spotLightMap,Re.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=M.state.lightProbeGridArray.length>0,W.currentProgram=Xe,W.uniformsList=null,Xe}function _m(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=nu.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function vm(b,B){const q=E.get(b);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function kS(b,B){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;w.setFromMatrixPosition(B.matrixWorld);for(let q=0,W=b.length;q<W;q++){const X=b[q];if(X.texture!==null&&X.boundingBox.containsPoint(w))return X}return null}function DS(b,B,q,W,X){B.isScene!==!0&&(B=Pt),y.resetTextureUnits();const ye=B.fog,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,ve=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ke.workingColorSpace,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ae=F.get(W.envMap||Ee,Te),ze=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xe=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!q.morphAttributes.position,dt=!!q.morphAttributes.normal,Nt=!!q.morphAttributes.color;let Lt=Pi;W.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Lt=T.toneMapping);const pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rn=pt!==void 0?pt.length:0,Me=E.get(W),kn=M.state.lights;if(yt===!0&&(je===!0||b!==z)){const _t=b===z&&W.id===G;me.setState(W,b,_t)}let Je=!1;W.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==kn.state.version||Me.outputColorSpace!==ve||X.isBatchedMesh&&Me.batching===!1||!X.isBatchedMesh&&Me.batching===!0||X.isBatchedMesh&&Me.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Me.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Me.instancing===!1||!X.isInstancedMesh&&Me.instancing===!0||X.isSkinnedMesh&&Me.skinning===!1||!X.isSkinnedMesh&&Me.skinning===!0||X.isInstancedMesh&&Me.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Me.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Me.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Me.instancingMorph===!1&&X.morphTexture!==null||Me.envMap!==Ae||W.fog===!0&&Me.fog!==ye||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==me.numPlanes||Me.numIntersection!==me.numIntersection)||Me.vertexAlphas!==ze||Me.vertexTangents!==Xe||Me.morphTargets!==Re||Me.morphNormals!==dt||Me.morphColors!==Nt||Me.toneMapping!==Lt||Me.morphTargetsCount!==rn||!!Me.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Je=!0):(Je=!0,Me.__version=W.version);let Xn=Me.currentProgram;Je===!0&&(Xn=Wa(W,B,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,Xn,Me));let _i=!1,lr=!1,Mo=!1;const mt=Xn.getUniforms(),Ft=Me.uniforms;if(xe.useProgram(Xn.program)&&(_i=!0,lr=!0,Mo=!0),W.id!==G&&(G=W.id,lr=!0),Me.needsLights){const _t=kS(M.state.lightProbeGridArray,X);Me.lightProbeGrid!==_t&&(Me.lightProbeGrid=_t,lr=!0)}if(_i||z!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(O,"projectionMatrix",b.projectionMatrix),mt.setValue(O,"viewMatrix",b.matrixWorldInverse);const cr=mt.map.cameraPosition;cr!==void 0&&cr.setValue(O,ut.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&mt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&mt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),z!==b&&(z=b,lr=!0,Mo=!0)}if(Me.needsLights&&(kn.state.directionalShadowMap.length>0&&mt.setValue(O,"directionalShadowMap",kn.state.directionalShadowMap,y),kn.state.spotShadowMap.length>0&&mt.setValue(O,"spotShadowMap",kn.state.spotShadowMap,y),kn.state.pointShadowMap.length>0&&mt.setValue(O,"pointShadowMap",kn.state.pointShadowMap,y)),X.isSkinnedMesh){mt.setOptional(O,X,"bindMatrix"),mt.setOptional(O,X,"bindMatrixInverse");const _t=X.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),mt.setValue(O,"boneTexture",_t.boneTexture,y))}X.isBatchedMesh&&(mt.setOptional(O,X,"batchingTexture"),mt.setValue(O,"batchingTexture",X._matricesTexture,y),mt.setOptional(O,X,"batchingIdTexture"),mt.setValue(O,"batchingIdTexture",X._indirectTexture,y),mt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&mt.setValue(O,"batchingColorTexture",X._colorsTexture,y));const ur=q.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&Ue.update(X,q,Xn),(lr||Me.receiveShadow!==X.receiveShadow)&&(Me.receiveShadow=X.receiveShadow,mt.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Ft.envMapIntensity.value=B.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=zD()),lr){if(mt.setValue(O,"toneMappingExposure",T.toneMappingExposure),Me.needsLights&&NS(Ft,Mo),ye&&W.fog===!0&&K.refreshFogUniforms(Ft,ye),K.refreshMaterialUniforms(Ft,W,Pe,Ne,M.state.transmissionRenderTarget[b.id]),Me.needsLights&&Me.lightProbeGrid){const _t=Me.lightProbeGrid;Ft.probesSH.value=_t.texture,Ft.probesMin.value.copy(_t.boundingBox.min),Ft.probesMax.value.copy(_t.boundingBox.max),Ft.probesResolution.value.copy(_t.resolution)}nu.upload(O,_m(Me),Ft,y)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(nu.upload(O,_m(Me),Ft,y),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&mt.setValue(O,"center",X.center),mt.setValue(O,"modelViewMatrix",X.modelViewMatrix),mt.setValue(O,"normalMatrix",X.normalMatrix),mt.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const _t=W.uniformsGroups;for(let cr=0,Eo=_t.length;cr<Eo;cr++){const ym=_t[cr];te.update(ym,Xn),te.bind(ym,Xn)}}return Xn}function NS(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function FS(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,B,q){const W=E.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),E.get(b.texture).__webglTexture=B,E.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){const q=E.get(b);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const US=O.createFramebuffer();this.setRenderTarget=function(b,B=0,q=0){N=b,V=B,$=q;let W=null,X=!1,ye=!1;if(b){const ve=E.get(b);if(ve.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(O.FRAMEBUFFER,ve.__webglFramebuffer),H.copy(b.viewport),Y.copy(b.scissor),A=b.scissorTest,xe.viewport(H),xe.scissor(Y),xe.setScissorTest(A),G=-1;return}else if(ve.__webglFramebuffer===void 0)y.setupRenderTarget(b);else if(ve.__hasExternalTextures)y.rebindTextures(b,E.get(b.texture).__webglTexture,E.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ze=b.depthTexture;if(ve.__boundDepthTexture!==ze){if(ze!==null&&E.has(ze)&&(b.width!==ze.image.width||b.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(b)}}const Te=b.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);const Ae=E.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ae[B])?W=Ae[B][q]:W=Ae[B],X=!0):b.samples>0&&y.useMultisampledRTT(b)===!1?W=E.get(b).__webglMultisampledFramebuffer:Array.isArray(Ae)?W=Ae[q]:W=Ae,H.copy(b.viewport),Y.copy(b.scissor),A=b.scissorTest}else H.copy(le).multiplyScalar(Pe).floor(),Y.copy(Ce).multiplyScalar(Pe).floor(),A=ke;if(q!==0&&(W=US),xe.bindFramebuffer(O.FRAMEBUFFER,W)&&xe.drawBuffers(b,W),xe.viewport(H),xe.scissor(Y),xe.setScissorTest(A),X){const ve=E.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,ve.__webglTexture,q)}else if(ye){const ve=B;for(let Te=0;Te<b.textures.length;Te++){const Ae=E.get(b.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Ae.__webglTexture,q,ve)}}else if(b!==null&&q!==0){const ve=E.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,q)}G=-1},this.readRenderTargetPixels=function(b,B,q,W,X,ye,Ee,ve=0){if(!(b&&b.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=E.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee]),Te){xe.bindFramebuffer(O.FRAMEBUFFER,Te);try{const Ae=b.textures[ve],ze=Ae.format,Xe=Ae.type;if(b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve),!ct.textureFormatReadable(ze)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Xe)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-W&&q>=0&&q<=b.height-X&&O.readPixels(B,q,W,X,U.convert(ze),U.convert(Xe),ye)}finally{const Ae=N!==null?E.get(N).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(b,B,q,W,X,ye,Ee,ve=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=E.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee]),Te)if(B>=0&&B<=b.width-W&&q>=0&&q<=b.height-X){xe.bindFramebuffer(O.FRAMEBUFFER,Te);const Ae=b.textures[ve],ze=Ae.format,Xe=Ae.type;if(b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve),!ct.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Re),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(B,q,W,X,U.convert(ze),U.convert(Xe),0);const dt=N!==null?E.get(N).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,dt);const Nt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await l3(O,Nt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Re),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.deleteBuffer(Re),O.deleteSync(Nt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,q=0){const W=Math.pow(2,-q),X=Math.floor(b.image.width*W),ye=Math.floor(b.image.height*W),Ee=B!==null?B.x:0,ve=B!==null?B.y:0;y.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Ee,ve,X,ye),xe.unbindTexture()};const OS=O.createFramebuffer(),BS=O.createFramebuffer();this.copyTextureToTexture=function(b,B,q=null,W=null,X=0,ye=0){let Ee,ve,Te,Ae,ze,Xe,Re,dt,Nt;const Lt=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(q!==null)Ee=q.max.x-q.min.x,ve=q.max.y-q.min.y,Te=q.isBox3?q.max.z-q.min.z:1,Ae=q.min.x,ze=q.min.y,Xe=q.isBox3?q.min.z:0;else{const Ft=Math.pow(2,-X);Ee=Math.floor(Lt.width*Ft),ve=Math.floor(Lt.height*Ft),b.isDataArrayTexture?Te=Lt.depth:b.isData3DTexture?Te=Math.floor(Lt.depth*Ft):Te=1,Ae=0,ze=0,Xe=0}W!==null?(Re=W.x,dt=W.y,Nt=W.z):(Re=0,dt=0,Nt=0);const pt=U.convert(B.format),rn=U.convert(B.type);let Me;B.isData3DTexture?(y.setTexture3D(B,0),Me=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(y.setTexture2DArray(B,0),Me=O.TEXTURE_2D_ARRAY):(y.setTexture2D(B,0),Me=O.TEXTURE_2D),xe.activeTexture(O.TEXTURE0),xe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),xe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),xe.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);const kn=xe.getParameter(O.UNPACK_ROW_LENGTH),Je=xe.getParameter(O.UNPACK_IMAGE_HEIGHT),Xn=xe.getParameter(O.UNPACK_SKIP_PIXELS),_i=xe.getParameter(O.UNPACK_SKIP_ROWS),lr=xe.getParameter(O.UNPACK_SKIP_IMAGES);xe.pixelStorei(O.UNPACK_ROW_LENGTH,Lt.width),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Lt.height),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,Ae),xe.pixelStorei(O.UNPACK_SKIP_ROWS,ze),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,Xe);const Mo=b.isDataArrayTexture||b.isData3DTexture,mt=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){const Ft=E.get(b),ur=E.get(B),_t=E.get(Ft.__renderTarget),cr=E.get(ur.__renderTarget);xe.bindFramebuffer(O.READ_FRAMEBUFFER,_t.__webglFramebuffer),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,cr.__webglFramebuffer);for(let Eo=0;Eo<Te;Eo++)Mo&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,E.get(b).__webglTexture,X,Xe+Eo),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,E.get(B).__webglTexture,ye,Nt+Eo)),O.blitFramebuffer(Ae,ze,Ee,ve,Re,dt,Ee,ve,O.DEPTH_BUFFER_BIT,O.NEAREST);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||E.has(b)){const Ft=E.get(b),ur=E.get(B);xe.bindFramebuffer(O.READ_FRAMEBUFFER,OS),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,BS);for(let _t=0;_t<Te;_t++)Mo?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.__webglTexture,X,Xe+_t):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ft.__webglTexture,X),mt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ur.__webglTexture,ye,Nt+_t):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ur.__webglTexture,ye),X!==0?O.blitFramebuffer(Ae,ze,Ee,ve,Re,dt,Ee,ve,O.COLOR_BUFFER_BIT,O.NEAREST):mt?O.copyTexSubImage3D(Me,ye,Re,dt,Nt+_t,Ae,ze,Ee,ve):O.copyTexSubImage2D(Me,ye,Re,dt,Ae,ze,Ee,ve);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else mt?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Me,ye,Re,dt,Nt,Ee,ve,Te,pt,rn,Lt.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Me,ye,Re,dt,Nt,Ee,ve,Te,pt,Lt.data):O.texSubImage3D(Me,ye,Re,dt,Nt,Ee,ve,Te,pt,rn,Lt):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,Re,dt,Ee,ve,pt,rn,Lt.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,Re,dt,Lt.width,Lt.height,pt,Lt.data):O.texSubImage2D(O.TEXTURE_2D,ye,Re,dt,Ee,ve,pt,rn,Lt);xe.pixelStorei(O.UNPACK_ROW_LENGTH,kn),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Je),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,Xn),xe.pixelStorei(O.UNPACK_SKIP_ROWS,_i),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,lr),ye===0&&B.generateMipmaps&&O.generateMipmap(Me),xe.unbindTexture()},this.initRenderTarget=function(b){E.get(b).__webglFramebuffer===void 0&&y.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?y.setTextureCube(b,0):b.isData3DTexture?y.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?y.setTexture2DArray(b,0):y.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){V=0,$=0,N=null,xe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ke._getUnpackColorSpace()}}const Ax={Football:{primaryColor:62206,secondaryColor:5221630,accentColor:65415,nodePalette:[62206,5221630,65415,16741772],buildField:VD,cameraY:30,cameraZ:45,orbitSpeed:.03},Basketball:{primaryColor:16739125,secondaryColor:16752412,accentColor:16760331,nodePalette:[16739125,16752412,16760331,16765286],buildField:GD,cameraY:25,cameraZ:35,orbitSpeed:.04},Cricket:{primaryColor:65415,secondaryColor:448160,accentColor:5221630,nodePalette:[65415,448160,5221630,16765286],buildField:WD,cameraY:35,cameraZ:55,orbitSpeed:.02},Kabaddi:{primaryColor:16741772,secondaryColor:16196997,accentColor:7473591,nodePalette:[16741772,16196997,7473591,5032432],buildField:XD,cameraY:20,cameraZ:35,orbitSpeed:.05},Hockey:{primaryColor:5032432,secondaryColor:4415982,accentColor:3804323,nodePalette:[5032432,4415982,62206,65415],buildField:jD,cameraY:28,cameraZ:42,orbitSpeed:.035},Volleyball:{primaryColor:16765286,secondaryColor:15703296,accentColor:16739125,nodePalette:[16765286,15703296,16739125,62206],buildField:qD,cameraY:20,cameraZ:30,orbitSpeed:.04},Rugby:{primaryColor:448160,secondaryColor:1809066,accentColor:16741772,nodePalette:[448160,1809066,16741772,16765286],buildField:$D,cameraY:32,cameraZ:50,orbitSpeed:.025},Baseball:{primaryColor:16765286,secondaryColor:16752412,accentColor:16739125,nodePalette:[16765286,16752412,65415,5221630],buildField:YD,cameraY:30,cameraZ:40,orbitSpeed:.03}};function tt(t,e,n=.5){const i=new Ni({color:e,transparent:!0,opacity:n}),r=new Gt().setFromPoints(t);return new or(r,i)}function Pa(t,e,n=.4,i=64){const r=[];for(let o=0;o<=i;o++){const s=o/i*Math.PI*2;r.push(new I(Math.cos(s)*t,0,Math.sin(s)*t))}return tt(r,e,n)}function Hn(t,e,n,i,r,o=.5,s=!0){const a=[new I(t,0,e),new I(n,0,e),new I(n,0,i),new I(t,0,i)];return s&&a.push(new I(t,0,e)),tt(a,r,o)}function VD(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Hn(-46/2,-30/2,46/2,30/2,r,.55)),t.add(tt([new I(0,0,-30/2),new I(0,0,30/2)],o,.4)),t.add(Pa(6,o,.4));const a=8,l=14;t.add(Hn(-46/2,-l/2,-46/2+a,l/2,o,.4)),t.add(Hn(46/2-a,-l/2,46/2,l/2,o,.4));const u=new Ni({color:s,transparent:!0,opacity:.65}),f=(c,d)=>{const x=[new I(c,0,-3),new I(c+d*2,0,-3),new I(c+d*2,0,3),new I(c,0,3),new I(c,3.5,3),new I(c,3.5,-3),new I(c,0,-3),new I(c,3.5,-3),new I(c+d*2,3.5,-3),new I(c+d*2,0,-3),new I(c+d*2,3.5,-3),new I(c+d*2,3.5,3),new I(c+d*2,0,3),new I(c+d*2,3.5,3),new I(c,3.5,3)],p=new Gt().setFromPoints(x);return new or(p,u)};t.add(f(-46/2,-1)),t.add(f(46/2,1))}function GD(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Hn(-28/2,-15/2,28/2,15/2,r,.55)),t.add(tt([new I(0,0,-15/2),new I(0,0,15/2)],o,.4)),t.add(Pa(3.6,o,.4));const a=f=>{const c=[];for(let d=0;d<=48;d++){const h=-Math.PI/2+d/48*Math.PI;c.push(new I(f+Math.cos(h)*6.75,0,Math.sin(h)*6.75))}return c.unshift(new I(f,0,-15/2)),c.push(new I(f,0,15/2)),tt(c,s,.4)};t.add(a(-28/2+1.25)),t.add(a(28/2-1.25)),t.add(Hn(-28/2,-2.45,-28/2+5.8,2.45,o,.35)),t.add(Hn(28/2-5.8,-2.45,28/2,2.45,o,.35));const l=new Ni({color:s,transparent:!0,opacity:.7}),u=f=>{const c=[];for(let h=0;h<=32;h++){const m=h/32*Math.PI*2;c.push(new I(f+Math.cos(m)*.45,3.05,Math.sin(m)*.45))}const d=new Gt().setFromPoints(c);return new or(d,l)};t.add(u(-28/2+1.25)),t.add(u(28/2-1.25))}function WD(t,e){const i=e.primaryColor,r=e.secondaryColor,o=e.accentColor,s=[];for(let u=0;u<=128;u++){const f=u/128*Math.PI*2;s.push(new I(Math.cos(f)*22,0,Math.sin(f)*22*.65))}t.add(tt(s,i,.5));const a=[];for(let u=0;u<=64;u++){const f=u/64*Math.PI*2;a.push(new I(Math.cos(f)*22*.45,0,Math.sin(f)*22*.45*.65))}t.add(tt(a,r,.35)),t.add(Hn(-1,-10,1,10,o,.55)),t.add(tt([new I(-2,0,-8.5),new I(2,0,-8.5)],i,.7)),t.add(tt([new I(-2,0,8.5),new I(2,0,8.5)],i,.7));const l=u=>{for(let f=-1;f<=1;f++)t.add(tt([new I(f*.23,0,u),new I(f*.23,.72,u)],o,.9))};l(-9.1),l(9.1)}function XD(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Hn(-13/2,-10/2,13/2,10/2,r,.55)),t.add(tt([new I(-13/2,0,0),new I(13/2,0,0)],s,.65)),t.add(tt([new I(-13/2,0,-10/2+3),new I(13/2,0,-10/2+3)],o,.4)),t.add(tt([new I(-13/2,0,10/2-3),new I(13/2,0,10/2-3)],o,.4));const a=new Ni({color:s,transparent:!0,opacity:.5}),l=new Gt().setFromPoints([new I(-13/2,0,-10/2),new I(13/2,0,-10/2)]),u=new Gt().setFromPoints([new I(-13/2,0,10/2),new I(13/2,0,10/2)]);t.add(new or(l,a)),t.add(new or(u,a)),t.add(Pa(.5,r,.8,32))}function jD(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Hn(-55/2,-27/2,55/2,27/2,r,.5)),t.add(tt([new I(0,0,-27/2),new I(0,0,27/2)],o,.35));const a=d=>{const h=[];for(let m=0;m<=64;m++){const v=-Math.PI/2+m/64*Math.PI;h.push(new I(d+Math.cos(v)*14.63,0,Math.sin(v)*14.63))}return h.unshift(new I(d,0,-14.63)),h.push(new I(d,0,14.63)),tt(h,s,.45)};t.add(a(-55/2+1)),t.add(a(55/2-1));const l=new Ni({color:s,transparent:!0,opacity:.8}),u=d=>{const h=[];for(let v=0;v<=16;v++){const x=v/16*Math.PI*2;h.push(new I(d+Math.cos(x)*.3,0,Math.sin(x)*.3))}const m=new Gt().setFromPoints(h);return new or(m,l)};t.add(u(-55/2+6.4)),t.add(u(55/2-6.4));const f=new Ni({color:s,transparent:!0,opacity:.7}),c=(d,h)=>{const p=[new I(d,0,-1.83),new I(d+h*1.5,0,-1.83),new I(d+h*1.5,2.14,-1.83),new I(d,2.14,-1.83),new I(d,0,-1.83),new I(d,0,1.83),new I(d,2.14,1.83),new I(d,2.14,-1.83),new I(d+h*1.5,2.14,-1.83),new I(d+h*1.5,2.14,1.83),new I(d,2.14,1.83),new I(d,0,1.83)],g=new Gt().setFromPoints(p);return new or(g,f)};t.add(c(-55/2,-1)),t.add(c(55/2,1))}function qD(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Hn(-18/2,-9/2,18/2,9/2,r,.55)),t.add(tt([new I(-18/2,0,-3),new I(18/2,0,-3)],o,.4)),t.add(tt([new I(-18/2,0,3),new I(18/2,0,3)],o,.4)),new Ni({color:s,transparent:!0,opacity:.55});const a=2.43;t.add(tt([new I(-18/2-.5,0,0),new I(-18/2-.5,a,0)],s,.6)),t.add(tt([new I(18/2+.5,0,0),new I(18/2+.5,a,0)],s,.6)),t.add(tt([new I(-18/2-.5,a,0),new I(18/2+.5,a,0)],s,.7));for(let l=-18/2;l<=18/2;l+=1.5)t.add(tt([new I(l,0,0),new I(l,a,0)],s,.2))}function $D(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Hn(-70/2,-33/2,70/2,33/2,r,.5)),t.add(Hn(-70/2,-33/2,70/2,-33/2+10,o,.3)),t.add(Hn(-70/2,33/2-10,70/2,33/2,o,.3)),t.add(tt([new I(-70/2,0,-33/2+10),new I(70/2,0,-33/2+10)],s,.55)),t.add(tt([new I(-70/2,0,33/2-10),new I(70/2,0,33/2-10)],s,.55)),t.add(tt([new I(-70/2,0,-33/2+22),new I(70/2,0,-33/2+22)],o,.35)),t.add(tt([new I(-70/2,0,33/2-22),new I(70/2,0,33/2-22)],o,.35)),t.add(tt([new I(-70/2,0,0),new I(70/2,0,0)],o,.4));const a=l=>{t.add(tt([new I(-2.8,0,l),new I(-2.8,8,l)],s,.7)),t.add(tt([new I(2.8,0,l),new I(2.8,8,l)],s,.7)),t.add(tt([new I(-2.8,8*.45,l),new I(2.8,8*.45,l)],s,.65))};a(-33/2),a(33/2)}function YD(t,e){const n=e.primaryColor,i=e.secondaryColor,r=e.accentColor,o=12;t.add(tt([new I(0,0,0),new I(o,0,o),new I(0,0,o*2),new I(-o,0,o),new I(0,0,0)],n,.6));const s=new Ni({color:r,transparent:!0,opacity:.85}),a=(c,d)=>{const m=new Gt().setFromPoints([new I(c-.5,0,d-.5),new I(c+.5,0,d-.5),new I(c+.5,0,d+.5),new I(c-.5,0,d+.5),new I(c-.5,0,d-.5)]);return new or(m,s)};t.add(a(0,0)),t.add(a(o,o)),t.add(a(0,o*2)),t.add(a(-o,o)),t.add(Pa(.9,i,.5,32)),new Jo().position.set(0,0,o);const u=Pa(.9,r,.7,32);u.position.set(0,0,o),t.add(u);const f=[];for(let c=0;c<=64;c++){const d=c/64*Math.PI+Math.PI/4;f.push(new I(Math.cos(d)*30,0,o+Math.sin(d)*30))}t.add(tt(f,i,.35)),t.add(tt([new I(0,0,0),new I(25,0,25)],i,.3)),t.add(tt([new I(0,0,0),new I(-25,0,25)],i,.3))}function KD({sport:t="Football"}){const e=rt.useRef(null);return rt.useEffect(()=>{if(!e.current)return;const n=Ax[t]||Ax.Football,i=e.current.clientWidth,r=e.current.clientHeight,o=new w3,s=new Qn(60,i/r,.1,1e3);s.position.set(0,n.cameraY,n.cameraZ),s.lookAt(0,0,0);const a=new HD({alpha:!0,antialias:!0});a.setSize(i,r),a.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.current.appendChild(a.domElement),n.buildField(o,n);const l=t==="Kabaddi"||t==="Volleyball"?12:18,u=[],f=[],c=new Jo,h={Football:{x:22,z:14},Basketball:{x:13,z:7},Cricket:{x:18,z:12},Kabaddi:{x:6,z:4.5},Hockey:{x:26,z:12},Volleyball:{x:8,z:4},Rugby:{x:33,z:14},Baseball:{x:14,z:14}}[t]||{x:20,z:12};for(let S=0;S<l;S++){const P=new am(.45,12,12),T=n.nodePalette[S%n.nodePalette.length],L=new sm({color:T,transparent:!0,opacity:.85}),D=new Di(P,L);D.position.set((Math.random()-.5)*h.x*2,.5+Math.random()*1.5,(Math.random()-.5)*h.z*2),c.add(D),u.push(D),f.push(new I((Math.random()-.5)*.05,(Math.random()-.5)*.02,(Math.random()-.5)*.05))}o.add(c);const m=new Ni({color:16777215,transparent:!0,opacity:.12}),v=12;let x=null,p=0,g=n.cameraY;const _=S=>{const P=S.clientX/window.innerWidth*2-1,T=-(S.clientY/window.innerHeight)*2+1;p=P*12,g=n.cameraY+T*8};window.addEventListener("mousemove",_);let w;const C=new X3,M=()=>{w=requestAnimationFrame(M);const S=C.getElapsedTime();u.forEach((T,L)=>{const D=f[L];T.position.add(D),Math.abs(T.position.x)>h.x&&(D.x*=-1),Math.abs(T.position.z)>h.z&&(D.z*=-1),(T.position.y>3||T.position.y<.3)&&(D.y*=-1),T.position.y+=Math.sin(S+L)*.005}),x&&o.remove(x);const P=[];for(let T=0;T<u.length;T++)for(let L=T+1;L<u.length;L++)u[T].position.distanceTo(u[L].position)<v&&(P.push(u[T].position.clone()),P.push(u[L].position.clone()));if(P.length>0){const T=new Gt().setFromPoints(P);x=new D3(T,m),o.add(x)}s.position.x+=(p-s.position.x)*.05,s.position.y+=(g-s.position.y)*.05,s.lookAt(0,0,0),o.rotation.y=S*n.orbitSpeed,a.render(o,s)};M();const R=()=>{if(!e.current)return;const S=e.current.clientWidth,P=e.current.clientHeight;s.aspect=S/P,s.updateProjectionMatrix(),a.setSize(S,P)};return window.addEventListener("resize",R),()=>{cancelAnimationFrame(w),window.removeEventListener("mousemove",_),window.removeEventListener("resize",R),e.current&&a.domElement&&e.current.removeChild(a.domElement),a.dispose()}},[t]),Q.jsx("div",{ref:e,style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",overflow:"hidden",pointerEvents:"none",zIndex:0,transition:"opacity 0.5s ease"}})}function ZD(){const[t,e]=rt.useState("idle"),[n,i]=rt.useState([]),[r,o]=rt.useState(""),[s,a]=rt.useState(null),[l,u]=rt.useState(null),[f,c]=rt.useState(null),[d,h]=rt.useState(null),m=rt.useRef(null),v=rt.useCallback(async g=>{e("running"),i([]),o(""),a(null),u(null),c(null),h(null);const _=new AbortController;m.current=_;try{const w=await fetch("/scout/stream",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g),signal:_.signal});if(!w.ok)throw new Error(`Server error: ${w.status}`);const C=w.body.getReader(),M=new TextDecoder;let R="";for(;;){const{done:S,value:P}=await C.read();if(S)break;R+=M.decode(P,{stream:!0});const T=R.split(`
`);R=T.pop();for(const L of T){if(!L.startsWith("data: "))continue;const D=L.slice(6).trim();if(!D)continue;let V;try{V=JSON.parse(D)}catch{continue}V.type==="agent_start"&&i($=>[...$,{...V,status:"running",startedAt:Date.now()}]),V.type==="agent_done"&&(i($=>$.map(N=>N.agent===V.agent?{...N,status:"done",result:V.data}:N)),V.agent==="Pattern Analyst"&&u(V.data),V.agent==="HF Validator"&&c(V.data)),V.type==="report_chunk"&&o($=>$+V.text),V.type==="summary"&&a(V.raw_data),V.type==="done"&&e("done"),V.type==="error"&&(h(V.message),e("error"))}}}catch(w){w.name!=="AbortError"&&(h(w.message),e("error"))}},[]),x=rt.useCallback(()=>{var g;(g=m.current)==null||g.abort(),e("idle")},[]),p=rt.useCallback(()=>{e("idle"),i([]),o(""),a(null),u(null),c(null),h(null)},[]);return{status:t,agents:n,reportText:r,rawData:s,patterns:l,hfScore:f,error:d,startScouting:v,abort:x,reset:p}}function QD(){var g;const{status:t,agents:e,reportText:n,patterns:i,hfScore:r,error:o,startScouting:s,abort:a,reset:l}=ZD(),[u,f]=rt.useState(""),[c,d]=rt.useState("report"),[h,m]=rt.useState("Football"),v=_=>{f(_.team_name),d("report"),s(_)},x=t==="running",p=t==="done";return Q.jsxs("div",{style:{...Ve.page,position:"relative",overflowX:"hidden"},className:"animate-fade-in",children:[Q.jsx(KD,{sport:h}),Q.jsx("header",{style:Ve.header,children:Q.jsxs("div",{style:Ve.headerInner,children:[Q.jsxs("div",{style:Ve.logo,children:[Q.jsxs("div",{style:Ve.logoImgContainer,children:[Q.jsx("img",{src:"/ghost_avatar.png",alt:"CoachGhost Logo",style:Ve.logoImg}),Q.jsx("div",{style:Ve.logoGlow})]}),Q.jsx("span",{style:Ve.logoText,children:"CoachGhost"}),Q.jsx("span",{style:Ve.logoBadge,children:"PRO ANALYTICS v2.5"})]}),Q.jsx("div",{style:Ve.headerRight,children:Q.jsxs("span",{style:Ve.poweredBy,children:[Q.jsx(Gv,{size:12,color:"var(--accent-mint)",style:{marginRight:6}}),"Aurora Core Orchestrator"]})})]})}),Q.jsx("main",{style:Ve.main,children:Q.jsxs("div",{style:Ve.grid,children:[Q.jsxs("div",{style:Ve.left,children:[Q.jsx(LE,{onSubmit:v,isRunning:x,onAbort:a,onSportChange:m}),p&&Q.jsxs("button",{onClick:l,style:Ve.newScoutBtn,children:[Q.jsx(gE,{size:16})," Start a new scouting run"]}),Q.jsxs("div",{style:Ve.stackCard,className:"glass-panel",children:[Q.jsxs("p",{style:Ve.stackLabel,children:[Q.jsx(SE,{size:11,style:{marginRight:6}}),"ACTIVE INTELLIGENCE STACK"]}),Q.jsx("div",{style:Ve.stackList,children:[{name:"Gemini 2.5 Flash",role:"Comprehending match video",color:"var(--accent-mint)"},{name:"Llama 3.3 70B",role:"Tactical analysis",color:"var(--accent-cyan)"},{name:"Llama 3.3 (Streamed)",role:"Scouting report generator",color:"var(--accent-blue)"},{name:"BART-large-MNLI",role:"Actionability validation",color:"var(--accent-pink)"}].map(_=>Q.jsxs("div",{style:Ve.stackRow,children:[Q.jsx("div",{style:{...Ve.dot,background:_.color,boxShadow:`0 0 6px ${_.color}`}}),Q.jsxs("div",{style:Ve.stackMeta,children:[Q.jsx("span",{style:Ve.stackName,children:_.name}),Q.jsx("span",{style:Ve.stackRole,children:_.role})]})]},_.name))})]})]}),Q.jsxs("div",{style:Ve.right,children:[o&&Q.jsxs("div",{style:Ve.errorBox,children:[Q.jsx("strong",{children:"Orchestration Error:"})," ",o]}),e.length>0&&Q.jsx(DE,{agents:e}),t==="idle"&&e.length===0&&Q.jsxs("div",{style:Ve.heroContainer,className:"glass-panel",children:[Q.jsxs("div",{style:Ve.heroLeft,children:[Q.jsx("h1",{style:Ve.heroTitle,children:"Unlock Professional Scouting Tactics Instantly"}),Q.jsx("p",{style:Ve.heroText,children:"CoachGhost orchestrates multiple cutting-edge AI agents to scan opponent video files, extract structured tactical patterns, and compile complete, locker-room ready scouting reports in under 90 seconds."}),Q.jsxs("div",{style:Ve.heroBadges,children:[Q.jsxs("span",{style:Ve.heroBadge,children:[Q.jsx(Pp,{size:12,color:"var(--accent-cyan)"})," Live SSE Stream"]}),Q.jsxs("span",{style:Ve.heroBadge,children:[Q.jsx(Rp,{size:12,color:"var(--accent-mint)"})," Gemini Video AI"]}),Q.jsxs("span",{style:Ve.heroBadge,children:[Q.jsx(Hv,{size:12,color:"var(--accent-blue)"})," Llama 70B Reasoner"]})]})]}),Q.jsxs("div",{style:Ve.heroRight,children:[Q.jsx("img",{src:"/scouting_hero.png",alt:"Tactical HUD preview",style:Ve.heroImg}),Q.jsx("div",{style:Ve.heroImgOverlay})]})]}),n&&Q.jsxs("div",{style:Ve.tabsContainer,className:"glass-panel",children:[Q.jsxs("button",{onClick:()=>d("report"),style:{...Ve.tabBtn,...c==="report"?Ve.tabBtnActive:{}},children:[Q.jsx(Vv,{size:14,style:{marginRight:6}}),"Scouting Report"]}),Q.jsxs("button",{onClick:()=>d("insights"),style:{...Ve.tabBtn,...c==="insights"?Ve.tabBtnActive:{},animation:t==="done"&&c!=="insights"?"breathe 3s infinite":"none"},children:[Q.jsx(TE,{size:14,style:{marginRight:6}}),"Tactical Insights ",((g=i==null?void 0:i.critical_vulnerabilities)==null?void 0:g.length)>0&&`(${i.critical_vulnerabilities.length})`]})]}),Q.jsx(AR,{reportText:n,patterns:i,hfScore:r,teamName:u,status:t,activeTab:c})]})]})}),Q.jsx("style",{children:`
        .markdown-body h1 { font-size: 24px; font-weight: 700; color: var(--text); margin: 0 0 20px; border-bottom: 1px solid var(--border); padding-bottom: 8px; }
        .markdown-body h2 { font-size: 18px; font-weight: 600; color: var(--accent-cyan); margin: 28px 0 12px; letter-spacing: 0.01em; display: flex; align-items: center; }
        .markdown-body h3 { font-size: 15px; font-weight: 600; color: var(--accent-blue); margin: 20px 0 8px; }
        .markdown-body p { margin: 0 0 14px; line-height: 1.7; color: var(--text-muted); }
        .markdown-body ul, .markdown-body ol { margin: 0 0 16px 22px; color: var(--text-muted); }
        .markdown-body li { margin-bottom: 6px; line-height: 1.6; }
        .markdown-body strong { color: var(--text); font-weight: 600; }
        .markdown-body hr { border: none; border-top: 1px solid var(--border); margin: 24px 0; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `})]})}const Ve={page:{minHeight:"100vh",background:"var(--bg)"},header:{borderBottom:"1px solid var(--border)",background:"rgba(7, 11, 19, 0.75)",backdropFilter:"blur(12px)",position:"sticky",top:0,zIndex:100},headerInner:{maxWidth:1280,margin:"0 auto",padding:"0 24px",height:64,display:"flex",alignItems:"center",justifyContent:"space-between"},logo:{display:"flex",alignItems:"center",gap:16},logoImgContainer:{position:"relative",width:38,height:38,marginRight:4,flexShrink:0},logoImg:{width:"100%",height:"100%",borderRadius:"50%",border:"1.5px solid var(--accent-mint)",objectFit:"cover",zIndex:2,position:"relative"},logoGlow:{position:"absolute",top:0,left:0,right:0,bottom:0,background:"var(--accent-mint)",filter:"blur(8px)",borderRadius:"50%",opacity:.6,animation:"breathe 2.5s infinite ease-in-out"},logoText:{fontSize:19,fontWeight:700,color:"var(--text)",letterSpacing:"-0.01em",marginLeft:2},logoBadge:{fontSize:9,fontWeight:700,background:"rgba(0, 255, 135, 0.08)",color:"var(--accent-mint)",padding:"3px 8px",borderRadius:4,border:"1px solid rgba(0, 255, 135, 0.2)",letterSpacing:"0.08em",marginLeft:8},headerRight:{},poweredBy:{display:"flex",alignItems:"center",fontSize:11,color:"var(--text-muted)",background:"rgba(255,255,255,0.02)",padding:"5px 12px",borderRadius:100,border:"1px solid var(--border)"},main:{maxWidth:1280,margin:"0 auto",padding:"40px 24px"},grid:{display:"grid",gridTemplateColumns:"400px 1fr",gap:32,alignItems:"start"},left:{display:"flex",flexDirection:"column",gap:20},right:{display:"flex",flexDirection:"column",gap:20},newScoutBtn:{display:"flex",alignItems:"center",justifyContent:"center",gap:8,background:"rgba(0, 242, 254, 0.06)",border:"1px solid rgba(0, 242, 254, 0.25)",borderRadius:12,padding:"13px 0",color:"var(--accent-cyan)",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s",":hover":{background:"rgba(0, 242, 254, 0.12)",borderColor:"var(--accent-cyan)"}},stackCard:{borderRadius:16,padding:"20px 24px"},stackLabel:{display:"flex",alignItems:"center",fontSize:11,fontWeight:700,letterSpacing:"0.12em",color:"var(--text-muted)",marginBottom:16},stackList:{display:"flex",flexDirection:"column",gap:12},stackRow:{display:"flex",alignItems:"center",gap:12},dot:{width:6,height:6,borderRadius:"50%",flexShrink:0},stackMeta:{display:"flex",flexDirection:"column",gap:2},stackName:{fontSize:13,fontWeight:600,color:"var(--text)"},stackRole:{fontSize:11,color:"var(--text-muted)"},errorBox:{background:"rgba(255, 117, 140, 0.08)",border:"1px solid rgba(255, 117, 140, 0.25)",borderRadius:12,padding:"16px 20px",color:"var(--red)",fontSize:13,boxShadow:"0 0 16px rgba(255, 117, 140, 0.05)"},heroContainer:{display:"grid",gridTemplateColumns:"1.2fr 1fr",borderRadius:20,overflow:"hidden",padding:32,gap:24,minHeight:320,background:"linear-gradient(135deg, rgba(14, 22, 38, 0.5) 0%, rgba(9, 14, 26, 0.3) 100%)"},heroLeft:{display:"flex",flexDirection:"column",justifyContent:"center",gap:16},heroTitle:{fontSize:28,fontWeight:700,lineHeight:1.25,letterSpacing:"-0.02em",background:"linear-gradient(90deg, #e2e8f0 0%, #94a3b8 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},heroText:{fontSize:14,color:"var(--text-muted)",lineHeight:1.7},heroBadges:{display:"flex",flexWrap:"wrap",gap:8,marginTop:8},heroBadge:{display:"flex",alignItems:"center",gap:6,fontSize:11,fontWeight:600,color:"var(--text-muted)",background:"rgba(255,255,255,0.03)",padding:"5px 12px",borderRadius:8,border:"1px solid var(--border)"},heroRight:{position:"relative",borderRadius:14,overflow:"hidden",border:"1.5px solid var(--border-neon-cyan)",boxShadow:"0 0 20px rgba(0, 242, 254, 0.1)"},heroImg:{width:"100%",height:"100%",objectFit:"cover"},heroImgOverlay:{position:"absolute",top:0,left:0,right:0,bottom:0,background:"linear-gradient(0deg, rgba(4, 6, 10, 0.65) 0%, transparent 100%)"},tabsContainer:{display:"flex",padding:6,borderRadius:14,gap:4},tabBtn:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"10px 0",border:"none",background:"none",borderRadius:10,color:"var(--text-muted)",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s"},tabBtnActive:{background:"rgba(0, 242, 254, 0.08)",color:"var(--accent-cyan)",border:"1px solid rgba(0, 242, 254, 0.2)"}};Of.createRoot(document.getElementById("root")).render(Q.jsx(t1.StrictMode,{children:Q.jsx(QD,{})}));
