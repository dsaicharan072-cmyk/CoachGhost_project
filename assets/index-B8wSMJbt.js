(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();function Ox(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Bx={exports:{}},Gu={},zx={exports:{}},Ke={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var La=Symbol.for("react.element"),n1=Symbol.for("react.portal"),i1=Symbol.for("react.fragment"),r1=Symbol.for("react.strict_mode"),o1=Symbol.for("react.profiler"),s1=Symbol.for("react.provider"),a1=Symbol.for("react.context"),l1=Symbol.for("react.forward_ref"),u1=Symbol.for("react.suspense"),c1=Symbol.for("react.memo"),f1=Symbol.for("react.lazy"),Pm=Symbol.iterator;function d1(t){return t===null||typeof t!="object"?null:(t=Pm&&t[Pm]||t["@@iterator"],typeof t=="function"?t:null)}var Hx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Vx=Object.assign,Gx={};function _s(t,e,n){this.props=t,this.context=e,this.refs=Gx,this.updater=n||Hx}_s.prototype.isReactComponent={};_s.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};_s.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Wx(){}Wx.prototype=_s.prototype;function Gh(t,e,n){this.props=t,this.context=e,this.refs=Gx,this.updater=n||Hx}var Wh=Gh.prototype=new Wx;Wh.constructor=Gh;Vx(Wh,_s.prototype);Wh.isPureReactComponent=!0;var Lm=Array.isArray,Xx=Object.prototype.hasOwnProperty,Xh={current:null},jx={key:!0,ref:!0,__self:!0,__source:!0};function qx(t,e,n){var i,r={},o=null,s=null;if(e!=null)for(i in e.ref!==void 0&&(s=e.ref),e.key!==void 0&&(o=""+e.key),e)Xx.call(e,i)&&!jx.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:La,type:t,key:o,ref:s,props:r,_owner:Xh.current}}function h1(t,e){return{$$typeof:La,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function jh(t){return typeof t=="object"&&t!==null&&t.$$typeof===La}function p1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var km=/\/+/g;function Sc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?p1(""+t.key):e.toString(36)}function Bl(t,e,n,i,r){var o=typeof t;(o==="undefined"||o==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(o){case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case La:case n1:s=!0}}if(s)return s=t,r=r(s),t=i===""?"."+Sc(s,0):i,Lm(r)?(n="",t!=null&&(n=t.replace(km,"$&/")+"/"),Bl(r,e,n,"",function(u){return u})):r!=null&&(jh(r)&&(r=h1(r,n+(!r.key||s&&s.key===r.key?"":(""+r.key).replace(km,"$&/")+"/")+t)),e.push(r)),1;if(s=0,i=i===""?".":i+":",Lm(t))for(var a=0;a<t.length;a++){o=t[a];var l=i+Sc(o,a);s+=Bl(o,e,n,l,r)}else if(l=d1(t),typeof l=="function")for(t=l.call(t),a=0;!(o=t.next()).done;)o=o.value,l=i+Sc(o,a++),s+=Bl(o,e,n,l,r);else if(o==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return s}function ja(t,e,n){if(t==null)return t;var i=[],r=0;return Bl(t,i,"","",function(o){return e.call(n,o,r++)}),i}function m1(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var _n={current:null},zl={transition:null},g1={ReactCurrentDispatcher:_n,ReactCurrentBatchConfig:zl,ReactCurrentOwner:Xh};function $x(){throw Error("act(...) is not supported in production builds of React.")}Ke.Children={map:ja,forEach:function(t,e,n){ja(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ja(t,function(){e++}),e},toArray:function(t){return ja(t,function(e){return e})||[]},only:function(t){if(!jh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ke.Component=_s;Ke.Fragment=i1;Ke.Profiler=o1;Ke.PureComponent=Gh;Ke.StrictMode=r1;Ke.Suspense=u1;Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=g1;Ke.act=$x;Ke.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Vx({},t.props),r=t.key,o=t.ref,s=t._owner;if(e!=null){if(e.ref!==void 0&&(o=e.ref,s=Xh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Xx.call(e,l)&&!jx.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:La,type:t.type,key:r,ref:o,props:i,_owner:s}};Ke.createContext=function(t){return t={$$typeof:a1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:s1,_context:t},t.Consumer=t};Ke.createElement=qx;Ke.createFactory=function(t){var e=qx.bind(null,t);return e.type=t,e};Ke.createRef=function(){return{current:null}};Ke.forwardRef=function(t){return{$$typeof:l1,render:t}};Ke.isValidElement=jh;Ke.lazy=function(t){return{$$typeof:f1,_payload:{_status:-1,_result:t},_init:m1}};Ke.memo=function(t,e){return{$$typeof:c1,type:t,compare:e===void 0?null:e}};Ke.startTransition=function(t){var e=zl.transition;zl.transition={};try{t()}finally{zl.transition=e}};Ke.unstable_act=$x;Ke.useCallback=function(t,e){return _n.current.useCallback(t,e)};Ke.useContext=function(t){return _n.current.useContext(t)};Ke.useDebugValue=function(){};Ke.useDeferredValue=function(t){return _n.current.useDeferredValue(t)};Ke.useEffect=function(t,e){return _n.current.useEffect(t,e)};Ke.useId=function(){return _n.current.useId()};Ke.useImperativeHandle=function(t,e,n){return _n.current.useImperativeHandle(t,e,n)};Ke.useInsertionEffect=function(t,e){return _n.current.useInsertionEffect(t,e)};Ke.useLayoutEffect=function(t,e){return _n.current.useLayoutEffect(t,e)};Ke.useMemo=function(t,e){return _n.current.useMemo(t,e)};Ke.useReducer=function(t,e,n){return _n.current.useReducer(t,e,n)};Ke.useRef=function(t){return _n.current.useRef(t)};Ke.useState=function(t){return _n.current.useState(t)};Ke.useSyncExternalStore=function(t,e,n){return _n.current.useSyncExternalStore(t,e,n)};Ke.useTransition=function(){return _n.current.useTransition()};Ke.version="18.3.1";zx.exports=Ke;var rt=zx.exports;const x1=Ox(rt);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v1=rt,_1=Symbol.for("react.element"),y1=Symbol.for("react.fragment"),S1=Object.prototype.hasOwnProperty,M1=v1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,E1={key:!0,ref:!0,__self:!0,__source:!0};function Yx(t,e,n){var i,r={},o=null,s=null;n!==void 0&&(o=""+n),e.key!==void 0&&(o=""+e.key),e.ref!==void 0&&(s=e.ref);for(i in e)S1.call(e,i)&&!E1.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:_1,type:t,key:o,ref:s,props:r,_owner:M1.current}}Gu.Fragment=y1;Gu.jsx=Yx;Gu.jsxs=Yx;Bx.exports=Gu;var $=Bx.exports,Gf={},Kx={exports:{}},Hn={},Zx={exports:{}},Qx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(V,Z){var b=V.length;V.push(Z);e:for(;0<b;){var oe=b-1>>>1,fe=V[oe];if(0<r(fe,Z))V[oe]=Z,V[b]=fe,b=oe;else break e}}function n(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var Z=V[0],b=V.pop();if(b!==Z){V[0]=b;e:for(var oe=0,fe=V.length,D=fe>>>1;oe<D;){var Fe=2*(oe+1)-1,Le=V[Fe],J=Fe+1,he=V[J];if(0>r(Le,b))J<fe&&0>r(he,Le)?(V[oe]=he,V[J]=b,oe=J):(V[oe]=Le,V[Fe]=b,oe=Fe);else if(J<fe&&0>r(he,b))V[oe]=he,V[J]=b,oe=J;else break e}}return Z}function r(V,Z){var b=V.sortIndex-Z.sortIndex;return b!==0?b:V.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;t.unstable_now=function(){return o.now()}}else{var s=Date,a=s.now();t.unstable_now=function(){return s.now()-a}}var l=[],u=[],f=1,c=null,d=3,h=!1,m=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function v(V){for(var Z=n(u);Z!==null;){if(Z.callback===null)i(u);else if(Z.startTime<=V)i(u),Z.sortIndex=Z.expirationTime,e(l,Z);else break;Z=n(u)}}function E(V){if(y=!1,v(V),!m)if(n(l)!==null)m=!0,W(A);else{var Z=n(u);Z!==null&&H(E,Z.startTime-V)}}function A(V,Z){m=!1,y&&(y=!1,p(S),S=-1),h=!0;var b=d;try{for(v(Z),c=n(l);c!==null&&(!(c.expirationTime>Z)||V&&!R());){var oe=c.callback;if(typeof oe=="function"){c.callback=null,d=c.priorityLevel;var fe=oe(c.expirationTime<=Z);Z=t.unstable_now(),typeof fe=="function"?c.callback=fe:c===n(l)&&i(l),v(Z)}else i(l);c=n(l)}if(c!==null)var D=!0;else{var Fe=n(u);Fe!==null&&H(E,Fe.startTime-Z),D=!1}return D}finally{c=null,d=b,h=!1}}var M=!1,C=null,S=-1,L=5,w=-1;function R(){return!(t.unstable_now()-w<L)}function N(){if(C!==null){var V=t.unstable_now();w=V;var Z=!0;try{Z=C(!0,V)}finally{Z?B():(M=!1,C=null)}}else M=!1}var B;if(typeof g=="function")B=function(){g(N)};else if(typeof MessageChannel<"u"){var q=new MessageChannel,F=q.port2;q.port1.onmessage=N,B=function(){F.postMessage(null)}}else B=function(){x(N,0)};function W(V){C=V,M||(M=!0,B())}function H(V,Z){S=x(function(){V(t.unstable_now())},Z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(V){V.callback=null},t.unstable_continueExecution=function(){m||h||(m=!0,W(A))},t.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<V?Math.floor(1e3/V):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(V){switch(d){case 1:case 2:case 3:var Z=3;break;default:Z=d}var b=d;d=Z;try{return V()}finally{d=b}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(V,Z){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var b=d;d=V;try{return Z()}finally{d=b}},t.unstable_scheduleCallback=function(V,Z,b){var oe=t.unstable_now();switch(typeof b=="object"&&b!==null?(b=b.delay,b=typeof b=="number"&&0<b?oe+b:oe):b=oe,V){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=b+fe,V={id:f++,callback:Z,priorityLevel:V,startTime:b,expirationTime:fe,sortIndex:-1},b>oe?(V.sortIndex=b,e(u,V),n(l)===null&&V===n(u)&&(y?(p(S),S=-1):y=!0,H(E,b-oe))):(V.sortIndex=fe,e(l,V),m||h||(m=!0,W(A))),V},t.unstable_shouldYield=R,t.unstable_wrapCallback=function(V){var Z=d;return function(){var b=d;d=Z;try{return V.apply(this,arguments)}finally{d=b}}}})(Qx);Zx.exports=Qx;var w1=Zx.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T1=rt,zn=w1;function se(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Jx=new Set,ca={};function vo(t,e){ls(t,e),ls(t+"Capture",e)}function ls(t,e){for(ca[t]=e,t=0;t<e.length;t++)Jx.add(e[t])}var Qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wf=Object.prototype.hasOwnProperty,b1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Im={},Dm={};function A1(t){return Wf.call(Dm,t)?!0:Wf.call(Im,t)?!1:b1.test(t)?Dm[t]=!0:(Im[t]=!0,!1)}function C1(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function R1(t,e,n,i){if(e===null||typeof e>"u"||C1(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function yn(t,e,n,i,r,o,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=o,this.removeEmptyString=s}var rn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){rn[t]=new yn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];rn[e]=new yn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){rn[t]=new yn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){rn[t]=new yn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){rn[t]=new yn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){rn[t]=new yn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){rn[t]=new yn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){rn[t]=new yn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){rn[t]=new yn(t,5,!1,t.toLowerCase(),null,!1,!1)});var qh=/[\-:]([a-z])/g;function $h(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(qh,$h);rn[e]=new yn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(qh,$h);rn[e]=new yn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(qh,$h);rn[e]=new yn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){rn[t]=new yn(t,1,!1,t.toLowerCase(),null,!1,!1)});rn.xlinkHref=new yn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){rn[t]=new yn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Yh(t,e,n,i){var r=rn.hasOwnProperty(e)?rn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(R1(e,n,r,i)&&(n=null),i||r===null?A1(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var or=T1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,qa=Symbol.for("react.element"),zo=Symbol.for("react.portal"),Ho=Symbol.for("react.fragment"),Kh=Symbol.for("react.strict_mode"),Xf=Symbol.for("react.profiler"),ev=Symbol.for("react.provider"),tv=Symbol.for("react.context"),Zh=Symbol.for("react.forward_ref"),jf=Symbol.for("react.suspense"),qf=Symbol.for("react.suspense_list"),Qh=Symbol.for("react.memo"),vr=Symbol.for("react.lazy"),nv=Symbol.for("react.offscreen"),Nm=Symbol.iterator;function bs(t){return t===null||typeof t!="object"?null:(t=Nm&&t[Nm]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Object.assign,Mc;function Xs(t){if(Mc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Mc=e&&e[1]||""}return`
`+Mc+t}var Ec=!1;function wc(t,e){if(!t||Ec)return"";Ec=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),o=i.stack.split(`
`),s=r.length-1,a=o.length-1;1<=s&&0<=a&&r[s]!==o[a];)a--;for(;1<=s&&0<=a;s--,a--)if(r[s]!==o[a]){if(s!==1||a!==1)do if(s--,a--,0>a||r[s]!==o[a]){var l=`
`+r[s].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=s&&0<=a);break}}}finally{Ec=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Xs(t):""}function P1(t){switch(t.tag){case 5:return Xs(t.type);case 16:return Xs("Lazy");case 13:return Xs("Suspense");case 19:return Xs("SuspenseList");case 0:case 2:case 15:return t=wc(t.type,!1),t;case 11:return t=wc(t.type.render,!1),t;case 1:return t=wc(t.type,!0),t;default:return""}}function $f(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ho:return"Fragment";case zo:return"Portal";case Xf:return"Profiler";case Kh:return"StrictMode";case jf:return"Suspense";case qf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case tv:return(t.displayName||"Context")+".Consumer";case ev:return(t._context.displayName||"Context")+".Provider";case Zh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Qh:return e=t.displayName||null,e!==null?e:$f(t.type)||"Memo";case vr:e=t._payload,t=t._init;try{return $f(t(e))}catch{}}return null}function L1(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return $f(e);case 8:return e===Kh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Dr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function iv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function k1(t){var e=iv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,o=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(s){i=""+s,o.call(this,s)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function $a(t){t._valueTracker||(t._valueTracker=k1(t))}function rv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=iv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ou(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Yf(t,e){var n=e.checked;return Rt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Fm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Dr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function ov(t,e){e=e.checked,e!=null&&Yh(t,"checked",e,!1)}function Kf(t,e){ov(t,e);var n=Dr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Zf(t,e.type,n):e.hasOwnProperty("defaultValue")&&Zf(t,e.type,Dr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Um(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Zf(t,e,n){(e!=="number"||ou(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var js=Array.isArray;function Jo(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Dr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Qf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(se(91));return Rt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Om(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(se(92));if(js(n)){if(1<n.length)throw Error(se(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Dr(n)}}function sv(t,e){var n=Dr(e.value),i=Dr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Bm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function av(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Jf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?av(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ya,lv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ya=Ya||document.createElement("div"),Ya.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ya.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function fa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Zs={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},I1=["Webkit","ms","Moz","O"];Object.keys(Zs).forEach(function(t){I1.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Zs[e]=Zs[t]})});function uv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Zs.hasOwnProperty(t)&&Zs[t]?(""+e).trim():e+"px"}function cv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=uv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var D1=Rt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ed(t,e){if(e){if(D1[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(se(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(se(62))}}function td(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nd=null;function Jh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var id=null,es=null,ts=null;function zm(t){if(t=Da(t)){if(typeof id!="function")throw Error(se(280));var e=t.stateNode;e&&(e=$u(e),id(t.stateNode,t.type,e))}}function fv(t){es?ts?ts.push(t):ts=[t]:es=t}function dv(){if(es){var t=es,e=ts;if(ts=es=null,zm(t),e)for(t=0;t<e.length;t++)zm(e[t])}}function hv(t,e){return t(e)}function pv(){}var Tc=!1;function mv(t,e,n){if(Tc)return t(e,n);Tc=!0;try{return hv(t,e,n)}finally{Tc=!1,(es!==null||ts!==null)&&(pv(),dv())}}function da(t,e){var n=t.stateNode;if(n===null)return null;var i=$u(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(se(231,e,typeof n));return n}var rd=!1;if(Qi)try{var As={};Object.defineProperty(As,"passive",{get:function(){rd=!0}}),window.addEventListener("test",As,As),window.removeEventListener("test",As,As)}catch{rd=!1}function N1(t,e,n,i,r,o,s,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var Qs=!1,su=null,au=!1,od=null,F1={onError:function(t){Qs=!0,su=t}};function U1(t,e,n,i,r,o,s,a,l){Qs=!1,su=null,N1.apply(F1,arguments)}function O1(t,e,n,i,r,o,s,a,l){if(U1.apply(this,arguments),Qs){if(Qs){var u=su;Qs=!1,su=null}else throw Error(se(198));au||(au=!0,od=u)}}function _o(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function gv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Hm(t){if(_o(t)!==t)throw Error(se(188))}function B1(t){var e=t.alternate;if(!e){if(e=_o(t),e===null)throw Error(se(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var o=r.alternate;if(o===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===n)return Hm(r),t;if(o===i)return Hm(r),e;o=o.sibling}throw Error(se(188))}if(n.return!==i.return)n=r,i=o;else{for(var s=!1,a=r.child;a;){if(a===n){s=!0,n=r,i=o;break}if(a===i){s=!0,i=r,n=o;break}a=a.sibling}if(!s){for(a=o.child;a;){if(a===n){s=!0,n=o,i=r;break}if(a===i){s=!0,i=o,n=r;break}a=a.sibling}if(!s)throw Error(se(189))}}if(n.alternate!==i)throw Error(se(190))}if(n.tag!==3)throw Error(se(188));return n.stateNode.current===n?t:e}function xv(t){return t=B1(t),t!==null?vv(t):null}function vv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=vv(t);if(e!==null)return e;t=t.sibling}return null}var _v=zn.unstable_scheduleCallback,Vm=zn.unstable_cancelCallback,z1=zn.unstable_shouldYield,H1=zn.unstable_requestPaint,Ut=zn.unstable_now,V1=zn.unstable_getCurrentPriorityLevel,ep=zn.unstable_ImmediatePriority,yv=zn.unstable_UserBlockingPriority,lu=zn.unstable_NormalPriority,G1=zn.unstable_LowPriority,Sv=zn.unstable_IdlePriority,Wu=null,Ai=null;function W1(t){if(Ai&&typeof Ai.onCommitFiberRoot=="function")try{Ai.onCommitFiberRoot(Wu,t,void 0,(t.current.flags&128)===128)}catch{}}var fi=Math.clz32?Math.clz32:q1,X1=Math.log,j1=Math.LN2;function q1(t){return t>>>=0,t===0?32:31-(X1(t)/j1|0)|0}var Ka=64,Za=4194304;function qs(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function uu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,o=t.pingedLanes,s=n&268435455;if(s!==0){var a=s&~r;a!==0?i=qs(a):(o&=s,o!==0&&(i=qs(o)))}else s=n&~r,s!==0?i=qs(s):o!==0&&(i=qs(o));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,o=e&-e,r>=o||r===16&&(o&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-fi(e),r=1<<n,i|=t[n],e&=~r;return i}function $1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Y1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,o=t.pendingLanes;0<o;){var s=31-fi(o),a=1<<s,l=r[s];l===-1?(!(a&n)||a&i)&&(r[s]=$1(a,e)):l<=e&&(t.expiredLanes|=a),o&=~a}}function sd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Mv(){var t=Ka;return Ka<<=1,!(Ka&4194240)&&(Ka=64),t}function bc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ka(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-fi(e),t[e]=n}function K1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-fi(n),o=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~o}}function tp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-fi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var lt=0;function Ev(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var wv,np,Tv,bv,Av,ad=!1,Qa=[],br=null,Ar=null,Cr=null,ha=new Map,pa=new Map,yr=[],Z1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Gm(t,e){switch(t){case"focusin":case"focusout":br=null;break;case"dragenter":case"dragleave":Ar=null;break;case"mouseover":case"mouseout":Cr=null;break;case"pointerover":case"pointerout":ha.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":pa.delete(e.pointerId)}}function Cs(t,e,n,i,r,o){return t===null||t.nativeEvent!==o?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:o,targetContainers:[r]},e!==null&&(e=Da(e),e!==null&&np(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Q1(t,e,n,i,r){switch(e){case"focusin":return br=Cs(br,t,e,n,i,r),!0;case"dragenter":return Ar=Cs(Ar,t,e,n,i,r),!0;case"mouseover":return Cr=Cs(Cr,t,e,n,i,r),!0;case"pointerover":var o=r.pointerId;return ha.set(o,Cs(ha.get(o)||null,t,e,n,i,r)),!0;case"gotpointercapture":return o=r.pointerId,pa.set(o,Cs(pa.get(o)||null,t,e,n,i,r)),!0}return!1}function Cv(t){var e=eo(t.target);if(e!==null){var n=_o(e);if(n!==null){if(e=n.tag,e===13){if(e=gv(n),e!==null){t.blockedOn=e,Av(t.priority,function(){Tv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Hl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=ld(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);nd=i,n.target.dispatchEvent(i),nd=null}else return e=Da(n),e!==null&&np(e),t.blockedOn=n,!1;e.shift()}return!0}function Wm(t,e,n){Hl(t)&&n.delete(e)}function J1(){ad=!1,br!==null&&Hl(br)&&(br=null),Ar!==null&&Hl(Ar)&&(Ar=null),Cr!==null&&Hl(Cr)&&(Cr=null),ha.forEach(Wm),pa.forEach(Wm)}function Rs(t,e){t.blockedOn===e&&(t.blockedOn=null,ad||(ad=!0,zn.unstable_scheduleCallback(zn.unstable_NormalPriority,J1)))}function ma(t){function e(r){return Rs(r,t)}if(0<Qa.length){Rs(Qa[0],t);for(var n=1;n<Qa.length;n++){var i=Qa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(br!==null&&Rs(br,t),Ar!==null&&Rs(Ar,t),Cr!==null&&Rs(Cr,t),ha.forEach(e),pa.forEach(e),n=0;n<yr.length;n++)i=yr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<yr.length&&(n=yr[0],n.blockedOn===null);)Cv(n),n.blockedOn===null&&yr.shift()}var ns=or.ReactCurrentBatchConfig,cu=!0;function eM(t,e,n,i){var r=lt,o=ns.transition;ns.transition=null;try{lt=1,ip(t,e,n,i)}finally{lt=r,ns.transition=o}}function tM(t,e,n,i){var r=lt,o=ns.transition;ns.transition=null;try{lt=4,ip(t,e,n,i)}finally{lt=r,ns.transition=o}}function ip(t,e,n,i){if(cu){var r=ld(t,e,n,i);if(r===null)Fc(t,e,i,fu,n),Gm(t,i);else if(Q1(r,t,e,n,i))i.stopPropagation();else if(Gm(t,i),e&4&&-1<Z1.indexOf(t)){for(;r!==null;){var o=Da(r);if(o!==null&&wv(o),o=ld(t,e,n,i),o===null&&Fc(t,e,i,fu,n),o===r)break;r=o}r!==null&&i.stopPropagation()}else Fc(t,e,i,null,n)}}var fu=null;function ld(t,e,n,i){if(fu=null,t=Jh(i),t=eo(t),t!==null)if(e=_o(t),e===null)t=null;else if(n=e.tag,n===13){if(t=gv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return fu=t,null}function Rv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(V1()){case ep:return 1;case yv:return 4;case lu:case G1:return 16;case Sv:return 536870912;default:return 16}default:return 16}}var Er=null,rp=null,Vl=null;function Pv(){if(Vl)return Vl;var t,e=rp,n=e.length,i,r="value"in Er?Er.value:Er.textContent,o=r.length;for(t=0;t<n&&e[t]===r[t];t++);var s=n-t;for(i=1;i<=s&&e[n-i]===r[o-i];i++);return Vl=r.slice(t,1<i?1-i:void 0)}function Gl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ja(){return!0}function Xm(){return!1}function Vn(t){function e(n,i,r,o,s){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Ja:Xm,this.isPropagationStopped=Xm,this}return Rt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ja)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ja)},persist:function(){},isPersistent:Ja}),e}var ys={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},op=Vn(ys),Ia=Rt({},ys,{view:0,detail:0}),nM=Vn(Ia),Ac,Cc,Ps,Xu=Rt({},Ia,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ps&&(Ps&&t.type==="mousemove"?(Ac=t.screenX-Ps.screenX,Cc=t.screenY-Ps.screenY):Cc=Ac=0,Ps=t),Ac)},movementY:function(t){return"movementY"in t?t.movementY:Cc}}),jm=Vn(Xu),iM=Rt({},Xu,{dataTransfer:0}),rM=Vn(iM),oM=Rt({},Ia,{relatedTarget:0}),Rc=Vn(oM),sM=Rt({},ys,{animationName:0,elapsedTime:0,pseudoElement:0}),aM=Vn(sM),lM=Rt({},ys,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),uM=Vn(lM),cM=Rt({},ys,{data:0}),qm=Vn(cM),fM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function pM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=hM[t])?!!e[t]:!1}function sp(){return pM}var mM=Rt({},Ia,{key:function(t){if(t.key){var e=fM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Gl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?dM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sp,charCode:function(t){return t.type==="keypress"?Gl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Gl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),gM=Vn(mM),xM=Rt({},Xu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$m=Vn(xM),vM=Rt({},Ia,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sp}),_M=Vn(vM),yM=Rt({},ys,{propertyName:0,elapsedTime:0,pseudoElement:0}),SM=Vn(yM),MM=Rt({},Xu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),EM=Vn(MM),wM=[9,13,27,32],ap=Qi&&"CompositionEvent"in window,Js=null;Qi&&"documentMode"in document&&(Js=document.documentMode);var TM=Qi&&"TextEvent"in window&&!Js,Lv=Qi&&(!ap||Js&&8<Js&&11>=Js),Ym=" ",Km=!1;function kv(t,e){switch(t){case"keyup":return wM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Iv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Vo=!1;function bM(t,e){switch(t){case"compositionend":return Iv(e);case"keypress":return e.which!==32?null:(Km=!0,Ym);case"textInput":return t=e.data,t===Ym&&Km?null:t;default:return null}}function AM(t,e){if(Vo)return t==="compositionend"||!ap&&kv(t,e)?(t=Pv(),Vl=rp=Er=null,Vo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Lv&&e.locale!=="ko"?null:e.data;default:return null}}var CM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!CM[t.type]:e==="textarea"}function Dv(t,e,n,i){fv(i),e=du(e,"onChange"),0<e.length&&(n=new op("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ea=null,ga=null;function RM(t){Xv(t,0)}function ju(t){var e=Xo(t);if(rv(e))return t}function PM(t,e){if(t==="change")return e}var Nv=!1;if(Qi){var Pc;if(Qi){var Lc="oninput"in document;if(!Lc){var Qm=document.createElement("div");Qm.setAttribute("oninput","return;"),Lc=typeof Qm.oninput=="function"}Pc=Lc}else Pc=!1;Nv=Pc&&(!document.documentMode||9<document.documentMode)}function Jm(){ea&&(ea.detachEvent("onpropertychange",Fv),ga=ea=null)}function Fv(t){if(t.propertyName==="value"&&ju(ga)){var e=[];Dv(e,ga,t,Jh(t)),mv(RM,e)}}function LM(t,e,n){t==="focusin"?(Jm(),ea=e,ga=n,ea.attachEvent("onpropertychange",Fv)):t==="focusout"&&Jm()}function kM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ju(ga)}function IM(t,e){if(t==="click")return ju(e)}function DM(t,e){if(t==="input"||t==="change")return ju(e)}function NM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var mi=typeof Object.is=="function"?Object.is:NM;function xa(t,e){if(mi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Wf.call(e,r)||!mi(t[r],e[r]))return!1}return!0}function eg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function tg(t,e){var n=eg(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=eg(n)}}function Uv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Uv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ov(){for(var t=window,e=ou();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ou(t.document)}return e}function lp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function FM(t){var e=Ov(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Uv(n.ownerDocument.documentElement,n)){if(i!==null&&lp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,o=Math.min(i.start,r);i=i.end===void 0?o:Math.min(i.end,r),!t.extend&&o>i&&(r=i,i=o,o=r),r=tg(n,o);var s=tg(n,i);r&&s&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==s.node||t.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),o>i?(t.addRange(e),t.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var UM=Qi&&"documentMode"in document&&11>=document.documentMode,Go=null,ud=null,ta=null,cd=!1;function ng(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;cd||Go==null||Go!==ou(i)||(i=Go,"selectionStart"in i&&lp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ta&&xa(ta,i)||(ta=i,i=du(ud,"onSelect"),0<i.length&&(e=new op("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Go)))}function el(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Wo={animationend:el("Animation","AnimationEnd"),animationiteration:el("Animation","AnimationIteration"),animationstart:el("Animation","AnimationStart"),transitionend:el("Transition","TransitionEnd")},kc={},Bv={};Qi&&(Bv=document.createElement("div").style,"AnimationEvent"in window||(delete Wo.animationend.animation,delete Wo.animationiteration.animation,delete Wo.animationstart.animation),"TransitionEvent"in window||delete Wo.transitionend.transition);function qu(t){if(kc[t])return kc[t];if(!Wo[t])return t;var e=Wo[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Bv)return kc[t]=e[n];return t}var zv=qu("animationend"),Hv=qu("animationiteration"),Vv=qu("animationstart"),Gv=qu("transitionend"),Wv=new Map,ig="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Or(t,e){Wv.set(t,e),vo(e,[t])}for(var Ic=0;Ic<ig.length;Ic++){var Dc=ig[Ic],OM=Dc.toLowerCase(),BM=Dc[0].toUpperCase()+Dc.slice(1);Or(OM,"on"+BM)}Or(zv,"onAnimationEnd");Or(Hv,"onAnimationIteration");Or(Vv,"onAnimationStart");Or("dblclick","onDoubleClick");Or("focusin","onFocus");Or("focusout","onBlur");Or(Gv,"onTransitionEnd");ls("onMouseEnter",["mouseout","mouseover"]);ls("onMouseLeave",["mouseout","mouseover"]);ls("onPointerEnter",["pointerout","pointerover"]);ls("onPointerLeave",["pointerout","pointerover"]);vo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));vo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));vo("onBeforeInput",["compositionend","keypress","textInput","paste"]);vo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));vo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));vo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $s="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zM=new Set("cancel close invalid load scroll toggle".split(" ").concat($s));function rg(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,O1(i,e,void 0,t),t.currentTarget=null}function Xv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var o=void 0;if(e)for(var s=i.length-1;0<=s;s--){var a=i[s],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==o&&r.isPropagationStopped())break e;rg(r,a,u),o=l}else for(s=0;s<i.length;s++){if(a=i[s],l=a.instance,u=a.currentTarget,a=a.listener,l!==o&&r.isPropagationStopped())break e;rg(r,a,u),o=l}}}if(au)throw t=od,au=!1,od=null,t}function Et(t,e){var n=e[md];n===void 0&&(n=e[md]=new Set);var i=t+"__bubble";n.has(i)||(jv(e,t,2,!1),n.add(i))}function Nc(t,e,n){var i=0;e&&(i|=4),jv(n,t,i,e)}var tl="_reactListening"+Math.random().toString(36).slice(2);function va(t){if(!t[tl]){t[tl]=!0,Jx.forEach(function(n){n!=="selectionchange"&&(zM.has(n)||Nc(n,!1,t),Nc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[tl]||(e[tl]=!0,Nc("selectionchange",!1,e))}}function jv(t,e,n,i){switch(Rv(e)){case 1:var r=eM;break;case 4:r=tM;break;default:r=ip}n=r.bind(null,e,n,t),r=void 0,!rd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Fc(t,e,n,i,r){var o=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;s=s.return}for(;a!==null;){if(s=eo(a),s===null)return;if(l=s.tag,l===5||l===6){i=o=s;continue e}a=a.parentNode}}i=i.return}mv(function(){var u=o,f=Jh(n),c=[];e:{var d=Wv.get(t);if(d!==void 0){var h=op,m=t;switch(t){case"keypress":if(Gl(n)===0)break e;case"keydown":case"keyup":h=gM;break;case"focusin":m="focus",h=Rc;break;case"focusout":m="blur",h=Rc;break;case"beforeblur":case"afterblur":h=Rc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=jm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=rM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=_M;break;case zv:case Hv:case Vv:h=aM;break;case Gv:h=SM;break;case"scroll":h=nM;break;case"wheel":h=EM;break;case"copy":case"cut":case"paste":h=uM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=$m}var y=(e&4)!==0,x=!y&&t==="scroll",p=y?d!==null?d+"Capture":null:d;y=[];for(var g=u,v;g!==null;){v=g;var E=v.stateNode;if(v.tag===5&&E!==null&&(v=E,p!==null&&(E=da(g,p),E!=null&&y.push(_a(g,E,v)))),x)break;g=g.return}0<y.length&&(d=new h(d,m,null,n,f),c.push({event:d,listeners:y}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",d&&n!==nd&&(m=n.relatedTarget||n.fromElement)&&(eo(m)||m[Ji]))break e;if((h||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,h?(m=n.relatedTarget||n.toElement,h=u,m=m?eo(m):null,m!==null&&(x=_o(m),m!==x||m.tag!==5&&m.tag!==6)&&(m=null)):(h=null,m=u),h!==m)){if(y=jm,E="onMouseLeave",p="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(y=$m,E="onPointerLeave",p="onPointerEnter",g="pointer"),x=h==null?d:Xo(h),v=m==null?d:Xo(m),d=new y(E,g+"leave",h,n,f),d.target=x,d.relatedTarget=v,E=null,eo(f)===u&&(y=new y(p,g+"enter",m,n,f),y.target=v,y.relatedTarget=x,E=y),x=E,h&&m)t:{for(y=h,p=m,g=0,v=y;v;v=wo(v))g++;for(v=0,E=p;E;E=wo(E))v++;for(;0<g-v;)y=wo(y),g--;for(;0<v-g;)p=wo(p),v--;for(;g--;){if(y===p||p!==null&&y===p.alternate)break t;y=wo(y),p=wo(p)}y=null}else y=null;h!==null&&og(c,d,h,y,!1),m!==null&&x!==null&&og(c,x,m,y,!0)}}e:{if(d=u?Xo(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var A=PM;else if(Zm(d))if(Nv)A=DM;else{A=kM;var M=LM}else(h=d.nodeName)&&h.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(A=IM);if(A&&(A=A(t,u))){Dv(c,A,n,f);break e}M&&M(t,d,u),t==="focusout"&&(M=d._wrapperState)&&M.controlled&&d.type==="number"&&Zf(d,"number",d.value)}switch(M=u?Xo(u):window,t){case"focusin":(Zm(M)||M.contentEditable==="true")&&(Go=M,ud=u,ta=null);break;case"focusout":ta=ud=Go=null;break;case"mousedown":cd=!0;break;case"contextmenu":case"mouseup":case"dragend":cd=!1,ng(c,n,f);break;case"selectionchange":if(UM)break;case"keydown":case"keyup":ng(c,n,f)}var C;if(ap)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Vo?kv(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Lv&&n.locale!=="ko"&&(Vo||S!=="onCompositionStart"?S==="onCompositionEnd"&&Vo&&(C=Pv()):(Er=f,rp="value"in Er?Er.value:Er.textContent,Vo=!0)),M=du(u,S),0<M.length&&(S=new qm(S,t,null,n,f),c.push({event:S,listeners:M}),C?S.data=C:(C=Iv(n),C!==null&&(S.data=C)))),(C=TM?bM(t,n):AM(t,n))&&(u=du(u,"onBeforeInput"),0<u.length&&(f=new qm("onBeforeInput","beforeinput",null,n,f),c.push({event:f,listeners:u}),f.data=C))}Xv(c,e)})}function _a(t,e,n){return{instance:t,listener:e,currentTarget:n}}function du(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,o=r.stateNode;r.tag===5&&o!==null&&(r=o,o=da(t,n),o!=null&&i.unshift(_a(t,o,r)),o=da(t,e),o!=null&&i.push(_a(t,o,r))),t=t.return}return i}function wo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function og(t,e,n,i,r){for(var o=e._reactName,s=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=da(n,o),l!=null&&s.unshift(_a(n,l,a))):r||(l=da(n,o),l!=null&&s.push(_a(n,l,a)))),n=n.return}s.length!==0&&t.push({event:e,listeners:s})}var HM=/\r\n?/g,VM=/\u0000|\uFFFD/g;function sg(t){return(typeof t=="string"?t:""+t).replace(HM,`
`).replace(VM,"")}function nl(t,e,n){if(e=sg(e),sg(t)!==e&&n)throw Error(se(425))}function hu(){}var fd=null,dd=null;function hd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var pd=typeof setTimeout=="function"?setTimeout:void 0,GM=typeof clearTimeout=="function"?clearTimeout:void 0,ag=typeof Promise=="function"?Promise:void 0,WM=typeof queueMicrotask=="function"?queueMicrotask:typeof ag<"u"?function(t){return ag.resolve(null).then(t).catch(XM)}:pd;function XM(t){setTimeout(function(){throw t})}function Uc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ma(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ma(e)}function Rr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function lg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ss=Math.random().toString(36).slice(2),wi="__reactFiber$"+Ss,ya="__reactProps$"+Ss,Ji="__reactContainer$"+Ss,md="__reactEvents$"+Ss,jM="__reactListeners$"+Ss,qM="__reactHandles$"+Ss;function eo(t){var e=t[wi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ji]||n[wi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=lg(t);t!==null;){if(n=t[wi])return n;t=lg(t)}return e}t=n,n=t.parentNode}return null}function Da(t){return t=t[wi]||t[Ji],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Xo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(se(33))}function $u(t){return t[ya]||null}var gd=[],jo=-1;function Br(t){return{current:t}}function wt(t){0>jo||(t.current=gd[jo],gd[jo]=null,jo--)}function St(t,e){jo++,gd[jo]=t.current,t.current=e}var Nr={},hn=Br(Nr),Tn=Br(!1),lo=Nr;function us(t,e){var n=t.type.contextTypes;if(!n)return Nr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},o;for(o in n)r[o]=e[o];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function bn(t){return t=t.childContextTypes,t!=null}function pu(){wt(Tn),wt(hn)}function ug(t,e,n){if(hn.current!==Nr)throw Error(se(168));St(hn,e),St(Tn,n)}function qv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(se(108,L1(t)||"Unknown",r));return Rt({},n,i)}function mu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Nr,lo=hn.current,St(hn,t),St(Tn,Tn.current),!0}function cg(t,e,n){var i=t.stateNode;if(!i)throw Error(se(169));n?(t=qv(t,e,lo),i.__reactInternalMemoizedMergedChildContext=t,wt(Tn),wt(hn),St(hn,t)):wt(Tn),St(Tn,n)}var Wi=null,Yu=!1,Oc=!1;function $v(t){Wi===null?Wi=[t]:Wi.push(t)}function $M(t){Yu=!0,$v(t)}function zr(){if(!Oc&&Wi!==null){Oc=!0;var t=0,e=lt;try{var n=Wi;for(lt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Wi=null,Yu=!1}catch(r){throw Wi!==null&&(Wi=Wi.slice(t+1)),_v(ep,zr),r}finally{lt=e,Oc=!1}}return null}var qo=[],$o=0,gu=null,xu=0,qn=[],$n=0,uo=null,ji=1,qi="";function $r(t,e){qo[$o++]=xu,qo[$o++]=gu,gu=t,xu=e}function Yv(t,e,n){qn[$n++]=ji,qn[$n++]=qi,qn[$n++]=uo,uo=t;var i=ji;t=qi;var r=32-fi(i)-1;i&=~(1<<r),n+=1;var o=32-fi(e)+r;if(30<o){var s=r-r%5;o=(i&(1<<s)-1).toString(32),i>>=s,r-=s,ji=1<<32-fi(e)+r|n<<r|i,qi=o+t}else ji=1<<o|n<<r|i,qi=t}function up(t){t.return!==null&&($r(t,1),Yv(t,1,0))}function cp(t){for(;t===gu;)gu=qo[--$o],qo[$o]=null,xu=qo[--$o],qo[$o]=null;for(;t===uo;)uo=qn[--$n],qn[$n]=null,qi=qn[--$n],qn[$n]=null,ji=qn[--$n],qn[$n]=null}var On=null,Un=null,bt=!1,li=null;function Kv(t,e){var n=Qn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function fg(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,On=t,Un=Rr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,On=t,Un=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=uo!==null?{id:ji,overflow:qi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Qn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,On=t,Un=null,!0):!1;default:return!1}}function xd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function vd(t){if(bt){var e=Un;if(e){var n=e;if(!fg(t,e)){if(xd(t))throw Error(se(418));e=Rr(n.nextSibling);var i=On;e&&fg(t,e)?Kv(i,n):(t.flags=t.flags&-4097|2,bt=!1,On=t)}}else{if(xd(t))throw Error(se(418));t.flags=t.flags&-4097|2,bt=!1,On=t}}}function dg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;On=t}function il(t){if(t!==On)return!1;if(!bt)return dg(t),bt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!hd(t.type,t.memoizedProps)),e&&(e=Un)){if(xd(t))throw Zv(),Error(se(418));for(;e;)Kv(t,e),e=Rr(e.nextSibling)}if(dg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Un=Rr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Un=null}}else Un=On?Rr(t.stateNode.nextSibling):null;return!0}function Zv(){for(var t=Un;t;)t=Rr(t.nextSibling)}function cs(){Un=On=null,bt=!1}function fp(t){li===null?li=[t]:li.push(t)}var YM=or.ReactCurrentBatchConfig;function Ls(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(se(309));var i=n.stateNode}if(!i)throw Error(se(147,t));var r=i,o=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===o?e.ref:(e=function(s){var a=r.refs;s===null?delete a[o]:a[o]=s},e._stringRef=o,e)}if(typeof t!="string")throw Error(se(284));if(!n._owner)throw Error(se(290,t))}return t}function rl(t,e){throw t=Object.prototype.toString.call(e),Error(se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function hg(t){var e=t._init;return e(t._payload)}function Qv(t){function e(p,g){if(t){var v=p.deletions;v===null?(p.deletions=[g],p.flags|=16):v.push(g)}}function n(p,g){if(!t)return null;for(;g!==null;)e(p,g),g=g.sibling;return null}function i(p,g){for(p=new Map;g!==null;)g.key!==null?p.set(g.key,g):p.set(g.index,g),g=g.sibling;return p}function r(p,g){return p=Ir(p,g),p.index=0,p.sibling=null,p}function o(p,g,v){return p.index=v,t?(v=p.alternate,v!==null?(v=v.index,v<g?(p.flags|=2,g):v):(p.flags|=2,g)):(p.flags|=1048576,g)}function s(p){return t&&p.alternate===null&&(p.flags|=2),p}function a(p,g,v,E){return g===null||g.tag!==6?(g=Xc(v,p.mode,E),g.return=p,g):(g=r(g,v),g.return=p,g)}function l(p,g,v,E){var A=v.type;return A===Ho?f(p,g,v.props.children,E,v.key):g!==null&&(g.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===vr&&hg(A)===g.type)?(E=r(g,v.props),E.ref=Ls(p,g,v),E.return=p,E):(E=Kl(v.type,v.key,v.props,null,p.mode,E),E.ref=Ls(p,g,v),E.return=p,E)}function u(p,g,v,E){return g===null||g.tag!==4||g.stateNode.containerInfo!==v.containerInfo||g.stateNode.implementation!==v.implementation?(g=jc(v,p.mode,E),g.return=p,g):(g=r(g,v.children||[]),g.return=p,g)}function f(p,g,v,E,A){return g===null||g.tag!==7?(g=so(v,p.mode,E,A),g.return=p,g):(g=r(g,v),g.return=p,g)}function c(p,g,v){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Xc(""+g,p.mode,v),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case qa:return v=Kl(g.type,g.key,g.props,null,p.mode,v),v.ref=Ls(p,null,g),v.return=p,v;case zo:return g=jc(g,p.mode,v),g.return=p,g;case vr:var E=g._init;return c(p,E(g._payload),v)}if(js(g)||bs(g))return g=so(g,p.mode,v,null),g.return=p,g;rl(p,g)}return null}function d(p,g,v,E){var A=g!==null?g.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return A!==null?null:a(p,g,""+v,E);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case qa:return v.key===A?l(p,g,v,E):null;case zo:return v.key===A?u(p,g,v,E):null;case vr:return A=v._init,d(p,g,A(v._payload),E)}if(js(v)||bs(v))return A!==null?null:f(p,g,v,E,null);rl(p,v)}return null}function h(p,g,v,E,A){if(typeof E=="string"&&E!==""||typeof E=="number")return p=p.get(v)||null,a(g,p,""+E,A);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case qa:return p=p.get(E.key===null?v:E.key)||null,l(g,p,E,A);case zo:return p=p.get(E.key===null?v:E.key)||null,u(g,p,E,A);case vr:var M=E._init;return h(p,g,v,M(E._payload),A)}if(js(E)||bs(E))return p=p.get(v)||null,f(g,p,E,A,null);rl(g,E)}return null}function m(p,g,v,E){for(var A=null,M=null,C=g,S=g=0,L=null;C!==null&&S<v.length;S++){C.index>S?(L=C,C=null):L=C.sibling;var w=d(p,C,v[S],E);if(w===null){C===null&&(C=L);break}t&&C&&w.alternate===null&&e(p,C),g=o(w,g,S),M===null?A=w:M.sibling=w,M=w,C=L}if(S===v.length)return n(p,C),bt&&$r(p,S),A;if(C===null){for(;S<v.length;S++)C=c(p,v[S],E),C!==null&&(g=o(C,g,S),M===null?A=C:M.sibling=C,M=C);return bt&&$r(p,S),A}for(C=i(p,C);S<v.length;S++)L=h(C,p,S,v[S],E),L!==null&&(t&&L.alternate!==null&&C.delete(L.key===null?S:L.key),g=o(L,g,S),M===null?A=L:M.sibling=L,M=L);return t&&C.forEach(function(R){return e(p,R)}),bt&&$r(p,S),A}function y(p,g,v,E){var A=bs(v);if(typeof A!="function")throw Error(se(150));if(v=A.call(v),v==null)throw Error(se(151));for(var M=A=null,C=g,S=g=0,L=null,w=v.next();C!==null&&!w.done;S++,w=v.next()){C.index>S?(L=C,C=null):L=C.sibling;var R=d(p,C,w.value,E);if(R===null){C===null&&(C=L);break}t&&C&&R.alternate===null&&e(p,C),g=o(R,g,S),M===null?A=R:M.sibling=R,M=R,C=L}if(w.done)return n(p,C),bt&&$r(p,S),A;if(C===null){for(;!w.done;S++,w=v.next())w=c(p,w.value,E),w!==null&&(g=o(w,g,S),M===null?A=w:M.sibling=w,M=w);return bt&&$r(p,S),A}for(C=i(p,C);!w.done;S++,w=v.next())w=h(C,p,S,w.value,E),w!==null&&(t&&w.alternate!==null&&C.delete(w.key===null?S:w.key),g=o(w,g,S),M===null?A=w:M.sibling=w,M=w);return t&&C.forEach(function(N){return e(p,N)}),bt&&$r(p,S),A}function x(p,g,v,E){if(typeof v=="object"&&v!==null&&v.type===Ho&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case qa:e:{for(var A=v.key,M=g;M!==null;){if(M.key===A){if(A=v.type,A===Ho){if(M.tag===7){n(p,M.sibling),g=r(M,v.props.children),g.return=p,p=g;break e}}else if(M.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===vr&&hg(A)===M.type){n(p,M.sibling),g=r(M,v.props),g.ref=Ls(p,M,v),g.return=p,p=g;break e}n(p,M);break}else e(p,M);M=M.sibling}v.type===Ho?(g=so(v.props.children,p.mode,E,v.key),g.return=p,p=g):(E=Kl(v.type,v.key,v.props,null,p.mode,E),E.ref=Ls(p,g,v),E.return=p,p=E)}return s(p);case zo:e:{for(M=v.key;g!==null;){if(g.key===M)if(g.tag===4&&g.stateNode.containerInfo===v.containerInfo&&g.stateNode.implementation===v.implementation){n(p,g.sibling),g=r(g,v.children||[]),g.return=p,p=g;break e}else{n(p,g);break}else e(p,g);g=g.sibling}g=jc(v,p.mode,E),g.return=p,p=g}return s(p);case vr:return M=v._init,x(p,g,M(v._payload),E)}if(js(v))return m(p,g,v,E);if(bs(v))return y(p,g,v,E);rl(p,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,g!==null&&g.tag===6?(n(p,g.sibling),g=r(g,v),g.return=p,p=g):(n(p,g),g=Xc(v,p.mode,E),g.return=p,p=g),s(p)):n(p,g)}return x}var fs=Qv(!0),Jv=Qv(!1),vu=Br(null),_u=null,Yo=null,dp=null;function hp(){dp=Yo=_u=null}function pp(t){var e=vu.current;wt(vu),t._currentValue=e}function _d(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function is(t,e){_u=t,dp=Yo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(wn=!0),t.firstContext=null)}function ei(t){var e=t._currentValue;if(dp!==t)if(t={context:t,memoizedValue:e,next:null},Yo===null){if(_u===null)throw Error(se(308));Yo=t,_u.dependencies={lanes:0,firstContext:t}}else Yo=Yo.next=t;return e}var to=null;function mp(t){to===null?to=[t]:to.push(t)}function e_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,mp(e)):(n.next=r.next,r.next=n),e.interleaved=n,er(t,i)}function er(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var _r=!1;function gp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function t_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Yi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Pr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,nt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,er(t,n)}return r=i.interleaved,r===null?(e.next=e,mp(i)):(e.next=r.next,r.next=e),i.interleaved=e,er(t,n)}function Wl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,tp(t,n)}}function pg(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?r=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?r=o=e:o=o.next=e}else r=o=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function yu(t,e,n,i){var r=t.updateQueue;_r=!1;var o=r.firstBaseUpdate,s=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,s===null?o=u:s.next=u,s=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==s&&(a===null?f.firstBaseUpdate=u:a.next=u,f.lastBaseUpdate=l))}if(o!==null){var c=r.baseState;s=0,f=u=l=null,a=o;do{var d=a.lane,h=a.eventTime;if((i&d)===d){f!==null&&(f=f.next={eventTime:h,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=t,y=a;switch(d=e,h=n,y.tag){case 1:if(m=y.payload,typeof m=="function"){c=m.call(h,c,d);break e}c=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,d=typeof m=="function"?m.call(h,c,d):m,d==null)break e;c=Rt({},c,d);break e;case 2:_r=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else h={eventTime:h,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(u=f=h,l=c):f=f.next=h,s|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(f===null&&(l=c),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do s|=r.lane,r=r.next;while(r!==e)}else o===null&&(r.shared.lanes=0);fo|=s,t.lanes=s,t.memoizedState=c}}function mg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(se(191,r));r.call(i)}}}var Na={},Ci=Br(Na),Sa=Br(Na),Ma=Br(Na);function no(t){if(t===Na)throw Error(se(174));return t}function xp(t,e){switch(St(Ma,e),St(Sa,t),St(Ci,Na),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Jf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Jf(e,t)}wt(Ci),St(Ci,e)}function ds(){wt(Ci),wt(Sa),wt(Ma)}function n_(t){no(Ma.current);var e=no(Ci.current),n=Jf(e,t.type);e!==n&&(St(Sa,t),St(Ci,n))}function vp(t){Sa.current===t&&(wt(Ci),wt(Sa))}var At=Br(0);function Su(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Bc=[];function _p(){for(var t=0;t<Bc.length;t++)Bc[t]._workInProgressVersionPrimary=null;Bc.length=0}var Xl=or.ReactCurrentDispatcher,zc=or.ReactCurrentBatchConfig,co=0,Ct=null,Wt=null,Kt=null,Mu=!1,na=!1,Ea=0,KM=0;function sn(){throw Error(se(321))}function yp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!mi(t[n],e[n]))return!1;return!0}function Sp(t,e,n,i,r,o){if(co=o,Ct=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Xl.current=t===null||t.memoizedState===null?eE:tE,t=n(i,r),na){o=0;do{if(na=!1,Ea=0,25<=o)throw Error(se(301));o+=1,Kt=Wt=null,e.updateQueue=null,Xl.current=nE,t=n(i,r)}while(na)}if(Xl.current=Eu,e=Wt!==null&&Wt.next!==null,co=0,Kt=Wt=Ct=null,Mu=!1,e)throw Error(se(300));return t}function Mp(){var t=Ea!==0;return Ea=0,t}function Si(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Kt===null?Ct.memoizedState=Kt=t:Kt=Kt.next=t,Kt}function ti(){if(Wt===null){var t=Ct.alternate;t=t!==null?t.memoizedState:null}else t=Wt.next;var e=Kt===null?Ct.memoizedState:Kt.next;if(e!==null)Kt=e,Wt=t;else{if(t===null)throw Error(se(310));Wt=t,t={memoizedState:Wt.memoizedState,baseState:Wt.baseState,baseQueue:Wt.baseQueue,queue:Wt.queue,next:null},Kt===null?Ct.memoizedState=Kt=t:Kt=Kt.next=t}return Kt}function wa(t,e){return typeof e=="function"?e(t):e}function Hc(t){var e=ti(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=Wt,r=i.baseQueue,o=n.pending;if(o!==null){if(r!==null){var s=r.next;r.next=o.next,o.next=s}i.baseQueue=r=o,n.pending=null}if(r!==null){o=r.next,i=i.baseState;var a=s=null,l=null,u=o;do{var f=u.lane;if((co&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var c={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=c,s=i):l=l.next=c,Ct.lanes|=f,fo|=f}u=u.next}while(u!==null&&u!==o);l===null?s=i:l.next=a,mi(i,e.memoizedState)||(wn=!0),e.memoizedState=i,e.baseState=s,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do o=r.lane,Ct.lanes|=o,fo|=o,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Vc(t){var e=ti(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,o=e.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do o=t(o,s.action),s=s.next;while(s!==r);mi(o,e.memoizedState)||(wn=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),n.lastRenderedState=o}return[o,i]}function i_(){}function r_(t,e){var n=Ct,i=ti(),r=e(),o=!mi(i.memoizedState,r);if(o&&(i.memoizedState=r,wn=!0),i=i.queue,Ep(a_.bind(null,n,i,t),[t]),i.getSnapshot!==e||o||Kt!==null&&Kt.memoizedState.tag&1){if(n.flags|=2048,Ta(9,s_.bind(null,n,i,r,e),void 0,null),Zt===null)throw Error(se(349));co&30||o_(n,e,r)}return r}function o_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function s_(t,e,n,i){e.value=n,e.getSnapshot=i,l_(e)&&u_(t)}function a_(t,e,n){return n(function(){l_(e)&&u_(t)})}function l_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!mi(t,n)}catch{return!0}}function u_(t){var e=er(t,1);e!==null&&di(e,t,1,-1)}function gg(t){var e=Si();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:t},e.queue=t,t=t.dispatch=JM.bind(null,Ct,t),[e.memoizedState,t]}function Ta(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function c_(){return ti().memoizedState}function jl(t,e,n,i){var r=Si();Ct.flags|=t,r.memoizedState=Ta(1|e,n,void 0,i===void 0?null:i)}function Ku(t,e,n,i){var r=ti();i=i===void 0?null:i;var o=void 0;if(Wt!==null){var s=Wt.memoizedState;if(o=s.destroy,i!==null&&yp(i,s.deps)){r.memoizedState=Ta(e,n,o,i);return}}Ct.flags|=t,r.memoizedState=Ta(1|e,n,o,i)}function xg(t,e){return jl(8390656,8,t,e)}function Ep(t,e){return Ku(2048,8,t,e)}function f_(t,e){return Ku(4,2,t,e)}function d_(t,e){return Ku(4,4,t,e)}function h_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function p_(t,e,n){return n=n!=null?n.concat([t]):null,Ku(4,4,h_.bind(null,e,t),n)}function wp(){}function m_(t,e){var n=ti();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&yp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function g_(t,e){var n=ti();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&yp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function x_(t,e,n){return co&21?(mi(n,e)||(n=Mv(),Ct.lanes|=n,fo|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,wn=!0),t.memoizedState=n)}function ZM(t,e){var n=lt;lt=n!==0&&4>n?n:4,t(!0);var i=zc.transition;zc.transition={};try{t(!1),e()}finally{lt=n,zc.transition=i}}function v_(){return ti().memoizedState}function QM(t,e,n){var i=kr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},__(t))y_(e,n);else if(n=e_(t,e,n,i),n!==null){var r=xn();di(n,t,i,r),S_(n,e,i)}}function JM(t,e,n){var i=kr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(__(t))y_(e,r);else{var o=t.alternate;if(t.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var s=e.lastRenderedState,a=o(s,n);if(r.hasEagerState=!0,r.eagerState=a,mi(a,s)){var l=e.interleaved;l===null?(r.next=r,mp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=e_(t,e,r,i),n!==null&&(r=xn(),di(n,t,i,r),S_(n,e,i))}}function __(t){var e=t.alternate;return t===Ct||e!==null&&e===Ct}function y_(t,e){na=Mu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function S_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,tp(t,n)}}var Eu={readContext:ei,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useInsertionEffect:sn,useLayoutEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useMutableSource:sn,useSyncExternalStore:sn,useId:sn,unstable_isNewReconciler:!1},eE={readContext:ei,useCallback:function(t,e){return Si().memoizedState=[t,e===void 0?null:e],t},useContext:ei,useEffect:xg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,jl(4194308,4,h_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return jl(4194308,4,t,e)},useInsertionEffect:function(t,e){return jl(4,2,t,e)},useMemo:function(t,e){var n=Si();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Si();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=QM.bind(null,Ct,t),[i.memoizedState,t]},useRef:function(t){var e=Si();return t={current:t},e.memoizedState=t},useState:gg,useDebugValue:wp,useDeferredValue:function(t){return Si().memoizedState=t},useTransition:function(){var t=gg(!1),e=t[0];return t=ZM.bind(null,t[1]),Si().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ct,r=Si();if(bt){if(n===void 0)throw Error(se(407));n=n()}else{if(n=e(),Zt===null)throw Error(se(349));co&30||o_(i,e,n)}r.memoizedState=n;var o={value:n,getSnapshot:e};return r.queue=o,xg(a_.bind(null,i,o,t),[t]),i.flags|=2048,Ta(9,s_.bind(null,i,o,n,e),void 0,null),n},useId:function(){var t=Si(),e=Zt.identifierPrefix;if(bt){var n=qi,i=ji;n=(i&~(1<<32-fi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ea++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=KM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},tE={readContext:ei,useCallback:m_,useContext:ei,useEffect:Ep,useImperativeHandle:p_,useInsertionEffect:f_,useLayoutEffect:d_,useMemo:g_,useReducer:Hc,useRef:c_,useState:function(){return Hc(wa)},useDebugValue:wp,useDeferredValue:function(t){var e=ti();return x_(e,Wt.memoizedState,t)},useTransition:function(){var t=Hc(wa)[0],e=ti().memoizedState;return[t,e]},useMutableSource:i_,useSyncExternalStore:r_,useId:v_,unstable_isNewReconciler:!1},nE={readContext:ei,useCallback:m_,useContext:ei,useEffect:Ep,useImperativeHandle:p_,useInsertionEffect:f_,useLayoutEffect:d_,useMemo:g_,useReducer:Vc,useRef:c_,useState:function(){return Vc(wa)},useDebugValue:wp,useDeferredValue:function(t){var e=ti();return Wt===null?e.memoizedState=t:x_(e,Wt.memoizedState,t)},useTransition:function(){var t=Vc(wa)[0],e=ti().memoizedState;return[t,e]},useMutableSource:i_,useSyncExternalStore:r_,useId:v_,unstable_isNewReconciler:!1};function si(t,e){if(t&&t.defaultProps){e=Rt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function yd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Rt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Zu={isMounted:function(t){return(t=t._reactInternals)?_o(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=xn(),r=kr(t),o=Yi(i,r);o.payload=e,n!=null&&(o.callback=n),e=Pr(t,o,r),e!==null&&(di(e,t,r,i),Wl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=xn(),r=kr(t),o=Yi(i,r);o.tag=1,o.payload=e,n!=null&&(o.callback=n),e=Pr(t,o,r),e!==null&&(di(e,t,r,i),Wl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=xn(),i=kr(t),r=Yi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Pr(t,r,i),e!==null&&(di(e,t,i,n),Wl(e,t,i))}};function vg(t,e,n,i,r,o,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,o,s):e.prototype&&e.prototype.isPureReactComponent?!xa(n,i)||!xa(r,o):!0}function M_(t,e,n){var i=!1,r=Nr,o=e.contextType;return typeof o=="object"&&o!==null?o=ei(o):(r=bn(e)?lo:hn.current,i=e.contextTypes,o=(i=i!=null)?us(t,r):Nr),e=new e(n,o),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Zu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=o),e}function _g(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Zu.enqueueReplaceState(e,e.state,null)}function Sd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},gp(t);var o=e.contextType;typeof o=="object"&&o!==null?r.context=ei(o):(o=bn(e)?lo:hn.current,r.context=us(t,o)),r.state=t.memoizedState,o=e.getDerivedStateFromProps,typeof o=="function"&&(yd(t,e,o,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Zu.enqueueReplaceState(r,r.state,null),yu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function hs(t,e){try{var n="",i=e;do n+=P1(i),i=i.return;while(i);var r=n}catch(o){r=`
Error generating stack: `+o.message+`
`+o.stack}return{value:t,source:e,stack:r,digest:null}}function Gc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Md(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var iE=typeof WeakMap=="function"?WeakMap:Map;function E_(t,e,n){n=Yi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Tu||(Tu=!0,kd=i),Md(t,e)},n}function w_(t,e,n){n=Yi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Md(t,e)}}var o=t.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Md(t,e),typeof i!="function"&&(Lr===null?Lr=new Set([this]):Lr.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),n}function yg(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new iE;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=xE.bind(null,t,e,n),e.then(t,t))}function Sg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Mg(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Yi(-1,1),e.tag=2,Pr(n,e,1))),n.lanes|=1),t)}var rE=or.ReactCurrentOwner,wn=!1;function gn(t,e,n,i){e.child=t===null?Jv(e,null,n,i):fs(e,t.child,n,i)}function Eg(t,e,n,i,r){n=n.render;var o=e.ref;return is(e,r),i=Sp(t,e,n,i,o,r),n=Mp(),t!==null&&!wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,tr(t,e,r)):(bt&&n&&up(e),e.flags|=1,gn(t,e,i,r),e.child)}function wg(t,e,n,i,r){if(t===null){var o=n.type;return typeof o=="function"&&!kp(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=o,T_(t,e,o,i,r)):(t=Kl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(o=t.child,!(t.lanes&r)){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:xa,n(s,i)&&t.ref===e.ref)return tr(t,e,r)}return e.flags|=1,t=Ir(o,i),t.ref=e.ref,t.return=e,e.child=t}function T_(t,e,n,i,r){if(t!==null){var o=t.memoizedProps;if(xa(o,i)&&t.ref===e.ref)if(wn=!1,e.pendingProps=i=o,(t.lanes&r)!==0)t.flags&131072&&(wn=!0);else return e.lanes=t.lanes,tr(t,e,r)}return Ed(t,e,n,i,r)}function b_(t,e,n){var i=e.pendingProps,r=i.children,o=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},St(Zo,Fn),Fn|=n;else{if(!(n&1073741824))return t=o!==null?o.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,St(Zo,Fn),Fn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=o!==null?o.baseLanes:n,St(Zo,Fn),Fn|=i}else o!==null?(i=o.baseLanes|n,e.memoizedState=null):i=n,St(Zo,Fn),Fn|=i;return gn(t,e,r,n),e.child}function A_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ed(t,e,n,i,r){var o=bn(n)?lo:hn.current;return o=us(e,o),is(e,r),n=Sp(t,e,n,i,o,r),i=Mp(),t!==null&&!wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,tr(t,e,r)):(bt&&i&&up(e),e.flags|=1,gn(t,e,n,r),e.child)}function Tg(t,e,n,i,r){if(bn(n)){var o=!0;mu(e)}else o=!1;if(is(e,r),e.stateNode===null)ql(t,e),M_(e,n,i),Sd(e,n,i,r),i=!0;else if(t===null){var s=e.stateNode,a=e.memoizedProps;s.props=a;var l=s.context,u=n.contextType;typeof u=="object"&&u!==null?u=ei(u):(u=bn(n)?lo:hn.current,u=us(e,u));var f=n.getDerivedStateFromProps,c=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function";c||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==i||l!==u)&&_g(e,s,i,u),_r=!1;var d=e.memoizedState;s.state=d,yu(e,i,s,r),l=e.memoizedState,a!==i||d!==l||Tn.current||_r?(typeof f=="function"&&(yd(e,n,f,i),l=e.memoizedState),(a=_r||vg(e,n,a,i,d,l,u))?(c||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),s.props=i,s.state=l,s.context=u,i=a):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,t_(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:si(e.type,a),s.props=u,c=e.pendingProps,d=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=ei(l):(l=bn(n)?lo:hn.current,l=us(e,l));var h=n.getDerivedStateFromProps;(f=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==c||d!==l)&&_g(e,s,i,l),_r=!1,d=e.memoizedState,s.state=d,yu(e,i,s,r);var m=e.memoizedState;a!==c||d!==m||Tn.current||_r?(typeof h=="function"&&(yd(e,n,h,i),m=e.memoizedState),(u=_r||vg(e,n,u,i,d,m,l)||!1)?(f||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,m,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,m,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),s.props=i,s.state=m,s.context=l,i=u):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return wd(t,e,n,i,o,r)}function wd(t,e,n,i,r,o){A_(t,e);var s=(e.flags&128)!==0;if(!i&&!s)return r&&cg(e,n,!1),tr(t,e,o);i=e.stateNode,rE.current=e;var a=s&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&s?(e.child=fs(e,t.child,null,o),e.child=fs(e,null,a,o)):gn(t,e,a,o),e.memoizedState=i.state,r&&cg(e,n,!0),e.child}function C_(t){var e=t.stateNode;e.pendingContext?ug(t,e.pendingContext,e.pendingContext!==e.context):e.context&&ug(t,e.context,!1),xp(t,e.containerInfo)}function bg(t,e,n,i,r){return cs(),fp(r),e.flags|=256,gn(t,e,n,i),e.child}var Td={dehydrated:null,treeContext:null,retryLane:0};function bd(t){return{baseLanes:t,cachePool:null,transitions:null}}function R_(t,e,n){var i=e.pendingProps,r=At.current,o=!1,s=(e.flags&128)!==0,a;if((a=s)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(o=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),St(At,r&1),t===null)return vd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(s=i.children,t=i.fallback,o?(i=e.mode,o=e.child,s={mode:"hidden",children:s},!(i&1)&&o!==null?(o.childLanes=0,o.pendingProps=s):o=ec(s,i,0,null),t=so(t,i,n,null),o.return=e,t.return=e,o.sibling=t,e.child=o,e.child.memoizedState=bd(n),e.memoizedState=Td,t):Tp(e,s));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return oE(t,e,s,i,a,r,n);if(o){o=i.fallback,s=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(s&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Ir(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?o=Ir(a,o):(o=so(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,i=o,o=e.child,s=t.child.memoizedState,s=s===null?bd(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=t.childLanes&~n,e.memoizedState=Td,i}return o=t.child,t=o.sibling,i=Ir(o,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Tp(t,e){return e=ec({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function ol(t,e,n,i){return i!==null&&fp(i),fs(e,t.child,null,n),t=Tp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function oE(t,e,n,i,r,o,s){if(n)return e.flags&256?(e.flags&=-257,i=Gc(Error(se(422))),ol(t,e,s,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(o=i.fallback,r=e.mode,i=ec({mode:"visible",children:i.children},r,0,null),o=so(o,r,s,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,e.mode&1&&fs(e,t.child,null,s),e.child.memoizedState=bd(s),e.memoizedState=Td,o);if(!(e.mode&1))return ol(t,e,s,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,o=Error(se(419)),i=Gc(o,i,void 0),ol(t,e,s,i)}if(a=(s&t.childLanes)!==0,wn||a){if(i=Zt,i!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|s)?0:r,r!==0&&r!==o.retryLane&&(o.retryLane=r,er(t,r),di(i,t,r,-1))}return Lp(),i=Gc(Error(se(421))),ol(t,e,s,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=vE.bind(null,t),r._reactRetry=e,null):(t=o.treeContext,Un=Rr(r.nextSibling),On=e,bt=!0,li=null,t!==null&&(qn[$n++]=ji,qn[$n++]=qi,qn[$n++]=uo,ji=t.id,qi=t.overflow,uo=e),e=Tp(e,i.children),e.flags|=4096,e)}function Ag(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),_d(t.return,e,n)}function Wc(t,e,n,i,r){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=n,o.tailMode=r)}function P_(t,e,n){var i=e.pendingProps,r=i.revealOrder,o=i.tail;if(gn(t,e,i.children,n),i=At.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ag(t,n,e);else if(t.tag===19)Ag(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(St(At,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Su(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Wc(e,!1,r,n,o);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Su(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Wc(e,!0,n,null,o);break;case"together":Wc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ql(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function tr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),fo|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(se(153));if(e.child!==null){for(t=e.child,n=Ir(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ir(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function sE(t,e,n){switch(e.tag){case 3:C_(e),cs();break;case 5:n_(e);break;case 1:bn(e.type)&&mu(e);break;case 4:xp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;St(vu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(St(At,At.current&1),e.flags|=128,null):n&e.child.childLanes?R_(t,e,n):(St(At,At.current&1),t=tr(t,e,n),t!==null?t.sibling:null);St(At,At.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return P_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),St(At,At.current),i)break;return null;case 22:case 23:return e.lanes=0,b_(t,e,n)}return tr(t,e,n)}var L_,Ad,k_,I_;L_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ad=function(){};k_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,no(Ci.current);var o=null;switch(n){case"input":r=Yf(t,r),i=Yf(t,i),o=[];break;case"select":r=Rt({},r,{value:void 0}),i=Rt({},i,{value:void 0}),o=[];break;case"textarea":r=Qf(t,r),i=Qf(t,i),o=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=hu)}ed(n,i);var s;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(s in a)a.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ca.hasOwnProperty(u)?o||(o=[]):(o=o||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(s in a)!a.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in l)l.hasOwnProperty(s)&&a[s]!==l[s]&&(n||(n={}),n[s]=l[s])}else n||(o||(o=[]),o.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(o=o||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ca.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Et("scroll",t),o||a===l||(o=[])):(o=o||[]).push(u,l))}n&&(o=o||[]).push("style",n);var u=o;(e.updateQueue=u)&&(e.flags|=4)}};I_=function(t,e,n,i){n!==i&&(e.flags|=4)};function ks(t,e){if(!bt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function an(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function aE(t,e,n){var i=e.pendingProps;switch(cp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(e),null;case 1:return bn(e.type)&&pu(),an(e),null;case 3:return i=e.stateNode,ds(),wt(Tn),wt(hn),_p(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(il(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,li!==null&&(Nd(li),li=null))),Ad(t,e),an(e),null;case 5:vp(e);var r=no(Ma.current);if(n=e.type,t!==null&&e.stateNode!=null)k_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(se(166));return an(e),null}if(t=no(Ci.current),il(e)){i=e.stateNode,n=e.type;var o=e.memoizedProps;switch(i[wi]=e,i[ya]=o,t=(e.mode&1)!==0,n){case"dialog":Et("cancel",i),Et("close",i);break;case"iframe":case"object":case"embed":Et("load",i);break;case"video":case"audio":for(r=0;r<$s.length;r++)Et($s[r],i);break;case"source":Et("error",i);break;case"img":case"image":case"link":Et("error",i),Et("load",i);break;case"details":Et("toggle",i);break;case"input":Fm(i,o),Et("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!o.multiple},Et("invalid",i);break;case"textarea":Om(i,o),Et("invalid",i)}ed(n,o),r=null;for(var s in o)if(o.hasOwnProperty(s)){var a=o[s];s==="children"?typeof a=="string"?i.textContent!==a&&(o.suppressHydrationWarning!==!0&&nl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&nl(i.textContent,a,t),r=["children",""+a]):ca.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&Et("scroll",i)}switch(n){case"input":$a(i),Um(i,o,!0);break;case"textarea":$a(i),Bm(i);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(i.onclick=hu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=av(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=s.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=s.createElement(n,{is:i.is}):(t=s.createElement(n),n==="select"&&(s=t,i.multiple?s.multiple=!0:i.size&&(s.size=i.size))):t=s.createElementNS(t,n),t[wi]=e,t[ya]=i,L_(t,e,!1,!1),e.stateNode=t;e:{switch(s=td(n,i),n){case"dialog":Et("cancel",t),Et("close",t),r=i;break;case"iframe":case"object":case"embed":Et("load",t),r=i;break;case"video":case"audio":for(r=0;r<$s.length;r++)Et($s[r],t);r=i;break;case"source":Et("error",t),r=i;break;case"img":case"image":case"link":Et("error",t),Et("load",t),r=i;break;case"details":Et("toggle",t),r=i;break;case"input":Fm(t,i),r=Yf(t,i),Et("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Rt({},i,{value:void 0}),Et("invalid",t);break;case"textarea":Om(t,i),r=Qf(t,i),Et("invalid",t);break;default:r=i}ed(n,r),a=r;for(o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="style"?cv(t,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&lv(t,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&fa(t,l):typeof l=="number"&&fa(t,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(ca.hasOwnProperty(o)?l!=null&&o==="onScroll"&&Et("scroll",t):l!=null&&Yh(t,o,l,s))}switch(n){case"input":$a(t),Um(t,i,!1);break;case"textarea":$a(t),Bm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Dr(i.value));break;case"select":t.multiple=!!i.multiple,o=i.value,o!=null?Jo(t,!!i.multiple,o,!1):i.defaultValue!=null&&Jo(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=hu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return an(e),null;case 6:if(t&&e.stateNode!=null)I_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(se(166));if(n=no(Ma.current),no(Ci.current),il(e)){if(i=e.stateNode,n=e.memoizedProps,i[wi]=e,(o=i.nodeValue!==n)&&(t=On,t!==null))switch(t.tag){case 3:nl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&nl(i.nodeValue,n,(t.mode&1)!==0)}o&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[wi]=e,e.stateNode=i}return an(e),null;case 13:if(wt(At),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(bt&&Un!==null&&e.mode&1&&!(e.flags&128))Zv(),cs(),e.flags|=98560,o=!1;else if(o=il(e),i!==null&&i.dehydrated!==null){if(t===null){if(!o)throw Error(se(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(se(317));o[wi]=e}else cs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;an(e),o=!1}else li!==null&&(Nd(li),li=null),o=!0;if(!o)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||At.current&1?Xt===0&&(Xt=3):Lp())),e.updateQueue!==null&&(e.flags|=4),an(e),null);case 4:return ds(),Ad(t,e),t===null&&va(e.stateNode.containerInfo),an(e),null;case 10:return pp(e.type._context),an(e),null;case 17:return bn(e.type)&&pu(),an(e),null;case 19:if(wt(At),o=e.memoizedState,o===null)return an(e),null;if(i=(e.flags&128)!==0,s=o.rendering,s===null)if(i)ks(o,!1);else{if(Xt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=Su(t),s!==null){for(e.flags|=128,ks(o,!1),i=s.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)o=n,t=i,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=t,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,t=s.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return St(At,At.current&1|2),e.child}t=t.sibling}o.tail!==null&&Ut()>ps&&(e.flags|=128,i=!0,ks(o,!1),e.lanes=4194304)}else{if(!i)if(t=Su(s),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ks(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!bt)return an(e),null}else 2*Ut()-o.renderingStartTime>ps&&n!==1073741824&&(e.flags|=128,i=!0,ks(o,!1),e.lanes=4194304);o.isBackwards?(s.sibling=e.child,e.child=s):(n=o.last,n!==null?n.sibling=s:e.child=s,o.last=s)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Ut(),e.sibling=null,n=At.current,St(At,i?n&1|2:n&1),e):(an(e),null);case 22:case 23:return Pp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Fn&1073741824&&(an(e),e.subtreeFlags&6&&(e.flags|=8192)):an(e),null;case 24:return null;case 25:return null}throw Error(se(156,e.tag))}function lE(t,e){switch(cp(e),e.tag){case 1:return bn(e.type)&&pu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ds(),wt(Tn),wt(hn),_p(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return vp(e),null;case 13:if(wt(At),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(se(340));cs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return wt(At),null;case 4:return ds(),null;case 10:return pp(e.type._context),null;case 22:case 23:return Pp(),null;case 24:return null;default:return null}}var sl=!1,fn=!1,uE=typeof WeakSet=="function"?WeakSet:Set,we=null;function Ko(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){It(t,e,i)}else n.current=null}function Cd(t,e,n){try{n()}catch(i){It(t,e,i)}}var Cg=!1;function cE(t,e){if(fd=cu,t=Ov(),lp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,a=-1,l=-1,u=0,f=0,c=t,d=null;t:for(;;){for(var h;c!==n||r!==0&&c.nodeType!==3||(a=s+r),c!==o||i!==0&&c.nodeType!==3||(l=s+i),c.nodeType===3&&(s+=c.nodeValue.length),(h=c.firstChild)!==null;)d=c,c=h;for(;;){if(c===t)break t;if(d===n&&++u===r&&(a=s),d===o&&++f===i&&(l=s),(h=c.nextSibling)!==null)break;c=d,d=c.parentNode}c=h}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(dd={focusedElem:t,selectionRange:n},cu=!1,we=e;we!==null;)if(e=we,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,we=t;else for(;we!==null;){e=we;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,x=m.memoizedState,p=e.stateNode,g=p.getSnapshotBeforeUpdate(e.elementType===e.type?y:si(e.type,y),x);p.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var v=e.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(se(163))}}catch(E){It(e,e.return,E)}if(t=e.sibling,t!==null){t.return=e.return,we=t;break}we=e.return}return m=Cg,Cg=!1,m}function ia(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var o=r.destroy;r.destroy=void 0,o!==void 0&&Cd(e,n,o)}r=r.next}while(r!==i)}}function Qu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Rd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function D_(t){var e=t.alternate;e!==null&&(t.alternate=null,D_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[wi],delete e[ya],delete e[md],delete e[jM],delete e[qM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function N_(t){return t.tag===5||t.tag===3||t.tag===4}function Rg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||N_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Pd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=hu));else if(i!==4&&(t=t.child,t!==null))for(Pd(t,e,n),t=t.sibling;t!==null;)Pd(t,e,n),t=t.sibling}function Ld(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Ld(t,e,n),t=t.sibling;t!==null;)Ld(t,e,n),t=t.sibling}var Qt=null,ai=!1;function cr(t,e,n){for(n=n.child;n!==null;)F_(t,e,n),n=n.sibling}function F_(t,e,n){if(Ai&&typeof Ai.onCommitFiberUnmount=="function")try{Ai.onCommitFiberUnmount(Wu,n)}catch{}switch(n.tag){case 5:fn||Ko(n,e);case 6:var i=Qt,r=ai;Qt=null,cr(t,e,n),Qt=i,ai=r,Qt!==null&&(ai?(t=Qt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Qt.removeChild(n.stateNode));break;case 18:Qt!==null&&(ai?(t=Qt,n=n.stateNode,t.nodeType===8?Uc(t.parentNode,n):t.nodeType===1&&Uc(t,n),ma(t)):Uc(Qt,n.stateNode));break;case 4:i=Qt,r=ai,Qt=n.stateNode.containerInfo,ai=!0,cr(t,e,n),Qt=i,ai=r;break;case 0:case 11:case 14:case 15:if(!fn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var o=r,s=o.destroy;o=o.tag,s!==void 0&&(o&2||o&4)&&Cd(n,e,s),r=r.next}while(r!==i)}cr(t,e,n);break;case 1:if(!fn&&(Ko(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){It(n,e,a)}cr(t,e,n);break;case 21:cr(t,e,n);break;case 22:n.mode&1?(fn=(i=fn)||n.memoizedState!==null,cr(t,e,n),fn=i):cr(t,e,n);break;default:cr(t,e,n)}}function Pg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new uE),e.forEach(function(i){var r=_E.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ni(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var o=t,s=e,a=s;e:for(;a!==null;){switch(a.tag){case 5:Qt=a.stateNode,ai=!1;break e;case 3:Qt=a.stateNode.containerInfo,ai=!0;break e;case 4:Qt=a.stateNode.containerInfo,ai=!0;break e}a=a.return}if(Qt===null)throw Error(se(160));F_(o,s,r),Qt=null,ai=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){It(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)U_(e,t),e=e.sibling}function U_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ni(e,t),vi(t),i&4){try{ia(3,t,t.return),Qu(3,t)}catch(y){It(t,t.return,y)}try{ia(5,t,t.return)}catch(y){It(t,t.return,y)}}break;case 1:ni(e,t),vi(t),i&512&&n!==null&&Ko(n,n.return);break;case 5:if(ni(e,t),vi(t),i&512&&n!==null&&Ko(n,n.return),t.flags&32){var r=t.stateNode;try{fa(r,"")}catch(y){It(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var o=t.memoizedProps,s=n!==null?n.memoizedProps:o,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&ov(r,o),td(a,s);var u=td(a,o);for(s=0;s<l.length;s+=2){var f=l[s],c=l[s+1];f==="style"?cv(r,c):f==="dangerouslySetInnerHTML"?lv(r,c):f==="children"?fa(r,c):Yh(r,f,c,u)}switch(a){case"input":Kf(r,o);break;case"textarea":sv(r,o);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!o.multiple;var h=o.value;h!=null?Jo(r,!!o.multiple,h,!1):d!==!!o.multiple&&(o.defaultValue!=null?Jo(r,!!o.multiple,o.defaultValue,!0):Jo(r,!!o.multiple,o.multiple?[]:"",!1))}r[ya]=o}catch(y){It(t,t.return,y)}}break;case 6:if(ni(e,t),vi(t),i&4){if(t.stateNode===null)throw Error(se(162));r=t.stateNode,o=t.memoizedProps;try{r.nodeValue=o}catch(y){It(t,t.return,y)}}break;case 3:if(ni(e,t),vi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ma(e.containerInfo)}catch(y){It(t,t.return,y)}break;case 4:ni(e,t),vi(t);break;case 13:ni(e,t),vi(t),r=t.child,r.flags&8192&&(o=r.memoizedState!==null,r.stateNode.isHidden=o,!o||r.alternate!==null&&r.alternate.memoizedState!==null||(Cp=Ut())),i&4&&Pg(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(fn=(u=fn)||f,ni(e,t),fn=u):ni(e,t),vi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(we=t,f=t.child;f!==null;){for(c=we=f;we!==null;){switch(d=we,h=d.child,d.tag){case 0:case 11:case 14:case 15:ia(4,d,d.return);break;case 1:Ko(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){It(i,n,y)}}break;case 5:Ko(d,d.return);break;case 22:if(d.memoizedState!==null){kg(c);continue}}h!==null?(h.return=d,we=h):kg(c)}f=f.sibling}e:for(f=null,c=t;;){if(c.tag===5){if(f===null){f=c;try{r=c.stateNode,u?(o=r.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=c.stateNode,l=c.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=uv("display",s))}catch(y){It(t,t.return,y)}}}else if(c.tag===6){if(f===null)try{c.stateNode.nodeValue=u?"":c.memoizedProps}catch(y){It(t,t.return,y)}}else if((c.tag!==22&&c.tag!==23||c.memoizedState===null||c===t)&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break e;for(;c.sibling===null;){if(c.return===null||c.return===t)break e;f===c&&(f=null),c=c.return}f===c&&(f=null),c.sibling.return=c.return,c=c.sibling}}break;case 19:ni(e,t),vi(t),i&4&&Pg(t);break;case 21:break;default:ni(e,t),vi(t)}}function vi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(N_(n)){var i=n;break e}n=n.return}throw Error(se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(fa(r,""),i.flags&=-33);var o=Rg(t);Ld(t,o,r);break;case 3:case 4:var s=i.stateNode.containerInfo,a=Rg(t);Pd(t,a,s);break;default:throw Error(se(161))}}catch(l){It(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function fE(t,e,n){we=t,O_(t)}function O_(t,e,n){for(var i=(t.mode&1)!==0;we!==null;){var r=we,o=r.child;if(r.tag===22&&i){var s=r.memoizedState!==null||sl;if(!s){var a=r.alternate,l=a!==null&&a.memoizedState!==null||fn;a=sl;var u=fn;if(sl=s,(fn=l)&&!u)for(we=r;we!==null;)s=we,l=s.child,s.tag===22&&s.memoizedState!==null?Ig(r):l!==null?(l.return=s,we=l):Ig(r);for(;o!==null;)we=o,O_(o),o=o.sibling;we=r,sl=a,fn=u}Lg(t)}else r.subtreeFlags&8772&&o!==null?(o.return=r,we=o):Lg(t)}}function Lg(t){for(;we!==null;){var e=we;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:fn||Qu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!fn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:si(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var o=e.updateQueue;o!==null&&mg(e,o,i);break;case 3:var s=e.updateQueue;if(s!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}mg(e,s,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var c=f.dehydrated;c!==null&&ma(c)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(se(163))}fn||e.flags&512&&Rd(e)}catch(d){It(e,e.return,d)}}if(e===t){we=null;break}if(n=e.sibling,n!==null){n.return=e.return,we=n;break}we=e.return}}function kg(t){for(;we!==null;){var e=we;if(e===t){we=null;break}var n=e.sibling;if(n!==null){n.return=e.return,we=n;break}we=e.return}}function Ig(t){for(;we!==null;){var e=we;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Qu(4,e)}catch(l){It(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){It(e,r,l)}}var o=e.return;try{Rd(e)}catch(l){It(e,o,l)}break;case 5:var s=e.return;try{Rd(e)}catch(l){It(e,s,l)}}}catch(l){It(e,e.return,l)}if(e===t){we=null;break}var a=e.sibling;if(a!==null){a.return=e.return,we=a;break}we=e.return}}var dE=Math.ceil,wu=or.ReactCurrentDispatcher,bp=or.ReactCurrentOwner,Jn=or.ReactCurrentBatchConfig,nt=0,Zt=null,Ht=null,nn=0,Fn=0,Zo=Br(0),Xt=0,ba=null,fo=0,Ju=0,Ap=0,ra=null,En=null,Cp=0,ps=1/0,Gi=null,Tu=!1,kd=null,Lr=null,al=!1,wr=null,bu=0,oa=0,Id=null,$l=-1,Yl=0;function xn(){return nt&6?Ut():$l!==-1?$l:$l=Ut()}function kr(t){return t.mode&1?nt&2&&nn!==0?nn&-nn:YM.transition!==null?(Yl===0&&(Yl=Mv()),Yl):(t=lt,t!==0||(t=window.event,t=t===void 0?16:Rv(t.type)),t):1}function di(t,e,n,i){if(50<oa)throw oa=0,Id=null,Error(se(185));ka(t,n,i),(!(nt&2)||t!==Zt)&&(t===Zt&&(!(nt&2)&&(Ju|=n),Xt===4&&Sr(t,nn)),An(t,i),n===1&&nt===0&&!(e.mode&1)&&(ps=Ut()+500,Yu&&zr()))}function An(t,e){var n=t.callbackNode;Y1(t,e);var i=uu(t,t===Zt?nn:0);if(i===0)n!==null&&Vm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Vm(n),e===1)t.tag===0?$M(Dg.bind(null,t)):$v(Dg.bind(null,t)),WM(function(){!(nt&6)&&zr()}),n=null;else{switch(Ev(i)){case 1:n=ep;break;case 4:n=yv;break;case 16:n=lu;break;case 536870912:n=Sv;break;default:n=lu}n=j_(n,B_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function B_(t,e){if($l=-1,Yl=0,nt&6)throw Error(se(327));var n=t.callbackNode;if(rs()&&t.callbackNode!==n)return null;var i=uu(t,t===Zt?nn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Au(t,i);else{e=i;var r=nt;nt|=2;var o=H_();(Zt!==t||nn!==e)&&(Gi=null,ps=Ut()+500,oo(t,e));do try{mE();break}catch(a){z_(t,a)}while(!0);hp(),wu.current=o,nt=r,Ht!==null?e=0:(Zt=null,nn=0,e=Xt)}if(e!==0){if(e===2&&(r=sd(t),r!==0&&(i=r,e=Dd(t,r))),e===1)throw n=ba,oo(t,0),Sr(t,i),An(t,Ut()),n;if(e===6)Sr(t,i);else{if(r=t.current.alternate,!(i&30)&&!hE(r)&&(e=Au(t,i),e===2&&(o=sd(t),o!==0&&(i=o,e=Dd(t,o))),e===1))throw n=ba,oo(t,0),Sr(t,i),An(t,Ut()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(se(345));case 2:Yr(t,En,Gi);break;case 3:if(Sr(t,i),(i&130023424)===i&&(e=Cp+500-Ut(),10<e)){if(uu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){xn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=pd(Yr.bind(null,t,En,Gi),e);break}Yr(t,En,Gi);break;case 4:if(Sr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var s=31-fi(i);o=1<<s,s=e[s],s>r&&(r=s),i&=~o}if(i=r,i=Ut()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*dE(i/1960))-i,10<i){t.timeoutHandle=pd(Yr.bind(null,t,En,Gi),i);break}Yr(t,En,Gi);break;case 5:Yr(t,En,Gi);break;default:throw Error(se(329))}}}return An(t,Ut()),t.callbackNode===n?B_.bind(null,t):null}function Dd(t,e){var n=ra;return t.current.memoizedState.isDehydrated&&(oo(t,e).flags|=256),t=Au(t,e),t!==2&&(e=En,En=n,e!==null&&Nd(e)),t}function Nd(t){En===null?En=t:En.push.apply(En,t)}function hE(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],o=r.getSnapshot;r=r.value;try{if(!mi(o(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Sr(t,e){for(e&=~Ap,e&=~Ju,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-fi(e),i=1<<n;t[n]=-1,e&=~i}}function Dg(t){if(nt&6)throw Error(se(327));rs();var e=uu(t,0);if(!(e&1))return An(t,Ut()),null;var n=Au(t,e);if(t.tag!==0&&n===2){var i=sd(t);i!==0&&(e=i,n=Dd(t,i))}if(n===1)throw n=ba,oo(t,0),Sr(t,e),An(t,Ut()),n;if(n===6)throw Error(se(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Yr(t,En,Gi),An(t,Ut()),null}function Rp(t,e){var n=nt;nt|=1;try{return t(e)}finally{nt=n,nt===0&&(ps=Ut()+500,Yu&&zr())}}function ho(t){wr!==null&&wr.tag===0&&!(nt&6)&&rs();var e=nt;nt|=1;var n=Jn.transition,i=lt;try{if(Jn.transition=null,lt=1,t)return t()}finally{lt=i,Jn.transition=n,nt=e,!(nt&6)&&zr()}}function Pp(){Fn=Zo.current,wt(Zo)}function oo(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,GM(n)),Ht!==null)for(n=Ht.return;n!==null;){var i=n;switch(cp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&pu();break;case 3:ds(),wt(Tn),wt(hn),_p();break;case 5:vp(i);break;case 4:ds();break;case 13:wt(At);break;case 19:wt(At);break;case 10:pp(i.type._context);break;case 22:case 23:Pp()}n=n.return}if(Zt=t,Ht=t=Ir(t.current,null),nn=Fn=e,Xt=0,ba=null,Ap=Ju=fo=0,En=ra=null,to!==null){for(e=0;e<to.length;e++)if(n=to[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,o=n.pending;if(o!==null){var s=o.next;o.next=r,i.next=s}n.pending=i}to=null}return t}function z_(t,e){do{var n=Ht;try{if(hp(),Xl.current=Eu,Mu){for(var i=Ct.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Mu=!1}if(co=0,Kt=Wt=Ct=null,na=!1,Ea=0,bp.current=null,n===null||n.return===null){Xt=1,ba=e,Ht=null;break}e:{var o=t,s=n.return,a=n,l=e;if(e=nn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=a,c=f.tag;if(!(f.mode&1)&&(c===0||c===11||c===15)){var d=f.alternate;d?(f.updateQueue=d.updateQueue,f.memoizedState=d.memoizedState,f.lanes=d.lanes):(f.updateQueue=null,f.memoizedState=null)}var h=Sg(s);if(h!==null){h.flags&=-257,Mg(h,s,a,o,e),h.mode&1&&yg(o,u,e),e=h,l=u;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){yg(o,u,e),Lp();break e}l=Error(se(426))}}else if(bt&&a.mode&1){var x=Sg(s);if(x!==null){!(x.flags&65536)&&(x.flags|=256),Mg(x,s,a,o,e),fp(hs(l,a));break e}}o=l=hs(l,a),Xt!==4&&(Xt=2),ra===null?ra=[o]:ra.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,e&=-e,o.lanes|=e;var p=E_(o,l,e);pg(o,p);break e;case 1:a=l;var g=o.type,v=o.stateNode;if(!(o.flags&128)&&(typeof g.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Lr===null||!Lr.has(v)))){o.flags|=65536,e&=-e,o.lanes|=e;var E=w_(o,a,e);pg(o,E);break e}}o=o.return}while(o!==null)}G_(n)}catch(A){e=A,Ht===n&&n!==null&&(Ht=n=n.return);continue}break}while(!0)}function H_(){var t=wu.current;return wu.current=Eu,t===null?Eu:t}function Lp(){(Xt===0||Xt===3||Xt===2)&&(Xt=4),Zt===null||!(fo&268435455)&&!(Ju&268435455)||Sr(Zt,nn)}function Au(t,e){var n=nt;nt|=2;var i=H_();(Zt!==t||nn!==e)&&(Gi=null,oo(t,e));do try{pE();break}catch(r){z_(t,r)}while(!0);if(hp(),nt=n,wu.current=i,Ht!==null)throw Error(se(261));return Zt=null,nn=0,Xt}function pE(){for(;Ht!==null;)V_(Ht)}function mE(){for(;Ht!==null&&!z1();)V_(Ht)}function V_(t){var e=X_(t.alternate,t,Fn);t.memoizedProps=t.pendingProps,e===null?G_(t):Ht=e,bp.current=null}function G_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=lE(n,e),n!==null){n.flags&=32767,Ht=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Xt=6,Ht=null;return}}else if(n=aE(n,e,Fn),n!==null){Ht=n;return}if(e=e.sibling,e!==null){Ht=e;return}Ht=e=t}while(e!==null);Xt===0&&(Xt=5)}function Yr(t,e,n){var i=lt,r=Jn.transition;try{Jn.transition=null,lt=1,gE(t,e,n,i)}finally{Jn.transition=r,lt=i}return null}function gE(t,e,n,i){do rs();while(wr!==null);if(nt&6)throw Error(se(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(se(177));t.callbackNode=null,t.callbackPriority=0;var o=n.lanes|n.childLanes;if(K1(t,o),t===Zt&&(Ht=Zt=null,nn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||al||(al=!0,j_(lu,function(){return rs(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Jn.transition,Jn.transition=null;var s=lt;lt=1;var a=nt;nt|=4,bp.current=null,cE(t,n),U_(n,t),FM(dd),cu=!!fd,dd=fd=null,t.current=n,fE(n),H1(),nt=a,lt=s,Jn.transition=o}else t.current=n;if(al&&(al=!1,wr=t,bu=r),o=t.pendingLanes,o===0&&(Lr=null),W1(n.stateNode),An(t,Ut()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Tu)throw Tu=!1,t=kd,kd=null,t;return bu&1&&t.tag!==0&&rs(),o=t.pendingLanes,o&1?t===Id?oa++:(oa=0,Id=t):oa=0,zr(),null}function rs(){if(wr!==null){var t=Ev(bu),e=Jn.transition,n=lt;try{if(Jn.transition=null,lt=16>t?16:t,wr===null)var i=!1;else{if(t=wr,wr=null,bu=0,nt&6)throw Error(se(331));var r=nt;for(nt|=4,we=t.current;we!==null;){var o=we,s=o.child;if(we.flags&16){var a=o.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(we=u;we!==null;){var f=we;switch(f.tag){case 0:case 11:case 15:ia(8,f,o)}var c=f.child;if(c!==null)c.return=f,we=c;else for(;we!==null;){f=we;var d=f.sibling,h=f.return;if(D_(f),f===u){we=null;break}if(d!==null){d.return=h,we=d;break}we=h}}}var m=o.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var x=y.sibling;y.sibling=null,y=x}while(y!==null)}}we=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,we=s;else e:for(;we!==null;){if(o=we,o.flags&2048)switch(o.tag){case 0:case 11:case 15:ia(9,o,o.return)}var p=o.sibling;if(p!==null){p.return=o.return,we=p;break e}we=o.return}}var g=t.current;for(we=g;we!==null;){s=we;var v=s.child;if(s.subtreeFlags&2064&&v!==null)v.return=s,we=v;else e:for(s=g;we!==null;){if(a=we,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Qu(9,a)}}catch(A){It(a,a.return,A)}if(a===s){we=null;break e}var E=a.sibling;if(E!==null){E.return=a.return,we=E;break e}we=a.return}}if(nt=r,zr(),Ai&&typeof Ai.onPostCommitFiberRoot=="function")try{Ai.onPostCommitFiberRoot(Wu,t)}catch{}i=!0}return i}finally{lt=n,Jn.transition=e}}return!1}function Ng(t,e,n){e=hs(n,e),e=E_(t,e,1),t=Pr(t,e,1),e=xn(),t!==null&&(ka(t,1,e),An(t,e))}function It(t,e,n){if(t.tag===3)Ng(t,t,n);else for(;e!==null;){if(e.tag===3){Ng(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Lr===null||!Lr.has(i))){t=hs(n,t),t=w_(e,t,1),e=Pr(e,t,1),t=xn(),e!==null&&(ka(e,1,t),An(e,t));break}}e=e.return}}function xE(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=xn(),t.pingedLanes|=t.suspendedLanes&n,Zt===t&&(nn&n)===n&&(Xt===4||Xt===3&&(nn&130023424)===nn&&500>Ut()-Cp?oo(t,0):Ap|=n),An(t,e)}function W_(t,e){e===0&&(t.mode&1?(e=Za,Za<<=1,!(Za&130023424)&&(Za=4194304)):e=1);var n=xn();t=er(t,e),t!==null&&(ka(t,e,n),An(t,n))}function vE(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),W_(t,n)}function _E(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(se(314))}i!==null&&i.delete(e),W_(t,n)}var X_;X_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Tn.current)wn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return wn=!1,sE(t,e,n);wn=!!(t.flags&131072)}else wn=!1,bt&&e.flags&1048576&&Yv(e,xu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;ql(t,e),t=e.pendingProps;var r=us(e,hn.current);is(e,n),r=Sp(null,e,i,t,r,n);var o=Mp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,bn(i)?(o=!0,mu(e)):o=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,gp(e),r.updater=Zu,e.stateNode=r,r._reactInternals=e,Sd(e,i,t,n),e=wd(null,e,i,!0,o,n)):(e.tag=0,bt&&o&&up(e),gn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(ql(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=SE(i),t=si(i,t),r){case 0:e=Ed(null,e,i,t,n);break e;case 1:e=Tg(null,e,i,t,n);break e;case 11:e=Eg(null,e,i,t,n);break e;case 14:e=wg(null,e,i,si(i.type,t),n);break e}throw Error(se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Ed(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Tg(t,e,i,r,n);case 3:e:{if(C_(e),t===null)throw Error(se(387));i=e.pendingProps,o=e.memoizedState,r=o.element,t_(t,e),yu(e,i,null,n);var s=e.memoizedState;if(i=s.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){r=hs(Error(se(423)),e),e=bg(t,e,i,n,r);break e}else if(i!==r){r=hs(Error(se(424)),e),e=bg(t,e,i,n,r);break e}else for(Un=Rr(e.stateNode.containerInfo.firstChild),On=e,bt=!0,li=null,n=Jv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(cs(),i===r){e=tr(t,e,n);break e}gn(t,e,i,n)}e=e.child}return e;case 5:return n_(e),t===null&&vd(e),i=e.type,r=e.pendingProps,o=t!==null?t.memoizedProps:null,s=r.children,hd(i,r)?s=null:o!==null&&hd(i,o)&&(e.flags|=32),A_(t,e),gn(t,e,s,n),e.child;case 6:return t===null&&vd(e),null;case 13:return R_(t,e,n);case 4:return xp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=fs(e,null,i,n):gn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Eg(t,e,i,r,n);case 7:return gn(t,e,e.pendingProps,n),e.child;case 8:return gn(t,e,e.pendingProps.children,n),e.child;case 12:return gn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,o=e.memoizedProps,s=r.value,St(vu,i._currentValue),i._currentValue=s,o!==null)if(mi(o.value,s)){if(o.children===r.children&&!Tn.current){e=tr(t,e,n);break e}}else for(o=e.child,o!==null&&(o.return=e);o!==null;){var a=o.dependencies;if(a!==null){s=o.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(o.tag===1){l=Yi(-1,n&-n),l.tag=2;var u=o.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),_d(o.return,n,e),a.lanes|=n;break}l=l.next}}else if(o.tag===10)s=o.type===e.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(se(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),_d(s,n,e),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===e){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}gn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,is(e,n),r=ei(r),i=i(r),e.flags|=1,gn(t,e,i,n),e.child;case 14:return i=e.type,r=si(i,e.pendingProps),r=si(i.type,r),wg(t,e,i,r,n);case 15:return T_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),ql(t,e),e.tag=1,bn(i)?(t=!0,mu(e)):t=!1,is(e,n),M_(e,i,r),Sd(e,i,r,n),wd(null,e,i,!0,t,n);case 19:return P_(t,e,n);case 22:return b_(t,e,n)}throw Error(se(156,e.tag))};function j_(t,e){return _v(t,e)}function yE(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,e,n,i){return new yE(t,e,n,i)}function kp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function SE(t){if(typeof t=="function")return kp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Zh)return 11;if(t===Qh)return 14}return 2}function Ir(t,e){var n=t.alternate;return n===null?(n=Qn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Kl(t,e,n,i,r,o){var s=2;if(i=t,typeof t=="function")kp(t)&&(s=1);else if(typeof t=="string")s=5;else e:switch(t){case Ho:return so(n.children,r,o,e);case Kh:s=8,r|=8;break;case Xf:return t=Qn(12,n,e,r|2),t.elementType=Xf,t.lanes=o,t;case jf:return t=Qn(13,n,e,r),t.elementType=jf,t.lanes=o,t;case qf:return t=Qn(19,n,e,r),t.elementType=qf,t.lanes=o,t;case nv:return ec(n,r,o,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ev:s=10;break e;case tv:s=9;break e;case Zh:s=11;break e;case Qh:s=14;break e;case vr:s=16,i=null;break e}throw Error(se(130,t==null?t:typeof t,""))}return e=Qn(s,n,e,r),e.elementType=t,e.type=i,e.lanes=o,e}function so(t,e,n,i){return t=Qn(7,t,i,e),t.lanes=n,t}function ec(t,e,n,i){return t=Qn(22,t,i,e),t.elementType=nv,t.lanes=n,t.stateNode={isHidden:!1},t}function Xc(t,e,n){return t=Qn(6,t,null,e),t.lanes=n,t}function jc(t,e,n){return e=Qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function ME(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bc(0),this.expirationTimes=bc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Ip(t,e,n,i,r,o,s,a,l){return t=new ME(t,e,n,a,l),e===1?(e=1,o===!0&&(e|=8)):e=0,o=Qn(3,null,null,e),t.current=o,o.stateNode=t,o.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},gp(o),t}function EE(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zo,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function q_(t){if(!t)return Nr;t=t._reactInternals;e:{if(_o(t)!==t||t.tag!==1)throw Error(se(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(bn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(se(171))}if(t.tag===1){var n=t.type;if(bn(n))return qv(t,n,e)}return e}function $_(t,e,n,i,r,o,s,a,l){return t=Ip(n,i,!0,t,r,o,s,a,l),t.context=q_(null),n=t.current,i=xn(),r=kr(n),o=Yi(i,r),o.callback=e??null,Pr(n,o,r),t.current.lanes=r,ka(t,r,i),An(t,i),t}function tc(t,e,n,i){var r=e.current,o=xn(),s=kr(r);return n=q_(n),e.context===null?e.context=n:e.pendingContext=n,e=Yi(o,s),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Pr(r,e,s),t!==null&&(di(t,r,s,o),Wl(t,r,s)),s}function Cu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Fg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Dp(t,e){Fg(t,e),(t=t.alternate)&&Fg(t,e)}function wE(){return null}var Y_=typeof reportError=="function"?reportError:function(t){console.error(t)};function Np(t){this._internalRoot=t}nc.prototype.render=Np.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(se(409));tc(t,e,null,null)};nc.prototype.unmount=Np.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ho(function(){tc(null,t,null,null)}),e[Ji]=null}};function nc(t){this._internalRoot=t}nc.prototype.unstable_scheduleHydration=function(t){if(t){var e=bv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<yr.length&&e!==0&&e<yr[n].priority;n++);yr.splice(n,0,t),n===0&&Cv(t)}};function Fp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ic(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Ug(){}function TE(t,e,n,i,r){if(r){if(typeof i=="function"){var o=i;i=function(){var u=Cu(s);o.call(u)}}var s=$_(e,i,t,0,null,!1,!1,"",Ug);return t._reactRootContainer=s,t[Ji]=s.current,va(t.nodeType===8?t.parentNode:t),ho(),s}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Cu(l);a.call(u)}}var l=Ip(t,0,!1,null,null,!1,!1,"",Ug);return t._reactRootContainer=l,t[Ji]=l.current,va(t.nodeType===8?t.parentNode:t),ho(function(){tc(e,l,n,i)}),l}function rc(t,e,n,i,r){var o=n._reactRootContainer;if(o){var s=o;if(typeof r=="function"){var a=r;r=function(){var l=Cu(s);a.call(l)}}tc(e,s,t,r)}else s=TE(n,e,t,r,i);return Cu(s)}wv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=qs(e.pendingLanes);n!==0&&(tp(e,n|1),An(e,Ut()),!(nt&6)&&(ps=Ut()+500,zr()))}break;case 13:ho(function(){var i=er(t,1);if(i!==null){var r=xn();di(i,t,1,r)}}),Dp(t,1)}};np=function(t){if(t.tag===13){var e=er(t,134217728);if(e!==null){var n=xn();di(e,t,134217728,n)}Dp(t,134217728)}};Tv=function(t){if(t.tag===13){var e=kr(t),n=er(t,e);if(n!==null){var i=xn();di(n,t,e,i)}Dp(t,e)}};bv=function(){return lt};Av=function(t,e){var n=lt;try{return lt=t,e()}finally{lt=n}};id=function(t,e,n){switch(e){case"input":if(Kf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=$u(i);if(!r)throw Error(se(90));rv(i),Kf(i,r)}}}break;case"textarea":sv(t,n);break;case"select":e=n.value,e!=null&&Jo(t,!!n.multiple,e,!1)}};hv=Rp;pv=ho;var bE={usingClientEntryPoint:!1,Events:[Da,Xo,$u,fv,dv,Rp]},Is={findFiberByHostInstance:eo,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},AE={bundleType:Is.bundleType,version:Is.version,rendererPackageName:Is.rendererPackageName,rendererConfig:Is.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:or.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=xv(t),t===null?null:t.stateNode},findFiberByHostInstance:Is.findFiberByHostInstance||wE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ll=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ll.isDisabled&&ll.supportsFiber)try{Wu=ll.inject(AE),Ai=ll}catch{}}Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bE;Hn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fp(e))throw Error(se(200));return EE(t,e,null,n)};Hn.createRoot=function(t,e){if(!Fp(t))throw Error(se(299));var n=!1,i="",r=Y_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Ip(t,1,!1,null,null,n,!1,i,r),t[Ji]=e.current,va(t.nodeType===8?t.parentNode:t),new Np(e)};Hn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(se(188)):(t=Object.keys(t).join(","),Error(se(268,t)));return t=xv(e),t=t===null?null:t.stateNode,t};Hn.flushSync=function(t){return ho(t)};Hn.hydrate=function(t,e,n){if(!ic(e))throw Error(se(200));return rc(null,t,e,!0,n)};Hn.hydrateRoot=function(t,e,n){if(!Fp(t))throw Error(se(405));var i=n!=null&&n.hydratedSources||null,r=!1,o="",s=Y_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),e=$_(e,null,t,1,n??null,r,!1,o,s),t[Ji]=e.current,va(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new nc(e)};Hn.render=function(t,e,n){if(!ic(e))throw Error(se(200));return rc(null,t,e,!1,n)};Hn.unmountComponentAtNode=function(t){if(!ic(t))throw Error(se(40));return t._reactRootContainer?(ho(function(){rc(null,null,t,!1,function(){t._reactRootContainer=null,t[Ji]=null})}),!0):!1};Hn.unstable_batchedUpdates=Rp;Hn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!ic(n))throw Error(se(200));if(t==null||t._reactInternals===void 0)throw Error(se(38));return rc(t,e,n,!1,i)};Hn.version="18.3.1-next-f1338f8080-20240426";function K_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(K_)}catch(t){console.error(t)}}K_(),Kx.exports=Hn;var CE=Kx.exports,Og=CE;Gf.createRoot=Og.createRoot,Gf.hydrateRoot=Og.hydrateRoot;/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RE=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Z_=(...t)=>t.filter((e,n,i)=>!!e&&i.indexOf(e)===n).join(" ");/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var PE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LE=rt.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:o,iconNode:s,...a},l)=>rt.createElement("svg",{ref:l,...PE,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:Z_("lucide",r),...a},[...s.map(([u,f])=>rt.createElement(u,f)),...Array.isArray(o)?o:[o]]));/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=(t,e)=>{const n=rt.forwardRef(({className:i,...r},o)=>rt.createElement(LE,{ref:o,iconNode:e,className:Z_(`lucide-${RE(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=$t("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kE=$t("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IE=$t("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=$t("CircleCheckBig",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Up=$t("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NE=$t("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=$t("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FE=$t("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UE=$t("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OE=$t("Loader",[["path",{d:"M12 2v4",key:"3427ic"}],["path",{d:"m16.2 7.8 2.9-2.9",key:"r700ao"}],["path",{d:"M18 12h4",key:"wj9ykh"}],["path",{d:"m16.2 16.2 2.9 2.9",key:"1bxg5t"}],["path",{d:"M12 18v4",key:"jadmvz"}],["path",{d:"m4.9 19.1 2.9-2.9",key:"bwix9q"}],["path",{d:"M2 12h4",key:"j09sii"}],["path",{d:"m4.9 4.9 2.9 2.9",key:"giyufr"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BE=$t("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zE=$t("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HE=$t("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VE=$t("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=$t("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GE=$t("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WE=$t("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XE=$t("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Op=$t("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),jE=["Football","Basketball","Cricket","Kabaddi","Hockey","Volleyball","Rugby","Baseball"];function qE({onSubmit:t,isRunning:e,onAbort:n,onSportChange:i}){const[r,o]=rt.useState(""),[s,a]=rt.useState(""),[l,u]=rt.useState("Football"),[f,c]=rt.useState([""]),[d,h]=rt.useState(""),m=()=>c(v=>[...v,""]),y=v=>c(E=>E.filter((A,M)=>M!==v)),x=(v,E)=>c(A=>A.map((M,C)=>C===v?E:M)),p=()=>{const v=f.filter(E=>E.trim());!r.trim()||!v.length||t({team_name:r,our_team_name:s||"Our Team",sport:l,video_urls:v,notes:d})},g=r.trim()&&f.some(v=>v.trim());return $.jsxs("div",{style:Mt.card,className:"glass-panel",children:[$.jsxs("h2",{style:Mt.title,children:[$.jsx(FE,{size:18,color:"var(--accent-cyan)",style:{marginRight:8,display:"inline"}}),"New Scouting Mission"]}),$.jsxs("div",{style:Mt.row,children:[$.jsxs("div",{style:Mt.field,children:[$.jsx("label",{style:Mt.label,children:"Opponent Team"}),$.jsx("input",{style:Mt.input,className:"glass-input",value:r,onChange:v=>o(v.target.value),placeholder:"e.g. FC Barcelona B"})]}),$.jsxs("div",{style:Mt.field,children:[$.jsx("label",{style:Mt.label,children:"Our Team (optional)"}),$.jsx("input",{style:Mt.input,className:"glass-input",value:s,onChange:v=>a(v.target.value),placeholder:"e.g. City United"})]})]}),$.jsxs("div",{style:{...Mt.field,marginBottom:18},children:[$.jsx("label",{style:Mt.label,children:"Sport Category"}),$.jsx("div",{style:Mt.sportGrid,children:jE.map(v=>{const E=l===v;return $.jsx("button",{onClick:()=>{u(v),i&&i(v)},style:{...Mt.sportBtn,...E?Mt.sportActive:{}},children:v},v)})})]}),$.jsxs("div",{style:{...Mt.field,marginBottom:18},children:[$.jsx("label",{style:Mt.label,children:"Video Sources (YouTube, raw match uploads)"}),f.map((v,E)=>$.jsxs("div",{style:Mt.urlRow,children:[$.jsx("input",{style:{...Mt.input,flex:1},className:"glass-input",value:v,onChange:A=>x(E,A.target.value),placeholder:"https://youtube.com/watch?v=..."}),f.length>1&&$.jsx("button",{onClick:()=>y(E),style:Mt.iconBtn,children:$.jsx(WE,{size:15,color:"var(--red)"})})]},E)),$.jsxs("button",{onClick:m,style:Mt.addBtn,children:[$.jsx(zE,{size:14})," Add another match source"]})]}),$.jsxs("div",{style:{...Mt.field,marginBottom:24},children:[$.jsx("label",{style:Mt.label,children:"Coach Notes & Requests (optional)"}),$.jsx("textarea",{style:{...Mt.input,height:80,resize:"vertical",fontFamily:"inherit"},className:"glass-input",value:d,onChange:v=>h(v.target.value),placeholder:"e.g. Pay extra attention to their left fullback's stamina and set piece targets..."})]}),e?$.jsxs("button",{onClick:n,style:Mt.abortBtn,className:"animate-pulse-glow",children:[$.jsx(IE,{size:16,style:{marginRight:8}})," Stop Analysis"]}):$.jsxs("button",{onClick:p,style:{...Mt.submitBtn,opacity:g?1:.45,cursor:g?"pointer":"not-allowed",boxShadow:g?"0 0 16px var(--accent-cyan-glow)":"none"},disabled:!g,children:[$.jsx(BE,{size:16,fill:"white"})," Launch Scouting Crew"]})]})}const Mt={card:{borderRadius:20,padding:32},title:{display:"flex",alignItems:"center",fontSize:18,fontWeight:700,marginBottom:24,color:"var(--text)",letterSpacing:"-0.01em"},row:{display:"flex",gap:16,marginBottom:18},field:{display:"flex",flexDirection:"column",flex:1},label:{fontSize:10,fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--text-muted)",marginBottom:8},input:{border:"1px solid var(--border)",borderRadius:10,padding:"12px 16px",color:"var(--text)",fontSize:14,outline:"none",width:"100%"},sportGrid:{display:"flex",flexWrap:"wrap",gap:8},sportBtn:{padding:"8px 14px",background:"rgba(255,255,255,0.02)",border:"1px solid var(--border)",borderRadius:8,color:"var(--text-muted)",fontSize:12,fontWeight:500,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s"},sportActive:{background:"rgba(0, 242, 254, 0.08)",border:"1px solid var(--accent-cyan)",color:"var(--accent-cyan)",boxShadow:"0 0 10px rgba(0, 242, 254, 0.25)"},urlRow:{display:"flex",gap:10,marginBottom:10},iconBtn:{background:"rgba(239, 68, 68, 0.08)",border:"1px solid rgba(239, 68, 68, 0.25)",borderRadius:10,padding:"0 12px",cursor:"pointer",display:"flex",alignItems:"center",transition:"all 0.2s"},addBtn:{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",color:"var(--accent-cyan)",fontSize:12,fontWeight:600,cursor:"pointer",padding:0,fontFamily:"inherit",marginTop:4,transition:"color 0.2s"},submitBtn:{display:"flex",alignItems:"center",gap:8,width:"100%",justifyContent:"center",background:"linear-gradient(135deg, var(--accent-blue) 0%, var(--accent-cyan) 100%)",border:"none",borderRadius:12,padding:"14px 0",color:"white",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all 0.3s"},abortBtn:{display:"flex",alignItems:"center",justifyContent:"center",width:"100%",background:"rgba(239, 68, 68, 0.1)",border:"1px solid var(--red)",borderRadius:12,padding:"14px 0",color:"var(--red)",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all 0.3s"}},$E={"Video Scout":Up,"Pattern Analyst":Q_,"Tactical Writer":J_,"HF Validator":Op},YE={"Gemini 2.5 Flash":"var(--accent-mint)","Gemini 2.5 Flash (free)":"var(--accent-mint)","Groq Llama 3.3 70B (free)":"var(--accent-cyan)","Groq Llama 3.3 70B":"var(--accent-cyan)","BART-large-MNLI":"var(--accent-pink)","BART-large-MNLI (free)":"var(--accent-pink)"};function KE({agents:t}){return $.jsxs("div",{style:Wn.wrap,children:[$.jsx("p",{style:Wn.label,children:"Live Agent Pipeline"}),$.jsx("div",{style:Wn.timeline,children:t.map((e,n)=>{const i=$E[e.agent]||Up,r=YE[e.model]||"#06b6d4",o=e.status==="done",s=e.status==="running";let a="glass-panel";return s&&(a+=e.agent==="Video Scout"?" animate-pulse-mint":" animate-pulse-glow"),$.jsxs("div",{className:a,style:{...Wn.row,animation:`slideLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${n*.1}s both`,borderColor:o?"rgba(0, 255, 135, 0.25)":s?"rgba(0, 242, 254, 0.45)":"var(--border)"},children:[$.jsx("div",{style:{...Wn.iconWrap,background:o?"rgba(16, 185, 129, 0.08)":s?"rgba(139, 92, 246, 0.08)":"rgba(255,255,255,0.02)",borderColor:o?"rgba(16, 185, 129, 0.3)":s?"rgba(139, 92, 246, 0.3)":"var(--border)"},children:s?$.jsx(OE,{size:16,color:"var(--accent-violet)",style:{animation:"spin 1.2s linear infinite"}}):$.jsx(i,{size:16,color:o?"var(--green)":"var(--text-dark)"})}),$.jsxs("div",{style:Wn.info,children:[$.jsxs("div",{style:Wn.agentRow,children:[$.jsx("span",{style:{...Wn.agentName,color:o?"var(--text)":s?"var(--accent-violet)":"var(--text-dark)"},children:e.agent}),$.jsx("span",{style:{...Wn.modelBadge,color:r,borderColor:r+"33",background:r+"11"},children:e.model})]}),$.jsx("span",{style:Wn.message,children:e.message})]}),o&&$.jsxs("div",{style:Wn.checkWrap,children:[$.jsx(DE,{size:16,color:"var(--green)"}),$.jsx("span",{style:Wn.doneLabel,children:"Complete"})]})]},n)})}),$.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})]})}const Wn={wrap:{marginBottom:8},label:{fontSize:10,fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--text-muted)",marginBottom:12},timeline:{display:"flex",flexDirection:"column",gap:10},row:{display:"flex",alignItems:"center",gap:16,padding:"14px 20px",borderRadius:12},iconWrap:{width:36,height:36,borderRadius:10,border:"1px solid",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},info:{flex:1,minWidth:0},agentRow:{display:"flex",alignItems:"center",gap:10,marginBottom:3},agentName:{fontSize:13,fontWeight:700},modelBadge:{fontSize:9,fontWeight:600,padding:"2px 8px",borderRadius:5,border:"1px solid",letterSpacing:"0.04em"},message:{fontSize:12,color:"var(--text-muted)"},checkWrap:{display:"flex",alignItems:"center",gap:6,flexShrink:0},doneLabel:{fontSize:10,fontWeight:700,color:"var(--green)",letterSpacing:"0.04em",textTransform:"uppercase"}};function ZE(t,e){const n={};return(t[t.length-1]===""?[...t,""]:t).join((n.padRight?" ":"")+","+(n.padLeft===!1?"":" ")).trim()}const QE=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,JE=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,ew={};function Bg(t,e){return(ew.jsx?JE:QE).test(t)}const tw=/[ \t\n\f\r]/g;function nw(t){return typeof t=="object"?t.type==="text"?zg(t.value):!1:zg(t)}function zg(t){return t.replace(tw,"")===""}class Fa{constructor(e,n,i){this.normal=n,this.property=e,i&&(this.space=i)}}Fa.prototype.normal={};Fa.prototype.property={};Fa.prototype.space=void 0;function ty(t,e){const n={},i={};for(const r of t)Object.assign(n,r.property),Object.assign(i,r.normal);return new Fa(n,i,e)}function Fd(t){return t.toLowerCase()}class Ln{constructor(e,n){this.attribute=n,this.property=e}}Ln.prototype.attribute="";Ln.prototype.booleanish=!1;Ln.prototype.boolean=!1;Ln.prototype.commaOrSpaceSeparated=!1;Ln.prototype.commaSeparated=!1;Ln.prototype.defined=!1;Ln.prototype.mustUseProperty=!1;Ln.prototype.number=!1;Ln.prototype.overloadedBoolean=!1;Ln.prototype.property="";Ln.prototype.spaceSeparated=!1;Ln.prototype.space=void 0;let iw=0;const Be=yo(),zt=yo(),Ud=yo(),ae=yo(),gt=yo(),ao=yo(),Nn=yo();function yo(){return 2**++iw}const Od=Object.freeze(Object.defineProperty({__proto__:null,boolean:Be,booleanish:zt,commaOrSpaceSeparated:Nn,commaSeparated:ao,number:ae,overloadedBoolean:Ud,spaceSeparated:gt},Symbol.toStringTag,{value:"Module"})),qc=Object.keys(Od);class Bp extends Ln{constructor(e,n,i,r){let o=-1;if(super(e,n),Hg(this,"space",r),typeof i=="number")for(;++o<qc.length;){const s=qc[o];Hg(this,qc[o],(i&Od[s])===Od[s])}}}Bp.prototype.defined=!0;function Hg(t,e,n){n&&(t[e]=n)}function Ms(t){const e={},n={};for(const[i,r]of Object.entries(t.properties)){const o=new Bp(i,t.transform(t.attributes||{},i),r,t.space);t.mustUseProperty&&t.mustUseProperty.includes(i)&&(o.mustUseProperty=!0),e[i]=o,n[Fd(i)]=i,n[Fd(o.attribute)]=i}return new Fa(e,n,t.space)}const ny=Ms({properties:{ariaActiveDescendant:null,ariaAtomic:zt,ariaAutoComplete:null,ariaBusy:zt,ariaChecked:zt,ariaColCount:ae,ariaColIndex:ae,ariaColSpan:ae,ariaControls:gt,ariaCurrent:null,ariaDescribedBy:gt,ariaDetails:null,ariaDisabled:zt,ariaDropEffect:gt,ariaErrorMessage:null,ariaExpanded:zt,ariaFlowTo:gt,ariaGrabbed:zt,ariaHasPopup:null,ariaHidden:zt,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:gt,ariaLevel:ae,ariaLive:null,ariaModal:zt,ariaMultiLine:zt,ariaMultiSelectable:zt,ariaOrientation:null,ariaOwns:gt,ariaPlaceholder:null,ariaPosInSet:ae,ariaPressed:zt,ariaReadOnly:zt,ariaRelevant:null,ariaRequired:zt,ariaRoleDescription:gt,ariaRowCount:ae,ariaRowIndex:ae,ariaRowSpan:ae,ariaSelected:zt,ariaSetSize:ae,ariaSort:null,ariaValueMax:ae,ariaValueMin:ae,ariaValueNow:ae,ariaValueText:null,role:null},transform(t,e){return e==="role"?e:"aria-"+e.slice(4).toLowerCase()}});function iy(t,e){return e in t?t[e]:e}function ry(t,e){return iy(t,e.toLowerCase())}const rw=Ms({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:ao,acceptCharset:gt,accessKey:gt,action:null,allow:null,allowFullScreen:Be,allowPaymentRequest:Be,allowUserMedia:Be,alpha:Be,alt:null,as:null,async:Be,autoCapitalize:null,autoComplete:gt,autoFocus:Be,autoPlay:Be,blocking:gt,capture:null,charSet:null,checked:Be,cite:null,className:gt,closedBy:null,colorSpace:null,cols:ae,colSpan:ae,command:null,commandFor:null,content:null,contentEditable:zt,controls:Be,controlsList:gt,coords:ae|ao,crossOrigin:null,data:null,dateTime:null,decoding:null,default:Be,defer:Be,dir:null,dirName:null,disabled:Be,download:Ud,draggable:zt,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:Be,formTarget:null,headers:gt,height:ae,hidden:Ud,high:ae,href:null,hrefLang:null,htmlFor:gt,httpEquiv:gt,id:null,imageSizes:null,imageSrcSet:null,inert:Be,inputMode:null,integrity:null,is:null,isMap:Be,itemId:null,itemProp:gt,itemRef:gt,itemScope:Be,itemType:gt,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:Be,low:ae,manifest:null,max:null,maxLength:ae,media:null,method:null,min:null,minLength:ae,multiple:Be,muted:Be,name:null,nonce:null,noModule:Be,noValidate:Be,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:Be,optimum:ae,pattern:null,ping:gt,placeholder:null,playsInline:Be,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:Be,referrerPolicy:null,rel:gt,required:Be,reversed:Be,rows:ae,rowSpan:ae,sandbox:gt,scope:null,scoped:Be,seamless:Be,selected:Be,shadowRootClonable:Be,shadowRootCustomElementRegistry:Be,shadowRootDelegatesFocus:Be,shadowRootMode:null,shadowRootSerializable:Be,shape:null,size:ae,sizes:null,slot:null,span:ae,spellCheck:zt,src:null,srcDoc:null,srcLang:null,srcSet:null,start:ae,step:null,style:null,tabIndex:ae,target:null,title:null,translate:null,type:null,typeMustMatch:Be,useMap:null,value:zt,width:ae,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:gt,axis:null,background:null,bgColor:null,border:ae,borderColor:null,bottomMargin:ae,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:Be,declare:Be,event:null,face:null,frame:null,frameBorder:null,hSpace:ae,leftMargin:ae,link:null,longDesc:null,lowSrc:null,marginHeight:ae,marginWidth:ae,noResize:Be,noHref:Be,noShade:Be,noWrap:Be,object:null,profile:null,prompt:null,rev:null,rightMargin:ae,rules:null,scheme:null,scrolling:zt,standby:null,summary:null,text:null,topMargin:ae,valueType:null,version:null,vAlign:null,vLink:null,vSpace:ae,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:Be,disablePictureInPicture:Be,disableRemotePlayback:Be,exportParts:ao,part:gt,prefix:null,property:null,results:ae,security:null,unselectable:null},space:"html",transform:ry}),ow=Ms({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:Nn,accentHeight:ae,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:ae,amplitude:ae,arabicForm:null,ascent:ae,attributeName:null,attributeType:null,azimuth:ae,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:ae,by:null,calcMode:null,capHeight:ae,className:gt,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:ae,diffuseConstant:ae,direction:null,display:null,dur:null,divisor:ae,dominantBaseline:null,download:Be,dx:null,dy:null,edgeMode:null,editable:null,elevation:ae,enableBackground:null,end:null,event:null,exponent:ae,externalResourcesRequired:null,fill:null,fillOpacity:ae,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:ao,g2:ao,glyphName:ao,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:ae,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:ae,horizOriginX:ae,horizOriginY:ae,id:null,ideographic:ae,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:ae,k:ae,k1:ae,k2:ae,k3:ae,k4:ae,kernelMatrix:Nn,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:ae,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:ae,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:ae,overlineThickness:ae,paintOrder:null,panose1:null,path:null,pathLength:ae,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:gt,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:ae,pointsAtY:ae,pointsAtZ:ae,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:Nn,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:Nn,rev:Nn,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:Nn,requiredFeatures:Nn,requiredFonts:Nn,requiredFormats:Nn,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:ae,specularExponent:ae,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:ae,strikethroughThickness:ae,string:null,stroke:null,strokeDashArray:Nn,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:ae,strokeOpacity:ae,strokeWidth:null,style:null,surfaceScale:ae,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:Nn,tabIndex:ae,tableValues:null,target:null,targetX:ae,targetY:ae,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:Nn,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:ae,underlineThickness:ae,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:ae,values:null,vAlphabetic:ae,vMathematical:ae,vectorEffect:null,vHanging:ae,vIdeographic:ae,version:null,vertAdvY:ae,vertOriginX:ae,vertOriginY:ae,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:ae,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:iy}),oy=Ms({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(t,e){return"xlink:"+e.slice(5).toLowerCase()}}),sy=Ms({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:ry}),ay=Ms({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(t,e){return"xml:"+e.slice(3).toLowerCase()}}),sw={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"},aw=/[A-Z]/g,Vg=/-[a-z]/g,lw=/^data[-\w.:]+$/i;function uw(t,e){const n=Fd(e);let i=e,r=Ln;if(n in t.normal)return t.property[t.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&lw.test(e)){if(e.charAt(4)==="-"){const o=e.slice(5).replace(Vg,fw);i="data"+o.charAt(0).toUpperCase()+o.slice(1)}else{const o=e.slice(4);if(!Vg.test(o)){let s=o.replace(aw,cw);s.charAt(0)!=="-"&&(s="-"+s),e="data"+s}}r=Bp}return new r(i,e)}function cw(t){return"-"+t.toLowerCase()}function fw(t){return t.charAt(1).toUpperCase()}const dw=ty([ny,rw,oy,sy,ay],"html"),zp=ty([ny,ow,oy,sy,ay],"svg");function hw(t){return t.join(" ").trim()}var Gg=/\/\*(?:[^*]|\*(?!\/))*\*\//g,pw=/\n/g,mw=/^\s*/,gw=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,xw=/^:\s*/,vw=/^((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|url\((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|[^)]*)\)|[^};])+)/,_w=/^[;\s]*/,yw=`
`,Wg="/",Xg="*",Ds="",Sw="comment",Mw="declaration";function Ew(t,e){if(typeof t!="string")throw new TypeError("First argument must be a string");if(!t)return[];e=e||{};var n=1,i=1;function r(m){var y=m.match(pw);y&&(n+=y.length);var x=m.lastIndexOf(yw);i=~x?m.length-x:i+m.length}function o(){var m={line:n,column:i};return function(y){return y.position=new s(m),u(),y}}function s(m){this.start=m,this.end={line:n,column:i},this.source=e.source}s.prototype.content=t;function a(m){var y=new Error(e.source+":"+n+":"+i+": "+m);if(y.reason=m,y.filename=e.source,y.line=n,y.column=i,y.source=t,!e.silent)throw y}function l(m){var y=m.exec(t);if(y){var x=y[0];return r(x),t=t.slice(x.length),y}}function u(){l(mw)}function f(m){for(var y;y=c();)m.push(y);return m}function c(){var m=o();if(!(Wg!=t.charAt(0)||Xg!=t.charAt(1))){for(var y=2;Ds!=t.charAt(y)&&(Xg!=t.charAt(y)||Wg!=t.charAt(y+1));)++y;if(y+=2,Ds===t.charAt(y-1))return a("End of comment missing");var x=t.slice(2,y-2);return i+=2,r(x),t=t.slice(y),i+=2,m({type:Sw,comment:x})}}function d(){var m=o(),y=l(gw);if(y){if(c(),!l(xw))return a("property missing ':'");var x=l(vw),p=m({type:Mw,property:y[0].replace(Gg,Ds).trim(),value:x?x[0].replace(Gg,Ds).trim():Ds});return l(_w),p}}function h(){var m=[];f(m);for(var y;y=d();)m.push(y),f(m);return m}return u(),h()}function ww(t,e){let n=null;if(!t||typeof t!="string")return n;const i=Ew(t),r=typeof e=="function";return i.forEach(o=>{if(o.type!=="declaration")return;const{property:s,value:a}=o;r?e(s,a,o):a&&(n=n??{},n[s]=a)}),n}const ly=uy("end"),Hp=uy("start");function uy(t){return e;function e(n){const i=n&&n.position&&n.position[t]||{};if(typeof i.line=="number"&&i.line>0&&typeof i.column=="number"&&i.column>0)return{line:i.line,column:i.column,offset:typeof i.offset=="number"&&i.offset>-1?i.offset:void 0}}}function Tw(t){const e=Hp(t),n=ly(t);if(e&&n)return{start:e,end:n}}function sa(t){return!t||typeof t!="object"?"":"position"in t||"type"in t?jg(t.position):"start"in t||"end"in t?jg(t):"line"in t||"column"in t?Bd(t):""}function Bd(t){return qg(t&&t.line)+":"+qg(t&&t.column)}function jg(t){return Bd(t&&t.start)+"-"+Bd(t&&t.end)}function qg(t){return t&&typeof t=="number"?t:1}class oc extends Error{constructor(e,n,i){super(),typeof n=="string"&&(i=n,n=void 0);let r="",o={},s=!1;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof e=="string"?r=e:!o.cause&&e&&(s=!0,r=e.message,o.cause=e),!o.ruleId&&!o.source&&typeof i=="string"){const l=i.indexOf(":");l===-1?o.ruleId=i:(o.source=i.slice(0,l),o.ruleId=i.slice(l+1))}if(!o.place&&o.ancestors){const l=o.ancestors[o.ancestors.length-1];l&&(o.place=l.position)}const a=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=a?a.column:void 0,this.fatal=void 0,this.file="",this.message=r,this.line=a?a.line:void 0,this.name=sa(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=s&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}}Object.defineProperties(oc.prototype,{file:{configurable:!0,enumerable:!0,value:"",writable:!0},name:{configurable:!0,enumerable:!0,value:"",writable:!0},reason:{configurable:!0,enumerable:!0,value:"",writable:!0},message:{configurable:!0,enumerable:!0,value:"",writable:!0},stack:{configurable:!0,enumerable:!0,value:"",writable:!0},column:{configurable:!0,enumerable:!0,writable:!0},line:{configurable:!0,enumerable:!0,writable:!0},ancestors:{configurable:!0,enumerable:!0,writable:!0},cause:{configurable:!0,enumerable:!0,writable:!0},fatal:{configurable:!0,enumerable:!0,writable:!0},place:{configurable:!0,enumerable:!0,writable:!0},ruleId:{configurable:!0,enumerable:!0,writable:!0},source:{configurable:!0,enumerable:!0,writable:!0}});const Vp={}.hasOwnProperty,bw=new Map,Aw=/[A-Z]/g,Cw=/-([a-z])/g,Rw=new Set(["table","tbody","thead","tfoot","tr"]),Pw=new Set(["td","th"]),cy="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function Lw(t,e){if(!e||e.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");const n=e.filePath||void 0;let i;if(e.development){if(typeof e.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");i=Bw(n,e.jsxDEV)}else{if(typeof e.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof e.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");i=Ow(n,e.jsx,e.jsxs)}const r={Fragment:e.Fragment,ancestors:[],components:e.components||{},create:i,elementAttributeNameCase:e.elementAttributeNameCase||"react",evaluater:e.createEvaluater?e.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:e.ignoreInvalidStyle||!1,passKeys:e.passKeys!==!1,passNode:e.passNode||!1,schema:e.space==="svg"?zp:dw,stylePropertyNameCase:e.stylePropertyNameCase||"dom",tableCellAlignToStyle:e.tableCellAlignToStyle!==!1},o=fy(r,t,void 0);return o&&typeof o!="string"?o:r.create(t,r.Fragment,{children:o||void 0},void 0)}function fy(t,e,n){if(e.type==="element")return kw(t,e,n);if(e.type==="mdxFlowExpression"||e.type==="mdxTextExpression")return Iw(t,e);if(e.type==="mdxJsxFlowElement"||e.type==="mdxJsxTextElement")return Nw(t,e,n);if(e.type==="mdxjsEsm")return Dw(t,e);if(e.type==="root")return Fw(t,e,n);if(e.type==="text")return Uw(t,e)}function kw(t,e,n){const i=t.schema;let r=i;e.tagName.toLowerCase()==="svg"&&i.space==="html"&&(r=zp,t.schema=r),t.ancestors.push(e);const o=hy(t,e.tagName,!1),s=zw(t,e);let a=Wp(t,e);return Rw.has(e.tagName)&&(a=a.filter(function(l){return typeof l=="string"?!nw(l):!0})),dy(t,s,o,e),Gp(s,a),t.ancestors.pop(),t.schema=i,t.create(e,o,s,n)}function Iw(t,e){if(e.data&&e.data.estree&&t.evaluater){const i=e.data.estree.body[0];return i.type,t.evaluater.evaluateExpression(i.expression)}Aa(t,e.position)}function Dw(t,e){if(e.data&&e.data.estree&&t.evaluater)return t.evaluater.evaluateProgram(e.data.estree);Aa(t,e.position)}function Nw(t,e,n){const i=t.schema;let r=i;e.name==="svg"&&i.space==="html"&&(r=zp,t.schema=r),t.ancestors.push(e);const o=e.name===null?t.Fragment:hy(t,e.name,!0),s=Hw(t,e),a=Wp(t,e);return dy(t,s,o,e),Gp(s,a),t.ancestors.pop(),t.schema=i,t.create(e,o,s,n)}function Fw(t,e,n){const i={};return Gp(i,Wp(t,e)),t.create(e,t.Fragment,i,n)}function Uw(t,e){return e.value}function dy(t,e,n,i){typeof n!="string"&&n!==t.Fragment&&t.passNode&&(e.node=i)}function Gp(t,e){if(e.length>0){const n=e.length>1?e:e[0];n&&(t.children=n)}}function Ow(t,e,n){return i;function i(r,o,s,a){const u=Array.isArray(s.children)?n:e;return a?u(o,s,a):u(o,s)}}function Bw(t,e){return n;function n(i,r,o,s){const a=Array.isArray(o.children),l=Hp(i);return e(r,o,s,a,{columnNumber:l?l.column-1:void 0,fileName:t,lineNumber:l?l.line:void 0},void 0)}}function zw(t,e){const n={};let i,r;for(r in e.properties)if(r!=="children"&&Vp.call(e.properties,r)){const o=Vw(t,r,e.properties[r]);if(o){const[s,a]=o;t.tableCellAlignToStyle&&s==="align"&&typeof a=="string"&&Pw.has(e.tagName)?i=a:n[s]=a}}if(i){const o=n.style||(n.style={});o[t.stylePropertyNameCase==="css"?"text-align":"textAlign"]=i}return n}function Hw(t,e){const n={};for(const i of e.attributes)if(i.type==="mdxJsxExpressionAttribute")if(i.data&&i.data.estree&&t.evaluater){const o=i.data.estree.body[0];o.type;const s=o.expression;s.type;const a=s.properties[0];a.type,Object.assign(n,t.evaluater.evaluateExpression(a.argument))}else Aa(t,e.position);else{const{name:r}=i;let o;if(i.value&&typeof i.value=="object")if(i.value.data&&i.value.data.estree&&t.evaluater){const a=i.value.data.estree.body[0];a.type,o=t.evaluater.evaluateExpression(a.expression)}else Aa(t,e.position);else o=i.value===null?!0:i.value;n[r]=o}return n}function Wp(t,e){const n=[];let i=-1;const r=t.passKeys?new Map:bw;for(;++i<e.children.length;){const o=e.children[i];let s;if(t.passKeys){const l=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(l){const u=r.get(l)||0;s=l+"-"+u,r.set(l,u+1)}}const a=fy(t,o,s);a!==void 0&&n.push(a)}return n}function Vw(t,e,n){if(n==null||typeof n=="number"&&Number.isNaN(n))return;const i=uw(t.schema,e);return Array.isArray(n)&&(n=i.commaSeparated?ZE(n):hw(n)),i.property==="style"?["style",typeof n=="object"?t.stylePropertyNameCase==="dom"?n:Ww(n):Gw(t,String(n))]:[t.elementAttributeNameCase==="react"&&i.space?sw[i.property]||i.property:i.attribute,n]}function Gw(t,e){const n={};try{ww(e,function(i,r){if(i&&r){let o=i;o.slice(0,2)!=="--"&&(o=o.toLowerCase(),t.stylePropertyNameCase==="dom"&&(o.slice(0,4)==="-ms-"&&(o=o.slice(1)),o=o.replace(Cw,qw))),n[o]=r}})}catch(i){if(t.ignoreInvalidStyle)return{};const r=i,o=new oc("Cannot parse `style` attribute",{ancestors:t.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw o.file=t.filePath||void 0,o.url=cy+"#cannot-parse-style-attribute",o}return n}function hy(t,e,n){let i;if(!n)i={type:"Literal",value:e};else if(e.includes(".")){const r=e.split(".");let o=-1,s;for(;++o<r.length;){const a=Bg(r[o])?{type:"Identifier",name:r[o]}:{type:"Literal",value:r[o]};s=s?{type:"MemberExpression",object:s,property:a,computed:!!(o&&a.type==="Literal"),optional:!1}:a}i=s}else i=Bg(e)&&!/^[a-z]/.test(e)?{type:"Identifier",name:e}:{type:"Literal",value:e};if(i.type==="Literal"){const r=i.value;return Vp.call(t.components,r)?t.components[r]:r}if(t.evaluater)return t.evaluater.evaluateExpression(i);Aa(t)}function Aa(t,e){const n=new oc("Cannot handle MDX estrees without `createEvaluater`",{ancestors:t.ancestors,place:e,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=t.filePath||void 0,n.url=cy+"#cannot-handle-mdx-estrees-without-createevaluater",n}function Ww(t){const e={};let n;for(n in t)Vp.call(t,n)&&(e[Xw(n)]=t[n]);return e}function Xw(t){if(t.slice(0,2)==="--")return t;let e=t.replace(Aw,jw);return e.slice(0,3)==="ms-"&&(e="-"+e),e}function jw(t){return"-"+t.toLowerCase()}function qw(t,e){return e.toUpperCase()}const $c={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]},$w={};function sc(t,e){const n=$w,i=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:!0,r=typeof n.includeHtml=="boolean"?n.includeHtml:!0;return py(t,i,r)}function py(t,e,n){if(Yw(t)){if("value"in t)return t.type==="html"&&!n?"":t.value;if(e&&"alt"in t&&t.alt)return t.alt;if("children"in t)return $g(t.children,e,n)}return Array.isArray(t)?$g(t,e,n):""}function $g(t,e,n){const i=[];let r=-1;for(;++r<t.length;)i[r]=py(t[r],e,n);return i.join("")}function Yw(t){return!!(t&&typeof t=="object")}const Yg=document.createElement("i");function Xp(t){const e="&"+t+";";Yg.innerHTML=e;const n=Yg.textContent;return n.charCodeAt(n.length-1)===59&&t!=="semi"||n===e?!1:n}function hi(t,e,n,i){const r=t.length;let o=0,s;if(e<0?e=-e>r?0:r+e:e=e>r?r:e,n=n>0?n:0,i.length<1e4)s=Array.from(i),s.unshift(e,n),t.splice(...s);else for(n&&t.splice(e,n);o<i.length;)s=i.slice(o,o+1e4),s.unshift(e,0),t.splice(...s),o+=1e4,e+=1e4}function Yn(t,e){return t.length>0?(hi(t,t.length,0,e),t):e}const Kg={}.hasOwnProperty;function my(t){const e={};let n=-1;for(;++n<t.length;)Kw(e,t[n]);return e}function Kw(t,e){let n;for(n in e){const r=(Kg.call(t,n)?t[n]:void 0)||(t[n]={}),o=e[n];let s;if(o)for(s in o){Kg.call(r,s)||(r[s]=[]);const a=o[s];Zw(r[s],Array.isArray(a)?a:a?[a]:[])}}}function Zw(t,e){let n=-1;const i=[];for(;++n<e.length;)(e[n].add==="after"?t:i).push(e[n]);hi(t,0,0,i)}function gy(t,e){const n=Number.parseInt(t,e);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"�":String.fromCodePoint(n)}function pi(t){return t.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}const Jt=Hr(/[A-Za-z]/),en=Hr(/[\dA-Za-z]/),Qw=Hr(/[#-'*+\--9=?A-Z^-~]/);function Ru(t){return t!==null&&(t<32||t===127)}const zd=Hr(/\d/),Jw=Hr(/[\dA-Fa-f]/),xy=Hr(/[!-/:-@[-`{-~]/);function Ie(t){return t!==null&&t<-2}function xt(t){return t!==null&&(t<0||t===32)}function qe(t){return t===-2||t===-1||t===32}const Ua=Hr(new RegExp("\\p{P}|\\p{S}","u")),po=Hr(/\s/);function Hr(t){return e;function e(n){return n!==null&&n>-1&&t.test(String.fromCharCode(n))}}function Es(t){const e=[];let n=-1,i=0,r=0;for(;++n<t.length;){const o=t.charCodeAt(n);let s="";if(o===37&&en(t.charCodeAt(n+1))&&en(t.charCodeAt(n+2)))r=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(s=String.fromCharCode(o));else if(o>55295&&o<57344){const a=t.charCodeAt(n+1);o<56320&&a>56319&&a<57344?(s=String.fromCharCode(o,a),r=1):s="�"}else s=String.fromCharCode(o);s&&(e.push(t.slice(i,n),encodeURIComponent(s)),i=n+r+1,s=""),r&&(n+=r,r=0)}return e.join("")+t.slice(i)}function it(t,e,n,i){const r=i?i-1:1/0;let o=0;return s;function s(l){return qe(l)?(t.enter(n),a(l)):e(l)}function a(l){return qe(l)&&o++<r?(t.consume(l),a):(t.exit(n),e(l))}}function vy(t,e,n,i,r,o){let s=0;return a;function a(f){return qe(f)?(t.enter(i),l(f)):u(f)}function l(f){return qe(f)&&s<o?(t.consume(f),s++,l):(t.exit(i),u(f))}function u(f){return s>=r?e(f):n(f)}}const eT={tokenize:tT};function tT(t){const e=t.attempt(this.parser.constructs.contentInitial,i,r);let n;return e;function i(a){if(a===null){t.consume(a);return}return t.enter("lineEnding"),t.consume(a),t.exit("lineEnding"),it(t,e,"linePrefix")}function r(a){return t.enter("paragraph"),o(a)}function o(a){const l=t.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=l),n=l,s(a)}function s(a){if(a===null){t.exit("chunkText"),t.exit("paragraph"),t.consume(a);return}return Ie(a)?(t.consume(a),t.exit("chunkText"),o):(t.consume(a),s)}}let Pu=class{constructor(){this.index=new Map,this.map=[]}add(e,n,i){Zg(this,e,n,i,!1)}addBefore(e,n,i){Zg(this,e,n,i,!0)}consume(e){if(this.map.sort(function(o,s){return o[0]-s[0]}),this.map.length===0)return;let n=this.map.length;const i=[];for(;n>0;)n-=1,i.push(e.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),e.length=this.map[n][0];i.push(e.slice()),e.length=0;let r=i.pop();for(;r;){for(const o of r)e.push(o);r=i.pop()}this.map.length=0,this.index.clear()}};function Zg(t,e,n,i,r){if(n===0&&i.length===0)return;const o=t.index.get(e);if(o){o[1]+=n,r?(i.push(...o[2]),o[2]=i):o[2].push(...i);return}const s=[e,n,i];t.map.push(s),t.index.set(e,s)}const nT={tokenize:iT},Qg={tokenize:rT};function iT(t){const e=this,n=[];let i=0,r,o,s;return a;function a(v){if(i<n.length){const E=n[i];return e.containerState=E[1],t.attempt(E[0].continuation,l,u)(v)}return u(v)}function l(v){if(i++,e.containerState._closeFlow){e.containerState._closeFlow=void 0,r&&g();const E=e.events.length;let A=E,M;for(;A--;)if(e.events[A][0]==="exit"&&e.events[A][1].type==="chunkFlow"){M=e.events[A][1].end;break}p(i);let C=E;for(;C<e.events.length;)e.events[C][1].end={...M},C++;const S=new Pu;return S.add(A+1,0,e.events.slice(E)),S.add(E,C-E,[]),S.consume(e.events),u(v)}return a(v)}function u(v){if(i===n.length){if(!r)return d(v);if(r.currentConstruct&&r.currentConstruct.concrete)return m(v);e.interrupt=!!(r.currentConstruct&&!r._gfmTableDynamicInterruptHack)}return e.containerState={},t.check(Qg,f,c)(v)}function f(v){return r&&g(),p(i),d(v)}function c(v){return e.parser.lazy[e.now().line]=i!==n.length,s=e.now().offset,m(v)}function d(v){return e.containerState={},t.attempt(Qg,h,m)(v)}function h(v){return i++,n.push([e.currentConstruct,e.containerState]),d(v)}function m(v){if(v===null){r&&g(),p(0),t.consume(v);return}return r=r||e.parser.flow(e.now()),t.enter("chunkFlow",{_tokenizer:r,contentType:"flow",previous:o}),y(v)}function y(v){if(v===null){x(t.exit("chunkFlow"),!0),p(0),t.consume(v);return}return Ie(v)?(t.consume(v),x(t.exit("chunkFlow")),i=0,e.interrupt=void 0,a):(t.consume(v),y)}function x(v,E){const A=e.sliceStream(v);if(E&&A.push(null),v.previous=o,o&&(o.next=v),o=v,r.defineSkip(v.start),r.write(A),e.parser.lazy[v.start.line]){let M=r.events.length;for(;M--;)if(r.events[M][1].start.offset<s&&(!r.events[M][1].end||r.events[M][1].end.offset>s))return;const C=e.events.length;let S=C,L,w;for(;S--;)if(e.events[S][0]==="exit"&&e.events[S][1].type==="chunkFlow"){if(L){w=e.events[S][1].end;break}L=!0}for(p(i),M=C;M<e.events.length;)e.events[M][1].end={...w},M++;const R=new Pu;R.add(S+1,0,e.events.slice(C)),R.add(C,M-C,[]),R.consume(e.events)}}function p(v){let E=n.length;for(;E-- >v;){const A=n[E];e.containerState=A[1],A[0].exit.call(e,t)}n.length=v}function g(){r.write([null]),o=void 0,r=void 0,e.containerState._closeFlow=void 0}}function rT(t,e,n){return it(t,t.attempt(this.parser.constructs.document,e,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function Fr(t){if(t===null||xt(t)||po(t))return 1;if(Ua(t))return 2}function ac(t,e,n){const i=[];let r=-1;for(;++r<t.length;){const o=t[r].resolveAll;o&&!i.includes(o)&&(e=o(e,n),i.push(o))}return e}const Hd={name:"attention",resolveAll:oT,tokenize:sT};function oT(t,e){let n=-1,i;for(;++n<t.length;)if(t[n][0]==="enter"&&t[n][1].type==="attentionSequence"&&t[n][1]._close){let r=n;for(;r--;)if(t[r][0]==="exit"&&t[r][1].type==="attentionSequence"&&t[r][1]._open&&e.sliceSerialize(t[r][1]).charCodeAt(0)===e.sliceSerialize(t[n][1]).charCodeAt(0)){if((t[r][1]._close||t[n][1]._open)&&(t[n][1].end.offset-t[n][1].start.offset)%3&&!((t[r][1].end.offset-t[r][1].start.offset+t[n][1].end.offset-t[n][1].start.offset)%3))continue;const o=t[r][1].end.offset-t[r][1].start.offset>1&&t[n][1].end.offset-t[n][1].start.offset>1?2:1,s={...t[r][1].end},a={...t[n][1].start};Jg(s,-o),Jg(a,o);const l={type:o>1?"strongSequence":"emphasisSequence",start:s,end:{...t[r][1].end}},u={type:o>1?"strongSequence":"emphasisSequence",start:{...t[n][1].start},end:a},f={type:o>1?"strongText":"emphasisText",start:{...t[r][1].end},end:{...t[n][1].start}},c={type:o>1?"strong":"emphasis",start:{...l.start},end:{...u.end}};t[r][1].end={...l.start},t[n][1].start={...u.end},i=[],t[r][1].end.offset-t[r][1].start.offset&&(i=Yn(i,[["enter",t[r][1],e],["exit",t[r][1],e]])),i=Yn(i,[["enter",c,e],["enter",l,e],["exit",l,e],["enter",f,e]]),i=Yn(i,ac(e.parser.constructs.insideSpan.null,t.slice(r+1,n),e)),i=Yn(i,[["exit",f,e],["enter",u,e],["exit",u,e],["exit",c,e]]);let d=0;t[n][1].end.offset-t[n][1].start.offset&&(d=2,i=Yn(i,[["enter",t[n][1],e],["exit",t[n][1],e]])),hi(t,r-1,n-r+3,i),n=r+i.length-d-2;break}}for(n=-1;++n<t.length;)t[n][1].type==="attentionSequence"&&(t[n][1].type="data");return t}function sT(t,e){const n=this.parser.constructs.attentionMarkers.null,i=this.previous,r=Fr(i);let o;return s;function s(l){return o=l,t.enter("attentionSequence"),a(l)}function a(l){if(l===o)return t.consume(l),a;const u=t.exit("attentionSequence"),f=Fr(l),c=!f||f===2&&r||n.includes(l)&&l!==42&&l!==95,d=!r||r===2&&f||n.includes(i)&&i!==42&&i!==95;return u._open=!!(o===42?c:c&&(r||!d)),u._close=!!(o===42?d:d&&(f||!c)),e(l)}}function Jg(t,e){t.column+=e,t.offset+=e,t._bufferIndex+=e}const aT={name:"autolink",tokenize:lT};function lT(t,e,n){let i=0;return r;function r(h){return t.enter("autolink"),t.enter("autolinkMarker"),t.consume(h),t.exit("autolinkMarker"),t.enter("autolinkProtocol"),o}function o(h){return Jt(h)?(t.consume(h),s):h===64?n(h):u(h)}function s(h){return h===43||h===45||h===46||en(h)?(i=1,a(h)):u(h)}function a(h){return h===58?(t.consume(h),i=0,l):(h===43||h===45||h===46||en(h))&&i++<32?(t.consume(h),a):(i=0,u(h))}function l(h){return h===62?(t.exit("autolinkProtocol"),t.enter("autolinkMarker"),t.consume(h),t.exit("autolinkMarker"),t.exit("autolink"),e):h===null||h===32||h===60||Ru(h)?n(h):(t.consume(h),l)}function u(h){return h===64?(t.consume(h),f):Qw(h)?(t.consume(h),u):n(h)}function f(h){return en(h)?c(h):n(h)}function c(h){return h===46?(t.consume(h),i=0,f):h===62?(t.exit("autolinkProtocol").type="autolinkEmail",t.enter("autolinkMarker"),t.consume(h),t.exit("autolinkMarker"),t.exit("autolink"),e):d(h)}function d(h){if((h===45||en(h))&&i++<63){const m=h===45?d:c;return t.consume(h),m}return n(h)}}const Oa={partial:!0,tokenize:uT};function uT(t,e,n){return i;function i(o){return qe(o)?it(t,r,"linePrefix")(o):r(o)}function r(o){return o===null||Ie(o)?e(o):n(o)}}const _y={continuation:{tokenize:fT},exit:dT,name:"blockQuote",tokenize:cT};function cT(t,e,n){const i=this;return r;function r(s){if(s===62){const a=i.containerState;return a.open||(t.enter("blockQuote",{_container:!0}),a.open=!0),t.enter("blockQuotePrefix"),t.enter("blockQuoteMarker"),t.consume(s),t.exit("blockQuoteMarker"),o}return n(s)}function o(s){return qe(s)?(t.enter("blockQuotePrefixWhitespace"),t.consume(s),t.exit("blockQuotePrefixWhitespace"),t.exit("blockQuotePrefix"),e):(t.exit("blockQuotePrefix"),e(s))}}function fT(t,e,n){const i=this;return r;function r(s){return qe(s)?it(t,o,"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(s):o(s)}function o(s){return t.attempt(_y,e,n)(s)}}function dT(t){t.exit("blockQuote")}const yy={name:"characterEscape",tokenize:hT};function hT(t,e,n){return i;function i(o){return t.enter("characterEscape"),t.enter("escapeMarker"),t.consume(o),t.exit("escapeMarker"),r}function r(o){return xy(o)?(t.enter("characterEscapeValue"),t.consume(o),t.exit("characterEscapeValue"),t.exit("characterEscape"),e):n(o)}}const Sy={name:"characterReference",tokenize:pT};function pT(t,e,n){const i=this;let r=0,o,s;return a;function a(c){return t.enter("characterReference"),t.enter("characterReferenceMarker"),t.consume(c),t.exit("characterReferenceMarker"),l}function l(c){return c===35?(t.enter("characterReferenceMarkerNumeric"),t.consume(c),t.exit("characterReferenceMarkerNumeric"),u):(t.enter("characterReferenceValue"),o=31,s=en,f(c))}function u(c){return c===88||c===120?(t.enter("characterReferenceMarkerHexadecimal"),t.consume(c),t.exit("characterReferenceMarkerHexadecimal"),t.enter("characterReferenceValue"),o=6,s=Jw,f):(t.enter("characterReferenceValue"),o=7,s=zd,f(c))}function f(c){if(c===59&&r){const d=t.exit("characterReferenceValue");return s===en&&!Xp(i.sliceSerialize(d))?n(c):(t.enter("characterReferenceMarker"),t.consume(c),t.exit("characterReferenceMarker"),t.exit("characterReference"),e)}return s(c)&&r++<o?(t.consume(c),f):n(c)}}const Vd={partial:!0,tokenize:mT};function mT(t,e,n){const i=this;return r;function r(s){return s===null?n(s):(t.enter("lineEnding"),t.consume(s),t.exit("lineEnding"),o)}function o(s){return i.parser.lazy[i.now().line]?n(s):e(s)}}const e0={concrete:!0,name:"codeFenced",tokenize:gT};function gT(t,e,n){const i=this,r={partial:!0,tokenize:A};let o=0,s=0,a;return l;function l(M){return u(M)}function u(M){const C=i.events[i.events.length-1];return o=C&&C[1].type==="linePrefix"?C[2].sliceSerialize(C[1],!0).length:0,a=M,t.enter("codeFenced"),t.enter("codeFencedFence"),t.enter("codeFencedFenceSequence"),f(M)}function f(M){return M===a?(s++,t.consume(M),f):s<3?n(M):(t.exit("codeFencedFenceSequence"),qe(M)?it(t,c,"whitespace")(M):c(M))}function c(M){return M===null||Ie(M)?(t.exit("codeFencedFence"),i.interrupt?e(M):t.check(Vd,y,E)(M)):(t.enter("codeFencedFenceInfo"),t.enter("chunkString",{contentType:"string"}),d(M))}function d(M){return M===null||Ie(M)?(t.exit("chunkString"),t.exit("codeFencedFenceInfo"),c(M)):qe(M)?(t.exit("chunkString"),t.exit("codeFencedFenceInfo"),it(t,h,"whitespace")(M)):M===96&&M===a?n(M):(t.consume(M),d)}function h(M){return M===null||Ie(M)?c(M):(t.enter("codeFencedFenceMeta"),t.enter("chunkString",{contentType:"string"}),m(M))}function m(M){return M===null||Ie(M)?(t.exit("chunkString"),t.exit("codeFencedFenceMeta"),c(M)):M===96&&M===a?n(M):(t.consume(M),m)}function y(M){return t.attempt(r,E,x)(M)}function x(M){return t.enter("lineEnding"),t.consume(M),t.exit("lineEnding"),p}function p(M){return o>0&&qe(M)?it(t,g,"linePrefix",o+1)(M):g(M)}function g(M){return M===null||Ie(M)?t.check(Vd,y,E)(M):(t.enter("codeFlowValue"),v(M))}function v(M){return M===null||Ie(M)?(t.exit("codeFlowValue"),g(M)):(t.consume(M),v)}function E(M){return t.exit("codeFenced"),e(M)}function A(M,C,S){let L=0;return w;function w(F){return M.enter("lineEnding"),M.consume(F),M.exit("lineEnding"),R}function R(F){return M.enter("codeFencedFence"),qe(F)?it(M,N,"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(F):N(F)}function N(F){return F===a?(M.enter("codeFencedFenceSequence"),B(F)):S(F)}function B(F){return F===a?(L++,M.consume(F),B):L>=s?(M.exit("codeFencedFenceSequence"),qe(F)?it(M,q,"whitespace")(F):q(F)):S(F)}function q(F){return F===null||Ie(F)?(M.exit("codeFencedFence"),C(F)):S(F)}}}const Yc={name:"codeIndented",tokenize:vT},xT={partial:!0,tokenize:_T};function vT(t,e,n){return i;function i(a){return t.enter("codeIndented"),vy(t,r,n,"linePrefix",4,4)(a)}function r(a){return a===null?s(a):Ie(a)?t.attempt(xT,r,s)(a):(t.enter("codeFlowValue"),o(a))}function o(a){return a===null||Ie(a)?(t.exit("codeFlowValue"),r(a)):(t.consume(a),o)}function s(a){return t.exit("codeIndented"),e(a)}}function _T(t,e,n){const i=this;return r;function r(s){return i.parser.lazy[i.now().line]?n(s):Ie(s)?(t.enter("lineEnding"),t.consume(s),t.exit("lineEnding"),r):vy(t,e,o,"linePrefix",4,4)(s)}function o(s){return Ie(s)?r(s):n(s)}}const yT={name:"codeText",previous:MT,resolve:ST,tokenize:ET};function ST(t){let e=t.length-4,n=3,i,r;if((t[n][1].type==="lineEnding"||t[n][1].type==="space")&&(t[e][1].type==="lineEnding"||t[e][1].type==="space")){for(i=n;++i<e;)if(t[i][1].type==="codeTextData"){t[n][1].type="codeTextPadding",t[e][1].type="codeTextPadding",n+=2,e-=2;break}}for(i=n-1,e++;++i<=e;)r===void 0?i!==e&&t[i][1].type!=="lineEnding"&&(r=i):(i===e||t[i][1].type==="lineEnding")&&(t[r][1].type="codeTextData",i!==r+2&&(t[r][1].end=t[i-1][1].end,t.splice(r+2,i-r-2),e-=i-r-2,i=r+2),r=void 0);return t}function MT(t){return t!==96||this.events[this.events.length-1][1].type==="characterEscape"}function ET(t,e,n){let i=0,r,o;return s;function s(c){return t.enter("codeText"),t.enter("codeTextSequence"),a(c)}function a(c){return c===96?(t.consume(c),i++,a):(t.exit("codeTextSequence"),l(c))}function l(c){return c===null?n(c):c===32?(t.enter("space"),t.consume(c),t.exit("space"),l):c===96?(o=t.enter("codeTextSequence"),r=0,f(c)):Ie(c)?(t.enter("lineEnding"),t.consume(c),t.exit("lineEnding"),l):(t.enter("codeTextData"),u(c))}function u(c){return c===null||c===32||c===96||Ie(c)?(t.exit("codeTextData"),l(c)):(t.consume(c),u)}function f(c){return c===96?(t.consume(c),r++,f):r===i?(t.exit("codeTextSequence"),t.exit("codeText"),e(c)):(o.type="codeTextData",u(c))}}class wT{constructor(e){this.left=e?[...e]:[],this.right=[]}get(e){if(e<0||e>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+e+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return e<this.left.length?this.left[e]:this.right[this.right.length-e+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(e,n){const i=n??Number.POSITIVE_INFINITY;return i<this.left.length?this.left.slice(e,i):e>this.left.length?this.right.slice(this.right.length-i+this.left.length,this.right.length-e+this.left.length).reverse():this.left.slice(e).concat(this.right.slice(this.right.length-i+this.left.length).reverse())}splice(e,n,i){const r=n||0;this.setCursor(Math.trunc(e));const o=this.right.splice(this.right.length-r,Number.POSITIVE_INFINITY);return i&&Ns(this.left,i),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(e){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(e)}pushMany(e){this.setCursor(Number.POSITIVE_INFINITY),Ns(this.left,e)}unshift(e){this.setCursor(0),this.right.push(e)}unshiftMany(e){this.setCursor(0),Ns(this.right,e.reverse())}setCursor(e){if(!(e===this.left.length||e>this.left.length&&this.right.length===0||e<0&&this.left.length===0))if(e<this.left.length){const n=this.left.splice(e,Number.POSITIVE_INFINITY);Ns(this.right,n.reverse())}else{const n=this.right.splice(this.left.length+this.right.length-e,Number.POSITIVE_INFINITY);Ns(this.left,n.reverse())}}}function Ns(t,e){let n=0;if(e.length<1e4)t.push(...e);else for(;n<e.length;)t.push(...e.slice(n,n+1e4)),n+=1e4}function My(t){const e={};let n=-1,i,r,o,s,a,l,u;const f=new wT(t);for(;++n<f.length;){for(;n in e;)n=e[n];if(i=f.get(n),n&&i[1].type==="chunkFlow"&&f.get(n-1)[1].type==="listItemPrefix"&&(l=i[1]._tokenizer.events,o=0,o<l.length&&l[o][1].type==="lineEndingBlank"&&(o+=2),o<l.length&&l[o][1].type==="content"))for(;++o<l.length&&l[o][1].type!=="content";)l[o][1].type==="chunkText"&&(l[o][1]._isInFirstContentOfListItem=!0,o++);if(i[0]==="enter")i[1].contentType&&(Object.assign(e,TT(f,n)),n=e[n],u=!0);else if(i[1]._container){for(o=n,r=void 0;o--;)if(s=f.get(o),s[1].type==="lineEnding"||s[1].type==="lineEndingBlank")s[0]==="enter"&&(r&&(f.get(r)[1].type="lineEndingBlank"),s[1].type="lineEnding",r=o);else if(!(s[1].type==="linePrefix"||s[1].type==="listItemIndent"))break;r&&(i[1].end={...f.get(r)[1].start},a=f.slice(r,n),a.unshift(i),f.splice(r,n-r+1,a))}}return hi(t,0,Number.POSITIVE_INFINITY,f.slice(0)),!u}function TT(t,e){const n=t.get(e)[1],i=t.get(e)[2];let r=e-1;const o=[];let s=n._tokenizer;s||(s=i.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(s._contentTypeTextTrailing=!0));const a=s.events,l=[],u={};let f,c,d=-1,h=n,m=0,y=0;const x=[y];for(;h;){for(;t.get(++r)[1]!==h;);o.push(r),h._tokenizer||(f=i.sliceStream(h),h.next||f.push(null),c&&s.defineSkip(h.start),h._isInFirstContentOfListItem&&(s._gfmTasklistFirstContentOfListItem=!0),s.write(f),h._isInFirstContentOfListItem&&(s._gfmTasklistFirstContentOfListItem=void 0)),c=h,h=h.next}for(h=n;++d<a.length;)a[d][0]==="exit"&&a[d-1][0]==="enter"&&a[d][1].type===a[d-1][1].type&&a[d][1].start.line!==a[d][1].end.line&&(y=d+1,x.push(y),h._tokenizer=void 0,h.previous=void 0,h=h.next);for(s.events=[],h?(h._tokenizer=void 0,h.previous=void 0):x.pop(),d=x.length;d--;){const p=a.slice(x[d],x[d+1]),g=o.pop();l.push([g,g+p.length-1]),t.splice(g,2,p)}for(l.reverse(),d=-1;++d<l.length;)u[m+l[d][0]]=m+l[d][1],m+=l[d][1]-l[d][0]-1;return u}const bT={resolve:CT,tokenize:RT},AT={partial:!0,tokenize:PT};function CT(t){return My(t),t}function RT(t,e){let n;return i;function i(a){return t.enter("content"),n=t.enter("chunkContent",{contentType:"content"}),r(a)}function r(a){return a===null?o(a):Ie(a)?t.check(AT,s,o)(a):(t.consume(a),r)}function o(a){return t.exit("chunkContent"),t.exit("content"),e(a)}function s(a){return t.consume(a),t.exit("chunkContent"),n.next=t.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,r}}function PT(t,e,n){const i=this;return r;function r(s){return t.exit("chunkContent"),t.enter("lineEnding"),t.consume(s),t.exit("lineEnding"),it(t,o,"linePrefix")}function o(s){if(s===null||Ie(s))return n(s);const a=i.events[i.events.length-1];return!i.parser.constructs.disable.null.includes("codeIndented")&&a&&a[1].type==="linePrefix"&&a[2].sliceSerialize(a[1],!0).length>=4?e(s):t.interrupt(i.parser.constructs.flow,n,e)(s)}}function Ey(t,e,n,i,r,o,s,a,l){const u=l||Number.POSITIVE_INFINITY;let f=0;return c;function c(p){return p===60?(t.enter(i),t.enter(r),t.enter(o),t.consume(p),t.exit(o),d):p===null||p===32||p===41||Ru(p)?n(p):(t.enter(i),t.enter(s),t.enter(a),t.enter("chunkString",{contentType:"string"}),y(p))}function d(p){return p===62?(t.enter(o),t.consume(p),t.exit(o),t.exit(r),t.exit(i),e):(t.enter(a),t.enter("chunkString",{contentType:"string"}),h(p))}function h(p){return p===62?(t.exit("chunkString"),t.exit(a),d(p)):p===null||p===60||Ie(p)?n(p):(t.consume(p),p===92?m:h)}function m(p){return p===60||p===62||p===92?(t.consume(p),h):h(p)}function y(p){return!f&&(p===null||p===41||xt(p))?(t.exit("chunkString"),t.exit(a),t.exit(s),t.exit(i),e(p)):f<u&&p===40?(t.consume(p),f++,y):p===41?(t.consume(p),f--,y):p===null||p===32||p===40||Ru(p)?n(p):(t.consume(p),p===92?x:y)}function x(p){return p===40||p===41||p===92?(t.consume(p),y):y(p)}}function wy(t,e,n,i,r,o){const s=this;let a=0,l;return u;function u(h){return t.enter(i),t.enter(r),t.consume(h),t.exit(r),t.enter(o),f}function f(h){return a>999||h===null||h===91||h===93&&!l||h===94&&!a&&"_hiddenFootnoteSupport"in s.parser.constructs?n(h):h===93?(t.exit(o),t.enter(r),t.consume(h),t.exit(r),t.exit(i),e):Ie(h)?(t.enter("lineEnding"),t.consume(h),t.exit("lineEnding"),f):(t.enter("chunkString",{contentType:"string"}),c(h))}function c(h){return h===null||h===91||h===93||Ie(h)||a++>999?(t.exit("chunkString"),f(h)):(t.consume(h),l||(l=!qe(h)),h===92?d:c)}function d(h){return h===91||h===92||h===93?(t.consume(h),a++,c):c(h)}}function Ty(t,e,n,i,r,o){let s;return a;function a(d){return d===34||d===39||d===40?(t.enter(i),t.enter(r),t.consume(d),t.exit(r),s=d===40?41:d,l):n(d)}function l(d){return d===s?(t.enter(r),t.consume(d),t.exit(r),t.exit(i),e):(t.enter(o),u(d))}function u(d){return d===s?(t.exit(o),l(s)):d===null?n(d):Ie(d)?(t.enter("lineEnding"),t.consume(d),t.exit("lineEnding"),it(t,u,"linePrefix")):(t.enter("chunkString",{contentType:"string"}),f(d))}function f(d){return d===s||d===null||Ie(d)?(t.exit("chunkString"),u(d)):(t.consume(d),d===92?c:f)}function c(d){return d===s||d===92?(t.consume(d),f):f(d)}}function aa(t,e){let n;return i;function i(r){return Ie(r)?(t.enter("lineEnding"),t.consume(r),t.exit("lineEnding"),n=!0,i):qe(r)?it(t,i,n?"linePrefix":"lineSuffix")(r):e(r)}}const LT={name:"definition",tokenize:IT},kT={partial:!0,tokenize:DT};function IT(t,e,n){const i=this;let r;return o;function o(h){return t.enter("definition"),s(h)}function s(h){return wy.call(i,t,a,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(h)}function a(h){return r=pi(i.sliceSerialize(i.events[i.events.length-1][1]).slice(1,-1)),h===58?(t.enter("definitionMarker"),t.consume(h),t.exit("definitionMarker"),l):n(h)}function l(h){return xt(h)?aa(t,u)(h):u(h)}function u(h){return Ey(t,f,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(h)}function f(h){return t.attempt(kT,c,c)(h)}function c(h){return qe(h)?it(t,d,"whitespace")(h):d(h)}function d(h){return h===null||Ie(h)?(t.exit("definition"),i.parser.defined.push(r),e(h)):n(h)}}function DT(t,e,n){return i;function i(a){return xt(a)?aa(t,r)(a):n(a)}function r(a){return Ty(t,o,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(a)}function o(a){return qe(a)?it(t,s,"whitespace")(a):s(a)}function s(a){return a===null||Ie(a)?e(a):n(a)}}const NT={name:"hardBreakEscape",tokenize:FT};function FT(t,e,n){return i;function i(o){return t.enter("hardBreakEscape"),t.consume(o),r}function r(o){return Ie(o)?(t.exit("hardBreakEscape"),e(o)):n(o)}}const UT={name:"headingAtx",resolve:OT,tokenize:BT};function OT(t,e){let n=t.length-2,i=3;if(t[i][1].type==="whitespace"&&(i+=2),n-2>i&&t[n][1].type==="whitespace"&&(n-=2),t[n][1].type==="atxHeadingSequence"&&(i===n-1||n-4>i&&t[n-2][1].type==="whitespace")&&(n-=i+1===n?2:4),n>i){const r={type:"atxHeadingText",start:t[i][1].start,end:t[n][1].end},o={type:"chunkText",start:t[i][1].start,end:t[n][1].end,contentType:"text"};hi(t,i,n-i+1,[["enter",r,e],["enter",o,e],["exit",o,e],["exit",r,e]])}return t}function BT(t,e,n){let i=0;return r;function r(f){return t.enter("atxHeading"),o(f)}function o(f){return t.enter("atxHeadingSequence"),s(f)}function s(f){return f===35&&i++<6?(t.consume(f),s):f===null||xt(f)?(t.exit("atxHeadingSequence"),a(f)):n(f)}function a(f){return f===35?(t.enter("atxHeadingSequence"),l(f)):f===null||Ie(f)?(t.exit("atxHeading"),e(f)):qe(f)?it(t,a,"whitespace")(f):(t.enter("atxHeadingText"),u(f))}function l(f){return f===35?(t.consume(f),l):(t.exit("atxHeadingSequence"),a(f))}function u(f){return f===null||f===35||xt(f)?(t.exit("atxHeadingText"),a(f)):(t.consume(f),u)}}const by=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],Gd=["pre","script","style","textarea"],zT={concrete:!0,name:"htmlFlow",resolveTo:VT,tokenize:GT},HT={partial:!0,tokenize:WT};function VT(t){let e=t.length;for(;e--&&!(t[e][0]==="enter"&&t[e][1].type==="htmlFlow"););return e>1&&t[e-2][1].type==="linePrefix"&&(t[e][1].start=t[e-2][1].start,t[e+1][1].start=t[e-2][1].start,t.splice(e-2,2)),t}function GT(t,e,n){const i=this;let r,o,s,a,l;return u;function u(D){return f(D)}function f(D){return t.enter("htmlFlow"),t.enter("htmlFlowData"),t.consume(D),c}function c(D){return D===33?(t.consume(D),d):D===47?(t.consume(D),o=!0,y):D===63?(t.consume(D),r=3,i.interrupt?e:b):Jt(D)?(t.consume(D),s=String.fromCharCode(D),x):n(D)}function d(D){return D===45?(t.consume(D),r=2,h):D===91?(t.consume(D),r=5,a=0,m):Jt(D)?(t.consume(D),r=4,i.interrupt?e:b):n(D)}function h(D){return D===45?(t.consume(D),i.interrupt?e:b):n(D)}function m(D){const Fe="CDATA[";return D===Fe.charCodeAt(a++)?(t.consume(D),a===Fe.length?i.interrupt?e:N:m):n(D)}function y(D){return Jt(D)?(t.consume(D),s=String.fromCharCode(D),x):n(D)}function x(D){if(D===null||D===47||D===62||xt(D)){const Fe=D===47,Le=s.toLowerCase();return!Fe&&!o&&Gd.includes(Le)?(r=1,i.interrupt?e(D):N(D)):by.includes(s.toLowerCase())?(r=6,Fe?(t.consume(D),p):i.interrupt?e(D):N(D)):(r=7,i.interrupt&&!i.parser.lazy[i.now().line]?n(D):o?g(D):v(D))}return D===45||en(D)?(t.consume(D),s+=String.fromCharCode(D),x):n(D)}function p(D){return D===62?(t.consume(D),i.interrupt?e:N):n(D)}function g(D){return qe(D)?(t.consume(D),g):w(D)}function v(D){return D===47?(t.consume(D),w):D===58||D===95||Jt(D)?(t.consume(D),E):qe(D)?(t.consume(D),v):w(D)}function E(D){return D===45||D===46||D===58||D===95||en(D)?(t.consume(D),E):A(D)}function A(D){return D===61?(t.consume(D),M):qe(D)?(t.consume(D),A):v(D)}function M(D){return D===null||D===60||D===61||D===62||D===96?n(D):D===34||D===39?(t.consume(D),l=D,C):qe(D)?(t.consume(D),M):S(D)}function C(D){return D===l?(t.consume(D),l=null,L):D===null||Ie(D)?n(D):(t.consume(D),C)}function S(D){return D===null||D===34||D===39||D===47||D===60||D===61||D===62||D===96||xt(D)?A(D):(t.consume(D),S)}function L(D){return D===47||D===62||qe(D)?v(D):n(D)}function w(D){return D===62?(t.consume(D),R):n(D)}function R(D){return D===null||Ie(D)?N(D):qe(D)?(t.consume(D),R):n(D)}function N(D){return D===45&&r===2?(t.consume(D),W):D===60&&r===1?(t.consume(D),H):D===62&&r===4?(t.consume(D),oe):D===63&&r===3?(t.consume(D),b):D===93&&r===5?(t.consume(D),Z):Ie(D)&&(r===6||r===7)?(t.exit("htmlFlowData"),t.check(HT,fe,B)(D)):D===null||Ie(D)?(t.exit("htmlFlowData"),B(D)):(t.consume(D),N)}function B(D){return t.check(Vd,q,fe)(D)}function q(D){return t.enter("lineEnding"),t.consume(D),t.exit("lineEnding"),F}function F(D){return D===null||Ie(D)?B(D):(t.enter("htmlFlowData"),N(D))}function W(D){return D===45?(t.consume(D),b):N(D)}function H(D){return D===47?(t.consume(D),s="",V):N(D)}function V(D){if(D===62){const Fe=s.toLowerCase();return Gd.includes(Fe)?(t.consume(D),oe):N(D)}return Jt(D)&&s.length<8?(t.consume(D),s+=String.fromCharCode(D),V):N(D)}function Z(D){return D===93?(t.consume(D),b):N(D)}function b(D){return D===62?(t.consume(D),oe):D===45&&r===2?(t.consume(D),b):N(D)}function oe(D){return D===null||Ie(D)?(t.exit("htmlFlowData"),fe(D)):(t.consume(D),oe)}function fe(D){return t.exit("htmlFlow"),e(D)}}function WT(t,e,n){return i;function i(r){return t.enter("lineEnding"),t.consume(r),t.exit("lineEnding"),t.attempt(Oa,e,n)}}const XT={name:"htmlText",tokenize:jT};function jT(t,e,n){const i=this;let r,o,s;return a;function a(b){return t.enter("htmlText"),t.enter("htmlTextData"),t.consume(b),l}function l(b){return b===33?(t.consume(b),u):b===47?(t.consume(b),A):b===63?(t.consume(b),v):Jt(b)?(t.consume(b),S):n(b)}function u(b){return b===45?(t.consume(b),f):b===91?(t.consume(b),o=0,m):Jt(b)?(t.consume(b),g):n(b)}function f(b){return b===45?(t.consume(b),h):n(b)}function c(b){return b===null?n(b):b===45?(t.consume(b),d):Ie(b)?(s=c,H(b)):(t.consume(b),c)}function d(b){return b===45?(t.consume(b),h):c(b)}function h(b){return b===62?W(b):b===45?d(b):c(b)}function m(b){const oe="CDATA[";return b===oe.charCodeAt(o++)?(t.consume(b),o===oe.length?y:m):n(b)}function y(b){return b===null?n(b):b===93?(t.consume(b),x):Ie(b)?(s=y,H(b)):(t.consume(b),y)}function x(b){return b===93?(t.consume(b),p):y(b)}function p(b){return b===62?W(b):b===93?(t.consume(b),p):y(b)}function g(b){return b===null||b===62?W(b):Ie(b)?(s=g,H(b)):(t.consume(b),g)}function v(b){return b===null?n(b):b===63?(t.consume(b),E):Ie(b)?(s=v,H(b)):(t.consume(b),v)}function E(b){return b===62?W(b):v(b)}function A(b){return Jt(b)?(t.consume(b),M):n(b)}function M(b){return b===45||en(b)?(t.consume(b),M):C(b)}function C(b){return Ie(b)?(s=C,H(b)):qe(b)?(t.consume(b),C):W(b)}function S(b){return b===45||en(b)?(t.consume(b),S):b===47||b===62||xt(b)?L(b):n(b)}function L(b){return b===47?(t.consume(b),W):b===58||b===95||Jt(b)?(t.consume(b),w):Ie(b)?(s=L,H(b)):qe(b)?(t.consume(b),L):W(b)}function w(b){return b===45||b===46||b===58||b===95||en(b)?(t.consume(b),w):R(b)}function R(b){return b===61?(t.consume(b),N):Ie(b)?(s=R,H(b)):qe(b)?(t.consume(b),R):L(b)}function N(b){return b===null||b===60||b===61||b===62||b===96?n(b):b===34||b===39?(t.consume(b),r=b,B):Ie(b)?(s=N,H(b)):qe(b)?(t.consume(b),N):(t.consume(b),q)}function B(b){return b===r?(t.consume(b),r=void 0,F):b===null?n(b):Ie(b)?(s=B,H(b)):(t.consume(b),B)}function q(b){return b===null||b===34||b===39||b===60||b===61||b===96?n(b):b===47||b===62||xt(b)?L(b):(t.consume(b),q)}function F(b){return b===47||b===62||xt(b)?L(b):n(b)}function W(b){return b===62?(t.consume(b),t.exit("htmlTextData"),t.exit("htmlText"),e):n(b)}function H(b){return t.exit("htmlTextData"),t.enter("lineEnding"),t.consume(b),t.exit("lineEnding"),V}function V(b){return qe(b)?it(t,Z,"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(b):Z(b)}function Z(b){return t.enter("htmlTextData"),s(b)}}const jp={name:"labelEnd",resolveAll:KT,resolveTo:ZT,tokenize:QT},qT={tokenize:JT},$T={tokenize:eb},YT={tokenize:tb};function KT(t){let e=-1;const n=[];for(;++e<t.length;){const i=t[e][1];if(n.push(t[e]),i.type==="labelImage"||i.type==="labelLink"||i.type==="labelEnd"){const r=i.type==="labelImage"?4:2;i.type="data",e+=r}}return t.length!==n.length&&hi(t,0,t.length,n),t}function ZT(t,e){let n=t.length,i=0,r,o,s;for(;n--;){const f=t[n][1];if(r){if(f.type==="link"||f.type==="labelLink"&&f._inactive)break;t[n][0]==="enter"&&f.type==="labelLink"&&(f._inactive=!0)}else if(o){if(t[n][0]==="enter"&&(f.type==="labelImage"||f.type==="labelLink")&&!f._balanced&&(r=n,f.type!=="labelLink")){i=2;break}}else f.type==="labelEnd"&&(o=n)}const a={type:t[r][1].type==="labelLink"?"link":"image",start:{...t[r][1].start},end:{...t[t.length-1][1].end}},l={type:"label",start:{...t[r][1].start},end:{...t[o][1].end}},u={type:"labelText",start:{...t[r+i+2][1].end},end:{...t[o-2][1].start}};return s=[["enter",a,e],["enter",l,e]],s=Yn(s,t.slice(r+1,r+i+3)),s=Yn(s,[["enter",u,e]]),s=Yn(s,ac(e.parser.constructs.insideSpan.null,t.slice(r+i+4,o-3),e)),s=Yn(s,[["exit",u,e],t[o-2],t[o-1],["exit",l,e]]),s=Yn(s,t.slice(o+1)),s=Yn(s,[["exit",a,e]]),hi(t,r,t.length,s),t}function QT(t,e,n){const i=this,r=i._labelStarts;let o,s;if(r){for(;r.length>0&&r[r.length-1]._balanced;)r.pop();o=r[r.length-1]}return a;function a(d){return o?o._inactive?c(d):(s=i.parser.defined.includes(pi(i.sliceSerialize({start:o.end,end:i.now()}))),t.enter("labelEnd"),t.enter("labelMarker"),t.consume(d),t.exit("labelMarker"),t.exit("labelEnd"),l):n(d)}function l(d){return d===40?t.attempt(qT,f,s?f:c)(d):d===91?t.attempt($T,f,s?u:c)(d):s?f(d):c(d)}function u(d){return t.attempt(YT,f,c)(d)}function f(d){return r.pop(),e(d)}function c(d){return o._balanced=!0,n(d)}}function JT(t,e,n){return i;function i(c){return t.enter("resource"),t.enter("resourceMarker"),t.consume(c),t.exit("resourceMarker"),r}function r(c){return xt(c)?aa(t,o)(c):o(c)}function o(c){return c===41?f(c):Ey(t,s,a,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(c)}function s(c){return xt(c)?aa(t,l)(c):f(c)}function a(c){return n(c)}function l(c){return c===34||c===39||c===40?Ty(t,u,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(c):f(c)}function u(c){return xt(c)?aa(t,f)(c):f(c)}function f(c){return c===41?(t.enter("resourceMarker"),t.consume(c),t.exit("resourceMarker"),t.exit("resource"),e):n(c)}}function eb(t,e,n){const i=this;return r;function r(a){return wy.call(i,t,o,s,"reference","referenceMarker","referenceString")(a)}function o(a){return i.parser.defined.includes(pi(i.sliceSerialize(i.events[i.events.length-1][1]).slice(1,-1)))?e(a):n(a)}function s(a){return n(a)}}function tb(t,e,n){return i;function i(o){return t.enter("reference"),t.enter("referenceMarker"),t.consume(o),t.exit("referenceMarker"),r}function r(o){return o===93?(t.enter("referenceMarker"),t.consume(o),t.exit("referenceMarker"),t.exit("reference"),e):n(o)}}const nb={name:"labelStartImage",resolveAll:jp.resolveAll,tokenize:ib};function ib(t,e,n){const i=this;let r;return o;function o(l){return t.enter("labelImage"),t.enter("labelImageMarker"),t.consume(l),t.exit("labelImageMarker"),s}function s(l){return l===91?(t.enter("labelMarker"),t.consume(l),t.exit("labelMarker"),r=t.exit("labelImage"),a):n(l)}function a(l){return l===94&&"_hiddenFootnoteSupport"in i.parser.constructs?n(l):(i._labelStarts=i._labelStarts||[],i._labelStarts.push(r),e(l))}}const rb={name:"labelStartLink",resolveAll:jp.resolveAll,tokenize:ob};function ob(t,e,n){const i=this;let r;return o;function o(a){return t.enter("labelLink"),t.enter("labelMarker"),t.consume(a),t.exit("labelMarker"),r=t.exit("labelLink"),s}function s(a){return a===94&&"_hiddenFootnoteSupport"in i.parser.constructs?n(a):(i._labelStarts=i._labelStarts||[],i._labelStarts.push(r),e(a))}}const Kc={name:"lineEnding",tokenize:sb};function sb(t,e){return n;function n(i){return t.enter("lineEnding"),t.consume(i),t.exit("lineEnding"),it(t,e,"linePrefix")}}const Zl={name:"thematicBreak",tokenize:ab};function ab(t,e,n){let i=0,r;return o;function o(u){return t.enter("thematicBreak"),s(u)}function s(u){return r=u,a(u)}function a(u){return u===r?(t.enter("thematicBreakSequence"),l(u)):i>=3&&(u===null||Ie(u))?(t.exit("thematicBreak"),e(u)):n(u)}function l(u){return u===r?(t.consume(u),i++,l):(t.exit("thematicBreakSequence"),qe(u)?it(t,a,"whitespace")(u):a(u))}}const Mn={continuation:{tokenize:fb},exit:hb,name:"list",tokenize:cb},lb={partial:!0,tokenize:pb},ub={partial:!0,tokenize:db};function cb(t,e,n){const i=this,r=i.events[i.events.length-1];let o=r&&r[1].type==="linePrefix"?r[2].sliceSerialize(r[1],!0).length:0,s=0;return a;function a(h){const m=i.containerState.type||(h===42||h===43||h===45?"listUnordered":"listOrdered");if(m==="listUnordered"?!i.containerState.marker||h===i.containerState.marker:zd(h)){if(i.containerState.type||(i.containerState.type=m,t.enter(m,{_container:!0})),m==="listUnordered")return t.enter("listItemPrefix"),h===42||h===45?t.check(Zl,n,u)(h):u(h);if(!i.interrupt||h===49)return t.enter("listItemPrefix"),t.enter("listItemValue"),l(h)}return n(h)}function l(h){return zd(h)&&++s<10?(t.consume(h),l):(!i.interrupt||s<2)&&(i.containerState.marker?h===i.containerState.marker:h===41||h===46)?(t.exit("listItemValue"),u(h)):n(h)}function u(h){return t.enter("listItemMarker"),t.consume(h),t.exit("listItemMarker"),i.containerState.marker=i.containerState.marker||h,t.check(Oa,i.interrupt?n:f,t.attempt(lb,d,c))}function f(h){return i.containerState.initialBlankLine=!0,o++,d(h)}function c(h){return qe(h)?(t.enter("listItemPrefixWhitespace"),t.consume(h),t.exit("listItemPrefixWhitespace"),d):n(h)}function d(h){return i.containerState.size=o+i.sliceSerialize(t.exit("listItemPrefix"),!0).length,e(h)}}function fb(t,e,n){const i=this;return i.containerState._closeFlow=void 0,t.check(Oa,r,o);function r(a){return i.containerState.furtherBlankLines=i.containerState.furtherBlankLines||i.containerState.initialBlankLine,it(t,e,"listItemIndent",i.containerState.size+1)(a)}function o(a){return i.containerState.furtherBlankLines||!qe(a)?(i.containerState.furtherBlankLines=void 0,i.containerState.initialBlankLine=void 0,s(a)):(i.containerState.furtherBlankLines=void 0,i.containerState.initialBlankLine=void 0,t.attempt(ub,e,s)(a))}function s(a){return i.containerState._closeFlow=!0,i.interrupt=void 0,it(t,t.attempt(Mn,e,n),"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(a)}}function db(t,e,n){const i=this;return it(t,r,"listItemIndent",i.containerState.size+1);function r(o){const s=i.events[i.events.length-1];return s&&s[1].type==="listItemIndent"&&s[2].sliceSerialize(s[1],!0).length===i.containerState.size?e(o):n(o)}}function hb(t){t.exit(this.containerState.type)}function pb(t,e,n){const i=this;return it(t,r,"listItemPrefixWhitespace",i.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function r(o){const s=i.events[i.events.length-1];return!qe(o)&&s&&s[1].type==="listItemPrefixWhitespace"?e(o):n(o)}}const t0={name:"setextUnderline",resolveTo:mb,tokenize:gb};function mb(t,e){const n=new Pu;let i=t.length,r,o,s;for(;i--;)if(t[i][0]==="enter"){if(t[i][1].type==="content"){r=i;break}t[i][1].type==="paragraph"&&(o=i)}else t[i][1].type==="content"&&n.add(i,1,[]),!s&&t[i][1].type==="definition"&&(s=i);const a={type:"setextHeading",start:{...t[r][1].start},end:{...t[t.length-1][1].end}};return t[o][1].type="setextHeadingText",s?(n.add(o,0,[["enter",a,e]]),n.add(s+1,0,[["exit",t[r][1],e]]),t[r][1].end={...t[s][1].end}):t[r][1]=a,n.add(t.length,0,[["exit",a,e]]),n.consume(t),t}function gb(t,e,n){const i=this;let r;return o;function o(u){let f=i.events.length,c;for(;f--;)if(i.events[f][1].type!=="lineEnding"&&i.events[f][1].type!=="linePrefix"&&i.events[f][1].type!=="content"){c=i.events[f][1].type==="paragraph";break}return!i.parser.lazy[i.now().line]&&(i.interrupt||c)?(t.enter("setextHeadingLine"),r=u,s(u)):n(u)}function s(u){return t.enter("setextHeadingLineSequence"),a(u)}function a(u){return u===r?(t.consume(u),a):(t.exit("setextHeadingLineSequence"),qe(u)?it(t,l,"lineSuffix")(u):l(u))}function l(u){return u===null||Ie(u)?(t.exit("setextHeadingLine"),e(u)):n(u)}}const xb={tokenize:vb};function vb(t){const e=this,n=t.attempt(Oa,i,t.attempt(this.parser.constructs.flowInitial,r,it(t,t.attempt(this.parser.constructs.flow,r,t.attempt(bT,r)),"linePrefix")));return n;function i(o){if(o===null){t.consume(o);return}return t.enter("lineEndingBlank"),t.consume(o),t.exit("lineEndingBlank"),e.currentConstruct=void 0,n}function r(o){if(o===null){t.consume(o);return}return t.enter("lineEnding"),t.consume(o),t.exit("lineEnding"),e.currentConstruct=void 0,n}}const _b={resolveAll:Cy()},yb=Ay("string"),Sb=Ay("text");function Ay(t){return{resolveAll:Cy(t==="text"?Mb:void 0),tokenize:e};function e(n){const i=this,r=this.parser.constructs[t],o=n.attempt(r,s,a);return s;function s(f){return u(f)?o(f):a(f)}function a(f){if(f===null){n.consume(f);return}return n.enter("data"),n.consume(f),l}function l(f){return u(f)?(n.exit("data"),o(f)):(n.consume(f),l)}function u(f){if(f===null)return!0;const c=r[f];let d=-1;if(c)for(;++d<c.length;){const h=c[d];if(!h.previous||h.previous.call(i,i.previous))return!0}return!1}}}function Cy(t){return e;function e(n,i){let r=-1,o;for(;++r<=n.length;)o===void 0?n[r]&&n[r][1].type==="data"&&(o=r,r++):(!n[r]||n[r][1].type!=="data")&&(r!==o+2&&(n[o][1].end=n[r-1][1].end,n.splice(o+2,r-o-2),r=o+2),o=void 0);return t?t(n,i):n}}function Mb(t,e){const n=new Pu;let i=0;for(;++i<=t.length;)if((i===t.length||t[i][1].type==="lineEnding")&&t[i-1][1].type==="data"){const r=t[i-1][1],o=e.sliceStream(r);let s=o.length,a=-1,l=0,u;for(;s--;){const f=o[s];if(typeof f=="string"){for(a=f.length;f.charCodeAt(a-1)===32;)l++,a--;if(a)break;a=-1}else if(f===-2)u=!0,l++;else if(f!==-1){s++;break}}if(e._contentTypeTextTrailing&&i===t.length&&(l=0),l){const f={type:i===t.length||u||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:s?a:r.start._bufferIndex+a,_index:r.start._index+s,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...f.start},r.start.offset===r.end.offset?Object.assign(r,f):n.add(i,0,[["enter",f,e],["exit",f,e]])}i++}return n.consume(t),t}const Eb={42:Mn,43:Mn,45:Mn,48:Mn,49:Mn,50:Mn,51:Mn,52:Mn,53:Mn,54:Mn,55:Mn,56:Mn,57:Mn,62:_y},wb={91:LT},Tb={[-2]:Yc,[-1]:Yc,32:Yc},bb={35:UT,42:Zl,45:[t0,Zl],60:zT,61:t0,95:Zl,96:e0,126:e0},Ab={38:Sy,92:yy},Cb={[-5]:Kc,[-4]:Kc,[-3]:Kc,33:nb,38:Sy,42:Hd,60:[aT,XT],91:rb,92:[NT,yy],93:jp,95:Hd,96:yT},Rb={null:[Hd,_b]},Pb={null:[42,95]},Lb={null:[]},kb=Object.freeze(Object.defineProperty({__proto__:null,attentionMarkers:Pb,contentInitial:wb,disable:Lb,document:Eb,flow:bb,flowInitial:Tb,insideSpan:Rb,string:Ab,text:Cb},Symbol.toStringTag,{value:"Module"}));function Ib(t,e,n){let i={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0};const r={},o=[];let s=[],a=[];const l={attempt:C(A),check:C(M),consume:g,enter:v,exit:E,interrupt:C(M,{interrupt:!0})},u={code:null,containerState:{},defineSkip:y,events:[],now:m,parser:t,previous:null,sliceSerialize:d,sliceStream:h,write:c};let f=e.tokenize.call(u,l);return e.resolveAll&&o.push(e),u;function c(R){return s=Yn(s,R),x(),s[s.length-1]!==null?[]:(S(e,0),u.events=ac(o,u.events,u),u.events)}function d(R,N){return Nb(h(R),N)}function h(R){return Db(s,R)}function m(){const{_bufferIndex:R,_index:N,line:B,column:q,offset:F}=i;return{_bufferIndex:R,_index:N,line:B,column:q,offset:F}}function y(R){r[R.line]=R.column,w()}function x(){for(;i._index<s.length;){const R=s[i._index];if(typeof R=="string"){const N=i._index;for(i._bufferIndex<0&&(i._bufferIndex=0);i._index===N&&i._bufferIndex<R.length;)p(R.charCodeAt(i._bufferIndex))}else p(R)}}function p(R){f=f(R)}function g(R){Ie(R)?(i.line++,i.column=1,i.offset+=R===-3?2:1,w()):R!==-1&&(i.column++,i.offset++),i._bufferIndex<0?i._index++:(i._bufferIndex++,i._bufferIndex===s[i._index].length&&(i._bufferIndex=-1,i._index++)),u.previous=R}function v(R,N){const B=N||{};return B.type=R,B.start=m(),u.events.push(["enter",B,u]),a.push(B),B}function E(R){const N=a.pop();return N.end=m(),u.events.push(["exit",N,u]),N}function A(R,N){S(R,N.from)}function M(R,N){N.restore()}function C(R,N){return B;function B(q,F,W){let H,V,Z,b;return Array.isArray(q)?fe(q):"tokenize"in q?fe([q]):oe(q);function oe(J){return he;function he(le){const Ce=le!==null&&J[le],De=le!==null&&J.null,ke=[...Array.isArray(Ce)?Ce:Ce?[Ce]:[],...Array.isArray(De)?De:De?[De]:[]];return fe(ke)(le)}}function fe(J){return H=J,V=0,J.length===0?W:D(J[V])}function D(J){return he;function he(le){return b=L(),Z=J,J.partial||(u.currentConstruct=J),J.name&&u.parser.constructs.disable.null.includes(J.name)?Le():J.tokenize.call(N?Object.assign(Object.create(u),N):u,l,Fe,Le)(le)}}function Fe(J){return R(Z,b),F}function Le(J){return b.restore(),++V<H.length?D(H[V]):W}}}function S(R,N){R.resolveAll&&!o.includes(R)&&o.push(R),R.resolve&&hi(u.events,N,u.events.length-N,R.resolve(u.events.slice(N),u)),R.resolveTo&&(u.events=R.resolveTo(u.events,u))}function L(){const R=m(),N=u.previous,B=u.currentConstruct,q=u.events.length,F=Array.from(a);return{from:q,restore:W};function W(){i=R,u.previous=N,u.currentConstruct=B,u.events.length=q,a=F,w()}}function w(){i.line in r&&i.column<2&&(i.column=r[i.line],i.offset+=r[i.line]-1)}}function Db(t,e){const n=e.start._index,i=e.start._bufferIndex,r=e.end._index,o=e.end._bufferIndex;let s;if(n===r)s=[t[n].slice(i,o)];else{if(s=t.slice(n,r),i>-1){const a=s[0];typeof a=="string"?s[0]=a.slice(i):s.shift()}o>0&&s.push(t[r].slice(0,o))}return s}function Nb(t,e){let n=-1;const i=[];let r;for(;++n<t.length;){const o=t[n];let s;if(typeof o=="string")s=o;else switch(o){case-5:{s="\r";break}case-4:{s=`
`;break}case-3:{s=`\r
`;break}case-2:{s=e?" ":"	";break}case-1:{if(!e&&r)continue;s=" ";break}default:s=String.fromCharCode(o)}r=o===-2,i.push(s)}return i.join("")}function Fb(t){const i={constructs:my([kb,...(t||{}).extensions||[]]),content:r(eT),defined:[],document:r(nT),flow:r(xb),lazy:{},string:r(yb),text:r(Sb)};return i;function r(o){return s;function s(a){return Ib(i,o,a)}}}function Ub(t){for(;!My(t););return t}const n0=/[\0\t\n\r]/g;function Ob(){let t=1,e="",n=!0,i;return r;function r(o,s,a){o=e+(typeof o=="string"?o.toString():new TextDecoder(s||void 0).decode(o));const l=[];let u=0;for(e="",n&&(o.charCodeAt(0)===65279&&u++,n=void 0);u<o.length;){n0.lastIndex=u;const f=n0.exec(o),c=f&&f.index!==void 0?f.index:o.length,d=o.charCodeAt(c);if(!f){e=o.slice(u);break}if(d===10&&u===c&&i)l.push(-3),i=void 0;else switch(i&&(l.push(-5),i=void 0),u<c&&(l.push(o.slice(u,c)),t+=c-u),d){case 0:{l.push(65533),t++;break}case 9:{const h=Math.ceil(t/4)*4;for(l.push(-2);t++<h;)l.push(-1);break}case 10:{l.push(-4),t=1;break}default:i=!0,t=1}u=c+1}return a&&(i&&l.push(-5),e&&l.push(e),l.push(null)),l}}const Bb=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function zb(t){return t.replace(Bb,Hb)}function Hb(t,e,n){if(e)return e;if(n.charCodeAt(0)===35){const r=n.charCodeAt(1),o=r===120||r===88;return gy(n.slice(o?2:1),o?16:10)}return Xp(n)||t}const Ry={}.hasOwnProperty;function Vb(t,e,n){return e&&typeof e=="object"&&(n=e,e=void 0),Gb(n)(Ub(Fb(n).document().write(Ob()(t,e,!0))))}function Gb(t){const e={afterExit:[],beforeEnter:[],transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:s(O),autolinkProtocol:w,autolinkEmail:w,atxHeading:s(Ge),blockQuote:s(ke),characterEscape:w,characterReference:w,codeFenced:s(vt),codeFencedFenceInfo:a,codeFencedFenceMeta:a,codeIndented:s(vt,a),codeText:s($e,a),codeTextData:w,data:w,codeFlowValue:w,definition:s(ot),definitionDestinationString:a,definitionLabelString:a,definitionTitleString:a,emphasis:s(ht),hardBreakEscape:s(Pt),hardBreakTrailing:s(Pt),htmlFlow:s(_t,a),htmlFlowData:w,htmlText:s(_t,a),htmlTextData:w,image:s(pn),label:a,link:s(O),listItem:s(Ye),listItemValue:h,listOrdered:s(Lt,d),listUnordered:s(Lt),paragraph:s(ut),reference:Fe,referenceString:a,resourceDestinationString:a,resourceTitleString:a,setextHeading:s(Ge),strong:s(ge),thematicBreak:s(P)},exit:{atxHeading:u(),atxHeadingSequence:M,autolink:u(),autolinkEmail:De,autolinkProtocol:Ce,blockQuote:u(),characterEscapeValue:R,characterReferenceMarkerHexadecimal:J,characterReferenceMarkerNumeric:J,characterReferenceValue:he,characterReference:le,codeFenced:u(p),codeFencedFence:x,codeFencedFenceInfo:m,codeFencedFenceMeta:y,codeFlowValue:R,codeIndented:u(g),codeText:u(W),codeTextData:R,data:R,definition:u(),definitionDestinationString:A,definitionLabelString:v,definitionTitleString:E,emphasis:u(),hardBreakEscape:u(B),hardBreakTrailing:u(B),htmlFlow:u(q),htmlFlowData:R,htmlText:u(F),htmlTextData:R,image:u(V),label:b,labelText:Z,lineEnding:N,link:u(H),listItem:u(),listOrdered:u(),listUnordered:u(),paragraph:u(),referenceString:Le,resourceDestinationString:oe,resourceTitleString:fe,resource:D,setextHeading:u(L),setextHeadingLineSequence:S,setextHeadingText:C,strong:u(),thematicBreak:u()}};Py(e,(t||{}).mdastExtensions||[]);const n={};return i;function i(_){let I={type:"root",children:[],position:void 0};const G={stack:[I],tokenStack:[],config:e,enter:l,exit:f,buffer:a,resume:c,data:n},Q=[],ie=[];let ne=-1;for(;++ne<_.length;)if(ie.push(_[ne]),_[ne][1].type==="listOrdered"||_[ne][1].type==="listUnordered")if(_[ne][0]==="enter")Q.push(ie.length-1);else{const K=Q.pop();o(ie,K)}for(_=ie,ne=-1;++ne<_.length;){const K=e[_[ne][0]];_[ne][0]==="enter"&&e.beforeEnter.length>0&&r(e.beforeEnter,{...G,sliceSerialize:_[ne][2].sliceSerialize},_[ne][1]),Ry.call(K,_[ne][1].type)&&K[_[ne][1].type].call({...G,sliceSerialize:_[ne][2].sliceSerialize},_[ne][1]),_[ne][0]==="exit"&&e.afterExit.length>0&&r(e.afterExit,{...G,sliceSerialize:_[ne][2].sliceSerialize},_[ne][1])}if(G.tokenStack.length>0){const K=G.tokenStack[G.tokenStack.length-1];(K[1]||i0).call(G,void 0,K[0])}for(I.position={start:fr(_.length>0?_[0][1].start:{line:1,column:1,offset:0}),end:fr(_.length>0?_[_.length-2][1].end:{line:1,column:1,offset:0})},ne=-1;++ne<e.transforms.length;)I=e.transforms[ne](I)||I;return I}function r(_,I,G){let Q=-1;for(;++Q<_.length;)_[Q].call(I,G)}function o(_,I){const G=_.length-1;let Q=I-1,ie=-1,ne=!1,K,ee,me,ye;const ue=[];for(;++Q<=G;){const Pe=_[Q];switch(Pe[1].type){case"listUnordered":case"listOrdered":case"blockQuote":{Pe[0]==="enter"?ie++:ie--,ye=void 0;break}case"lineEndingBlank":{Pe[0]==="enter"&&(K&&!ye&&!ie&&!me&&(me=Q),ye=void 0);break}case"linePrefix":case"listItemValue":case"listItemMarker":case"listItemPrefix":case"listItemPrefixWhitespace":break;default:ye=void 0}if(!ie&&Pe[0]==="enter"&&Pe[1].type==="listItemPrefix"||ie===-1&&Pe[0]==="exit"&&(Pe[1].type==="listUnordered"||Pe[1].type==="listOrdered")){if(K){let Xe=Q;for(ee=void 0;Xe--;){const U=_[Xe];if(U[1].type==="lineEnding"||U[1].type==="lineEndingBlank"){if(U[0]==="exit")continue;ee&&(_[ee][1].type="lineEndingBlank",ne=!0),U[1].type="lineEnding",ee=Xe}else if(!(U[1].type==="linePrefix"||U[1].type==="blockQuotePrefix"||U[1].type==="blockQuotePrefixWhitespace"||U[1].type==="blockQuoteMarker"||U[1].type==="listItemIndent"))break}me&&(!ee||me<ee)&&(K._spread=!0),K.end=Object.assign({},ee?_[ee][1].start:Pe[1].end),ue.push({at:ee||Q,event:["exit",K,Pe[2]]})}if(Pe[1].type==="listItemPrefix"){const Xe={type:"listItem",_spread:!1,start:Object.assign({},Pe[1].start),end:void 0};K=Xe,ue.push({at:Q,event:["enter",Xe,Pe[2]]}),me=void 0,ye=!0}}}const ce=_.splice(I);let Ue=0;for(Q=-1;++Q<ce.length;){for(;Ue<ue.length&&ue[Ue].at===I+Q;)_.push(ue[Ue++].event);_.push(ce[Q])}_[I][1]._spread=ne}function s(_,I){return G;function G(Q){l.call(this,_(Q),Q),I&&I.call(this,Q)}}function a(){this.stack.push({type:"fragment",children:[]})}function l(_,I,G){this.stack[this.stack.length-1].children.push(_),this.stack.push(_),this.tokenStack.push([I,G||void 0]),_.position={start:fr(I.start),end:void 0}}function u(_){return I;function I(G){_&&_.call(this,G),f.call(this,G)}}function f(_,I){const G=this.stack.pop(),Q=this.tokenStack.pop();if(!Q)throw new Error("Cannot close `"+_.type+"` ("+sa({start:_.start,end:_.end})+"): it’s not open");Q[0].type!==_.type&&(I?I.call(this,_,Q[0]):(Q[1]||i0).call(this,_,Q[0])),G.position.end=fr(_.end)}function c(){return sc(this.stack.pop())}function d(){this.data.expectingFirstListItemValue=!0}function h(_){if(this.data.expectingFirstListItemValue){const I=this.stack[this.stack.length-2];I.start=Number.parseInt(this.sliceSerialize(_),10),this.data.expectingFirstListItemValue=void 0}}function m(){const _=this.resume(),I=this.stack[this.stack.length-1];I.lang=_}function y(){const _=this.resume(),I=this.stack[this.stack.length-1];I.meta=_}function x(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)}function p(){const _=this.resume(),I=this.stack[this.stack.length-1];I.value=_.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0}function g(){const _=this.resume(),I=this.stack[this.stack.length-1];I.value=_.replace(/(\r?\n|\r)$/g,"")}function v(_){const I=this.resume(),G=this.stack[this.stack.length-1];G.label=I,G.identifier=pi(this.sliceSerialize(_)).toLowerCase()}function E(){const _=this.resume(),I=this.stack[this.stack.length-1];I.title=_}function A(){const _=this.resume(),I=this.stack[this.stack.length-1];I.url=_}function M(_){const I=this.stack[this.stack.length-1];if(!I.depth){const G=this.sliceSerialize(_).length;I.depth=G}}function C(){this.data.setextHeadingSlurpLineEnding=!0}function S(_){const I=this.stack[this.stack.length-1];I.depth=this.sliceSerialize(_).codePointAt(0)===61?1:2}function L(){this.data.setextHeadingSlurpLineEnding=void 0}function w(_){const G=this.stack[this.stack.length-1].children;let Q=G[G.length-1];(!Q||Q.type!=="text")&&(Q=Tt(),Q.position={start:fr(_.start),end:void 0},G.push(Q)),this.stack.push(Q)}function R(_){const I=this.stack.pop();I.value+=this.sliceSerialize(_),I.position.end=fr(_.end)}function N(_){const I=this.stack[this.stack.length-1];if(this.data.atHardBreak){const G=I.children[I.children.length-1];G.position.end=fr(_.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&e.canContainEols.includes(I.type)&&(w.call(this,_),R.call(this,_))}function B(){this.data.atHardBreak=!0}function q(){const _=this.resume(),I=this.stack[this.stack.length-1];I.value=_}function F(){const _=this.resume(),I=this.stack[this.stack.length-1];I.value=_}function W(){const _=this.resume(),I=this.stack[this.stack.length-1];I.value=_}function H(){const _=this.stack[this.stack.length-1];if(this.data.inReference){const I=this.data.referenceType||"shortcut";_.type+="Reference",_.referenceType=I,delete _.url,delete _.title}else delete _.identifier,delete _.label;this.data.referenceType=void 0}function V(){const _=this.stack[this.stack.length-1];if(this.data.inReference){const I=this.data.referenceType||"shortcut";_.type+="Reference",_.referenceType=I,delete _.url,delete _.title}else delete _.identifier,delete _.label;this.data.referenceType=void 0}function Z(_){const I=this.sliceSerialize(_),G=this.stack[this.stack.length-2];G.label=zb(I),G.identifier=pi(I).toLowerCase()}function b(){const _=this.stack[this.stack.length-1],I=this.resume(),G=this.stack[this.stack.length-1];if(this.data.inReference=!0,G.type==="link"){const Q=_.children;G.children=Q}else G.alt=I}function oe(){const _=this.resume(),I=this.stack[this.stack.length-1];I.url=_}function fe(){const _=this.resume(),I=this.stack[this.stack.length-1];I.title=_}function D(){this.data.inReference=void 0}function Fe(){this.data.referenceType="collapsed"}function Le(_){const I=this.resume(),G=this.stack[this.stack.length-1];G.label=I,G.identifier=pi(this.sliceSerialize(_)).toLowerCase(),this.data.referenceType="full"}function J(_){this.data.characterReferenceType=_.type}function he(_){const I=this.sliceSerialize(_),G=this.data.characterReferenceType;let Q;G?(Q=gy(I,G==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):Q=Xp(I);const ie=this.stack[this.stack.length-1];ie.value+=Q}function le(_){const I=this.stack.pop();I.position.end=fr(_.end)}function Ce(_){R.call(this,_);const I=this.stack[this.stack.length-1];I.url=this.sliceSerialize(_)}function De(_){R.call(this,_);const I=this.stack[this.stack.length-1];I.url="mailto:"+this.sliceSerialize(_)}function ke(){return{type:"blockquote",children:[],position:void 0}}function vt(){return{type:"code",lang:null,meta:null,value:"",position:void 0}}function $e(){return{type:"inlineCode",value:"",position:void 0}}function ot(){return{type:"definition",identifier:"",label:null,title:null,url:"",position:void 0}}function ht(){return{type:"emphasis",children:[],position:void 0}}function Ge(){return{type:"heading",depth:0,children:[],position:void 0}}function Pt(){return{type:"break",position:void 0}}function _t(){return{type:"html",value:"",position:void 0}}function pn(){return{type:"image",title:null,url:"",alt:null,position:void 0}}function O(){return{type:"link",title:null,url:"",children:[],position:void 0}}function Lt(_){return{type:"list",ordered:_.type==="listOrdered",start:null,spread:_._spread,children:[],position:void 0}}function Ye(_){return{type:"listItem",spread:_._spread,checked:null,children:[],position:void 0}}function ut(){return{type:"paragraph",children:[],position:void 0}}function ge(){return{type:"strong",children:[],position:void 0}}function Tt(){return{type:"text",value:"",position:void 0}}function P(){return{type:"thematicBreak",position:void 0}}}function fr(t){return{line:t.line,column:t.column,offset:t.offset}}function Py(t,e){let n=-1;for(;++n<e.length;){const i=e[n];Array.isArray(i)?Py(t,i):Wb(t,i)}}function Wb(t,e){let n;for(n in e)if(Ry.call(e,n))switch(n){case"canContainEols":{const i=e[n];i&&t[n].push(...i);break}case"transforms":{const i=e[n];i&&t[n].push(...i);break}case"afterExit":case"beforeEnter":{const i=e[n];i&&t[n].push(i);break}case"enter":case"exit":{const i=e[n];i&&Object.assign(t[n],i);break}}}function i0(t,e){throw t?new Error("Cannot close `"+t.type+"` ("+sa({start:t.start,end:t.end})+"): a different token (`"+e.type+"`, "+sa({start:e.start,end:e.end})+") is open"):new Error("Cannot close document, a token (`"+e.type+"`, "+sa({start:e.start,end:e.end})+") is still open")}function Xb(t){const e=this;e.parser=n;function n(i){return Vb(i,{...e.data("settings"),...t,extensions:e.data("micromarkExtensions")||[],mdastExtensions:e.data("fromMarkdownExtensions")||[]})}}function jb(t,e){const n={type:"element",tagName:"blockquote",properties:{},children:t.wrap(t.all(e),!0)};return t.patch(e,n),t.applyData(e,n)}function qb(t,e){const n={type:"element",tagName:"br",properties:{},children:[]};return t.patch(e,n),[t.applyData(e,n),{type:"text",value:`
`}]}function $b(t,e){const n=e.value?e.value+`
`:"",i={},r=e.lang?e.lang.split(/\s+/):[];r.length>0&&(i.className=["language-"+r[0]]);let o={type:"element",tagName:"code",properties:i,children:[{type:"text",value:n}]};return e.meta&&(o.data={meta:e.meta}),t.patch(e,o),o=t.applyData(e,o),o={type:"element",tagName:"pre",properties:{},children:[o]},t.patch(e,o),o}function Yb(t,e){const n={type:"element",tagName:"del",properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}function Kb(t,e){const n={type:"element",tagName:"em",properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}function Zb(t,e){const n=typeof t.options.clobberPrefix=="string"?t.options.clobberPrefix:"user-content-",i=String(e.identifier).toUpperCase(),r=Es(i.toLowerCase()),o=t.footnoteOrder.indexOf(i);let s,a=t.footnoteCounts.get(i);a===void 0?(a=0,t.footnoteOrder.push(i),s=t.footnoteOrder.length):s=o+1,a+=1,t.footnoteCounts.set(i,a);const l={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+r,id:n+"fnref-"+r+(a>1?"-"+a:""),dataFootnoteRef:!0,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(s)}]};t.patch(e,l);const u={type:"element",tagName:"sup",properties:{},children:[l]};return t.patch(e,u),t.applyData(e,u)}function Qb(t,e){const n={type:"element",tagName:"h"+e.depth,properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}function Jb(t,e){if(t.options.allowDangerousHtml){const n={type:"raw",value:e.value};return t.patch(e,n),t.applyData(e,n)}}function Ly(t,e){const n=e.referenceType;let i="]";if(n==="collapsed"?i+="[]":n==="full"&&(i+="["+(e.label||e.identifier)+"]"),e.type==="imageReference")return[{type:"text",value:"!["+e.alt+i}];const r=t.all(e),o=r[0];o&&o.type==="text"?o.value="["+o.value:r.unshift({type:"text",value:"["});const s=r[r.length-1];return s&&s.type==="text"?s.value+=i:r.push({type:"text",value:i}),r}function eA(t,e){const n=String(e.identifier).toUpperCase(),i=t.definitionById.get(n);if(!i)return Ly(t,e);const r={src:Es(i.url||"")};e.alt!==null&&e.alt!==void 0&&(r.alt=e.alt),i.title!==null&&i.title!==void 0&&(r.title=i.title);const o={type:"element",tagName:"img",properties:r,children:[]};return t.patch(e,o),t.applyData(e,o)}function tA(t,e){const n={src:Es(e.url)};e.alt!==null&&e.alt!==void 0&&(n.alt=e.alt),e.title!==null&&e.title!==void 0&&(n.title=e.title);const i={type:"element",tagName:"img",properties:n,children:[]};return t.patch(e,i),t.applyData(e,i)}function nA(t,e){const n={type:"text",value:e.value.replace(/\r?\n|\r/g," ")};t.patch(e,n);const i={type:"element",tagName:"code",properties:{},children:[n]};return t.patch(e,i),t.applyData(e,i)}function iA(t,e){const n=String(e.identifier).toUpperCase(),i=t.definitionById.get(n);if(!i)return Ly(t,e);const r={href:Es(i.url||"")};i.title!==null&&i.title!==void 0&&(r.title=i.title);const o={type:"element",tagName:"a",properties:r,children:t.all(e)};return t.patch(e,o),t.applyData(e,o)}function rA(t,e){const n={href:Es(e.url)};e.title!==null&&e.title!==void 0&&(n.title=e.title);const i={type:"element",tagName:"a",properties:n,children:t.all(e)};return t.patch(e,i),t.applyData(e,i)}function oA(t,e,n){const i=t.all(e),r=n?sA(n):ky(e),o={},s=[];if(typeof e.checked=="boolean"){const f=i[0];let c;f&&f.type==="element"&&f.tagName==="p"?c=f:(c={type:"element",tagName:"p",properties:{},children:[]},i.unshift(c)),c.children.length>0&&c.children.unshift({type:"text",value:" "}),c.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:e.checked,disabled:!0},children:[]}),o.className=["task-list-item"]}let a=-1;for(;++a<i.length;){const f=i[a];(r||a!==0||f.type!=="element"||f.tagName!=="p")&&s.push({type:"text",value:`
`}),f.type==="element"&&f.tagName==="p"&&!r?s.push(...f.children):s.push(f)}const l=i[i.length-1];l&&(r||l.type!=="element"||l.tagName!=="p")&&s.push({type:"text",value:`
`});const u={type:"element",tagName:"li",properties:o,children:s};return t.patch(e,u),t.applyData(e,u)}function sA(t){let e=!1;if(t.type==="list"){e=t.spread||!1;const{children:n}=t;let i=-1;for(;!e&&++i<n.length;)e=ky(n[i])}return e}function ky(t){const{spread:e}=t;return e??t.children.length>1}function aA(t,e){const n={},i=t.all(e);let r=-1;for(typeof e.start=="number"&&e.start!==1&&(n.start=e.start);++r<i.length;){const s=i[r];if(s.type==="element"&&s.tagName==="li"&&s.properties&&Array.isArray(s.properties.className)&&s.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}const o={type:"element",tagName:e.ordered?"ol":"ul",properties:n,children:t.wrap(i,!0)};return t.patch(e,o),t.applyData(e,o)}function lA(t,e){const n={type:"element",tagName:"p",properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}function uA(t,e){const n={type:"root",children:t.wrap(t.all(e))};return t.patch(e,n),t.applyData(e,n)}function cA(t,e){const n={type:"element",tagName:"strong",properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}function fA(t,e){const n=t.all(e),i=n.shift(),r=[];if(i){const s={type:"element",tagName:"thead",properties:{},children:t.wrap([i],!0)};t.patch(e.children[0],s),r.push(s)}if(n.length>0){const s={type:"element",tagName:"tbody",properties:{},children:t.wrap(n,!0)},a=Hp(e.children[1]),l=ly(e.children[e.children.length-1]);a&&l&&(s.position={start:a,end:l}),r.push(s)}const o={type:"element",tagName:"table",properties:{},children:t.wrap(r,!0)};return t.patch(e,o),t.applyData(e,o)}function dA(t,e,n){const i=n?n.children:void 0,o=(i?i.indexOf(e):1)===0?"th":"td",s=n&&n.type==="table"?n.align:void 0,a=s?s.length:e.children.length;let l=-1;const u=[];for(;++l<a;){const c=e.children[l],d={},h=s?s[l]:void 0;h&&(d.align=h);let m={type:"element",tagName:o,properties:d,children:[]};c&&(m.children=t.all(c),t.patch(c,m),m=t.applyData(c,m)),u.push(m)}const f={type:"element",tagName:"tr",properties:{},children:t.wrap(u,!0)};return t.patch(e,f),t.applyData(e,f)}function hA(t,e){const n={type:"element",tagName:"td",properties:{},children:t.all(e)};return t.patch(e,n),t.applyData(e,n)}const r0=9,o0=32;function pA(t){const e=String(t),n=/\r?\n|\r/g;let i=n.exec(e),r=0;const o=[];for(;i;)o.push(s0(e.slice(r,i.index),r>0,!0),i[0]),r=i.index+i[0].length,i=n.exec(e);return o.push(s0(e.slice(r),r>0,!1)),o.join("")}function s0(t,e,n){let i=0,r=t.length;if(e){let o=t.codePointAt(i);for(;o===r0||o===o0;)i++,o=t.codePointAt(i)}if(n){let o=t.codePointAt(r-1);for(;o===r0||o===o0;)r--,o=t.codePointAt(r-1)}return r>i?t.slice(i,r):""}function mA(t,e){const n={type:"text",value:pA(String(e.value))};return t.patch(e,n),t.applyData(e,n)}function gA(t,e){const n={type:"element",tagName:"hr",properties:{},children:[]};return t.patch(e,n),t.applyData(e,n)}const xA={blockquote:jb,break:qb,code:$b,delete:Yb,emphasis:Kb,footnoteReference:Zb,heading:Qb,html:Jb,imageReference:eA,image:tA,inlineCode:nA,linkReference:iA,link:rA,listItem:oA,list:aA,paragraph:lA,root:uA,strong:cA,table:fA,tableCell:hA,tableRow:dA,text:mA,thematicBreak:gA,toml:ul,yaml:ul,definition:ul,footnoteDefinition:ul};function ul(){}const Iy=-1,lc=0,la=1,Lu=2,qp=3,$p=4,Yp=5,Kp=6,Dy=7,Ny=8,{defineProperty:vA}=Object,Fy=typeof self=="object"?self:globalThis,a0=(t,e)=>{switch(t){case"Function":case"SharedWorker":case"Worker":case"eval":case"setInterval":case"setTimeout":throw new TypeError("unable to deserialize "+t)}return new Fy[t](e)},_A=(t,e)=>{const n=(r,o)=>(t.set(o,r),r),i=r=>{if(t.has(r))return t.get(r);const[o,s]=e[r];switch(o){case lc:case Iy:return n(s,r);case la:{const a=n([],r);for(const l of s)a.push(i(l));return a}case Lu:{const a=n({},r);for(const[l,u]of s){const f=i(l),c=i(u);f==="__proto__"?vA(a,f,{value:c,configurable:!0,enumerable:!0,writable:!0}):a[f]=c}return a}case qp:return n(new Date(s),r);case $p:{const{source:a,flags:l}=s;return n(new RegExp(a,l),r)}case Yp:{const a=n(new Map,r);for(const[l,u]of s)a.set(i(l),i(u));return a}case Kp:{const a=n(new Set,r);for(const l of s)a.add(i(l));return a}case Dy:{const{name:a,message:l}=s;return n(typeof Fy[a]=="function"?a0(a,l):new Error(l),r)}case Ny:return n(BigInt(s),r);case"BigInt":return n(Object(BigInt(s)),r);case"ArrayBuffer":return n(new Uint8Array(s).buffer,s);case"DataView":{const{buffer:a}=new Uint8Array(s);return n(new DataView(a),s)}case"-0":return-0}return n(a0(o,s),r)};return i},l0=t=>_A(new Map,t)(0),Kr="",{toString:yA}={},{keys:SA,is:MA}=Object,Fs=t=>{const e=typeof t;if(e!=="object"||!t)return[lc,e];const n=yA.call(t).slice(8,-1);switch(n){case"Array":return[la,Kr];case"Object":return[Lu,Kr];case"Date":return[qp,Kr];case"RegExp":return[$p,Kr];case"Map":return[Yp,Kr];case"Set":return[Kp,Kr];case"DataView":return[la,n]}return n.includes("Array")?[la,n]:t instanceof Error?[Dy,t.name||"Error"]:[Lu,n]},cl=([t,e])=>t===lc&&(e==="function"||e==="symbol"),EA=(t,e,n,i)=>{const r=(s,a)=>{const l=i.push(s)-1;return n.set(a,l),l},o=s=>{if(n.has(s))return n.get(s);let[a,l]=Fs(s);switch(a){case lc:{let f=s;switch(l){case"bigint":a=Ny,f=s.toString();break;case"number":if(!s&&MA(s,-0))return i.push(["-0"])-1;break;case"function":case"symbol":if(t)throw new TypeError("unable to serialize "+l);f=null;break;case"undefined":return r([Iy],s)}return r([a,f],s)}case la:{if(l){let d=s;return l==="DataView"?d=new Uint8Array(s.buffer):l==="ArrayBuffer"&&(d=new Uint8Array(s)),r([l,[...d]],s)}const f=[],c=r([a,f],s);for(const d of s)f.push(o(d));return c}case Lu:{if(l)switch(l){case"BigInt":return r([l,s.toString()],s);case"Boolean":case"Number":case"String":return r([l,s.valueOf()],s)}if(e&&"toJSON"in s)return o(s.toJSON());const f=[],c=r([a,f],s);for(const d of SA(s))(t||!cl(Fs(s[d])))&&f.push([o(d),o(s[d])]);return c}case qp:return r([a,isNaN(s.getTime())?Kr:s.toISOString()],s);case $p:{const{source:f,flags:c}=s;return r([a,{source:f,flags:c}],s)}case Yp:{const f=[],c=r([a,f],s);for(const[d,h]of s)(t||!(cl(Fs(d))||cl(Fs(h))))&&f.push([o(d),o(h)]);return c}case Kp:{const f=[],c=r([a,f],s);for(const d of s)(t||!cl(Fs(d)))&&f.push(o(d));return c}}const{message:u}=s;return r([a,{name:l,message:u}],s)};return o},u0=(t,{json:e,lossy:n}={})=>{const i=[];return EA(!(e||n),!!e,new Map,i)(t),i},ku=typeof structuredClone=="function"?(t,e)=>e&&("json"in e||"lossy"in e)?l0(u0(t,e)):structuredClone(t):(t,e)=>l0(u0(t,e));function wA(t,e){const n=[{type:"text",value:"↩"}];return e>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(e)}]}),n}function TA(t,e){return"Back to reference "+(t+1)+(e>1?"-"+e:"")}function bA(t){const e=typeof t.options.clobberPrefix=="string"?t.options.clobberPrefix:"user-content-",n=t.options.footnoteBackContent||wA,i=t.options.footnoteBackLabel||TA,r=t.options.footnoteLabel||"Footnotes",o=t.options.footnoteLabelTagName||"h2",s=t.options.footnoteLabelProperties||{className:["sr-only"]},a=[],l=[];let u=-1;for(;++u<t.footnoteOrder.length;){const f=t.footnoteById.get(t.footnoteOrder[u]);f&&(a[u]=t.all(f))}for(u=-1;++u<t.footnoteOrder.length;){const f=t.footnoteById.get(t.footnoteOrder[u]);if(!f)continue;const c=a[u],d=String(f.identifier).toUpperCase(),h=Es(d.toLowerCase());let m=0;const y=[],x=t.footnoteCounts.get(d);for(;x!==void 0&&++m<=x;){y.length>0&&y.push({type:"text",value:" "});let v=typeof n=="string"?n:n(u,m);typeof v=="string"&&(v={type:"text",value:v}),y.push({type:"element",tagName:"a",properties:{href:"#"+e+"fnref-"+h+(m>1?"-"+m:""),dataFootnoteBackref:"",ariaLabel:typeof i=="string"?i:i(u,m),className:["data-footnote-backref"]},children:Array.isArray(v)?v:[v]})}const p=c[c.length-1];if(p&&p.type==="element"&&p.tagName==="p"){const v=p.children[p.children.length-1];v&&v.type==="text"?v.value+=" ":p.children.push({type:"text",value:" "}),p.children.push(...y)}else c.push(...y);const g={type:"element",tagName:"li",properties:{id:e+"fn-"+h},children:t.wrap(c,!0)};t.patch(f,g),l.push(g)}if(l.length!==0)return{type:"element",tagName:"section",properties:{dataFootnotes:!0,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...ku(s),id:"footnote-label"},children:[{type:"text",value:r}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:t.wrap(l,!0)},{type:"text",value:`
`}]}}const uc=function(t){if(t==null)return PA;if(typeof t=="function")return cc(t);if(typeof t=="object")return Array.isArray(t)?AA(t):CA(t);if(typeof t=="string")return RA(t);throw new Error("Expected function, string, or object as test")};function AA(t){const e=[];let n=-1;for(;++n<t.length;)e[n]=uc(t[n]);return cc(i);function i(...r){let o=-1;for(;++o<e.length;)if(e[o].apply(this,r))return!0;return!1}}function CA(t){const e=t;return cc(n);function n(i){const r=i;let o;for(o in t)if(r[o]!==e[o])return!1;return!0}}function RA(t){return cc(e);function e(n){return n&&n.type===t}}function cc(t){return e;function e(n,i,r){return!!(LA(n)&&t.call(this,n,typeof i=="number"?i:void 0,r||void 0))}}function PA(){return!0}function LA(t){return t!==null&&typeof t=="object"&&"type"in t}const Uy=[],kA=!0,ua=!1,Wd="skip";function Xd(t,e,n,i){if(!t||typeof t!="object")throw new Error("Unexpected value `"+t+"` for `tree`, expected node");let r=!0,o,s,a,l;if(typeof n=="function"||n&&typeof n=="object"?(o=e,s=n,i&&(r=!1)):(s=e,n&&(r=!1)),typeof s=="function")a=s;else if(s&&typeof s=="object"){if(!(s.enter===null||s.enter===void 0))if(typeof s.enter=="function")a=s.enter;else throw new Error("Unexpected value `"+s.enter+"` for `visitors.enter`, expected optional visitor");if(typeof s.exit=="function")l=s.exit;else throw new Error("Unexpected value `"+s.exit+"` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)")}else throw new Error("Unexpected value `"+s+"` for `enter` or `visitors`, expected visitor or object with visitors");const u=uc(o),f=r?1:-1;c(t,void 0,[])();function c(d,h,m){const y=d&&typeof d=="object"?d:{};if(typeof y.type=="string"){const p=typeof y.tagName=="string"?y.tagName:typeof y.name=="string"?y.name:void 0;Object.defineProperty(x,"name",{value:"node ("+(d.type+(p?"<"+p+">":""))+")"})}return x;function x(){const p=!o||u(d,h,m[m.length-1]||void 0);let g=Uy;if(a&&p&&(g=c0(a(d,m,h)),g[0]===ua))return g;if("children"in d&&d.children){const v=d;if(v.children&&g[0]!==Wd){let E=(r?-1:v.children.length)+f;const A=[...m,v];for(;E>-1&&E<v.children.length;){const M=v.children[E],C=c(M,E,A)();if(C[0]===ua)return C;E=typeof C[1]=="number"?C[1]:E+f}}}if(l&&p){const v=c0(l(d,m,h));if(v[0]===Wd)throw new Error("Unexpected value `"+v[0]+"` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing");if(v[0]===ua||typeof v[1]=="number")return v}return g}}}function c0(t){return Array.isArray(t)?t:typeof t=="number"?[kA,t]:t==null?Uy:[t]}function fc(t,e,n,i){let r,o,s;o=e,s=n,typeof o=="function"?Xd(t,r,jd(o),s):Xd(t,r,IA(o),s)}function IA(t){return!t||typeof t!="object"?t:{enter:typeof t.enter=="function"?jd(t.enter):t.enter,exit:typeof t.exit=="function"?jd(t.exit):t.exit}}function jd(t){return e;function e(n,i,r){return t(n,r,i[i.length-1])}}const qd={}.hasOwnProperty,DA={};function NA(t,e){const n=e||DA,i=new Map,r=new Map,o=new Map,s={...xA,...n.handlers},a={all:u,applyData:UA,definitionById:i,footnoteById:r,footnoteCounts:o,footnoteOrder:[],handlers:s,one:l,options:n,patch:FA,wrap:BA};return fc(t,function(f){if(f.type==="definition"||f.type==="footnoteDefinition"){const c=String(f.identifier).toUpperCase();f.type==="definition"?i.has(c)||i.set(c,f):r.has(c)||r.set(c,f)}}),a;function l(f,c){const{type:d}=f,h=a.handlers[d];if(qd.call(a.handlers,d)&&h)return h(a,f,c);if(a.options.passThrough&&a.options.passThrough.includes(d)){if("children"in f){const{children:y,...x}=f;return{...ku(x),children:a.all(f)}}return ku(f)}return(a.options.unknownHandler||OA)(a,f,c)}function u(f){const c=[];if("children"in f){const d=f.children;let h=-1;for(;++h<d.length;){const m=a.one(d[h],f);if(m){if(h&&d[h-1].type==="break"&&(!Array.isArray(m)&&m.type==="text"&&(m.value=f0(m.value)),!Array.isArray(m)&&m.type==="element")){const y=m.children[0];y&&y.type==="text"&&(y.value=f0(y.value))}Array.isArray(m)?c.push(...m):c.push(m)}}}return c}}function FA(t,e){t.position&&(e.position=Tw(t))}function UA(t,e){let n=e;if(t&&t.data){const{hChildren:i,hName:r,hProperties:o}=t.data;if(typeof r=="string")if(n.type==="element")n.tagName=r;else{const s="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:s}}n.type==="element"&&o&&Object.assign(n.properties,ku(o)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i)}return n}function OA(t,e){const n=e.data||{},i="value"in e&&!(qd.call(n,"hProperties")||qd.call(n,"hChildren"))?{type:"text",value:e.value}:{type:"element",tagName:"div",properties:{},children:t.all(e)};return t.patch(e,i),t.applyData(e,i)}function BA(t,e){const n=[];let i=-1;for(e&&n.push({type:"text",value:`
`});++i<t.length;)i&&n.push({type:"text",value:`
`}),n.push(t[i]);return e&&t.length>0&&n.push({type:"text",value:`
`}),n}function f0(t){let e=0,n=t.charCodeAt(e);for(;n===9||n===32;)e++,n=t.charCodeAt(e);return t.slice(e)}function d0(t,e){const n=NA(t,e),i=n.one(t,void 0),r=bA(n),o=Array.isArray(i)?{type:"root",children:i}:i||{type:"root",children:[]};return r&&o.children.push({type:"text",value:`
`},r),o}function zA(t,e){return t&&"run"in t?async function(n,i){const r=d0(n,{file:i,...e});await t.run(r,i)}:function(n,i){return d0(n,{file:i,...t||e})}}function h0(t){if(t)throw t}var Ql=Object.prototype.hasOwnProperty,Oy=Object.prototype.toString,p0=Object.defineProperty,m0=Object.getOwnPropertyDescriptor,g0=function(e){return typeof Array.isArray=="function"?Array.isArray(e):Oy.call(e)==="[object Array]"},x0=function(e){if(!e||Oy.call(e)!=="[object Object]")return!1;var n=Ql.call(e,"constructor"),i=e.constructor&&e.constructor.prototype&&Ql.call(e.constructor.prototype,"isPrototypeOf");if(e.constructor&&!n&&!i)return!1;var r;for(r in e);return typeof r>"u"||Ql.call(e,r)},v0=function(e,n){p0&&n.name==="__proto__"?p0(e,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):e[n.name]=n.newValue},_0=function(e,n){if(n==="__proto__")if(Ql.call(e,n)){if(m0)return m0(e,n).value}else return;return e[n]},HA=function t(){var e,n,i,r,o,s,a=arguments[0],l=1,u=arguments.length,f=!1;for(typeof a=="boolean"&&(f=a,a=arguments[1]||{},l=2),(a==null||typeof a!="object"&&typeof a!="function")&&(a={});l<u;++l)if(e=arguments[l],e!=null)for(n in e)i=_0(a,n),r=_0(e,n),a!==r&&(f&&r&&(x0(r)||(o=g0(r)))?(o?(o=!1,s=i&&g0(i)?i:[]):s=i&&x0(i)?i:{},v0(a,{name:n,newValue:t(f,s,r)})):typeof r<"u"&&v0(a,{name:n,newValue:r}));return a};const Zc=Ox(HA);function $d(t){if(typeof t!="object"||t===null)return!1;const e=Object.getPrototypeOf(t);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in t)&&!(Symbol.iterator in t)}function VA(){const t=[],e={run:n,use:i};return e;function n(...r){let o=-1;const s=r.pop();if(typeof s!="function")throw new TypeError("Expected function as last argument, not "+s);a(null,...r);function a(l,...u){const f=t[++o];let c=-1;if(l){s(l);return}for(;++c<r.length;)(u[c]===null||u[c]===void 0)&&(u[c]=r[c]);r=u,f?GA(f,a)(...u):s(null,...u)}}function i(r){if(typeof r!="function")throw new TypeError("Expected `middelware` to be a function, not "+r);return t.push(r),e}}function GA(t,e){let n;return i;function i(...s){const a=t.length>s.length;let l;a&&s.push(r);try{l=t.apply(this,s)}catch(u){const f=u;if(a&&n)throw f;return r(f)}a||(l&&l.then&&typeof l.then=="function"?l.then(o,r):l instanceof Error?r(l):o(l))}function r(s,...a){n||(n=!0,e(s,...a))}function o(s){r(null,s)}}const Mi={basename:WA,dirname:XA,extname:jA,join:qA,sep:"/"};function WA(t,e){if(e!==void 0&&typeof e!="string")throw new TypeError('"ext" argument must be a string');Ba(t);let n=0,i=-1,r=t.length,o;if(e===void 0||e.length===0||e.length>t.length){for(;r--;)if(t.codePointAt(r)===47){if(o){n=r+1;break}}else i<0&&(o=!0,i=r+1);return i<0?"":t.slice(n,i)}if(e===t)return"";let s=-1,a=e.length-1;for(;r--;)if(t.codePointAt(r)===47){if(o){n=r+1;break}}else s<0&&(o=!0,s=r+1),a>-1&&(t.codePointAt(r)===e.codePointAt(a--)?a<0&&(i=r):(a=-1,i=s));return n===i?i=s:i<0&&(i=t.length),t.slice(n,i)}function XA(t){if(Ba(t),t.length===0)return".";let e=-1,n=t.length,i;for(;--n;)if(t.codePointAt(n)===47){if(i){e=n;break}}else i||(i=!0);return e<0?t.codePointAt(0)===47?"/":".":e===1&&t.codePointAt(0)===47?"//":t.slice(0,e)}function jA(t){Ba(t);let e=t.length,n=-1,i=0,r=-1,o=0,s;for(;e--;){const a=t.codePointAt(e);if(a===47){if(s){i=e+1;break}continue}n<0&&(s=!0,n=e+1),a===46?r<0?r=e:o!==1&&(o=1):r>-1&&(o=-1)}return r<0||n<0||o===0||o===1&&r===n-1&&r===i+1?"":t.slice(r,n)}function qA(...t){let e=-1,n;for(;++e<t.length;)Ba(t[e]),t[e]&&(n=n===void 0?t[e]:n+"/"+t[e]);return n===void 0?".":$A(n)}function $A(t){Ba(t);const e=t.codePointAt(0)===47;let n=YA(t,!e);return n.length===0&&!e&&(n="."),n.length>0&&t.codePointAt(t.length-1)===47&&(n+="/"),e?"/"+n:n}function YA(t,e){let n="",i=0,r=-1,o=0,s=-1,a,l;for(;++s<=t.length;){if(s<t.length)a=t.codePointAt(s);else{if(a===47)break;a=47}if(a===47){if(!(r===s-1||o===1))if(r!==s-1&&o===2){if(n.length<2||i!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(l=n.lastIndexOf("/"),l!==n.length-1){l<0?(n="",i=0):(n=n.slice(0,l),i=n.length-1-n.lastIndexOf("/")),r=s,o=0;continue}}else if(n.length>0){n="",i=0,r=s,o=0;continue}}e&&(n=n.length>0?n+"/..":"..",i=2)}else n.length>0?n+="/"+t.slice(r+1,s):n=t.slice(r+1,s),i=s-r-1;r=s,o=0}else a===46&&o>-1?o++:o=-1}return n}function Ba(t){if(typeof t!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(t))}const KA={cwd:ZA};function ZA(){return"/"}function Yd(t){return!!(t!==null&&typeof t=="object"&&"href"in t&&t.href&&"protocol"in t&&t.protocol&&t.auth===void 0)}function QA(t){if(typeof t=="string")t=new URL(t);else if(!Yd(t)){const e=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+t+"`");throw e.code="ERR_INVALID_ARG_TYPE",e}if(t.protocol!=="file:"){const e=new TypeError("The URL must be of scheme file");throw e.code="ERR_INVALID_URL_SCHEME",e}return JA(t)}function JA(t){if(t.hostname!==""){const i=new TypeError('File URL host must be "localhost" or empty on darwin');throw i.code="ERR_INVALID_FILE_URL_HOST",i}const e=t.pathname;let n=-1;for(;++n<e.length;)if(e.codePointAt(n)===37&&e.codePointAt(n+1)===50){const i=e.codePointAt(n+2);if(i===70||i===102){const r=new TypeError("File URL path must not include encoded / characters");throw r.code="ERR_INVALID_FILE_URL_PATH",r}}return decodeURIComponent(e)}const Qc=["history","path","basename","stem","extname","dirname"];class By{constructor(e){let n;e?Yd(e)?n={path:e}:typeof e=="string"||eC(e)?n={value:e}:n=e:n={},this.cwd="cwd"in n?"":KA.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let i=-1;for(;++i<Qc.length;){const o=Qc[i];o in n&&n[o]!==void 0&&n[o]!==null&&(this[o]=o==="history"?[...n[o]]:n[o])}let r;for(r in n)Qc.includes(r)||(this[r]=n[r])}get basename(){return typeof this.path=="string"?Mi.basename(this.path):void 0}set basename(e){ef(e,"basename"),Jc(e,"basename"),this.path=Mi.join(this.dirname||"",e)}get dirname(){return typeof this.path=="string"?Mi.dirname(this.path):void 0}set dirname(e){y0(this.basename,"dirname"),this.path=Mi.join(e||"",this.basename)}get extname(){return typeof this.path=="string"?Mi.extname(this.path):void 0}set extname(e){if(Jc(e,"extname"),y0(this.dirname,"extname"),e){if(e.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(e.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Mi.join(this.dirname,this.stem+(e||""))}get path(){return this.history[this.history.length-1]}set path(e){Yd(e)&&(e=QA(e)),ef(e,"path"),this.path!==e&&this.history.push(e)}get stem(){return typeof this.path=="string"?Mi.basename(this.path,this.extname):void 0}set stem(e){ef(e,"stem"),Jc(e,"stem"),this.path=Mi.join(this.dirname||"",e+(this.extname||""))}fail(e,n,i){const r=this.message(e,n,i);throw r.fatal=!0,r}info(e,n,i){const r=this.message(e,n,i);return r.fatal=void 0,r}message(e,n,i){const r=new oc(e,n,i);return this.path&&(r.name=this.path+":"+r.name,r.file=this.path),r.fatal=!1,this.messages.push(r),r}toString(e){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(e||void 0).decode(this.value)}}function Jc(t,e){if(t&&t.includes(Mi.sep))throw new Error("`"+e+"` cannot be a path: did not expect `"+Mi.sep+"`")}function ef(t,e){if(!t)throw new Error("`"+e+"` cannot be empty")}function y0(t,e){if(!t)throw new Error("Setting `"+e+"` requires `path` to be set too")}function eC(t){return!!(t&&typeof t=="object"&&"byteLength"in t&&"byteOffset"in t)}const tC=function(t){const i=this.constructor.prototype,r=i[t],o=function(){return r.apply(o,arguments)};return Object.setPrototypeOf(o,i),o},nC={}.hasOwnProperty;class Zp extends tC{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=VA()}copy(){const e=new Zp;let n=-1;for(;++n<this.attachers.length;){const i=this.attachers[n];e.use(...i)}return e.data(Zc(!0,{},this.namespace)),e}data(e,n){return typeof e=="string"?arguments.length===2?(rf("data",this.frozen),this.namespace[e]=n,this):nC.call(this.namespace,e)&&this.namespace[e]||void 0:e?(rf("data",this.frozen),this.namespace=e,this):this.namespace}freeze(){if(this.frozen)return this;const e=this;for(;++this.freezeIndex<this.attachers.length;){const[n,...i]=this.attachers[this.freezeIndex];if(i[0]===!1)continue;i[0]===!0&&(i[0]=void 0);const r=n.call(e,...i);typeof r=="function"&&this.transformers.use(r)}return this.frozen=!0,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(e){this.freeze();const n=fl(e),i=this.parser||this.Parser;return tf("parse",i),i(String(n),n)}process(e,n){const i=this;return this.freeze(),tf("process",this.parser||this.Parser),nf("process",this.compiler||this.Compiler),n?r(void 0,n):new Promise(r);function r(o,s){const a=fl(e),l=i.parse(a);i.run(l,a,function(f,c,d){if(f||!c||!d)return u(f);const h=c,m=i.stringify(h,d);oC(m)?d.value=m:d.result=m,u(f,d)});function u(f,c){f||!c?s(f):o?o(c):n(void 0,c)}}}processSync(e){let n=!1,i;return this.freeze(),tf("processSync",this.parser||this.Parser),nf("processSync",this.compiler||this.Compiler),this.process(e,r),M0("processSync","process",n),i;function r(o,s){n=!0,h0(o),i=s}}run(e,n,i){S0(e),this.freeze();const r=this.transformers;return!i&&typeof n=="function"&&(i=n,n=void 0),i?o(void 0,i):new Promise(o);function o(s,a){const l=fl(n);r.run(e,l,u);function u(f,c,d){const h=c||e;f?a(f):s?s(h):i(void 0,h,d)}}}runSync(e,n){let i=!1,r;return this.run(e,n,o),M0("runSync","run",i),r;function o(s,a){h0(s),r=a,i=!0}}stringify(e,n){this.freeze();const i=fl(n),r=this.compiler||this.Compiler;return nf("stringify",r),S0(e),r(e,i)}use(e,...n){const i=this.attachers,r=this.namespace;if(rf("use",this.frozen),e!=null)if(typeof e=="function")l(e,n);else if(typeof e=="object")Array.isArray(e)?a(e):s(e);else throw new TypeError("Expected usable value, not `"+e+"`");return this;function o(u){if(typeof u=="function")l(u,[]);else if(typeof u=="object")if(Array.isArray(u)){const[f,...c]=u;l(f,c)}else s(u);else throw new TypeError("Expected usable value, not `"+u+"`")}function s(u){if(!("plugins"in u)&&!("settings"in u))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");a(u.plugins),u.settings&&(r.settings=Zc(!0,r.settings,u.settings))}function a(u){let f=-1;if(u!=null)if(Array.isArray(u))for(;++f<u.length;){const c=u[f];o(c)}else throw new TypeError("Expected a list of plugins, not `"+u+"`")}function l(u,f){let c=-1,d=-1;for(;++c<i.length;)if(i[c][0]===u){d=c;break}if(d===-1)i.push([u,...f]);else if(f.length>0){let[h,...m]=f;const y=i[d][1];$d(y)&&$d(h)&&(h=Zc(!0,y,h)),i[d]=[u,h,...m]}}}}const iC=new Zp().freeze();function tf(t,e){if(typeof e!="function")throw new TypeError("Cannot `"+t+"` without `parser`")}function nf(t,e){if(typeof e!="function")throw new TypeError("Cannot `"+t+"` without `compiler`")}function rf(t,e){if(e)throw new Error("Cannot call `"+t+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function S0(t){if(!$d(t)||typeof t.type!="string")throw new TypeError("Expected node, got `"+t+"`")}function M0(t,e,n){if(!n)throw new Error("`"+t+"` finished async. Use `"+e+"` instead")}function fl(t){return rC(t)?t:new By(t)}function rC(t){return!!(t&&typeof t=="object"&&"message"in t&&"messages"in t)}function oC(t){return typeof t=="string"||sC(t)}function sC(t){return!!(t&&typeof t=="object"&&"byteLength"in t&&"byteOffset"in t)}const aC="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",E0=[],w0={allowDangerousHtml:!0},lC=/^(https?|ircs?|mailto|xmpp)$/i,uC=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function cC(t){const e=fC(t),n=dC(t);return hC(e.runSync(e.parse(n),n),t)}function fC(t){const e=t.rehypePlugins||E0,n=t.remarkPlugins||E0,i=t.remarkRehypeOptions?{...t.remarkRehypeOptions,...w0}:w0;return iC().use(Xb).use(n).use(zA,i).use(e)}function dC(t){const e=t.children||"",n=new By;return typeof e=="string"&&(n.value=e),n}function hC(t,e){const n=e.allowedElements,i=e.allowElement,r=e.components,o=e.disallowedElements,s=e.skipHtml,a=e.unwrapDisallowed,l=e.urlTransform||pC;for(const f of uC)Object.hasOwn(e,f.from)&&(""+f.from+(f.to?"use `"+f.to+"` instead":"remove it")+aC+f.id,void 0);return e.className&&(t={type:"element",tagName:"div",properties:{className:e.className},children:t.type==="root"?t.children:[t]}),fc(t,u),Lw(t,{Fragment:$.Fragment,components:r,ignoreInvalidStyle:!0,jsx:$.jsx,jsxs:$.jsxs,passKeys:!0,passNode:!0});function u(f,c,d){if(f.type==="raw"&&d&&typeof c=="number")return s?d.children.splice(c,1):d.children[c]={type:"text",value:f.value},c;if(f.type==="element"){let h;for(h in $c)if(Object.hasOwn($c,h)&&Object.hasOwn(f.properties,h)){const m=f.properties[h],y=$c[h];(y===null||y.includes(f.tagName))&&(f.properties[h]=l(String(m||""),h,f))}}if(f.type==="element"){let h=n?!n.includes(f.tagName):o?o.includes(f.tagName):!1;if(!h&&i&&typeof c=="number"&&(h=!i(f,c,d)),h&&d&&typeof c=="number")return a&&f.children?d.children.splice(c,1,...f.children):d.children.splice(c,1),c}}}function pC(t){const e=t.indexOf(":"),n=t.indexOf("?"),i=t.indexOf("#"),r=t.indexOf("/");return e===-1||r!==-1&&e>r||n!==-1&&e>n||i!==-1&&e>i||lC.test(t.slice(0,e))?t:""}function T0(t,e){const n=String(t);if(typeof e!="string")throw new TypeError("Expected character");let i=0,r=n.indexOf(e);for(;r!==-1;)i++,r=n.indexOf(e,r+e.length);return i}function mC(t){if(typeof t!="string")throw new TypeError("Expected a string");return t.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function gC(t,e,n){const r=uc((n||{}).ignore||[]),o=xC(e);let s=-1;for(;++s<o.length;)Xd(t,a);function a(u,f,c){if(u.type==="text"&&typeof c=="number")return l(u,f,c);if(r(u,c,f[f.length-1]))return Wd}function l(u,f,c){const d=f[f.length-1],h=o[s][0],m=o[s][1];let y=0,x=!1,p=[];h.lastIndex=0;let g=h.exec(u.value);for(;g;){const E=g.index,A={index:g.index,input:g.input,stack:[...f,u]};let M=m(...g,A);if(typeof M=="string"&&(M=M.length>0?{type:"text",value:M}:void 0),M!==!1){if(y!==E&&v({type:"text",value:u.value.slice(y,E)}),Array.isArray(M))for(const C of M)v(C);else M&&v(M);y=E+g[0].length,x=!0}if(M===!1||g[0].length===0){const C=u.value.codePointAt(E)||0;h.lastIndex=E+(/[uv]/.test(h.flags)&&C>65535?2:1)}if(!h.global)break;g=h.exec(u.value)}return x?(y<u.value.length&&v({type:"text",value:u.value.slice(y)}),d.children.splice(c,1,...p)):p=[u],c+p.length;function v(E){const A=p[p.length-1];A&&A.type==="text"&&E.type==="text"?A.value+=E.value:p.push(E)}}}function xC(t){if(!Array.isArray(t))throw new TypeError("Expected find and replace tuple or list of tuples");const e=[],n=!t[0]||Array.isArray(t[0])?t:[t];let i=-1;for(;++i<n.length;){const r=n[i];e.push([vC(r[0]),_C(r[1])])}return e}function vC(t){return typeof t=="string"?new RegExp(mC(t),"g"):t}function _C(t){return typeof t=="function"?t:function(){return t}}const of="phrasing",sf=["autolink","link","image","label"];function yC(){return{transforms:[AC],enter:{literalAutolink:MC,literalAutolinkEmail:af,literalAutolinkHttp:af,literalAutolinkWww:af},exit:{literalAutolink:bC,literalAutolinkEmail:TC,literalAutolinkHttp:EC,literalAutolinkWww:wC}}}function SC(){return{unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:of,notInConstruct:sf},{character:".",before:"[Ww]{3}",inConstruct:of,notInConstruct:sf},{character:":",before:"[PSps]",after:"\\/",inConstruct:of,notInConstruct:sf}]}}function MC(t){this.enter({type:"link",title:null,url:"",children:[],position:void 0},t)}function af(t){this.config.enter.autolinkProtocol.call(this,t)}function EC(t){this.config.exit.autolinkProtocol.call(this,t)}function wC(t){this.config.exit.data.call(this,t);const e=this.stack[this.stack.length-1];e.type,e.url="http://"+this.sliceSerialize(t)}function TC(t){this.config.exit.autolinkEmail.call(this,t)}function bC(t){this.exit(t)}function AC(t){gC(t,[[new RegExp("(?<![\\da-z])(https?:\\/\\/|www(?=\\.))([\\w-]*\\.[\\w\\-.]*)([^\\t\\n\\r ]*)","gi"),CC],[new RegExp("(?<![\\w+\\-.@])xmpp:([\\w+\\-.]+)@([\\w-]+(?:\\.[\\w-]+)+)(\\/(?:[\\w\\-/]|\\.(?=[\\dA-Za-z]))*)?","g"),LC],[new RegExp("(?<![\\w+\\-.@])mailto:([\\w+\\-.]+)@([\\w-]+(?:\\.[\\w-]+)+)","g"),PC],[new RegExp("(?<![\\w+\\-.]|(?:^|[^\\d@A-Za-z])(?:mailto|xmpp):)([\\w+\\-.]+)@([\\w-]+(?:\\.[\\w-]+)+)","g"),RC]],{ignore:["link","linkReference"]})}function CC(t,e,n,i,r){if(!DC(r))return!1;let o="";if(/^w/i.test(e)&&(n=e+n,e="",o="http://"),Ua(n.charCodeAt(0))||!kC(n))return!1;const s=IC(n+i),a={type:"link",title:null,url:o+e+s[0],children:[{type:"text",value:e+s[0],position:void 0}],position:void 0};return s[1]?[a,{type:"text",value:s[1],position:void 0}]:a}function RC(t,e,n){return/[\d\-_]$/.test(n)?!1:{type:"link",title:null,url:"mailto:"+e+"@"+n,children:[{type:"text",value:e+"@"+n,position:void 0}],position:void 0}}function PC(t,e,n){if(/[\d\-_]$/.test(n))return!1;const i="mailto:"+e+"@"+n;return{type:"link",title:null,url:i,children:[{type:"text",value:i,position:void 0}],position:void 0}}function LC(t,e,n,i,r){if(/[\d\-_]$/.test(n)||i&&(!/[A-Za-z]$/.test(i)||r.input.charAt(r.index+t.length)==="@"))return!1;const o="xmpp:"+e+"@"+n+(i||"");return{type:"link",title:null,url:o,children:[{type:"text",value:o,position:void 0}],position:void 0}}function kC(t){const e=t.split(".");return!(e.length<2||e[e.length-1]&&(/_/.test(e[e.length-1])||!/[\dA-Za-z]/.test(e[e.length-1]))||e[e.length-2]&&(/_/.test(e[e.length-2])||!/[\dA-Za-z]/.test(e[e.length-2])))}function IC(t){let e=t.length;for(;e>0;){const s=t.charCodeAt(e-1);if(s===33||s===34||s===38||s===39||s===41||s===44||s===46||s===58||s===59||s===60||s===62||s===63||s===93||s===125)e--;else break}if(e===t.length)return[t,void 0];let n=t.slice(e);t=t.slice(0,e);let i=n.indexOf(")");const r=T0(t,"(");let o=T0(t,")");for(;i!==-1&&r>o;)t+=n.slice(0,i+1),n=n.slice(i+1),i=n.indexOf(")"),o++;return[t,n]}function DC(t){const e=t.input.charCodeAt(t.index-1);return t.index===0||po(e)||Ua(e)}zy.peek=GC;function NC(){this.buffer()}function FC(t){this.enter({type:"footnoteReference",identifier:"",label:""},t)}function UC(){this.buffer()}function OC(t){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},t)}function BC(t){const e=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=pi(this.sliceSerialize(t)).toLowerCase(),n.label=e}function zC(t){this.exit(t)}function HC(t){const e=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=pi(this.sliceSerialize(t)).toLowerCase(),n.label=e}function VC(t){this.exit(t)}function GC(){return"["}function zy(t,e,n,i){const r=n.createTracker(i);let o=r.move("[^");const s=n.enter("footnoteReference"),a=n.enter("reference");return o+=r.move(n.safe(n.associationId(t),{after:"]",before:o})),a(),s(),o+=r.move("]"),o}function WC(){return{enter:{gfmFootnoteCallString:NC,gfmFootnoteCall:FC,gfmFootnoteDefinitionLabelString:UC,gfmFootnoteDefinition:OC},exit:{gfmFootnoteCallString:BC,gfmFootnoteCall:zC,gfmFootnoteDefinitionLabelString:HC,gfmFootnoteDefinition:VC}}}function XC(t){let e=!1;return t&&t.firstLineBlank&&(e=!0),{handlers:{footnoteDefinition:n,footnoteReference:zy},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(i,r,o,s){const a=o.createTracker(s);let l=a.move("[^");const u=o.enter("footnoteDefinition"),f=o.enter("label");return l+=a.move(o.safe(o.associationId(i),{before:l,after:"]"})),f(),l+=a.move("]:"),i.children&&i.children.length>0&&(a.shift(4),l+=a.move((e?`
`:" ")+o.indentLines(o.containerFlow(i,a.current()),e?Hy:jC))),u(),l}}function jC(t,e,n){return e===0?t:Hy(t,e,n)}function Hy(t,e,n){return(n?"":"    ")+t}const qC=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Qp.attention=QC;Qp.peek=JC;function $C(){return{canContainEols:["delete"],enter:{strikethrough:KC},exit:{strikethrough:ZC}}}function YC(){return{handlers:{delete:Qp},unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:qC}]}}function KC(t){this.enter({type:"delete",children:[],position:void 0},t)}function ZC(t){this.exit(t)}function Qp(t,e,n,i){const r=n.createTracker(i),o=n.stack.includes("strikethrough")?"~":"~~",s=n.enter("strikethrough");let a=r.move(o);return a+=n.containerPhrasing(t,{...r.current(),before:a,after:"~"}),a+=r.move(o),s(),a}function QC(){return{construct:"strikethrough",markers:["~"],sizes:[2,1]}}function JC(){return"~"}function e2(t){return t.length}function t2(t,e){const n=e||{},i=(n.align||[]).concat(),r=n.stringLength||e2,o=[],s=[],a=[],l=[];let u=0,f=-1;for(;++f<t.length;){const y=[],x=[];let p=-1;for(t[f].length>u&&(u=t[f].length);++p<t[f].length;){const g=n2(t[f][p]);if(n.alignDelimiters!==!1){const v=r(g);x[p]=v,(l[p]===void 0||v>l[p])&&(l[p]=v)}y.push(g)}s[f]=y,a[f]=x}let c=-1;if(typeof i=="object"&&"length"in i)for(;++c<u;)o[c]=b0(i[c]);else{const y=b0(i);for(;++c<u;)o[c]=y}c=-1;const d=[],h=[];for(;++c<u;){const y=o[c];let x="",p="";y===99?(x=":",p=":"):y===108?x=":":y===114&&(p=":");let g=n.alignDelimiters===!1?1:Math.max(1,l[c]-x.length-p.length);const v=x+"-".repeat(g)+p;n.alignDelimiters!==!1&&(g=x.length+g+p.length,g>l[c]&&(l[c]=g),h[c]=g),d[c]=v}s.splice(1,0,d),a.splice(1,0,h),f=-1;const m=[];for(;++f<s.length;){const y=s[f],x=a[f],p=n.fillRows===!1?Math.max(1,s[f===1?0:f].length):u;c=-1;const g=[];for(;++c<p;){const v=y[c]||"";let E="",A="";if(n.alignDelimiters!==!1){const M=l[c]-(x[c]||0),C=o[c];if(C===114)E=" ".repeat(M);else if(C===99){const S=M/2;M%2?(E=" ".repeat(S+.5),A=" ".repeat(S-.5)):(E=" ".repeat(S),A=E)}else A=" ".repeat(M)}n.delimiterStart!==!1&&!c&&g.push("|"),n.padding!==!1&&!(n.alignDelimiters===!1&&v==="")&&(n.delimiterStart!==!1||c)&&g.push(" "),n.alignDelimiters!==!1&&g.push(E),g.push(v),n.alignDelimiters!==!1&&g.push(A),n.padding!==!1&&g.push(" "),(n.delimiterEnd!==!1||c!==p-1)&&g.push("|")}m.push(n.delimiterEnd===!1?g.join("").replace(/ +$/,""):g.join(""))}return m.join(`
`)}function n2(t){return t==null?"":String(t)}function b0(t){const e=typeof t=="string"?t.codePointAt(0):0;return e===67||e===99?99:e===76||e===108?108:e===82||e===114?114:0}const i2=uc(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function r2(t,e,n,i){const r=n.enter("blockquote"),o=n.createTracker(i);o.move("> "),o.shift(2);const s=n.indentLines(n.containerFlow(t,o.current()),o2);return r(),s}function o2(t,e,n){return">"+(n?"":" ")+t}function s2(t,e){return A0(t,e.inConstruct,!0)&&!A0(t,e.notInConstruct,!1)}function A0(t,e,n){if(typeof e=="string"&&(e=[e]),!e||e.length===0)return n;let i=-1;for(;++i<e.length;)if(t.includes(e[i]))return!0;return!1}function C0(t,e,n,i){let r=-1;for(;++r<n.unsafe.length;){const o=n.unsafe[r];if(o.character===`
`&&!o.before&&!o.after&&s2(n.stack,o))return/[\t ]/.test(i.before)?"":" "}return`\\
`}function a2(t,e){const n=String(t);let i=n.indexOf(e),r=i,o=0,s=0;if(typeof e!="string")throw new TypeError("Expected substring");for(;i!==-1;)i===r?++o>s&&(s=o):o=1,r=i+e.length,i=n.indexOf(e,r);return s}function l2(t,e){return!!(e.options.fences===!1&&t.value&&!t.lang&&/[^\n\r ]/.test(t.value)&&!/^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(t.value))}function u2(t){const e=t.options.fence||"`";if(e!=="`"&&e!=="~")throw new Error("Cannot serialize code with `"+e+"` for `options.fence`, expected `` ` `` or `~`");return e}function c2(t,e,n,i){const r=u2(n),o=t.value||"";if(l2(t,n)){const c=n.enter("codeIndented"),d=n.indentLines(o,f2);return c(),d}const s=n.createTracker(i),a=r.repeat(Math.max(a2(o,r)+1,3)),l=n.enter("codeFenced"),u=r==="`"?"GraveAccent":"Tilde";let f=s.move(a);if(t.lang){const c=n.enter(`codeFencedLang${u}`);f+=s.move(n.safe(t.lang,{before:f,after:" ",encode:["`"],...s.current()})),c()}if(t.lang&&t.meta){const c=n.enter(`codeFencedMeta${u}`);f+=s.move(" "),f+=s.move(n.safe(t.meta,{before:f,after:`
`,encode:["`"],...s.current()})),c()}return f+=s.move(`
`),o&&(f+=s.move(o+`
`)),f+=s.move(a),l(),f}function f2(t,e,n){return(n?"":"    ")+t}function Jp(t){const e=t.options.quote||'"';if(e!=='"'&&e!=="'")throw new Error("Cannot serialize title with `"+e+"` for `options.quote`, expected `\"`, or `'`");return e}function d2(t,e,n,i){const r=Jp(n),o=r==='"'?"Quote":"Apostrophe",s=n.enter("definition");let a=n.enter("label");const l=n.createTracker(i);let u=l.move("[");return u+=l.move(n.safe(n.associationId(t),{before:u,after:"]",...l.current()})),u+=l.move("]: "),a(),!t.url||/^<|[\0- \u007F]/.test(t.url)?(a=n.enter("destinationLiteral"),u+=l.move("<"),u+=l.move(n.safe(t.url,{before:u,after:">",...l.current()})),u+=l.move(">")):(a=n.enter("destinationRaw"),u+=l.move(n.safe(t.url,{before:u,after:t.title?" ":`
`,...l.current()}))),a(),t.title&&(a=n.enter(`title${o}`),u+=l.move(" "+r),u+=l.move(n.safe(t.title,{before:u,after:r,...l.current()})),u+=l.move(r),a()),s(),u}function h2(t){const e=t.options.emphasis||"*";if(e!=="*"&&e!=="_")throw new Error("Cannot serialize emphasis with `"+e+"` for `options.emphasis`, expected `*`, or `_`");return e}function Iu(t){const e=t.codePointAt(0);return e===void 0?"":String.fromCodePoint(e)}function os(t){const e=t.codePointAt(t.length-2);return e!==void 0&&e>65535?t.slice(-2):t.slice(-1)}function Vy(t){return"&#x"+t.toString(16).toUpperCase()+";"}function R0(t,e,n){const i=Fr(t),r=Fr(e);return i===void 0?r===void 0?n==="_"?{inside:!0,outside:!0}:{inside:!1,outside:!1}:r===1?{inside:!0,outside:!0}:{inside:!1,outside:!0}:i===1?r===void 0?{inside:!1,outside:!1}:r===1?{inside:!0,outside:!0}:{inside:!1,outside:!1}:r===void 0?{inside:!1,outside:!1}:r===1?{inside:!0,outside:!1}:{inside:!1,outside:!1}}function p2(t){if(t.charCodeAt(0)!==60)return;const e=t.charCodeAt(1);if(e===33){const a=t.charCodeAt(2);return a===45?2:a===91?5:Jt(a)?4:void 0}if(e===63)return 3;const n=e===47,i=n?2:1;let r=i,o=t.charCodeAt(r);if(!Jt(o))return;for(;o===45||en(o);)o=t.charCodeAt(++r);const s=t.slice(i,r).toLowerCase();return!n&&o!==47&&Gd.includes(s)?1:by.includes(s)?6:7}const Gy=new Map([["*",!1],["_",!0]]);function m2(t,e,n){const i=new Set;for(const o of t){const s=n.get(o);if(s&&o.attention&&e.some(a=>a.attention===o.attention))for(const a of s.tokens)i.add(a.attention)}const r=[];for(const o of t)o.attention&&i.delete(o.attention)&&r.push(o.attention);return r.reverse(),r}function Wy(t,e,n){const i=[],r=new Map,o=new Map;let s=0;for(;s<t.length;){if(!t[s].attention){s++;continue}const a=t[s].value.charAt(0),l=Gy.get(a);let u=s+1;for(;u<t.length&&t[u].attention&&t[u].value.charAt(0)===a;)u++;const f=s?t[s-1].value:e,c=Fr(f.charCodeAt(f.length-1)),d=Fr((u<t.length?t[u].value:n).charCodeAt(0)),h=!d||d===2&&!!c,m=!c||c===2&&!!d,y={tokens:t.slice(s,u),markers:[],start:0,end:0,open:l?h&&(!!c||!m):h,close:l?m&&(!!d||!h):m,split:l!==void 0};for(const x of y.tokens){r.set(x,[...y.tokens]),o.set(x,y);let p=x.value.length;for(;p--;)y.markers.push(x)}y.end=y.markers.length,i.push(y),s=u}for(x2(i,r),s=-1;++s<t.length;){const a=r.get(t[s]);if(a)return{attention:m2(t,a,o),index:s}}}function dl(t,e){const n=t[e?0:t.length-1];if(!n||n.attention)return;const i=e?Iu(n.value):os(n.value),r=Vy(i.codePointAt(0));if(e)n.value=r+n.value.slice(i.length);else{let o=n.value.slice(0,n.value.length-i.length),s=0;for(;o.charCodeAt(o.length-1-s)===92;)s++;s%2&&(o+="\\"),n.value=o+r}}function g2(t,e,n,i,r){for(const o of n.attention){const s=e.get(o)||o.sequences[0];for(const a of o.sequences){if(a===s)continue;const l=new Map(e);l.set(o,a);const u=dc(t,l,i,r),f=Wy(u,i,r);if(!f||f.index>n.index)return{chosen:l,mistake:f,tokens:u}}}}function x2(t,e){const n=new Map;for(const i of t){const r=i.tokens[0].value.charAt(0);let o=n.get(r);o||(o=[],n.set(r,o));let s=i.close?o.length:0;for(;s--&&i.start<i.end;){const a=o[s],l=a.end-a.start,u=i.end-i.start;if(i.split?(a.close||i.open)&&u%3&&!((l+u)%3):l!==a.markers.length||l!==u)continue;const f=i.split?l>1&&u>1?2:1:u,c=a.markers.slice(a.end-f,a.end),d=i.markers.slice(i.start,i.start+f),h=c[0],m=d[0];if(h===c[f-1]&&h.value.length===f&&m===d[f-1]&&m.value.length===f&&h.attention===m.attention)e.delete(h),e.delete(m);else{const y=[...new Set([...c,...d])];for(const x of y){const p=e.get(x);p&&p.push(...y)}}a.end-=f,i.start+=f,a.start===a.end&&o.splice(s,1),s=o.length}i.open&&i.start<i.end&&o.push(i)}}function v2(t,e,n){if(e.length===0)throw new Error("Cannot serialize `"+t+"` as attention without markers, expected one or more markers");if(n.length===0)throw new Error("Cannot serialize `"+t+"` as attention without sizes, expected one or more sizes");for(const r of n)if(!Number.isSafeInteger(r)||r<1)throw new Error("Cannot serialize `"+t+"` as attention with `"+r+"` as size, expected positive integer");const i=[];for(const r of e){if(r.length!==1)throw new Error("Cannot serialize `"+t+"` as attention with `"+r+"` as marker, expected a single ascii character");if(!xy(r.charCodeAt(0)))throw new Error("Cannot serialize `"+t+"` as attention with `"+r+"` as marker, expected ascii punctuation");for(const o of n)i.push(r.repeat(o))}return i}function _2(t,e,n){const i=e.indexStack,r=t.children||[],o=[];let s=-1,a=n.before;i.push(-1);let l=e.createTracker(n);for(;++s<r.length;){const u=r[s];let f;if(i[i.length-1]=s,s+1<r.length){let h=e.handle.handlers[r[s+1].type];h&&h.peek&&(h=h.peek),f=h?Iu(h(r[s+1],t,e,{before:"",after:"",...l.current()})):""}else f=n.after;const c=o[o.length-1];typeof c=="string"&&(a==="\r"||a===`
`)&&u.type==="html"&&p2(u.value)!==7&&(o[o.length-1]=c.replace(/(\r?\n|\r)$/," "),a=" ",l=e.createTracker(n),l.move(hc(o,n.before,n.after)));const d=e.handle.handlers[u.type];if(d&&d.attention){const h=em(u,d.attention,e,l);if(!h)continue;o.push(h),a=os(h.sequences[0])}else{const h=e.handle(u,t,e,{...l.current(),after:f,before:a});if(!h)continue;l.move(h),o.push(h),a=os(h)}}return i.pop(),o}function em(t,e,n,i){const{construct:r,markers:o,sizes:s}=e(t,n),a=v2(t.type,o,s),l=a[0],u=n.enter(r),f=n.createTracker(i.current());f.move(l);const c=_2(t,n,{...f.current(),before:l,after:l});if(u(),c.length!==0)return i.move(l),i.move(hc(c,l,l)),i.move(l),{children:c,sequences:a}}function P0(t,e,n,i){let r=dc(t,e,n,i),o=Wy(r,n,i);for(;o;){const s=g2(t,e,o,n,i);if(!s)return;e=s.chosen,r=s.tokens,o=s.mistake}return r}function Xy(t,e,n,i){let r=n,o=-1;for(;++o<t.length;){const s=t[o];if(typeof s=="string"){r="";continue}const a=o===t.length-1?i:"",l=s.sequences.find(function(u){const f=u.charAt(0);return f!==r.charAt(0)&&f!==a.charAt(0)||t.length===1&&Gy.has(f)&&u.length>n.length})||s.sequences[0];l!==s.sequences[0]&&e.set(s,l),Xy(s.children,e,l,l),r=l}}function dc(t,e,n,i){const r=[];let o,s=os(n),a=-1;for(;++a<t.length;){const l=t[a];if(typeof l=="string"){const v={value:l,attention:void 0};o&&o===Iu(l)&&dl([v],!0),o=void 0,r.push(v),v.value&&(s=os(v.value));continue}const u=e.get(l)||l.sequences[0],f=u.charAt(0),c=t[a+1],d=s,h=Iu(c===void 0?i:typeof c=="string"?c:e.get(c)||c.sequences[0]),m=dc(l.children,e,u,u),y=m[0].value,x=R0(d.charCodeAt(d.length-1),y.charCodeAt(0),f);x.inside&&dl(m,!0);const p=os(m[m.length-1].value),g=R0(h.charCodeAt(0),p.charCodeAt(p.length-1),f);g.inside&&dl(m,!1),x.outside&&d!==`
`&&d!=="\r"&&dl(r,!1),g.outside&&(o=h),r.push({value:u,attention:l},...m,{value:u,attention:l}),s=u.charAt(u.length-1)}return r}function hc(t,e,n){const i=new Map;Xy(t,i,e,n);const r=(i.size>0?P0(t,i,e,n):void 0)||P0(t,new Map,e,n)||dc(t,new Map,e,n);let o="";for(const s of r)o+=s.value;return o}tm.attention=jy;tm.peek=y2;function tm(t,e,n,i){const r=n.enter("phrasing"),o=em(t,jy,n,n.createTracker(i)),s=o?hc([o],i.before,i.after):"";return r(),s}function jy(t,e){return{construct:"emphasis",markers:h2(e)==="*"?["*","_"]:["_","*"],sizes:[1]}}function y2(t,e,n){return n.options.emphasis||"*"}function S2(t,e){let n=!1;return fc(t,function(i){if("value"in i&&/\r?\n|\r/.test(i.value)||i.type==="break")return n=!0,ua}),!!((!t.depth||t.depth<3)&&sc(t)&&(e.options.setext||n))}function M2(t,e,n,i){const r=Math.max(Math.min(6,t.depth||1),1),o=n.createTracker(i);if(S2(t,n)){const c=n.enter("headingSetext"),d=n.enter("phrasing"),h=n.containerPhrasing(t,{...o.current(),before:`
`,after:`
`});return d(),c(),h+`
`+(r===1?"=":"-").repeat(h.length-(Math.max(h.lastIndexOf("\r"),h.lastIndexOf(`
`))+1))}const s="#".repeat(r),a=n.enter("headingAtx"),l=n.enter("phrasing");o.move(s+" ");let u=n.containerPhrasing(t,{before:"# ",after:`
`,...o.current()});const f=u.charCodeAt(0);return(f===9||f===32)&&(u=Vy(f)+u.slice(1)),u=u?s+" "+u:s,n.options.closeAtx&&(u+=" "+s),l(),a(),u}qy.peek=E2;function qy(t){return t.value||""}function E2(){return"<"}$y.peek=w2;function $y(t,e,n,i){const r=Jp(n),o=r==='"'?"Quote":"Apostrophe",s=n.enter("image");let a=n.enter("label");const l=n.createTracker(i);let u=l.move("![");return u+=l.move(n.safe(t.alt,{before:u,after:"]",...l.current()})),u+=l.move("]("),a(),!t.url&&t.title||/^<|[\0- \u007F]/.test(t.url)?(a=n.enter("destinationLiteral"),u+=l.move("<"),u+=l.move(n.safe(t.url,{before:u,after:">",...l.current()})),u+=l.move(">")):(a=n.enter("destinationRaw"),u+=l.move(n.safe(t.url,{before:u,after:t.title?" ":")",...l.current()}))),a(),t.title&&(a=n.enter(`title${o}`),u+=l.move(" "+r),u+=l.move(n.safe(t.title,{before:u,after:r,...l.current()})),u+=l.move(r),a()),u+=l.move(")"),s(),u}function w2(){return"!"}Yy.peek=T2;function Yy(t,e,n,i){const r=t.referenceType,o=n.enter("imageReference");let s=n.enter("label");const a=n.createTracker(i);let l=a.move("![");const u=n.safe(t.alt,{before:l,after:"]",...a.current()});l+=a.move(u+"]["),s();const f=n.stack;n.stack=f.filter(function(d){return d!=="phrasing"}),s=n.enter("reference");const c=n.safe(n.associationId(t),{before:l,after:"]",...a.current()});return s(),n.stack=f,o(),r==="full"||!u||u!==c?l+=a.move(c+"]"):r==="shortcut"?l=l.slice(0,-1):l+=a.move("]"),l}function T2(){return"!"}Ky.peek=b2;function Ky(t,e,n){let i=t.value||"",r="`",o=-1;for(;new RegExp("(^|[^`])"+r+"([^`]|$)").test(i);)r+="`";for(/[^\n\r ]/.test(i)&&(/^[\n\r ]/.test(i)&&/[\n\r ]$/.test(i)||/^`|`$/.test(i))&&(i=" "+i+" ");++o<n.unsafe.length;){const s=n.unsafe[o],a=n.compilePattern(s);if(!s.atBreak)continue;let l;for(;l=a.exec(i);){let u=l.index;i.charCodeAt(u)===10&&i.charCodeAt(u-1)===13&&u--,i=i.slice(0,u)+" "+i.slice(l.index+1)}}return r+i+r}function b2(){return"`"}function Zy(t,e){const n=sc(t);return!!(!e.options.resourceLink&&t.url&&!t.title&&t.children&&t.children.length===1&&t.children[0].type==="text"&&(n===t.url||"mailto:"+n===t.url)&&/^[a-z][+\-.a-z]+:/i.test(t.url)&&!/[\0- <>\u007F]/.test(t.url))}Qy.peek=A2;function Qy(t,e,n,i){const r=Jp(n),o=r==='"'?"Quote":"Apostrophe",s=n.createTracker(i);if(Zy(t,n)){const m=n.stack;n.stack=m.filter(function(p){return p!=="phrasing"});const y=n.enter("autolink");let x=s.move("<");return x+=s.move(n.containerPhrasing(t,{before:x,after:">",...s.current()})),x+=s.move(">"),y(),n.stack=m,x}const a=n.enter("link");let l=n.enter("label"),u=s.move("[");const f=n.containerPhrasing(t,{before:u,after:"](",...s.current()});u+=s.move(f),l(),u+=s.move("](");const c=/^<|[\0- \u007F]/.test(t.url),d=i.before.charAt(i.before.length-1);let h=t.title||void 0;if(!h&&!c&&(d===`
`||d==="\r")){let m=0;for(;m<f.length&&f.charCodeAt(m)!==93;)m+=f.charCodeAt(m)===92?2:1;f.charCodeAt(m+1)===58&&(h="")}return!t.url&&typeof h=="string"||c?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(t.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(t.url,{before:u,after:typeof h=="string"?" ":")",...s.current()}))),l(),typeof h=="string"&&(l=n.enter(`title${o}`),u+=s.move(" "+r),u+=s.move(n.safe(h,{before:u,after:r,...s.current()})),u+=s.move(r),l()),u+=s.move(")"),a(),u}function A2(t,e,n){return Zy(t,n)?"<":"["}Jy.peek=C2;function Jy(t,e,n,i){const r=t.referenceType,o=n.enter("linkReference");let s=n.enter("label");const a=n.createTracker(i);let l=a.move("[");const u=n.containerPhrasing(t,{before:l,after:"]",...a.current()});l+=a.move(u+"]["),s();const f=n.stack;n.stack=f.filter(function(d){return d!=="phrasing"}),s=n.enter("reference");const c=n.safe(n.associationId(t),{before:l,after:"]",...a.current()});return s(),n.stack=f,o(),r==="full"||!u||u!==c?l+=a.move(c+"]"):r==="shortcut"?l=l.slice(0,-1):l+=a.move("]"),l}function C2(){return"["}function nm(t){const e=t.options.bullet||"*";if(e!=="*"&&e!=="+"&&e!=="-")throw new Error("Cannot serialize items with `"+e+"` for `options.bullet`, expected `*`, `+`, or `-`");return e}function R2(t){const e=nm(t),n=t.options.bulletOther;if(!n)return e==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===e)throw new Error("Expected `bullet` (`"+e+"`) and `bulletOther` (`"+n+"`) to be different");return n}function P2(t){const e=t.options.bulletOrdered||".";if(e!=="."&&e!==")")throw new Error("Cannot serialize items with `"+e+"` for `options.bulletOrdered`, expected `.` or `)`");return e}function eS(t){const e=t.options.rule||"*";if(e!=="*"&&e!=="-"&&e!=="_")throw new Error("Cannot serialize rules with `"+e+"` for `options.rule`, expected `*`, `-`, or `_`");return e}function L2(t,e,n,i){const r=n.enter("list"),o=n.bulletCurrent;let s=t.ordered?P2(n):nm(n);const a=t.ordered?s==="."?")":".":R2(n);let l=e&&n.bulletLastUsed?s===n.bulletLastUsed:!1;if(!t.ordered){const f=t.children?t.children[0]:void 0;if((s==="*"||s==="-")&&f&&(!f.children||!f.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(l=!0),eS(n)===s&&f){let c=-1;for(;++c<t.children.length;){const d=t.children[c];if(d&&d.type==="listItem"&&d.children&&d.children[0]&&d.children[0].type==="thematicBreak"){l=!0;break}}}}l&&(s=a),n.bulletCurrent=s;const u=n.containerFlow(t,i);return n.bulletLastUsed=s,n.bulletCurrent=o,r(),u}function k2(t){const e=t.options.listItemIndent||"one";if(e!=="tab"&&e!=="one"&&e!=="mixed")throw new Error("Cannot serialize items with `"+e+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return e}function I2(t,e,n,i){const r=k2(n);let o=n.bulletCurrent||nm(n);e&&e.type==="list"&&e.ordered&&(o=(typeof e.start=="number"&&e.start>-1?e.start:1)+(n.options.incrementListMarker===!1?0:e.children.indexOf(t))+o);let s=o.length+1;(r==="tab"||r==="mixed"&&(e&&e.type==="list"&&e.spread||t.spread))&&(s=Math.ceil(s/4)*4);const a=n.createTracker(i);a.move(o+" ".repeat(s-o.length)),a.shift(s);const l=n.enter("listItem"),u=n.indentLines(n.containerFlow(t,a.current()),f);return l(),u;function f(c,d,h){return d?(h?"":" ".repeat(s))+c:(h?o:o+" ".repeat(s-o.length))+c}}function D2(t,e,n,i){const r=n.enter("paragraph"),o=n.enter("phrasing"),s=n.containerPhrasing(t,i);return o(),r(),s}function N2(t,e,n,i){if(!t.children.some(function(a){return i2(a)}))return n.containerFlow(t,i);const o=n.enter("phrasing"),s=n.containerPhrasing(t,i);return o(),s}function F2(t){const e=t.options.strong||"*";if(e!=="*"&&e!=="_")throw new Error("Cannot serialize strong with `"+e+"` for `options.strong`, expected `*`, or `_`");return e}im.attention=tS;im.peek=U2;function im(t,e,n,i){const r=n.enter("phrasing"),o=em(t,tS,n,n.createTracker(i)),s=o?hc([o],i.before,i.after):"";return r(),s}function tS(t,e){return{construct:"strong",markers:F2(e)==="*"?["*","_"]:["_","*"],sizes:[2]}}function U2(t,e,n){return n.options.strong||"*"}function O2(t,e,n,i){const r=e?e.children:[],o=n.indexStack[n.indexStack.length-1];return n.safe(t.value,{...i,afterNode:r[o+1],beforeNode:r[o-1]})}function B2(t){const e=t.options.ruleRepetition||3;if(e<3)throw new Error("Cannot serialize rules with repetition `"+e+"` for `options.ruleRepetition`, expected `3` or more");return e}function z2(t,e,n){const i=(eS(n)+(n.options.ruleSpaces?" ":"")).repeat(B2(n));return n.options.ruleSpaces?i.slice(0,-1):i}const Kd={blockquote:r2,break:C0,code:c2,definition:d2,emphasis:tm,hardBreak:C0,heading:M2,html:qy,image:$y,imageReference:Yy,inlineCode:Ky,link:Qy,linkReference:Jy,list:L2,listItem:I2,paragraph:D2,root:N2,strong:im,text:O2,thematicBreak:z2};function H2(){return{enter:{table:V2,tableData:L0,tableHeader:L0,tableRow:W2},exit:{codeText:X2,table:G2,tableData:lf,tableHeader:lf,tableRow:lf}}}function V2(t){const e=t._align;this.enter({type:"table",align:e.map(function(n){return n==="none"?null:n}),children:[],position:void 0},t),this.data.inTable=!0}function G2(t){this.exit(t),this.data.inTable=void 0}function W2(t){this.enter({type:"tableRow",children:[],position:void 0},t)}function lf(t){this.exit(t)}function L0(t){this.enter({type:"tableCell",children:[],position:void 0},t)}function X2(t){let e=this.resume();this.data.inTable&&(e=e.replace(/\\([\\|])/g,j2));const n=this.stack[this.stack.length-1];n.type,n.value=e,this.exit(t)}function j2(t,e){return e==="|"?e:t}function q2(t){const e=t||{},{tableCellPadding:n,tablePipeAlign:i,stringLength:r}=e,o=n?" ":"|";return{handlers:{inlineCode:d,table:s,tableCell:l,tableRow:a},join:[$2],unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:!0,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:!0,character:":",after:"-"},{atBreak:!0,character:"-",after:"[:|-]"}]};function s(h,m,y,x){const p=f(h,y,x),g=p[0];if(g){let v=h.align?h.align.length:0,E=-1;if(!v)for(;++E<p.length;)p[E].length>v&&(v=p[E].length);for(;g.length<v;)g.push("")}return u(p,h.align)}function a(h,m,y,x){const p=c(h,y,x),g=u([p]);return g.slice(0,g.indexOf(`
`))}function l(h,m,y,x){const p=y.enter("tableCell"),g=y.enter("phrasing"),v=y.containerPhrasing(h,{...x,before:o,after:o});return g(),p(),v}function u(h,m){return t2(h,{align:m,alignDelimiters:i,fillRows:!1,padding:n,stringLength:r})}function f(h,m,y){const{children:x}=h;let p=-1;const g=[],v=m.enter("table");for(;++p<x.length;)g[p]=c(x[p],m,y);return v(),g}function c(h,m,y){const{children:x}=h;let p=-1;const g=[],v=m.enter("tableRow");for(;++p<x.length;)g[p]=l(x[p],h,m,y);return v(),g}function d(h,m,y){const x=Kd.inlineCode(h,m,y);if(!y.stack.includes("tableCell"))return x;const p=[];let g=0,v=x.indexOf("|");for(;v!==-1;){let E=v;for(;E>g&&x.charCodeAt(E-1)===92;)E--;p.push(x.slice(g,v)),(v-E)%2===0&&p.push("\\"),g=v,v=x.indexOf("|",v+1)}return p.push(x.slice(g)),p.join("")}}function $2(t,e,n,i){if(t.type==="table"&&n.type==="listItem"&&n.spread===!1&&(e.type==="definition"||e.type==="heading"&&Y2(e,i)||e.type==="paragraph"||e.type==="table"))return 1}function Y2(t,e){let n=!1;return fc(t,function(i){if(i.type==="break"||"value"in i&&/\r?\n|\r/.test(i.value))return n=!0,ua}),!!((!t.depth||t.depth<3)&&sc(t)&&(e.options.setext||n))}function K2(){return{exit:{taskListCheckValueChecked:k0,taskListCheckValueUnchecked:k0,paragraph:Q2}}}function Z2(){return{handlers:{paragraph:J2},join:[eR]}}function k0(t){const e=this.stack[this.stack.length-2];e.type,e.checked=t.type==="taskListCheckValueChecked"}function Q2(t){const e=this.stack[this.stack.length-2];if(e&&e.type==="listItem"&&typeof e.checked=="boolean"){const n=this.stack[this.stack.length-1];n.type;const i=n.children[0];if(i&&i.type==="text"){const r=e.children;let o=-1,s;for(;++o<r.length;){const a=r[o];if(a.type==="paragraph"){s=a;break}}s===n&&(i.value=i.value.slice(1),i.value.length===0?n.children.shift():n.position&&i.position&&typeof i.position.start.offset=="number"&&(i.position.start.column++,i.position.start.offset++,n.position.start={...i.position.start}))}}this.exit(t)}function J2(t,e,n,i){if(!e||e.type!=="listItem"||nS(e)!==t)return Kd.paragraph(t,e,n,i);const r="["+(e.checked?"x":" ")+"] ",o=n.createTracker(i);o.move(r);const s=Kd.paragraph(t.children.length>0?t:{type:"paragraph",children:[{type:"text",value:" "}]},e,n,{...i,...o.current()});return r+s}function eR(t,e,n){if(!(t.type==="definition"&&n.type==="listItem"))return;const i=nS(n);if(i&&n.children.indexOf(t)<n.children.indexOf(i))return 0}function nS(t){if(typeof t.checked=="boolean")for(const e of t.children){if(e.type==="paragraph")return e;if(e.type!=="definition")return}}function tR(){return[yC(),WC(),$C(),H2(),K2()]}function nR(t){return{extensions:[SC(),XC(t),YC(),q2(t),Z2()]}}const iR={tokenize:uR,partial:!0},iS={tokenize:cR,partial:!0},rS={tokenize:fR,partial:!0},oS={tokenize:dR,partial:!0},rR={tokenize:hR,partial:!0},sS={name:"wwwAutolink",tokenize:aR,previous:lS},aS={name:"protocolAutolink",tokenize:lR,previous:uS},sr={name:"emailAutolink",tokenize:sR,previous:cS},Fi={};function oR(){return{text:Fi}}let Gr=48;for(;Gr<123;)Fi[Gr]=sr,Gr++,Gr===58?Gr=65:Gr===91&&(Gr=97);Fi[43]=sr;Fi[45]=sr;Fi[46]=sr;Fi[95]=sr;Fi[72]=[sr,aS];Fi[104]=[sr,aS];Fi[87]=[sr,sS];Fi[119]=[sr,sS];function sR(t,e,n){const i=this;let r,o;return s;function s(c){return!Zd(c)||!cS.call(i,i.previous)||rm(i.events)?n(c):(t.enter("literalAutolink"),t.enter("literalAutolinkEmail"),a(c))}function a(c){return Zd(c)?(t.consume(c),a):c===64?(t.consume(c),l):n(c)}function l(c){return c===46?t.check(rR,f,u)(c):c===45||c===95||en(c)?(o=!0,t.consume(c),l):f(c)}function u(c){return t.consume(c),r=!0,l}function f(c){return o&&r&&Jt(i.previous)?(t.exit("literalAutolinkEmail"),t.exit("literalAutolink"),e(c)):n(c)}}function aR(t,e,n){const i=this;return r;function r(s){return s!==87&&s!==119||!lS.call(i,i.previous)||rm(i.events)?n(s):(t.enter("literalAutolink"),t.enter("literalAutolinkWww"),t.check(iR,t.attempt(iS,t.attempt(rS,o),n),n)(s))}function o(s){return t.exit("literalAutolinkWww"),t.exit("literalAutolink"),e(s)}}function lR(t,e,n){const i=this;let r="",o=!1;return s;function s(c){return(c===72||c===104)&&uS.call(i,i.previous)&&!rm(i.events)?(t.enter("literalAutolink"),t.enter("literalAutolinkHttp"),r+=String.fromCodePoint(c),t.consume(c),a):n(c)}function a(c){if(Jt(c)&&r.length<5)return r+=String.fromCodePoint(c),t.consume(c),a;if(c===58){const d=r.toLowerCase();if(d==="http"||d==="https")return t.consume(c),l}return n(c)}function l(c){return c===47?(t.consume(c),o?u:(o=!0,l)):n(c)}function u(c){return c===null||Ru(c)||xt(c)||po(c)||Ua(c)?n(c):t.attempt(iS,t.attempt(rS,f),n)(c)}function f(c){return t.exit("literalAutolinkHttp"),t.exit("literalAutolink"),e(c)}}function uR(t,e,n){let i=0;return r;function r(s){return(s===87||s===119)&&i<3?(i++,t.consume(s),r):s===46&&i===3?(t.consume(s),o):n(s)}function o(s){return s===null?n(s):e(s)}}function cR(t,e,n){let i,r,o;return s;function s(u){return u===46||u===95?t.check(oS,l,a)(u):u===null||xt(u)||po(u)||u!==45&&Ua(u)?l(u):(o=!0,t.consume(u),s)}function a(u){return u===95?i=!0:(r=i,i=void 0),t.consume(u),s}function l(u){return r||i||!o?n(u):e(u)}}function fR(t,e){let n=0,i=0;return r;function r(s){return s===40?(n++,t.consume(s),r):s===41&&i<n?o(s):s===33||s===34||s===38||s===39||s===41||s===42||s===44||s===46||s===58||s===59||s===60||s===63||s===93||s===95||s===126?t.check(oS,e,o)(s):s===null||xt(s)||po(s)?e(s):(t.consume(s),r)}function o(s){return s===41&&i++,t.consume(s),r}}function dR(t,e,n){return i;function i(a){return a===33||a===34||a===39||a===41||a===42||a===44||a===46||a===58||a===59||a===63||a===95||a===126?(t.consume(a),i):a===38?(t.consume(a),o):a===93?(t.consume(a),r):a===60||a===null||xt(a)||po(a)?e(a):n(a)}function r(a){return a===null||a===40||a===91||xt(a)||po(a)?e(a):i(a)}function o(a){return Jt(a)?s(a):n(a)}function s(a){return a===59?(t.consume(a),i):Jt(a)?(t.consume(a),s):n(a)}}function hR(t,e,n){return i;function i(o){return t.consume(o),r}function r(o){return en(o)?n(o):e(o)}}function lS(t){return t===null||t===40||t===42||t===95||t===91||t===93||t===126||xt(t)}function uS(t){return!Jt(t)}function cS(t){return!(t===47||Zd(t))}function Zd(t){return t===43||t===45||t===46||t===95||en(t)}function rm(t){let e=t.length,n=!1;for(;e--;){const i=t[e][1];if((i.type==="labelLink"||i.type==="labelImage")&&!i._balanced){n=!0;break}if(i._gfmAutolinkLiteralWalkedInto){n=!1;break}}return t.length>0&&!n&&(t[t.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),n}const pR={tokenize:MR,partial:!0};function mR(){return{document:{91:{name:"gfmFootnoteDefinition",tokenize:_R,continuation:{tokenize:yR},exit:SR}},text:{91:{name:"gfmFootnoteCall",tokenize:vR},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:gR,resolveTo:xR}}}}function gR(t,e,n){const i=this;let r=i.events.length;const o=i.parser.gfmFootnotes||(i.parser.gfmFootnotes=[]);let s;for(;r--;){const l=i.events[r][1];if(l.type==="labelImage"){s=l;break}if(l.type==="gfmFootnoteCall"||l.type==="labelLink"||l.type==="label"||l.type==="image"||l.type==="link")break}return a;function a(l){if(!s||!s._balanced)return n(l);const u=pi(i.sliceSerialize({start:s.end,end:i.now()}));return u.codePointAt(0)!==94||!o.includes(u.slice(1))?n(l):(t.enter("gfmFootnoteCallLabelMarker"),t.consume(l),t.exit("gfmFootnoteCallLabelMarker"),e(l))}}function xR(t,e){let n=t.length;for(;n--;)if(t[n][1].type==="labelImage"&&t[n][0]==="enter"){t[n][1];break}t[n+1][1].type="data",t[n+3][1].type="gfmFootnoteCallLabelMarker";const i={type:"gfmFootnoteCall",start:Object.assign({},t[n+3][1].start),end:Object.assign({},t[t.length-1][1].end)},r={type:"gfmFootnoteCallMarker",start:Object.assign({},t[n+3][1].end),end:Object.assign({},t[n+3][1].end)};r.end.column++,r.end.offset++,r.end._bufferIndex++;const o={type:"gfmFootnoteCallString",start:Object.assign({},r.end),end:Object.assign({},t[t.length-1][1].start)},s={type:"chunkString",contentType:"string",start:Object.assign({},o.start),end:Object.assign({},o.end)},a=[t[n+1],t[n+2],["enter",i,e],t[n+3],t[n+4],["enter",r,e],["exit",r,e],["enter",o,e],["enter",s,e],["exit",s,e],["exit",o,e],t[t.length-2],t[t.length-1],["exit",i,e]];return t.splice(n,t.length-n+1,...a),t}function vR(t,e,n){const i=this,r=i.parser.gfmFootnotes||(i.parser.gfmFootnotes=[]);let o=0,s;return a;function a(c){return t.enter("gfmFootnoteCall"),t.enter("gfmFootnoteCallLabelMarker"),t.consume(c),t.exit("gfmFootnoteCallLabelMarker"),l}function l(c){return c!==94?n(c):(t.enter("gfmFootnoteCallMarker"),t.consume(c),t.exit("gfmFootnoteCallMarker"),t.enter("gfmFootnoteCallString"),t.enter("chunkString").contentType="string",u)}function u(c){if(o>999||c===93&&!s||c===null||c===91||xt(c))return n(c);if(c===93){t.exit("chunkString");const d=t.exit("gfmFootnoteCallString");return r.includes(pi(i.sliceSerialize(d)))?(t.enter("gfmFootnoteCallLabelMarker"),t.consume(c),t.exit("gfmFootnoteCallLabelMarker"),t.exit("gfmFootnoteCall"),e):n(c)}return xt(c)||(s=!0),o++,t.consume(c),c===92?f:u}function f(c){return c===91||c===92||c===93?(t.consume(c),o++,u):u(c)}}function _R(t,e,n){const i=this,r=i.parser.gfmFootnotes||(i.parser.gfmFootnotes=[]);let o,s=0,a;return l;function l(m){return t.enter("gfmFootnoteDefinition")._container=!0,t.enter("gfmFootnoteDefinitionLabel"),t.enter("gfmFootnoteDefinitionLabelMarker"),t.consume(m),t.exit("gfmFootnoteDefinitionLabelMarker"),u}function u(m){return m===94?(t.enter("gfmFootnoteDefinitionMarker"),t.consume(m),t.exit("gfmFootnoteDefinitionMarker"),t.enter("gfmFootnoteDefinitionLabelString"),t.enter("chunkString").contentType="string",f):n(m)}function f(m){if(s>999||m===93&&!a||m===null||m===91||xt(m))return n(m);if(m===93){t.exit("chunkString");const y=t.exit("gfmFootnoteDefinitionLabelString");return o=pi(i.sliceSerialize(y)),t.enter("gfmFootnoteDefinitionLabelMarker"),t.consume(m),t.exit("gfmFootnoteDefinitionLabelMarker"),t.exit("gfmFootnoteDefinitionLabel"),d}return xt(m)||(a=!0),s++,t.consume(m),m===92?c:f}function c(m){return m===91||m===92||m===93?(t.consume(m),s++,f):f(m)}function d(m){return m===58?(t.enter("definitionMarker"),t.consume(m),t.exit("definitionMarker"),r.includes(o)||r.push(o),it(t,h,"gfmFootnoteDefinitionWhitespace")):n(m)}function h(m){return e(m)}}function yR(t,e,n){return t.check(Oa,e,t.attempt(pR,e,n))}function SR(t){t.exit("gfmFootnoteDefinition")}function MR(t,e,n){const i=this;return it(t,r,"gfmFootnoteDefinitionIndent",5);function r(o){const s=i.events[i.events.length-1];return s&&s[1].type==="gfmFootnoteDefinitionIndent"&&s[2].sliceSerialize(s[1],!0).length===4?e(o):n(o)}}function ER(t){let n=(t||{}).singleTilde;const i={name:"strikethrough",tokenize:o,resolveAll:r};return n==null&&(n=!0),{text:{126:i},insideSpan:{null:[i]},attentionMarkers:{null:[126]}};function r(s,a){let l=-1;for(;++l<s.length;)if(s[l][0]==="enter"&&s[l][1].type==="strikethroughSequenceTemporary"&&s[l][1]._close){let u=l;for(;u--;)if(s[u][0]==="exit"&&s[u][1].type==="strikethroughSequenceTemporary"&&s[u][1]._open&&s[l][1].end.offset-s[l][1].start.offset===s[u][1].end.offset-s[u][1].start.offset){s[l][1].type="strikethroughSequence",s[u][1].type="strikethroughSequence";const f={type:"strikethrough",start:Object.assign({},s[u][1].start),end:Object.assign({},s[l][1].end)},c={type:"strikethroughText",start:Object.assign({},s[u][1].end),end:Object.assign({},s[l][1].start)},d=[["enter",f,a],["enter",s[u][1],a],["exit",s[u][1],a],["enter",c,a]],h=a.parser.constructs.insideSpan.null;h&&hi(d,d.length,0,ac(h,s.slice(u+1,l),a)),hi(d,d.length,0,[["exit",c,a],["enter",s[l][1],a],["exit",s[l][1],a],["exit",f,a]]),hi(s,u-1,l-u+3,d),l=u+d.length-2;break}}for(l=-1;++l<s.length;)s[l][1].type==="strikethroughSequenceTemporary"&&(s[l][1].type="data");return s}function o(s,a,l){const u=this.previous,f=this.events;let c=0;return d;function d(m){return u===126&&f[f.length-1][1].type!=="characterEscape"?l(m):(s.enter("strikethroughSequenceTemporary"),h(m))}function h(m){const y=Fr(u);if(m===126)return c>1?l(m):(s.consume(m),c++,h);if(c<2&&!n)return l(m);const x=s.exit("strikethroughSequenceTemporary"),p=Fr(m);return x._open=!p||p===2&&!!y,x._close=!y||y===2&&!!p,a(m)}}}class wR{constructor(){this.map=[],this.index=new Map}add(e,n,i){TR(this,e,n,i)}consume(e){if(this.map.sort(function(o,s){return o[0]-s[0]}),this.map.length===0)return;let n=this.map.length;const i=[];for(;n>0;)n-=1,i.push(e.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),e.length=this.map[n][0];i.push(e.slice()),e.length=0;let r=i.pop();for(;r;){for(const o of r)e.push(o);r=i.pop()}this.map.length=0,this.index.clear()}}function TR(t,e,n,i){if(n===0&&i.length===0)return;const r=t.index.get(e);if(r){r[1]+=n,r[2].push(...i);return}const o=[e,n,i];t.map.push(o),t.index.set(e,o)}function bR(t,e){let n=!1;const i=[];for(;e<t.length;){const r=t[e];if(n){if(r[0]==="enter")r[1].type==="tableContent"&&i.push(t[e+1][1].type==="tableDelimiterMarker"?"left":"none");else if(r[1].type==="tableContent"){if(t[e-1][1].type==="tableDelimiterMarker"){const o=i.length-1;i[o]=i[o]==="left"?"center":"right"}}else if(r[1].type==="tableDelimiterRow")break}else r[0]==="enter"&&r[1].type==="tableDelimiterRow"&&(n=!0);e+=1}return i}function AR(){return{flow:{null:{name:"table",tokenize:CR,resolveAll:RR}}}}function CR(t,e,n){const i=this;let r=0,o=0,s;return a;function a(w){let R=i.events.length-1;for(;R>-1;){const{type:q}=i.events[R][1];if(q==="lineEnding"||q==="linePrefix")R--;else break}const N=R>-1?i.events[R][1].type:null,B=N==="tableHead"||N==="tableRow"?M:l;return B===M&&i.parser.lazy[i.now().line]?n(w):B(w)}function l(w){return t.enter("tableHead"),t.enter("tableRow"),u(w)}function u(w){return w===124||(s=!0,o+=1),f(w)}function f(w){return w===null?n(w):Ie(w)?o>1?(o=0,i.interrupt=!0,t.exit("tableRow"),t.enter("lineEnding"),t.consume(w),t.exit("lineEnding"),h):n(w):qe(w)?it(t,f,"whitespace")(w):(o+=1,s&&(s=!1,r+=1),w===124?(t.enter("tableCellDivider"),t.consume(w),t.exit("tableCellDivider"),s=!0,f):(t.enter("data"),c(w)))}function c(w){return w===null||w===124||xt(w)?(t.exit("data"),f(w)):(t.consume(w),w===92?d:c)}function d(w){return w===92||w===124?(t.consume(w),c):c(w)}function h(w){return i.interrupt=!1,i.parser.lazy[i.now().line]?n(w):(t.enter("tableDelimiterRow"),s=!1,qe(w)?it(t,m,"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(w):m(w))}function m(w){return w===45||w===58?x(w):w===124?(s=!0,t.enter("tableCellDivider"),t.consume(w),t.exit("tableCellDivider"),y):A(w)}function y(w){return qe(w)?it(t,x,"whitespace")(w):x(w)}function x(w){return w===58?(o+=1,s=!0,t.enter("tableDelimiterMarker"),t.consume(w),t.exit("tableDelimiterMarker"),p):w===45?(o+=1,p(w)):w===null||Ie(w)?E(w):A(w)}function p(w){return w===45?(t.enter("tableDelimiterFiller"),g(w)):A(w)}function g(w){return w===45?(t.consume(w),g):w===58?(s=!0,t.exit("tableDelimiterFiller"),t.enter("tableDelimiterMarker"),t.consume(w),t.exit("tableDelimiterMarker"),v):(t.exit("tableDelimiterFiller"),v(w))}function v(w){return qe(w)?it(t,E,"whitespace")(w):E(w)}function E(w){return w===124?m(w):w===null||Ie(w)?!s||r!==o?A(w):(t.exit("tableDelimiterRow"),t.exit("tableHead"),e(w)):A(w)}function A(w){return n(w)}function M(w){return t.enter("tableRow"),C(w)}function C(w){return w===124?(t.enter("tableCellDivider"),t.consume(w),t.exit("tableCellDivider"),C):w===null||Ie(w)?(t.exit("tableRow"),e(w)):qe(w)?it(t,C,"whitespace")(w):(t.enter("data"),S(w))}function S(w){return w===null||w===124||xt(w)?(t.exit("data"),C(w)):(t.consume(w),w===92?L:S)}function L(w){return w===92||w===124?(t.consume(w),S):S(w)}}function RR(t,e){let n=-1,i=!0,r=0,o=[0,0,0,0],s=[0,0,0,0],a=!1,l=0,u,f,c;const d=new wR;for(;++n<t.length;){const h=t[n],m=h[1];h[0]==="enter"?m.type==="tableHead"?(a=!1,l!==0&&(I0(d,e,l,u,f),f=void 0,l=0),u={type:"table",start:Object.assign({},m.start),end:Object.assign({},m.end)},d.add(n,0,[["enter",u,e]])):m.type==="tableRow"||m.type==="tableDelimiterRow"?(i=!0,c=void 0,o=[0,0,0,0],s=[0,n+1,0,0],a&&(a=!1,f={type:"tableBody",start:Object.assign({},m.start),end:Object.assign({},m.end)},d.add(n,0,[["enter",f,e]])),r=m.type==="tableDelimiterRow"?2:f?3:1):r&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")?(i=!1,s[2]===0&&(o[1]!==0&&(s[0]=s[1],c=hl(d,e,o,r,void 0,c),o=[0,0,0,0]),s[2]=n)):m.type==="tableCellDivider"&&(i?i=!1:(o[1]!==0&&(s[0]=s[1],c=hl(d,e,o,r,void 0,c)),o=s,s=[o[1],n,0,0])):m.type==="tableHead"?(a=!0,l=n):m.type==="tableRow"||m.type==="tableDelimiterRow"?(l=n,o[1]!==0?(s[0]=s[1],c=hl(d,e,o,r,n,c)):s[1]!==0&&(c=hl(d,e,s,r,n,c)),r=0):r&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")&&(s[3]=n)}for(l!==0&&I0(d,e,l,u,f),d.consume(e.events),n=-1;++n<e.events.length;){const h=e.events[n];h[0]==="enter"&&h[1].type==="table"&&(h[1]._align=bR(e.events,n))}return t}function hl(t,e,n,i,r,o){const s=i===1?"tableHeader":i===2?"tableDelimiter":"tableData",a="tableContent";n[0]!==0&&(o.end=Object.assign({},Bo(e.events,n[0])),t.add(n[0],0,[["exit",o,e]]));const l=Bo(e.events,n[1]);if(o={type:s,start:Object.assign({},l),end:Object.assign({},l)},t.add(n[1],0,[["enter",o,e]]),n[2]!==0){const u=Bo(e.events,n[2]),f=Bo(e.events,n[3]),c={type:a,start:Object.assign({},u),end:Object.assign({},f)};if(t.add(n[2],0,[["enter",c,e]]),i!==2){const d=e.events[n[2]],h=e.events[n[3]];if(d[1].end=Object.assign({},h[1].end),d[1].type="chunkText",d[1].contentType="text",n[3]>n[2]+1){const m=n[2]+1,y=n[3]-n[2]-1;t.add(m,y,[])}}t.add(n[3]+1,0,[["exit",c,e]])}return r!==void 0&&(o.end=Object.assign({},Bo(e.events,r)),t.add(r,0,[["exit",o,e]]),o=void 0),o}function I0(t,e,n,i,r){const o=[],s=Bo(e.events,n);r&&(r.end=Object.assign({},s),o.push(["exit",r,e])),i.end=Object.assign({},s),o.push(["exit",i,e]),t.add(n+1,0,o)}function Bo(t,e){const n=t[e],i=n[0]==="enter"?"start":"end";return n[1][i]}const PR={name:"tasklistCheck",tokenize:kR};function LR(){return{text:{91:PR}}}function kR(t,e,n){const i=this;return r;function r(l){return i.previous!==null||!i._gfmTasklistFirstContentOfListItem?n(l):(t.enter("taskListCheck"),t.enter("taskListCheckMarker"),t.consume(l),t.exit("taskListCheckMarker"),o)}function o(l){return xt(l)?(t.enter("taskListCheckValueUnchecked"),t.consume(l),t.exit("taskListCheckValueUnchecked"),s):l===88||l===120?(t.enter("taskListCheckValueChecked"),t.consume(l),t.exit("taskListCheckValueChecked"),s):n(l)}function s(l){return l===93?(t.enter("taskListCheckMarker"),t.consume(l),t.exit("taskListCheckMarker"),t.exit("taskListCheck"),a):n(l)}function a(l){return Ie(l)?e(l):qe(l)?t.check({tokenize:IR},e,n)(l):n(l)}}function IR(t,e,n){return it(t,i,"whitespace");function i(r){return r===null?n(r):e(r)}}function DR(t){return my([oR(),mR(),ER(t),AR(),LR()])}const NR={};function FR(t){const e=this,n=t||NR,i=e.data(),r=i.micromarkExtensions||(i.micromarkExtensions=[]),o=i.fromMarkdownExtensions||(i.fromMarkdownExtensions=[]),s=i.toMarkdownExtensions||(i.toMarkdownExtensions=[]);r.push(DR(n)),o.push(tR()),s.push(nR(n))}function pl({icon:t,label:e,value:n,color:i}){return $.jsxs("div",{className:"glass-panel",style:{border:`1px solid ${i}33`,borderRadius:14,padding:"16px 20px",background:`linear-gradient(135deg, rgba(16, 16, 32, 0.5) 0%, ${i}0b 100%)`,boxShadow:"0 8px 24px rgba(0, 0, 0, 0.2)"},children:[$.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[$.jsx(t,{size:14,color:i}),$.jsx("span",{style:{fontSize:10,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text-muted)"},children:e})]}),$.jsx("span",{style:{fontSize:22,fontWeight:800,color:i,letterSpacing:"-0.02em"},children:n})]})}function UR({reportText:t,patterns:e,hfScore:n,teamName:i,status:r,activeTab:o}){var f,c;const s=rt.useRef(null);rt.useEffect(()=>{var d;r==="running"&&((d=s.current)==null||d.scrollIntoView({behavior:"smooth"}))},[t,r]);const a=()=>{const d=new Blob([t],{type:"text/markdown"}),h=URL.createObjectURL(d),m=document.createElement("a");m.href=h,m.download=`${i.replace(/\s+/g,"_")}_scout_report.md`,m.click(),URL.revokeObjectURL(h)};if(!t)return null;const l=(e==null?void 0:e.confidence_score)??75,u=((f=e==null?void 0:e.critical_vulnerabilities)==null?void 0:f.length)??0;return $.jsxs("div",{style:ln.wrap,className:"animate-fade-in",children:[o==="report"&&$.jsxs("div",{style:ln.reportCard,className:"glass-panel",children:[$.jsxs("div",{style:ln.reportHeader,children:[$.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[$.jsx(ey,{size:14,color:"var(--accent-cyan)"}),$.jsx("span",{style:ln.reportTitle,children:"LOCKER-ROOM SCOUTING REPORT"})]}),r==="done"&&$.jsxs("button",{onClick:a,style:ln.downloadBtn,children:[$.jsx(NE,{size:14,style:{marginRight:6}})," Download Markdown"]})]}),$.jsxs("div",{style:ln.markdown,className:"markdown-body",children:[$.jsx(cC,{remarkPlugins:[FR],children:t}),r==="running"&&$.jsx("span",{style:ln.cursor,children:"▊"})]}),$.jsx("div",{ref:s})]}),o==="insights"&&$.jsxs($.Fragment,{children:[e&&$.jsxs("div",{style:ln.statsRow,children:[$.jsx(pl,{icon:VE,label:"Confidence",value:`${l}%`,color:l>70?"var(--green)":"var(--amber)"}),$.jsx(pl,{icon:XE,label:"Vulnerabilities",value:u,color:"var(--amber)"}),$.jsx(pl,{icon:GE,label:"Rec. Formation",value:e.recommended_formation||"—",color:"var(--accent-blue)"}),$.jsx(pl,{icon:Op,label:"Scorer Tone",value:n?`${Math.round(n.actionability*100)}% Action`:"Generating…",color:"var(--accent-cyan)"})]}),((c=e==null?void 0:e.critical_vulnerabilities)==null?void 0:c.length)>0&&r==="done"&&$.jsxs("div",{style:ln.vulnSection,children:[$.jsx("p",{style:ln.sectionLabel,children:"CRITICAL OPPONENT WEAKNESSES"}),$.jsx("div",{style:ln.vulnGrid,children:e.critical_vulnerabilities.map((d,h)=>{const m=d.confidence.toLowerCase(),y=m==="high",x=m==="medium",p=y?"rgba(255, 117, 140, 0.45)":x?"rgba(251, 191, 36, 0.45)":"rgba(0, 242, 254, 0.25)",g=y?"rgba(255, 117, 140, 0.04)":x?"rgba(251, 191, 36, 0.04)":"rgba(0, 242, 254, 0.04)",v=y?"var(--red)":x?"var(--amber)":"var(--accent-cyan)",E=y?"rgba(255, 117, 140, 0.1)":x?"rgba(251, 191, 36, 0.1)":"rgba(0, 242, 254, 0.1)";return $.jsxs("div",{className:"glass-panel",style:{...ln.vulnCard,borderColor:p,background:`linear-gradient(135deg, rgba(14, 22, 38, 0.5) 0%, ${g} 100%)`,transform:"translateY(0)",transition:"all 0.3s cubic-bezier(0.16, 1, 0.3, 1)"},onMouseEnter:A=>{A.currentTarget.style.transform="translateY(-4px)",A.currentTarget.style.boxShadow=`0 12px 24px ${p}22`},onMouseLeave:A=>{A.currentTarget.style.transform="translateY(0)",A.currentTarget.style.boxShadow="none"},children:[$.jsx("div",{style:ln.vulnTop,children:$.jsxs("span",{style:{...ln.confBadge,background:E,color:v,border:`1px solid ${v}33`},children:[m," CONFIDENCE"]})}),$.jsx("p",{style:ln.vulnTitle,children:d.vulnerability}),$.jsx("p",{style:ln.vulnHow,children:d.how_to_exploit})]},h)})})]})]})]})}const ln={wrap:{display:"flex",flexDirection:"column",gap:24},statsRow:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:16},reportCard:{borderRadius:20,overflow:"hidden"},reportHeader:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"20px 28px",borderBottom:"1px solid var(--border)",background:"rgba(4, 6, 10, 0.4)"},reportTitle:{fontSize:11,fontWeight:700,color:"var(--text-muted)",letterSpacing:"0.12em"},downloadBtn:{display:"flex",alignItems:"center",background:"rgba(0, 242, 254, 0.06)",border:"1px solid rgba(0, 242, 254, 0.25)",borderRadius:8,padding:"8px 16px",color:"var(--accent-cyan)",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s"},markdown:{padding:"32px 36px",lineHeight:1.8,fontSize:14,color:"#e2e8f0"},cursor:{animation:"blink 1s step-end infinite",color:"var(--accent-cyan)",marginLeft:4,fontSize:16,verticalAlign:"middle"},sectionLabel:{fontSize:10,fontWeight:700,letterSpacing:"0.12em",color:"var(--text-muted)",marginBottom:16},vulnSection:{},vulnGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",gap:16},vulnCard:{borderRadius:16,padding:20,border:"1px solid"},vulnTop:{marginBottom:12},confBadge:{fontSize:9,fontWeight:800,padding:"3px 8px",borderRadius:4,letterSpacing:"0.06em"},vulnTitle:{fontSize:14,fontWeight:700,color:"var(--text)",marginBottom:8,lineHeight:1.5},vulnHow:{fontSize:12,color:"var(--text-muted)",lineHeight:1.6}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const om="184",OR=0,D0=1,BR=2,Jl=1,zR=2,Ys=3,Ur=0,Cn=1,Xi=2,Ki=0,ss=1,N0=2,F0=3,U0=4,HR=5,Qr=100,VR=101,GR=102,WR=103,XR=104,jR=200,qR=201,$R=202,YR=203,Qd=204,Jd=205,KR=206,ZR=207,QR=208,JR=209,e3=210,t3=211,n3=212,i3=213,r3=214,eh=0,th=1,nh=2,ms=3,ih=4,rh=5,oh=6,sh=7,fS=0,o3=1,s3=2,Ri=0,dS=1,hS=2,pS=3,mS=4,gS=5,xS=6,vS=7,_S=300,mo=301,gs=302,uf=303,cf=304,pc=306,ah=1e3,$i=1001,lh=1002,tn=1003,a3=1004,ml=1005,dn=1006,ff=1007,io=1008,Zn=1009,yS=1010,SS=1011,Ca=1012,sm=1013,ki=1014,Ti=1015,nr=1016,am=1017,lm=1018,Ra=1020,MS=35902,ES=35899,wS=1021,TS=1022,ci=1023,ir=1026,ro=1027,bS=1028,um=1029,go=1030,cm=1031,fm=1033,eu=33776,tu=33777,nu=33778,iu=33779,uh=35840,ch=35841,fh=35842,dh=35843,hh=36196,ph=37492,mh=37496,gh=37488,xh=37489,Du=37490,vh=37491,_h=37808,yh=37809,Sh=37810,Mh=37811,Eh=37812,wh=37813,Th=37814,bh=37815,Ah=37816,Ch=37817,Rh=37818,Ph=37819,Lh=37820,kh=37821,Ih=36492,Dh=36494,Nh=36495,Fh=36283,Uh=36284,Nu=36285,Oh=36286,l3=3200,O0=0,u3=1,Mr="",jn="srgb",Fu="srgb-linear",Uu="linear",st="srgb",To=7680,B0=519,c3=512,f3=513,d3=514,dm=515,h3=516,p3=517,hm=518,m3=519,z0=35044,H0="300 es",bi=2e3,Ou=2001;function g3(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Bu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function x3(){const t=Bu("canvas");return t.style.display="block",t}const V0={};function G0(...t){const e="THREE."+t.shift();console.log(e,...t)}function AS(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ne(...t){t=AS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function et(...t){t=AS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Bh(...t){const e=t.join(" ");e in V0||(V0[e]=!0,Ne(...t))}function v3(t,e,n){return new Promise(function(i,r){function o(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}const _3={[eh]:th,[nh]:oh,[ih]:sh,[ms]:rh,[th]:eh,[oh]:nh,[sh]:ih,[rh]:ms};class So{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=Math.PI/180,zh=180/Math.PI;function za(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[t&255]+un[t>>8&255]+un[t>>16&255]+un[t>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[n&63|128]+un[n>>8&255]+"-"+un[n>>16&255]+un[n>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function Qe(t,e,n){return Math.max(e,Math.min(n,t))}function y3(t,e){return(t%e+e)%e}function hf(t,e,n){return(1-n)*t+n*e}function Us(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Sn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const xm=class xm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xm.prototype.isVector2=!0;let dt=xm;class ws{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,o,s,a){let l=i[r+0],u=i[r+1],f=i[r+2],c=i[r+3],d=o[s+0],h=o[s+1],m=o[s+2],y=o[s+3];if(c!==y||l!==d||u!==h||f!==m){let x=l*d+u*h+f*m+c*y;x<0&&(d=-d,h=-h,m=-m,y=-y,x=-x);let p=1-a;if(x<.9995){const g=Math.acos(x),v=Math.sin(g);p=Math.sin(p*g)/v,a=Math.sin(a*g)/v,l=l*p+d*a,u=u*p+h*a,f=f*p+m*a,c=c*p+y*a}else{l=l*p+d*a,u=u*p+h*a,f=f*p+m*a,c=c*p+y*a;const g=1/Math.sqrt(l*l+u*u+f*f+c*c);l*=g,u*=g,f*=g,c*=g}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=c}static multiplyQuaternionsFlat(e,n,i,r,o,s){const a=i[r],l=i[r+1],u=i[r+2],f=i[r+3],c=o[s],d=o[s+1],h=o[s+2],m=o[s+3];return e[n]=a*m+f*c+l*h-u*d,e[n+1]=l*m+f*d+u*c-a*h,e[n+2]=u*m+f*h+a*d-l*c,e[n+3]=f*m-a*c-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,u=a(i/2),f=a(r/2),c=a(o/2),d=l(i/2),h=l(r/2),m=l(o/2);switch(s){case"XYZ":this._x=d*f*c+u*h*m,this._y=u*h*c-d*f*m,this._z=u*f*m+d*h*c,this._w=u*f*c-d*h*m;break;case"YXZ":this._x=d*f*c+u*h*m,this._y=u*h*c-d*f*m,this._z=u*f*m-d*h*c,this._w=u*f*c+d*h*m;break;case"ZXY":this._x=d*f*c-u*h*m,this._y=u*h*c+d*f*m,this._z=u*f*m+d*h*c,this._w=u*f*c-d*h*m;break;case"ZYX":this._x=d*f*c-u*h*m,this._y=u*h*c+d*f*m,this._z=u*f*m-d*h*c,this._w=u*f*c+d*h*m;break;case"YZX":this._x=d*f*c+u*h*m,this._y=u*h*c+d*f*m,this._z=u*f*m-d*h*c,this._w=u*f*c-d*h*m;break;case"XZY":this._x=d*f*c-u*h*m,this._y=u*h*c-d*f*m,this._z=u*f*m+d*h*c,this._w=u*f*c+d*h*m;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],o=n[8],s=n[1],a=n[5],l=n[9],u=n[2],f=n[6],c=n[10],d=i+a+c;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(o-u)*h,this._z=(s-r)*h}else if(i>a&&i>c){const h=2*Math.sqrt(1+i-a-c);this._w=(f-l)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(o+u)/h}else if(a>c){const h=2*Math.sqrt(1+a-i-c);this._w=(o-u)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+c-i-a);this._w=(s-r)/h,this._x=(o+u)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,o=e._z,s=e._w,a=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+s*a+r*u-o*l,this._y=r*f+s*l+o*a-i*u,this._z=o*f+s*u+i*l-r*a,this._w=s*f-i*a-r*l-o*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,o=-o,s=-s,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,n=Math.sin(n*u)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+o*n,this._w=this._w*l+s*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+o*n,this._w=this._w*l+s*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(n),o*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vm=class vm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(W0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(W0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,u=2*(s*r-a*i),f=2*(a*n-o*r),c=2*(o*i-s*n);return this.x=n+l*u+s*c-a*f,this.y=i+l*f+a*u-o*c,this.z=r+l*c+o*f-s*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,o=e.z,s=n.x,a=n.y,l=n.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vm.prototype.isVector3=!0;let k=vm;const pf=new k,W0=new ws,_m=class _m{constructor(e,n,i,r,o,s,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,u)}set(e,n,i,r,o,s,a,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=o,f[5]=l,f[6]=i,f[7]=s,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[3],l=i[6],u=i[1],f=i[4],c=i[7],d=i[2],h=i[5],m=i[8],y=r[0],x=r[3],p=r[6],g=r[1],v=r[4],E=r[7],A=r[2],M=r[5],C=r[8];return o[0]=s*y+a*g+l*A,o[3]=s*x+a*v+l*M,o[6]=s*p+a*E+l*C,o[1]=u*y+f*g+c*A,o[4]=u*x+f*v+c*M,o[7]=u*p+f*E+c*C,o[2]=d*y+h*g+m*A,o[5]=d*x+h*v+m*M,o[8]=d*p+h*E+m*C,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return n*s*f-n*a*u-i*o*f+i*a*l+r*o*u-r*s*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],u=e[7],f=e[8],c=f*s-a*u,d=a*l-f*o,h=u*o-s*l,m=n*c+i*d+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=c*y,e[1]=(r*u-f*i)*y,e[2]=(a*i-r*s)*y,e[3]=d*y,e[4]=(f*n-r*l)*y,e[5]=(r*o-a*n)*y,e[6]=h*y,e[7]=(i*l-u*n)*y,e[8]=(s*n-i*o)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,o,s,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*s+u*a)+s+e,-r*u,r*l,-r*(-u*s+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(mf.makeScale(e,n)),this}rotate(e){return this.premultiply(mf.makeRotation(-e)),this}translate(e,n){return this.premultiply(mf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_m.prototype.isMatrix3=!0;let ze=_m;const mf=new ze,X0=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),j0=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S3(){const t={enabled:!0,workingColorSpace:Fu,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===st&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===st&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mr?Uu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Bh("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Bh("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Fu]:{primaries:e,whitePoint:i,transfer:Uu,toXYZ:X0,fromXYZ:j0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:i,transfer:st,toXYZ:X0,fromXYZ:j0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),t}const Ze=S3();function Zi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function as(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let bo;class M3{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{bo===void 0&&(bo=Bu("canvas")),bo.width=e.width,bo.height=e.height;const r=bo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=bo}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Bu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Zi(o[s]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Zi(n[i]/255)*255):n[i]=Zi(n[i]);return{data:n,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let E3=0;class pm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E3++}),this.uuid=za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(gf(r[s].image)):o.push(gf(r[s]))}else o=gf(r);i.url=o}return n||(e.images[this.uuid]=i),i}}function gf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?M3.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let w3=0;const xf=new k;class vn extends So{constructor(e=vn.DEFAULT_IMAGE,n=vn.DEFAULT_MAPPING,i=$i,r=$i,o=dn,s=io,a=ci,l=Zn,u=vn.DEFAULT_ANISOTROPY,f=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w3++}),this.uuid=za(),this.name="",this.source=new pm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(xf).x}get height(){return this.source.getSize(xf).y}get depth(){return this.source.getSize(xf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ne(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ne(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_S)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ah:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case lh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ah:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case lh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=_S;vn.DEFAULT_ANISOTROPY=1;const ym=class ym{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*n+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*n+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*n+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,o;const l=e.elements,u=l[0],f=l[4],c=l[8],d=l[1],h=l[5],m=l[9],y=l[2],x=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(c-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(c+y)<.1&&Math.abs(m+x)<.1&&Math.abs(u+h+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const v=(u+1)/2,E=(h+1)/2,A=(p+1)/2,M=(f+d)/4,C=(c+y)/4,S=(m+x)/4;return v>E&&v>A?v<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(v),r=M/i,o=C/i):E>A?E<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(E),i=M/r,o=S/r):A<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(A),i=C/o,r=S/o),this.set(i,r,o,n),this}let g=Math.sqrt((x-m)*(x-m)+(c-y)*(c-y)+(d-f)*(d-f));return Math.abs(g)<.001&&(g=1),this.x=(x-m)/g,this.y=(c-y)/g,this.z=(d-f)/g,this.w=Math.acos((u+h+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this.w=Qe(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this.w=Qe(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ym.prototype.isVector4=!0;let Ot=ym;class T3 extends So{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ot(0,0,e,n),this.scissorTest=!1,this.viewport=new Ot(0,0,e,n),this.textures=[];const r={width:e,height:n,depth:i.depth},o=new vn(r),s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new pm(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends T3{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class CS extends vn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class b3 extends vn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vu=class Vu{constructor(e,n,i,r,o,s,a,l,u,f,c,d,h,m,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,u,f,c,d,h,m,y,x)}set(e,n,i,r,o,s,a,l,u,f,c,d,h,m,y,x){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=o,p[5]=s,p[9]=a,p[13]=l,p[2]=u,p[6]=f,p[10]=c,p[14]=d,p[3]=h,p[7]=m,p[11]=y,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ao.setFromMatrixColumn(e,0).length(),o=1/Ao.setFromMatrixColumn(e,1).length(),s=1/Ao.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(o),c=Math.sin(o);if(e.order==="XYZ"){const d=s*f,h=s*c,m=a*f,y=a*c;n[0]=l*f,n[4]=-l*c,n[8]=u,n[1]=h+m*u,n[5]=d-y*u,n[9]=-a*l,n[2]=y-d*u,n[6]=m+h*u,n[10]=s*l}else if(e.order==="YXZ"){const d=l*f,h=l*c,m=u*f,y=u*c;n[0]=d+y*a,n[4]=m*a-h,n[8]=s*u,n[1]=s*c,n[5]=s*f,n[9]=-a,n[2]=h*a-m,n[6]=y+d*a,n[10]=s*l}else if(e.order==="ZXY"){const d=l*f,h=l*c,m=u*f,y=u*c;n[0]=d-y*a,n[4]=-s*c,n[8]=m+h*a,n[1]=h+m*a,n[5]=s*f,n[9]=y-d*a,n[2]=-s*u,n[6]=a,n[10]=s*l}else if(e.order==="ZYX"){const d=s*f,h=s*c,m=a*f,y=a*c;n[0]=l*f,n[4]=m*u-h,n[8]=d*u+y,n[1]=l*c,n[5]=y*u+d,n[9]=h*u-m,n[2]=-u,n[6]=a*l,n[10]=s*l}else if(e.order==="YZX"){const d=s*l,h=s*u,m=a*l,y=a*u;n[0]=l*f,n[4]=y-d*c,n[8]=m*c+h,n[1]=c,n[5]=s*f,n[9]=-a*f,n[2]=-u*f,n[6]=h*c+m,n[10]=d-y*c}else if(e.order==="XZY"){const d=s*l,h=s*u,m=a*l,y=a*u;n[0]=l*f,n[4]=-c,n[8]=u*f,n[1]=d*c+y,n[5]=s*f,n[9]=h*c-m,n[2]=m*c-h,n[6]=a*f,n[10]=y*c+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A3,e,C3)}lookAt(e,n,i){const r=this.elements;return In.subVectors(e,n),In.lengthSq()===0&&(In.z=1),In.normalize(),dr.crossVectors(i,In),dr.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),dr.crossVectors(i,In)),dr.normalize(),gl.crossVectors(In,dr),r[0]=dr.x,r[4]=gl.x,r[8]=In.x,r[1]=dr.y,r[5]=gl.y,r[9]=In.y,r[2]=dr.z,r[6]=gl.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[4],l=i[8],u=i[12],f=i[1],c=i[5],d=i[9],h=i[13],m=i[2],y=i[6],x=i[10],p=i[14],g=i[3],v=i[7],E=i[11],A=i[15],M=r[0],C=r[4],S=r[8],L=r[12],w=r[1],R=r[5],N=r[9],B=r[13],q=r[2],F=r[6],W=r[10],H=r[14],V=r[3],Z=r[7],b=r[11],oe=r[15];return o[0]=s*M+a*w+l*q+u*V,o[4]=s*C+a*R+l*F+u*Z,o[8]=s*S+a*N+l*W+u*b,o[12]=s*L+a*B+l*H+u*oe,o[1]=f*M+c*w+d*q+h*V,o[5]=f*C+c*R+d*F+h*Z,o[9]=f*S+c*N+d*W+h*b,o[13]=f*L+c*B+d*H+h*oe,o[2]=m*M+y*w+x*q+p*V,o[6]=m*C+y*R+x*F+p*Z,o[10]=m*S+y*N+x*W+p*b,o[14]=m*L+y*B+x*H+p*oe,o[3]=g*M+v*w+E*q+A*V,o[7]=g*C+v*R+E*F+A*Z,o[11]=g*S+v*N+E*W+A*b,o[15]=g*L+v*B+E*H+A*oe,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],u=e[13],f=e[2],c=e[6],d=e[10],h=e[14],m=e[3],y=e[7],x=e[11],p=e[15],g=l*h-u*d,v=a*h-u*c,E=a*d-l*c,A=s*h-u*f,M=s*d-l*f,C=s*c-a*f;return n*(y*g-x*v+p*E)-i*(m*g-x*A+p*M)+r*(m*v-y*A+p*C)-o*(m*E-y*M+x*C)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],u=e[7],f=e[8],c=e[9],d=e[10],h=e[11],m=e[12],y=e[13],x=e[14],p=e[15],g=n*a-i*s,v=n*l-r*s,E=n*u-o*s,A=i*l-r*a,M=i*u-o*a,C=r*u-o*l,S=f*y-c*m,L=f*x-d*m,w=f*p-h*m,R=c*x-d*y,N=c*p-h*y,B=d*p-h*x,q=g*B-v*N+E*R+A*w-M*L+C*S;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/q;return e[0]=(a*B-l*N+u*R)*F,e[1]=(r*N-i*B-o*R)*F,e[2]=(y*C-x*M+p*A)*F,e[3]=(d*M-c*C-h*A)*F,e[4]=(l*w-s*B-u*L)*F,e[5]=(n*B-r*w+o*L)*F,e[6]=(x*E-m*C-p*v)*F,e[7]=(f*C-d*E+h*v)*F,e[8]=(s*N-a*w+u*S)*F,e[9]=(i*w-n*N-o*S)*F,e[10]=(m*M-y*E+p*g)*F,e[11]=(c*E-f*M-h*g)*F,e[12]=(a*L-s*R-l*S)*F,e[13]=(n*R-i*L+r*S)*F,e[14]=(y*v-m*A-x*g)*F,e[15]=(f*A-c*v+d*g)*F,this}scale(e){const n=this.elements,i=e.x,r=e.y,o=e.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),o=1-i,s=e.x,a=e.y,l=e.z,u=o*s,f=o*a;return this.set(u*s+i,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+i,f*l-r*s,0,u*l-r*a,f*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,o=n._x,s=n._y,a=n._z,l=n._w,u=o+o,f=s+s,c=a+a,d=o*u,h=o*f,m=o*c,y=s*f,x=s*c,p=a*c,g=l*u,v=l*f,E=l*c,A=i.x,M=i.y,C=i.z;return r[0]=(1-(y+p))*A,r[1]=(h+E)*A,r[2]=(m-v)*A,r[3]=0,r[4]=(h-E)*M,r[5]=(1-(d+p))*M,r[6]=(x+g)*M,r[7]=0,r[8]=(m+v)*C,r[9]=(x-g)*C,r[10]=(1-(d+y))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const o=this.determinant();if(o===0)return i.set(1,1,1),n.identity(),this;let s=Ao.set(r[0],r[1],r[2]).length();const a=Ao.set(r[4],r[5],r[6]).length(),l=Ao.set(r[8],r[9],r[10]).length();o<0&&(s=-s),ii.copy(this);const u=1/s,f=1/a,c=1/l;return ii.elements[0]*=u,ii.elements[1]*=u,ii.elements[2]*=u,ii.elements[4]*=f,ii.elements[5]*=f,ii.elements[6]*=f,ii.elements[8]*=c,ii.elements[9]*=c,ii.elements[10]*=c,n.setFromRotationMatrix(ii),i.x=s,i.y=a,i.z=l,this}makePerspective(e,n,i,r,o,s,a=bi,l=!1){const u=this.elements,f=2*o/(n-e),c=2*o/(i-r),d=(n+e)/(n-e),h=(i+r)/(i-r);let m,y;if(l)m=o/(s-o),y=s*o/(s-o);else if(a===bi)m=-(s+o)/(s-o),y=-2*s*o/(s-o);else if(a===Ou)m=-s/(s-o),y=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=c,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,o,s,a=bi,l=!1){const u=this.elements,f=2/(n-e),c=2/(i-r),d=-(n+e)/(n-e),h=-(i+r)/(i-r);let m,y;if(l)m=1/(s-o),y=s/(s-o);else if(a===bi)m=-2/(s-o),y=-(s+o)/(s-o);else if(a===Ou)m=-1/(s-o),y=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=c,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Vu.prototype.isMatrix4=!0;let Vt=Vu;const Ao=new k,ii=new Vt,A3=new k(0,0,0),C3=new k(1,1,1),dr=new k,gl=new k,In=new k,q0=new Vt,$0=new ws;class xo{constructor(e=0,n=0,i=0,r=xo.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],u=r[5],f=r[9],c=r[2],d=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,o),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,h),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-c,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(q0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return $0.setFromEuler(this),this.setFromQuaternion($0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xo.DEFAULT_ORDER="XYZ";class RS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let R3=0;const Y0=new k,Co=new ws,Oi=new Vt,xl=new k,Os=new k,P3=new k,L3=new ws,K0=new k(1,0,0),Z0=new k(0,1,0),Q0=new k(0,0,1),J0={type:"added"},k3={type:"removed"},Ro={type:"childadded",child:null},vf={type:"childremoved",child:null};class Rn extends So{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R3++}),this.uuid=za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();const e=new k,n=new xo,i=new ws,r=new k(1,1,1);function o(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ze}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new RS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Co.setFromAxisAngle(e,n),this.quaternion.multiply(Co),this}rotateOnWorldAxis(e,n){return Co.setFromAxisAngle(e,n),this.quaternion.premultiply(Co),this}rotateX(e){return this.rotateOnAxis(K0,e)}rotateY(e){return this.rotateOnAxis(Z0,e)}rotateZ(e){return this.rotateOnAxis(Q0,e)}translateOnAxis(e,n){return Y0.copy(e).applyQuaternion(this.quaternion),this.position.add(Y0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(K0,e)}translateY(e){return this.translateOnAxis(Z0,e)}translateZ(e){return this.translateOnAxis(Q0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?xl.copy(e):xl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Os,xl,this.up):Oi.lookAt(xl,Os,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),Co.setFromRotationMatrix(Oi),this.quaternion.premultiply(Co.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(J0),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(k3),vf.child=e,this.dispatchEvent(vf),vf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(J0),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,P3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,L3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=n-o[0]*n-o[4]*i-o[8]*r,o[13]+=i-o[1]*n-o[5]*i-o[9]*r,o[14]+=r-o[2]*n-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const c=l[u];o(e.shapes,c)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(o(e.animations,l))}}if(n){const a=s(e.geometries),l=s(e.materials),u=s(e.textures),f=s(e.images),c=s(e.shapes),d=s(e.skeletons),h=s(e.animations),m=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Rn.DEFAULT_UP=new k(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qo extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const I3={type:"move"};class _f{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,o=null,s=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){s=!0;for(const y of e.hand.values()){const x=n.getJointPose(y,i),p=this._getHandJoint(u,y);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const f=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],d=f.position.distanceTo(c.position),h=.02,m=.005;u.inputState.pinching&&d>h+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=n.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I3)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Qo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const PS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},vl={h:0,s:0,l:0};function yf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class at{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Ze.workingColorSpace){return this.r=e,this.g=n,this.b=i,Ze.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Ze.workingColorSpace){if(e=y3(e,1),n=Qe(n,0,1),i=Qe(i,0,1),n===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+n):i+n-i*n,s=2*i-o;this.r=yf(s,o,e+1/3),this.g=yf(s,o,e),this.b=yf(s,o,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,n=jn){function i(o){o!==void 0&&parseFloat(o)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:Ne("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(o,16),n);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=jn){const i=PS[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return Ze.workingToColorSpace(cn.copy(this),e),Math.round(Qe(cn.r*255,0,255))*65536+Math.round(Qe(cn.g*255,0,255))*256+Math.round(Qe(cn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ze.workingColorSpace){Ze.workingToColorSpace(cn.copy(this),n);const i=cn.r,r=cn.g,o=cn.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let l,u;const f=(a+s)/2;if(a===s)l=0,u=0;else{const c=s-a;switch(u=f<=.5?c/(s+a):c/(2-s-a),s){case i:l=(r-o)/c+(r<o?6:0);break;case r:l=(o-i)/c+2;break;case o:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=Ze.workingColorSpace){return Ze.workingToColorSpace(cn.copy(this),n),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=jn){Ze.workingToColorSpace(cn.copy(this),e);const n=cn.r,i=cn.g,r=cn.b;return e!==jn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+n,hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(hr),e.getHSL(vl);const i=hf(hr.h,vl.h,n),r=hf(hr.s,vl.s,n),o=hf(hr.l,vl.l,n);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new at;at.NAMES=PS;class D3 extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xo,this.environmentIntensity=1,this.environmentRotation=new xo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ri=new k,Bi=new k,Sf=new k,zi=new k,Po=new k,Lo=new k,ex=new k,Mf=new k,Ef=new k,wf=new k,Tf=new Ot,bf=new Ot,Af=new Ot;class ui{constructor(e=new k,n=new k,i=new k){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ri.subVectors(e,n),r.cross(ri);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,n,i,r,o){ri.subVectors(r,n),Bi.subVectors(i,n),Sf.subVectors(e,n);const s=ri.dot(ri),a=ri.dot(Bi),l=ri.dot(Sf),u=Bi.dot(Bi),f=Bi.dot(Sf),c=s*u-a*a;if(c===0)return o.set(0,0,0),null;const d=1/c,h=(u*l-a*f)*d,m=(s*f-a*l)*d;return o.set(1-h-m,m,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,n,i,r,o,s,a,l){return this.getBarycoord(e,n,i,r,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,zi.x),l.addScaledVector(s,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,n,i,r,o,s){return Tf.setScalar(0),bf.setScalar(0),Af.setScalar(0),Tf.fromBufferAttribute(e,n),bf.fromBufferAttribute(e,i),Af.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Tf,o.x),s.addScaledVector(bf,o.y),s.addScaledVector(Af,o.z),s}static isFrontFacing(e,n,i,r){return ri.subVectors(i,n),Bi.subVectors(e,n),ri.cross(Bi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ri.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ui.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,o){return ui.getInterpolation(e,this.a,this.b,this.c,n,i,r,o)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,o=this.c;let s,a;Po.subVectors(r,i),Lo.subVectors(o,i),Mf.subVectors(e,i);const l=Po.dot(Mf),u=Lo.dot(Mf);if(l<=0&&u<=0)return n.copy(i);Ef.subVectors(e,r);const f=Po.dot(Ef),c=Lo.dot(Ef);if(f>=0&&c<=f)return n.copy(r);const d=l*c-f*u;if(d<=0&&l>=0&&f<=0)return s=l/(l-f),n.copy(i).addScaledVector(Po,s);wf.subVectors(e,o);const h=Po.dot(wf),m=Lo.dot(wf);if(m>=0&&h<=m)return n.copy(o);const y=h*u-l*m;if(y<=0&&u>=0&&m<=0)return a=u/(u-m),n.copy(i).addScaledVector(Lo,a);const x=f*m-h*c;if(x<=0&&c-f>=0&&h-m>=0)return ex.subVectors(o,r),a=(c-f)/(c-f+(h-m)),n.copy(r).addScaledVector(ex,a);const p=1/(x+y+d);return s=y*p,a=d*p,n.copy(i).addScaledVector(Po,s).addScaledVector(Lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ha{constructor(e=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(oi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(oi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=oi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(n===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,oi):oi.fromBufferAttribute(o,s),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_l.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_l.copy(i.boundingBox)),_l.applyMatrix4(e.matrixWorld),this.union(_l)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),yl.subVectors(this.max,Bs),ko.subVectors(e.a,Bs),Io.subVectors(e.b,Bs),Do.subVectors(e.c,Bs),pr.subVectors(Io,ko),mr.subVectors(Do,Io),Wr.subVectors(ko,Do);let n=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Wr.z,Wr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Wr.z,0,-Wr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Wr.y,Wr.x,0];return!Cf(n,ko,Io,Do,yl)||(n=[1,0,0,0,1,0,0,0,1],!Cf(n,ko,Io,Do,yl))?!1:(Sl.crossVectors(pr,mr),n=[Sl.x,Sl.y,Sl.z],Cf(n,ko,Io,Do,yl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hi=[new k,new k,new k,new k,new k,new k,new k,new k],oi=new k,_l=new Ha,ko=new k,Io=new k,Do=new k,pr=new k,mr=new k,Wr=new k,Bs=new k,yl=new k,Sl=new k,Xr=new k;function Cf(t,e,n,i,r){for(let o=0,s=t.length-3;o<=s;o+=3){Xr.fromArray(t,o);const a=r.x*Math.abs(Xr.x)+r.y*Math.abs(Xr.y)+r.z*Math.abs(Xr.z),l=e.dot(Xr),u=n.dot(Xr),f=i.dot(Xr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const Bt=new k,Ml=new dt;let N3=0;class Li extends So{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N3++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=z0,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ml.fromBufferAttribute(this,n),Ml.applyMatrix3(e),this.setXY(n,Ml.x,Ml.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix3(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix4(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyNormalMatrix(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.transformDirection(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Us(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Sn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Us(n,this.array)),n}setX(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Us(n,this.array)),n}setY(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Us(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Us(n,this.array)),n}setW(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),r=Sn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,o){return e*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),r=Sn(r,this.array),o=Sn(o,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==z0&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class LS extends Li{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class kS extends Li{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Pn extends Li{constructor(e,n,i){super(new Float32Array(e),n,i)}}const F3=new Ha,zs=new k,Rf=new k;class mc{constructor(e=new k,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):F3.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);const n=zs.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(zs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Rf)),this.expandByPoint(zs.copy(e.center).sub(Rf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let U3=0;const Xn=new Vt,Pf=new Rn,No=new k,Dn=new Ha,Hs=new Ha,Yt=new k;class Gt extends So{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U3++}),this.uuid=za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g3(e)?kS:LS)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ze().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,n,i){return Xn.makeTranslation(e,n,i),this.applyMatrix4(Xn),this}scale(e,n,i){return Xn.makeScale(e,n,i),this.applyMatrix4(Xn),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Pn(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const o=e[r];n.setXYZ(r,o.x,o.y,o.z||0)}e.length>n.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ha);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const o=n[i];Dn.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),n)for(let o=0,s=n.length;o<s;o++){const a=n[o];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Dn.min,Hs.min),Dn.expandByPoint(Yt),Yt.addVectors(Dn.max,Hs.max),Dn.expandByPoint(Yt)):(Dn.expandByPoint(Hs.min),Dn.expandByPoint(Hs.max))}Dn.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)Yt.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(Yt));if(n)for(let o=0,s=n.length;o<s;o++){const a=n[o],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)Yt.fromBufferAttribute(a,u),l&&(No.fromBufferAttribute(e,u),Yt.add(No)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new k,l[S]=new k;const u=new k,f=new k,c=new k,d=new dt,h=new dt,m=new dt,y=new k,x=new k;function p(S,L,w){u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,L),c.fromBufferAttribute(i,w),d.fromBufferAttribute(o,S),h.fromBufferAttribute(o,L),m.fromBufferAttribute(o,w),f.sub(u),c.sub(u),h.sub(d),m.sub(d);const R=1/(h.x*m.y-m.x*h.y);isFinite(R)&&(y.copy(f).multiplyScalar(m.y).addScaledVector(c,-h.y).multiplyScalar(R),x.copy(c).multiplyScalar(h.x).addScaledVector(f,-m.x).multiplyScalar(R),a[S].add(y),a[L].add(y),a[w].add(y),l[S].add(x),l[L].add(x),l[w].add(x))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let S=0,L=g.length;S<L;++S){const w=g[S],R=w.start,N=w.count;for(let B=R,q=R+N;B<q;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const v=new k,E=new k,A=new k,M=new k;function C(S){A.fromBufferAttribute(r,S),M.copy(A);const L=a[S];v.copy(L),v.sub(A.multiplyScalar(A.dot(L))).normalize(),E.crossVectors(M,L);const R=E.dot(l[S])<0?-1:1;s.setXYZW(S,v.x,v.y,v.z,R)}for(let S=0,L=g.length;S<L;++S){const w=g[S],R=w.start,N=w.count;for(let B=R,q=R+N;B<q;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Li(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const r=new k,o=new k,s=new k,a=new k,l=new k,u=new k,f=new k,c=new k;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),y=e.getX(d+1),x=e.getX(d+2);r.fromBufferAttribute(n,m),o.fromBufferAttribute(n,y),s.fromBufferAttribute(n,x),f.subVectors(s,o),c.subVectors(r,o),f.cross(c),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,x),a.add(f),l.add(f),u.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,h=n.count;d<h;d+=3)r.fromBufferAttribute(n,d+0),o.fromBufferAttribute(n,d+1),s.fromBufferAttribute(n,d+2),f.subVectors(s,o),c.subVectors(r,o),f.cross(c),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Yt.fromBufferAttribute(e,n),Yt.normalize(),e.setXYZ(n,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){const u=a.array,f=a.itemSize,c=a.normalized,d=new u.constructor(l.length*f);let h=0,m=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?h=l[y]*a.data.stride+a.offset:h=l[y]*f;for(let p=0;p<f;p++)d[m++]=u[h++]}return new Li(d,f,c)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Gt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let f=0,c=u.length;f<c;f++){const d=u[f],h=e(d,i);l.push(h)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const u=s[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let c=0,d=u.length;c<d;c++){const h=u[c];f.push(h.toJSON(e.data))}f.length>0&&(r[l]=f,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const o=e.morphAttributes;for(const u in o){const f=[],c=o[u];for(let d=0,h=c.length;d<h;d++)f.push(c[d].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let u=0,f=s.length;u<f;u++){const c=s[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let O3=0;class Va extends So{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O3++}),this.uuid=za(),this.name="",this.type="Material",this.blending=ss,this.side=Ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=Jd,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=B0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ne(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ne(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==Ur&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qd&&(i.blendSrc=this.blendSrc),this.blendDst!==Jd&&(i.blendDst=this.blendDst),this.blendEquation!==Qr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==B0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(i.stencilFail=this.stencilFail),this.stencilZFail!==To&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const l=o[a];delete l.metadata,s.push(l)}return s}if(n){const o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Vi=new k,Lf=new k,El=new k,gr=new k,kf=new k,wl=new k,If=new k;class IS{constructor(e=new k,n=new k(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Vi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,n),Vi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Lf.copy(e).add(n).multiplyScalar(.5),El.copy(n).sub(e).normalize(),gr.copy(this.origin).sub(Lf);const o=e.distanceTo(n)*.5,s=-this.direction.dot(El),a=gr.dot(this.direction),l=-gr.dot(El),u=gr.lengthSq(),f=Math.abs(1-s*s);let c,d,h,m;if(f>0)if(c=s*l-a,d=s*a-l,m=o*f,c>=0)if(d>=-m)if(d<=m){const y=1/f;c*=y,d*=y,h=c*(c+s*d+2*a)+d*(s*c+d+2*l)+u}else d=o,c=Math.max(0,-(s*d+a)),h=-c*c+d*(d+2*l)+u;else d=-o,c=Math.max(0,-(s*d+a)),h=-c*c+d*(d+2*l)+u;else d<=-m?(c=Math.max(0,-(-s*o+a)),d=c>0?-o:Math.min(Math.max(-o,-l),o),h=-c*c+d*(d+2*l)+u):d<=m?(c=0,d=Math.min(Math.max(-o,-l),o),h=d*(d+2*l)+u):(c=Math.max(0,-(s*o+a)),d=c>0?o:Math.min(Math.max(-o,-l),o),h=-c*c+d*(d+2*l)+u);else d=s>0?-o:o,c=Math.max(0,-(s*d+a)),h=-c*c+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Lf).addScaledVector(El,d),h}intersectSphere(e,n){Vi.subVectors(e.center,this.origin);const i=Vi.dot(this.direction),r=Vi.dot(Vi)-i*i,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,o,s,a,l;const u=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),f>=0?(o=(e.min.y-d.y)*f,s=(e.max.y-d.y)*f):(o=(e.max.y-d.y)*f,s=(e.min.y-d.y)*f),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),c>=0?(a=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(a=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,n,i,r,o){kf.subVectors(n,e),wl.subVectors(i,e),If.crossVectors(kf,wl);let s=this.direction.dot(If),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;gr.subVectors(this.origin,e);const l=a*this.direction.dot(wl.crossVectors(gr,wl));if(l<0)return null;const u=a*this.direction.dot(kf.cross(gr));if(u<0||l+u>s)return null;const f=-a*gr.dot(If);return f<0?null:this.at(f/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mm extends Va{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xo,this.combine=fS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tx=new Vt,jr=new IS,Tl=new mc,nx=new k,bl=new k,Al=new k,Cl=new k,Df=new k,Rl=new k,ix=new k,Pl=new k;class Ii extends Rn{constructor(e=new Gt,n=new mm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){Rl.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const f=a[l],c=o[l];f!==0&&(Df.fromBufferAttribute(c,e),s?Rl.addScaledVector(Df,f):Rl.addScaledVector(Df.sub(n),f))}n.add(Rl)}return n}raycast(e,n){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(o),jr.copy(e.ray).recast(e.near),!(Tl.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Tl,nx)===null||jr.origin.distanceToSquared(nx)>(e.far-e.near)**2))&&(tx.copy(o).invert(),jr.copy(e.ray).applyMatrix4(tx),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,jr)))}_computeIntersections(e,n,i){let r;const o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,f=o.attributes.uv1,c=o.attributes.normal,d=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(s))for(let m=0,y=d.length;m<y;m++){const x=d[m],p=s[x.materialIndex],g=Math.max(x.start,h.start),v=Math.min(a.count,Math.min(x.start+x.count,h.start+h.count));for(let E=g,A=v;E<A;E+=3){const M=a.getX(E),C=a.getX(E+1),S=a.getX(E+2);r=Ll(this,p,e,i,u,f,c,M,C,S),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let x=m,p=y;x<p;x+=3){const g=a.getX(x),v=a.getX(x+1),E=a.getX(x+2);r=Ll(this,s,e,i,u,f,c,g,v,E),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,y=d.length;m<y;m++){const x=d[m],p=s[x.materialIndex],g=Math.max(x.start,h.start),v=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let E=g,A=v;E<A;E+=3){const M=E,C=E+1,S=E+2;r=Ll(this,p,e,i,u,f,c,M,C,S),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let x=m,p=y;x<p;x+=3){const g=x,v=x+1,E=x+2;r=Ll(this,s,e,i,u,f,c,g,v,E),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}}}function B3(t,e,n,i,r,o,s,a){let l;if(e.side===Cn?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===Ur,a),l===null)return null;Pl.copy(a),Pl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Pl);return u<n.near||u>n.far?null:{distance:u,point:Pl.clone(),object:t}}function Ll(t,e,n,i,r,o,s,a,l,u){t.getVertexPosition(a,bl),t.getVertexPosition(l,Al),t.getVertexPosition(u,Cl);const f=B3(t,e,n,i,bl,Al,Cl,ix);if(f){const c=new k;ui.getBarycoord(ix,bl,Al,Cl,c),r&&(f.uv=ui.getInterpolatedAttribute(r,a,l,u,c,new dt)),o&&(f.uv1=ui.getInterpolatedAttribute(o,a,l,u,c,new dt)),s&&(f.normal=ui.getInterpolatedAttribute(s,a,l,u,c,new k),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new k,materialIndex:0};ui.getNormal(bl,Al,Cl,d.normal),f.face=d,f.barycoord=c}return f}class z3 extends vn{constructor(e=null,n=1,i=1,r,o,s,a,l,u=tn,f=tn,c,d){super(null,s,a,l,u,f,r,o,c,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nf=new k,H3=new k,V3=new ze;class Zr{constructor(e=new k(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Nf.subVectors(i,n).cross(H3.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Nf),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(s<0||s>1)?null:n.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||V3.getNormalMatrix(e),r=this.coplanarPoint(Nf).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qr=new mc,G3=new dt(.5,.5),kl=new k;class DS{constructor(e=new Zr,n=new Zr,i=new Zr,r=new Zr,o=new Zr,s=new Zr){this.planes=[e,n,i,r,o,s]}set(e,n,i,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=bi,i=!1){const r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],u=o[3],f=o[4],c=o[5],d=o[6],h=o[7],m=o[8],y=o[9],x=o[10],p=o[11],g=o[12],v=o[13],E=o[14],A=o[15];if(r[0].setComponents(u-s,h-f,p-m,A-g).normalize(),r[1].setComponents(u+s,h+f,p+m,A+g).normalize(),r[2].setComponents(u+a,h+c,p+y,A+v).normalize(),r[3].setComponents(u-a,h-c,p-y,A-v).normalize(),i)r[4].setComponents(l,d,x,E).normalize(),r[5].setComponents(u-l,h-d,p-x,A-E).normalize();else if(r[4].setComponents(u-l,h-d,p-x,A-E).normalize(),n===bi)r[5].setComponents(u+l,h+d,p+x,A+E).normalize();else if(n===Ou)r[5].setComponents(l,d,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){qr.center.set(0,0,0);const n=G3.distanceTo(e.center);return qr.radius=.7071067811865476+n,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(kl.x=r.normal.x>0?e.max.x:e.min.x,kl.y=r.normal.y>0?e.max.y:e.min.y,kl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Di extends Va{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zu=new k,Hu=new k,rx=new Vt,Vs=new IS,Il=new mc,Ff=new k,ox=new k;class rr extends Rn{constructor(e=new Gt,n=new Di){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,o=n.count;r<o;r++)zu.fromBufferAttribute(n,r-1),Hu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=zu.distanceTo(Hu);e.setAttribute("lineDistance",new Pn(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(r),Il.radius+=o,e.ray.intersectsSphere(Il)===!1)return;rx.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(rx);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){const h=Math.max(0,s.start),m=Math.min(f.count,s.start+s.count);for(let y=h,x=m-1;y<x;y+=u){const p=f.getX(y),g=f.getX(y+1),v=Dl(this,e,Vs,l,p,g,y);v&&n.push(v)}if(this.isLineLoop){const y=f.getX(m-1),x=f.getX(h),p=Dl(this,e,Vs,l,y,x,m-1);p&&n.push(p)}}else{const h=Math.max(0,s.start),m=Math.min(d.count,s.start+s.count);for(let y=h,x=m-1;y<x;y+=u){const p=Dl(this,e,Vs,l,y,y+1,y);p&&n.push(p)}if(this.isLineLoop){const y=Dl(this,e,Vs,l,m-1,h,m-1);y&&n.push(y)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Dl(t,e,n,i,r,o,s){const a=t.geometry.attributes.position;if(zu.fromBufferAttribute(a,r),Hu.fromBufferAttribute(a,o),n.distanceSqToSegment(zu,Hu,Ff,ox)>i)return;Ff.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(Ff);if(!(u<e.near||u>e.far))return{distance:u,point:ox.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}const sx=new k,ax=new k;class W3 extends rr{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,o=n.count;r<o;r+=2)sx.fromBufferAttribute(n,r),ax.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+sx.distanceTo(ax);e.setAttribute("lineDistance",new Pn(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class NS extends vn{constructor(e=[],n=mo,i,r,o,s,a,l,u,f){super(e,n,i,r,o,s,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xs extends vn{constructor(e,n,i=ki,r,o,s,a=tn,l=tn,u,f=ir,c=1){if(f!==ir&&f!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:c};super(d,r,o,s,a,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class X3 extends xs{constructor(e,n=ki,i=mo,r,o,s=tn,a=tn,l,u=ir){const f={width:e,height:e,depth:1},c=[f,f,f,f,f,f];super(e,e,n,i,r,o,s,a,l,u),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class FS extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ga extends Gt{constructor(e=1,n=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const l=[],u=[],f=[],c=[];let d=0,h=0;m("z","y","x",-1,-1,i,n,e,s,o,0),m("z","y","x",1,-1,i,n,-e,s,o,1),m("x","z","y",1,1,e,i,n,r,s,2),m("x","z","y",1,-1,e,i,-n,r,s,3),m("x","y","z",1,-1,e,n,i,r,o,4),m("x","y","z",-1,-1,e,n,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new Pn(u,3)),this.setAttribute("normal",new Pn(f,3)),this.setAttribute("uv",new Pn(c,2));function m(y,x,p,g,v,E,A,M,C,S,L){const w=E/C,R=A/S,N=E/2,B=A/2,q=M/2,F=C+1,W=S+1;let H=0,V=0;const Z=new k;for(let b=0;b<W;b++){const oe=b*R-B;for(let fe=0;fe<F;fe++){const D=fe*w-N;Z[y]=D*g,Z[x]=oe*v,Z[p]=q,u.push(Z.x,Z.y,Z.z),Z[y]=0,Z[x]=0,Z[p]=M>0?1:-1,f.push(Z.x,Z.y,Z.z),c.push(fe/C),c.push(1-b/S),H+=1}}for(let b=0;b<S;b++)for(let oe=0;oe<C;oe++){const fe=d+oe+F*b,D=d+oe+F*(b+1),Fe=d+(oe+1)+F*(b+1),Le=d+(oe+1)+F*b;l.push(fe,D,Le),l.push(D,Fe,Le),V+=6}a.addGroup(h,V,L),h+=V,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class gc extends Gt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const o=e/2,s=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,f=l+1,c=e/a,d=n/l,h=[],m=[],y=[],x=[];for(let p=0;p<f;p++){const g=p*d-s;for(let v=0;v<u;v++){const E=v*c-o;m.push(E,-g,0),y.push(0,0,1),x.push(v/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<a;g++){const v=g+u*p,E=g+u*(p+1),A=g+1+u*(p+1),M=g+1+u*p;h.push(v,E,M),h.push(E,A,M)}this.setIndex(h),this.setAttribute("position",new Pn(m,3)),this.setAttribute("normal",new Pn(y,3)),this.setAttribute("uv",new Pn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.width,e.height,e.widthSegments,e.heightSegments)}}class gm extends Gt{constructor(e=1,n=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(s+a,Math.PI);let u=0;const f=[],c=new k,d=new k,h=[],m=[],y=[],x=[];for(let p=0;p<=i;p++){const g=[],v=p/i;let E=0;p===0&&s===0?E=.5/n:p===i&&l===Math.PI&&(E=-.5/n);for(let A=0;A<=n;A++){const M=A/n;c.x=-e*Math.cos(r+M*o)*Math.sin(s+v*a),c.y=e*Math.cos(s+v*a),c.z=e*Math.sin(r+M*o)*Math.sin(s+v*a),m.push(c.x,c.y,c.z),d.copy(c).normalize(),y.push(d.x,d.y,d.z),x.push(M+E,1-v),g.push(u++)}f.push(g)}for(let p=0;p<i;p++)for(let g=0;g<n;g++){const v=f[p][g+1],E=f[p][g],A=f[p+1][g],M=f[p+1][g+1];(p!==0||s>0)&&h.push(v,E,M),(p!==i-1||l<Math.PI)&&h.push(E,A,M)}this.setIndex(h),this.setAttribute("position",new Pn(m,3)),this.setAttribute("normal",new Pn(y,3)),this.setAttribute("uv",new Pn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function vs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(lx(r))r.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(lx(r[0])){const o=[];for(let s=0,a=r.length;s<a;s++)o[s]=r[s].clone();e[n][i]=o}else e[n][i]=r.slice();else e[n][i]=r}}return e}function mn(t){const e={};for(let n=0;n<t.length;n++){const i=vs(t[n]);for(const r in i)e[r]=i[r]}return e}function lx(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function j3(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function US(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const q3={clone:vs,merge:mn};var $3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ni extends Va{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$3,this.fragmentShader=Y3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=j3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class K3 extends Ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Z3 extends Va{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Q3 extends Va{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Nl=new k,Fl=new ws,_i=new k;class OS extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nl,Fl,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Fl,_i.set(1,1,1)).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorld.decompose(Nl,Fl,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Fl,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xr=new k,ux=new dt,cx=new dt;class Kn extends OS{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=zh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(df*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zh*2*Math.atan(Math.tan(df*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,n){return this.getViewBounds(e,ux,cx),n.subVectors(cx,ux)}setViewOffset(e,n,i,r,o,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(df*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,u=s.fullHeight;o+=s.offsetX*r/l,n-=s.offsetY*i/u,r*=s.width/l,i*=s.height/u}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class BS extends OS{constructor(e=-1,n=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,s=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,s=o+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Fo=-90,Uo=1;class J3 extends Rn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kn(Fo,Uo,e,n);r.layers=this.layers,this.add(r);const o=new Kn(Fo,Uo,e,n);o.layers=this.layers,this.add(o);const s=new Kn(Fo,Uo,e,n);s.layers=this.layers,this.add(s);const a=new Kn(Fo,Uo,e,n);a.layers=this.layers,this.add(a);const l=new Kn(Fo,Uo,e,n);l.layers=this.layers,this.add(l);const u=new Kn(Fo,Uo,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,o,s,a,l]=n;for(const u of n)this.remove(u);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ou)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,l,u,f]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(c,d,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class eP extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class tP{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ne("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}const Sm=class Sm{constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){const o=this.elements;return o[0]=e,o[2]=n,o[1]=i,o[3]=r,this}};Sm.prototype.isMatrix2=!0;let fx=Sm;function dx(t,e,n,i){const r=nP(i);switch(n){case wS:return t*e;case bS:return t*e/r.components*r.byteLength;case um:return t*e/r.components*r.byteLength;case go:return t*e*2/r.components*r.byteLength;case cm:return t*e*2/r.components*r.byteLength;case TS:return t*e*3/r.components*r.byteLength;case ci:return t*e*4/r.components*r.byteLength;case fm:return t*e*4/r.components*r.byteLength;case eu:case tu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case nu:case iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ch:case dh:return Math.max(t,16)*Math.max(e,8)/4;case uh:case fh:return Math.max(t,8)*Math.max(e,8)/2;case hh:case ph:case gh:case xh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case mh:case Du:case vh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case wh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Th:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ph:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Lh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case kh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ih:case Dh:case Nh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Fh:case Uh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Nu:case Oh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function nP(t){switch(t){case Zn:case yS:return{byteLength:1,components:1};case Ca:case SS:case nr:return{byteLength:2,components:1};case am:case lm:return{byteLength:2,components:4};case ki:case sm:case Ti:return{byteLength:4,components:1};case MS:case ES:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:om}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=om);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zS(){let t=null,e=!1,n=null,i=null;function r(o,s){n(o,s),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){n=o},setContext:function(o){t=o}}}function iP(t){const e=new WeakMap;function n(a,l){const u=a.array,f=a.usage,c=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,f),a.onUploadCallback();let h;if(u instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=t.SHORT;else if(u instanceof Uint32Array)h=t.UNSIGNED_INT;else if(u instanceof Int32Array)h=t.INT;else if(u instanceof Int8Array)h=t.BYTE;else if(u instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function i(a,l,u){const f=l.array,c=l.updateRanges;if(t.bindBuffer(u,a),c.length===0)t.bufferSubData(u,0,f);else{c.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<c.length;h++){const m=c[d],y=c[h];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,c[d]=y)}c.length=d+1;for(let h=0,m=c.length;h<m;h++){const y=c[h];t.bufferSubData(u,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:o,update:s}}var rP=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oP=`#ifdef USE_ALPHAHASH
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
#endif`,sP=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aP=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lP=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uP=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cP=`#ifdef USE_AOMAP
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
#endif`,fP=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dP=`#ifdef USE_BATCHING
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
#endif`,hP=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pP=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mP=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gP=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xP=`#ifdef USE_IRIDESCENCE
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
#endif`,vP=`#ifdef USE_BUMPMAP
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
#endif`,_P=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,MP=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,EP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,TP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,AP=`#define PI 3.141592653589793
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
} // validated`,CP=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,RP=`vec3 transformedNormal = objectNormal;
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
#endif`,PP=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LP=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kP=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,IP=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,DP="gl_FragColor = linearToOutputTexel( gl_FragColor );",NP=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,FP=`#ifdef USE_ENVMAP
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
#endif`,UP=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,OP=`#ifdef USE_ENVMAP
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
#endif`,BP=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zP=`#ifdef USE_ENVMAP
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
#endif`,HP=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VP=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,GP=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WP=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XP=`#ifdef USE_GRADIENTMAP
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
}`,jP=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qP=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$P=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,YP=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,KP=`#ifdef USE_ENVMAP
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
#endif`,ZP=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,QP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JP=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eL=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tL=`PhysicalMaterial material;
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
#endif`,nL=`uniform sampler2D dfgLUT;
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
}`,iL=`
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
#endif`,rL=`#if defined( RE_IndirectDiffuse )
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
#endif`,oL=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sL=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,aL=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lL=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uL=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cL=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fL=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dL=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hL=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pL=`#if defined( USE_POINTS_UV )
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
#endif`,mL=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gL=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xL=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vL=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_L=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yL=`#ifdef USE_MORPHTARGETS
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
#endif`,SL=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ML=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,EL=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wL=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TL=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bL=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,AL=`#ifdef USE_NORMALMAP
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
#endif`,CL=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,RL=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,PL=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LL=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kL=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IL=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,DL=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NL=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,FL=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,UL=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OL=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,BL=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zL=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HL=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VL=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,GL=`float getShadowMask() {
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
}`,WL=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,XL=`#ifdef USE_SKINNING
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
#endif`,jL=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qL=`#ifdef USE_SKINNING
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
#endif`,$L=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YL=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KL=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ZL=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,QL=`#ifdef USE_TRANSMISSION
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
#endif`,JL=`#ifdef USE_TRANSMISSION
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
#endif`,ek=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tk=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nk=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ik=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rk=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ok=`uniform sampler2D t2D;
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
}`,sk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ak=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uk=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ck=`#include <common>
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
}`,fk=`#if DEPTH_PACKING == 3200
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
}`,dk=`#define DISTANCE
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
}`,hk=`#define DISTANCE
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
}`,pk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mk=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gk=`uniform float scale;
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
}`,xk=`uniform vec3 diffuse;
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
}`,vk=`#include <common>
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
}`,_k=`uniform vec3 diffuse;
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
}`,yk=`#define LAMBERT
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
}`,Sk=`#define LAMBERT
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
}`,Mk=`#define MATCAP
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
}`,Ek=`#define MATCAP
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
}`,wk=`#define NORMAL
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
}`,Tk=`#define NORMAL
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
}`,bk=`#define PHONG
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
}`,Ak=`#define PHONG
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
}`,Ck=`#define STANDARD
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
}`,Rk=`#define STANDARD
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
}`,Pk=`#define TOON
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
}`,Lk=`#define TOON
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
}`,kk=`uniform float size;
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
}`,Ik=`uniform vec3 diffuse;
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
}`,Dk=`#include <common>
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
}`,Nk=`uniform vec3 color;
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
}`,Fk=`uniform float rotation;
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
}`,Uk=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:rP,alphahash_pars_fragment:oP,alphamap_fragment:sP,alphamap_pars_fragment:aP,alphatest_fragment:lP,alphatest_pars_fragment:uP,aomap_fragment:cP,aomap_pars_fragment:fP,batching_pars_vertex:dP,batching_vertex:hP,begin_vertex:pP,beginnormal_vertex:mP,bsdfs:gP,iridescence_fragment:xP,bumpmap_pars_fragment:vP,clipping_planes_fragment:_P,clipping_planes_pars_fragment:yP,clipping_planes_pars_vertex:SP,clipping_planes_vertex:MP,color_fragment:EP,color_pars_fragment:wP,color_pars_vertex:TP,color_vertex:bP,common:AP,cube_uv_reflection_fragment:CP,defaultnormal_vertex:RP,displacementmap_pars_vertex:PP,displacementmap_vertex:LP,emissivemap_fragment:kP,emissivemap_pars_fragment:IP,colorspace_fragment:DP,colorspace_pars_fragment:NP,envmap_fragment:FP,envmap_common_pars_fragment:UP,envmap_pars_fragment:OP,envmap_pars_vertex:BP,envmap_physical_pars_fragment:KP,envmap_vertex:zP,fog_vertex:HP,fog_pars_vertex:VP,fog_fragment:GP,fog_pars_fragment:WP,gradientmap_pars_fragment:XP,lightmap_pars_fragment:jP,lights_lambert_fragment:qP,lights_lambert_pars_fragment:$P,lights_pars_begin:YP,lights_toon_fragment:ZP,lights_toon_pars_fragment:QP,lights_phong_fragment:JP,lights_phong_pars_fragment:eL,lights_physical_fragment:tL,lights_physical_pars_fragment:nL,lights_fragment_begin:iL,lights_fragment_maps:rL,lights_fragment_end:oL,lightprobes_pars_fragment:sL,logdepthbuf_fragment:aL,logdepthbuf_pars_fragment:lL,logdepthbuf_pars_vertex:uL,logdepthbuf_vertex:cL,map_fragment:fL,map_pars_fragment:dL,map_particle_fragment:hL,map_particle_pars_fragment:pL,metalnessmap_fragment:mL,metalnessmap_pars_fragment:gL,morphinstance_vertex:xL,morphcolor_vertex:vL,morphnormal_vertex:_L,morphtarget_pars_vertex:yL,morphtarget_vertex:SL,normal_fragment_begin:ML,normal_fragment_maps:EL,normal_pars_fragment:wL,normal_pars_vertex:TL,normal_vertex:bL,normalmap_pars_fragment:AL,clearcoat_normal_fragment_begin:CL,clearcoat_normal_fragment_maps:RL,clearcoat_pars_fragment:PL,iridescence_pars_fragment:LL,opaque_fragment:kL,packing:IL,premultiplied_alpha_fragment:DL,project_vertex:NL,dithering_fragment:FL,dithering_pars_fragment:UL,roughnessmap_fragment:OL,roughnessmap_pars_fragment:BL,shadowmap_pars_fragment:zL,shadowmap_pars_vertex:HL,shadowmap_vertex:VL,shadowmask_pars_fragment:GL,skinbase_vertex:WL,skinning_pars_vertex:XL,skinning_vertex:jL,skinnormal_vertex:qL,specularmap_fragment:$L,specularmap_pars_fragment:YL,tonemapping_fragment:KL,tonemapping_pars_fragment:ZL,transmission_fragment:QL,transmission_pars_fragment:JL,uv_pars_fragment:ek,uv_pars_vertex:tk,uv_vertex:nk,worldpos_vertex:ik,background_vert:rk,background_frag:ok,backgroundCube_vert:sk,backgroundCube_frag:ak,cube_vert:lk,cube_frag:uk,depth_vert:ck,depth_frag:fk,distance_vert:dk,distance_frag:hk,equirect_vert:pk,equirect_frag:mk,linedashed_vert:gk,linedashed_frag:xk,meshbasic_vert:vk,meshbasic_frag:_k,meshlambert_vert:yk,meshlambert_frag:Sk,meshmatcap_vert:Mk,meshmatcap_frag:Ek,meshnormal_vert:wk,meshnormal_frag:Tk,meshphong_vert:bk,meshphong_frag:Ak,meshphysical_vert:Ck,meshphysical_frag:Rk,meshtoon_vert:Pk,meshtoon_frag:Lk,points_vert:kk,points_frag:Ik,shadow_vert:Dk,shadow_frag:Nk,sprite_vert:Fk,sprite_frag:Uk},xe={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Ei={basic:{uniforms:mn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:mn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:mn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:mn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:mn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new at(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:mn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:mn([xe.points,xe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:mn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:mn([xe.common,xe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:mn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:mn([xe.sprite,xe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:mn([xe.common,xe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:mn([xe.lights,xe.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Ei.physical={uniforms:mn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Ul={r:0,b:0,g:0},Ok=new Vt,HS=new ze;HS.set(-1,0,0,0,1,0,0,0,1);function Bk(t,e,n,i,r,o){const s=new at(0);let a=r===!0?0:1,l,u,f=null,c=0,d=null;function h(g){let v=g.isScene===!0?g.background:null;if(v&&v.isTexture){const E=g.backgroundBlurriness>0;v=e.get(v,E)}return v}function m(g){let v=!1;const E=h(g);E===null?x(s,a):E&&E.isColor&&(x(E,1),v=!0);const A=t.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(t.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(g,v){const E=h(v);E&&(E.isCubeTexture||E.mapping===pc)?(u===void 0&&(u=new Ii(new Ga(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:vs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=E,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ok.makeRotationFromEuler(v.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(HS),u.material.toneMapped=Ze.getTransfer(E.colorSpace)!==st,(f!==E||c!==E.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,f=E,c=E.version,d=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Ii(new gc(2,2),new Ni({name:"BackgroundMaterial",uniforms:vs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(E.colorSpace)!==st,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||c!==E.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,f=E,c=E.version,d=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function x(g,v){g.getRGB(Ul,US(t)),n.buffers.color.setClear(Ul.r,Ul.g,Ul.b,v,o)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(g,v=1){s.set(g),a=v,x(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,x(s,a)},render:m,addToRenderList:y,dispose:p}}function zk(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let o=r,s=!1;function a(R,N,B,q,F){let W=!1;const H=c(R,q,B,N);o!==H&&(o=H,u(o.object)),W=h(R,q,B,F),W&&m(R,q,B,F),F!==null&&e.update(F,t.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,E(R,N,B,q),F!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return t.createVertexArray()}function u(R){return t.bindVertexArray(R)}function f(R){return t.deleteVertexArray(R)}function c(R,N,B,q){const F=q.wireframe===!0;let W=i[N.id];W===void 0&&(W={},i[N.id]=W);const H=R.isInstancedMesh===!0?R.id:0;let V=W[H];V===void 0&&(V={},W[H]=V);let Z=V[B.id];Z===void 0&&(Z={},V[B.id]=Z);let b=Z[F];return b===void 0&&(b=d(l()),Z[F]=b),b}function d(R){const N=[],B=[],q=[];for(let F=0;F<n;F++)N[F]=0,B[F]=0,q[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:q,object:R,attributes:{},index:null}}function h(R,N,B,q){const F=o.attributes,W=N.attributes;let H=0;const V=B.getAttributes();for(const Z in V)if(V[Z].location>=0){const oe=F[Z];let fe=W[Z];if(fe===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;H++}return o.attributesNum!==H||o.index!==q}function m(R,N,B,q){const F={},W=N.attributes;let H=0;const V=B.getAttributes();for(const Z in V)if(V[Z].location>=0){let oe=W[Z];oe===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor));const fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),F[Z]=fe,H++}o.attributes=F,o.attributesNum=H,o.index=q}function y(){const R=o.newAttributes;for(let N=0,B=R.length;N<B;N++)R[N]=0}function x(R){p(R,0)}function p(R,N){const B=o.newAttributes,q=o.enabledAttributes,F=o.attributeDivisors;B[R]=1,q[R]===0&&(t.enableVertexAttribArray(R),q[R]=1),F[R]!==N&&(t.vertexAttribDivisor(R,N),F[R]=N)}function g(){const R=o.newAttributes,N=o.enabledAttributes;for(let B=0,q=N.length;B<q;B++)N[B]!==R[B]&&(t.disableVertexAttribArray(B),N[B]=0)}function v(R,N,B,q,F,W,H){H===!0?t.vertexAttribIPointer(R,N,B,F,W):t.vertexAttribPointer(R,N,B,q,F,W)}function E(R,N,B,q){y();const F=q.attributes,W=B.getAttributes(),H=N.defaultAttributeValues;for(const V in W){const Z=W[V];if(Z.location>=0){let b=F[V];if(b===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(b=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(b=R.instanceColor)),b!==void 0){const oe=b.normalized,fe=b.itemSize,D=e.get(b);if(D===void 0)continue;const Fe=D.buffer,Le=D.type,J=D.bytesPerElement,he=Le===t.INT||Le===t.UNSIGNED_INT||b.gpuType===sm;if(b.isInterleavedBufferAttribute){const le=b.data,Ce=le.stride,De=b.offset;if(le.isInstancedInterleavedBuffer){for(let ke=0;ke<Z.locationSize;ke++)p(Z.location+ke,le.meshPerAttribute);R.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ke=0;ke<Z.locationSize;ke++)x(Z.location+ke);t.bindBuffer(t.ARRAY_BUFFER,Fe);for(let ke=0;ke<Z.locationSize;ke++)v(Z.location+ke,fe/Z.locationSize,Le,oe,Ce*J,(De+fe/Z.locationSize*ke)*J,he)}else{if(b.isInstancedBufferAttribute){for(let le=0;le<Z.locationSize;le++)p(Z.location+le,b.meshPerAttribute);R.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let le=0;le<Z.locationSize;le++)x(Z.location+le);t.bindBuffer(t.ARRAY_BUFFER,Fe);for(let le=0;le<Z.locationSize;le++)v(Z.location+le,fe/Z.locationSize,Le,oe,fe*J,fe/Z.locationSize*le*J,he)}}else if(H!==void 0){const oe=H[V];if(oe!==void 0)switch(oe.length){case 2:t.vertexAttrib2fv(Z.location,oe);break;case 3:t.vertexAttrib3fv(Z.location,oe);break;case 4:t.vertexAttrib4fv(Z.location,oe);break;default:t.vertexAttrib1fv(Z.location,oe)}}}}g()}function A(){L();for(const R in i){const N=i[R];for(const B in N){const q=N[B];for(const F in q){const W=q[F];for(const H in W)f(W[H].object),delete W[H];delete q[F]}}delete i[R]}}function M(R){if(i[R.id]===void 0)return;const N=i[R.id];for(const B in N){const q=N[B];for(const F in q){const W=q[F];for(const H in W)f(W[H].object),delete W[H];delete q[F]}}delete i[R.id]}function C(R){for(const N in i){const B=i[N];for(const q in B){const F=B[q];if(F[R.id]===void 0)continue;const W=F[R.id];for(const H in W)f(W[H].object),delete W[H];delete F[R.id]}}}function S(R){for(const N in i){const B=i[N],q=R.isInstancedMesh===!0?R.id:0,F=B[q];if(F!==void 0){for(const W in F){const H=F[W];for(const V in H)f(H[V].object),delete H[V];delete F[W]}delete B[q],Object.keys(B).length===0&&delete i[N]}}}function L(){w(),s=!0,o!==r&&(o=r,u(o.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:x,disableUnusedAttributes:g}}function Hk(t,e,n){let i;function r(l){i=l}function o(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function s(l,u,f){f!==0&&(t.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let h=0;h<f;h++)d+=u[h];n.update(d,i,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a}function Vk(t,e,n,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(C){return!(C!==ci&&i.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const S=C===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Zn&&i.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ti&&!S)}function l(C){if(C==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(Ne("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const c=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control");n.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),E=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:g,maxVaryings:v,maxFragmentUniforms:E,maxSamples:A,samples:M}}function Gk(t){const e=this;let n=null,i=0,r=!1,o=!1;const s=new Zr,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const h=c.length!==0||d||i!==0||r;return r=d,i=c.length,h},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(c,d){n=f(c,d,0)},this.setState=function(c,d,h){const m=c.clippingPlanes,y=c.clipIntersection,x=c.clipShadows,p=t.get(c);if(!r||m===null||m.length===0||o&&!x)o?f(null):u();else{const g=o?0:i,v=g*4;let E=p.clippingState||null;l.value=E,E=f(m,d,v,h);for(let A=0;A!==v;++A)E[A]=n[A];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(c,d,h,m){const y=c!==null?c.length:0;let x=null;if(y!==0){if(x=l.value,m!==!0||x===null){const p=h+y*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,E=h;v!==y;++v,E+=4)s.copy(c[v]).applyMatrix4(g,a),s.normal.toArray(x,E),x[E+3]=s.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}const Tr=4,hx=[.125,.215,.35,.446,.526,.582],Jr=20,Wk=256,Gs=new BS,px=new at;let Uf=null,Of=0,Bf=0,zf=!1;const Xk=new k;class mx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,o={}){const{size:s=256,position:a=Xk}=o;Uf=this._renderer.getRenderTarget(),Of=this._renderer.getActiveCubeFace(),Bf=this._renderer.getActiveMipmapLevel(),zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Uf,Of,Bf),this._renderer.xr.enabled=zf,e.scissorTest=!1,Oo(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===mo||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uf=this._renderer.getRenderTarget(),Of=this._renderer.getActiveCubeFace(),Bf=this._renderer.getActiveMipmapLevel(),zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:nr,format:ci,colorSpace:Fu,depthBuffer:!1},r=gx(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gx(e,n,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=jk(o)),this._blurMaterial=$k(o,e,n),this._ggxMaterial=qk(o,e,n)}return r}_compileMaterial(e){const n=new Ii(new Gt,e);this._renderer.compile(n,Gs)}_sceneToCubeUV(e,n,i,r,o){const l=new Kn(90,1,n,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,h=c.toneMapping;c.getClearColor(px),c.toneMapping=Ri,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ii(new Ga,new mm({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,x=y.material;let p=!1;const g=e.background;g?g.isColor&&(x.color.copy(g),e.background=null,p=!0):(x.color.copy(px),p=!0);for(let v=0;v<6;v++){const E=v%3;E===0?(l.up.set(0,u[v],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+f[v],o.y,o.z)):E===1?(l.up.set(0,0,u[v]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+f[v],o.z)):(l.up.set(0,u[v],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+f[v]));const A=this._cubeSize;Oo(r,E*A,v>2?A:0,A,A),c.setRenderTarget(r),p&&c.render(y,l),c.render(e,l)}c.toneMapping=h,c.autoClear=d,e.background=g}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===mo||e.mapping===gs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xx());const o=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;Oo(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(s,Gs)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let o=1;o<r;o++)this._applyGGXFilter(e,o-1,o);n.autoClear=i}_applyGGXFilter(e,n,i){const r=this._renderer,o=this._pingPongRenderTarget,s=this._ggxMaterial,a=this._lodMeshes[i];a.material=s;const l=s.uniforms,u=i/(this._lodMeshes.length-1),f=n/(this._lodMeshes.length-1),c=Math.sqrt(u*u-f*f),d=0+u*1.25,h=c*d,{_lodMax:m}=this,y=this._sizeLods[i],x=3*y*(i>m-Tr?i-m+Tr:0),p=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=m-n,Oo(o,x,p,3*y,2*y),r.setRenderTarget(o),r.render(a,Gs),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,Oo(e,x,p,3*y,2*y),r.setRenderTarget(e),r.render(a,Gs)}_blur(e,n,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,n,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,n,i,r,o,s,a){const l=this._renderer,u=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&et("blur direction must be either latitudinal or longitudinal!");const f=3,c=this._lodMeshes[r];c.material=u;const d=u.uniforms,h=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*Jr-1),y=o/m,x=isFinite(o)?1+Math.floor(f*y):Jr;x>Jr&&Ne(`sigmaRadians, ${o}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Jr}`);const p=[];let g=0;for(let C=0;C<Jr;++C){const S=C/y,L=Math.exp(-S*S/2);p.push(L),C===0?g+=L:C<x&&(g+=2*L)}for(let C=0;C<p.length;C++)p[C]=p[C]/g;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=s==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-i;const E=this._sizeLods[r],A=3*E*(r>v-Tr?r-v+Tr:0),M=4*(this._cubeSize-E);Oo(n,A,M,3*E,2*E),l.setRenderTarget(n),l.render(c,Gs)}}function jk(t){const e=[],n=[],i=[];let r=t;const o=t-Tr+1+hx.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);e.push(a);let l=1/a;s>t-Tr?l=hx[s-t+Tr-1]:s===0&&(l=0),n.push(l);const u=1/(a-2),f=-u,c=1+u,d=[f,f,c,f,c,c,f,f,c,c,f,c],h=6,m=6,y=3,x=2,p=1,g=new Float32Array(y*m*h),v=new Float32Array(x*m*h),E=new Float32Array(p*m*h);for(let M=0;M<h;M++){const C=M%3*2/3-1,S=M>2?0:-1,L=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];g.set(L,y*m*M),v.set(d,x*m*M);const w=[M,M,M,M,M,M];E.set(w,p*m*M)}const A=new Gt;A.setAttribute("position",new Li(g,y)),A.setAttribute("uv",new Li(v,x)),A.setAttribute("faceIndex",new Li(E,p)),i.push(new Ii(A,null)),r>Tr&&r--}return{lodMeshes:i,sizeLods:e,sigmas:n}}function gx(t,e,n){const i=new Pi(t,e,n);return i.texture.mapping=pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oo(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function qk(t,e,n){return new Ni({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Wk,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function $k(t,e,n){const i=new Float32Array(Jr),r=new k(0,1,0);return new Ni({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function xx(){return new Ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function vx(){return new Ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}class VS extends Pi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new NS(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ga(5,5,5),o=new Ni({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Ki});o.uniforms.tEquirect.value=n;const s=new Ii(r,o),a=n.minFilter;return n.minFilter===io&&(n.minFilter=dn),new J3(1,10,this).update(e,s),n.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,i,r);e.setRenderTarget(o)}}function Yk(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?s(d):o(d)}function o(d){if(d&&d.isTexture){const h=d.mapping;if(h===uf||h===cf)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const y=new VS(m.height);return y.fromEquirectangularTexture(t,d),e.set(d,y),d.addEventListener("dispose",u),a(y.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture){const h=d.mapping,m=h===uf||h===cf,y=h===mo||h===gs;if(m||y){let x=n.get(d);const p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new mx(t)),x=m?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),x.texture;if(x!==void 0)return x.texture;{const g=d.image;return m&&g&&g.height>0||y&&g&&l(g)?(i===null&&(i=new mx(t)),x=m?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),d.addEventListener("dispose",f),x.texture):null}}}return d}function a(d,h){return h===uf?d.mapping=mo:h===cf&&(d.mapping=gs),d}function l(d){let h=0;const m=6;for(let y=0;y<m;y++)d[y]!==void 0&&h++;return h===m}function u(d){const h=d.target;h.removeEventListener("dispose",u);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function f(d){const h=d.target;h.removeEventListener("dispose",f);const m=n.get(h);m!==void 0&&(n.delete(h),m.dispose())}function c(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:c}}function Kk(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Bh("WebGLRenderer: "+i+" extension not supported."),r}}}function Zk(t,e,n,i){const r={},o=new WeakMap;function s(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",s),delete r[d.id];const h=o.get(d);h&&(e.remove(h),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(c,d){return r[d.id]===!0||(d.addEventListener("dispose",s),r[d.id]=!0,n.memory.geometries++),d}function l(c){const d=c.attributes;for(const h in d)e.update(d[h],t.ARRAY_BUFFER)}function u(c){const d=[],h=c.index,m=c.attributes.position;let y=0;if(m===void 0)return;if(h!==null){const g=h.array;y=h.version;for(let v=0,E=g.length;v<E;v+=3){const A=g[v+0],M=g[v+1],C=g[v+2];d.push(A,M,M,C,C,A)}}else{const g=m.array;y=m.version;for(let v=0,E=g.length/3-1;v<E;v+=3){const A=v+0,M=v+1,C=v+2;d.push(A,M,M,C,C,A)}}const x=new(m.count>=65535?kS:LS)(d,1);x.version=y;const p=o.get(c);p&&e.remove(p),o.set(c,x)}function f(c){const d=o.get(c);if(d){const h=c.index;h!==null&&d.version<h.version&&u(c)}else u(c);return o.get(c)}return{get:a,update:l,getWireframeAttribute:f}}function Qk(t,e,n){let i;function r(c){i=c}let o,s;function a(c){o=c.type,s=c.bytesPerElement}function l(c,d){t.drawElements(i,d,o,c*s),n.update(d,i,1)}function u(c,d,h){h!==0&&(t.drawElementsInstanced(i,d,o,c*s,h),n.update(d,i,h))}function f(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,c,0,h);let y=0;for(let x=0;x<h;x++)y+=d[x];n.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function Jk(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=a*(o/3);break;case t.LINES:n.lines+=a*(o/2);break;case t.LINE_STRIP:n.lines+=a*(o-1);break;case t.LINE_LOOP:n.lines+=a*o;break;case t.POINTS:n.points+=a*o;break;default:et("WebGLInfo: Unknown draw mode:",s);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function eI(t,e,n){const i=new WeakMap,r=new Ot;function o(s,a,l){const u=s.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=f!==void 0?f.length:0;let d=i.get(a);if(d===void 0||d.count!==c){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};var h=w;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let E=0;m===!0&&(E=1),y===!0&&(E=2),x===!0&&(E=3);let A=a.attributes.position.count*E,M=1;A>e.maxTextureSize&&(M=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const C=new Float32Array(A*M*4*c),S=new CS(C,A,M,c);S.type=Ti,S.needsUpdate=!0;const L=E*4;for(let R=0;R<c;R++){const N=p[R],B=g[R],q=v[R],F=A*M*4*R;for(let W=0;W<N.count;W++){const H=W*L;m===!0&&(r.fromBufferAttribute(N,W),C[F+H+0]=r.x,C[F+H+1]=r.y,C[F+H+2]=r.z,C[F+H+3]=0),y===!0&&(r.fromBufferAttribute(B,W),C[F+H+4]=r.x,C[F+H+5]=r.y,C[F+H+6]=r.z,C[F+H+7]=0),x===!0&&(r.fromBufferAttribute(q,W),C[F+H+8]=r.x,C[F+H+9]=r.y,C[F+H+10]=r.z,C[F+H+11]=q.itemSize===4?r.w:1)}}d={count:c,texture:S,size:new dt(A,M)},i.set(a,d),a.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let m=0;for(let x=0;x<u.length;x++)m+=u[x];const y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:o}}function tI(t,e,n,i,r){let o=new WeakMap;function s(u){const f=r.render.frame,c=u.geometry,d=e.get(u,c);if(o.get(d)!==f&&(e.update(d),o.set(d,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==f&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),o.set(u,f))),u.isSkinnedMesh){const h=u.skeleton;o.get(h)!==f&&(h.update(),o.set(h,f))}return d}function a(){o=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:s,dispose:a}}const nI={[dS]:"LINEAR_TONE_MAPPING",[hS]:"REINHARD_TONE_MAPPING",[pS]:"CINEON_TONE_MAPPING",[mS]:"ACES_FILMIC_TONE_MAPPING",[xS]:"AGX_TONE_MAPPING",[vS]:"NEUTRAL_TONE_MAPPING",[gS]:"CUSTOM_TONE_MAPPING"};function iI(t,e,n,i,r){const o=new Pi(e,n,{type:t,depthBuffer:i,stencilBuffer:r,depthTexture:i?new xs(e,n):void 0}),s=new Pi(e,n,{type:nr,depthBuffer:!1,stencilBuffer:!1}),a=new Gt;a.setAttribute("position",new Pn([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Pn([0,2,0,0,2,0],2));const l=new K3({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ii(a,l),f=new BS(-1,1,1,-1,0,1);let c=null,d=null,h=!1,m,y=null,x=[],p=!1;this.setSize=function(g,v){o.setSize(g,v),s.setSize(g,v);for(let E=0;E<x.length;E++){const A=x[E];A.setSize&&A.setSize(g,v)}},this.setEffects=function(g){x=g,p=x.length>0&&x[0].isRenderPass===!0;const v=o.width,E=o.height;for(let A=0;A<x.length;A++){const M=x[A];M.setSize&&M.setSize(v,E)}},this.begin=function(g,v){if(h||g.toneMapping===Ri&&x.length===0)return!1;if(y=v,v!==null){const E=v.width,A=v.height;(o.width!==E||o.height!==A)&&this.setSize(E,A)}return p===!1&&g.setRenderTarget(o),m=g.toneMapping,g.toneMapping=Ri,!0},this.hasRenderPass=function(){return p},this.end=function(g,v){g.toneMapping=m,h=!0;let E=o,A=s;for(let M=0;M<x.length;M++){const C=x[M];if(C.enabled!==!1&&(C.render(g,A,E,v),C.needsSwap!==!1)){const S=E;E=A,A=S}}if(c!==g.outputColorSpace||d!==g.toneMapping){c=g.outputColorSpace,d=g.toneMapping,l.defines={},Ze.getTransfer(c)===st&&(l.defines.SRGB_TRANSFER="");const M=nI[d];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,g.setRenderTarget(y),g.render(u,f),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),a.dispose(),l.dispose()}}const GS=new vn,Hh=new xs(1,1),WS=new CS,XS=new b3,jS=new NS,_x=[],yx=[],Sx=new Float32Array(16),Mx=new Float32Array(9),Ex=new Float32Array(4);function Ts(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let o=_x[r];if(o===void 0&&(o=new Float32Array(r),_x[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=n,t[s].toArray(o,a)}return o}function jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function vc(t,e){let n=yx[e];n===void 0&&(n=new Int32Array(e),yx[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function rI(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function oI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2fv(this.addr,e),qt(n,e)}}function sI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(jt(n,e))return;t.uniform3fv(this.addr,e),qt(n,e)}}function aI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4fv(this.addr,e),qt(n,e)}}function lI(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),qt(n,e)}else{if(jt(n,i))return;Ex.set(i),t.uniformMatrix2fv(this.addr,!1,Ex),qt(n,i)}}function uI(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),qt(n,e)}else{if(jt(n,i))return;Mx.set(i),t.uniformMatrix3fv(this.addr,!1,Mx),qt(n,i)}}function cI(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),qt(n,e)}else{if(jt(n,i))return;Sx.set(i),t.uniformMatrix4fv(this.addr,!1,Sx),qt(n,i)}}function fI(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function dI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2iv(this.addr,e),qt(n,e)}}function hI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3iv(this.addr,e),qt(n,e)}}function pI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4iv(this.addr,e),qt(n,e)}}function mI(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function gI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2uiv(this.addr,e),qt(n,e)}}function xI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3uiv(this.addr,e),qt(n,e)}}function vI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4uiv(this.addr,e),qt(n,e)}}function _I(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let o;this.type===t.SAMPLER_2D_SHADOW?(Hh.compareFunction=n.isReversedDepthBuffer()?hm:dm,o=Hh):o=GS,n.setTexture2D(e||o,r)}function yI(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||XS,r)}function SI(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||jS,r)}function MI(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||WS,r)}function EI(t){switch(t){case 5126:return rI;case 35664:return oI;case 35665:return sI;case 35666:return aI;case 35674:return lI;case 35675:return uI;case 35676:return cI;case 5124:case 35670:return fI;case 35667:case 35671:return dI;case 35668:case 35672:return hI;case 35669:case 35673:return pI;case 5125:return mI;case 36294:return gI;case 36295:return xI;case 36296:return vI;case 35678:case 36198:case 36298:case 36306:case 35682:return _I;case 35679:case 36299:case 36307:return yI;case 35680:case 36300:case 36308:case 36293:return SI;case 36289:case 36303:case 36311:case 36292:return MI}}function wI(t,e){t.uniform1fv(this.addr,e)}function TI(t,e){const n=Ts(e,this.size,2);t.uniform2fv(this.addr,n)}function bI(t,e){const n=Ts(e,this.size,3);t.uniform3fv(this.addr,n)}function AI(t,e){const n=Ts(e,this.size,4);t.uniform4fv(this.addr,n)}function CI(t,e){const n=Ts(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function RI(t,e){const n=Ts(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function PI(t,e){const n=Ts(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function LI(t,e){t.uniform1iv(this.addr,e)}function kI(t,e){t.uniform2iv(this.addr,e)}function II(t,e){t.uniform3iv(this.addr,e)}function DI(t,e){t.uniform4iv(this.addr,e)}function NI(t,e){t.uniform1uiv(this.addr,e)}function FI(t,e){t.uniform2uiv(this.addr,e)}function UI(t,e){t.uniform3uiv(this.addr,e)}function OI(t,e){t.uniform4uiv(this.addr,e)}function BI(t,e,n){const i=this.cache,r=e.length,o=vc(n,r);jt(i,o)||(t.uniform1iv(this.addr,o),qt(i,o));let s;this.type===t.SAMPLER_2D_SHADOW?s=Hh:s=GS;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||s,o[a])}function zI(t,e,n){const i=this.cache,r=e.length,o=vc(n,r);jt(i,o)||(t.uniform1iv(this.addr,o),qt(i,o));for(let s=0;s!==r;++s)n.setTexture3D(e[s]||XS,o[s])}function HI(t,e,n){const i=this.cache,r=e.length,o=vc(n,r);jt(i,o)||(t.uniform1iv(this.addr,o),qt(i,o));for(let s=0;s!==r;++s)n.setTextureCube(e[s]||jS,o[s])}function VI(t,e,n){const i=this.cache,r=e.length,o=vc(n,r);jt(i,o)||(t.uniform1iv(this.addr,o),qt(i,o));for(let s=0;s!==r;++s)n.setTexture2DArray(e[s]||WS,o[s])}function GI(t){switch(t){case 5126:return wI;case 35664:return TI;case 35665:return bI;case 35666:return AI;case 35674:return CI;case 35675:return RI;case 35676:return PI;case 5124:case 35670:return LI;case 35667:case 35671:return kI;case 35668:case 35672:return II;case 35669:case 35673:return DI;case 5125:return NI;case 36294:return FI;case 36295:return UI;case 36296:return OI;case 35678:case 36198:case 36298:case 36306:case 35682:return BI;case 35679:case 36299:case 36307:return zI;case 35680:case 36300:case 36308:case 36293:return HI;case 36289:case 36303:case 36311:case 36292:return VI}}class WI{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=EI(n.type)}}class XI{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=GI(n.type)}}class jI{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(e,n[a.id],i)}}}const Hf=/(\w+)(\])?(\[|\.)?/g;function wx(t,e){t.seq.push(e),t.map[e.id]=e}function qI(t,e,n){const i=t.name,r=i.length;for(Hf.lastIndex=0;;){const o=Hf.exec(i),s=Hf.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&s+2===r){wx(n,u===void 0?new WI(a,t,e):new XI(a,t,e));break}else{let c=n.map[a];c===void 0&&(c=new jI(a),wx(n,c)),n=c}}}class ru{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(n,s),l=e.getUniformLocation(n,a.name);qI(a,l,this)}const r=[],o=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(e,n,i,r){const o=this.map[n];o!==void 0&&o.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let o=0,s=n.length;o!==s;++o){const a=n[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,o=e.length;r!==o;++r){const s=e[r];s.id in n&&i.push(s)}return i}}function Tx(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const $I=37297;let YI=0;function KI(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,n.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${n[s]}`)}return i.join(`
`)}const bx=new ze;function ZI(t){Ze._getMatrix(bx,Ze.workingColorSpace,t);const e=`mat3( ${bx.elements.map(n=>n.toFixed(4))} )`;switch(Ze.getTransfer(t)){case Uu:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ax(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),o=(t.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+o+`

`+KI(t.getShaderSource(e),a)}else return o}function QI(t,e){const n=ZI(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const JI={[dS]:"Linear",[hS]:"Reinhard",[pS]:"Cineon",[mS]:"ACESFilmic",[xS]:"AgX",[vS]:"Neutral",[gS]:"Custom"};function eD(t,e){const n=JI[e];return n===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ol=new k;function tD(){Ze.getLuminanceCoefficients(Ol);const t=Ol.x.toFixed(4),e=Ol.y.toFixed(4),n=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nD(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function iD(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function rD(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=t.getActiveAttrib(e,r),s=o.name;let a=1;o.type===t.FLOAT_MAT2&&(a=2),o.type===t.FLOAT_MAT3&&(a=3),o.type===t.FLOAT_MAT4&&(a=4),n[s]={type:o.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}function Ks(t){return t!==""}function Cx(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rx(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const oD=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(t){return t.replace(oD,aD)}const sD=new Map;function aD(t,e){let n=We[e];if(n===void 0){const i=sD.get(e);if(i!==void 0)n=We[i],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Vh(n)}const lD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Px(t){return t.replace(lD,uD)}function uD(t,e,n,i){let r="";for(let o=parseInt(e);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Lx(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const cD={[Jl]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function fD(t){return cD[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dD={[mo]:"ENVMAP_TYPE_CUBE",[gs]:"ENVMAP_TYPE_CUBE",[pc]:"ENVMAP_TYPE_CUBE_UV"};function hD(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":dD[t.envMapMode]||"ENVMAP_TYPE_CUBE"}const pD={[gs]:"ENVMAP_MODE_REFRACTION"};function mD(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":pD[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const gD={[fS]:"ENVMAP_BLENDING_MULTIPLY",[o3]:"ENVMAP_BLENDING_MIX",[s3]:"ENVMAP_BLENDING_ADD"};function xD(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":gD[t.combine]||"ENVMAP_BLENDING_NONE"}function vD(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function _D(t,e,n,i){const r=t.getContext(),o=n.defines;let s=n.vertexShader,a=n.fragmentShader;const l=fD(n),u=hD(n),f=mD(n),c=xD(n),d=vD(n),h=nD(n),m=iD(o),y=r.createProgram();let x,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ks).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(x=[Lx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[Lx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ri?"#define TONE_MAPPING":"",n.toneMapping!==Ri?We.tonemapping_pars_fragment:"",n.toneMapping!==Ri?eD("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,QI("linearToOutputTexel",n.outputColorSpace),tD(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ks).join(`
`)),s=Vh(s),s=Cx(s,n),s=Rx(s,n),a=Vh(a),a=Cx(a,n),a=Rx(a,n),s=Px(s),a=Px(a),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",n.glslVersion===H0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===H0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=g+x+s,E=g+p+a,A=Tx(r,r.VERTEX_SHADER,v),M=Tx(r,r.FRAGMENT_SHADER,E);r.attachShader(y,A),r.attachShader(y,M),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function C(R){if(t.debug.checkShaderErrors){const N=r.getProgramInfoLog(y)||"",B=r.getShaderInfoLog(A)||"",q=r.getShaderInfoLog(M)||"",F=N.trim(),W=B.trim(),H=q.trim();let V=!0,Z=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,A,M);else{const b=Ax(r,A,"vertex"),oe=Ax(r,M,"fragment");et("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+b+`
`+oe)}else F!==""?Ne("WebGLProgram: Program Info Log:",F):(W===""||H==="")&&(Z=!1);Z&&(R.diagnostics={runnable:V,programLog:F,vertexShader:{log:W,prefix:x},fragmentShader:{log:H,prefix:p}})}r.deleteShader(A),r.deleteShader(M),S=new ru(r,y),L=rD(r,y)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let L;this.getAttributes=function(){return L===void 0&&C(this),L};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(y,$I)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=YI++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=M,this}let yD=0;class SD{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new MD(e),n.set(e,i)),i}}class MD{constructor(e){this.id=yD++,this.code=e,this.usedTimes=0}}function ED(t){return t===go||t===Du||t===Nu}function wD(t,e,n,i,r,o){const s=new RS,a=new SD,l=new Set,u=[],f=new Map,c=i.logarithmicDepthBuffer;let d=i.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return l.add(S),S===0?"uv":`uv${S}`}function y(S,L,w,R,N,B){const q=R.fog,F=N.geometry,W=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?R.environment:null,H=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,V=e.get(S.envMap||W,H),Z=V&&V.mapping===pc?V.image.height:null,b=h[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&Ne("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const oe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,fe=oe!==void 0?oe.length:0;let D=0;F.morphAttributes.position!==void 0&&(D=1),F.morphAttributes.normal!==void 0&&(D=2),F.morphAttributes.color!==void 0&&(D=3);let Fe,Le,J,he;if(b){const He=Ei[b];Fe=He.vertexShader,Le=He.fragmentShader}else Fe=S.vertexShader,Le=S.fragmentShader,a.update(S),J=a.getVertexShaderID(S),he=a.getFragmentShaderID(S);const le=t.getRenderTarget(),Ce=t.state.buffers.depth.getReversed(),De=N.isInstancedMesh===!0,ke=N.isBatchedMesh===!0,vt=!!S.map,$e=!!S.matcap,ot=!!V,ht=!!S.aoMap,Ge=!!S.lightMap,Pt=!!S.bumpMap,_t=!!S.normalMap,pn=!!S.displacementMap,O=!!S.emissiveMap,Lt=!!S.metalnessMap,Ye=!!S.roughnessMap,ut=S.anisotropy>0,ge=S.clearcoat>0,Tt=S.dispersion>0,P=S.iridescence>0,_=S.sheen>0,I=S.transmission>0,G=ut&&!!S.anisotropyMap,Q=ge&&!!S.clearcoatMap,ie=ge&&!!S.clearcoatNormalMap,ne=ge&&!!S.clearcoatRoughnessMap,K=P&&!!S.iridescenceMap,ee=P&&!!S.iridescenceThicknessMap,me=_&&!!S.sheenColorMap,ye=_&&!!S.sheenRoughnessMap,ue=!!S.specularMap,ce=!!S.specularColorMap,Ue=!!S.specularIntensityMap,Pe=I&&!!S.transmissionMap,Xe=I&&!!S.thicknessMap,U=!!S.gradientMap,de=!!S.alphaMap,te=S.alphaTest>0,Se=!!S.alphaHash,pe=!!S.extensions;let re=Ri;S.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(re=t.toneMapping);const be={shaderID:b,shaderType:S.type,shaderName:S.name,vertexShader:Fe,fragmentShader:Le,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:he,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ke,batchingColor:ke&&N._colorsTexture!==null,instancing:De,instancingColor:De&&N.instanceColor!==null,instancingMorph:De&&N.morphTexture!==null,outputColorSpace:le===null?t.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:vt,matcap:$e,envMap:ot,envMapMode:ot&&V.mapping,envMapCubeUVHeight:Z,aoMap:ht,lightMap:Ge,bumpMap:Pt,normalMap:_t,displacementMap:pn,emissiveMap:O,normalMapObjectSpace:_t&&S.normalMapType===u3,normalMapTangentSpace:_t&&S.normalMapType===O0,packedNormalMap:_t&&S.normalMapType===O0&&ED(S.normalMap.format),metalnessMap:Lt,roughnessMap:Ye,anisotropy:ut,anisotropyMap:G,clearcoat:ge,clearcoatMap:Q,clearcoatNormalMap:ie,clearcoatRoughnessMap:ne,dispersion:Tt,iridescence:P,iridescenceMap:K,iridescenceThicknessMap:ee,sheen:_,sheenColorMap:me,sheenRoughnessMap:ye,specularMap:ue,specularColorMap:ce,specularIntensityMap:Ue,transmission:I,transmissionMap:Pe,thicknessMap:Xe,gradientMap:U,opaque:S.transparent===!1&&S.blending===ss&&S.alphaToCoverage===!1,alphaMap:de,alphaTest:te,alphaHash:Se,combine:S.combine,mapUv:vt&&m(S.map.channel),aoMapUv:ht&&m(S.aoMap.channel),lightMapUv:Ge&&m(S.lightMap.channel),bumpMapUv:Pt&&m(S.bumpMap.channel),normalMapUv:_t&&m(S.normalMap.channel),displacementMapUv:pn&&m(S.displacementMap.channel),emissiveMapUv:O&&m(S.emissiveMap.channel),metalnessMapUv:Lt&&m(S.metalnessMap.channel),roughnessMapUv:Ye&&m(S.roughnessMap.channel),anisotropyMapUv:G&&m(S.anisotropyMap.channel),clearcoatMapUv:Q&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:ie&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:me&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:ye&&m(S.sheenRoughnessMap.channel),specularMapUv:ue&&m(S.specularMap.channel),specularColorMapUv:ce&&m(S.specularColorMap.channel),specularIntensityMapUv:Ue&&m(S.specularIntensityMap.channel),transmissionMapUv:Pe&&m(S.transmissionMap.channel),thicknessMapUv:Xe&&m(S.thicknessMap.channel),alphaMapUv:de&&m(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_t||ut),vertexNormals:!!F.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(vt||de),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||F.attributes.normal===void 0&&_t===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Ce,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:D,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&w.length>0,shadowMapType:t.shadowMap.type,toneMapping:re,decodeVideoTexture:vt&&S.map.isVideoTexture===!0&&Ze.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:O&&S.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xi,flipSided:S.side===Cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:pe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&S.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function x(S){const L=[];if(S.shaderID?L.push(S.shaderID):(L.push(S.customVertexShaderID),L.push(S.customFragmentShaderID)),S.defines!==void 0)for(const w in S.defines)L.push(w),L.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(p(L,S),g(L,S),L.push(t.outputColorSpace)),L.push(S.customProgramCacheKey),L.join()}function p(S,L){S.push(L.precision),S.push(L.outputColorSpace),S.push(L.envMapMode),S.push(L.envMapCubeUVHeight),S.push(L.mapUv),S.push(L.alphaMapUv),S.push(L.lightMapUv),S.push(L.aoMapUv),S.push(L.bumpMapUv),S.push(L.normalMapUv),S.push(L.displacementMapUv),S.push(L.emissiveMapUv),S.push(L.metalnessMapUv),S.push(L.roughnessMapUv),S.push(L.anisotropyMapUv),S.push(L.clearcoatMapUv),S.push(L.clearcoatNormalMapUv),S.push(L.clearcoatRoughnessMapUv),S.push(L.iridescenceMapUv),S.push(L.iridescenceThicknessMapUv),S.push(L.sheenColorMapUv),S.push(L.sheenRoughnessMapUv),S.push(L.specularMapUv),S.push(L.specularColorMapUv),S.push(L.specularIntensityMapUv),S.push(L.transmissionMapUv),S.push(L.thicknessMapUv),S.push(L.combine),S.push(L.fogExp2),S.push(L.sizeAttenuation),S.push(L.morphTargetsCount),S.push(L.morphAttributeCount),S.push(L.numDirLights),S.push(L.numPointLights),S.push(L.numSpotLights),S.push(L.numSpotLightMaps),S.push(L.numHemiLights),S.push(L.numRectAreaLights),S.push(L.numDirLightShadows),S.push(L.numPointLightShadows),S.push(L.numSpotLightShadows),S.push(L.numSpotLightShadowsWithMaps),S.push(L.numLightProbes),S.push(L.shadowMapType),S.push(L.toneMapping),S.push(L.numClippingPlanes),S.push(L.numClipIntersection),S.push(L.depthPacking)}function g(S,L){s.disableAll(),L.instancing&&s.enable(0),L.instancingColor&&s.enable(1),L.instancingMorph&&s.enable(2),L.matcap&&s.enable(3),L.envMap&&s.enable(4),L.normalMapObjectSpace&&s.enable(5),L.normalMapTangentSpace&&s.enable(6),L.clearcoat&&s.enable(7),L.iridescence&&s.enable(8),L.alphaTest&&s.enable(9),L.vertexColors&&s.enable(10),L.vertexAlphas&&s.enable(11),L.vertexUv1s&&s.enable(12),L.vertexUv2s&&s.enable(13),L.vertexUv3s&&s.enable(14),L.vertexTangents&&s.enable(15),L.anisotropy&&s.enable(16),L.alphaHash&&s.enable(17),L.batching&&s.enable(18),L.dispersion&&s.enable(19),L.batchingColor&&s.enable(20),L.gradientMap&&s.enable(21),L.packedNormalMap&&s.enable(22),L.vertexNormals&&s.enable(23),S.push(s.mask),s.disableAll(),L.fog&&s.enable(0),L.useFog&&s.enable(1),L.flatShading&&s.enable(2),L.logarithmicDepthBuffer&&s.enable(3),L.reversedDepthBuffer&&s.enable(4),L.skinning&&s.enable(5),L.morphTargets&&s.enable(6),L.morphNormals&&s.enable(7),L.morphColors&&s.enable(8),L.premultipliedAlpha&&s.enable(9),L.shadowMapEnabled&&s.enable(10),L.doubleSided&&s.enable(11),L.flipSided&&s.enable(12),L.useDepthPacking&&s.enable(13),L.dithering&&s.enable(14),L.transmission&&s.enable(15),L.sheen&&s.enable(16),L.opaque&&s.enable(17),L.pointsUvs&&s.enable(18),L.decodeVideoTexture&&s.enable(19),L.decodeVideoTextureEmissive&&s.enable(20),L.alphaToCoverage&&s.enable(21),L.numLightProbeGrids>0&&s.enable(22),S.push(s.mask)}function v(S){const L=h[S.type];let w;if(L){const R=Ei[L];w=q3.clone(R.uniforms)}else w=S.uniforms;return w}function E(S,L){let w=f.get(L);return w!==void 0?++w.usedTimes:(w=new _D(t,L,S,r),u.push(w),f.set(L,w)),w}function A(S){if(--S.usedTimes===0){const L=u.indexOf(S);u[L]=u[u.length-1],u.pop(),f.delete(S.cacheKey),S.destroy()}}function M(S){a.remove(S)}function C(){a.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:M,programs:u,dispose:C}}function TD(){let t=new WeakMap;function e(s){return t.has(s)}function n(s){let a=t.get(s);return a===void 0&&(a={},t.set(s,a)),a}function i(s){t.delete(s)}function r(s,a,l){t.get(s)[a]=l}function o(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:o}}function bD(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function kx(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ix(){const t=[];let e=0;const n=[],i=[],r=[];function o(){e=0,n.length=0,i.length=0,r.length=0}function s(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,m,y,x,p){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:h,material:m,materialVariant:s(d),groupOrder:y,renderOrder:d.renderOrder,z:x,group:p},t[e]=g):(g.id=d.id,g.object=d,g.geometry=h,g.material=m,g.materialVariant=s(d),g.groupOrder=y,g.renderOrder=d.renderOrder,g.z=x,g.group=p),e++,g}function l(d,h,m,y,x,p){const g=a(d,h,m,y,x,p);m.transmission>0?i.push(g):m.transparent===!0?r.push(g):n.push(g)}function u(d,h,m,y,x,p){const g=a(d,h,m,y,x,p);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):n.unshift(g)}function f(d,h){n.length>1&&n.sort(d||bD),i.length>1&&i.sort(h||kx),r.length>1&&r.sort(h||kx)}function c(){for(let d=e,h=t.length;d<h;d++){const m=t[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:l,unshift:u,finish:c,sort:f}}function AD(){let t=new WeakMap;function e(i,r){const o=t.get(i);let s;return o===void 0?(s=new Ix,t.set(i,[s])):r>=o.length?(s=new Ix,o.push(s)):s=o[r],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function CD(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new k,color:new at};break;case"SpotLight":n={position:new k,direction:new k,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new at,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new at,groundColor:new at};break;case"RectAreaLight":n={color:new at,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=n,n}}}function RD(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let PD=0;function LD(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function kD(t){const e=new CD,n=RD(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new k);const r=new k,o=new Vt,s=new Vt;function a(u){let f=0,c=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let h=0,m=0,y=0,x=0,p=0,g=0,v=0,E=0,A=0,M=0,C=0;u.sort(LD);for(let L=0,w=u.length;L<w;L++){const R=u[L],N=R.color,B=R.intensity,q=R.distance;let F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===go?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=N.r*B,c+=N.g*B,d+=N.b*B;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],B);C++}else if(R.isDirectionalLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const H=R.shadow,V=n.get(R);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,i.directionalShadow[h]=V,i.directionalShadowMap[h]=F,i.directionalShadowMatrix[h]=R.shadow.matrix,g++}i.directional[h]=W,h++}else if(R.isSpotLight){const W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(N).multiplyScalar(B),W.distance=q,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[y]=W;const H=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,H.updateMatrices(R),R.castShadow&&M++),i.spotLightMatrix[y]=H.matrix,R.castShadow){const V=n.get(R);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,i.spotShadow[y]=V,i.spotShadowMap[y]=F,E++}y++}else if(R.isRectAreaLight){const W=e.get(R);W.color.copy(N).multiplyScalar(B),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[x]=W,x++}else if(R.isPointLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const H=R.shadow,V=n.get(R);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,V.shadowCameraNear=H.camera.near,V.shadowCameraFar=H.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=R.shadow.matrix,v++}i.point[m]=W,m++}else if(R.isHemisphereLight){const W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(B),W.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[p]=W,p++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=c,i.ambient[2]=d;const S=i.hash;(S.directionalLength!==h||S.pointLength!==m||S.spotLength!==y||S.rectAreaLength!==x||S.hemiLength!==p||S.numDirectionalShadows!==g||S.numPointShadows!==v||S.numSpotShadows!==E||S.numSpotMaps!==A||S.numLightProbes!==C)&&(i.directional.length=h,i.spot.length=y,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=E+A-M,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=C,S.directionalLength=h,S.pointLength=m,S.spotLength=y,S.rectAreaLength=x,S.hemiLength=p,S.numDirectionalShadows=g,S.numPointShadows=v,S.numSpotShadows=E,S.numSpotMaps=A,S.numLightProbes=C,i.version=PD++)}function l(u,f){let c=0,d=0,h=0,m=0,y=0;const x=f.matrixWorldInverse;for(let p=0,g=u.length;p<g;p++){const v=u[p];if(v.isDirectionalLight){const E=i.directional[c];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(x),c++}else if(v.isSpotLight){const E=i.spot[h];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(x),h++}else if(v.isRectAreaLight){const E=i.rectArea[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),s.identity(),o.copy(v.matrixWorld),o.premultiply(x),s.extractRotation(o),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),m++}else if(v.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){const E=i.hemi[y];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),y++}}}return{setup:a,setupView:l,state:i}}function Dx(t){const e=new kD(t),n=[],i=[],r=[];function o(d){c.camera=d,n.length=0,i.length=0,r.length=0}function s(d){n.push(d)}function a(d){i.push(d)}function l(d){r.push(d)}function u(){e.setup(n)}function f(d){e.setupView(n,d)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:c,setupLights:u,setupLightsView:f,pushLight:s,pushShadow:a,pushLightProbeGrid:l}}function ID(t){let e=new WeakMap;function n(r,o=0){const s=e.get(r);let a;return s===void 0?(a=new Dx(t),e.set(r,[a])):o>=s.length?(a=new Dx(t),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const DD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ND=`uniform sampler2D shadow_pass;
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
}`,FD=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],UD=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Nx=new Vt,Ws=new k,Vf=new k;function OD(t,e,n){let i=new DS;const r=new dt,o=new dt,s=new Ot,a=new Z3,l=new Q3,u={},f=n.maxTextureSize,c={[Ur]:Cn,[Cn]:Ur,[Xi]:Xi},d=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:DD,fragmentShader:ND}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new Gt;m.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ii(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let p=this.type;this.render=function(M,C,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===zR&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Jl);const L=t.getRenderTarget(),w=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),N=t.state;N.setBlending(Ki),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==this.type;B&&C.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(F=>F.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,F=M.length;q<F;q++){const W=M[q],H=W.shadow;if(H===void 0){Ne("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const V=H.getFrameExtents();r.multiply(V),o.copy(H.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/V.x),r.x=o.x*V.x,H.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/V.y),r.y=o.y*V.y,H.mapSize.y=o.y));const Z=t.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Z,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ys){if(W.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Pi(r.x,r.y,{format:go,type:nr,minFilter:dn,magFilter:dn,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new xs(r.x,r.y,Ti),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=ir,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn}else W.isPointLight?(H.map=new VS(r.x),H.map.depthTexture=new X3(r.x,ki)):(H.map=new Pi(r.x,r.y),H.map.depthTexture=new xs(r.x,r.y,ki)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=ir,this.type===Jl?(H.map.depthTexture.compareFunction=Z?hm:dm,H.map.depthTexture.minFilter=dn,H.map.depthTexture.magFilter=dn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn);H.camera.updateProjectionMatrix()}const b=H.map.isWebGLCubeRenderTarget?6:1;for(let oe=0;oe<b;oe++){if(H.map.isWebGLCubeRenderTarget)t.setRenderTarget(H.map,oe),t.clear();else{oe===0&&(t.setRenderTarget(H.map),t.clear());const fe=H.getViewport(oe);s.set(o.x*fe.x,o.y*fe.y,o.x*fe.z,o.y*fe.w),N.viewport(s)}if(W.isPointLight){const fe=H.camera,D=H.matrix,Fe=W.distance||fe.far;Fe!==fe.far&&(fe.far=Fe,fe.updateProjectionMatrix()),Ws.setFromMatrixPosition(W.matrixWorld),fe.position.copy(Ws),Vf.copy(fe.position),Vf.add(FD[oe]),fe.up.copy(UD[oe]),fe.lookAt(Vf),fe.updateMatrixWorld(),D.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Nx.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Nx,fe.coordinateSystem,fe.reversedDepth)}else H.updateMatrices(W);i=H.getFrustum(),E(C,S,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Ys&&g(H,S),H.needsUpdate=!1}p=this.type,x.needsUpdate=!1,t.setRenderTarget(L,w,R)};function g(M,C){const S=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Pi(r.x,r.y,{format:go,type:nr})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(C,null,S,d,y,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(C,null,S,h,y,null)}function v(M,C,S,L){let w=null;const R=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)w=R;else if(w=S.isPointLight===!0?l:a,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const N=w.uuid,B=C.uuid;let q=u[N];q===void 0&&(q={},u[N]=q);let F=q[B];F===void 0&&(F=w.clone(),q[B]=F,C.addEventListener("dispose",A)),w=F}if(w.visible=C.visible,w.wireframe=C.wireframe,L===Ys?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:c[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=t.properties.get(w);N.light=S}return w}function E(M,C,S,L,w){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Ys)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const B=e.update(M),q=M.material;if(Array.isArray(q)){const F=B.groups;for(let W=0,H=F.length;W<H;W++){const V=F[W],Z=q[V.materialIndex];if(Z&&Z.visible){const b=v(M,Z,L,w);M.onBeforeShadow(t,M,C,S,B,b,V),t.renderBufferDirect(S,null,B,b,M,V),M.onAfterShadow(t,M,C,S,B,b,V)}}}else if(q.visible){const F=v(M,q,L,w);M.onBeforeShadow(t,M,C,S,B,F,null),t.renderBufferDirect(S,null,B,F,M,null),M.onAfterShadow(t,M,C,S,B,F,null)}}const N=M.children;for(let B=0,q=N.length;B<q;B++)E(N[B],C,S,L,w)}function A(M){M.target.removeEventListener("dispose",A);for(const S in u){const L=u[S],w=M.target.uuid;w in L&&(L[w].dispose(),delete L[w])}}}function BD(t,e){function n(){let U=!1;const de=new Ot;let te=null;const Se=new Ot(0,0,0,0);return{setMask:function(pe){te!==pe&&!U&&(t.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){U=pe},setClear:function(pe,re,be,He,Dt){Dt===!0&&(pe*=He,re*=He,be*=He),de.set(pe,re,be,He),Se.equals(de)===!1&&(t.clearColor(pe,re,be,He),Se.copy(de))},reset:function(){U=!1,te=null,Se.set(-1,0,0,0)}}}function i(){let U=!1,de=!1,te=null,Se=null,pe=null;return{setReversed:function(re){if(de!==re){const be=e.get("EXT_clip_control");re?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),de=re;const He=pe;pe=null,this.setClear(He)}},getReversed:function(){return de},setTest:function(re){re?le(t.DEPTH_TEST):Ce(t.DEPTH_TEST)},setMask:function(re){te!==re&&!U&&(t.depthMask(re),te=re)},setFunc:function(re){if(de&&(re=_3[re]),Se!==re){switch(re){case eh:t.depthFunc(t.NEVER);break;case th:t.depthFunc(t.ALWAYS);break;case nh:t.depthFunc(t.LESS);break;case ms:t.depthFunc(t.LEQUAL);break;case ih:t.depthFunc(t.EQUAL);break;case rh:t.depthFunc(t.GEQUAL);break;case oh:t.depthFunc(t.GREATER);break;case sh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Se=re}},setLocked:function(re){U=re},setClear:function(re){pe!==re&&(pe=re,de&&(re=1-re),t.clearDepth(re))},reset:function(){U=!1,te=null,Se=null,pe=null,de=!1}}}function r(){let U=!1,de=null,te=null,Se=null,pe=null,re=null,be=null,He=null,Dt=null;return{setTest:function(ct){U||(ct?le(t.STENCIL_TEST):Ce(t.STENCIL_TEST))},setMask:function(ct){de!==ct&&!U&&(t.stencilMask(ct),de=ct)},setFunc:function(ct,Ui,gi){(te!==ct||Se!==Ui||pe!==gi)&&(t.stencilFunc(ct,Ui,gi),te=ct,Se=Ui,pe=gi)},setOp:function(ct,Ui,gi){(re!==ct||be!==Ui||He!==gi)&&(t.stencilOp(ct,Ui,gi),re=ct,be=Ui,He=gi)},setLocked:function(ct){U=ct},setClear:function(ct){Dt!==ct&&(t.clearStencil(ct),Dt=ct)},reset:function(){U=!1,de=null,te=null,Se=null,pe=null,re=null,be=null,He=null,Dt=null}}}const o=new n,s=new i,a=new r,l=new WeakMap,u=new WeakMap;let f={},c={},d={},h=new WeakMap,m=[],y=null,x=!1,p=null,g=null,v=null,E=null,A=null,M=null,C=null,S=new at(0,0,0),L=0,w=!1,R=null,N=null,B=null,q=null,F=null;const W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,V=0;const Z=t.getParameter(t.VERSION);Z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=V>=1):Z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=V>=2);let b=null,oe={};const fe=t.getParameter(t.SCISSOR_BOX),D=t.getParameter(t.VIEWPORT),Fe=new Ot().fromArray(fe),Le=new Ot().fromArray(D);function J(U,de,te,Se){const pe=new Uint8Array(4),re=t.createTexture();t.bindTexture(U,re),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let be=0;be<te;be++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(de,0,t.RGBA,1,1,Se,0,t.RGBA,t.UNSIGNED_BYTE,pe):t.texImage2D(de+be,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,pe);return re}const he={};he[t.TEXTURE_2D]=J(t.TEXTURE_2D,t.TEXTURE_2D,1),he[t.TEXTURE_CUBE_MAP]=J(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[t.TEXTURE_2D_ARRAY]=J(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),he[t.TEXTURE_3D]=J(t.TEXTURE_3D,t.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),le(t.DEPTH_TEST),s.setFunc(ms),Pt(!1),_t(D0),le(t.CULL_FACE),ht(Ki);function le(U){f[U]!==!0&&(t.enable(U),f[U]=!0)}function Ce(U){f[U]!==!1&&(t.disable(U),f[U]=!1)}function De(U,de){return d[U]!==de?(t.bindFramebuffer(U,de),d[U]=de,U===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=de),U===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=de),!0):!1}function ke(U,de){let te=m,Se=!1;if(U){te=h.get(de),te===void 0&&(te=[],h.set(de,te));const pe=U.textures;if(te.length!==pe.length||te[0]!==t.COLOR_ATTACHMENT0){for(let re=0,be=pe.length;re<be;re++)te[re]=t.COLOR_ATTACHMENT0+re;te.length=pe.length,Se=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,Se=!0);Se&&t.drawBuffers(te)}function vt(U){return y!==U?(t.useProgram(U),y=U,!0):!1}const $e={[Qr]:t.FUNC_ADD,[VR]:t.FUNC_SUBTRACT,[GR]:t.FUNC_REVERSE_SUBTRACT};$e[WR]=t.MIN,$e[XR]=t.MAX;const ot={[jR]:t.ZERO,[qR]:t.ONE,[$R]:t.SRC_COLOR,[Qd]:t.SRC_ALPHA,[e3]:t.SRC_ALPHA_SATURATE,[QR]:t.DST_COLOR,[KR]:t.DST_ALPHA,[YR]:t.ONE_MINUS_SRC_COLOR,[Jd]:t.ONE_MINUS_SRC_ALPHA,[JR]:t.ONE_MINUS_DST_COLOR,[ZR]:t.ONE_MINUS_DST_ALPHA,[t3]:t.CONSTANT_COLOR,[n3]:t.ONE_MINUS_CONSTANT_COLOR,[i3]:t.CONSTANT_ALPHA,[r3]:t.ONE_MINUS_CONSTANT_ALPHA};function ht(U,de,te,Se,pe,re,be,He,Dt,ct){if(U===Ki){x===!0&&(Ce(t.BLEND),x=!1);return}if(x===!1&&(le(t.BLEND),x=!0),U!==HR){if(U!==p||ct!==w){if((g!==Qr||A!==Qr)&&(t.blendEquation(t.FUNC_ADD),g=Qr,A=Qr),ct)switch(U){case ss:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case N0:t.blendFunc(t.ONE,t.ONE);break;case F0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case U0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:et("WebGLState: Invalid blending: ",U);break}else switch(U){case ss:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case N0:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case F0:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case U0:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",U);break}v=null,E=null,M=null,C=null,S.set(0,0,0),L=0,p=U,w=ct}return}pe=pe||de,re=re||te,be=be||Se,(de!==g||pe!==A)&&(t.blendEquationSeparate($e[de],$e[pe]),g=de,A=pe),(te!==v||Se!==E||re!==M||be!==C)&&(t.blendFuncSeparate(ot[te],ot[Se],ot[re],ot[be]),v=te,E=Se,M=re,C=be),(He.equals(S)===!1||Dt!==L)&&(t.blendColor(He.r,He.g,He.b,Dt),S.copy(He),L=Dt),p=U,w=!1}function Ge(U,de){U.side===Xi?Ce(t.CULL_FACE):le(t.CULL_FACE);let te=U.side===Cn;de&&(te=!te),Pt(te),U.blending===ss&&U.transparent===!1?ht(Ki):ht(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),o.setMask(U.colorWrite);const Se=U.stencilWrite;a.setTest(Se),Se&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),O(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(t.SAMPLE_ALPHA_TO_COVERAGE):Ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(U){R!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),R=U)}function _t(U){U!==OR?(le(t.CULL_FACE),U!==N&&(U===D0?t.cullFace(t.BACK):U===BR?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ce(t.CULL_FACE),N=U}function pn(U){U!==B&&(H&&t.lineWidth(U),B=U)}function O(U,de,te){U?(le(t.POLYGON_OFFSET_FILL),(q!==de||F!==te)&&(q=de,F=te,s.getReversed()&&(de=-de),t.polygonOffset(de,te))):Ce(t.POLYGON_OFFSET_FILL)}function Lt(U){U?le(t.SCISSOR_TEST):Ce(t.SCISSOR_TEST)}function Ye(U){U===void 0&&(U=t.TEXTURE0+W-1),b!==U&&(t.activeTexture(U),b=U)}function ut(U,de,te){te===void 0&&(b===null?te=t.TEXTURE0+W-1:te=b);let Se=oe[te];Se===void 0&&(Se={type:void 0,texture:void 0},oe[te]=Se),(Se.type!==U||Se.texture!==de)&&(b!==te&&(t.activeTexture(te),b=te),t.bindTexture(U,de||he[U]),Se.type=U,Se.texture=de)}function ge(){const U=oe[b];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Tt(){try{t.compressedTexImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function P(){try{t.compressedTexImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function _(){try{t.texSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function I(){try{t.texSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function G(){try{t.compressedTexSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function Q(){try{t.compressedTexSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function ie(){try{t.texStorage2D(...arguments)}catch(U){et("WebGLState:",U)}}function ne(){try{t.texStorage3D(...arguments)}catch(U){et("WebGLState:",U)}}function K(){try{t.texImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function ee(){try{t.texImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function me(U){return c[U]!==void 0?c[U]:t.getParameter(U)}function ye(U,de){c[U]!==de&&(t.pixelStorei(U,de),c[U]=de)}function ue(U){Fe.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),Fe.copy(U))}function ce(U){Le.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),Le.copy(U))}function Ue(U,de){let te=u.get(de);te===void 0&&(te=new WeakMap,u.set(de,te));let Se=te.get(U);Se===void 0&&(Se=t.getUniformBlockIndex(de,U.name),te.set(U,Se))}function Pe(U,de){const Se=u.get(de).get(U);l.get(de)!==Se&&(t.uniformBlockBinding(de,Se,U.__bindingPointIndex),l.set(de,Se))}function Xe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},c={},b=null,oe={},d={},h=new WeakMap,m=[],y=null,x=!1,p=null,g=null,v=null,E=null,A=null,M=null,C=null,S=new at(0,0,0),L=0,w=!1,R=null,N=null,B=null,q=null,F=null,Fe.set(0,0,t.canvas.width,t.canvas.height),Le.set(0,0,t.canvas.width,t.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:le,disable:Ce,bindFramebuffer:De,drawBuffers:ke,useProgram:vt,setBlending:ht,setMaterial:Ge,setFlipSided:Pt,setCullFace:_t,setLineWidth:pn,setPolygonOffset:O,setScissorTest:Lt,activeTexture:Ye,bindTexture:ut,unbindTexture:ge,compressedTexImage2D:Tt,compressedTexImage3D:P,texImage2D:K,texImage3D:ee,pixelStorei:ye,getParameter:me,updateUBOMapping:Ue,uniformBlockBinding:Pe,texStorage2D:ie,texStorage3D:ne,texSubImage2D:_,texSubImage3D:I,compressedTexSubImage2D:G,compressedTexSubImage3D:Q,scissor:ue,viewport:ce,reset:Xe}}function zD(t,e,n,i,r,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new dt,f=new WeakMap,c=new Set;let d;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,_){return m?new OffscreenCanvas(P,_):Bu("canvas")}function x(P,_,I){let G=1;const Q=Tt(P);if((Q.width>I||Q.height>I)&&(G=I/Math.max(Q.width,Q.height)),G<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ie=Math.floor(G*Q.width),ne=Math.floor(G*Q.height);d===void 0&&(d=y(ie,ne));const K=_?y(ie,ne):d;return K.width=ie,K.height=ne,K.getContext("2d").drawImage(P,0,0,ie,ne),Ne("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ie+"x"+ne+")."),K}else return"data"in P&&Ne("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function p(P){return P.generateMipmaps}function g(P){t.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(P,_,I,G,Q,ie=!1){if(P!==null){if(t[P]!==void 0)return t[P];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne;G&&(ne=e.get("EXT_texture_norm16"),ne||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=_;if(_===t.RED&&(I===t.FLOAT&&(K=t.R32F),I===t.HALF_FLOAT&&(K=t.R16F),I===t.UNSIGNED_BYTE&&(K=t.R8),I===t.UNSIGNED_SHORT&&ne&&(K=ne.R16_EXT),I===t.SHORT&&ne&&(K=ne.R16_SNORM_EXT)),_===t.RED_INTEGER&&(I===t.UNSIGNED_BYTE&&(K=t.R8UI),I===t.UNSIGNED_SHORT&&(K=t.R16UI),I===t.UNSIGNED_INT&&(K=t.R32UI),I===t.BYTE&&(K=t.R8I),I===t.SHORT&&(K=t.R16I),I===t.INT&&(K=t.R32I)),_===t.RG&&(I===t.FLOAT&&(K=t.RG32F),I===t.HALF_FLOAT&&(K=t.RG16F),I===t.UNSIGNED_BYTE&&(K=t.RG8),I===t.UNSIGNED_SHORT&&ne&&(K=ne.RG16_EXT),I===t.SHORT&&ne&&(K=ne.RG16_SNORM_EXT)),_===t.RG_INTEGER&&(I===t.UNSIGNED_BYTE&&(K=t.RG8UI),I===t.UNSIGNED_SHORT&&(K=t.RG16UI),I===t.UNSIGNED_INT&&(K=t.RG32UI),I===t.BYTE&&(K=t.RG8I),I===t.SHORT&&(K=t.RG16I),I===t.INT&&(K=t.RG32I)),_===t.RGB_INTEGER&&(I===t.UNSIGNED_BYTE&&(K=t.RGB8UI),I===t.UNSIGNED_SHORT&&(K=t.RGB16UI),I===t.UNSIGNED_INT&&(K=t.RGB32UI),I===t.BYTE&&(K=t.RGB8I),I===t.SHORT&&(K=t.RGB16I),I===t.INT&&(K=t.RGB32I)),_===t.RGBA_INTEGER&&(I===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),I===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),I===t.UNSIGNED_INT&&(K=t.RGBA32UI),I===t.BYTE&&(K=t.RGBA8I),I===t.SHORT&&(K=t.RGBA16I),I===t.INT&&(K=t.RGBA32I)),_===t.RGB&&(I===t.UNSIGNED_SHORT&&ne&&(K=ne.RGB16_EXT),I===t.SHORT&&ne&&(K=ne.RGB16_SNORM_EXT),I===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),I===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),_===t.RGBA){const ee=ie?Uu:Ze.getTransfer(Q);I===t.FLOAT&&(K=t.RGBA32F),I===t.HALF_FLOAT&&(K=t.RGBA16F),I===t.UNSIGNED_BYTE&&(K=ee===st?t.SRGB8_ALPHA8:t.RGBA8),I===t.UNSIGNED_SHORT&&ne&&(K=ne.RGBA16_EXT),I===t.SHORT&&ne&&(K=ne.RGBA16_SNORM_EXT),I===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),I===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function A(P,_){let I;return P?_===null||_===ki||_===Ra?I=t.DEPTH24_STENCIL8:_===Ti?I=t.DEPTH32F_STENCIL8:_===Ca&&(I=t.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ki||_===Ra?I=t.DEPTH_COMPONENT24:_===Ti?I=t.DEPTH_COMPONENT32F:_===Ca&&(I=t.DEPTH_COMPONENT16),I}function M(P,_){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==tn&&P.minFilter!==dn?Math.log2(Math.max(_.width,_.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?_.mipmaps.length:1}function C(P){const _=P.target;_.removeEventListener("dispose",C),L(_),_.isVideoTexture&&f.delete(_),_.isHTMLTexture&&c.delete(_)}function S(P){const _=P.target;_.removeEventListener("dispose",S),R(_)}function L(P){const _=i.get(P);if(_.__webglInit===void 0)return;const I=P.source,G=h.get(I);if(G){const Q=G[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(P),Object.keys(G).length===0&&h.delete(I)}i.remove(P)}function w(P){const _=i.get(P);t.deleteTexture(_.__webglTexture);const I=P.source,G=h.get(I);delete G[_.__cacheKey],s.memory.textures--}function R(P){const _=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(_.__webglFramebuffer[G]))for(let Q=0;Q<_.__webglFramebuffer[G].length;Q++)t.deleteFramebuffer(_.__webglFramebuffer[G][Q]);else t.deleteFramebuffer(_.__webglFramebuffer[G]);_.__webglDepthbuffer&&t.deleteRenderbuffer(_.__webglDepthbuffer[G])}else{if(Array.isArray(_.__webglFramebuffer))for(let G=0;G<_.__webglFramebuffer.length;G++)t.deleteFramebuffer(_.__webglFramebuffer[G]);else t.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&t.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&t.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let G=0;G<_.__webglColorRenderbuffer.length;G++)_.__webglColorRenderbuffer[G]&&t.deleteRenderbuffer(_.__webglColorRenderbuffer[G]);_.__webglDepthRenderbuffer&&t.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const I=P.textures;for(let G=0,Q=I.length;G<Q;G++){const ie=i.get(I[G]);ie.__webglTexture&&(t.deleteTexture(ie.__webglTexture),s.memory.textures--),i.remove(I[G])}i.remove(P)}let N=0;function B(){N=0}function q(){return N}function F(P){N=P}function W(){const P=N;return P>=r.maxTextures&&Ne("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),N+=1,P}function H(P){const _=[];return _.push(P.wrapS),_.push(P.wrapT),_.push(P.wrapR||0),_.push(P.magFilter),_.push(P.minFilter),_.push(P.anisotropy),_.push(P.internalFormat),_.push(P.format),_.push(P.type),_.push(P.generateMipmaps),_.push(P.premultiplyAlpha),_.push(P.flipY),_.push(P.unpackAlignment),_.push(P.colorSpace),_.join()}function V(P,_){const I=i.get(P);if(P.isVideoTexture&&ut(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&I.__version!==P.version){const G=P.image;if(G===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(I,P,_);return}}else P.isExternalTexture&&(I.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,I.__webglTexture,t.TEXTURE0+_)}function Z(P,_){const I=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&I.__version!==P.version){Ce(I,P,_);return}else P.isExternalTexture&&(I.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,I.__webglTexture,t.TEXTURE0+_)}function b(P,_){const I=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&I.__version!==P.version){Ce(I,P,_);return}n.bindTexture(t.TEXTURE_3D,I.__webglTexture,t.TEXTURE0+_)}function oe(P,_){const I=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&I.__version!==P.version){De(I,P,_);return}n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+_)}const fe={[ah]:t.REPEAT,[$i]:t.CLAMP_TO_EDGE,[lh]:t.MIRRORED_REPEAT},D={[tn]:t.NEAREST,[a3]:t.NEAREST_MIPMAP_NEAREST,[ml]:t.NEAREST_MIPMAP_LINEAR,[dn]:t.LINEAR,[ff]:t.LINEAR_MIPMAP_NEAREST,[io]:t.LINEAR_MIPMAP_LINEAR},Fe={[c3]:t.NEVER,[m3]:t.ALWAYS,[f3]:t.LESS,[dm]:t.LEQUAL,[d3]:t.EQUAL,[hm]:t.GEQUAL,[h3]:t.GREATER,[p3]:t.NOTEQUAL};function Le(P,_){if(_.type===Ti&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===dn||_.magFilter===ff||_.magFilter===ml||_.magFilter===io||_.minFilter===dn||_.minFilter===ff||_.minFilter===ml||_.minFilter===io)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,fe[_.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,fe[_.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,fe[_.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,D[_.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,D[_.minFilter]),_.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Fe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===tn||_.minFilter!==ml&&_.minFilter!==io||_.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function J(P,_){let I=!1;P.__webglInit===void 0&&(P.__webglInit=!0,_.addEventListener("dispose",C));const G=_.source;let Q=h.get(G);Q===void 0&&(Q={},h.set(G,Q));const ie=H(_);if(ie!==P.__cacheKey){Q[ie]===void 0&&(Q[ie]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,I=!0),Q[ie].usedTimes++;const ne=Q[P.__cacheKey];ne!==void 0&&(Q[P.__cacheKey].usedTimes--,ne.usedTimes===0&&w(_)),P.__cacheKey=ie,P.__webglTexture=Q[ie].texture}return I}function he(P,_,I){return Math.floor(Math.floor(P/I)/_)}function le(P,_,I,G){const ie=P.updateRanges;if(ie.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,_.width,_.height,I,G,_.data);else{ie.sort((ye,ue)=>ye.start-ue.start);let ne=0;for(let ye=1;ye<ie.length;ye++){const ue=ie[ne],ce=ie[ye],Ue=ue.start+ue.count,Pe=he(ce.start,_.width,4),Xe=he(ue.start,_.width,4);ce.start<=Ue+1&&Pe===Xe&&he(ce.start+ce.count-1,_.width,4)===Pe?ue.count=Math.max(ue.count,ce.start+ce.count-ue.start):(++ne,ie[ne]=ce)}ie.length=ne+1;const K=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),me=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,_.width);for(let ye=0,ue=ie.length;ye<ue;ye++){const ce=ie[ye],Ue=Math.floor(ce.start/4),Pe=Math.ceil(ce.count/4),Xe=Ue%_.width,U=Math.floor(Ue/_.width),de=Pe,te=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(t.UNPACK_SKIP_ROWS,U),n.texSubImage2D(t.TEXTURE_2D,0,Xe,U,de,te,I,G,_.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,me)}}function Ce(P,_,I){let G=t.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(G=t.TEXTURE_2D_ARRAY),_.isData3DTexture&&(G=t.TEXTURE_3D);const Q=J(P,_),ie=_.source;n.bindTexture(G,P.__webglTexture,t.TEXTURE0+I);const ne=i.get(ie);if(ie.version!==ne.__version||Q===!0){if(n.activeTexture(t.TEXTURE0+I),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const te=Ze.getPrimaries(Ze.workingColorSpace),Se=_.colorSpace===Mr?null:Ze.getPrimaries(_.colorSpace),pe=_.colorSpace===Mr||te===Se?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}n.pixelStorei(t.UNPACK_ALIGNMENT,_.unpackAlignment);let ee=x(_.image,!1,r.maxTextureSize);ee=ge(_,ee);const me=o.convert(_.format,_.colorSpace),ye=o.convert(_.type);let ue=E(_.internalFormat,me,ye,_.normalized,_.colorSpace,_.isVideoTexture);Le(G,_);let ce;const Ue=_.mipmaps,Pe=_.isVideoTexture!==!0,Xe=ne.__version===void 0||Q===!0,U=ie.dataReady,de=M(_,ee);if(_.isDepthTexture)ue=A(_.format===ro,_.type),Xe&&(Pe?n.texStorage2D(t.TEXTURE_2D,1,ue,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,ue,ee.width,ee.height,0,me,ye,null));else if(_.isDataTexture)if(Ue.length>0){Pe&&Xe&&n.texStorage2D(t.TEXTURE_2D,de,ue,Ue[0].width,Ue[0].height);for(let te=0,Se=Ue.length;te<Se;te++)ce=Ue[te],Pe?U&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,ce.width,ce.height,me,ye,ce.data):n.texImage2D(t.TEXTURE_2D,te,ue,ce.width,ce.height,0,me,ye,ce.data);_.generateMipmaps=!1}else Pe?(Xe&&n.texStorage2D(t.TEXTURE_2D,de,ue,ee.width,ee.height),U&&le(_,ee,me,ye)):n.texImage2D(t.TEXTURE_2D,0,ue,ee.width,ee.height,0,me,ye,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Pe&&Xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,ue,Ue[0].width,Ue[0].height,ee.depth);for(let te=0,Se=Ue.length;te<Se;te++)if(ce=Ue[te],_.format!==ci)if(me!==null)if(Pe){if(U)if(_.layerUpdates.size>0){const pe=dx(ce.width,ce.height,_.format,_.type);for(const re of _.layerUpdates){const be=ce.data.subarray(re*pe/ce.data.BYTES_PER_ELEMENT,(re+1)*pe/ce.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,re,ce.width,ce.height,1,me,be)}_.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,ce.width,ce.height,ee.depth,me,ce.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,te,ue,ce.width,ce.height,ee.depth,0,ce.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?U&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,ce.width,ce.height,ee.depth,me,ye,ce.data):n.texImage3D(t.TEXTURE_2D_ARRAY,te,ue,ce.width,ce.height,ee.depth,0,me,ye,ce.data)}else{Pe&&Xe&&n.texStorage2D(t.TEXTURE_2D,de,ue,Ue[0].width,Ue[0].height);for(let te=0,Se=Ue.length;te<Se;te++)ce=Ue[te],_.format!==ci?me!==null?Pe?U&&n.compressedTexSubImage2D(t.TEXTURE_2D,te,0,0,ce.width,ce.height,me,ce.data):n.compressedTexImage2D(t.TEXTURE_2D,te,ue,ce.width,ce.height,0,ce.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?U&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,ce.width,ce.height,me,ye,ce.data):n.texImage2D(t.TEXTURE_2D,te,ue,ce.width,ce.height,0,me,ye,ce.data)}else if(_.isDataArrayTexture)if(Pe){if(Xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,ue,ee.width,ee.height,ee.depth),U)if(_.layerUpdates.size>0){const te=dx(ee.width,ee.height,_.format,_.type);for(const Se of _.layerUpdates){const pe=ee.data.subarray(Se*te/ee.data.BYTES_PER_ELEMENT,(Se+1)*te/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Se,ee.width,ee.height,1,me,ye,pe)}_.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,ye,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ue,ee.width,ee.height,ee.depth,0,me,ye,ee.data);else if(_.isData3DTexture)Pe?(Xe&&n.texStorage3D(t.TEXTURE_3D,de,ue,ee.width,ee.height,ee.depth),U&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,ye,ee.data)):n.texImage3D(t.TEXTURE_3D,0,ue,ee.width,ee.height,ee.depth,0,me,ye,ee.data);else if(_.isFramebufferTexture){if(Xe)if(Pe)n.texStorage2D(t.TEXTURE_2D,de,ue,ee.width,ee.height);else{let te=ee.width,Se=ee.height;for(let pe=0;pe<de;pe++)n.texImage2D(t.TEXTURE_2D,pe,ue,te,Se,0,me,ye,null),te>>=1,Se>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in t){const te=t.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ee.parentNode!==te){te.appendChild(ee),c.add(_),te.onpaint=He=>{const Dt=He.changedElements;for(const ct of c)Dt.includes(ct.image)&&(ct.needsUpdate=!0)},te.requestPaint();return}const Se=0,pe=t.RGBA,re=t.RGBA,be=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,Se,pe,re,be,ee),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Pe&&Xe){const te=Tt(Ue[0]);n.texStorage2D(t.TEXTURE_2D,de,ue,te.width,te.height)}for(let te=0,Se=Ue.length;te<Se;te++)ce=Ue[te],Pe?U&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,me,ye,ce):n.texImage2D(t.TEXTURE_2D,te,ue,me,ye,ce);_.generateMipmaps=!1}else if(Pe){if(Xe){const te=Tt(ee);n.texStorage2D(t.TEXTURE_2D,de,ue,te.width,te.height)}U&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me,ye,ee)}else n.texImage2D(t.TEXTURE_2D,0,ue,me,ye,ee);p(_)&&g(G),ne.__version=ie.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function De(P,_,I){if(_.image.length!==6)return;const G=J(P,_),Q=_.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+I);const ie=i.get(Q);if(Q.version!==ie.__version||G===!0){n.activeTexture(t.TEXTURE0+I);const ne=Ze.getPrimaries(Ze.workingColorSpace),K=_.colorSpace===Mr?null:Ze.getPrimaries(_.colorSpace),ee=_.colorSpace===Mr||ne===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const me=_.isCompressedTexture||_.image[0].isCompressedTexture,ye=_.image[0]&&_.image[0].isDataTexture,ue=[];for(let re=0;re<6;re++)!me&&!ye?ue[re]=x(_.image[re],!0,r.maxCubemapSize):ue[re]=ye?_.image[re].image:_.image[re],ue[re]=ge(_,ue[re]);const ce=ue[0],Ue=o.convert(_.format,_.colorSpace),Pe=o.convert(_.type),Xe=E(_.internalFormat,Ue,Pe,_.normalized,_.colorSpace),U=_.isVideoTexture!==!0,de=ie.__version===void 0||G===!0,te=Q.dataReady;let Se=M(_,ce);Le(t.TEXTURE_CUBE_MAP,_);let pe;if(me){U&&de&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Xe,ce.width,ce.height);for(let re=0;re<6;re++){pe=ue[re].mipmaps;for(let be=0;be<pe.length;be++){const He=pe[be];_.format!==ci?Ue!==null?U?te&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,0,0,He.width,He.height,Ue,He.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,Xe,He.width,He.height,0,He.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,0,0,He.width,He.height,Ue,Pe,He.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,Xe,He.width,He.height,0,Ue,Pe,He.data)}}}else{if(pe=_.mipmaps,U&&de){pe.length>0&&Se++;const re=Tt(ue[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Xe,re.width,re.height)}for(let re=0;re<6;re++)if(ye){U?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ue[re].width,ue[re].height,Ue,Pe,ue[re].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Xe,ue[re].width,ue[re].height,0,Ue,Pe,ue[re].data);for(let be=0;be<pe.length;be++){const Dt=pe[be].image[re].image;U?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,0,0,Dt.width,Dt.height,Ue,Pe,Dt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,Xe,Dt.width,Dt.height,0,Ue,Pe,Dt.data)}}else{U?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ue,Pe,ue[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Xe,Ue,Pe,ue[re]);for(let be=0;be<pe.length;be++){const He=pe[be];U?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,0,0,Ue,Pe,He.image[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,Xe,Ue,Pe,He.image[re])}}}p(_)&&g(t.TEXTURE_CUBE_MAP),ie.__version=Q.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function ke(P,_,I,G,Q,ie){const ne=o.convert(I.format,I.colorSpace),K=o.convert(I.type),ee=E(I.internalFormat,ne,K,I.normalized,I.colorSpace),me=i.get(_),ye=i.get(I);if(ye.__renderTarget=_,!me.__hasExternalTextures){const ue=Math.max(1,_.width>>ie),ce=Math.max(1,_.height>>ie);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?n.texImage3D(Q,ie,ee,ue,ce,_.depth,0,ne,K,null):n.texImage2D(Q,ie,ee,ue,ce,0,ne,K,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),Ye(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,G,Q,ye.__webglTexture,0,Lt(_)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,G,Q,ye.__webglTexture,ie),n.bindFramebuffer(t.FRAMEBUFFER,null)}function vt(P,_,I){if(t.bindRenderbuffer(t.RENDERBUFFER,P),_.depthBuffer){const G=_.depthTexture,Q=G&&G.isDepthTexture?G.type:null,ie=A(_.stencilBuffer,Q),ne=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ye(_)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Lt(_),ie,_.width,_.height):I?t.renderbufferStorageMultisample(t.RENDERBUFFER,Lt(_),ie,_.width,_.height):t.renderbufferStorage(t.RENDERBUFFER,ie,_.width,_.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,P)}else{const G=_.textures;for(let Q=0;Q<G.length;Q++){const ie=G[Q],ne=o.convert(ie.format,ie.colorSpace),K=o.convert(ie.type),ee=E(ie.internalFormat,ne,K,ie.normalized,ie.colorSpace);Ye(_)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Lt(_),ee,_.width,_.height):I?t.renderbufferStorageMultisample(t.RENDERBUFFER,Lt(_),ee,_.width,_.height):t.renderbufferStorage(t.RENDERBUFFER,ee,_.width,_.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function $e(P,_,I){const G=_.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(_.depthTexture);if(Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),G){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,_.depthTexture.addEventListener("dispose",C)),Q.__webglTexture===void 0){Q.__webglTexture=t.createTexture(),n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture),Le(t.TEXTURE_CUBE_MAP,_.depthTexture);const me=o.convert(_.depthTexture.format),ye=o.convert(_.depthTexture.type);let ue;_.depthTexture.format===ir?ue=t.DEPTH_COMPONENT24:_.depthTexture.format===ro&&(ue=t.DEPTH24_STENCIL8);for(let ce=0;ce<6;ce++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ue,_.width,_.height,0,me,ye,null)}}else V(_.depthTexture,0);const ie=Q.__webglTexture,ne=Lt(_),K=G?t.TEXTURE_CUBE_MAP_POSITIVE_X+I:t.TEXTURE_2D,ee=_.depthTexture.format===ro?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(_.depthTexture.format===ir)Ye(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,K,ie,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,ee,K,ie,0);else if(_.depthTexture.format===ro)Ye(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,K,ie,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,ee,K,ie,0);else throw new Error("Unknown depthTexture format")}function ot(P){const _=i.get(P),I=P.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==P.depthTexture){const G=P.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),G){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,G.removeEventListener("dispose",Q)};G.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=G}if(P.depthTexture&&!_.__autoAllocateDepthBuffer)if(I)for(let G=0;G<6;G++)$e(_.__webglFramebuffer[G],P,G);else{const G=P.texture.mipmaps;G&&G.length>0?$e(_.__webglFramebuffer[0],P,0):$e(_.__webglFramebuffer,P,0)}else if(I){_.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer[G]),_.__webglDepthbuffer[G]===void 0)_.__webglDepthbuffer[G]=t.createRenderbuffer(),vt(_.__webglDepthbuffer[G],P,!1);else{const Q=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer[G];t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,ie)}}else{const G=P.texture.mipmaps;if(G&&G.length>0?n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=t.createRenderbuffer(),vt(_.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,ie)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ht(P,_,I){const G=i.get(P);_!==void 0&&ke(G.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),I!==void 0&&ot(P)}function Ge(P){const _=P.texture,I=i.get(P),G=i.get(_);P.addEventListener("dispose",S);const Q=P.textures,ie=P.isWebGLCubeRenderTarget===!0,ne=Q.length>1;if(ne||(G.__webglTexture===void 0&&(G.__webglTexture=t.createTexture()),G.__version=_.version,s.memory.textures++),ie){I.__webglFramebuffer=[];for(let K=0;K<6;K++)if(_.mipmaps&&_.mipmaps.length>0){I.__webglFramebuffer[K]=[];for(let ee=0;ee<_.mipmaps.length;ee++)I.__webglFramebuffer[K][ee]=t.createFramebuffer()}else I.__webglFramebuffer[K]=t.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){I.__webglFramebuffer=[];for(let K=0;K<_.mipmaps.length;K++)I.__webglFramebuffer[K]=t.createFramebuffer()}else I.__webglFramebuffer=t.createFramebuffer();if(ne)for(let K=0,ee=Q.length;K<ee;K++){const me=i.get(Q[K]);me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture(),s.memory.textures++)}if(P.samples>0&&Ye(P)===!1){I.__webglMultisampledFramebuffer=t.createFramebuffer(),I.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){const ee=Q[K];I.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,I.__webglColorRenderbuffer[K]);const me=o.convert(ee.format,ee.colorSpace),ye=o.convert(ee.type),ue=E(ee.internalFormat,me,ye,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),ce=Lt(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,ce,ue,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,I.__webglColorRenderbuffer[K])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(I.__webglDepthRenderbuffer=t.createRenderbuffer(),vt(I.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ie){n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture),Le(t.TEXTURE_CUBE_MAP,_);for(let K=0;K<6;K++)if(_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)ke(I.__webglFramebuffer[K][ee],P,_,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee);else ke(I.__webglFramebuffer[K],P,_,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);p(_)&&g(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ne){for(let K=0,ee=Q.length;K<ee;K++){const me=Q[K],ye=i.get(me);let ue=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ue,ye.__webglTexture),Le(ue,me),ke(I.__webglFramebuffer,P,me,t.COLOR_ATTACHMENT0+K,ue,0),p(me)&&g(ue)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,G.__webglTexture),Le(K,_),_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)ke(I.__webglFramebuffer[ee],P,_,t.COLOR_ATTACHMENT0,K,ee);else ke(I.__webglFramebuffer,P,_,t.COLOR_ATTACHMENT0,K,0);p(_)&&g(K),n.unbindTexture()}P.depthBuffer&&ot(P)}function Pt(P){const _=P.textures;for(let I=0,G=_.length;I<G;I++){const Q=_[I];if(p(Q)){const ie=v(P),ne=i.get(Q).__webglTexture;n.bindTexture(ie,ne),g(ie),n.unbindTexture()}}}const _t=[],pn=[];function O(P){if(P.samples>0){if(Ye(P)===!1){const _=P.textures,I=P.width,G=P.height;let Q=t.COLOR_BUFFER_BIT;const ie=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=i.get(P),K=_.length>1;if(K)for(let me=0;me<_.length;me++)n.bindFramebuffer(t.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer);const ee=P.texture.mipmaps;ee&&ee.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let me=0;me<_.length;me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ne.__webglColorRenderbuffer[me]);const ye=i.get(_[me]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ye,0)}t.blitFramebuffer(0,0,I,G,0,0,I,G,Q,t.NEAREST),l===!0&&(_t.length=0,pn.length=0,_t.push(t.COLOR_ATTACHMENT0+me),P.depthBuffer&&P.resolveDepthBuffer===!1&&(_t.push(ie),pn.push(ie),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,pn)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,_t))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let me=0;me<_.length;me++){n.bindFramebuffer(t.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,ne.__webglColorRenderbuffer[me]);const ye=i.get(_[me]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,ye,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const _=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[_])}}}function Lt(P){return Math.min(r.maxSamples,P.samples)}function Ye(P){const _=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ut(P){const _=s.render.frame;f.get(P)!==_&&(f.set(P,_),P.update())}function ge(P,_){const I=P.colorSpace,G=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||I!==Fu&&I!==Mr&&(Ze.getTransfer(I)===st?(G!==ci||Q!==Zn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",I)),_}function Tt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=W,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=Z,this.setTexture3D=b,this.setTextureCube=oe,this.rebindTextures=ht,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Ye,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function HD(t,e){function n(i,r=Mr){let o;const s=Ze.getTransfer(r);if(i===Zn)return t.UNSIGNED_BYTE;if(i===am)return t.UNSIGNED_SHORT_4_4_4_4;if(i===lm)return t.UNSIGNED_SHORT_5_5_5_1;if(i===MS)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===ES)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===yS)return t.BYTE;if(i===SS)return t.SHORT;if(i===Ca)return t.UNSIGNED_SHORT;if(i===sm)return t.INT;if(i===ki)return t.UNSIGNED_INT;if(i===Ti)return t.FLOAT;if(i===nr)return t.HALF_FLOAT;if(i===wS)return t.ALPHA;if(i===TS)return t.RGB;if(i===ci)return t.RGBA;if(i===ir)return t.DEPTH_COMPONENT;if(i===ro)return t.DEPTH_STENCIL;if(i===bS)return t.RED;if(i===um)return t.RED_INTEGER;if(i===go)return t.RG;if(i===cm)return t.RG_INTEGER;if(i===fm)return t.RGBA_INTEGER;if(i===eu||i===tu||i===nu||i===iu)if(s===st)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===eu)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===iu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===eu)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tu)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nu)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===iu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uh||i===ch||i===fh||i===dh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===uh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ch)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===ph||i===mh||i===gh||i===xh||i===Du||i===vh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===hh||i===ph)return s===st?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===mh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===gh)return o.COMPRESSED_R11_EAC;if(i===xh)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Du)return o.COMPRESSED_RG11_EAC;if(i===vh)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_h||i===yh||i===Sh||i===Mh||i===Eh||i===wh||i===Th||i===bh||i===Ah||i===Ch||i===Rh||i===Ph||i===Lh||i===kh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===_h)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Th)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ah)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ch)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ph)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kh)return s===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ih||i===Dh||i===Nh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Ih)return s===st?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fh||i===Uh||i===Nu||i===Oh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Fh)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Uh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ra?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const VD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GD=`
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

}`;class WD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new FS(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Ni({vertexShader:VD,fragmentShader:GD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ii(new gc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class XD extends So{constructor(e,n){super();const i=this;let r=null,o=1,s=null,a="local-floor",l=1,u=null,f=null,c=null,d=null,h=null,m=null;const y=typeof XRWebGLBinding<"u",x=new WD,p={},g=n.getContextAttributes();let v=null,E=null;const A=[],M=[],C=new dt;let S=null;const L=new Kn;L.viewport=new Ot;const w=new Kn;w.viewport=new Ot;const R=[L,w],N=new eP;let B=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=A[J];return he===void 0&&(he=new _f,A[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=A[J];return he===void 0&&(he=new _f,A[J]=he),he.getGripSpace()},this.getHand=function(J){let he=A[J];return he===void 0&&(he=new _f,A[J]=he),he.getHandSpace()};function F(J){const he=M.indexOf(J.inputSource);if(he===-1)return;const le=A[he];le!==void 0&&(le.update(J.inputSource,J.frame,u||s),le.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",H);for(let J=0;J<A.length;J++){const he=M[J];he!==null&&(M[J]=null,A[J].disconnect(he))}B=null,q=null,x.reset();for(const J in p)delete p[J];e.setRenderTarget(v),h=null,d=null,c=null,r=null,E=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return c===null&&y&&(c=new XRWebGLBinding(r,n)),c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",W),r.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ce=null,De=null;g.depth&&(De=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,le=g.stencil?ro:ir,Ce=g.stencil?Ra:ki);const ke={colorFormat:n.RGBA8,depthFormat:De,scaleFactor:o};c=this.getBinding(),d=c.createProjectionLayer(ke),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Pi(d.textureWidth,d.textureHeight,{format:ci,type:Zn,depthTexture:new xs(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(r,n,le),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),E=new Pi(h.framebufferWidth,h.framebufferHeight,{format:ci,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await r.requestReferenceSpace(a),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(J){for(let he=0;he<J.removed.length;he++){const le=J.removed[he],Ce=M.indexOf(le);Ce>=0&&(M[Ce]=null,A[Ce].disconnect(le))}for(let he=0;he<J.added.length;he++){const le=J.added[he];let Ce=M.indexOf(le);if(Ce===-1){for(let ke=0;ke<A.length;ke++)if(ke>=M.length){M.push(le),Ce=ke;break}else if(M[ke]===null){M[ke]=le,Ce=ke;break}if(Ce===-1)break}const De=A[Ce];De&&De.connect(le)}}const V=new k,Z=new k;function b(J,he,le){V.setFromMatrixPosition(he.matrixWorld),Z.setFromMatrixPosition(le.matrixWorld);const Ce=V.distanceTo(Z),De=he.projectionMatrix.elements,ke=le.projectionMatrix.elements,vt=De[14]/(De[10]-1),$e=De[14]/(De[10]+1),ot=(De[9]+1)/De[5],ht=(De[9]-1)/De[5],Ge=(De[8]-1)/De[0],Pt=(ke[8]+1)/ke[0],_t=vt*Ge,pn=vt*Pt,O=Ce/(-Ge+Pt),Lt=O*-Ge;if(he.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Lt),J.translateZ(O),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),De[10]===-1)J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Ye=vt+O,ut=$e+O,ge=_t-Lt,Tt=pn+(Ce-Lt),P=ot*$e/ut*Ye,_=ht*$e/ut*Ye;J.projectionMatrix.makePerspective(ge,Tt,P,_,Ye,ut),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function oe(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let he=J.near,le=J.far;x.texture!==null&&(x.depthNear>0&&(he=x.depthNear),x.depthFar>0&&(le=x.depthFar)),N.near=w.near=L.near=he,N.far=w.far=L.far=le,(B!==N.near||q!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,q=N.far),N.layers.mask=J.layers.mask|6,L.layers.mask=N.layers.mask&-5,w.layers.mask=N.layers.mask&-3;const Ce=J.parent,De=N.cameras;oe(N,Ce);for(let ke=0;ke<De.length;ke++)oe(De[ke],Ce);De.length===2?b(N,L,w):N.projectionMatrix.copy(L.projectionMatrix),fe(J,N,Ce)};function fe(J,he,le){le===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(le.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=zh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(J){return p[J]};let D=null;function Fe(J,he){if(f=he.getViewerPose(u||s),m=he,f!==null){const le=f.views;h!==null&&(e.setRenderTargetFramebuffer(E,h.framebuffer),e.setRenderTarget(E));let Ce=!1;le.length!==N.cameras.length&&(N.cameras.length=0,Ce=!0);for(let $e=0;$e<le.length;$e++){const ot=le[$e];let ht=null;if(h!==null)ht=h.getViewport(ot);else{const Pt=c.getViewSubImage(d,ot);ht=Pt.viewport,$e===0&&(e.setRenderTargetTextures(E,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(E))}let Ge=R[$e];Ge===void 0&&(Ge=new Kn,Ge.layers.enable($e),Ge.viewport=new Ot,R[$e]=Ge),Ge.matrix.fromArray(ot.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(ot.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(ht.x,ht.y,ht.width,ht.height),$e===0&&(N.matrix.copy(Ge.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ce===!0&&N.cameras.push(Ge)}const De=r.enabledFeatures;if(De&&De.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){c=i.getBinding();const $e=c.getDepthInformation(le[0]);$e&&$e.isValid&&$e.texture&&x.init($e,r.renderState)}if(De&&De.includes("camera-access")&&y){e.state.unbindTexture(),c=i.getBinding();for(let $e=0;$e<le.length;$e++){const ot=le[$e].camera;if(ot){let ht=p[ot];ht||(ht=new FS,p[ot]=ht);const Ge=c.getCameraImage(ot);ht.sourceTexture=Ge}}}}for(let le=0;le<A.length;le++){const Ce=M[le],De=A[le];Ce!==null&&De!==void 0&&De.update(Ce,he,u||s)}D&&D(J,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),m=null}const Le=new zS;Le.setAnimationLoop(Fe),this.setAnimationLoop=function(J){D=J},this.dispose=function(){}}}const jD=new Vt,qS=new ze;qS.set(-1,0,0,0,1,0,0,0,1);function qD(t,e){function n(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,US(t)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,g,v,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?o(x,p):p.isMeshLambertMaterial?(o(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(o(x,p),c(x,p)):p.isMeshPhongMaterial?(o(x,p),f(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(o(x,p),d(x,p),p.isMeshPhysicalMaterial&&h(x,p,E)):p.isMeshMatcapMaterial?(o(x,p),m(x,p)):p.isMeshDepthMaterial?o(x,p):p.isMeshDistanceMaterial?(o(x,p),y(x,p)):p.isMeshNormalMaterial?o(x,p):p.isLineBasicMaterial?(s(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,g,v):p.isSpriteMaterial?u(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,n(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,n(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Cn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,n(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Cn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,n(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,n(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const g=e.get(p),v=g.envMap,E=g.envMapRotation;v&&(x.envMap.value=v,x.envMapRotation.value.setFromMatrix4(jD.makeRotationFromEuler(E)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(qS),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,x.aoMapTransform))}function s(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,n(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,g,v){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*g,x.scale.value=v*.5,p.map&&(x.map.value=p.map,n(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,n(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function c(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function h(x,p,g){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=g.texture,x.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function y(x,p){const g=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(g.matrixWorld),x.nearDistance.value=g.shadow.camera.near,x.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $D(t,e,n,i){let r={},o={},s=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,v){const E=v.program;i.uniformBlockBinding(g,E)}function u(g,v){let E=r[g.id];E===void 0&&(m(g),E=f(g),r[g.id]=E,g.addEventListener("dispose",x));const A=v.program;i.updateUBOMapping(g,A);const M=e.render.frame;o[g.id]!==M&&(d(g),o[g.id]=M)}function f(g){const v=c();g.__bindingPointIndex=v;const E=t.createBuffer(),A=g.__size,M=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,E),t.bufferData(t.UNIFORM_BUFFER,A,M),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,E),E}function c(){for(let g=0;g<a;g++)if(s.indexOf(g)===-1)return s.push(g),g;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){const v=r[g.id],E=g.uniforms,A=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let M=0,C=E.length;M<C;M++){const S=Array.isArray(E[M])?E[M]:[E[M]];for(let L=0,w=S.length;L<w;L++){const R=S[L];if(h(R,M,L,A)===!0){const N=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let q=0;for(let F=0;F<B.length;F++){const W=B[F],H=y(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,t.bufferSubData(t.UNIFORM_BUFFER,N+q,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):ArrayBuffer.isView(W)?R.__data.set(new W.constructor(W.buffer,W.byteOffset,R.__data.length)):(W.toArray(R.__data,q),q+=H.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,N,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,v,E,A){const M=g.value,C=v+"_"+E;if(A[C]===void 0)return typeof M=="number"||typeof M=="boolean"?A[C]=M:ArrayBuffer.isView(M)?A[C]=M.slice():A[C]=M.clone(),!0;{const S=A[C];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return A[C]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function m(g){const v=g.uniforms;let E=0;const A=16;for(let C=0,S=v.length;C<S;C++){const L=Array.isArray(v[C])?v[C]:[v[C]];for(let w=0,R=L.length;w<R;w++){const N=L[w],B=Array.isArray(N.value)?N.value:[N.value];for(let q=0,F=B.length;q<F;q++){const W=B[q],H=y(W),V=E%A,Z=V%H.boundary,b=V+Z;E+=Z,b!==0&&A-b<H.storage&&(E+=A-b),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=E,E+=H.storage}}}const M=E%A;return M>0&&(E+=A-M),g.__size=E,g.__cache={},this}function y(g){const v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=48,v.storage=48):g.isMatrix4?(v.boundary=64,v.storage=64):g.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(v.boundary=16,v.storage=g.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",g),v}function x(g){const v=g.target;v.removeEventListener("dispose",x);const E=s.indexOf(v.__bindingPointIndex);s.splice(E,1),t.deleteBuffer(r[v.id]),delete r[v.id],delete o[v.id]}function p(){for(const g in r)t.deleteBuffer(r[g]);s=[],r={},o={}}return{bind:l,update:u,dispose:p}}const YD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function KD(){return yi===null&&(yi=new z3(YD,16,16,go,nr),yi.name="DFG_LUT",yi.minFilter=dn,yi.magFilter=dn,yi.wrapS=$i,yi.wrapT=$i,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class ZD{constructor(e={}){const{canvas:n=x3(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Zn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;const y=h,x=new Set([fm,cm,um]),p=new Set([Zn,ki,Ca,Ra,am,lm]),g=new Uint32Array(4),v=new Int32Array(4),E=new k;let A=null,M=null;const C=[],S=[];let L=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let R=!1,N=null;this._outputColorSpace=jn;let B=0,q=0,F=null,W=-1,H=null;const V=new Ot,Z=new Ot;let b=null;const oe=new at(0);let fe=0,D=n.width,Fe=n.height,Le=1,J=null,he=null;const le=new Ot(0,0,D,Fe),Ce=new Ot(0,0,D,Fe);let De=!1;const ke=new DS;let vt=!1,$e=!1;const ot=new Vt,ht=new k,Ge=new Ot,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function pn(){return F===null?Le:1}let O=i;function Lt(T,z){return n.getContext(T,z)}try{const T={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${om}`),n.addEventListener("webglcontextlost",re,!1),n.addEventListener("webglcontextrestored",be,!1),n.addEventListener("webglcontextcreationerror",He,!1),O===null){const z="webgl2";if(O=Lt(z,T),O===null)throw Lt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw et("WebGLRenderer: "+T.message),T}let Ye,ut,ge,Tt,P,_,I,G,Q,ie,ne,K,ee,me,ye,ue,ce,Ue,Pe,Xe,U,de,te;function Se(){Ye=new Kk(O),Ye.init(),U=new HD(O,Ye),ut=new Vk(O,Ye,e,U),ge=new BD(O,Ye),ut.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),Tt=new Jk(O),P=new TD,_=new zD(O,Ye,ge,P,ut,U,Tt),I=new Yk(w),G=new iP(O),de=new zk(O,G),Q=new Zk(O,G,Tt,de),ie=new tI(O,Q,G,de,Tt),Ue=new eI(O,ut,_),ye=new Gk(P),ne=new wD(w,I,Ye,ut,de,ye),K=new qD(w,P),ee=new AD,me=new ID(Ye),ce=new Bk(w,I,ge,ie,m,l),ue=new OD(w,ie,ut),te=new $D(O,Tt,ut,ge),Pe=new Hk(O,Ye,Tt),Xe=new Qk(O,Ye,Tt),Tt.programs=ne.programs,w.capabilities=ut,w.extensions=Ye,w.properties=P,w.renderLists=ee,w.shadowMap=ue,w.state=ge,w.info=Tt}Se(),y!==Zn&&(L=new iI(y,n.width,n.height,r,o));const pe=new XD(w,O);this.xr=pe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=Ye.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ye.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(T){T!==void 0&&(Le=T,this.setSize(D,Fe,!1))},this.getSize=function(T){return T.set(D,Fe)},this.setSize=function(T,z,Y=!0){if(pe.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,Fe=z,n.width=Math.floor(T*Le),n.height=Math.floor(z*Le),Y===!0&&(n.style.width=T+"px",n.style.height=z+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(D*Le,Fe*Le).floor()},this.setDrawingBufferSize=function(T,z,Y){D=T,Fe=z,Le=Y,n.width=Math.floor(T*Y),n.height=Math.floor(z*Y),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(y===Zn){et("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Ne("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(V)},this.getViewport=function(T){return T.copy(le)},this.setViewport=function(T,z,Y,X){T.isVector4?le.set(T.x,T.y,T.z,T.w):le.set(T,z,Y,X),ge.viewport(V.copy(le).multiplyScalar(Le).round())},this.getScissor=function(T){return T.copy(Ce)},this.setScissor=function(T,z,Y,X){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,z,Y,X),ge.scissor(Z.copy(Ce).multiplyScalar(Le).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(T){ge.setScissorTest(De=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){he=T},this.getClearColor=function(T){return T.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,Y=!0){let X=0;if(T){let j=!1;if(F!==null){const _e=F.texture.format;j=x.has(_e)}if(j){const _e=F.texture.type,Ee=p.has(_e),ve=ce.getClearColor(),Te=ce.getClearAlpha(),Ae=ve.r,Ve=ve.g,je=ve.b;Ee?(g[0]=Ae,g[1]=Ve,g[2]=je,g[3]=Te,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Ae,v[1]=Ve,v[2]=je,v[3]=Te,O.clearBufferiv(O.COLOR,0,v))}else X|=O.COLOR_BUFFER_BIT}z&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){n.removeEventListener("webglcontextlost",re,!1),n.removeEventListener("webglcontextrestored",be,!1),n.removeEventListener("webglcontextcreationerror",He,!1),ce.dispose(),ee.dispose(),me.dispose(),P.dispose(),I.dispose(),ie.dispose(),de.dispose(),te.dispose(),ne.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Mm),pe.removeEventListener("sessionend",Em),Vr.stop()};function re(T){T.preventDefault(),G0("WebGLRenderer: Context Lost."),R=!0}function be(){G0("WebGLRenderer: Context Restored."),R=!1;const T=Tt.autoReset,z=ue.enabled,Y=ue.autoUpdate,X=ue.needsUpdate,j=ue.type;Se(),Tt.autoReset=T,ue.enabled=z,ue.autoUpdate=Y,ue.needsUpdate=X,ue.type=j}function He(T){et("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Dt(T){const z=T.target;z.removeEventListener("dispose",Dt),ct(z)}function ct(T){Ui(T),P.remove(T)}function Ui(T){const z=P.get(T).programs;z!==void 0&&(z.forEach(function(Y){ne.releaseProgram(Y)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,Y,X,j,_e){z===null&&(z=Pt);const Ee=j.isMesh&&j.matrixWorld.determinant()<0,ve=KS(T,z,Y,X,j);ge.setMaterial(X,Ee);let Te=Y.index,Ae=1;if(X.wireframe===!0){if(Te=Q.getWireframeAttribute(Y),Te===void 0)return;Ae=2}const Ve=Y.drawRange,je=Y.attributes.position;let Re=Ve.start*Ae,ft=(Ve.start+Ve.count)*Ae;_e!==null&&(Re=Math.max(Re,_e.start*Ae),ft=Math.min(ft,(_e.start+_e.count)*Ae)),Te!==null?(Re=Math.max(Re,0),ft=Math.min(ft,Te.count)):je!=null&&(Re=Math.max(Re,0),ft=Math.min(ft,je.count));const Nt=ft-Re;if(Nt<0||Nt===1/0)return;de.setup(j,X,ve,Y,Te);let kt,pt=Pe;if(Te!==null&&(kt=G.get(Te),pt=Xe,pt.setIndex(kt)),j.isMesh)X.wireframe===!0?(ge.setLineWidth(X.wireframeLinewidth*pn()),pt.setMode(O.LINES)):pt.setMode(O.TRIANGLES);else if(j.isLine){let on=X.linewidth;on===void 0&&(on=1),ge.setLineWidth(on*pn()),j.isLineSegments?pt.setMode(O.LINES):j.isLineLoop?pt.setMode(O.LINE_LOOP):pt.setMode(O.LINE_STRIP)}else j.isPoints?pt.setMode(O.POINTS):j.isSprite&&pt.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))pt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const on=j._multiDrawStarts,Me=j._multiDrawCounts,kn=j._multiDrawCount,Je=Te?G.get(Te).bytesPerElement:1,Gn=P.get(X).currentProgram.getUniforms();for(let xi=0;xi<kn;xi++)Gn.setValue(O,"_gl_DrawID",xi),pt.render(on[xi]/Je,Me[xi])}else if(j.isInstancedMesh)pt.renderInstances(Re,Nt,j.count);else if(Y.isInstancedBufferGeometry){const on=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Me=Math.min(Y.instanceCount,on);pt.renderInstances(Re,Nt,Me)}else pt.render(Re,Nt)};function gi(T,z,Y){T.transparent===!0&&T.side===Xi&&T.forceSinglePass===!1?(T.side=Cn,T.needsUpdate=!0,Xa(T,z,Y),T.side=Ur,T.needsUpdate=!0,Xa(T,z,Y),T.side=Xi):Xa(T,z,Y)}this.compile=function(T,z,Y=null){Y===null&&(Y=T),M=me.get(Y),M.init(z),S.push(M),Y.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),T!==Y&&T.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights();const X=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const _e=j.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){const ve=_e[Ee];gi(ve,Y,j),X.add(ve)}else gi(_e,Y,j),X.add(_e)}),M=S.pop(),X},this.compileAsync=function(T,z,Y=null){const X=this.compile(T,z,Y);return new Promise(j=>{function _e(){if(X.forEach(function(Ee){P.get(Ee).currentProgram.isReady()&&X.delete(Ee)}),X.size===0){j(T);return}setTimeout(_e,10)}Ye.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let _c=null;function $S(T){_c&&_c(T)}function Mm(){Vr.stop()}function Em(){Vr.start()}const Vr=new zS;Vr.setAnimationLoop($S),typeof self<"u"&&Vr.setContext(self),this.setAnimationLoop=function(T){_c=T,pe.setAnimationLoop(T),T===null?Vr.stop():Vr.start()},pe.addEventListener("sessionstart",Mm),pe.addEventListener("sessionend",Em),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(T,z);const Y=pe.enabled===!0&&pe.isPresenting===!0,X=L!==null&&(F===null||Y)&&L.begin(w,F);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(z),z=pe.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,z,F),M=me.get(T,S.length),M.init(z),M.state.textureUnits=_.getTextureUnits(),S.push(M),ot.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ke.setFromProjectionMatrix(ot,bi,z.reversedDepth),$e=this.localClippingEnabled,vt=ye.init(this.clippingPlanes,$e),A=ee.get(T,C.length),A.init(),C.push(A),pe.enabled===!0&&pe.isPresenting===!0){const Ee=w.xr.getDepthSensingMesh();Ee!==null&&yc(Ee,z,-1/0,w.sortObjects)}yc(T,z,0,w.sortObjects),A.finish(),w.sortObjects===!0&&A.sort(J,he),_t=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,_t&&ce.addToRenderList(A,T),this.info.render.frame++,vt===!0&&ye.beginShadows();const j=M.state.shadowsArray;if(ue.render(j,T,z),vt===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),(X&&L.hasRenderPass())===!1){const Ee=A.opaque,ve=A.transmissive;if(M.setupLights(),z.isArrayCamera){const Te=z.cameras;if(ve.length>0)for(let Ae=0,Ve=Te.length;Ae<Ve;Ae++){const je=Te[Ae];Tm(Ee,ve,T,je)}_t&&ce.render(T);for(let Ae=0,Ve=Te.length;Ae<Ve;Ae++){const je=Te[Ae];wm(A,T,je,je.viewport)}}else ve.length>0&&Tm(Ee,ve,T,z),_t&&ce.render(T),wm(A,T,z)}F!==null&&q===0&&(_.updateMultisampleRenderTarget(F),_.updateRenderTargetMipmap(F)),X&&L.end(w),T.isScene===!0&&T.onAfterRender(w,T,z),de.resetDefaultState(),W=-1,H=null,S.pop(),S.length>0?(M=S[S.length-1],_.setTextureUnits(M.state.textureUnits),vt===!0&&ye.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,C.pop(),C.length>0?A=C[C.length-1]:A=null,N!==null&&N.renderEnd()};function yc(T,z,Y,X){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLightProbeGrid)M.pushLightProbeGrid(T);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ke.intersectsSprite(T)){X&&Ge.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ot);const Ee=ie.update(T),ve=T.material;ve.visible&&A.push(T,Ee,ve,Y,Ge.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ke.intersectsObject(T))){const Ee=ie.update(T),ve=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ge.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ge.copy(Ee.boundingSphere.center)),Ge.applyMatrix4(T.matrixWorld).applyMatrix4(ot)),Array.isArray(ve)){const Te=Ee.groups;for(let Ae=0,Ve=Te.length;Ae<Ve;Ae++){const je=Te[Ae],Re=ve[je.materialIndex];Re&&Re.visible&&A.push(T,Ee,Re,Y,Ge.z,je)}}else ve.visible&&A.push(T,Ee,ve,Y,Ge.z,null)}}const _e=T.children;for(let Ee=0,ve=_e.length;Ee<ve;Ee++)yc(_e[Ee],z,Y,X)}function wm(T,z,Y,X){const{opaque:j,transmissive:_e,transparent:Ee}=T;M.setupLightsView(Y),vt===!0&&ye.setGlobalState(w.clippingPlanes,Y),X&&ge.viewport(V.copy(X)),j.length>0&&Wa(j,z,Y),_e.length>0&&Wa(_e,z,Y),Ee.length>0&&Wa(Ee,z,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Tm(T,z,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){const Re=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new Pi(1,1,{generateMipmaps:!0,type:Re?nr:Zn,minFilter:io,samples:Math.max(4,ut.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const _e=M.state.transmissionRenderTarget[X.id],Ee=X.viewport||V;_e.setSize(Ee.z*w.transmissionResolutionScale,Ee.w*w.transmissionResolutionScale);const ve=w.getRenderTarget(),Te=w.getActiveCubeFace(),Ae=w.getActiveMipmapLevel();w.setRenderTarget(_e),w.getClearColor(oe),fe=w.getClearAlpha(),fe<1&&w.setClearColor(16777215,.5),w.clear(),_t&&ce.render(Y);const Ve=w.toneMapping;w.toneMapping=Ri;const je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),vt===!0&&ye.setGlobalState(w.clippingPlanes,X),Wa(T,Y,X),_.updateMultisampleRenderTarget(_e),_.updateRenderTargetMipmap(_e),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ft=0,Nt=z.length;ft<Nt;ft++){const kt=z[ft],{object:pt,geometry:on,material:Me,group:kn}=kt;if(Me.side===Xi&&pt.layers.test(X.layers)){const Je=Me.side;Me.side=Cn,Me.needsUpdate=!0,bm(pt,Y,X,on,Me,kn),Me.side=Je,Me.needsUpdate=!0,Re=!0}}Re===!0&&(_.updateMultisampleRenderTarget(_e),_.updateRenderTargetMipmap(_e))}w.setRenderTarget(ve,Te,Ae),w.setClearColor(oe,fe),je!==void 0&&(X.viewport=je),w.toneMapping=Ve}function Wa(T,z,Y){const X=z.isScene===!0?z.overrideMaterial:null;for(let j=0,_e=T.length;j<_e;j++){const Ee=T[j],{object:ve,geometry:Te,group:Ae}=Ee;let Ve=Ee.material;Ve.allowOverride===!0&&X!==null&&(Ve=X),ve.layers.test(Y.layers)&&bm(ve,z,Y,Te,Ve,Ae)}}function bm(T,z,Y,X,j,_e){T.onBeforeRender(w,z,Y,X,j,_e),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(w,z,Y,X,T,_e),j.transparent===!0&&j.side===Xi&&j.forceSinglePass===!1?(j.side=Cn,j.needsUpdate=!0,w.renderBufferDirect(Y,z,X,j,T,_e),j.side=Ur,j.needsUpdate=!0,w.renderBufferDirect(Y,z,X,j,T,_e),j.side=Xi):w.renderBufferDirect(Y,z,X,j,T,_e),T.onAfterRender(w,z,Y,X,j,_e)}function Xa(T,z,Y){z.isScene!==!0&&(z=Pt);const X=P.get(T),j=M.state.lights,_e=M.state.shadowsArray,Ee=j.state.version,ve=ne.getParameters(T,j.state,_e,z,Y,M.state.lightProbeGridArray),Te=ne.getProgramCacheKey(ve);let Ae=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;const Ve=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=I.get(T.envMap||X.environment,Ve),X.envMapRotation=X.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",Dt),Ae=new Map,X.programs=Ae);let je=Ae.get(Te);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===Ee)return Cm(T,ve),je}else ve.uniforms=ne.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,Y,ve),T.onBeforeCompile(ve,w),je=ne.acquireProgram(ve,Te),Ae.set(Te,je),X.uniforms=ve.uniforms;const Re=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=ye.uniform),Cm(T,ve),X.needsLights=QS(T),X.lightsStateVersion=Ee,X.needsLights&&(Re.ambientLightColor.value=j.state.ambient,Re.lightProbe.value=j.state.probe,Re.directionalLights.value=j.state.directional,Re.directionalLightShadows.value=j.state.directionalShadow,Re.spotLights.value=j.state.spot,Re.spotLightShadows.value=j.state.spotShadow,Re.rectAreaLights.value=j.state.rectArea,Re.ltc_1.value=j.state.rectAreaLTC1,Re.ltc_2.value=j.state.rectAreaLTC2,Re.pointLights.value=j.state.point,Re.pointLightShadows.value=j.state.pointShadow,Re.hemisphereLights.value=j.state.hemi,Re.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Re.spotLightMatrix.value=j.state.spotLightMatrix,Re.spotLightMap.value=j.state.spotLightMap,Re.pointShadowMatrix.value=j.state.pointShadowMatrix),X.lightProbeGrid=M.state.lightProbeGridArray.length>0,X.currentProgram=je,X.uniformsList=null,je}function Am(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=ru.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Cm(T,z){const Y=P.get(T);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function YS(T,z){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;E.setFromMatrixPosition(z.matrixWorld);for(let Y=0,X=T.length;Y<X;Y++){const j=T[Y];if(j.texture!==null&&j.boundingBox.containsPoint(E))return j}return null}function KS(T,z,Y,X,j){z.isScene!==!0&&(z=Pt),_.resetTextureUnits();const _e=z.fog,Ee=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,ve=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ze.workingColorSpace,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ae=I.get(X.envMap||Ee,Te),Ve=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,je=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!Y.morphAttributes.position,ft=!!Y.morphAttributes.normal,Nt=!!Y.morphAttributes.color;let kt=Ri;X.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(kt=w.toneMapping);const pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,on=pt!==void 0?pt.length:0,Me=P.get(X),kn=M.state.lights;if(vt===!0&&($e===!0||T!==H)){const yt=T===H&&X.id===W;ye.setState(X,T,yt)}let Je=!1;X.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==kn.state.version||Me.outputColorSpace!==ve||j.isBatchedMesh&&Me.batching===!1||!j.isBatchedMesh&&Me.batching===!0||j.isBatchedMesh&&Me.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Me.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Me.instancing===!1||!j.isInstancedMesh&&Me.instancing===!0||j.isSkinnedMesh&&Me.skinning===!1||!j.isSkinnedMesh&&Me.skinning===!0||j.isInstancedMesh&&Me.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Me.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Me.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Me.instancingMorph===!1&&j.morphTexture!==null||Me.envMap!==Ae||X.fog===!0&&Me.fog!==_e||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==ye.numPlanes||Me.numIntersection!==ye.numIntersection)||Me.vertexAlphas!==Ve||Me.vertexTangents!==je||Me.morphTargets!==Re||Me.morphNormals!==ft||Me.morphColors!==Nt||Me.toneMapping!==kt||Me.morphTargetsCount!==on||!!Me.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Je=!0):(Je=!0,Me.__version=X.version);let Gn=Me.currentProgram;Je===!0&&(Gn=Xa(X,z,j),N&&X.isNodeMaterial&&N.onUpdateProgram(X,Gn,Me));let xi=!1,ar=!1,Mo=!1;const mt=Gn.getUniforms(),Ft=Me.uniforms;if(ge.useProgram(Gn.program)&&(xi=!0,ar=!0,Mo=!0),X.id!==W&&(W=X.id,ar=!0),Me.needsLights){const yt=YS(M.state.lightProbeGridArray,j);Me.lightProbeGrid!==yt&&(Me.lightProbeGrid=yt,ar=!0)}if(xi||H!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(O,"projectionMatrix",T.projectionMatrix),mt.setValue(O,"viewMatrix",T.matrixWorldInverse);const ur=mt.map.cameraPosition;ur!==void 0&&ur.setValue(O,ht.setFromMatrixPosition(T.matrixWorld)),ut.logarithmicDepthBuffer&&mt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&mt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),H!==T&&(H=T,ar=!0,Mo=!0)}if(Me.needsLights&&(kn.state.directionalShadowMap.length>0&&mt.setValue(O,"directionalShadowMap",kn.state.directionalShadowMap,_),kn.state.spotShadowMap.length>0&&mt.setValue(O,"spotShadowMap",kn.state.spotShadowMap,_),kn.state.pointShadowMap.length>0&&mt.setValue(O,"pointShadowMap",kn.state.pointShadowMap,_)),j.isSkinnedMesh){mt.setOptional(O,j,"bindMatrix"),mt.setOptional(O,j,"bindMatrixInverse");const yt=j.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),mt.setValue(O,"boneTexture",yt.boneTexture,_))}j.isBatchedMesh&&(mt.setOptional(O,j,"batchingTexture"),mt.setValue(O,"batchingTexture",j._matricesTexture,_),mt.setOptional(O,j,"batchingIdTexture"),mt.setValue(O,"batchingIdTexture",j._indirectTexture,_),mt.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&mt.setValue(O,"batchingColorTexture",j._colorsTexture,_));const lr=Y.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&Ue.update(j,Y,Gn),(ar||Me.receiveShadow!==j.receiveShadow)&&(Me.receiveShadow=j.receiveShadow,mt.setValue(O,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(Ft.envMapIntensity.value=z.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=KD()),ar){if(mt.setValue(O,"toneMappingExposure",w.toneMappingExposure),Me.needsLights&&ZS(Ft,Mo),_e&&X.fog===!0&&K.refreshFogUniforms(Ft,_e),K.refreshMaterialUniforms(Ft,X,Le,Fe,M.state.transmissionRenderTarget[T.id]),Me.needsLights&&Me.lightProbeGrid){const yt=Me.lightProbeGrid;Ft.probesSH.value=yt.texture,Ft.probesMin.value.copy(yt.boundingBox.min),Ft.probesMax.value.copy(yt.boundingBox.max),Ft.probesResolution.value.copy(yt.resolution)}ru.upload(O,Am(Me),Ft,_)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ru.upload(O,Am(Me),Ft,_),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&mt.setValue(O,"center",j.center),mt.setValue(O,"modelViewMatrix",j.modelViewMatrix),mt.setValue(O,"normalMatrix",j.normalMatrix),mt.setValue(O,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){const yt=X.uniformsGroups;for(let ur=0,Eo=yt.length;ur<Eo;ur++){const Rm=yt[ur];te.update(Rm,Gn),te.bind(Rm,Gn)}}return Gn}function ZS(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function QS(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,z,Y){const X=P.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),P.get(T.texture).__webglTexture=z,P.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){const Y=P.get(T);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};const JS=O.createFramebuffer();this.setRenderTarget=function(T,z=0,Y=0){F=T,B=z,q=Y;let X=null,j=!1,_e=!1;if(T){const ve=P.get(T);if(ve.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(O.FRAMEBUFFER,ve.__webglFramebuffer),V.copy(T.viewport),Z.copy(T.scissor),b=T.scissorTest,ge.viewport(V),ge.scissor(Z),ge.setScissorTest(b),W=-1;return}else if(ve.__webglFramebuffer===void 0)_.setupRenderTarget(T);else if(ve.__hasExternalTextures)_.rebindTextures(T,P.get(T.texture).__webglTexture,P.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ve=T.depthTexture;if(ve.__boundDepthTexture!==Ve){if(Ve!==null&&P.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_.setupDepthRenderbuffer(T)}}const Te=T.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(_e=!0);const Ae=P.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ae[z])?X=Ae[z][Y]:X=Ae[z],j=!0):T.samples>0&&_.useMultisampledRTT(T)===!1?X=P.get(T).__webglMultisampledFramebuffer:Array.isArray(Ae)?X=Ae[Y]:X=Ae,V.copy(T.viewport),Z.copy(T.scissor),b=T.scissorTest}else V.copy(le).multiplyScalar(Le).floor(),Z.copy(Ce).multiplyScalar(Le).floor(),b=De;if(Y!==0&&(X=JS),ge.bindFramebuffer(O.FRAMEBUFFER,X)&&ge.drawBuffers(T,X),ge.viewport(V),ge.scissor(Z),ge.setScissorTest(b),j){const ve=P.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,Y)}else if(_e){const ve=z;for(let Te=0;Te<T.textures.length;Te++){const Ae=P.get(T.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Ae.__webglTexture,Y,ve)}}else if(T!==null&&Y!==0){const ve=P.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,Y)}W=-1},this.readRenderTargetPixels=function(T,z,Y,X,j,_e,Ee,ve=0){if(!(T&&T.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=P.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee]),Te){ge.bindFramebuffer(O.FRAMEBUFFER,Te);try{const Ae=T.textures[ve],Ve=Ae.format,je=Ae.type;if(T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve),!ut.textureFormatReadable(Ve)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(je)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-X&&Y>=0&&Y<=T.height-j&&O.readPixels(z,Y,X,j,U.convert(Ve),U.convert(je),_e)}finally{const Ae=F!==null?P.get(F).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,z,Y,X,j,_e,Ee,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=P.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee]),Te)if(z>=0&&z<=T.width-X&&Y>=0&&Y<=T.height-j){ge.bindFramebuffer(O.FRAMEBUFFER,Te);const Ae=T.textures[ve],Ve=Ae.format,je=Ae.type;if(T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve),!ut.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Re),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(z,Y,X,j,U.convert(Ve),U.convert(je),0);const ft=F!==null?P.get(F).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,ft);const Nt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await v3(O,Nt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Re),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.deleteBuffer(Re),O.deleteSync(Nt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,Y=0){const X=Math.pow(2,-Y),j=Math.floor(T.image.width*X),_e=Math.floor(T.image.height*X),Ee=z!==null?z.x:0,ve=z!==null?z.y:0;_.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Ee,ve,j,_e),ge.unbindTexture()};const e1=O.createFramebuffer(),t1=O.createFramebuffer();this.copyTextureToTexture=function(T,z,Y=null,X=null,j=0,_e=0){let Ee,ve,Te,Ae,Ve,je,Re,ft,Nt;const kt=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(Y!==null)Ee=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Ae=Y.min.x,Ve=Y.min.y,je=Y.isBox3?Y.min.z:0;else{const Ft=Math.pow(2,-j);Ee=Math.floor(kt.width*Ft),ve=Math.floor(kt.height*Ft),T.isDataArrayTexture?Te=kt.depth:T.isData3DTexture?Te=Math.floor(kt.depth*Ft):Te=1,Ae=0,Ve=0,je=0}X!==null?(Re=X.x,ft=X.y,Nt=X.z):(Re=0,ft=0,Nt=0);const pt=U.convert(z.format),on=U.convert(z.type);let Me;z.isData3DTexture?(_.setTexture3D(z,0),Me=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(_.setTexture2DArray(z,0),Me=O.TEXTURE_2D_ARRAY):(_.setTexture2D(z,0),Me=O.TEXTURE_2D),ge.activeTexture(O.TEXTURE0),ge.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),ge.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ge.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);const kn=ge.getParameter(O.UNPACK_ROW_LENGTH),Je=ge.getParameter(O.UNPACK_IMAGE_HEIGHT),Gn=ge.getParameter(O.UNPACK_SKIP_PIXELS),xi=ge.getParameter(O.UNPACK_SKIP_ROWS),ar=ge.getParameter(O.UNPACK_SKIP_IMAGES);ge.pixelStorei(O.UNPACK_ROW_LENGTH,kt.width),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,kt.height),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Ae),ge.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,je);const Mo=T.isDataArrayTexture||T.isData3DTexture,mt=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const Ft=P.get(T),lr=P.get(z),yt=P.get(Ft.__renderTarget),ur=P.get(lr.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,yt.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,ur.__webglFramebuffer);for(let Eo=0;Eo<Te;Eo++)Mo&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,P.get(T).__webglTexture,j,je+Eo),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,P.get(z).__webglTexture,_e,Nt+Eo)),O.blitFramebuffer(Ae,Ve,Ee,ve,Re,ft,Ee,ve,O.DEPTH_BUFFER_BIT,O.NEAREST);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||P.has(T)){const Ft=P.get(T),lr=P.get(z);ge.bindFramebuffer(O.READ_FRAMEBUFFER,e1),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,t1);for(let yt=0;yt<Te;yt++)Mo?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.__webglTexture,j,je+yt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ft.__webglTexture,j),mt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lr.__webglTexture,_e,Nt+yt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lr.__webglTexture,_e),j!==0?O.blitFramebuffer(Ae,Ve,Ee,ve,Re,ft,Ee,ve,O.COLOR_BUFFER_BIT,O.NEAREST):mt?O.copyTexSubImage3D(Me,_e,Re,ft,Nt+yt,Ae,Ve,Ee,ve):O.copyTexSubImage2D(Me,_e,Re,ft,Ae,Ve,Ee,ve);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else mt?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Me,_e,Re,ft,Nt,Ee,ve,Te,pt,on,kt.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Me,_e,Re,ft,Nt,Ee,ve,Te,pt,kt.data):O.texSubImage3D(Me,_e,Re,ft,Nt,Ee,ve,Te,pt,on,kt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,Re,ft,Ee,ve,pt,on,kt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,Re,ft,kt.width,kt.height,pt,kt.data):O.texSubImage2D(O.TEXTURE_2D,_e,Re,ft,Ee,ve,pt,on,kt);ge.pixelStorei(O.UNPACK_ROW_LENGTH,kn),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Je),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Gn),ge.pixelStorei(O.UNPACK_SKIP_ROWS,xi),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,ar),_e===0&&z.generateMipmaps&&O.generateMipmap(Me),ge.unbindTexture()},this.initRenderTarget=function(T){P.get(T).__webglFramebuffer===void 0&&_.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?_.setTextureCube(T,0):T.isData3DTexture?_.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?_.setTexture2DArray(T,0):_.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){B=0,q=0,F=null,ge.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ze._getUnpackColorSpace()}}const Fx={Football:{primaryColor:62206,secondaryColor:5221630,accentColor:65415,nodePalette:[62206,5221630,65415,16741772],buildField:QD,cameraY:30,cameraZ:45,orbitSpeed:.03},Basketball:{primaryColor:16739125,secondaryColor:16752412,accentColor:16760331,nodePalette:[16739125,16752412,16760331,16765286],buildField:JD,cameraY:25,cameraZ:35,orbitSpeed:.04},Cricket:{primaryColor:65415,secondaryColor:448160,accentColor:5221630,nodePalette:[65415,448160,5221630,16765286],buildField:eN,cameraY:35,cameraZ:55,orbitSpeed:.02},Kabaddi:{primaryColor:16741772,secondaryColor:16196997,accentColor:7473591,nodePalette:[16741772,16196997,7473591,5032432],buildField:tN,cameraY:20,cameraZ:35,orbitSpeed:.05},Hockey:{primaryColor:5032432,secondaryColor:4415982,accentColor:3804323,nodePalette:[5032432,4415982,62206,65415],buildField:nN,cameraY:28,cameraZ:42,orbitSpeed:.035},Volleyball:{primaryColor:16765286,secondaryColor:15703296,accentColor:16739125,nodePalette:[16765286,15703296,16739125,62206],buildField:iN,cameraY:20,cameraZ:30,orbitSpeed:.04},Rugby:{primaryColor:448160,secondaryColor:1809066,accentColor:16741772,nodePalette:[448160,1809066,16741772,16765286],buildField:rN,cameraY:32,cameraZ:50,orbitSpeed:.025},Baseball:{primaryColor:16765286,secondaryColor:16752412,accentColor:16739125,nodePalette:[16765286,16752412,65415,5221630],buildField:oN,cameraY:30,cameraZ:40,orbitSpeed:.03}};function tt(t,e,n=.5){const i=new Di({color:e,transparent:!0,opacity:n}),r=new Gt().setFromPoints(t);return new rr(r,i)}function Pa(t,e,n=.4,i=64){const r=[];for(let o=0;o<=i;o++){const s=o/i*Math.PI*2;r.push(new k(Math.cos(s)*t,0,Math.sin(s)*t))}return tt(r,e,n)}function Bn(t,e,n,i,r,o=.5,s=!0){const a=[new k(t,0,e),new k(n,0,e),new k(n,0,i),new k(t,0,i)];return s&&a.push(new k(t,0,e)),tt(a,r,o)}function QD(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Bn(-46/2,-30/2,46/2,30/2,r,.55)),t.add(tt([new k(0,0,-30/2),new k(0,0,30/2)],o,.4)),t.add(Pa(6,o,.4));const a=8,l=14;t.add(Bn(-46/2,-l/2,-46/2+a,l/2,o,.4)),t.add(Bn(46/2-a,-l/2,46/2,l/2,o,.4));const u=new Di({color:s,transparent:!0,opacity:.65}),f=(c,d)=>{const x=[new k(c,0,-3),new k(c+d*2,0,-3),new k(c+d*2,0,3),new k(c,0,3),new k(c,3.5,3),new k(c,3.5,-3),new k(c,0,-3),new k(c,3.5,-3),new k(c+d*2,3.5,-3),new k(c+d*2,0,-3),new k(c+d*2,3.5,-3),new k(c+d*2,3.5,3),new k(c+d*2,0,3),new k(c+d*2,3.5,3),new k(c,3.5,3)],p=new Gt().setFromPoints(x);return new rr(p,u)};t.add(f(-46/2,-1)),t.add(f(46/2,1))}function JD(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Bn(-28/2,-15/2,28/2,15/2,r,.55)),t.add(tt([new k(0,0,-15/2),new k(0,0,15/2)],o,.4)),t.add(Pa(3.6,o,.4));const a=f=>{const c=[];for(let d=0;d<=48;d++){const h=-Math.PI/2+d/48*Math.PI;c.push(new k(f+Math.cos(h)*6.75,0,Math.sin(h)*6.75))}return c.unshift(new k(f,0,-15/2)),c.push(new k(f,0,15/2)),tt(c,s,.4)};t.add(a(-28/2+1.25)),t.add(a(28/2-1.25)),t.add(Bn(-28/2,-2.45,-28/2+5.8,2.45,o,.35)),t.add(Bn(28/2-5.8,-2.45,28/2,2.45,o,.35));const l=new Di({color:s,transparent:!0,opacity:.7}),u=f=>{const c=[];for(let h=0;h<=32;h++){const m=h/32*Math.PI*2;c.push(new k(f+Math.cos(m)*.45,3.05,Math.sin(m)*.45))}const d=new Gt().setFromPoints(c);return new rr(d,l)};t.add(u(-28/2+1.25)),t.add(u(28/2-1.25))}function eN(t,e){const i=e.primaryColor,r=e.secondaryColor,o=e.accentColor,s=[];for(let u=0;u<=128;u++){const f=u/128*Math.PI*2;s.push(new k(Math.cos(f)*22,0,Math.sin(f)*22*.65))}t.add(tt(s,i,.5));const a=[];for(let u=0;u<=64;u++){const f=u/64*Math.PI*2;a.push(new k(Math.cos(f)*22*.45,0,Math.sin(f)*22*.45*.65))}t.add(tt(a,r,.35)),t.add(Bn(-1,-10,1,10,o,.55)),t.add(tt([new k(-2,0,-8.5),new k(2,0,-8.5)],i,.7)),t.add(tt([new k(-2,0,8.5),new k(2,0,8.5)],i,.7));const l=u=>{for(let f=-1;f<=1;f++)t.add(tt([new k(f*.23,0,u),new k(f*.23,.72,u)],o,.9))};l(-9.1),l(9.1)}function tN(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Bn(-13/2,-10/2,13/2,10/2,r,.55)),t.add(tt([new k(-13/2,0,0),new k(13/2,0,0)],s,.65)),t.add(tt([new k(-13/2,0,-10/2+3),new k(13/2,0,-10/2+3)],o,.4)),t.add(tt([new k(-13/2,0,10/2-3),new k(13/2,0,10/2-3)],o,.4));const a=new Di({color:s,transparent:!0,opacity:.5}),l=new Gt().setFromPoints([new k(-13/2,0,-10/2),new k(13/2,0,-10/2)]),u=new Gt().setFromPoints([new k(-13/2,0,10/2),new k(13/2,0,10/2)]);t.add(new rr(l,a)),t.add(new rr(u,a)),t.add(Pa(.5,r,.8,32))}function nN(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Bn(-55/2,-27/2,55/2,27/2,r,.5)),t.add(tt([new k(0,0,-27/2),new k(0,0,27/2)],o,.35));const a=d=>{const h=[];for(let m=0;m<=64;m++){const y=-Math.PI/2+m/64*Math.PI;h.push(new k(d+Math.cos(y)*14.63,0,Math.sin(y)*14.63))}return h.unshift(new k(d,0,-14.63)),h.push(new k(d,0,14.63)),tt(h,s,.45)};t.add(a(-55/2+1)),t.add(a(55/2-1));const l=new Di({color:s,transparent:!0,opacity:.8}),u=d=>{const h=[];for(let y=0;y<=16;y++){const x=y/16*Math.PI*2;h.push(new k(d+Math.cos(x)*.3,0,Math.sin(x)*.3))}const m=new Gt().setFromPoints(h);return new rr(m,l)};t.add(u(-55/2+6.4)),t.add(u(55/2-6.4));const f=new Di({color:s,transparent:!0,opacity:.7}),c=(d,h)=>{const p=[new k(d,0,-1.83),new k(d+h*1.5,0,-1.83),new k(d+h*1.5,2.14,-1.83),new k(d,2.14,-1.83),new k(d,0,-1.83),new k(d,0,1.83),new k(d,2.14,1.83),new k(d,2.14,-1.83),new k(d+h*1.5,2.14,-1.83),new k(d+h*1.5,2.14,1.83),new k(d,2.14,1.83),new k(d,0,1.83)],g=new Gt().setFromPoints(p);return new rr(g,f)};t.add(c(-55/2,-1)),t.add(c(55/2,1))}function iN(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Bn(-18/2,-9/2,18/2,9/2,r,.55)),t.add(tt([new k(-18/2,0,-3),new k(18/2,0,-3)],o,.4)),t.add(tt([new k(-18/2,0,3),new k(18/2,0,3)],o,.4)),new Di({color:s,transparent:!0,opacity:.55});const a=2.43;t.add(tt([new k(-18/2-.5,0,0),new k(-18/2-.5,a,0)],s,.6)),t.add(tt([new k(18/2+.5,0,0),new k(18/2+.5,a,0)],s,.6)),t.add(tt([new k(-18/2-.5,a,0),new k(18/2+.5,a,0)],s,.7));for(let l=-18/2;l<=18/2;l+=1.5)t.add(tt([new k(l,0,0),new k(l,a,0)],s,.2))}function rN(t,e){const r=e.primaryColor,o=e.secondaryColor,s=e.accentColor;t.add(Bn(-70/2,-33/2,70/2,33/2,r,.5)),t.add(Bn(-70/2,-33/2,70/2,-33/2+10,o,.3)),t.add(Bn(-70/2,33/2-10,70/2,33/2,o,.3)),t.add(tt([new k(-70/2,0,-33/2+10),new k(70/2,0,-33/2+10)],s,.55)),t.add(tt([new k(-70/2,0,33/2-10),new k(70/2,0,33/2-10)],s,.55)),t.add(tt([new k(-70/2,0,-33/2+22),new k(70/2,0,-33/2+22)],o,.35)),t.add(tt([new k(-70/2,0,33/2-22),new k(70/2,0,33/2-22)],o,.35)),t.add(tt([new k(-70/2,0,0),new k(70/2,0,0)],o,.4));const a=l=>{t.add(tt([new k(-2.8,0,l),new k(-2.8,8,l)],s,.7)),t.add(tt([new k(2.8,0,l),new k(2.8,8,l)],s,.7)),t.add(tt([new k(-2.8,8*.45,l),new k(2.8,8*.45,l)],s,.65))};a(-33/2),a(33/2)}function oN(t,e){const n=e.primaryColor,i=e.secondaryColor,r=e.accentColor,o=12;t.add(tt([new k(0,0,0),new k(o,0,o),new k(0,0,o*2),new k(-o,0,o),new k(0,0,0)],n,.6));const s=new Di({color:r,transparent:!0,opacity:.85}),a=(c,d)=>{const m=new Gt().setFromPoints([new k(c-.5,0,d-.5),new k(c+.5,0,d-.5),new k(c+.5,0,d+.5),new k(c-.5,0,d+.5),new k(c-.5,0,d-.5)]);return new rr(m,s)};t.add(a(0,0)),t.add(a(o,o)),t.add(a(0,o*2)),t.add(a(-o,o)),t.add(Pa(.9,i,.5,32)),new Qo().position.set(0,0,o);const u=Pa(.9,r,.7,32);u.position.set(0,0,o),t.add(u);const f=[];for(let c=0;c<=64;c++){const d=c/64*Math.PI+Math.PI/4;f.push(new k(Math.cos(d)*30,0,o+Math.sin(d)*30))}t.add(tt(f,i,.35)),t.add(tt([new k(0,0,0),new k(25,0,25)],i,.3)),t.add(tt([new k(0,0,0),new k(-25,0,25)],i,.3))}function Ux({sport:t="Football",inline:e=!1}){const n=rt.useRef(null);return rt.useEffect(()=>{const i=n.current;if(!i)return;for(;i.firstChild;)i.removeChild(i.firstChild);const r=Fx[t]||Fx.Football,o=i.clientWidth||window.innerWidth,s=i.clientHeight||window.innerHeight,a=new D3,l=new Kn(60,o/s,.1,1e3);l.position.set(0,r.cameraY,r.cameraZ),l.lookAt(0,0,0);const u=new ZD({alpha:!0,antialias:!0});u.setSize(o,s),u.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.appendChild(u.domElement),r.buildField(a,r);const f=t==="Kabaddi"||t==="Volleyball"?12:18,c=[],d=[],h=new Qo,y={Football:{x:22,z:14},Basketball:{x:13,z:7},Cricket:{x:18,z:12},Kabaddi:{x:6,z:4.5},Hockey:{x:26,z:12},Volleyball:{x:8,z:4},Rugby:{x:33,z:14},Baseball:{x:14,z:14}}[t]||{x:20,z:12};for(let w=0;w<f;w++){const R=new gm(.45,12,12),N=r.nodePalette[w%r.nodePalette.length],B=new mm({color:N,transparent:!0,opacity:.85}),q=new Ii(R,B);q.position.set((Math.random()-.5)*y.x*2,.5+Math.random()*1.5,(Math.random()-.5)*y.z*2),h.add(q),c.push(q),d.push(new k((Math.random()-.5)*.05,(Math.random()-.5)*.02,(Math.random()-.5)*.05))}a.add(h);const x=new Di({color:16777215,transparent:!0,opacity:.12}),p=12;let g=null,v=0,E=r.cameraY;const A=w=>{const R=w.clientX/window.innerWidth*2-1,N=-(w.clientY/window.innerHeight)*2+1;v=R*12,E=r.cameraY+N*8};window.addEventListener("mousemove",A);let M;const C=new tP,S=()=>{M=requestAnimationFrame(S);const w=C.getElapsedTime();c.forEach((N,B)=>{const q=d[B];N.position.add(q),Math.abs(N.position.x)>y.x&&(q.x*=-1),Math.abs(N.position.z)>y.z&&(q.z*=-1),(N.position.y>3||N.position.y<.3)&&(q.y*=-1),N.position.y+=Math.sin(w+B)*.005}),g&&a.remove(g);const R=[];for(let N=0;N<c.length;N++)for(let B=N+1;B<c.length;B++)c[N].position.distanceTo(c[B].position)<p&&(R.push(c[N].position.clone()),R.push(c[B].position.clone()));if(R.length>0){const N=new Gt().setFromPoints(R);g=new W3(N,x),a.add(g)}l.position.x+=(v-l.position.x)*.05,l.position.y+=(E-l.position.y)*.05,l.lookAt(0,0,0),a.rotation.y=w*r.orbitSpeed,u.render(a,l)};S();const L=()=>{if(!n.current)return;const w=n.current.clientWidth||window.innerWidth,R=n.current.clientHeight||window.innerHeight;l.aspect=w/R,l.updateProjectionMatrix(),u.setSize(w,R)};return window.addEventListener("resize",L),()=>{cancelAnimationFrame(M),window.removeEventListener("mousemove",A),window.removeEventListener("resize",L),a.traverse(w=>{w.geometry&&w.geometry.dispose(),w.material&&(Array.isArray(w.material)?w.material.forEach(R=>R.dispose()):w.material.dispose())}),u.domElement&&u.domElement.parentElement&&u.domElement.parentElement.removeChild(u.domElement),u.dispose()}},[t,e]),$.jsx("div",{ref:n,"data-sport":t,style:e?{position:"relative",width:"100%",height:"100%",minHeight:240,overflow:"hidden",pointerEvents:"none"}:{position:"fixed",top:0,left:0,width:"100vw",height:"100vh",overflow:"hidden",pointerEvents:"none",zIndex:0,transition:"opacity 0.5s ease"}})}function sN(){const[t,e]=rt.useState("idle"),[n,i]=rt.useState([]),[r,o]=rt.useState(""),[s,a]=rt.useState(null),[l,u]=rt.useState(null),[f,c]=rt.useState(null),[d,h]=rt.useState(null),m=rt.useRef(null),y=rt.useCallback(async g=>{e("running"),i([]),o(""),a(null),u(null),c(null),h(null);const v=new AbortController;m.current=v;try{const E=await fetch("/scout/stream",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g),signal:v.signal});if(!E.ok)throw new Error(`Server error: ${E.status}`);const A=E.body.getReader(),M=new TextDecoder;let C="";for(;;){const{done:S,value:L}=await A.read();if(S)break;C+=M.decode(L,{stream:!0});const w=C.split(`
`);C=w.pop();for(const R of w){if(!R.startsWith("data: "))continue;const N=R.slice(6).trim();if(!N)continue;let B;try{B=JSON.parse(N)}catch{continue}B.type==="agent_start"&&i(q=>[...q,{...B,status:"running",startedAt:Date.now()}]),B.type==="agent_done"&&(i(q=>q.map(F=>F.agent===B.agent?{...F,status:"done",result:B.data}:F)),B.agent==="Pattern Analyst"&&u(B.data),B.agent==="HF Validator"&&c(B.data)),B.type==="report_chunk"&&o(q=>q+B.text),B.type==="summary"&&a(B.raw_data),B.type==="done"&&e("done"),B.type==="error"&&(h(B.message),e("error"))}}}catch(E){E.name!=="AbortError"&&(h(E.message),e("error"))}},[]),x=rt.useCallback(()=>{var g;(g=m.current)==null||g.abort(),e("idle")},[]),p=rt.useCallback(()=>{e("idle"),i([]),o(""),a(null),u(null),c(null),h(null)},[]);return{status:t,agents:n,reportText:r,rawData:s,patterns:l,hfScore:f,error:d,startScouting:y,abort:x,reset:p}}function aN(){var g;const{status:t,agents:e,reportText:n,patterns:i,hfScore:r,error:o,startScouting:s,abort:a,reset:l}=sN(),[u,f]=rt.useState(""),[c,d]=rt.useState("report"),[h,m]=rt.useState("Football"),y=v=>{f(v.team_name),d("report"),s(v)},x=t==="running",p=t==="done";return $.jsxs("div",{style:{...Oe.page,position:"relative",overflowX:"hidden"},className:"animate-fade-in",children:[$.jsx(Ux,{sport:h},h),$.jsx("header",{style:Oe.header,children:$.jsxs("div",{style:Oe.headerInner,children:[$.jsxs("div",{style:Oe.logo,children:[$.jsxs("div",{style:Oe.logoImgContainer,children:[$.jsx("img",{src:"./ghost_avatar.png",alt:"CoachGhost Logo",style:Oe.logoImg}),$.jsx("div",{style:Oe.logoGlow})]}),$.jsx("span",{style:Oe.logoText,children:"CoachGhost"}),$.jsx("span",{style:Oe.logoBadge,children:"PRO ANALYTICS v2.5"})]}),$.jsxs("div",{style:Oe.headerRight,children:[$.jsxs("span",{style:Oe.sportPill,children:["3D Arena: ",$.jsx("strong",{style:{color:"var(--accent-cyan)",marginLeft:4},children:h})]}),$.jsxs("span",{style:Oe.poweredBy,children:[$.jsx(ey,{size:12,color:"var(--accent-mint)",style:{marginRight:6}}),"Aurora Core Orchestrator"]})]})]})}),$.jsx("main",{style:{...Oe.main,position:"relative",zIndex:1},children:$.jsxs("div",{style:Oe.grid,className:"cg-grid",children:[$.jsxs("div",{style:Oe.left,children:[$.jsx(qE,{onSubmit:y,isRunning:x,onAbort:a,onSportChange:m}),p&&$.jsxs("button",{onClick:l,style:Oe.newScoutBtn,children:[$.jsx(kE,{size:16})," Start a new scouting run"]}),$.jsxs("div",{style:Oe.stackCard,className:"glass-panel",children:[$.jsxs("p",{style:Oe.stackLabel,children:[$.jsx(UE,{size:11,style:{marginRight:6}}),"ACTIVE INTELLIGENCE STACK"]}),$.jsx("div",{style:Oe.stackList,children:[{name:"Gemini 2.5 Flash",role:"Comprehending match video",color:"var(--accent-mint)"},{name:"Llama 3.3 70B",role:"Tactical analysis",color:"var(--accent-cyan)"},{name:"Llama 3.3 (Streamed)",role:"Scouting report generator",color:"var(--accent-blue)"},{name:"BART-large-MNLI",role:"Actionability validation",color:"var(--accent-pink)"}].map(v=>$.jsxs("div",{style:Oe.stackRow,children:[$.jsx("div",{style:{...Oe.dot,background:v.color,boxShadow:`0 0 6px ${v.color}`}}),$.jsxs("div",{style:Oe.stackMeta,children:[$.jsx("span",{style:Oe.stackName,children:v.name}),$.jsx("span",{style:Oe.stackRole,children:v.role})]})]},v.name))})]})]}),$.jsxs("div",{style:Oe.right,children:[o&&$.jsxs("div",{style:Oe.errorBox,children:[$.jsx("strong",{children:"Orchestration Error:"})," ",o]}),e.length>0&&$.jsx(KE,{agents:e}),$.jsxs("div",{style:Oe.arenaCard,className:"glass-panel",children:[$.jsxs("div",{style:Oe.arenaHeader,children:[$.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[$.jsx("span",{style:Oe.arenaDot}),$.jsx("span",{style:Oe.arenaTitle,children:"3D TACTICAL FIELD"})]}),$.jsx("span",{style:Oe.arenaBadge,children:h})]}),$.jsx("div",{style:Oe.arenaViewport,children:$.jsx(Ux,{sport:h,inline:!0},`inline-${h}`)})]}),t==="idle"&&e.length===0&&$.jsxs("div",{style:Oe.heroContainer,className:"glass-panel cg-hero-grid",children:[$.jsxs("div",{style:Oe.heroLeft,children:[$.jsx("h1",{style:Oe.heroTitle,children:"Unlock Professional Scouting Tactics Instantly"}),$.jsx("p",{style:Oe.heroText,children:"CoachGhost orchestrates multiple cutting-edge AI agents to scan opponent video files, extract structured tactical patterns, and compile complete, locker-room ready scouting reports in under 90 seconds."}),$.jsxs("div",{style:Oe.heroBadges,children:[$.jsxs("span",{style:Oe.heroBadge,children:[$.jsx(Op,{size:12,color:"var(--accent-cyan)"})," Live SSE Stream"]}),$.jsxs("span",{style:Oe.heroBadge,children:[$.jsx(Up,{size:12,color:"var(--accent-mint)"})," Gemini Video AI"]}),$.jsxs("span",{style:Oe.heroBadge,children:[$.jsx(Q_,{size:12,color:"var(--accent-blue)"})," Llama 70B Reasoner"]})]})]}),$.jsxs("div",{style:Oe.heroRight,children:[$.jsx("img",{src:"./scouting_hero.png",alt:"Tactical HUD preview",style:Oe.heroImg}),$.jsx("div",{style:Oe.heroImgOverlay})]})]}),n&&$.jsxs("div",{style:Oe.tabsContainer,className:"glass-panel",children:[$.jsxs("button",{onClick:()=>d("report"),style:{...Oe.tabBtn,...c==="report"?Oe.tabBtnActive:{}},children:[$.jsx(J_,{size:14,style:{marginRight:6}}),"Scouting Report"]}),$.jsxs("button",{onClick:()=>d("insights"),style:{...Oe.tabBtn,...c==="insights"?Oe.tabBtnActive:{},animation:t==="done"&&c!=="insights"?"breathe 3s infinite":"none"},children:[$.jsx(HE,{size:14,style:{marginRight:6}}),"Tactical Insights ",((g=i==null?void 0:i.critical_vulnerabilities)==null?void 0:g.length)>0&&`(${i.critical_vulnerabilities.length})`]})]}),$.jsx(UR,{reportText:n,patterns:i,hfScore:r,teamName:u,status:t,activeTab:c})]})]})}),$.jsx("style",{children:`
        .markdown-body h1 { font-size: 24px; font-weight: 700; color: var(--text); margin: 0 0 20px; border-bottom: 1px solid var(--border); padding-bottom: 8px; }
        .markdown-body h2 { font-size: 18px; font-weight: 600; color: var(--accent-cyan); margin: 28px 0 12px; letter-spacing: 0.01em; display: flex; align-items: center; }
        .markdown-body h3 { font-size: 15px; font-weight: 600; color: var(--accent-blue); margin: 20px 0 8px; }
        .markdown-body p { margin: 0 0 14px; line-height: 1.7; color: var(--text-muted); }
        .markdown-body ul, .markdown-body ol { margin: 0 0 16px 22px; color: var(--text-muted); }
        .markdown-body li { margin-bottom: 6px; line-height: 1.6; }
        .markdown-body strong { color: var(--text); font-weight: 600; }
        .markdown-body hr { border: none; border-top: 1px solid var(--border); margin: 24px 0; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @media (max-width: 960px) {
          .cg-grid { grid-template-columns: 1fr !important; }
          .cg-hero-grid { grid-template-columns: 1fr !important; }
        }
      `})]})}const Oe={page:{minHeight:"100vh",background:"var(--bg)"},header:{borderBottom:"1px solid var(--border)",background:"rgba(7, 11, 19, 0.90)",backdropFilter:"blur(16px)",position:"sticky",top:0,zIndex:100,width:"100%",minHeight:72,display:"flex",alignItems:"center"},headerInner:{width:"100%",maxWidth:1280,margin:"0 auto",padding:"12px 28px",minHeight:72,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:16},logo:{display:"flex",alignItems:"center",gap:14,flexShrink:0},logoImgContainer:{position:"relative",width:44,height:44,flexShrink:0,borderRadius:"50%",padding:2,background:"linear-gradient(135deg, rgba(0, 255, 135, 0.4), rgba(0, 242, 254, 0.2))"},logoImg:{width:"100%",height:"100%",borderRadius:"50%",border:"1.5px solid var(--accent-mint)",objectFit:"cover",zIndex:2,position:"relative",display:"block"},logoGlow:{position:"absolute",top:-2,left:-2,right:-2,bottom:-2,background:"var(--accent-mint)",filter:"blur(8px)",borderRadius:"50%",opacity:.5,animation:"breathe 2.5s infinite ease-in-out",pointerEvents:"none"},logoText:{fontSize:21,fontWeight:700,color:"var(--text)",letterSpacing:"-0.02em",marginLeft:2,whiteSpace:"nowrap",fontFamily:"'Space Grotesk', sans-serif"},logoBadge:{fontSize:9,fontWeight:700,background:"rgba(0, 255, 135, 0.1)",color:"var(--accent-mint)",padding:"4px 8px",borderRadius:6,border:"1px solid rgba(0, 255, 135, 0.25)",letterSpacing:"0.08em",marginLeft:6,whiteSpace:"nowrap"},headerRight:{display:"flex",alignItems:"center",gap:12,flexShrink:0,flexWrap:"wrap"},sportPill:{display:"flex",alignItems:"center",fontSize:11,color:"var(--text-muted)",background:"rgba(0, 242, 254, 0.06)",padding:"5px 12px",borderRadius:100,border:"1px solid rgba(0, 242, 254, 0.25)"},poweredBy:{display:"flex",alignItems:"center",fontSize:11,color:"var(--text-muted)",background:"rgba(255,255,255,0.02)",padding:"5px 12px",borderRadius:100,border:"1px solid var(--border)"},arenaCard:{borderRadius:20,overflow:"hidden",border:"1px solid rgba(0, 242, 254, 0.18)",background:"rgba(7, 11, 19, 0.65)"},arenaHeader:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 20px",borderBottom:"1px solid var(--border)",background:"rgba(255, 255, 255, 0.02)"},arenaDot:{width:8,height:8,borderRadius:"50%",background:"var(--accent-mint)",boxShadow:"0 0 8px var(--accent-mint)"},arenaTitle:{fontSize:11,fontWeight:700,letterSpacing:"0.12em",color:"var(--text-muted)"},arenaBadge:{fontSize:11,fontWeight:700,color:"var(--accent-cyan)",background:"rgba(0, 242, 254, 0.1)",padding:"3px 10px",borderRadius:999,border:"1px solid rgba(0, 242, 254, 0.3)"},arenaViewport:{width:"100%",height:260,position:"relative",background:"radial-gradient(circle at 50% 60%, rgba(0, 242, 254, 0.07), rgba(4, 6, 10, 0.85))"},main:{maxWidth:1280,margin:"0 auto",padding:"40px 24px"},grid:{display:"grid",gridTemplateColumns:"400px 1fr",gap:32,alignItems:"start"},left:{display:"flex",flexDirection:"column",gap:20},right:{display:"flex",flexDirection:"column",gap:20},newScoutBtn:{display:"flex",alignItems:"center",justifyContent:"center",gap:8,background:"rgba(0, 242, 254, 0.06)",border:"1px solid rgba(0, 242, 254, 0.25)",borderRadius:12,padding:"13px 0",color:"var(--accent-cyan)",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s",":hover":{background:"rgba(0, 242, 254, 0.12)",borderColor:"var(--accent-cyan)"}},stackCard:{borderRadius:16,padding:"20px 24px"},stackLabel:{display:"flex",alignItems:"center",fontSize:11,fontWeight:700,letterSpacing:"0.12em",color:"var(--text-muted)",marginBottom:16},stackList:{display:"flex",flexDirection:"column",gap:12},stackRow:{display:"flex",alignItems:"center",gap:12},dot:{width:6,height:6,borderRadius:"50%",flexShrink:0},stackMeta:{display:"flex",flexDirection:"column",gap:2},stackName:{fontSize:13,fontWeight:600,color:"var(--text)"},stackRole:{fontSize:11,color:"var(--text-muted)"},errorBox:{background:"rgba(255, 117, 140, 0.08)",border:"1px solid rgba(255, 117, 140, 0.25)",borderRadius:12,padding:"16px 20px",color:"var(--red)",fontSize:13,boxShadow:"0 0 16px rgba(255, 117, 140, 0.05)"},heroContainer:{display:"grid",gridTemplateColumns:"1.2fr 1fr",borderRadius:20,overflow:"hidden",padding:32,gap:24,minHeight:320,background:"linear-gradient(135deg, rgba(14, 22, 38, 0.5) 0%, rgba(9, 14, 26, 0.3) 100%)"},heroLeft:{display:"flex",flexDirection:"column",justifyContent:"center",gap:16},heroTitle:{fontSize:28,fontWeight:700,lineHeight:1.25,letterSpacing:"-0.02em",background:"linear-gradient(90deg, #e2e8f0 0%, #94a3b8 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},heroText:{fontSize:14,color:"var(--text-muted)",lineHeight:1.7},heroBadges:{display:"flex",flexWrap:"wrap",gap:8,marginTop:8},heroBadge:{display:"flex",alignItems:"center",gap:6,fontSize:11,fontWeight:600,color:"var(--text-muted)",background:"rgba(255,255,255,0.03)",padding:"5px 12px",borderRadius:8,border:"1px solid var(--border)"},heroRight:{position:"relative",borderRadius:14,overflow:"hidden",border:"1.5px solid var(--border-neon-cyan)",boxShadow:"0 0 20px rgba(0, 242, 254, 0.1)"},heroImg:{width:"100%",height:"100%",objectFit:"cover"},heroImgOverlay:{position:"absolute",top:0,left:0,right:0,bottom:0,background:"linear-gradient(0deg, rgba(4, 6, 10, 0.65) 0%, transparent 100%)"},tabsContainer:{display:"flex",padding:6,borderRadius:14,gap:4},tabBtn:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"10px 0",border:"none",background:"none",borderRadius:10,color:"var(--text-muted)",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s"},tabBtnActive:{background:"rgba(0, 242, 254, 0.08)",color:"var(--accent-cyan)",border:"1px solid rgba(0, 242, 254, 0.2)"}};Gf.createRoot(document.getElementById("root")).render($.jsx(x1.StrictMode,{children:$.jsx(aN,{})}));
