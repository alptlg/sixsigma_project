(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const x of document.querySelectorAll('link[rel="modulepreload"]'))_(x);new MutationObserver(x=>{for(const V of x)if(V.type==="childList")for(const D of V.addedNodes)D.tagName==="LINK"&&D.rel==="modulepreload"&&_(D)}).observe(document,{childList:!0,subtree:!0});function o(x){const V={};return x.integrity&&(V.integrity=x.integrity),x.referrerPolicy&&(V.referrerPolicy=x.referrerPolicy),x.crossOrigin==="use-credentials"?V.credentials="include":x.crossOrigin==="anonymous"?V.credentials="omit":V.credentials="same-origin",V}function _(x){if(x.ep)return;x.ep=!0;const V=o(x);fetch(x.href,V)}})();var O1={exports:{}},Mr={},A1={exports:{}},J={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var H5;function h3(){if(H5)return J;H5=1;var u=Symbol.for("react.element"),d=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),_=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),V=Symbol.for("react.provider"),D=Symbol.for("react.context"),E=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),S=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),H=Symbol.iterator;function w(m){return m===null||typeof m!="object"?null:(m=H&&m[H]||m["@@iterator"],typeof m=="function"?m:null)}var F={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},q=Object.assign,Y={};function B(m,Q,X){this.props=m,this.context=Q,this.refs=Y,this.updater=X||F}B.prototype.isReactComponent={},B.prototype.setState=function(m,Q){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,Q,"setState")},B.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function I(){}I.prototype=B.prototype;function xn(m,Q,X){this.props=m,this.context=Q,this.refs=Y,this.updater=X||F}var Qn=xn.prototype=new I;Qn.constructor=xn,q(Qn,B.prototype),Qn.isPureReactComponent=!0;var on=Array.isArray,Vn=Object.prototype.hasOwnProperty,Ln={current:null},zn={key:!0,ref:!0,__self:!0,__source:!0};function bn(m,Q,X){var Z,tn={},rn=null,dn=null;if(Q!=null)for(Z in Q.ref!==void 0&&(dn=Q.ref),Q.key!==void 0&&(rn=""+Q.key),Q)Vn.call(Q,Z)&&!zn.hasOwnProperty(Z)&&(tn[Z]=Q[Z]);var ln=arguments.length-2;if(ln===1)tn.children=X;else if(1<ln){for(var gn=Array(ln),ne=0;ne<ln;ne++)gn[ne]=arguments[ne+2];tn.children=gn}if(m&&m.defaultProps)for(Z in ln=m.defaultProps,ln)tn[Z]===void 0&&(tn[Z]=ln[Z]);return{$$typeof:u,type:m,key:rn,ref:dn,props:tn,_owner:Ln.current}}function K(m,Q){return{$$typeof:u,type:m.type,key:Q,ref:m.ref,props:m.props,_owner:m._owner}}function sn(m){return typeof m=="object"&&m!==null&&m.$$typeof===u}function $(m){var Q={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(X){return Q[X]})}var fn=/\/+/g;function hn(m,Q){return typeof m=="object"&&m!==null&&m.key!=null?$(""+m.key):Q.toString(36)}function Zn(m,Q,X,Z,tn){var rn=typeof m;(rn==="undefined"||rn==="boolean")&&(m=null);var dn=!1;if(m===null)dn=!0;else switch(rn){case"string":case"number":dn=!0;break;case"object":switch(m.$$typeof){case u:case d:dn=!0}}if(dn)return dn=m,tn=tn(dn),m=Z===""?"."+hn(dn,0):Z,on(tn)?(X="",m!=null&&(X=m.replace(fn,"$&/")+"/"),Zn(tn,Q,X,"",function(ne){return ne})):tn!=null&&(sn(tn)&&(tn=K(tn,X+(!tn.key||dn&&dn.key===tn.key?"":(""+tn.key).replace(fn,"$&/")+"/")+m)),Q.push(tn)),1;if(dn=0,Z=Z===""?".":Z+":",on(m))for(var ln=0;ln<m.length;ln++){rn=m[ln];var gn=Z+hn(rn,ln);dn+=Zn(rn,Q,X,gn,tn)}else if(gn=w(m),typeof gn=="function")for(m=gn.call(m),ln=0;!(rn=m.next()).done;)rn=rn.value,gn=Z+hn(rn,ln++),dn+=Zn(rn,Q,X,gn,tn);else if(rn==="object")throw Q=String(m),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return dn}function se(m,Q,X){if(m==null)return m;var Z=[],tn=0;return Zn(m,Z,"","",function(rn){return Q.call(X,rn,tn++)}),Z}function Wn(m){if(m._status===-1){var Q=m._result;Q=Q(),Q.then(function(X){(m._status===0||m._status===-1)&&(m._status=1,m._result=X)},function(X){(m._status===0||m._status===-1)&&(m._status=2,m._result=X)}),m._status===-1&&(m._status=0,m._result=Q)}if(m._status===1)return m._result.default;throw m._result}var Sn={current:null},M={transition:null},W={ReactCurrentDispatcher:Sn,ReactCurrentBatchConfig:M,ReactCurrentOwner:Ln};function b(){throw Error("act(...) is not supported in production builds of React.")}return J.Children={map:se,forEach:function(m,Q,X){se(m,function(){Q.apply(this,arguments)},X)},count:function(m){var Q=0;return se(m,function(){Q++}),Q},toArray:function(m){return se(m,function(Q){return Q})||[]},only:function(m){if(!sn(m))throw Error("React.Children.only expected to receive a single React element child.");return m}},J.Component=B,J.Fragment=o,J.Profiler=x,J.PureComponent=xn,J.StrictMode=_,J.Suspense=z,J.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W,J.act=b,J.cloneElement=function(m,Q,X){if(m==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+m+".");var Z=q({},m.props),tn=m.key,rn=m.ref,dn=m._owner;if(Q!=null){if(Q.ref!==void 0&&(rn=Q.ref,dn=Ln.current),Q.key!==void 0&&(tn=""+Q.key),m.type&&m.type.defaultProps)var ln=m.type.defaultProps;for(gn in Q)Vn.call(Q,gn)&&!zn.hasOwnProperty(gn)&&(Z[gn]=Q[gn]===void 0&&ln!==void 0?ln[gn]:Q[gn])}var gn=arguments.length-2;if(gn===1)Z.children=X;else if(1<gn){ln=Array(gn);for(var ne=0;ne<gn;ne++)ln[ne]=arguments[ne+2];Z.children=ln}return{$$typeof:u,type:m.type,key:tn,ref:rn,props:Z,_owner:dn}},J.createContext=function(m){return m={$$typeof:D,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},m.Provider={$$typeof:V,_context:m},m.Consumer=m},J.createElement=bn,J.createFactory=function(m){var Q=bn.bind(null,m);return Q.type=m,Q},J.createRef=function(){return{current:null}},J.forwardRef=function(m){return{$$typeof:E,render:m}},J.isValidElement=sn,J.lazy=function(m){return{$$typeof:T,_payload:{_status:-1,_result:m},_init:Wn}},J.memo=function(m,Q){return{$$typeof:S,type:m,compare:Q===void 0?null:Q}},J.startTransition=function(m){var Q=M.transition;M.transition={};try{m()}finally{M.transition=Q}},J.unstable_act=b,J.useCallback=function(m,Q){return Sn.current.useCallback(m,Q)},J.useContext=function(m){return Sn.current.useContext(m)},J.useDebugValue=function(){},J.useDeferredValue=function(m){return Sn.current.useDeferredValue(m)},J.useEffect=function(m,Q){return Sn.current.useEffect(m,Q)},J.useId=function(){return Sn.current.useId()},J.useImperativeHandle=function(m,Q,X){return Sn.current.useImperativeHandle(m,Q,X)},J.useInsertionEffect=function(m,Q){return Sn.current.useInsertionEffect(m,Q)},J.useLayoutEffect=function(m,Q){return Sn.current.useLayoutEffect(m,Q)},J.useMemo=function(m,Q){return Sn.current.useMemo(m,Q)},J.useReducer=function(m,Q,X){return Sn.current.useReducer(m,Q,X)},J.useRef=function(m){return Sn.current.useRef(m)},J.useState=function(m){return Sn.current.useState(m)},J.useSyncExternalStore=function(m,Q,X){return Sn.current.useSyncExternalStore(m,Q,X)},J.useTransition=function(){return Sn.current.useTransition()},J.version="18.3.1",J}var G5;function J1(){return G5||(G5=1,A1.exports=h3()),A1.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K5;function m3(){if(K5)return Mr;K5=1;var u=J1(),d=Symbol.for("react.element"),o=Symbol.for("react.fragment"),_=Object.prototype.hasOwnProperty,x=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,V={key:!0,ref:!0,__self:!0,__source:!0};function D(E,z,S){var T,H={},w=null,F=null;S!==void 0&&(w=""+S),z.key!==void 0&&(w=""+z.key),z.ref!==void 0&&(F=z.ref);for(T in z)_.call(z,T)&&!V.hasOwnProperty(T)&&(H[T]=z[T]);if(E&&E.defaultProps)for(T in z=E.defaultProps,z)H[T]===void 0&&(H[T]=z[T]);return{$$typeof:d,type:E,key:w,ref:F,props:H,_owner:x.current}}return Mr.Fragment=o,Mr.jsx=D,Mr.jsxs=D,Mr}var Y5;function p3(){return Y5||(Y5=1,O1.exports=m3()),O1.exports}var i=p3(),nn=J1(),Aa={},B1={exports:{}},Jn={},W1={exports:{}},H1={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X5;function g3(){return X5||(X5=1,(function(u){function d(M,W){var b=M.length;M.push(W);n:for(;0<b;){var m=b-1>>>1,Q=M[m];if(0<x(Q,W))M[m]=W,M[b]=Q,b=m;else break n}}function o(M){return M.length===0?null:M[0]}function _(M){if(M.length===0)return null;var W=M[0],b=M.pop();if(b!==W){M[0]=b;n:for(var m=0,Q=M.length,X=Q>>>1;m<X;){var Z=2*(m+1)-1,tn=M[Z],rn=Z+1,dn=M[rn];if(0>x(tn,b))rn<Q&&0>x(dn,tn)?(M[m]=dn,M[rn]=b,m=rn):(M[m]=tn,M[Z]=b,m=Z);else if(rn<Q&&0>x(dn,b))M[m]=dn,M[rn]=b,m=rn;else break n}}return W}function x(M,W){var b=M.sortIndex-W.sortIndex;return b!==0?b:M.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var V=performance;u.unstable_now=function(){return V.now()}}else{var D=Date,E=D.now();u.unstable_now=function(){return D.now()-E}}var z=[],S=[],T=1,H=null,w=3,F=!1,q=!1,Y=!1,B=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,xn=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Qn(M){for(var W=o(S);W!==null;){if(W.callback===null)_(S);else if(W.startTime<=M)_(S),W.sortIndex=W.expirationTime,d(z,W);else break;W=o(S)}}function on(M){if(Y=!1,Qn(M),!q)if(o(z)!==null)q=!0,Wn(Vn);else{var W=o(S);W!==null&&Sn(on,W.startTime-M)}}function Vn(M,W){q=!1,Y&&(Y=!1,I(bn),bn=-1),F=!0;var b=w;try{for(Qn(W),H=o(z);H!==null&&(!(H.expirationTime>W)||M&&!$());){var m=H.callback;if(typeof m=="function"){H.callback=null,w=H.priorityLevel;var Q=m(H.expirationTime<=W);W=u.unstable_now(),typeof Q=="function"?H.callback=Q:H===o(z)&&_(z),Qn(W)}else _(z);H=o(z)}if(H!==null)var X=!0;else{var Z=o(S);Z!==null&&Sn(on,Z.startTime-W),X=!1}return X}finally{H=null,w=b,F=!1}}var Ln=!1,zn=null,bn=-1,K=5,sn=-1;function $(){return!(u.unstable_now()-sn<K)}function fn(){if(zn!==null){var M=u.unstable_now();sn=M;var W=!0;try{W=zn(!0,M)}finally{W?hn():(Ln=!1,zn=null)}}else Ln=!1}var hn;if(typeof xn=="function")hn=function(){xn(fn)};else if(typeof MessageChannel<"u"){var Zn=new MessageChannel,se=Zn.port2;Zn.port1.onmessage=fn,hn=function(){se.postMessage(null)}}else hn=function(){B(fn,0)};function Wn(M){zn=M,Ln||(Ln=!0,hn())}function Sn(M,W){bn=B(function(){M(u.unstable_now())},W)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(M){M.callback=null},u.unstable_continueExecution=function(){q||F||(q=!0,Wn(Vn))},u.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):K=0<M?Math.floor(1e3/M):5},u.unstable_getCurrentPriorityLevel=function(){return w},u.unstable_getFirstCallbackNode=function(){return o(z)},u.unstable_next=function(M){switch(w){case 1:case 2:case 3:var W=3;break;default:W=w}var b=w;w=W;try{return M()}finally{w=b}},u.unstable_pauseExecution=function(){},u.unstable_requestPaint=function(){},u.unstable_runWithPriority=function(M,W){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var b=w;w=M;try{return W()}finally{w=b}},u.unstable_scheduleCallback=function(M,W,b){var m=u.unstable_now();switch(typeof b=="object"&&b!==null?(b=b.delay,b=typeof b=="number"&&0<b?m+b:m):b=m,M){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=b+Q,M={id:T++,callback:W,priorityLevel:M,startTime:b,expirationTime:Q,sortIndex:-1},b>m?(M.sortIndex=b,d(S,M),o(z)===null&&M===o(S)&&(Y?(I(bn),bn=-1):Y=!0,Sn(on,b-m))):(M.sortIndex=Q,d(z,M),q||F||(q=!0,Wn(Vn))),M},u.unstable_shouldYield=$,u.unstable_wrapCallback=function(M){var W=w;return function(){var b=w;w=W;try{return M.apply(this,arguments)}finally{w=b}}}})(H1)),H1}var J5;function k3(){return J5||(J5=1,W1.exports=g3()),W1.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z5;function x3(){if(Z5)return Jn;Z5=1;var u=J1(),d=k3();function o(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var _=new Set,x={};function V(n,e){D(n,e),D(n+"Capture",e)}function D(n,e){for(x[n]=e,n=0;n<e.length;n++)_.add(e[n])}var E=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),z=Object.prototype.hasOwnProperty,S=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,T={},H={};function w(n){return z.call(H,n)?!0:z.call(T,n)?!1:S.test(n)?H[n]=!0:(T[n]=!0,!1)}function F(n,e,t,r){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function q(n,e,t,r){if(e===null||typeof e>"u"||F(n,e,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Y(n,e,t,r,a,s,l){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=l}var B={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){B[n]=new Y(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];B[e]=new Y(e,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){B[n]=new Y(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){B[n]=new Y(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){B[n]=new Y(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){B[n]=new Y(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){B[n]=new Y(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){B[n]=new Y(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){B[n]=new Y(n,5,!1,n.toLowerCase(),null,!1,!1)});var I=/[\-:]([a-z])/g;function xn(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(I,xn);B[e]=new Y(e,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(I,xn);B[e]=new Y(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(I,xn);B[e]=new Y(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){B[n]=new Y(n,1,!1,n.toLowerCase(),null,!1,!1)}),B.xlinkHref=new Y("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){B[n]=new Y(n,1,!1,n.toLowerCase(),null,!0,!0)});function Qn(n,e,t,r){var a=B.hasOwnProperty(e)?B[e]:null;(a!==null?a.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(q(e,t,a,r)&&(t=null),r||a===null?w(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):a.mustUseProperty?n[a.propertyName]=t===null?a.type===3?!1:"":t:(e=a.attributeName,r=a.attributeNamespace,t===null?n.removeAttribute(e):(a=a.type,t=a===3||a===4&&t===!0?"":""+t,r?n.setAttributeNS(r,e,t):n.setAttribute(e,t))))}var on=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Vn=Symbol.for("react.element"),Ln=Symbol.for("react.portal"),zn=Symbol.for("react.fragment"),bn=Symbol.for("react.strict_mode"),K=Symbol.for("react.profiler"),sn=Symbol.for("react.provider"),$=Symbol.for("react.context"),fn=Symbol.for("react.forward_ref"),hn=Symbol.for("react.suspense"),Zn=Symbol.for("react.suspense_list"),se=Symbol.for("react.memo"),Wn=Symbol.for("react.lazy"),Sn=Symbol.for("react.offscreen"),M=Symbol.iterator;function W(n){return n===null||typeof n!="object"?null:(n=M&&n[M]||n["@@iterator"],typeof n=="function"?n:null)}var b=Object.assign,m;function Q(n){if(m===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);m=e&&e[1]||""}return`
`+m+n}var X=!1;function Z(n,e){if(!n||X)return"";X=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(k){var r=k}Reflect.construct(n,[],e)}else{try{e.call()}catch(k){r=k}n.call(e.prototype)}else{try{throw Error()}catch(k){r=k}n()}}catch(k){if(k&&r&&typeof k.stack=="string"){for(var a=k.stack.split(`
`),s=r.stack.split(`
`),l=a.length-1,f=s.length-1;1<=l&&0<=f&&a[l]!==s[f];)f--;for(;1<=l&&0<=f;l--,f--)if(a[l]!==s[f]){if(l!==1||f!==1)do if(l--,f--,0>f||a[l]!==s[f]){var c=`
`+a[l].replace(" at new "," at ");return n.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",n.displayName)),c}while(1<=l&&0<=f);break}}}finally{X=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Q(n):""}function tn(n){switch(n.tag){case 5:return Q(n.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return n=Z(n.type,!1),n;case 11:return n=Z(n.type.render,!1),n;case 1:return n=Z(n.type,!0),n;default:return""}}function rn(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case zn:return"Fragment";case Ln:return"Portal";case K:return"Profiler";case bn:return"StrictMode";case hn:return"Suspense";case Zn:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case $:return(n.displayName||"Context")+".Consumer";case sn:return(n._context.displayName||"Context")+".Provider";case fn:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case se:return e=n.displayName||null,e!==null?e:rn(n.type)||"Memo";case Wn:e=n._payload,n=n._init;try{return rn(n(e))}catch{}}return null}function dn(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return rn(e);case 8:return e===bn?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ln(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function gn(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ne(n){var e=gn(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),r=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var a=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return a.call(this)},set:function(l){r=""+l,s.call(this,l)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Nr(n){n._valueTracker||(n._valueTracker=ne(n))}function Z1(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),r="";return n&&(r=gn(n)?n.checked?"true":"false":n.value),n=r,n!==t?(e.setValue(n),!0):!1}function br(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Ya(n,e){var t=e.checked;return b({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function nl(n,e){var t=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;t=ln(e.value!=null?e.value:t),n._wrapperState={initialChecked:r,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function el(n,e){e=e.checked,e!=null&&Qn(n,"checked",e,!1)}function Xa(n,e){el(n,e);var t=ln(e.value),r=e.type;if(t!=null)r==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(r==="submit"||r==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Ja(n,e.type,t):e.hasOwnProperty("defaultValue")&&Ja(n,e.type,ln(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function tl(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Ja(n,e,t){(e!=="number"||br(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var At=Array.isArray;function pt(n,e,t,r){if(n=n.options,e){e={};for(var a=0;a<t.length;a++)e["$"+t[a]]=!0;for(t=0;t<n.length;t++)a=e.hasOwnProperty("$"+n[t].value),n[t].selected!==a&&(n[t].selected=a),a&&r&&(n[t].defaultSelected=!0)}else{for(t=""+ln(t),e=null,a=0;a<n.length;a++){if(n[a].value===t){n[a].selected=!0,r&&(n[a].defaultSelected=!0);return}e!==null||n[a].disabled||(e=n[a])}e!==null&&(e.selected=!0)}}function Za(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(o(91));return b({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function rl(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(o(92));if(At(t)){if(1<t.length)throw Error(o(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:ln(t)}}function al(n,e){var t=ln(e.value),r=ln(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),r!=null&&(n.defaultValue=""+r)}function sl(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function ll(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ns(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?ll(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ir,il=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,r,a){MSApp.execUnsafeLocalFunction(function(){return n(e,t,r,a)})}:n})(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Ir=Ir||document.createElement("div"),Ir.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ir.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Bt(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Wt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},k0=["Webkit","ms","Moz","O"];Object.keys(Wt).forEach(function(n){k0.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Wt[e]=Wt[n]})});function ul(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Wt.hasOwnProperty(n)&&Wt[n]?(""+e).trim():e+"px"}function ol(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var r=t.indexOf("--")===0,a=ul(t,e[t],r);t==="float"&&(t="cssFloat"),r?n.setProperty(t,a):n[t]=a}}var x0=b({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function es(n,e){if(e){if(x0[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(o(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(o(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(o(61))}if(e.style!=null&&typeof e.style!="object")throw Error(o(62))}}function ts(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rs=null;function as(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ss=null,gt=null,kt=null;function fl(n){if(n=mr(n)){if(typeof ss!="function")throw Error(o(280));var e=n.stateNode;e&&(e=sa(e),ss(n.stateNode,n.type,e))}}function dl(n){gt?kt?kt.push(n):kt=[n]:gt=n}function cl(){if(gt){var n=gt,e=kt;if(kt=gt=null,fl(n),e)for(n=0;n<e.length;n++)fl(e[n])}}function hl(n,e){return n(e)}function ml(){}var ls=!1;function pl(n,e,t){if(ls)return n(e,t);ls=!0;try{return hl(n,e,t)}finally{ls=!1,(gt!==null||kt!==null)&&(ml(),cl())}}function Ht(n,e){var t=n.stateNode;if(t===null)return null;var r=sa(t);if(r===null)return null;t=r[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(n=n.type,r=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!r;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(o(231,e,typeof t));return t}var is=!1;if(E)try{var Gt={};Object.defineProperty(Gt,"passive",{get:function(){is=!0}}),window.addEventListener("test",Gt,Gt),window.removeEventListener("test",Gt,Gt)}catch{is=!1}function _0(n,e,t,r,a,s,l,f,c){var k=Array.prototype.slice.call(arguments,3);try{e.apply(t,k)}catch(L){this.onError(L)}}var Kt=!1,Pr=null,qr=!1,us=null,y0={onError:function(n){Kt=!0,Pr=n}};function Q0(n,e,t,r,a,s,l,f,c){Kt=!1,Pr=null,_0.apply(y0,arguments)}function L0(n,e,t,r,a,s,l,f,c){if(Q0.apply(this,arguments),Kt){if(Kt){var k=Pr;Kt=!1,Pr=null}else throw Error(o(198));qr||(qr=!0,us=k)}}function tt(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function gl(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function kl(n){if(tt(n)!==n)throw Error(o(188))}function S0(n){var e=n.alternate;if(!e){if(e=tt(n),e===null)throw Error(o(188));return e!==n?null:n}for(var t=n,r=e;;){var a=t.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){t=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===t)return kl(a),n;if(s===r)return kl(a),e;s=s.sibling}throw Error(o(188))}if(t.return!==r.return)t=a,r=s;else{for(var l=!1,f=a.child;f;){if(f===t){l=!0,t=a,r=s;break}if(f===r){l=!0,r=a,t=s;break}f=f.sibling}if(!l){for(f=s.child;f;){if(f===t){l=!0,t=s,r=a;break}if(f===r){l=!0,r=s,t=a;break}f=f.sibling}if(!l)throw Error(o(189))}}if(t.alternate!==r)throw Error(o(190))}if(t.tag!==3)throw Error(o(188));return t.stateNode.current===t?n:e}function xl(n){return n=S0(n),n!==null?_l(n):null}function _l(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=_l(n);if(e!==null)return e;n=n.sibling}return null}var yl=d.unstable_scheduleCallback,Ql=d.unstable_cancelCallback,j0=d.unstable_shouldYield,D0=d.unstable_requestPaint,Dn=d.unstable_now,v0=d.unstable_getCurrentPriorityLevel,os=d.unstable_ImmediatePriority,Ll=d.unstable_UserBlockingPriority,Ur=d.unstable_NormalPriority,V0=d.unstable_LowPriority,Sl=d.unstable_IdlePriority,Rr=null,_e=null;function w0(n){if(_e&&typeof _e.onCommitFiberRoot=="function")try{_e.onCommitFiberRoot(Rr,n,void 0,(n.current.flags&128)===128)}catch{}}var ce=Math.clz32?Math.clz32:z0,M0=Math.log,C0=Math.LN2;function z0(n){return n>>>=0,n===0?32:31-(M0(n)/C0|0)|0}var Fr=64,$r=4194304;function Yt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Or(n,e){var t=n.pendingLanes;if(t===0)return 0;var r=0,a=n.suspendedLanes,s=n.pingedLanes,l=t&268435455;if(l!==0){var f=l&~a;f!==0?r=Yt(f):(s&=l,s!==0&&(r=Yt(s)))}else l=t&~a,l!==0?r=Yt(l):s!==0&&(r=Yt(s));if(r===0)return 0;if(e!==0&&e!==r&&(e&a)===0&&(a=r&-r,s=e&-e,a>=s||a===16&&(s&4194240)!==0))return e;if((r&4)!==0&&(r|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=r;0<e;)t=31-ce(e),a=1<<t,r|=n[t],e&=~a;return r}function E0(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function T0(n,e){for(var t=n.suspendedLanes,r=n.pingedLanes,a=n.expirationTimes,s=n.pendingLanes;0<s;){var l=31-ce(s),f=1<<l,c=a[l];c===-1?((f&t)===0||(f&r)!==0)&&(a[l]=E0(f,e)):c<=e&&(n.expiredLanes|=f),s&=~f}}function fs(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function jl(){var n=Fr;return Fr<<=1,(Fr&4194240)===0&&(Fr=64),n}function ds(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Xt(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-ce(e),n[e]=t}function N0(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var r=n.eventTimes;for(n=n.expirationTimes;0<t;){var a=31-ce(t),s=1<<a;e[a]=0,r[a]=-1,n[a]=-1,t&=~s}}function cs(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var r=31-ce(t),a=1<<r;a&e|n[r]&e&&(n[r]|=e),t&=~a}}var un=0;function Dl(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var vl,hs,Vl,wl,Ml,ms=!1,Ar=[],Te=null,Ne=null,be=null,Jt=new Map,Zt=new Map,Ie=[],b0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Cl(n,e){switch(n){case"focusin":case"focusout":Te=null;break;case"dragenter":case"dragleave":Ne=null;break;case"mouseover":case"mouseout":be=null;break;case"pointerover":case"pointerout":Jt.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zt.delete(e.pointerId)}}function nr(n,e,t,r,a,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:r,nativeEvent:s,targetContainers:[a]},e!==null&&(e=mr(e),e!==null&&hs(e)),n):(n.eventSystemFlags|=r,e=n.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),n)}function I0(n,e,t,r,a){switch(e){case"focusin":return Te=nr(Te,n,e,t,r,a),!0;case"dragenter":return Ne=nr(Ne,n,e,t,r,a),!0;case"mouseover":return be=nr(be,n,e,t,r,a),!0;case"pointerover":var s=a.pointerId;return Jt.set(s,nr(Jt.get(s)||null,n,e,t,r,a)),!0;case"gotpointercapture":return s=a.pointerId,Zt.set(s,nr(Zt.get(s)||null,n,e,t,r,a)),!0}return!1}function zl(n){var e=rt(n.target);if(e!==null){var t=tt(e);if(t!==null){if(e=t.tag,e===13){if(e=gl(t),e!==null){n.blockedOn=e,Ml(n.priority,function(){Vl(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Br(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=gs(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var r=new t.constructor(t.type,t);rs=r,t.target.dispatchEvent(r),rs=null}else return e=mr(t),e!==null&&hs(e),n.blockedOn=t,!1;e.shift()}return!0}function El(n,e,t){Br(n)&&t.delete(e)}function P0(){ms=!1,Te!==null&&Br(Te)&&(Te=null),Ne!==null&&Br(Ne)&&(Ne=null),be!==null&&Br(be)&&(be=null),Jt.forEach(El),Zt.forEach(El)}function er(n,e){n.blockedOn===e&&(n.blockedOn=null,ms||(ms=!0,d.unstable_scheduleCallback(d.unstable_NormalPriority,P0)))}function tr(n){function e(a){return er(a,n)}if(0<Ar.length){er(Ar[0],n);for(var t=1;t<Ar.length;t++){var r=Ar[t];r.blockedOn===n&&(r.blockedOn=null)}}for(Te!==null&&er(Te,n),Ne!==null&&er(Ne,n),be!==null&&er(be,n),Jt.forEach(e),Zt.forEach(e),t=0;t<Ie.length;t++)r=Ie[t],r.blockedOn===n&&(r.blockedOn=null);for(;0<Ie.length&&(t=Ie[0],t.blockedOn===null);)zl(t),t.blockedOn===null&&Ie.shift()}var xt=on.ReactCurrentBatchConfig,Wr=!0;function q0(n,e,t,r){var a=un,s=xt.transition;xt.transition=null;try{un=1,ps(n,e,t,r)}finally{un=a,xt.transition=s}}function U0(n,e,t,r){var a=un,s=xt.transition;xt.transition=null;try{un=4,ps(n,e,t,r)}finally{un=a,xt.transition=s}}function ps(n,e,t,r){if(Wr){var a=gs(n,e,t,r);if(a===null)Ts(n,e,r,Hr,t),Cl(n,r);else if(I0(a,n,e,t,r))r.stopPropagation();else if(Cl(n,r),e&4&&-1<b0.indexOf(n)){for(;a!==null;){var s=mr(a);if(s!==null&&vl(s),s=gs(n,e,t,r),s===null&&Ts(n,e,r,Hr,t),s===a)break;a=s}a!==null&&r.stopPropagation()}else Ts(n,e,r,null,t)}}var Hr=null;function gs(n,e,t,r){if(Hr=null,n=as(r),n=rt(n),n!==null)if(e=tt(n),e===null)n=null;else if(t=e.tag,t===13){if(n=gl(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Hr=n,null}function Tl(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(v0()){case os:return 1;case Ll:return 4;case Ur:case V0:return 16;case Sl:return 536870912;default:return 16}default:return 16}}var Pe=null,ks=null,Gr=null;function Nl(){if(Gr)return Gr;var n,e=ks,t=e.length,r,a="value"in Pe?Pe.value:Pe.textContent,s=a.length;for(n=0;n<t&&e[n]===a[n];n++);var l=t-n;for(r=1;r<=l&&e[t-r]===a[s-r];r++);return Gr=a.slice(n,1<r?1-r:void 0)}function Kr(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Yr(){return!0}function bl(){return!1}function ee(n){function e(t,r,a,s,l){this._reactName=t,this._targetInst=a,this.type=r,this.nativeEvent=s,this.target=l,this.currentTarget=null;for(var f in n)n.hasOwnProperty(f)&&(t=n[f],this[f]=t?t(s):s[f]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Yr:bl,this.isPropagationStopped=bl,this}return b(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Yr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Yr)},persist:function(){},isPersistent:Yr}),e}var _t={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xs=ee(_t),rr=b({},_t,{view:0,detail:0}),R0=ee(rr),_s,ys,ar,Xr=b({},rr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ls,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ar&&(ar&&n.type==="mousemove"?(_s=n.screenX-ar.screenX,ys=n.screenY-ar.screenY):ys=_s=0,ar=n),_s)},movementY:function(n){return"movementY"in n?n.movementY:ys}}),Il=ee(Xr),F0=b({},Xr,{dataTransfer:0}),$0=ee(F0),O0=b({},rr,{relatedTarget:0}),Qs=ee(O0),A0=b({},_t,{animationName:0,elapsedTime:0,pseudoElement:0}),B0=ee(A0),W0=b({},_t,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),H0=ee(W0),G0=b({},_t,{data:0}),Pl=ee(G0),K0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Y0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},X0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function J0(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=X0[n])?!!e[n]:!1}function Ls(){return J0}var Z0=b({},rr,{key:function(n){if(n.key){var e=K0[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Kr(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Y0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ls,charCode:function(n){return n.type==="keypress"?Kr(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Kr(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),n4=ee(Z0),e4=b({},Xr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ql=ee(e4),t4=b({},rr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ls}),r4=ee(t4),a4=b({},_t,{propertyName:0,elapsedTime:0,pseudoElement:0}),s4=ee(a4),l4=b({},Xr,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),i4=ee(l4),u4=[9,13,27,32],Ss=E&&"CompositionEvent"in window,sr=null;E&&"documentMode"in document&&(sr=document.documentMode);var o4=E&&"TextEvent"in window&&!sr,Ul=E&&(!Ss||sr&&8<sr&&11>=sr),Rl=" ",Fl=!1;function $l(n,e){switch(n){case"keyup":return u4.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ol(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var yt=!1;function f4(n,e){switch(n){case"compositionend":return Ol(e);case"keypress":return e.which!==32?null:(Fl=!0,Rl);case"textInput":return n=e.data,n===Rl&&Fl?null:n;default:return null}}function d4(n,e){if(yt)return n==="compositionend"||!Ss&&$l(n,e)?(n=Nl(),Gr=ks=Pe=null,yt=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ul&&e.locale!=="ko"?null:e.data;default:return null}}var c4={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Al(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!c4[n.type]:e==="textarea"}function Bl(n,e,t,r){dl(r),e=ta(e,"onChange"),0<e.length&&(t=new xs("onChange","change",null,t,r),n.push({event:t,listeners:e}))}var lr=null,ir=null;function h4(n){o2(n,0)}function Jr(n){var e=Dt(n);if(Z1(e))return n}function m4(n,e){if(n==="change")return e}var Wl=!1;if(E){var js;if(E){var Ds="oninput"in document;if(!Ds){var Hl=document.createElement("div");Hl.setAttribute("oninput","return;"),Ds=typeof Hl.oninput=="function"}js=Ds}else js=!1;Wl=js&&(!document.documentMode||9<document.documentMode)}function Gl(){lr&&(lr.detachEvent("onpropertychange",Kl),ir=lr=null)}function Kl(n){if(n.propertyName==="value"&&Jr(ir)){var e=[];Bl(e,ir,n,as(n)),pl(h4,e)}}function p4(n,e,t){n==="focusin"?(Gl(),lr=e,ir=t,lr.attachEvent("onpropertychange",Kl)):n==="focusout"&&Gl()}function g4(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Jr(ir)}function k4(n,e){if(n==="click")return Jr(e)}function x4(n,e){if(n==="input"||n==="change")return Jr(e)}function _4(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var he=typeof Object.is=="function"?Object.is:_4;function ur(n,e){if(he(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),r=Object.keys(e);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var a=t[r];if(!z.call(e,a)||!he(n[a],e[a]))return!1}return!0}function Yl(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Xl(n,e){var t=Yl(n);n=0;for(var r;t;){if(t.nodeType===3){if(r=n+t.textContent.length,n<=e&&r>=e)return{node:t,offset:e-n};n=r}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=Yl(t)}}function Jl(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Jl(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Zl(){for(var n=window,e=br();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=br(n.document)}return e}function vs(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function y4(n){var e=Zl(),t=n.focusedElem,r=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Jl(t.ownerDocument.documentElement,t)){if(r!==null&&vs(t)){if(e=r.start,n=r.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var a=t.textContent.length,s=Math.min(r.start,a);r=r.end===void 0?s:Math.min(r.end,a),!n.extend&&s>r&&(a=r,r=s,s=a),a=Xl(t,s);var l=Xl(t,r);a&&l&&(n.rangeCount!==1||n.anchorNode!==a.node||n.anchorOffset!==a.offset||n.focusNode!==l.node||n.focusOffset!==l.offset)&&(e=e.createRange(),e.setStart(a.node,a.offset),n.removeAllRanges(),s>r?(n.addRange(e),n.extend(l.node,l.offset)):(e.setEnd(l.node,l.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Q4=E&&"documentMode"in document&&11>=document.documentMode,Qt=null,Vs=null,or=null,ws=!1;function n2(n,e,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ws||Qt==null||Qt!==br(r)||(r=Qt,"selectionStart"in r&&vs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),or&&ur(or,r)||(or=r,r=ta(Vs,"onSelect"),0<r.length&&(e=new xs("onSelect","select",null,e,t),n.push({event:e,listeners:r}),e.target=Qt)))}function Zr(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Lt={animationend:Zr("Animation","AnimationEnd"),animationiteration:Zr("Animation","AnimationIteration"),animationstart:Zr("Animation","AnimationStart"),transitionend:Zr("Transition","TransitionEnd")},Ms={},e2={};E&&(e2=document.createElement("div").style,"AnimationEvent"in window||(delete Lt.animationend.animation,delete Lt.animationiteration.animation,delete Lt.animationstart.animation),"TransitionEvent"in window||delete Lt.transitionend.transition);function na(n){if(Ms[n])return Ms[n];if(!Lt[n])return n;var e=Lt[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in e2)return Ms[n]=e[t];return n}var t2=na("animationend"),r2=na("animationiteration"),a2=na("animationstart"),s2=na("transitionend"),l2=new Map,i2="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qe(n,e){l2.set(n,e),V(e,[n])}for(var Cs=0;Cs<i2.length;Cs++){var zs=i2[Cs],L4=zs.toLowerCase(),S4=zs[0].toUpperCase()+zs.slice(1);qe(L4,"on"+S4)}qe(t2,"onAnimationEnd"),qe(r2,"onAnimationIteration"),qe(a2,"onAnimationStart"),qe("dblclick","onDoubleClick"),qe("focusin","onFocus"),qe("focusout","onBlur"),qe(s2,"onTransitionEnd"),D("onMouseEnter",["mouseout","mouseover"]),D("onMouseLeave",["mouseout","mouseover"]),D("onPointerEnter",["pointerout","pointerover"]),D("onPointerLeave",["pointerout","pointerover"]),V("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),V("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),V("onBeforeInput",["compositionend","keypress","textInput","paste"]),V("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),V("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),V("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),j4=new Set("cancel close invalid load scroll toggle".split(" ").concat(fr));function u2(n,e,t){var r=n.type||"unknown-event";n.currentTarget=t,L0(r,e,void 0,n),n.currentTarget=null}function o2(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var r=n[t],a=r.event;r=r.listeners;n:{var s=void 0;if(e)for(var l=r.length-1;0<=l;l--){var f=r[l],c=f.instance,k=f.currentTarget;if(f=f.listener,c!==s&&a.isPropagationStopped())break n;u2(a,f,k),s=c}else for(l=0;l<r.length;l++){if(f=r[l],c=f.instance,k=f.currentTarget,f=f.listener,c!==s&&a.isPropagationStopped())break n;u2(a,f,k),s=c}}}if(qr)throw n=us,qr=!1,us=null,n}function mn(n,e){var t=e[Us];t===void 0&&(t=e[Us]=new Set);var r=n+"__bubble";t.has(r)||(f2(e,n,2,!1),t.add(r))}function Es(n,e,t){var r=0;e&&(r|=4),f2(t,n,r,e)}var ea="_reactListening"+Math.random().toString(36).slice(2);function dr(n){if(!n[ea]){n[ea]=!0,_.forEach(function(t){t!=="selectionchange"&&(j4.has(t)||Es(t,!1,n),Es(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[ea]||(e[ea]=!0,Es("selectionchange",!1,e))}}function f2(n,e,t,r){switch(Tl(e)){case 1:var a=q0;break;case 4:a=U0;break;default:a=ps}t=a.bind(null,e,t,n),a=void 0,!is||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),r?a!==void 0?n.addEventListener(e,t,{capture:!0,passive:a}):n.addEventListener(e,t,!0):a!==void 0?n.addEventListener(e,t,{passive:a}):n.addEventListener(e,t,!1)}function Ts(n,e,t,r,a){var s=r;if((e&1)===0&&(e&2)===0&&r!==null)n:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var f=r.stateNode.containerInfo;if(f===a||f.nodeType===8&&f.parentNode===a)break;if(l===4)for(l=r.return;l!==null;){var c=l.tag;if((c===3||c===4)&&(c=l.stateNode.containerInfo,c===a||c.nodeType===8&&c.parentNode===a))return;l=l.return}for(;f!==null;){if(l=rt(f),l===null)return;if(c=l.tag,c===5||c===6){r=s=l;continue n}f=f.parentNode}}r=r.return}pl(function(){var k=s,L=as(t),j=[];n:{var y=l2.get(n);if(y!==void 0){var C=xs,P=n;switch(n){case"keypress":if(Kr(t)===0)break n;case"keydown":case"keyup":C=n4;break;case"focusin":P="focus",C=Qs;break;case"focusout":P="blur",C=Qs;break;case"beforeblur":case"afterblur":C=Qs;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=Il;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=$0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=r4;break;case t2:case r2:case a2:C=B0;break;case s2:C=s4;break;case"scroll":C=R0;break;case"wheel":C=i4;break;case"copy":case"cut":case"paste":C=H0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=ql}var U=(e&4)!==0,vn=!U&&n==="scroll",p=U?y!==null?y+"Capture":null:y;U=[];for(var h=k,g;h!==null;){g=h;var v=g.stateNode;if(g.tag===5&&v!==null&&(g=v,p!==null&&(v=Ht(h,p),v!=null&&U.push(cr(h,v,g)))),vn)break;h=h.return}0<U.length&&(y=new C(y,P,null,t,L),j.push({event:y,listeners:U}))}}if((e&7)===0){n:{if(y=n==="mouseover"||n==="pointerover",C=n==="mouseout"||n==="pointerout",y&&t!==rs&&(P=t.relatedTarget||t.fromElement)&&(rt(P)||P[je]))break n;if((C||y)&&(y=L.window===L?L:(y=L.ownerDocument)?y.defaultView||y.parentWindow:window,C?(P=t.relatedTarget||t.toElement,C=k,P=P?rt(P):null,P!==null&&(vn=tt(P),P!==vn||P.tag!==5&&P.tag!==6)&&(P=null)):(C=null,P=k),C!==P)){if(U=Il,v="onMouseLeave",p="onMouseEnter",h="mouse",(n==="pointerout"||n==="pointerover")&&(U=ql,v="onPointerLeave",p="onPointerEnter",h="pointer"),vn=C==null?y:Dt(C),g=P==null?y:Dt(P),y=new U(v,h+"leave",C,t,L),y.target=vn,y.relatedTarget=g,v=null,rt(L)===k&&(U=new U(p,h+"enter",P,t,L),U.target=g,U.relatedTarget=vn,v=U),vn=v,C&&P)e:{for(U=C,p=P,h=0,g=U;g;g=St(g))h++;for(g=0,v=p;v;v=St(v))g++;for(;0<h-g;)U=St(U),h--;for(;0<g-h;)p=St(p),g--;for(;h--;){if(U===p||p!==null&&U===p.alternate)break e;U=St(U),p=St(p)}U=null}else U=null;C!==null&&d2(j,y,C,U,!1),P!==null&&vn!==null&&d2(j,vn,P,U,!0)}}n:{if(y=k?Dt(k):window,C=y.nodeName&&y.nodeName.toLowerCase(),C==="select"||C==="input"&&y.type==="file")var R=m4;else if(Al(y))if(Wl)R=x4;else{R=g4;var O=p4}else(C=y.nodeName)&&C.toLowerCase()==="input"&&(y.type==="checkbox"||y.type==="radio")&&(R=k4);if(R&&(R=R(n,k))){Bl(j,R,t,L);break n}O&&O(n,y,k),n==="focusout"&&(O=y._wrapperState)&&O.controlled&&y.type==="number"&&Ja(y,"number",y.value)}switch(O=k?Dt(k):window,n){case"focusin":(Al(O)||O.contentEditable==="true")&&(Qt=O,Vs=k,or=null);break;case"focusout":or=Vs=Qt=null;break;case"mousedown":ws=!0;break;case"contextmenu":case"mouseup":case"dragend":ws=!1,n2(j,t,L);break;case"selectionchange":if(Q4)break;case"keydown":case"keyup":n2(j,t,L)}var A;if(Ss)n:{switch(n){case"compositionstart":var G="onCompositionStart";break n;case"compositionend":G="onCompositionEnd";break n;case"compositionupdate":G="onCompositionUpdate";break n}G=void 0}else yt?$l(n,t)&&(G="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(G="onCompositionStart");G&&(Ul&&t.locale!=="ko"&&(yt||G!=="onCompositionStart"?G==="onCompositionEnd"&&yt&&(A=Nl()):(Pe=L,ks="value"in Pe?Pe.value:Pe.textContent,yt=!0)),O=ta(k,G),0<O.length&&(G=new Pl(G,n,null,t,L),j.push({event:G,listeners:O}),A?G.data=A:(A=Ol(t),A!==null&&(G.data=A)))),(A=o4?f4(n,t):d4(n,t))&&(k=ta(k,"onBeforeInput"),0<k.length&&(L=new Pl("onBeforeInput","beforeinput",null,t,L),j.push({event:L,listeners:k}),L.data=A))}o2(j,e)})}function cr(n,e,t){return{instance:n,listener:e,currentTarget:t}}function ta(n,e){for(var t=e+"Capture",r=[];n!==null;){var a=n,s=a.stateNode;a.tag===5&&s!==null&&(a=s,s=Ht(n,t),s!=null&&r.unshift(cr(n,s,a)),s=Ht(n,e),s!=null&&r.push(cr(n,s,a))),n=n.return}return r}function St(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function d2(n,e,t,r,a){for(var s=e._reactName,l=[];t!==null&&t!==r;){var f=t,c=f.alternate,k=f.stateNode;if(c!==null&&c===r)break;f.tag===5&&k!==null&&(f=k,a?(c=Ht(t,s),c!=null&&l.unshift(cr(t,c,f))):a||(c=Ht(t,s),c!=null&&l.push(cr(t,c,f)))),t=t.return}l.length!==0&&n.push({event:e,listeners:l})}var D4=/\r\n?/g,v4=/\u0000|\uFFFD/g;function c2(n){return(typeof n=="string"?n:""+n).replace(D4,`
`).replace(v4,"")}function ra(n,e,t){if(e=c2(e),c2(n)!==e&&t)throw Error(o(425))}function aa(){}var Ns=null,bs=null;function Is(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ps=typeof setTimeout=="function"?setTimeout:void 0,V4=typeof clearTimeout=="function"?clearTimeout:void 0,h2=typeof Promise=="function"?Promise:void 0,w4=typeof queueMicrotask=="function"?queueMicrotask:typeof h2<"u"?function(n){return h2.resolve(null).then(n).catch(M4)}:Ps;function M4(n){setTimeout(function(){throw n})}function qs(n,e){var t=e,r=0;do{var a=t.nextSibling;if(n.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(r===0){n.removeChild(a),tr(e);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=a}while(t);tr(e)}function Ue(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function m2(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var jt=Math.random().toString(36).slice(2),ye="__reactFiber$"+jt,hr="__reactProps$"+jt,je="__reactContainer$"+jt,Us="__reactEvents$"+jt,C4="__reactListeners$"+jt,z4="__reactHandles$"+jt;function rt(n){var e=n[ye];if(e)return e;for(var t=n.parentNode;t;){if(e=t[je]||t[ye]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=m2(n);n!==null;){if(t=n[ye])return t;n=m2(n)}return e}n=t,t=n.parentNode}return null}function mr(n){return n=n[ye]||n[je],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Dt(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(o(33))}function sa(n){return n[hr]||null}var Rs=[],vt=-1;function Re(n){return{current:n}}function pn(n){0>vt||(n.current=Rs[vt],Rs[vt]=null,vt--)}function cn(n,e){vt++,Rs[vt]=n.current,n.current=e}var Fe={},Un=Re(Fe),Hn=Re(!1),at=Fe;function Vt(n,e){var t=n.type.contextTypes;if(!t)return Fe;var r=n.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var a={},s;for(s in t)a[s]=e[s];return r&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=a),a}function Gn(n){return n=n.childContextTypes,n!=null}function la(){pn(Hn),pn(Un)}function p2(n,e,t){if(Un.current!==Fe)throw Error(o(168));cn(Un,e),cn(Hn,t)}function g2(n,e,t){var r=n.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var a in r)if(!(a in e))throw Error(o(108,dn(n)||"Unknown",a));return b({},t,r)}function ia(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Fe,at=Un.current,cn(Un,n),cn(Hn,Hn.current),!0}function k2(n,e,t){var r=n.stateNode;if(!r)throw Error(o(169));t?(n=g2(n,e,at),r.__reactInternalMemoizedMergedChildContext=n,pn(Hn),pn(Un),cn(Un,n)):pn(Hn),cn(Hn,t)}var De=null,ua=!1,Fs=!1;function x2(n){De===null?De=[n]:De.push(n)}function E4(n){ua=!0,x2(n)}function $e(){if(!Fs&&De!==null){Fs=!0;var n=0,e=un;try{var t=De;for(un=1;n<t.length;n++){var r=t[n];do r=r(!0);while(r!==null)}De=null,ua=!1}catch(a){throw De!==null&&(De=De.slice(n+1)),yl(os,$e),a}finally{un=e,Fs=!1}}return null}var wt=[],Mt=0,oa=null,fa=0,le=[],ie=0,st=null,ve=1,Ve="";function lt(n,e){wt[Mt++]=fa,wt[Mt++]=oa,oa=n,fa=e}function _2(n,e,t){le[ie++]=ve,le[ie++]=Ve,le[ie++]=st,st=n;var r=ve;n=Ve;var a=32-ce(r)-1;r&=~(1<<a),t+=1;var s=32-ce(e)+a;if(30<s){var l=a-a%5;s=(r&(1<<l)-1).toString(32),r>>=l,a-=l,ve=1<<32-ce(e)+a|t<<a|r,Ve=s+n}else ve=1<<s|t<<a|r,Ve=n}function $s(n){n.return!==null&&(lt(n,1),_2(n,1,0))}function Os(n){for(;n===oa;)oa=wt[--Mt],wt[Mt]=null,fa=wt[--Mt],wt[Mt]=null;for(;n===st;)st=le[--ie],le[ie]=null,Ve=le[--ie],le[ie]=null,ve=le[--ie],le[ie]=null}var te=null,re=null,kn=!1,me=null;function y2(n,e){var t=de(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Q2(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,te=n,re=Ue(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,te=n,re=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=st!==null?{id:ve,overflow:Ve}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=de(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,te=n,re=null,!0):!1;default:return!1}}function As(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bs(n){if(kn){var e=re;if(e){var t=e;if(!Q2(n,e)){if(As(n))throw Error(o(418));e=Ue(t.nextSibling);var r=te;e&&Q2(n,e)?y2(r,t):(n.flags=n.flags&-4097|2,kn=!1,te=n)}}else{if(As(n))throw Error(o(418));n.flags=n.flags&-4097|2,kn=!1,te=n}}}function L2(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;te=n}function da(n){if(n!==te)return!1;if(!kn)return L2(n),kn=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Is(n.type,n.memoizedProps)),e&&(e=re)){if(As(n))throw S2(),Error(o(418));for(;e;)y2(n,e),e=Ue(e.nextSibling)}if(L2(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));n:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){re=Ue(n.nextSibling);break n}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}re=null}}else re=te?Ue(n.stateNode.nextSibling):null;return!0}function S2(){for(var n=re;n;)n=Ue(n.nextSibling)}function Ct(){re=te=null,kn=!1}function Ws(n){me===null?me=[n]:me.push(n)}var T4=on.ReactCurrentBatchConfig;function pr(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(o(309));var r=t.stateNode}if(!r)throw Error(o(147,n));var a=r,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(l){var f=a.refs;l===null?delete f[s]:f[s]=l},e._stringRef=s,e)}if(typeof n!="string")throw Error(o(284));if(!t._owner)throw Error(o(290,n))}return n}function ca(n,e){throw n=Object.prototype.toString.call(e),Error(o(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function j2(n){var e=n._init;return e(n._payload)}function D2(n){function e(p,h){if(n){var g=p.deletions;g===null?(p.deletions=[h],p.flags|=16):g.push(h)}}function t(p,h){if(!n)return null;for(;h!==null;)e(p,h),h=h.sibling;return null}function r(p,h){for(p=new Map;h!==null;)h.key!==null?p.set(h.key,h):p.set(h.index,h),h=h.sibling;return p}function a(p,h){return p=Ye(p,h),p.index=0,p.sibling=null,p}function s(p,h,g){return p.index=g,n?(g=p.alternate,g!==null?(g=g.index,g<h?(p.flags|=2,h):g):(p.flags|=2,h)):(p.flags|=1048576,h)}function l(p){return n&&p.alternate===null&&(p.flags|=2),p}function f(p,h,g,v){return h===null||h.tag!==6?(h=P1(g,p.mode,v),h.return=p,h):(h=a(h,g),h.return=p,h)}function c(p,h,g,v){var R=g.type;return R===zn?L(p,h,g.props.children,v,g.key):h!==null&&(h.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Wn&&j2(R)===h.type)?(v=a(h,g.props),v.ref=pr(p,h,g),v.return=p,v):(v=Ia(g.type,g.key,g.props,null,p.mode,v),v.ref=pr(p,h,g),v.return=p,v)}function k(p,h,g,v){return h===null||h.tag!==4||h.stateNode.containerInfo!==g.containerInfo||h.stateNode.implementation!==g.implementation?(h=q1(g,p.mode,v),h.return=p,h):(h=a(h,g.children||[]),h.return=p,h)}function L(p,h,g,v,R){return h===null||h.tag!==7?(h=mt(g,p.mode,v,R),h.return=p,h):(h=a(h,g),h.return=p,h)}function j(p,h,g){if(typeof h=="string"&&h!==""||typeof h=="number")return h=P1(""+h,p.mode,g),h.return=p,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Vn:return g=Ia(h.type,h.key,h.props,null,p.mode,g),g.ref=pr(p,null,h),g.return=p,g;case Ln:return h=q1(h,p.mode,g),h.return=p,h;case Wn:var v=h._init;return j(p,v(h._payload),g)}if(At(h)||W(h))return h=mt(h,p.mode,g,null),h.return=p,h;ca(p,h)}return null}function y(p,h,g,v){var R=h!==null?h.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return R!==null?null:f(p,h,""+g,v);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Vn:return g.key===R?c(p,h,g,v):null;case Ln:return g.key===R?k(p,h,g,v):null;case Wn:return R=g._init,y(p,h,R(g._payload),v)}if(At(g)||W(g))return R!==null?null:L(p,h,g,v,null);ca(p,g)}return null}function C(p,h,g,v,R){if(typeof v=="string"&&v!==""||typeof v=="number")return p=p.get(g)||null,f(h,p,""+v,R);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Vn:return p=p.get(v.key===null?g:v.key)||null,c(h,p,v,R);case Ln:return p=p.get(v.key===null?g:v.key)||null,k(h,p,v,R);case Wn:var O=v._init;return C(p,h,g,O(v._payload),R)}if(At(v)||W(v))return p=p.get(g)||null,L(h,p,v,R,null);ca(h,v)}return null}function P(p,h,g,v){for(var R=null,O=null,A=h,G=h=0,Nn=null;A!==null&&G<g.length;G++){A.index>G?(Nn=A,A=null):Nn=A.sibling;var an=y(p,A,g[G],v);if(an===null){A===null&&(A=Nn);break}n&&A&&an.alternate===null&&e(p,A),h=s(an,h,G),O===null?R=an:O.sibling=an,O=an,A=Nn}if(G===g.length)return t(p,A),kn&&lt(p,G),R;if(A===null){for(;G<g.length;G++)A=j(p,g[G],v),A!==null&&(h=s(A,h,G),O===null?R=A:O.sibling=A,O=A);return kn&&lt(p,G),R}for(A=r(p,A);G<g.length;G++)Nn=C(A,p,G,g[G],v),Nn!==null&&(n&&Nn.alternate!==null&&A.delete(Nn.key===null?G:Nn.key),h=s(Nn,h,G),O===null?R=Nn:O.sibling=Nn,O=Nn);return n&&A.forEach(function(Xe){return e(p,Xe)}),kn&&lt(p,G),R}function U(p,h,g,v){var R=W(g);if(typeof R!="function")throw Error(o(150));if(g=R.call(g),g==null)throw Error(o(151));for(var O=R=null,A=h,G=h=0,Nn=null,an=g.next();A!==null&&!an.done;G++,an=g.next()){A.index>G?(Nn=A,A=null):Nn=A.sibling;var Xe=y(p,A,an.value,v);if(Xe===null){A===null&&(A=Nn);break}n&&A&&Xe.alternate===null&&e(p,A),h=s(Xe,h,G),O===null?R=Xe:O.sibling=Xe,O=Xe,A=Nn}if(an.done)return t(p,A),kn&&lt(p,G),R;if(A===null){for(;!an.done;G++,an=g.next())an=j(p,an.value,v),an!==null&&(h=s(an,h,G),O===null?R=an:O.sibling=an,O=an);return kn&&lt(p,G),R}for(A=r(p,A);!an.done;G++,an=g.next())an=C(A,p,G,an.value,v),an!==null&&(n&&an.alternate!==null&&A.delete(an.key===null?G:an.key),h=s(an,h,G),O===null?R=an:O.sibling=an,O=an);return n&&A.forEach(function(c3){return e(p,c3)}),kn&&lt(p,G),R}function vn(p,h,g,v){if(typeof g=="object"&&g!==null&&g.type===zn&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Vn:n:{for(var R=g.key,O=h;O!==null;){if(O.key===R){if(R=g.type,R===zn){if(O.tag===7){t(p,O.sibling),h=a(O,g.props.children),h.return=p,p=h;break n}}else if(O.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Wn&&j2(R)===O.type){t(p,O.sibling),h=a(O,g.props),h.ref=pr(p,O,g),h.return=p,p=h;break n}t(p,O);break}else e(p,O);O=O.sibling}g.type===zn?(h=mt(g.props.children,p.mode,v,g.key),h.return=p,p=h):(v=Ia(g.type,g.key,g.props,null,p.mode,v),v.ref=pr(p,h,g),v.return=p,p=v)}return l(p);case Ln:n:{for(O=g.key;h!==null;){if(h.key===O)if(h.tag===4&&h.stateNode.containerInfo===g.containerInfo&&h.stateNode.implementation===g.implementation){t(p,h.sibling),h=a(h,g.children||[]),h.return=p,p=h;break n}else{t(p,h);break}else e(p,h);h=h.sibling}h=q1(g,p.mode,v),h.return=p,p=h}return l(p);case Wn:return O=g._init,vn(p,h,O(g._payload),v)}if(At(g))return P(p,h,g,v);if(W(g))return U(p,h,g,v);ca(p,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,h!==null&&h.tag===6?(t(p,h.sibling),h=a(h,g),h.return=p,p=h):(t(p,h),h=P1(g,p.mode,v),h.return=p,p=h),l(p)):t(p,h)}return vn}var zt=D2(!0),v2=D2(!1),ha=Re(null),ma=null,Et=null,Hs=null;function Gs(){Hs=Et=ma=null}function Ks(n){var e=ha.current;pn(ha),n._currentValue=e}function Ys(n,e,t){for(;n!==null;){var r=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),n===t)break;n=n.return}}function Tt(n,e){ma=n,Hs=Et=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&e)!==0&&(Kn=!0),n.firstContext=null)}function ue(n){var e=n._currentValue;if(Hs!==n)if(n={context:n,memoizedValue:e,next:null},Et===null){if(ma===null)throw Error(o(308));Et=n,ma.dependencies={lanes:0,firstContext:n}}else Et=Et.next=n;return e}var it=null;function Xs(n){it===null?it=[n]:it.push(n)}function V2(n,e,t,r){var a=e.interleaved;return a===null?(t.next=t,Xs(e)):(t.next=a.next,a.next=t),e.interleaved=t,we(n,r)}function we(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Oe=!1;function Js(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function w2(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Me(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Ae(n,e,t){var r=n.updateQueue;if(r===null)return null;if(r=r.shared,(en&2)!==0){var a=r.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),r.pending=e,we(n,t)}return a=r.interleaved,a===null?(e.next=e,Xs(r)):(e.next=a.next,a.next=e),r.interleaved=e,we(n,t)}function pa(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var r=e.lanes;r&=n.pendingLanes,t|=r,e.lanes=t,cs(n,t)}}function M2(n,e){var t=n.updateQueue,r=n.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var a=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var l={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?a=s=l:s=s.next=l,t=t.next}while(t!==null);s===null?a=s=e:s=s.next=e}else a=s=e;t={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:r.shared,effects:r.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function ga(n,e,t,r){var a=n.updateQueue;Oe=!1;var s=a.firstBaseUpdate,l=a.lastBaseUpdate,f=a.shared.pending;if(f!==null){a.shared.pending=null;var c=f,k=c.next;c.next=null,l===null?s=k:l.next=k,l=c;var L=n.alternate;L!==null&&(L=L.updateQueue,f=L.lastBaseUpdate,f!==l&&(f===null?L.firstBaseUpdate=k:f.next=k,L.lastBaseUpdate=c))}if(s!==null){var j=a.baseState;l=0,L=k=c=null,f=s;do{var y=f.lane,C=f.eventTime;if((r&y)===y){L!==null&&(L=L.next={eventTime:C,lane:0,tag:f.tag,payload:f.payload,callback:f.callback,next:null});n:{var P=n,U=f;switch(y=e,C=t,U.tag){case 1:if(P=U.payload,typeof P=="function"){j=P.call(C,j,y);break n}j=P;break n;case 3:P.flags=P.flags&-65537|128;case 0:if(P=U.payload,y=typeof P=="function"?P.call(C,j,y):P,y==null)break n;j=b({},j,y);break n;case 2:Oe=!0}}f.callback!==null&&f.lane!==0&&(n.flags|=64,y=a.effects,y===null?a.effects=[f]:y.push(f))}else C={eventTime:C,lane:y,tag:f.tag,payload:f.payload,callback:f.callback,next:null},L===null?(k=L=C,c=j):L=L.next=C,l|=y;if(f=f.next,f===null){if(f=a.shared.pending,f===null)break;y=f,f=y.next,y.next=null,a.lastBaseUpdate=y,a.shared.pending=null}}while(!0);if(L===null&&(c=j),a.baseState=c,a.firstBaseUpdate=k,a.lastBaseUpdate=L,e=a.shared.interleaved,e!==null){a=e;do l|=a.lane,a=a.next;while(a!==e)}else s===null&&(a.shared.lanes=0);ft|=l,n.lanes=l,n.memoizedState=j}}function C2(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var r=n[e],a=r.callback;if(a!==null){if(r.callback=null,r=t,typeof a!="function")throw Error(o(191,a));a.call(r)}}}var gr={},Qe=Re(gr),kr=Re(gr),xr=Re(gr);function ut(n){if(n===gr)throw Error(o(174));return n}function Zs(n,e){switch(cn(xr,e),cn(kr,n),cn(Qe,gr),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ns(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=ns(e,n)}pn(Qe),cn(Qe,e)}function Nt(){pn(Qe),pn(kr),pn(xr)}function z2(n){ut(xr.current);var e=ut(Qe.current),t=ns(e,n.type);e!==t&&(cn(kr,n),cn(Qe,t))}function n1(n){kr.current===n&&(pn(Qe),pn(kr))}var _n=Re(0);function ka(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var e1=[];function t1(){for(var n=0;n<e1.length;n++)e1[n]._workInProgressVersionPrimary=null;e1.length=0}var xa=on.ReactCurrentDispatcher,r1=on.ReactCurrentBatchConfig,ot=0,yn=null,Mn=null,En=null,_a=!1,_r=!1,yr=0,N4=0;function Rn(){throw Error(o(321))}function a1(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!he(n[t],e[t]))return!1;return!0}function s1(n,e,t,r,a,s){if(ot=s,yn=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,xa.current=n===null||n.memoizedState===null?q4:U4,n=t(r,a),_r){s=0;do{if(_r=!1,yr=0,25<=s)throw Error(o(301));s+=1,En=Mn=null,e.updateQueue=null,xa.current=R4,n=t(r,a)}while(_r)}if(xa.current=La,e=Mn!==null&&Mn.next!==null,ot=0,En=Mn=yn=null,_a=!1,e)throw Error(o(300));return n}function l1(){var n=yr!==0;return yr=0,n}function Le(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?yn.memoizedState=En=n:En=En.next=n,En}function oe(){if(Mn===null){var n=yn.alternate;n=n!==null?n.memoizedState:null}else n=Mn.next;var e=En===null?yn.memoizedState:En.next;if(e!==null)En=e,Mn=n;else{if(n===null)throw Error(o(310));Mn=n,n={memoizedState:Mn.memoizedState,baseState:Mn.baseState,baseQueue:Mn.baseQueue,queue:Mn.queue,next:null},En===null?yn.memoizedState=En=n:En=En.next=n}return En}function Qr(n,e){return typeof e=="function"?e(n):e}function i1(n){var e=oe(),t=e.queue;if(t===null)throw Error(o(311));t.lastRenderedReducer=n;var r=Mn,a=r.baseQueue,s=t.pending;if(s!==null){if(a!==null){var l=a.next;a.next=s.next,s.next=l}r.baseQueue=a=s,t.pending=null}if(a!==null){s=a.next,r=r.baseState;var f=l=null,c=null,k=s;do{var L=k.lane;if((ot&L)===L)c!==null&&(c=c.next={lane:0,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null}),r=k.hasEagerState?k.eagerState:n(r,k.action);else{var j={lane:L,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null};c===null?(f=c=j,l=r):c=c.next=j,yn.lanes|=L,ft|=L}k=k.next}while(k!==null&&k!==s);c===null?l=r:c.next=f,he(r,e.memoizedState)||(Kn=!0),e.memoizedState=r,e.baseState=l,e.baseQueue=c,t.lastRenderedState=r}if(n=t.interleaved,n!==null){a=n;do s=a.lane,yn.lanes|=s,ft|=s,a=a.next;while(a!==n)}else a===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function u1(n){var e=oe(),t=e.queue;if(t===null)throw Error(o(311));t.lastRenderedReducer=n;var r=t.dispatch,a=t.pending,s=e.memoizedState;if(a!==null){t.pending=null;var l=a=a.next;do s=n(s,l.action),l=l.next;while(l!==a);he(s,e.memoizedState)||(Kn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,r]}function E2(){}function T2(n,e){var t=yn,r=oe(),a=e(),s=!he(r.memoizedState,a);if(s&&(r.memoizedState=a,Kn=!0),r=r.queue,o1(I2.bind(null,t,r,n),[n]),r.getSnapshot!==e||s||En!==null&&En.memoizedState.tag&1){if(t.flags|=2048,Lr(9,b2.bind(null,t,r,a,e),void 0,null),Tn===null)throw Error(o(349));(ot&30)!==0||N2(t,e,a)}return a}function N2(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=yn.updateQueue,e===null?(e={lastEffect:null,stores:null},yn.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function b2(n,e,t,r){e.value=t,e.getSnapshot=r,P2(e)&&q2(n)}function I2(n,e,t){return t(function(){P2(e)&&q2(n)})}function P2(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!he(n,t)}catch{return!0}}function q2(n){var e=we(n,1);e!==null&&xe(e,n,1,-1)}function U2(n){var e=Le();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qr,lastRenderedState:n},e.queue=n,n=n.dispatch=P4.bind(null,yn,n),[e.memoizedState,n]}function Lr(n,e,t,r){return n={tag:n,create:e,destroy:t,deps:r,next:null},e=yn.updateQueue,e===null?(e={lastEffect:null,stores:null},yn.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(r=t.next,t.next=n,n.next=r,e.lastEffect=n)),n}function R2(){return oe().memoizedState}function ya(n,e,t,r){var a=Le();yn.flags|=n,a.memoizedState=Lr(1|e,t,void 0,r===void 0?null:r)}function Qa(n,e,t,r){var a=oe();r=r===void 0?null:r;var s=void 0;if(Mn!==null){var l=Mn.memoizedState;if(s=l.destroy,r!==null&&a1(r,l.deps)){a.memoizedState=Lr(e,t,s,r);return}}yn.flags|=n,a.memoizedState=Lr(1|e,t,s,r)}function F2(n,e){return ya(8390656,8,n,e)}function o1(n,e){return Qa(2048,8,n,e)}function $2(n,e){return Qa(4,2,n,e)}function O2(n,e){return Qa(4,4,n,e)}function A2(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function B2(n,e,t){return t=t!=null?t.concat([n]):null,Qa(4,4,A2.bind(null,e,n),t)}function f1(){}function W2(n,e){var t=oe();e=e===void 0?null:e;var r=t.memoizedState;return r!==null&&e!==null&&a1(e,r[1])?r[0]:(t.memoizedState=[n,e],n)}function H2(n,e){var t=oe();e=e===void 0?null:e;var r=t.memoizedState;return r!==null&&e!==null&&a1(e,r[1])?r[0]:(n=n(),t.memoizedState=[n,e],n)}function G2(n,e,t){return(ot&21)===0?(n.baseState&&(n.baseState=!1,Kn=!0),n.memoizedState=t):(he(t,e)||(t=jl(),yn.lanes|=t,ft|=t,n.baseState=!0),e)}function b4(n,e){var t=un;un=t!==0&&4>t?t:4,n(!0);var r=r1.transition;r1.transition={};try{n(!1),e()}finally{un=t,r1.transition=r}}function K2(){return oe().memoizedState}function I4(n,e,t){var r=Ge(n);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Y2(n))X2(e,t);else if(t=V2(n,e,t,r),t!==null){var a=An();xe(t,n,r,a),J2(t,e,r)}}function P4(n,e,t){var r=Ge(n),a={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Y2(n))X2(e,a);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var l=e.lastRenderedState,f=s(l,t);if(a.hasEagerState=!0,a.eagerState=f,he(f,l)){var c=e.interleaved;c===null?(a.next=a,Xs(e)):(a.next=c.next,c.next=a),e.interleaved=a;return}}catch{}finally{}t=V2(n,e,a,r),t!==null&&(a=An(),xe(t,n,r,a),J2(t,e,r))}}function Y2(n){var e=n.alternate;return n===yn||e!==null&&e===yn}function X2(n,e){_r=_a=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function J2(n,e,t){if((t&4194240)!==0){var r=e.lanes;r&=n.pendingLanes,t|=r,e.lanes=t,cs(n,t)}}var La={readContext:ue,useCallback:Rn,useContext:Rn,useEffect:Rn,useImperativeHandle:Rn,useInsertionEffect:Rn,useLayoutEffect:Rn,useMemo:Rn,useReducer:Rn,useRef:Rn,useState:Rn,useDebugValue:Rn,useDeferredValue:Rn,useTransition:Rn,useMutableSource:Rn,useSyncExternalStore:Rn,useId:Rn,unstable_isNewReconciler:!1},q4={readContext:ue,useCallback:function(n,e){return Le().memoizedState=[n,e===void 0?null:e],n},useContext:ue,useEffect:F2,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,ya(4194308,4,A2.bind(null,e,n),t)},useLayoutEffect:function(n,e){return ya(4194308,4,n,e)},useInsertionEffect:function(n,e){return ya(4,2,n,e)},useMemo:function(n,e){var t=Le();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var r=Le();return e=t!==void 0?t(e):e,r.memoizedState=r.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},r.queue=n,n=n.dispatch=I4.bind(null,yn,n),[r.memoizedState,n]},useRef:function(n){var e=Le();return n={current:n},e.memoizedState=n},useState:U2,useDebugValue:f1,useDeferredValue:function(n){return Le().memoizedState=n},useTransition:function(){var n=U2(!1),e=n[0];return n=b4.bind(null,n[1]),Le().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var r=yn,a=Le();if(kn){if(t===void 0)throw Error(o(407));t=t()}else{if(t=e(),Tn===null)throw Error(o(349));(ot&30)!==0||N2(r,e,t)}a.memoizedState=t;var s={value:t,getSnapshot:e};return a.queue=s,F2(I2.bind(null,r,s,n),[n]),r.flags|=2048,Lr(9,b2.bind(null,r,s,t,e),void 0,null),t},useId:function(){var n=Le(),e=Tn.identifierPrefix;if(kn){var t=Ve,r=ve;t=(r&~(1<<32-ce(r)-1)).toString(32)+t,e=":"+e+"R"+t,t=yr++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=N4++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},U4={readContext:ue,useCallback:W2,useContext:ue,useEffect:o1,useImperativeHandle:B2,useInsertionEffect:$2,useLayoutEffect:O2,useMemo:H2,useReducer:i1,useRef:R2,useState:function(){return i1(Qr)},useDebugValue:f1,useDeferredValue:function(n){var e=oe();return G2(e,Mn.memoizedState,n)},useTransition:function(){var n=i1(Qr)[0],e=oe().memoizedState;return[n,e]},useMutableSource:E2,useSyncExternalStore:T2,useId:K2,unstable_isNewReconciler:!1},R4={readContext:ue,useCallback:W2,useContext:ue,useEffect:o1,useImperativeHandle:B2,useInsertionEffect:$2,useLayoutEffect:O2,useMemo:H2,useReducer:u1,useRef:R2,useState:function(){return u1(Qr)},useDebugValue:f1,useDeferredValue:function(n){var e=oe();return Mn===null?e.memoizedState=n:G2(e,Mn.memoizedState,n)},useTransition:function(){var n=u1(Qr)[0],e=oe().memoizedState;return[n,e]},useMutableSource:E2,useSyncExternalStore:T2,useId:K2,unstable_isNewReconciler:!1};function pe(n,e){if(n&&n.defaultProps){e=b({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function d1(n,e,t,r){e=n.memoizedState,t=t(r,e),t=t==null?e:b({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Sa={isMounted:function(n){return(n=n._reactInternals)?tt(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var r=An(),a=Ge(n),s=Me(r,a);s.payload=e,t!=null&&(s.callback=t),e=Ae(n,s,a),e!==null&&(xe(e,n,a,r),pa(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var r=An(),a=Ge(n),s=Me(r,a);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Ae(n,s,a),e!==null&&(xe(e,n,a,r),pa(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=An(),r=Ge(n),a=Me(t,r);a.tag=2,e!=null&&(a.callback=e),e=Ae(n,a,r),e!==null&&(xe(e,n,r,t),pa(e,n,r))}};function Z2(n,e,t,r,a,s,l){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(r,s,l):e.prototype&&e.prototype.isPureReactComponent?!ur(t,r)||!ur(a,s):!0}function n5(n,e,t){var r=!1,a=Fe,s=e.contextType;return typeof s=="object"&&s!==null?s=ue(s):(a=Gn(e)?at:Un.current,r=e.contextTypes,s=(r=r!=null)?Vt(n,a):Fe),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Sa,n.stateNode=e,e._reactInternals=n,r&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=a,n.__reactInternalMemoizedMaskedChildContext=s),e}function e5(n,e,t,r){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,r),e.state!==n&&Sa.enqueueReplaceState(e,e.state,null)}function c1(n,e,t,r){var a=n.stateNode;a.props=t,a.state=n.memoizedState,a.refs={},Js(n);var s=e.contextType;typeof s=="object"&&s!==null?a.context=ue(s):(s=Gn(e)?at:Un.current,a.context=Vt(n,s)),a.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(d1(n,e,s,t),a.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(e=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),e!==a.state&&Sa.enqueueReplaceState(a,a.state,null),ga(n,t,a,r),a.state=n.memoizedState),typeof a.componentDidMount=="function"&&(n.flags|=4194308)}function bt(n,e){try{var t="",r=e;do t+=tn(r),r=r.return;while(r);var a=t}catch(s){a=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:a,digest:null}}function h1(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function m1(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var F4=typeof WeakMap=="function"?WeakMap:Map;function t5(n,e,t){t=Me(-1,t),t.tag=3,t.payload={element:null};var r=e.value;return t.callback=function(){Ca||(Ca=!0,M1=r),m1(n,e)},t}function r5(n,e,t){t=Me(-1,t),t.tag=3;var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var a=e.value;t.payload=function(){return r(a)},t.callback=function(){m1(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){m1(n,e),typeof r!="function"&&(We===null?We=new Set([this]):We.add(this));var l=e.stack;this.componentDidCatch(e.value,{componentStack:l!==null?l:""})}),t}function a5(n,e,t){var r=n.pingCache;if(r===null){r=n.pingCache=new F4;var a=new Set;r.set(e,a)}else a=r.get(e),a===void 0&&(a=new Set,r.set(e,a));a.has(t)||(a.add(t),n=e3.bind(null,n,e,t),e.then(n,n))}function s5(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function l5(n,e,t,r,a){return(n.mode&1)===0?(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Me(-1,1),e.tag=2,Ae(t,e,1))),t.lanes|=1),n):(n.flags|=65536,n.lanes=a,n)}var $4=on.ReactCurrentOwner,Kn=!1;function On(n,e,t,r){e.child=n===null?v2(e,null,t,r):zt(e,n.child,t,r)}function i5(n,e,t,r,a){t=t.render;var s=e.ref;return Tt(e,a),r=s1(n,e,t,r,s,a),t=l1(),n!==null&&!Kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~a,Ce(n,e,a)):(kn&&t&&$s(e),e.flags|=1,On(n,e,r,a),e.child)}function u5(n,e,t,r,a){if(n===null){var s=t.type;return typeof s=="function"&&!I1(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,o5(n,e,s,r,a)):(n=Ia(t.type,null,r,e,e.mode,a),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,(n.lanes&a)===0){var l=s.memoizedProps;if(t=t.compare,t=t!==null?t:ur,t(l,r)&&n.ref===e.ref)return Ce(n,e,a)}return e.flags|=1,n=Ye(s,r),n.ref=e.ref,n.return=e,e.child=n}function o5(n,e,t,r,a){if(n!==null){var s=n.memoizedProps;if(ur(s,r)&&n.ref===e.ref)if(Kn=!1,e.pendingProps=r=s,(n.lanes&a)!==0)(n.flags&131072)!==0&&(Kn=!0);else return e.lanes=n.lanes,Ce(n,e,a)}return p1(n,e,t,r,a)}function f5(n,e,t){var r=e.pendingProps,a=r.children,s=n!==null?n.memoizedState:null;if(r.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},cn(Pt,ae),ae|=t;else{if((t&1073741824)===0)return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,cn(Pt,ae),ae|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:t,cn(Pt,ae),ae|=r}else s!==null?(r=s.baseLanes|t,e.memoizedState=null):r=t,cn(Pt,ae),ae|=r;return On(n,e,a,t),e.child}function d5(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function p1(n,e,t,r,a){var s=Gn(t)?at:Un.current;return s=Vt(e,s),Tt(e,a),t=s1(n,e,t,r,s,a),r=l1(),n!==null&&!Kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~a,Ce(n,e,a)):(kn&&r&&$s(e),e.flags|=1,On(n,e,t,a),e.child)}function c5(n,e,t,r,a){if(Gn(t)){var s=!0;ia(e)}else s=!1;if(Tt(e,a),e.stateNode===null)Da(n,e),n5(e,t,r),c1(e,t,r,a),r=!0;else if(n===null){var l=e.stateNode,f=e.memoizedProps;l.props=f;var c=l.context,k=t.contextType;typeof k=="object"&&k!==null?k=ue(k):(k=Gn(t)?at:Un.current,k=Vt(e,k));var L=t.getDerivedStateFromProps,j=typeof L=="function"||typeof l.getSnapshotBeforeUpdate=="function";j||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(f!==r||c!==k)&&e5(e,l,r,k),Oe=!1;var y=e.memoizedState;l.state=y,ga(e,r,l,a),c=e.memoizedState,f!==r||y!==c||Hn.current||Oe?(typeof L=="function"&&(d1(e,t,L,r),c=e.memoizedState),(f=Oe||Z2(e,t,f,r,y,c,k))?(j||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(e.flags|=4194308)):(typeof l.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=c),l.props=r,l.state=c,l.context=k,r=f):(typeof l.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{l=e.stateNode,w2(n,e),f=e.memoizedProps,k=e.type===e.elementType?f:pe(e.type,f),l.props=k,j=e.pendingProps,y=l.context,c=t.contextType,typeof c=="object"&&c!==null?c=ue(c):(c=Gn(t)?at:Un.current,c=Vt(e,c));var C=t.getDerivedStateFromProps;(L=typeof C=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(f!==j||y!==c)&&e5(e,l,r,c),Oe=!1,y=e.memoizedState,l.state=y,ga(e,r,l,a);var P=e.memoizedState;f!==j||y!==P||Hn.current||Oe?(typeof C=="function"&&(d1(e,t,C,r),P=e.memoizedState),(k=Oe||Z2(e,t,k,r,y,P,c)||!1)?(L||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,P,c),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,P,c)),typeof l.componentDidUpdate=="function"&&(e.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof l.componentDidUpdate!="function"||f===n.memoizedProps&&y===n.memoizedState||(e.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||f===n.memoizedProps&&y===n.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=P),l.props=r,l.state=P,l.context=c,r=k):(typeof l.componentDidUpdate!="function"||f===n.memoizedProps&&y===n.memoizedState||(e.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||f===n.memoizedProps&&y===n.memoizedState||(e.flags|=1024),r=!1)}return g1(n,e,t,r,s,a)}function g1(n,e,t,r,a,s){d5(n,e);var l=(e.flags&128)!==0;if(!r&&!l)return a&&k2(e,t,!1),Ce(n,e,s);r=e.stateNode,$4.current=e;var f=l&&typeof t.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,n!==null&&l?(e.child=zt(e,n.child,null,s),e.child=zt(e,null,f,s)):On(n,e,f,s),e.memoizedState=r.state,a&&k2(e,t,!0),e.child}function h5(n){var e=n.stateNode;e.pendingContext?p2(n,e.pendingContext,e.pendingContext!==e.context):e.context&&p2(n,e.context,!1),Zs(n,e.containerInfo)}function m5(n,e,t,r,a){return Ct(),Ws(a),e.flags|=256,On(n,e,t,r),e.child}var k1={dehydrated:null,treeContext:null,retryLane:0};function x1(n){return{baseLanes:n,cachePool:null,transitions:null}}function p5(n,e,t){var r=e.pendingProps,a=_n.current,s=!1,l=(e.flags&128)!==0,f;if((f=l)||(f=n!==null&&n.memoizedState===null?!1:(a&2)!==0),f?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(a|=1),cn(_n,a&1),n===null)return Bs(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((e.mode&1)===0?e.lanes=1:n.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(l=r.children,n=r.fallback,s?(r=e.mode,s=e.child,l={mode:"hidden",children:l},(r&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=l):s=Pa(l,r,0,null),n=mt(n,r,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=x1(t),e.memoizedState=k1,n):_1(e,l));if(a=n.memoizedState,a!==null&&(f=a.dehydrated,f!==null))return O4(n,e,l,r,f,a,t);if(s){s=r.fallback,l=e.mode,a=n.child,f=a.sibling;var c={mode:"hidden",children:r.children};return(l&1)===0&&e.child!==a?(r=e.child,r.childLanes=0,r.pendingProps=c,e.deletions=null):(r=Ye(a,c),r.subtreeFlags=a.subtreeFlags&14680064),f!==null?s=Ye(f,s):(s=mt(s,l,t,null),s.flags|=2),s.return=e,r.return=e,r.sibling=s,e.child=r,r=s,s=e.child,l=n.child.memoizedState,l=l===null?x1(t):{baseLanes:l.baseLanes|t,cachePool:null,transitions:l.transitions},s.memoizedState=l,s.childLanes=n.childLanes&~t,e.memoizedState=k1,r}return s=n.child,n=s.sibling,r=Ye(s,{mode:"visible",children:r.children}),(e.mode&1)===0&&(r.lanes=t),r.return=e,r.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=r,e.memoizedState=null,r}function _1(n,e){return e=Pa({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function ja(n,e,t,r){return r!==null&&Ws(r),zt(e,n.child,null,t),n=_1(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function O4(n,e,t,r,a,s,l){if(t)return e.flags&256?(e.flags&=-257,r=h1(Error(o(422))),ja(n,e,l,r)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=r.fallback,a=e.mode,r=Pa({mode:"visible",children:r.children},a,0,null),s=mt(s,a,l,null),s.flags|=2,r.return=e,s.return=e,r.sibling=s,e.child=r,(e.mode&1)!==0&&zt(e,n.child,null,l),e.child.memoizedState=x1(l),e.memoizedState=k1,s);if((e.mode&1)===0)return ja(n,e,l,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var f=r.dgst;return r=f,s=Error(o(419)),r=h1(s,r,void 0),ja(n,e,l,r)}if(f=(l&n.childLanes)!==0,Kn||f){if(r=Tn,r!==null){switch(l&-l){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(r.suspendedLanes|l))!==0?0:a,a!==0&&a!==s.retryLane&&(s.retryLane=a,we(n,a),xe(r,n,a,-1))}return b1(),r=h1(Error(o(421))),ja(n,e,l,r)}return a.data==="$?"?(e.flags|=128,e.child=n.child,e=t3.bind(null,n),a._reactRetry=e,null):(n=s.treeContext,re=Ue(a.nextSibling),te=e,kn=!0,me=null,n!==null&&(le[ie++]=ve,le[ie++]=Ve,le[ie++]=st,ve=n.id,Ve=n.overflow,st=e),e=_1(e,r.children),e.flags|=4096,e)}function g5(n,e,t){n.lanes|=e;var r=n.alternate;r!==null&&(r.lanes|=e),Ys(n.return,e,t)}function y1(n,e,t,r,a){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:a}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=t,s.tailMode=a)}function k5(n,e,t){var r=e.pendingProps,a=r.revealOrder,s=r.tail;if(On(n,e,r.children,t),r=_n.current,(r&2)!==0)r=r&1|2,e.flags|=128;else{if(n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&g5(n,t,e);else if(n.tag===19)g5(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}r&=1}if(cn(_n,r),(e.mode&1)===0)e.memoizedState=null;else switch(a){case"forwards":for(t=e.child,a=null;t!==null;)n=t.alternate,n!==null&&ka(n)===null&&(a=t),t=t.sibling;t=a,t===null?(a=e.child,e.child=null):(a=t.sibling,t.sibling=null),y1(e,!1,a,t,s);break;case"backwards":for(t=null,a=e.child,e.child=null;a!==null;){if(n=a.alternate,n!==null&&ka(n)===null){e.child=a;break}n=a.sibling,a.sibling=t,t=a,a=n}y1(e,!0,t,null,s);break;case"together":y1(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Da(n,e){(e.mode&1)===0&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Ce(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ft|=e.lanes,(t&e.childLanes)===0)return null;if(n!==null&&e.child!==n.child)throw Error(o(153));if(e.child!==null){for(n=e.child,t=Ye(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Ye(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function A4(n,e,t){switch(e.tag){case 3:h5(e),Ct();break;case 5:z2(e);break;case 1:Gn(e.type)&&ia(e);break;case 4:Zs(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,a=e.memoizedProps.value;cn(ha,r._currentValue),r._currentValue=a;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(cn(_n,_n.current&1),e.flags|=128,null):(t&e.child.childLanes)!==0?p5(n,e,t):(cn(_n,_n.current&1),n=Ce(n,e,t),n!==null?n.sibling:null);cn(_n,_n.current&1);break;case 19:if(r=(t&e.childLanes)!==0,(n.flags&128)!==0){if(r)return k5(n,e,t);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),cn(_n,_n.current),r)break;return null;case 22:case 23:return e.lanes=0,f5(n,e,t)}return Ce(n,e,t)}var x5,Q1,_5,y5;x5=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},Q1=function(){},_5=function(n,e,t,r){var a=n.memoizedProps;if(a!==r){n=e.stateNode,ut(Qe.current);var s=null;switch(t){case"input":a=Ya(n,a),r=Ya(n,r),s=[];break;case"select":a=b({},a,{value:void 0}),r=b({},r,{value:void 0}),s=[];break;case"textarea":a=Za(n,a),r=Za(n,r),s=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(n.onclick=aa)}es(t,r);var l;t=null;for(k in a)if(!r.hasOwnProperty(k)&&a.hasOwnProperty(k)&&a[k]!=null)if(k==="style"){var f=a[k];for(l in f)f.hasOwnProperty(l)&&(t||(t={}),t[l]="")}else k!=="dangerouslySetInnerHTML"&&k!=="children"&&k!=="suppressContentEditableWarning"&&k!=="suppressHydrationWarning"&&k!=="autoFocus"&&(x.hasOwnProperty(k)?s||(s=[]):(s=s||[]).push(k,null));for(k in r){var c=r[k];if(f=a!=null?a[k]:void 0,r.hasOwnProperty(k)&&c!==f&&(c!=null||f!=null))if(k==="style")if(f){for(l in f)!f.hasOwnProperty(l)||c&&c.hasOwnProperty(l)||(t||(t={}),t[l]="");for(l in c)c.hasOwnProperty(l)&&f[l]!==c[l]&&(t||(t={}),t[l]=c[l])}else t||(s||(s=[]),s.push(k,t)),t=c;else k==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,f=f?f.__html:void 0,c!=null&&f!==c&&(s=s||[]).push(k,c)):k==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(k,""+c):k!=="suppressContentEditableWarning"&&k!=="suppressHydrationWarning"&&(x.hasOwnProperty(k)?(c!=null&&k==="onScroll"&&mn("scroll",n),s||f===c||(s=[])):(s=s||[]).push(k,c))}t&&(s=s||[]).push("style",t);var k=s;(e.updateQueue=k)&&(e.flags|=4)}},y5=function(n,e,t,r){t!==r&&(e.flags|=4)};function Sr(n,e){if(!kn)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:r.sibling=null}}function Fn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,r=0;if(e)for(var a=n.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=n,a=a.sibling;else for(a=n.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=n,a=a.sibling;return n.subtreeFlags|=r,n.childLanes=t,e}function B4(n,e,t){var r=e.pendingProps;switch(Os(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fn(e),null;case 1:return Gn(e.type)&&la(),Fn(e),null;case 3:return r=e.stateNode,Nt(),pn(Hn),pn(Un),t1(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(n===null||n.child===null)&&(da(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,me!==null&&(E1(me),me=null))),Q1(n,e),Fn(e),null;case 5:n1(e);var a=ut(xr.current);if(t=e.type,n!==null&&e.stateNode!=null)_5(n,e,t,r,a),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(o(166));return Fn(e),null}if(n=ut(Qe.current),da(e)){r=e.stateNode,t=e.type;var s=e.memoizedProps;switch(r[ye]=e,r[hr]=s,n=(e.mode&1)!==0,t){case"dialog":mn("cancel",r),mn("close",r);break;case"iframe":case"object":case"embed":mn("load",r);break;case"video":case"audio":for(a=0;a<fr.length;a++)mn(fr[a],r);break;case"source":mn("error",r);break;case"img":case"image":case"link":mn("error",r),mn("load",r);break;case"details":mn("toggle",r);break;case"input":nl(r,s),mn("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},mn("invalid",r);break;case"textarea":rl(r,s),mn("invalid",r)}es(t,s),a=null;for(var l in s)if(s.hasOwnProperty(l)){var f=s[l];l==="children"?typeof f=="string"?r.textContent!==f&&(s.suppressHydrationWarning!==!0&&ra(r.textContent,f,n),a=["children",f]):typeof f=="number"&&r.textContent!==""+f&&(s.suppressHydrationWarning!==!0&&ra(r.textContent,f,n),a=["children",""+f]):x.hasOwnProperty(l)&&f!=null&&l==="onScroll"&&mn("scroll",r)}switch(t){case"input":Nr(r),tl(r,s,!0);break;case"textarea":Nr(r),sl(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=aa)}r=a,e.updateQueue=r,r!==null&&(e.flags|=4)}else{l=a.nodeType===9?a:a.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ll(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=l.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof r.is=="string"?n=l.createElement(t,{is:r.is}):(n=l.createElement(t),t==="select"&&(l=n,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):n=l.createElementNS(n,t),n[ye]=e,n[hr]=r,x5(n,e,!1,!1),e.stateNode=n;n:{switch(l=ts(t,r),t){case"dialog":mn("cancel",n),mn("close",n),a=r;break;case"iframe":case"object":case"embed":mn("load",n),a=r;break;case"video":case"audio":for(a=0;a<fr.length;a++)mn(fr[a],n);a=r;break;case"source":mn("error",n),a=r;break;case"img":case"image":case"link":mn("error",n),mn("load",n),a=r;break;case"details":mn("toggle",n),a=r;break;case"input":nl(n,r),a=Ya(n,r),mn("invalid",n);break;case"option":a=r;break;case"select":n._wrapperState={wasMultiple:!!r.multiple},a=b({},r,{value:void 0}),mn("invalid",n);break;case"textarea":rl(n,r),a=Za(n,r),mn("invalid",n);break;default:a=r}es(t,a),f=a;for(s in f)if(f.hasOwnProperty(s)){var c=f[s];s==="style"?ol(n,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&il(n,c)):s==="children"?typeof c=="string"?(t!=="textarea"||c!=="")&&Bt(n,c):typeof c=="number"&&Bt(n,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(x.hasOwnProperty(s)?c!=null&&s==="onScroll"&&mn("scroll",n):c!=null&&Qn(n,s,c,l))}switch(t){case"input":Nr(n),tl(n,r,!1);break;case"textarea":Nr(n),sl(n);break;case"option":r.value!=null&&n.setAttribute("value",""+ln(r.value));break;case"select":n.multiple=!!r.multiple,s=r.value,s!=null?pt(n,!!r.multiple,s,!1):r.defaultValue!=null&&pt(n,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(n.onclick=aa)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break n;case"img":r=!0;break n;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Fn(e),null;case 6:if(n&&e.stateNode!=null)y5(n,e,n.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(o(166));if(t=ut(xr.current),ut(Qe.current),da(e)){if(r=e.stateNode,t=e.memoizedProps,r[ye]=e,(s=r.nodeValue!==t)&&(n=te,n!==null))switch(n.tag){case 3:ra(r.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ra(r.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[ye]=e,e.stateNode=r}return Fn(e),null;case 13:if(pn(_n),r=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(kn&&re!==null&&(e.mode&1)!==0&&(e.flags&128)===0)S2(),Ct(),e.flags|=98560,s=!1;else if(s=da(e),r!==null&&r.dehydrated!==null){if(n===null){if(!s)throw Error(o(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(o(317));s[ye]=e}else Ct(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Fn(e),s=!1}else me!==null&&(E1(me),me=null),s=!0;if(!s)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=t,e):(r=r!==null,r!==(n!==null&&n.memoizedState!==null)&&r&&(e.child.flags|=8192,(e.mode&1)!==0&&(n===null||(_n.current&1)!==0?Cn===0&&(Cn=3):b1())),e.updateQueue!==null&&(e.flags|=4),Fn(e),null);case 4:return Nt(),Q1(n,e),n===null&&dr(e.stateNode.containerInfo),Fn(e),null;case 10:return Ks(e.type._context),Fn(e),null;case 17:return Gn(e.type)&&la(),Fn(e),null;case 19:if(pn(_n),s=e.memoizedState,s===null)return Fn(e),null;if(r=(e.flags&128)!==0,l=s.rendering,l===null)if(r)Sr(s,!1);else{if(Cn!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(l=ka(n),l!==null){for(e.flags|=128,Sr(s,!1),r=l.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=t,t=e.child;t!==null;)s=t,n=r,s.flags&=14680066,l=s.alternate,l===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=l.childLanes,s.lanes=l.lanes,s.child=l.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=l.memoizedProps,s.memoizedState=l.memoizedState,s.updateQueue=l.updateQueue,s.type=l.type,n=l.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return cn(_n,_n.current&1|2),e.child}n=n.sibling}s.tail!==null&&Dn()>qt&&(e.flags|=128,r=!0,Sr(s,!1),e.lanes=4194304)}else{if(!r)if(n=ka(l),n!==null){if(e.flags|=128,r=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Sr(s,!0),s.tail===null&&s.tailMode==="hidden"&&!l.alternate&&!kn)return Fn(e),null}else 2*Dn()-s.renderingStartTime>qt&&t!==1073741824&&(e.flags|=128,r=!0,Sr(s,!1),e.lanes=4194304);s.isBackwards?(l.sibling=e.child,e.child=l):(t=s.last,t!==null?t.sibling=l:e.child=l,s.last=l)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Dn(),e.sibling=null,t=_n.current,cn(_n,r?t&1|2:t&1),e):(Fn(e),null);case 22:case 23:return N1(),r=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==r&&(e.flags|=8192),r&&(e.mode&1)!==0?(ae&1073741824)!==0&&(Fn(e),e.subtreeFlags&6&&(e.flags|=8192)):Fn(e),null;case 24:return null;case 25:return null}throw Error(o(156,e.tag))}function W4(n,e){switch(Os(e),e.tag){case 1:return Gn(e.type)&&la(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Nt(),pn(Hn),pn(Un),t1(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 5:return n1(e),null;case 13:if(pn(_n),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(o(340));Ct()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return pn(_n),null;case 4:return Nt(),null;case 10:return Ks(e.type._context),null;case 22:case 23:return N1(),null;case 24:return null;default:return null}}var va=!1,$n=!1,H4=typeof WeakSet=="function"?WeakSet:Set,N=null;function It(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){jn(n,e,r)}else t.current=null}function L1(n,e,t){try{t()}catch(r){jn(n,e,r)}}var Q5=!1;function G4(n,e){if(Ns=Wr,n=Zl(),vs(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else n:{t=(t=n.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var a=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break n}var l=0,f=-1,c=-1,k=0,L=0,j=n,y=null;e:for(;;){for(var C;j!==t||a!==0&&j.nodeType!==3||(f=l+a),j!==s||r!==0&&j.nodeType!==3||(c=l+r),j.nodeType===3&&(l+=j.nodeValue.length),(C=j.firstChild)!==null;)y=j,j=C;for(;;){if(j===n)break e;if(y===t&&++k===a&&(f=l),y===s&&++L===r&&(c=l),(C=j.nextSibling)!==null)break;j=y,y=j.parentNode}j=C}t=f===-1||c===-1?null:{start:f,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(bs={focusedElem:n,selectionRange:t},Wr=!1,N=e;N!==null;)if(e=N,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,N=n;else for(;N!==null;){e=N;try{var P=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(P!==null){var U=P.memoizedProps,vn=P.memoizedState,p=e.stateNode,h=p.getSnapshotBeforeUpdate(e.elementType===e.type?U:pe(e.type,U),vn);p.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var g=e.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(o(163))}}catch(v){jn(e,e.return,v)}if(n=e.sibling,n!==null){n.return=e.return,N=n;break}N=e.return}return P=Q5,Q5=!1,P}function jr(n,e,t){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&n)===n){var s=a.destroy;a.destroy=void 0,s!==void 0&&L1(e,t,s)}a=a.next}while(a!==r)}}function Va(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var r=t.create;t.destroy=r()}t=t.next}while(t!==e)}}function S1(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function L5(n){var e=n.alternate;e!==null&&(n.alternate=null,L5(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ye],delete e[hr],delete e[Us],delete e[C4],delete e[z4])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function S5(n){return n.tag===5||n.tag===3||n.tag===4}function j5(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||S5(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function j1(n,e,t){var r=n.tag;if(r===5||r===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=aa));else if(r!==4&&(n=n.child,n!==null))for(j1(n,e,t),n=n.sibling;n!==null;)j1(n,e,t),n=n.sibling}function D1(n,e,t){var r=n.tag;if(r===5||r===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(r!==4&&(n=n.child,n!==null))for(D1(n,e,t),n=n.sibling;n!==null;)D1(n,e,t),n=n.sibling}var In=null,ge=!1;function Be(n,e,t){for(t=t.child;t!==null;)D5(n,e,t),t=t.sibling}function D5(n,e,t){if(_e&&typeof _e.onCommitFiberUnmount=="function")try{_e.onCommitFiberUnmount(Rr,t)}catch{}switch(t.tag){case 5:$n||It(t,e);case 6:var r=In,a=ge;In=null,Be(n,e,t),In=r,ge=a,In!==null&&(ge?(n=In,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):In.removeChild(t.stateNode));break;case 18:In!==null&&(ge?(n=In,t=t.stateNode,n.nodeType===8?qs(n.parentNode,t):n.nodeType===1&&qs(n,t),tr(n)):qs(In,t.stateNode));break;case 4:r=In,a=ge,In=t.stateNode.containerInfo,ge=!0,Be(n,e,t),In=r,ge=a;break;case 0:case 11:case 14:case 15:if(!$n&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var s=a,l=s.destroy;s=s.tag,l!==void 0&&((s&2)!==0||(s&4)!==0)&&L1(t,e,l),a=a.next}while(a!==r)}Be(n,e,t);break;case 1:if(!$n&&(It(t,e),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(f){jn(t,e,f)}Be(n,e,t);break;case 21:Be(n,e,t);break;case 22:t.mode&1?($n=(r=$n)||t.memoizedState!==null,Be(n,e,t),$n=r):Be(n,e,t);break;default:Be(n,e,t)}}function v5(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new H4),e.forEach(function(r){var a=r3.bind(null,n,r);t.has(r)||(t.add(r),r.then(a,a))})}}function ke(n,e){var t=e.deletions;if(t!==null)for(var r=0;r<t.length;r++){var a=t[r];try{var s=n,l=e,f=l;n:for(;f!==null;){switch(f.tag){case 5:In=f.stateNode,ge=!1;break n;case 3:In=f.stateNode.containerInfo,ge=!0;break n;case 4:In=f.stateNode.containerInfo,ge=!0;break n}f=f.return}if(In===null)throw Error(o(160));D5(s,l,a),In=null,ge=!1;var c=a.alternate;c!==null&&(c.return=null),a.return=null}catch(k){jn(a,e,k)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)V5(e,n),e=e.sibling}function V5(n,e){var t=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ke(e,n),Se(n),r&4){try{jr(3,n,n.return),Va(3,n)}catch(U){jn(n,n.return,U)}try{jr(5,n,n.return)}catch(U){jn(n,n.return,U)}}break;case 1:ke(e,n),Se(n),r&512&&t!==null&&It(t,t.return);break;case 5:if(ke(e,n),Se(n),r&512&&t!==null&&It(t,t.return),n.flags&32){var a=n.stateNode;try{Bt(a,"")}catch(U){jn(n,n.return,U)}}if(r&4&&(a=n.stateNode,a!=null)){var s=n.memoizedProps,l=t!==null?t.memoizedProps:s,f=n.type,c=n.updateQueue;if(n.updateQueue=null,c!==null)try{f==="input"&&s.type==="radio"&&s.name!=null&&el(a,s),ts(f,l);var k=ts(f,s);for(l=0;l<c.length;l+=2){var L=c[l],j=c[l+1];L==="style"?ol(a,j):L==="dangerouslySetInnerHTML"?il(a,j):L==="children"?Bt(a,j):Qn(a,L,j,k)}switch(f){case"input":Xa(a,s);break;case"textarea":al(a,s);break;case"select":var y=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!s.multiple;var C=s.value;C!=null?pt(a,!!s.multiple,C,!1):y!==!!s.multiple&&(s.defaultValue!=null?pt(a,!!s.multiple,s.defaultValue,!0):pt(a,!!s.multiple,s.multiple?[]:"",!1))}a[hr]=s}catch(U){jn(n,n.return,U)}}break;case 6:if(ke(e,n),Se(n),r&4){if(n.stateNode===null)throw Error(o(162));a=n.stateNode,s=n.memoizedProps;try{a.nodeValue=s}catch(U){jn(n,n.return,U)}}break;case 3:if(ke(e,n),Se(n),r&4&&t!==null&&t.memoizedState.isDehydrated)try{tr(e.containerInfo)}catch(U){jn(n,n.return,U)}break;case 4:ke(e,n),Se(n);break;case 13:ke(e,n),Se(n),a=n.child,a.flags&8192&&(s=a.memoizedState!==null,a.stateNode.isHidden=s,!s||a.alternate!==null&&a.alternate.memoizedState!==null||(w1=Dn())),r&4&&v5(n);break;case 22:if(L=t!==null&&t.memoizedState!==null,n.mode&1?($n=(k=$n)||L,ke(e,n),$n=k):ke(e,n),Se(n),r&8192){if(k=n.memoizedState!==null,(n.stateNode.isHidden=k)&&!L&&(n.mode&1)!==0)for(N=n,L=n.child;L!==null;){for(j=N=L;N!==null;){switch(y=N,C=y.child,y.tag){case 0:case 11:case 14:case 15:jr(4,y,y.return);break;case 1:It(y,y.return);var P=y.stateNode;if(typeof P.componentWillUnmount=="function"){r=y,t=y.return;try{e=r,P.props=e.memoizedProps,P.state=e.memoizedState,P.componentWillUnmount()}catch(U){jn(r,t,U)}}break;case 5:It(y,y.return);break;case 22:if(y.memoizedState!==null){C5(j);continue}}C!==null?(C.return=y,N=C):C5(j)}L=L.sibling}n:for(L=null,j=n;;){if(j.tag===5){if(L===null){L=j;try{a=j.stateNode,k?(s=a.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(f=j.stateNode,c=j.memoizedProps.style,l=c!=null&&c.hasOwnProperty("display")?c.display:null,f.style.display=ul("display",l))}catch(U){jn(n,n.return,U)}}}else if(j.tag===6){if(L===null)try{j.stateNode.nodeValue=k?"":j.memoizedProps}catch(U){jn(n,n.return,U)}}else if((j.tag!==22&&j.tag!==23||j.memoizedState===null||j===n)&&j.child!==null){j.child.return=j,j=j.child;continue}if(j===n)break n;for(;j.sibling===null;){if(j.return===null||j.return===n)break n;L===j&&(L=null),j=j.return}L===j&&(L=null),j.sibling.return=j.return,j=j.sibling}}break;case 19:ke(e,n),Se(n),r&4&&v5(n);break;case 21:break;default:ke(e,n),Se(n)}}function Se(n){var e=n.flags;if(e&2){try{n:{for(var t=n.return;t!==null;){if(S5(t)){var r=t;break n}t=t.return}throw Error(o(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(Bt(a,""),r.flags&=-33);var s=j5(n);D1(n,s,a);break;case 3:case 4:var l=r.stateNode.containerInfo,f=j5(n);j1(n,f,l);break;default:throw Error(o(161))}}catch(c){jn(n,n.return,c)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function K4(n,e,t){N=n,w5(n)}function w5(n,e,t){for(var r=(n.mode&1)!==0;N!==null;){var a=N,s=a.child;if(a.tag===22&&r){var l=a.memoizedState!==null||va;if(!l){var f=a.alternate,c=f!==null&&f.memoizedState!==null||$n;f=va;var k=$n;if(va=l,($n=c)&&!k)for(N=a;N!==null;)l=N,c=l.child,l.tag===22&&l.memoizedState!==null?z5(a):c!==null?(c.return=l,N=c):z5(a);for(;s!==null;)N=s,w5(s),s=s.sibling;N=a,va=f,$n=k}M5(n)}else(a.subtreeFlags&8772)!==0&&s!==null?(s.return=a,N=s):M5(n)}}function M5(n){for(;N!==null;){var e=N;if((e.flags&8772)!==0){var t=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:$n||Va(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!$n)if(t===null)r.componentDidMount();else{var a=e.elementType===e.type?t.memoizedProps:pe(e.type,t.memoizedProps);r.componentDidUpdate(a,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&C2(e,s,r);break;case 3:var l=e.updateQueue;if(l!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}C2(e,l,t)}break;case 5:var f=e.stateNode;if(t===null&&e.flags&4){t=f;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&t.focus();break;case"img":c.src&&(t.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var k=e.alternate;if(k!==null){var L=k.memoizedState;if(L!==null){var j=L.dehydrated;j!==null&&tr(j)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(o(163))}$n||e.flags&512&&S1(e)}catch(y){jn(e,e.return,y)}}if(e===n){N=null;break}if(t=e.sibling,t!==null){t.return=e.return,N=t;break}N=e.return}}function C5(n){for(;N!==null;){var e=N;if(e===n){N=null;break}var t=e.sibling;if(t!==null){t.return=e.return,N=t;break}N=e.return}}function z5(n){for(;N!==null;){var e=N;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Va(4,e)}catch(c){jn(e,t,c)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var a=e.return;try{r.componentDidMount()}catch(c){jn(e,a,c)}}var s=e.return;try{S1(e)}catch(c){jn(e,s,c)}break;case 5:var l=e.return;try{S1(e)}catch(c){jn(e,l,c)}}}catch(c){jn(e,e.return,c)}if(e===n){N=null;break}var f=e.sibling;if(f!==null){f.return=e.return,N=f;break}N=e.return}}var Y4=Math.ceil,wa=on.ReactCurrentDispatcher,v1=on.ReactCurrentOwner,fe=on.ReactCurrentBatchConfig,en=0,Tn=null,wn=null,Pn=0,ae=0,Pt=Re(0),Cn=0,Dr=null,ft=0,Ma=0,V1=0,vr=null,Yn=null,w1=0,qt=1/0,ze=null,Ca=!1,M1=null,We=null,za=!1,He=null,Ea=0,Vr=0,C1=null,Ta=-1,Na=0;function An(){return(en&6)!==0?Dn():Ta!==-1?Ta:Ta=Dn()}function Ge(n){return(n.mode&1)===0?1:(en&2)!==0&&Pn!==0?Pn&-Pn:T4.transition!==null?(Na===0&&(Na=jl()),Na):(n=un,n!==0||(n=window.event,n=n===void 0?16:Tl(n.type)),n)}function xe(n,e,t,r){if(50<Vr)throw Vr=0,C1=null,Error(o(185));Xt(n,t,r),((en&2)===0||n!==Tn)&&(n===Tn&&((en&2)===0&&(Ma|=t),Cn===4&&Ke(n,Pn)),Xn(n,r),t===1&&en===0&&(e.mode&1)===0&&(qt=Dn()+500,ua&&$e()))}function Xn(n,e){var t=n.callbackNode;T0(n,e);var r=Or(n,n===Tn?Pn:0);if(r===0)t!==null&&Ql(t),n.callbackNode=null,n.callbackPriority=0;else if(e=r&-r,n.callbackPriority!==e){if(t!=null&&Ql(t),e===1)n.tag===0?E4(T5.bind(null,n)):x2(T5.bind(null,n)),w4(function(){(en&6)===0&&$e()}),t=null;else{switch(Dl(r)){case 1:t=os;break;case 4:t=Ll;break;case 16:t=Ur;break;case 536870912:t=Sl;break;default:t=Ur}t=F5(t,E5.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function E5(n,e){if(Ta=-1,Na=0,(en&6)!==0)throw Error(o(327));var t=n.callbackNode;if(Ut()&&n.callbackNode!==t)return null;var r=Or(n,n===Tn?Pn:0);if(r===0)return null;if((r&30)!==0||(r&n.expiredLanes)!==0||e)e=ba(n,r);else{e=r;var a=en;en|=2;var s=b5();(Tn!==n||Pn!==e)&&(ze=null,qt=Dn()+500,ct(n,e));do try{Z4();break}catch(f){N5(n,f)}while(!0);Gs(),wa.current=s,en=a,wn!==null?e=0:(Tn=null,Pn=0,e=Cn)}if(e!==0){if(e===2&&(a=fs(n),a!==0&&(r=a,e=z1(n,a))),e===1)throw t=Dr,ct(n,0),Ke(n,r),Xn(n,Dn()),t;if(e===6)Ke(n,r);else{if(a=n.current.alternate,(r&30)===0&&!X4(a)&&(e=ba(n,r),e===2&&(s=fs(n),s!==0&&(r=s,e=z1(n,s))),e===1))throw t=Dr,ct(n,0),Ke(n,r),Xn(n,Dn()),t;switch(n.finishedWork=a,n.finishedLanes=r,e){case 0:case 1:throw Error(o(345));case 2:ht(n,Yn,ze);break;case 3:if(Ke(n,r),(r&130023424)===r&&(e=w1+500-Dn(),10<e)){if(Or(n,0)!==0)break;if(a=n.suspendedLanes,(a&r)!==r){An(),n.pingedLanes|=n.suspendedLanes&a;break}n.timeoutHandle=Ps(ht.bind(null,n,Yn,ze),e);break}ht(n,Yn,ze);break;case 4:if(Ke(n,r),(r&4194240)===r)break;for(e=n.eventTimes,a=-1;0<r;){var l=31-ce(r);s=1<<l,l=e[l],l>a&&(a=l),r&=~s}if(r=a,r=Dn()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Y4(r/1960))-r,10<r){n.timeoutHandle=Ps(ht.bind(null,n,Yn,ze),r);break}ht(n,Yn,ze);break;case 5:ht(n,Yn,ze);break;default:throw Error(o(329))}}}return Xn(n,Dn()),n.callbackNode===t?E5.bind(null,n):null}function z1(n,e){var t=vr;return n.current.memoizedState.isDehydrated&&(ct(n,e).flags|=256),n=ba(n,e),n!==2&&(e=Yn,Yn=t,e!==null&&E1(e)),n}function E1(n){Yn===null?Yn=n:Yn.push.apply(Yn,n)}function X4(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var a=t[r],s=a.getSnapshot;a=a.value;try{if(!he(s(),a))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ke(n,e){for(e&=~V1,e&=~Ma,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-ce(e),r=1<<t;n[t]=-1,e&=~r}}function T5(n){if((en&6)!==0)throw Error(o(327));Ut();var e=Or(n,0);if((e&1)===0)return Xn(n,Dn()),null;var t=ba(n,e);if(n.tag!==0&&t===2){var r=fs(n);r!==0&&(e=r,t=z1(n,r))}if(t===1)throw t=Dr,ct(n,0),Ke(n,e),Xn(n,Dn()),t;if(t===6)throw Error(o(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ht(n,Yn,ze),Xn(n,Dn()),null}function T1(n,e){var t=en;en|=1;try{return n(e)}finally{en=t,en===0&&(qt=Dn()+500,ua&&$e())}}function dt(n){He!==null&&He.tag===0&&(en&6)===0&&Ut();var e=en;en|=1;var t=fe.transition,r=un;try{if(fe.transition=null,un=1,n)return n()}finally{un=r,fe.transition=t,en=e,(en&6)===0&&$e()}}function N1(){ae=Pt.current,pn(Pt)}function ct(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,V4(t)),wn!==null)for(t=wn.return;t!==null;){var r=t;switch(Os(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&la();break;case 3:Nt(),pn(Hn),pn(Un),t1();break;case 5:n1(r);break;case 4:Nt();break;case 13:pn(_n);break;case 19:pn(_n);break;case 10:Ks(r.type._context);break;case 22:case 23:N1()}t=t.return}if(Tn=n,wn=n=Ye(n.current,null),Pn=ae=e,Cn=0,Dr=null,V1=Ma=ft=0,Yn=vr=null,it!==null){for(e=0;e<it.length;e++)if(t=it[e],r=t.interleaved,r!==null){t.interleaved=null;var a=r.next,s=t.pending;if(s!==null){var l=s.next;s.next=a,r.next=l}t.pending=r}it=null}return n}function N5(n,e){do{var t=wn;try{if(Gs(),xa.current=La,_a){for(var r=yn.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}_a=!1}if(ot=0,En=Mn=yn=null,_r=!1,yr=0,v1.current=null,t===null||t.return===null){Cn=1,Dr=e,wn=null;break}n:{var s=n,l=t.return,f=t,c=e;if(e=Pn,f.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var k=c,L=f,j=L.tag;if((L.mode&1)===0&&(j===0||j===11||j===15)){var y=L.alternate;y?(L.updateQueue=y.updateQueue,L.memoizedState=y.memoizedState,L.lanes=y.lanes):(L.updateQueue=null,L.memoizedState=null)}var C=s5(l);if(C!==null){C.flags&=-257,l5(C,l,f,s,e),C.mode&1&&a5(s,k,e),e=C,c=k;var P=e.updateQueue;if(P===null){var U=new Set;U.add(c),e.updateQueue=U}else P.add(c);break n}else{if((e&1)===0){a5(s,k,e),b1();break n}c=Error(o(426))}}else if(kn&&f.mode&1){var vn=s5(l);if(vn!==null){(vn.flags&65536)===0&&(vn.flags|=256),l5(vn,l,f,s,e),Ws(bt(c,f));break n}}s=c=bt(c,f),Cn!==4&&(Cn=2),vr===null?vr=[s]:vr.push(s),s=l;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=t5(s,c,e);M2(s,p);break n;case 1:f=c;var h=s.type,g=s.stateNode;if((s.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(We===null||!We.has(g)))){s.flags|=65536,e&=-e,s.lanes|=e;var v=r5(s,f,e);M2(s,v);break n}}s=s.return}while(s!==null)}P5(t)}catch(R){e=R,wn===t&&t!==null&&(wn=t=t.return);continue}break}while(!0)}function b5(){var n=wa.current;return wa.current=La,n===null?La:n}function b1(){(Cn===0||Cn===3||Cn===2)&&(Cn=4),Tn===null||(ft&268435455)===0&&(Ma&268435455)===0||Ke(Tn,Pn)}function ba(n,e){var t=en;en|=2;var r=b5();(Tn!==n||Pn!==e)&&(ze=null,ct(n,e));do try{J4();break}catch(a){N5(n,a)}while(!0);if(Gs(),en=t,wa.current=r,wn!==null)throw Error(o(261));return Tn=null,Pn=0,Cn}function J4(){for(;wn!==null;)I5(wn)}function Z4(){for(;wn!==null&&!j0();)I5(wn)}function I5(n){var e=R5(n.alternate,n,ae);n.memoizedProps=n.pendingProps,e===null?P5(n):wn=e,v1.current=null}function P5(n){var e=n;do{var t=e.alternate;if(n=e.return,(e.flags&32768)===0){if(t=B4(t,e,ae),t!==null){wn=t;return}}else{if(t=W4(t,e),t!==null){t.flags&=32767,wn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Cn=6,wn=null;return}}if(e=e.sibling,e!==null){wn=e;return}wn=e=n}while(e!==null);Cn===0&&(Cn=5)}function ht(n,e,t){var r=un,a=fe.transition;try{fe.transition=null,un=1,n3(n,e,t,r)}finally{fe.transition=a,un=r}return null}function n3(n,e,t,r){do Ut();while(He!==null);if((en&6)!==0)throw Error(o(327));t=n.finishedWork;var a=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(o(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(N0(n,s),n===Tn&&(wn=Tn=null,Pn=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||za||(za=!0,F5(Ur,function(){return Ut(),null})),s=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||s){s=fe.transition,fe.transition=null;var l=un;un=1;var f=en;en|=4,v1.current=null,G4(n,t),V5(t,n),y4(bs),Wr=!!Ns,bs=Ns=null,n.current=t,K4(t),D0(),en=f,un=l,fe.transition=s}else n.current=t;if(za&&(za=!1,He=n,Ea=a),s=n.pendingLanes,s===0&&(We=null),w0(t.stateNode),Xn(n,Dn()),e!==null)for(r=n.onRecoverableError,t=0;t<e.length;t++)a=e[t],r(a.value,{componentStack:a.stack,digest:a.digest});if(Ca)throw Ca=!1,n=M1,M1=null,n;return(Ea&1)!==0&&n.tag!==0&&Ut(),s=n.pendingLanes,(s&1)!==0?n===C1?Vr++:(Vr=0,C1=n):Vr=0,$e(),null}function Ut(){if(He!==null){var n=Dl(Ea),e=fe.transition,t=un;try{if(fe.transition=null,un=16>n?16:n,He===null)var r=!1;else{if(n=He,He=null,Ea=0,(en&6)!==0)throw Error(o(331));var a=en;for(en|=4,N=n.current;N!==null;){var s=N,l=s.child;if((N.flags&16)!==0){var f=s.deletions;if(f!==null){for(var c=0;c<f.length;c++){var k=f[c];for(N=k;N!==null;){var L=N;switch(L.tag){case 0:case 11:case 15:jr(8,L,s)}var j=L.child;if(j!==null)j.return=L,N=j;else for(;N!==null;){L=N;var y=L.sibling,C=L.return;if(L5(L),L===k){N=null;break}if(y!==null){y.return=C,N=y;break}N=C}}}var P=s.alternate;if(P!==null){var U=P.child;if(U!==null){P.child=null;do{var vn=U.sibling;U.sibling=null,U=vn}while(U!==null)}}N=s}}if((s.subtreeFlags&2064)!==0&&l!==null)l.return=s,N=l;else n:for(;N!==null;){if(s=N,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:jr(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,N=p;break n}N=s.return}}var h=n.current;for(N=h;N!==null;){l=N;var g=l.child;if((l.subtreeFlags&2064)!==0&&g!==null)g.return=l,N=g;else n:for(l=h;N!==null;){if(f=N,(f.flags&2048)!==0)try{switch(f.tag){case 0:case 11:case 15:Va(9,f)}}catch(R){jn(f,f.return,R)}if(f===l){N=null;break n}var v=f.sibling;if(v!==null){v.return=f.return,N=v;break n}N=f.return}}if(en=a,$e(),_e&&typeof _e.onPostCommitFiberRoot=="function")try{_e.onPostCommitFiberRoot(Rr,n)}catch{}r=!0}return r}finally{un=t,fe.transition=e}}return!1}function q5(n,e,t){e=bt(t,e),e=t5(n,e,1),n=Ae(n,e,1),e=An(),n!==null&&(Xt(n,1,e),Xn(n,e))}function jn(n,e,t){if(n.tag===3)q5(n,n,t);else for(;e!==null;){if(e.tag===3){q5(e,n,t);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(We===null||!We.has(r))){n=bt(t,n),n=r5(e,n,1),e=Ae(e,n,1),n=An(),e!==null&&(Xt(e,1,n),Xn(e,n));break}}e=e.return}}function e3(n,e,t){var r=n.pingCache;r!==null&&r.delete(e),e=An(),n.pingedLanes|=n.suspendedLanes&t,Tn===n&&(Pn&t)===t&&(Cn===4||Cn===3&&(Pn&130023424)===Pn&&500>Dn()-w1?ct(n,0):V1|=t),Xn(n,e)}function U5(n,e){e===0&&((n.mode&1)===0?e=1:(e=$r,$r<<=1,($r&130023424)===0&&($r=4194304)));var t=An();n=we(n,e),n!==null&&(Xt(n,e,t),Xn(n,t))}function t3(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),U5(n,t)}function r3(n,e){var t=0;switch(n.tag){case 13:var r=n.stateNode,a=n.memoizedState;a!==null&&(t=a.retryLane);break;case 19:r=n.stateNode;break;default:throw Error(o(314))}r!==null&&r.delete(e),U5(n,t)}var R5;R5=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Hn.current)Kn=!0;else{if((n.lanes&t)===0&&(e.flags&128)===0)return Kn=!1,A4(n,e,t);Kn=(n.flags&131072)!==0}else Kn=!1,kn&&(e.flags&1048576)!==0&&_2(e,fa,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Da(n,e),n=e.pendingProps;var a=Vt(e,Un.current);Tt(e,t),a=s1(null,e,r,n,a,t);var s=l1();return e.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Gn(r)?(s=!0,ia(e)):s=!1,e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,Js(e),a.updater=Sa,e.stateNode=a,a._reactInternals=e,c1(e,r,n,t),e=g1(null,e,r,!0,s,t)):(e.tag=0,kn&&s&&$s(e),On(null,e,a,t),e=e.child),e;case 16:r=e.elementType;n:{switch(Da(n,e),n=e.pendingProps,a=r._init,r=a(r._payload),e.type=r,a=e.tag=s3(r),n=pe(r,n),a){case 0:e=p1(null,e,r,n,t);break n;case 1:e=c5(null,e,r,n,t);break n;case 11:e=i5(null,e,r,n,t);break n;case 14:e=u5(null,e,r,pe(r.type,n),t);break n}throw Error(o(306,r,""))}return e;case 0:return r=e.type,a=e.pendingProps,a=e.elementType===r?a:pe(r,a),p1(n,e,r,a,t);case 1:return r=e.type,a=e.pendingProps,a=e.elementType===r?a:pe(r,a),c5(n,e,r,a,t);case 3:n:{if(h5(e),n===null)throw Error(o(387));r=e.pendingProps,s=e.memoizedState,a=s.element,w2(n,e),ga(e,r,null,t);var l=e.memoizedState;if(r=l.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){a=bt(Error(o(423)),e),e=m5(n,e,r,t,a);break n}else if(r!==a){a=bt(Error(o(424)),e),e=m5(n,e,r,t,a);break n}else for(re=Ue(e.stateNode.containerInfo.firstChild),te=e,kn=!0,me=null,t=v2(e,null,r,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ct(),r===a){e=Ce(n,e,t);break n}On(n,e,r,t)}e=e.child}return e;case 5:return z2(e),n===null&&Bs(e),r=e.type,a=e.pendingProps,s=n!==null?n.memoizedProps:null,l=a.children,Is(r,a)?l=null:s!==null&&Is(r,s)&&(e.flags|=32),d5(n,e),On(n,e,l,t),e.child;case 6:return n===null&&Bs(e),null;case 13:return p5(n,e,t);case 4:return Zs(e,e.stateNode.containerInfo),r=e.pendingProps,n===null?e.child=zt(e,null,r,t):On(n,e,r,t),e.child;case 11:return r=e.type,a=e.pendingProps,a=e.elementType===r?a:pe(r,a),i5(n,e,r,a,t);case 7:return On(n,e,e.pendingProps,t),e.child;case 8:return On(n,e,e.pendingProps.children,t),e.child;case 12:return On(n,e,e.pendingProps.children,t),e.child;case 10:n:{if(r=e.type._context,a=e.pendingProps,s=e.memoizedProps,l=a.value,cn(ha,r._currentValue),r._currentValue=l,s!==null)if(he(s.value,l)){if(s.children===a.children&&!Hn.current){e=Ce(n,e,t);break n}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var f=s.dependencies;if(f!==null){l=s.child;for(var c=f.firstContext;c!==null;){if(c.context===r){if(s.tag===1){c=Me(-1,t&-t),c.tag=2;var k=s.updateQueue;if(k!==null){k=k.shared;var L=k.pending;L===null?c.next=c:(c.next=L.next,L.next=c),k.pending=c}}s.lanes|=t,c=s.alternate,c!==null&&(c.lanes|=t),Ys(s.return,t,e),f.lanes|=t;break}c=c.next}}else if(s.tag===10)l=s.type===e.type?null:s.child;else if(s.tag===18){if(l=s.return,l===null)throw Error(o(341));l.lanes|=t,f=l.alternate,f!==null&&(f.lanes|=t),Ys(l,t,e),l=s.sibling}else l=s.child;if(l!==null)l.return=s;else for(l=s;l!==null;){if(l===e){l=null;break}if(s=l.sibling,s!==null){s.return=l.return,l=s;break}l=l.return}s=l}On(n,e,a.children,t),e=e.child}return e;case 9:return a=e.type,r=e.pendingProps.children,Tt(e,t),a=ue(a),r=r(a),e.flags|=1,On(n,e,r,t),e.child;case 14:return r=e.type,a=pe(r,e.pendingProps),a=pe(r.type,a),u5(n,e,r,a,t);case 15:return o5(n,e,e.type,e.pendingProps,t);case 17:return r=e.type,a=e.pendingProps,a=e.elementType===r?a:pe(r,a),Da(n,e),e.tag=1,Gn(r)?(n=!0,ia(e)):n=!1,Tt(e,t),n5(e,r,a),c1(e,r,a,t),g1(null,e,r,!0,n,t);case 19:return k5(n,e,t);case 22:return f5(n,e,t)}throw Error(o(156,e.tag))};function F5(n,e){return yl(n,e)}function a3(n,e,t,r){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function de(n,e,t,r){return new a3(n,e,t,r)}function I1(n){return n=n.prototype,!(!n||!n.isReactComponent)}function s3(n){if(typeof n=="function")return I1(n)?1:0;if(n!=null){if(n=n.$$typeof,n===fn)return 11;if(n===se)return 14}return 2}function Ye(n,e){var t=n.alternate;return t===null?(t=de(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Ia(n,e,t,r,a,s){var l=2;if(r=n,typeof n=="function")I1(n)&&(l=1);else if(typeof n=="string")l=5;else n:switch(n){case zn:return mt(t.children,a,s,e);case bn:l=8,a|=8;break;case K:return n=de(12,t,e,a|2),n.elementType=K,n.lanes=s,n;case hn:return n=de(13,t,e,a),n.elementType=hn,n.lanes=s,n;case Zn:return n=de(19,t,e,a),n.elementType=Zn,n.lanes=s,n;case Sn:return Pa(t,a,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case sn:l=10;break n;case $:l=9;break n;case fn:l=11;break n;case se:l=14;break n;case Wn:l=16,r=null;break n}throw Error(o(130,n==null?n:typeof n,""))}return e=de(l,t,e,a),e.elementType=n,e.type=r,e.lanes=s,e}function mt(n,e,t,r){return n=de(7,n,r,e),n.lanes=t,n}function Pa(n,e,t,r){return n=de(22,n,r,e),n.elementType=Sn,n.lanes=t,n.stateNode={isHidden:!1},n}function P1(n,e,t){return n=de(6,n,null,e),n.lanes=t,n}function q1(n,e,t){return e=de(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function l3(n,e,t,r,a){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ds(0),this.expirationTimes=ds(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ds(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function U1(n,e,t,r,a,s,l,f,c){return n=new l3(n,e,t,f,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=de(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Js(s),n}function i3(n,e,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ln,key:r==null?null:""+r,children:n,containerInfo:e,implementation:t}}function $5(n){if(!n)return Fe;n=n._reactInternals;n:{if(tt(n)!==n||n.tag!==1)throw Error(o(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break n;case 1:if(Gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break n}}e=e.return}while(e!==null);throw Error(o(171))}if(n.tag===1){var t=n.type;if(Gn(t))return g2(n,t,e)}return e}function O5(n,e,t,r,a,s,l,f,c){return n=U1(t,r,!0,n,a,s,l,f,c),n.context=$5(null),t=n.current,r=An(),a=Ge(t),s=Me(r,a),s.callback=e??null,Ae(t,s,a),n.current.lanes=a,Xt(n,a,r),Xn(n,r),n}function qa(n,e,t,r){var a=e.current,s=An(),l=Ge(a);return t=$5(t),e.context===null?e.context=t:e.pendingContext=t,e=Me(s,l),e.payload={element:n},r=r===void 0?null:r,r!==null&&(e.callback=r),n=Ae(a,e,l),n!==null&&(xe(n,a,l,s),pa(n,a,l)),l}function Ua(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function A5(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function R1(n,e){A5(n,e),(n=n.alternate)&&A5(n,e)}function u3(){return null}var B5=typeof reportError=="function"?reportError:function(n){console.error(n)};function F1(n){this._internalRoot=n}Ra.prototype.render=F1.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(o(409));qa(n,e,null,null)},Ra.prototype.unmount=F1.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;dt(function(){qa(null,n,null,null)}),e[je]=null}};function Ra(n){this._internalRoot=n}Ra.prototype.unstable_scheduleHydration=function(n){if(n){var e=wl();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Ie.length&&e!==0&&e<Ie[t].priority;t++);Ie.splice(t,0,n),t===0&&zl(n)}};function $1(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Fa(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function W5(){}function o3(n,e,t,r,a){if(a){if(typeof r=="function"){var s=r;r=function(){var k=Ua(l);s.call(k)}}var l=O5(e,r,n,0,null,!1,!1,"",W5);return n._reactRootContainer=l,n[je]=l.current,dr(n.nodeType===8?n.parentNode:n),dt(),l}for(;a=n.lastChild;)n.removeChild(a);if(typeof r=="function"){var f=r;r=function(){var k=Ua(c);f.call(k)}}var c=U1(n,0,!1,null,null,!1,!1,"",W5);return n._reactRootContainer=c,n[je]=c.current,dr(n.nodeType===8?n.parentNode:n),dt(function(){qa(e,c,t,r)}),c}function $a(n,e,t,r,a){var s=t._reactRootContainer;if(s){var l=s;if(typeof a=="function"){var f=a;a=function(){var c=Ua(l);f.call(c)}}qa(e,l,n,a)}else l=o3(t,e,n,a,r);return Ua(l)}vl=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Yt(e.pendingLanes);t!==0&&(cs(e,t|1),Xn(e,Dn()),(en&6)===0&&(qt=Dn()+500,$e()))}break;case 13:dt(function(){var r=we(n,1);if(r!==null){var a=An();xe(r,n,1,a)}}),R1(n,1)}},hs=function(n){if(n.tag===13){var e=we(n,134217728);if(e!==null){var t=An();xe(e,n,134217728,t)}R1(n,134217728)}},Vl=function(n){if(n.tag===13){var e=Ge(n),t=we(n,e);if(t!==null){var r=An();xe(t,n,e,r)}R1(n,e)}},wl=function(){return un},Ml=function(n,e){var t=un;try{return un=n,e()}finally{un=t}},ss=function(n,e,t){switch(e){case"input":if(Xa(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var r=t[e];if(r!==n&&r.form===n.form){var a=sa(r);if(!a)throw Error(o(90));Z1(r),Xa(r,a)}}}break;case"textarea":al(n,t);break;case"select":e=t.value,e!=null&&pt(n,!!t.multiple,e,!1)}},hl=T1,ml=dt;var f3={usingClientEntryPoint:!1,Events:[mr,Dt,sa,dl,cl,T1]},wr={findFiberByHostInstance:rt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},d3={bundleType:wr.bundleType,version:wr.version,rendererPackageName:wr.rendererPackageName,rendererConfig:wr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:on.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=xl(n),n===null?null:n.stateNode},findFiberByHostInstance:wr.findFiberByHostInstance||u3,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Oa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Oa.isDisabled&&Oa.supportsFiber)try{Rr=Oa.inject(d3),_e=Oa}catch{}}return Jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=f3,Jn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$1(e))throw Error(o(200));return i3(n,e,null,t)},Jn.createRoot=function(n,e){if(!$1(n))throw Error(o(299));var t=!1,r="",a=B5;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(a=e.onRecoverableError)),e=U1(n,1,!1,null,null,t,!1,r,a),n[je]=e.current,dr(n.nodeType===8?n.parentNode:n),new F1(e)},Jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(o(188)):(n=Object.keys(n).join(","),Error(o(268,n)));return n=xl(e),n=n===null?null:n.stateNode,n},Jn.flushSync=function(n){return dt(n)},Jn.hydrate=function(n,e,t){if(!Fa(e))throw Error(o(200));return $a(null,n,e,!0,t)},Jn.hydrateRoot=function(n,e,t){if(!$1(n))throw Error(o(405));var r=t!=null&&t.hydratedSources||null,a=!1,s="",l=B5;if(t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),e=O5(e,null,n,1,t??null,a,!1,s,l),n[je]=e.current,dr(n),r)for(n=0;n<r.length;n++)t=r[n],a=t._getVersion,a=a(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,a]:e.mutableSourceEagerHydrationData.push(t,a);return new Ra(e)},Jn.render=function(n,e,t){if(!Fa(e))throw Error(o(200));return $a(null,n,e,!1,t)},Jn.unmountComponentAtNode=function(n){if(!Fa(n))throw Error(o(40));return n._reactRootContainer?(dt(function(){$a(null,null,n,!1,function(){n._reactRootContainer=null,n[je]=null})}),!0):!1},Jn.unstable_batchedUpdates=T1,Jn.unstable_renderSubtreeIntoContainer=function(n,e,t,r){if(!Fa(t))throw Error(o(200));if(n==null||n._reactInternals===void 0)throw Error(o(38));return $a(n,e,t,!1,r)},Jn.version="18.3.1-next-f1338f8080-20240426",Jn}var n0;function _3(){if(n0)return B1.exports;n0=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(d){console.error(d)}}return u(),B1.exports=x3(),B1.exports}var e0;function y3(){if(e0)return Aa;e0=1;var u=_3();return Aa.createRoot=u.createRoot,Aa.hydrateRoot=u.hydrateRoot,Aa}var Q3=y3();const L3=[{slot:"ECU MCU",prefill:{part:"F280049CPZQR",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:1900,failures:0,ea_ev:.7,unit_price_usd:8.21,price_source:"Sheet2 price for this part",qty_per_vehicle:1}},{slot:"BMS AFE",prefill:{part:"BQ79656PAPRQ1",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:101758,failures:0,ea_ev:.7,unit_price_usd:25.82,price_source:"Sheet2 price for this part",qty_per_vehicle:1}},{slot:"Digital isolator",prefill:{part:"ISO7741QDWRQ1",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:87285,failures:0,ea_ev:.7,unit_price_usd:3.83,price_source:"Sheet2 price for this part",qty_per_vehicle:1}},{slot:"Temperature sensor",prefill:{part:"TMP4719QDGSRQ1",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:101758,failures:0,ea_ev:.7,unit_price_usd:1.29,price_source:"Sheet2 price for this part",qty_per_vehicle:1}},{slot:"Gate driver",prefill:{part:"UCC21750QDWRQ1",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:87285,failures:0,ea_ev:.7,unit_price_usd:8.03,price_source:"Sheet2 price for this part",qty_per_vehicle:1}},{slot:"Current sensor",prefill:{part:"TMCS1101A4UQDRQ1",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:6973,failures:0,ea_ev:.7,unit_price_usd:17.35,price_source:"Sheet2 average for Current sensor",qty_per_vehicle:1}}],S3={op_temp_c:{label:"Operating temperature",unit:"°C",min:-40,max:175,step:1,log:!1},test_temp_c:{label:"Test temperature",unit:"°C",min:25,max:200,step:1,log:!1},sample_size:{label:"Devices tested",unit:"",min:1,max:1e6,step:1,log:!0},failures:{label:"Failures",unit:"",min:0,max:100,step:1,log:!1},test_hours:{label:"Test hours",unit:"h",min:1,max:1e5,step:1,log:!0},unit_price_usd:{label:"Unit price",unit:"$",min:.01,max:1e3,step:.01,log:!0},qty_per_vehicle:{label:"Quantity per vehicle",unit:"",min:1,max:200,step:1,log:!1},hours_powered:{label:"Hours powered",unit:"h",min:10,max:2e5,step:10,log:!0},ea_ev:{label:"Activation energy",unit:"eV",min:.3,max:1.5,step:.01,log:!1}},j3={mission_hours:{label:"Mission hours",unit:"h",min:100,max:2e5,step:10,log:!0},target_r:{label:"Target reliability",unit:"",min:.9,max:.999999,step:1e-4,log:!1}},D3={mission_hours:2920,target_r:.999},v3={slots:L3,knobs:S3,system_knobs:j3,defaults:D3},V3=JSON.parse(`[{"id":"small","title":"Small demo","description":"The six real TI parts, the gate driver at 85 °C, two example MCU suppliers; the AFE and the isolator in parallel.","parts":[{"slot":"ECU MCU","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":8.21,"qty_per_vehicle":1},{"slot":"BMS AFE","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":25.82,"qty_per_vehicle":1},{"slot":"Digital isolator","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":3.83,"qty_per_vehicle":1},{"slot":"Temperature sensor","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":1.29,"qty_per_vehicle":1},{"slot":"Gate driver","manufacturer":"Texas Instruments","op_temp_c":85,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":8.03,"qty_per_vehicle":1},{"slot":"Current sensor","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":6973,"failures":0,"ea_ev":0.7,"unit_price_usd":17.35,"qty_per_vehicle":1},{"slot":"ECU MCU","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":408,"sample_size":231,"failures":1,"ea_ev":0.7,"unit_price_usd":10.48},{"slot":"ECU MCU","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":4609,"failures":1,"ea_ev":0.7,"unit_price_usd":6.02}],"arrangement":{"BMS AFE":"parallel","Digital isolator":"parallel"},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"all_ti","title":"All TI","description":"One real TI part per slot at 55 °C, all in series: the model's real data (A20).","parts":[{"slot":"ECU MCU","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":8.21,"qty_per_vehicle":1},{"slot":"BMS AFE","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":25.82,"qty_per_vehicle":1},{"slot":"Digital isolator","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":3.83,"qty_per_vehicle":1},{"slot":"Temperature sensor","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":1.29,"qty_per_vehicle":1},{"slot":"Gate driver","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":8.03,"qty_per_vehicle":1},{"slot":"Current sensor","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":6973,"failures":0,"ea_ev":0.7,"unit_price_usd":17.35,"qty_per_vehicle":1}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"ti_hyp","title":"TI + example suppliers","description":"The real TI part plus three example suppliers per slot (made-up company names, generated, not real data).","parts":[{"slot":"ECU MCU","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":15.85},{"slot":"ECU MCU","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":408,"sample_size":231,"failures":1,"ea_ev":0.7,"unit_price_usd":10.48},{"slot":"ECU MCU","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":4609,"failures":1,"ea_ev":0.7,"unit_price_usd":6.02},{"slot":"ECU MCU","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":408,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":9.44},{"slot":"BMS AFE","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":15.94},{"slot":"BMS AFE","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":6215,"failures":0,"ea_ev":0.7,"unit_price_usd":18.35},{"slot":"BMS AFE","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1798,"failures":0,"ea_ev":0.7,"unit_price_usd":18.1},{"slot":"BMS AFE","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1822,"failures":0,"ea_ev":0.7,"unit_price_usd":18.28},{"slot":"Digital isolator","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":3.42},{"slot":"Digital isolator","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":65603,"failures":0,"ea_ev":0.7,"unit_price_usd":2.4},{"slot":"Digital isolator","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":38903,"failures":2,"ea_ev":0.7,"unit_price_usd":3.49},{"slot":"Digital isolator","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":3.68},{"slot":"Temperature sensor","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":1.75},{"slot":"Temperature sensor","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":2638,"failures":0,"ea_ev":0.7,"unit_price_usd":2.21},{"slot":"Temperature sensor","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":95219,"failures":0,"ea_ev":0.7,"unit_price_usd":2.66},{"slot":"Temperature sensor","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":22704,"failures":0,"ea_ev":0.7,"unit_price_usd":2.19},{"slot":"Gate driver","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":6.6},{"slot":"Gate driver","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":20705,"failures":0,"ea_ev":0.7,"unit_price_usd":7.95},{"slot":"Gate driver","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":4112,"failures":0,"ea_ev":0.7,"unit_price_usd":6.96},{"slot":"Gate driver","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":9.1},{"slot":"Current sensor","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":6973,"failures":0,"ea_ev":0.7,"unit_price_usd":17.35},{"slot":"Current sensor","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":19.13},{"slot":"Current sensor","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":20.61},{"slot":"Current sensor","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":4163,"failures":0,"ea_ev":0.7,"unit_price_usd":13.59}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"trade_off","title":"Trade-off demo","description":"24 scenarios from the TI + example rows (data/examples/trade_off_demo.csv), picked so every figure is readable: some scenarios meet the target, some miss it, and a weak gate driver makes a recall likely. The battery-side parts are powered 5,840 h (illustrative: also while charging, A29).","parts":[{"slot":"ECU MCU","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":15.85},{"slot":"ECU MCU","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":408,"sample_size":231,"failures":1,"ea_ev":0.7,"unit_price_usd":10.48},{"slot":"BMS AFE","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":6215,"failures":0,"ea_ev":0.7,"unit_price_usd":18.35,"hours_powered":5840},{"slot":"Digital isolator","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"hours_powered":5840,"unit_price_usd":3.42},{"slot":"Temperature sensor","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":95219,"failures":0,"ea_ev":0.7,"unit_price_usd":2.66,"hours_powered":5840},{"slot":"Temperature sensor","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":22704,"failures":0,"ea_ev":0.7,"unit_price_usd":2.19,"hours_powered":5840},{"slot":"Gate driver","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":4112,"failures":0,"ea_ev":0.7,"unit_price_usd":6.96},{"slot":"Gate driver","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":9.1},{"slot":"Current sensor","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":6973,"failures":0,"ea_ev":0.7,"hours_powered":5840,"unit_price_usd":17.35},{"slot":"Current sensor","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":19.13,"hours_powered":5840},{"slot":"Current sensor","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":4163,"failures":0,"ea_ev":0.7,"unit_price_usd":13.59,"hours_powered":5840}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"input_check","title":"Input-check demo","description":"Real report rows from TI, Renesas and ADI (the non-TI rows are reference only, A20): two have a blank in their test data, so their published value is used; four are flagged where the test data and the published FIT disagree more than 2x.","parts":[{"slot":"ECU MCU","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"fit":6.19,"mttf_hours":161550888,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":15.85},{"slot":"ECU MCU","manufacturer":"Renesas Electronics","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"fit":0.0011,"mttf_hours":909000000000,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":15.85},{"slot":"BMS AFE","manufacturer":"Analog Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":37101,"failures":0,"ea_ev":0.7,"fit":33.95,"mttf_hours":6073756730,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":15.94},{"slot":"BMS AFE","manufacturer":"Renesas Electronics","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":3856,"ea_ev":0.7,"fit":3.72,"mttf_hours":269000000,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":15.94},{"slot":"Digital isolator","manufacturer":"Analog Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":58148,"failures":1,"ea_ev":0.7,"fit":20.23,"mttf_hours":49916683,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":3.42},{"slot":"Temperature sensor","manufacturer":"Analog Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"failures":0,"ea_ev":0.7,"fit":28.1,"mttf_hours":35574360,"ref_temp_c":25,"conf_level":0.6,"unit_price_usd":1.75},{"slot":"Gate driver","manufacturer":"Analog Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":31664,"failures":0,"ea_ev":0.7,"fit":11.28,"mttf_hours":88652581,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":6.6}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"zero_failures","title":"Zero failures, small vs large test","description":"Four example suppliers, every test with 0 failures; only the number of devices tested differs (30 to 1,900). The estimates all look excellent, but the 95% bound only clears the target once the test is big enough.","parts":[{"slot":"ECU MCU","manufacturer":"Veltrix Micro (n=30)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":30,"failures":0,"ea_ev":0.7,"unit_price_usd":6.4},{"slot":"ECU MCU","manufacturer":"Norvane Devices (n=77)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":77,"failures":0,"ea_ev":0.7,"unit_price_usd":6.9},{"slot":"ECU MCU","manufacturer":"Quillon Semi (n=300)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":300,"failures":0,"ea_ev":0.7,"unit_price_usd":7.6},{"slot":"ECU MCU","manufacturer":"Halvern Systems (n=1900)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":8.3}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"tied","title":"Tied despite different counts","description":"Three example suppliers with 0, 2 and 12 failures in 1,900 devices each. The exact test cannot separate 0 from 2 (tied), so the recommendation is the cheaper of the two, not the one with the lower estimate. 12 failures is significantly worse and carries a recall risk.","parts":[{"slot":"ECU MCU","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":14.2},{"slot":"ECU MCU","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":2,"ea_ev":0.7,"unit_price_usd":6.4},{"slot":"ECU MCU","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":12,"ea_ev":0.7,"unit_price_usd":5.6}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"premium","title":"Premium vs budget","description":"A premium supplier with 0 failures in 1,900 devices against a mid-range and a budget supplier. The budget part is cheapest per unit but misses the target and carries a recall risk, so its total cost per 1,000 vehicles is far higher than the premium part's.","parts":[{"slot":"ECU MCU","manufacturer":"Veltrix Micro (premium)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":14.5},{"slot":"ECU MCU","manufacturer":"Norvane Devices (mid-range)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":600,"failures":3,"ea_ev":0.7,"unit_price_usd":9.2},{"slot":"ECU MCU","manufacturer":"Quillon Semi (budget)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":600,"failures":16,"ea_ev":0.7,"unit_price_usd":4.8}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"hot_climate","title":"Same part, five climates","description":"One example part with identical test data, used at 35, 55, 85, 105 and 125 °C. Arrhenius acceleration shrinks as the use temperature rises, so the same part passes the target in a cool car and fails in a hot engine bay. The page takes one operating temperature per part, so a duty cycle is shown as separate rows.","parts":[{"slot":"ECU MCU","manufacturer":"Norvane Devices (arctic, 35 °C)","op_temp_c":35,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":1,"ea_ev":0.7,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Norvane Devices (temperate, 55 °C)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":1,"ea_ev":0.7,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Norvane Devices (warm engine bay, 85 °C)","op_temp_c":85,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":1,"ea_ev":0.7,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Norvane Devices (hot engine bay, 105 °C)","op_temp_c":105,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":1,"ea_ev":0.7,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Norvane Devices (worst case, 125 °C)","op_temp_c":125,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":1,"ea_ev":0.7,"unit_price_usd":7.2}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"activation_energy","title":"Activation energy sensitivity","description":"One example part, identical test data, assumed activation energy 0.5, 0.7 and 0.9 eV. At 0.5 eV the part misses the target; at 0.7 and 0.9 it meets it. The verdict rests on an assumption, which is why 0.5 and 0.9 eV are sensitivity rows in the method.","parts":[{"slot":"ECU MCU","manufacturer":"Quillon Semi (Ea 0.5 eV)","op_temp_c":65,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":600,"failures":2,"ea_ev":0.5,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Quillon Semi (Ea 0.7 eV)","op_temp_c":65,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":600,"failures":2,"ea_ev":0.7,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Quillon Semi (Ea 0.9 eV)","op_temp_c":65,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":600,"failures":2,"ea_ev":0.9,"unit_price_usd":7.2}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}}]`),w3={examples:V3},M3={mission_hours:2920,target_r:.999,target_fit:342.6371005423063,fleet_size:1e3,arrangement:{"BMS AFE":"parallel","Digital isolator":"parallel"},repair_cost:520,recall:{k:10,model_year_fleet:1e5,cost_per_vehicle:520},slot_verdicts:{"BMS AFE":"only candidate","Current sensor":"only candidate","Digital isolator":"only candidate","ECU MCU":"all 3 tied: the tests cannot separate them, so cost decides","Gate driver":"only candidate","Temperature sensor":"only candidate"}},C3=[{entry:1,slot:"ECU MCU",name:"Texas Instruments [ECU MCU]",status:"used",reasons:""},{entry:2,slot:"BMS AFE",name:"Texas Instruments [BMS AFE]",status:"used",reasons:""},{entry:3,slot:"Digital isolator",name:"Texas Instruments [Digital isolator]",status:"used",reasons:""},{entry:4,slot:"Temperature sensor",name:"Texas Instruments [Temperature sensor]",status:"used",reasons:""},{entry:5,slot:"Gate driver",name:"Texas Instruments [Gate driver]",status:"used",reasons:""},{entry:6,slot:"Current sensor",name:"Texas Instruments [Current sensor]",status:"used",reasons:""},{entry:7,slot:"ECU MCU",name:"Veltrix Micro [ECU MCU]",status:"used",reasons:""},{entry:8,slot:"ECU MCU",name:"Norvane Devices [ECU MCU]",status:"used",reasons:""}],z3=[],E3=[{slot:"BMS AFE",name:"Texas Instruments [BMS AFE]",evidence:"raw test data",op_temp_c:55,arrangement:"parallel",test_temp_c:125,device_hours_test:101758e3,failures:0,ea_ev:.7,af_eff:77.6453923295056,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:25.82,price_source:"entered by user",fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288,fit_upper_one_sided:.3791567106355445,r_mission_estimate:.9999997438325143,r_mission_lower_bound:.9999988928630178,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"only candidate in this slot",warranty_failures_estimate:.00025616748565510583,total_cost_estimate:25820.133207092542},{slot:"Current sensor",name:"Texas Instruments [Current sensor]",evidence:"raw test data",op_temp_c:55,arrangement:"series",test_temp_c:125,device_hours_test:6973e3,failures:0,ea_ev:.7,af_eff:77.64539232950558,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:17.35,price_source:"entered by user",fit_estimate:1.280236211692429,fit_lower:0,fit_upper:6.813325063098101,fit_upper_one_sided:5.533088851405671,r_mission_estimate:.9999962617172492,r_mission_lower_bound:.9999838435110714,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"only candidate in this slot",warranty_failures_estimate:.003738282750745517,total_cost_estimate:17351.943912470175},{slot:"Digital isolator",name:"Texas Instruments [Digital isolator]",evidence:"raw test data",op_temp_c:55,arrangement:"parallel",test_temp_c:125,device_hours_test:87285e3,failures:0,ea_ev:.7,af_eff:77.6453923295056,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:3.83,price_source:"entered by user",fit_estimate:.10227515729084385,fit_lower:0,fit_upper:.5443010329951659,fit_upper_one_sided:.44202587570432195,r_mission_estimate:.9999997013565853,r_mission_lower_bound:.9999987092852759,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"only candidate in this slot",warranty_failures_estimate:.0002986434146953106,total_cost_estimate:3830.1552945756416},{slot:"ECU MCU",name:"Norvane Devices [ECU MCU]",evidence:"raw test data",op_temp_c:55,arrangement:"series",test_temp_c:125,device_hours_test:4609e3,failures:1,ea_ev:.7,af_eff:77.6453923295056,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:6.02,price_source:"entered by user",fit_estimate:2.7943294195517585,fit_lower:.07074629568906365,fit_upper:15.56900704255168,fit_upper_one_sided:13.255920186106524,r_mission_estimate:.999991840591383,r_mission_lower_bound:.9999612934621739,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"not enough test data to rank against the others",warranty_failures_estimate:.00815940861693557,total_cost_estimate:6024.251840229093},{slot:"ECU MCU",name:"Texas Instruments [ECU MCU]",evidence:"raw test data",op_temp_c:55,arrangement:"series",test_temp_c:125,device_hours_test:19e5,failures:0,ea_ev:.7,af_eff:77.6453923295056,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:8.21,price_source:"entered by user",fit_estimate:4.6984668969112136,fit_lower:0,fit_upper:25.004902981570027,fit_upper_one_sided:20.30643608465881,r_mission_estimate:.9999862805707732,r_mission_lower_bound:.9999407069645343,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"not enough test data to rank against the others",warranty_failures_estimate:.01371942922675081,total_cost_estimate:8218.11342476014},{slot:"ECU MCU",name:"Veltrix Micro [ECU MCU]",evidence:"raw test data",op_temp_c:55,arrangement:"series",test_temp_c:150,device_hours_test:94248,failures:1,ea_ev:.7,af_eff:259.1825292859798,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:10.48,price_source:"entered by user",fit_estimate:40.937576916090926,fit_lower:1.0364497117036886,fit_upper:228.0895798655908,fit_upper_one_sided:194.20231860112887,r_mission_estimate:.9998804694197542,r_mission_lower_bound:.9994330899839262,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"not enough test data to rank against the others",warranty_failures_estimate:.11953058024586075,total_cost_estimate:402353.1695393295},{slot:"Gate driver",name:"Texas Instruments [Gate driver]",evidence:"raw test data",op_temp_c:85,arrangement:"series",test_temp_c:125,device_hours_test:87285e3,failures:0,ea_ev:.7,af_eff:9.763278579438657,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:8.03,price_source:"entered by user",fit_estimate:.8133737707877684,fit_lower:0,fit_upper:4.328716722399897,fit_upper_one_sided:3.515342951612128,r_mission_estimate:.9999976249514098,r_mission_lower_bound:.9999897352512642,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"only candidate in this slot",warranty_failures_estimate:.0023750485902679147,total_cost_estimate:8031.235025332899},{slot:"Temperature sensor",name:"Texas Instruments [Temperature sensor]",evidence:"raw test data",op_temp_c:55,arrangement:"series",test_temp_c:125,device_hours_test:101758e3,failures:0,ea_ev:.7,af_eff:77.6453923295056,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:1.29,price_source:"entered by user",fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288,fit_upper_one_sided:.3791567106355445,r_mission_estimate:.9999997438325143,r_mission_lower_bound:.9999988928630178,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"only candidate in this slot",warranty_failures_estimate:.00025616748565510583,total_cost_estimate:1290.1332070925407}],T3=3,N3=3,b3=[{scenario:1,recommended:!0,combination:"Norvane Devices [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",system_r_mission_estimate:.9999854711548958,system_r_mission_lower:.9999206435790292,system_r_mission_upper:.9999997934208379,system_r_lower_bound:.999933766346713,system_fit_estimate:4.975668030450276,system_fit_lower:.07074629570110706,system_fit_upper:27.17793488292946,system_fit_upper_one_sided:22.683509189117558,meets_target_at_confidence:!0,top_tier_parts:!0,warranty_failures_estimate:.014528845104222476,warranty_failures_lower:.00020657916210975458,warranty_failures_upper:.07935642097078865,purchase_cost:62340,total_cost_estimate:62347.852486792886,total_cost_lower:62340.10742116428,total_cost_upper:71862.18909633264,parts:{"ECU MCU":"Norvane Devices [ECU MCU]","BMS AFE":"Texas Instruments [BMS AFE]","Digital isolator":"Texas Instruments [Digital isolator]","Temperature sensor":"Texas Instruments [Temperature sensor]","Gate driver":"Texas Instruments [Gate driver]","Current sensor":"Texas Instruments [Current sensor]"}},{scenario:2,recommended:!1,combination:"Texas Instruments [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",system_r_mission_estimate:.9999799111697004,system_r_mission_lower:.9998930933289253,system_r_mission_upper:1,system_r_lower_bound:.9999131804157823,system_fit_estimate:6.879805507819976,system_fit_lower:0,system_fit_upper:36.613830821981644,system_fit_upper_one_sided:29.734025087671174,meets_target_at_confidence:!0,top_tier_parts:!0,warranty_failures_estimate:.02008883029958053,warranty_failures_lower:0,warranty_failures_upper:.10690667107471352,purchase_cost:64530,total_cost_estimate:64541.714071323935,total_cost_lower:64530,total_cost_upper:169290.76403806746,parts:{"ECU MCU":"Texas Instruments [ECU MCU]","BMS AFE":"Texas Instruments [BMS AFE]","Digital isolator":"Texas Instruments [Digital isolator]","Temperature sensor":"Texas Instruments [Temperature sensor]","Gate driver":"Texas Instruments [Gate driver]","Current sensor":"Texas Instruments [Current sensor]"}},{scenario:3,recommended:!1,combination:"Veltrix Micro [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",system_r_mission_estimate:.9998741006926443,system_r_mission_lower:.9993003252441145,system_r_mission_upper:.9999969735714215,system_r_lower_bound:.9994055774089462,system_fit_estimate:43.11891552698311,system_fit_lower:1.0364497117011295,system_fit_upper:239.69850770599348,system_fit_upper_one_sided:203.62990760415897,meets_target_at_confidence:!0,top_tier_parts:!0,warranty_failures_estimate:.12589930735573684,warranty_failures_lower:.0030264285785230882,warranty_failures_upper:.6996747558855043,purchase_cost:66800,total_cost_estimate:458676.7701858933,total_cost_lower:66801.5737435626,total_cost_upper:587189.0062330953,parts:{"ECU MCU":"Veltrix Micro [ECU MCU]","BMS AFE":"Texas Instruments [BMS AFE]","Digital isolator":"Texas Instruments [Digital isolator]","Temperature sensor":"Texas Instruments [Temperature sensor]","Gate driver":"Texas Instruments [Gate driver]","Current sensor":"Texas Instruments [Current sensor]"}}],I3=[{scenario:1,combination:"Norvane Devices [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",recommended:!0,blocks:[{slot:"ECU MCU",name:"Norvane Devices [ECU MCU]",manufacturer:"Norvane Devices",arrangement:"series",qty:1,r_estimate:.999991840591383,r_lower_bound:.9999612934621739,tier:1,meets_alone:!0,verdict:"not enough test data to rank against the others",op_temp_c:55,test_temp_c:125,device_hours_test:4609e3,failures:1,af:77.6453923295056,fit_estimate:2.7943294195517585,fit_lower:.07074629568906365,fit_upper:15.56900704255168},{slot:"BMS AFE",name:"Texas Instruments [BMS AFE]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Digital isolator",name:"Texas Instruments [Digital isolator]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997013565853,r_lower_bound:.9999987092852759,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:87285e3,failures:0,af:77.6453923295056,fit_estimate:.10227515729084385,fit_lower:0,fit_upper:.5443010329951659},{slot:"Temperature sensor",name:"Texas Instruments [Temperature sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Gate driver",name:"Texas Instruments [Gate driver]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999976249514098,r_lower_bound:.9999897352512642,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:85,test_temp_c:125,device_hours_test:87285e3,failures:0,af:9.763278579438657,fit_estimate:.8133737707877684,fit_lower:0,fit_upper:4.328716722399897},{slot:"Current sensor",name:"Texas Instruments [Current sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999962617172492,r_lower_bound:.9999838435110714,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:6973e3,failures:0,af:77.64539232950558,fit_estimate:1.280236211692429,fit_lower:0,fit_upper:6.813325063098101}],branch_r_lower_bound:.999999999998571,stop_at:null,system_r_estimate:.9999854711548958,system_r_lower_bound:.999933766346713,meets_target_at_confidence:!0,total_cost_estimate:62347.852486792886},{scenario:2,combination:"Texas Instruments [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",recommended:!1,blocks:[{slot:"ECU MCU",name:"Texas Instruments [ECU MCU]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999862805707732,r_lower_bound:.9999407069645343,tier:1,meets_alone:!0,verdict:"not enough test data to rank against the others",op_temp_c:55,test_temp_c:125,device_hours_test:19e5,failures:0,af:77.6453923295056,fit_estimate:4.6984668969112136,fit_lower:0,fit_upper:25.004902981570027},{slot:"BMS AFE",name:"Texas Instruments [BMS AFE]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Digital isolator",name:"Texas Instruments [Digital isolator]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997013565853,r_lower_bound:.9999987092852759,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:87285e3,failures:0,af:77.6453923295056,fit_estimate:.10227515729084385,fit_lower:0,fit_upper:.5443010329951659},{slot:"Temperature sensor",name:"Texas Instruments [Temperature sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Gate driver",name:"Texas Instruments [Gate driver]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999976249514098,r_lower_bound:.9999897352512642,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:85,test_temp_c:125,device_hours_test:87285e3,failures:0,af:9.763278579438657,fit_estimate:.8133737707877684,fit_lower:0,fit_upper:4.328716722399897},{slot:"Current sensor",name:"Texas Instruments [Current sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999962617172492,r_lower_bound:.9999838435110714,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:6973e3,failures:0,af:77.64539232950558,fit_estimate:1.280236211692429,fit_lower:0,fit_upper:6.813325063098101}],branch_r_lower_bound:.999999999998571,stop_at:null,system_r_estimate:.9999799111697004,system_r_lower_bound:.9999131804157823,meets_target_at_confidence:!0,total_cost_estimate:64541.714071323935},{scenario:3,combination:"Veltrix Micro [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",recommended:!1,blocks:[{slot:"ECU MCU",name:"Veltrix Micro [ECU MCU]",manufacturer:"Veltrix Micro",arrangement:"series",qty:1,r_estimate:.9998804694197542,r_lower_bound:.9994330899839262,tier:1,meets_alone:!0,verdict:"not enough test data to rank against the others",op_temp_c:55,test_temp_c:150,device_hours_test:94248,failures:1,af:259.1825292859798,fit_estimate:40.937576916090926,fit_lower:1.0364497117036886,fit_upper:228.0895798655908},{slot:"BMS AFE",name:"Texas Instruments [BMS AFE]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Digital isolator",name:"Texas Instruments [Digital isolator]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997013565853,r_lower_bound:.9999987092852759,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:87285e3,failures:0,af:77.6453923295056,fit_estimate:.10227515729084385,fit_lower:0,fit_upper:.5443010329951659},{slot:"Temperature sensor",name:"Texas Instruments [Temperature sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Gate driver",name:"Texas Instruments [Gate driver]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999976249514098,r_lower_bound:.9999897352512642,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:85,test_temp_c:125,device_hours_test:87285e3,failures:0,af:9.763278579438657,fit_estimate:.8133737707877684,fit_lower:0,fit_upper:4.328716722399897},{slot:"Current sensor",name:"Texas Instruments [Current sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999962617172492,r_lower_bound:.9999838435110714,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:6973e3,failures:0,af:77.64539232950558,fit_estimate:1.280236211692429,fit_lower:0,fit_upper:6.813325063098101}],branch_r_lower_bound:.999999999998571,stop_at:null,system_r_estimate:.9998741006926443,system_r_lower_bound:.9994055774089462,meets_target_at_confidence:!0,total_cost_estimate:458676.7701858933}],P3={system_r:{estimate:.9999854711548958,lower:.9999206435790292,upper:.9999997934208379,lower_bound_95:.999933766346713},system_fit:{estimate:4.975668030450276,lower:.07074629570110706,upper:27.17793488292946},warranty_failures:{estimate:.014528845104222476,lower:.00020657916210975458,upper:.07935642097078865},total_cost:{estimate:62347.852486792886,lower:62340.10742116428,upper:71862.18909633264},purchase_cost:62340,warranty_cost:{estimate:7.843533538856351,lower:.10742116427878567,upper:42.801677129281344},recall_cost:{estimate:.008953254032599552,lower:1990444384301128e-33,upper:9479.387419203355}},q3=2193.8615845310487,U3=[{scenario:1,hours:[0,146,292,438,584,730,876,1022,1168,1314,1460,1606,1752,1898,2044,2190,2336,2482,2628,2774,2920,3066,3212,3358,3504,3650,3796,3942,4088,4234,4380,4526,4672,4818,4964,5110,5256,5402,5548,5694,5840],r_estimate:[1,.999999273552735,.9999985471059974,.9999978206597872,.9999970942141042,.9999963677689487,.9999956413243205,.9999949148802196,.999994188436646,.9999934619935997,.9999927355510809,.9999920091090895,.9999912826676252,.9999905562266883,.9999898297862788,.9999891033463966,.9999883769070418,.9999876504682143,.9999869240299142,.9999861975921412,.9999854711548958,.9999847447181776,.9999840182819868,.9999832918463234,.9999825654111872,.9999818389765783,.9999811125424968,.9999803861089427,.9999796596759158,.9999789332434164,.9999782068114443,.9999774803799993,.9999767539490819,.9999760275186917,.999975301088829,.9999745746594935,.9999738482306852,.9999731218024045,.9999723953746509,.9999716689474247,.9999709425207259],r_lower_bound:[1,.9999966882132103,.9999933764373813,.999990064672513,.9999867529186055,.9999834411756587,.9999801294436725,.9999768177226469,.999973506012582,.9999701943134774,.9999668826253334,.9999635709481499,.9999602592819268,.9999569476266641,.9999536359823618,.9999503243490196,.9999470127266379,.9999437011152166,.9999403895147552,.9999370779252541,.999933766346713,.999930454779132,.9999271432225112,.9999238316768504,.9999205201421495,.9999172086184087,.9999138971056277,.9999105856038066,.9999072741129453,.9999039626330439,.9999006511641023,.9998973397061204,.9998940282590981,.9998907168230357,.9998874053979326,.9998840939837894,.9998807825806055,.9998774711883812,.9998741598071165,.9998708484368111,.9998675370774652]},{scenario:2,hours:[0,146,292,438,584,730,876,1022,1168,1314,1460,1606,1752,1898,2044,2190,2336,2482,2628,2774,2920,3066,3212,3358,3504,3650,3796,3942,4088,4234,4380,4526,4672,4818,4964,5110,5256,5402,5548,5694,5840],r_estimate:[1,.9999989955489039,.9999979910988165,.9999969866497375,.999995982201667,.9999949777546052,.9999939733085518,.9999929688635071,.9999919644194707,.9999909599764429,.9999899555344237,.999988951093413,.9999879466534108,.9999869422144172,.9999859377764321,.9999849333394555,.9999839289034874,.9999829244685279,.999981920034577,.9999809156016344,.9999799111697004,.999978906738775,.9999779023088581,.9999768978799497,.9999758934520498,.9999748890251584,.9999738845992755,.9999728801744012,.9999718757505354,.999970871327678,.9999698669058292,.9999688624849888,.9999678580651572,.9999668536463339,.9999658492285192,.9999648448117129,.999963840395915,.9999628359811258,.999961831567345,.9999608271545728,.999959822742809],r_lower_bound:[1,.999995658841828,.9999913177024944,.9999869765819992,.9999826354803424,.999978294397524,.9999739533335437,.9999696122884013,.9999652712620971,.9999609302546308,.9999565892660024,.9999522482962117,.9999479073452587,.9999435664131434,.9999392254998656,.9999348846054252,.9999305437298223,.9999262028730566,.9999218620351279,.9999175212160366,.9999131804157823,.9999088396343647,.9999044988717842,.9999001581280406,.9998958174031334,.9998914766970631,.9998871360098293,.9998827953414319,.9998784546918708,.999874114061146,.9998697734492578,.9998654328562053,.9998610922819892,.9998567517266087,.9998524111900643,.9998480706723557,.9998437301734829,.9998393896934457,.9998350492322441,.9998307087898778,.9998263683663471]},{scenario:3,hours:[0,146,292,438,584,730,876,1022,1168,1314,1460,1606,1752,1898,2044,2190,2336,2482,2628,2774,2920,3066,3212,3358,3504,3650,3796,3942,4088,4234,4380,4526,4672,4818,4964,5110,5256,5402,5548,5694,5840],r_estimate:[1,.9999937046581524,.9999874093559358,.9999811140933499,.9999748188703944,.9999685236870692,.9999622285433739,.9999559334393083,.999949638374872,.9999433433500651,.9999370483648871,.9999307534193378,.9999244585134169,.9999181636471243,.9999118688204595,.9999055740334224,.999899279286013,.9998929845782306,.9998866899100752,.9998803952815465,.9998741006926443,.9998678061433682,.9998615116337182,.9998552171636939,.9998489227332948,.9998426283425211,.9998363339913724,.9998300396798484,.9998237454079488,.9998174511756734,.9998111569830221,.9998048628299944,.9997985687165901,.9997922746428092,.9997859806086511,.9997796866141158,.999773392659203,.9997670987439123,.9997608048682436,.9997545110321967,.9997482172357712],r_lower_bound:[1,.9999702704754888,.999940541834815,.9999108140779523,.9998810872048748,.9998513612155558,.9998216361099692,.9997919118880887,.9997621885498881,.999732466095341,.9997027445244212,.9996730238371024,.9996433040333585,.999613585113163,.9995838670764898,.9995541499233125,.9995244336536049,.9994947182673408,.9994650037644938,.9994352901450377,.9994055774089462,.9993758655561931,.9993461545867521,.9993164445005971,.9992867352977015,.9992570269780394,.9992273195415844,.9991976129883101,.9991679073181904,.999138202531199,.9991084986273098,.9990787956064962,.9990490934687323,.9990193922139916,.9989896918422481,.9989599923534752,.998930293747647,.998900596024737,.9988708991847192,.9988412032275671,.9988115081532545]}],R3={settings:M3,input_report:C3,warnings:z3,parts:E3,n_scenarios:T3,n_meeting_target:N3,scenarios:b3,circuits:I3,recommended:P3,cost_difference_to_next:q3,curves:U3},F3="used",$3="",O3=[],A3=55,B3=77.6453923295056,W3=4.6984668969112136,H3=0,G3=25.004902981570027,K3=20.30643608465881,Y3=1,X3=2920,J3=.9999862805707732,Z3=.9999407069645343,ni=!0,ei={status:F3,reasons:$3,warnings:O3,op_temp_c:A3,af:B3,fit_estimate:W3,fit_lower:H3,fit_upper:G3,fit_upper_one_sided:K3,qty_per_vehicle:Y3,hours_powered:X3,r_mission_estimate:J3,r_mission_lower_bound:Z3,meets_target_at_confidence:ni},ti="dark",ri=`<?xml version="1.0" encoding="utf-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="576pt" height="306.72pt" viewBox="0 0 576 306.72" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:date>2026-12-04T14:33:25.227800</dc:date>
    <dc:format>image/svg+xml</dc:format>
    <dc:creator>
     <cc:Agent>
      <dc:title>Matplotlib v3.11.2, https://matplotlib.org/</dc:title>
     </cc:Agent>
    </dc:creator>
   </cc:Work>
  </rdf:RDF>
 </metadata>
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="figure_1">
  <g id="patch_1">
   <path d="M 0 306.72 
L 576 306.72 
L 576 0 
L 0 0 
z
" style="fill: #ffffff"/>
  </g>
  <g id="patch_2">
   <path d="M 0 306.72 
L 576 306.72 
L 576 0 
L 0 0 
z
" style="fill: #26292d; stroke: #26292d; stroke-linejoin: miter"/>
  </g>
  <g id="axes_1">
   <g id="patch_3">
    <path d="M 207.792812 269.249141 
L 570.24 269.249141 
L 570.24 45.367177 
L 207.792812 45.367177 
z
" style="fill: #26292d"/>
   </g>
   <g id="matplotlib.axis_1">
    <g id="xtick_1">
     <g id="line2d_1">
      <path d="M 283.799266 269.249141 
L 283.799266 45.367177 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_2">
      <path d="M 283.799266 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m73d1fcea78" d="M 0 0 
L 0 2.75 
" style="stroke: #8a9098"/>
      </defs>
      <g>
       <use xlink:href="#m73d1fcea78" x="283.799266" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_1">
      <!-- 0.01 -->
      <g style="fill: #a3a9b1" transform="translate(272.666453 281.796797) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-13" d="M 2034 4250 
Q 1547 4250 1301 3770 
Q 1056 3291 1056 2328 
Q 1056 1369 1301 889 
Q 1547 409 2034 409 
Q 2525 409 2770 889 
Q 3016 1369 3016 2328 
Q 3016 3291 2770 3770 
Q 2525 4250 2034 4250 
z
M 2034 4750 
Q 2819 4750 3233 4129 
Q 3647 3509 3647 2328 
Q 3647 1150 3233 529 
Q 2819 -91 2034 -91 
Q 1250 -91 836 529 
Q 422 1150 422 2328 
Q 422 3509 836 4129 
Q 1250 4750 2034 4750 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-14" d="M 794 531 
L 1825 531 
L 1825 4091 
L 703 3866 
L 703 4441 
L 1819 4666 
L 2450 4666 
L 2450 531 
L 3481 531 
L 3481 0 
L 794 0 
L 794 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-13"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-14" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_2">
     <g id="line2d_3">
      <path d="M 402.862429 269.249141 
L 402.862429 45.367177 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_4">
      <path d="M 402.862429 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m73d1fcea78" x="402.862429" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_2">
      <!-- 1 -->
      <g style="fill: #a3a9b1" transform="translate(399.681179 281.796797) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="xtick_3">
     <g id="line2d_5">
      <path d="M 521.925591 269.249141 
L 521.925591 45.367177 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_6">
      <path d="M 521.925591 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m73d1fcea78" x="521.925591" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_3">
      <!-- 100 -->
      <g style="fill: #a3a9b1" transform="translate(512.381841 281.796797) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-14"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(127.25 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_4">
     <g id="line2d_7">
      <path d="M 228.981469 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m82cf8696f9" d="M 0 0 
L 0 1.375 
" style="stroke: #8a9098"/>
      </defs>
      <g>
       <use xlink:href="#m82cf8696f9" x="228.981469" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_5">
     <g id="line2d_8">
      <path d="M 245.801915 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="245.801915" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_6">
     <g id="line2d_9">
      <path d="M 255.907465 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="255.907465" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_7">
     <g id="line2d_10">
      <path d="M 263.154459 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="263.154459" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_8">
     <g id="line2d_11">
      <path d="M 268.808501 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="268.808501" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_9">
     <g id="line2d_12">
      <path d="M 273.445224 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="273.445224" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_10">
     <g id="line2d_13">
      <path d="M 277.375487 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="277.375487" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_11">
     <g id="line2d_14">
      <path d="M 280.786373 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="280.786373" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_12">
     <g id="line2d_15">
      <path d="M 348.044632 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="348.044632" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_13">
     <g id="line2d_16">
      <path d="M 364.865077 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="364.865077" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_14">
     <g id="line2d_17">
      <path d="M 374.970628 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="374.970628" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_15">
     <g id="line2d_18">
      <path d="M 382.217621 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="382.217621" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_16">
     <g id="line2d_19">
      <path d="M 387.871664 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="387.871664" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_17">
     <g id="line2d_20">
      <path d="M 392.508387 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="392.508387" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_18">
     <g id="line2d_21">
      <path d="M 396.43865 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="396.43865" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_19">
     <g id="line2d_22">
      <path d="M 399.849536 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="399.849536" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_20">
     <g id="line2d_23">
      <path d="M 467.107795 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="467.107795" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_21">
     <g id="line2d_24">
      <path d="M 483.92824 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="483.92824" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_22">
     <g id="line2d_25">
      <path d="M 494.03379 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="494.03379" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_23">
     <g id="line2d_26">
      <path d="M 501.280784 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="501.280784" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_24">
     <g id="line2d_27">
      <path d="M 506.934826 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="506.934826" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_25">
     <g id="line2d_28">
      <path d="M 511.571549 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="511.571549" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_26">
     <g id="line2d_29">
      <path d="M 515.501812 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="515.501812" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_27">
     <g id="line2d_30">
      <path d="M 518.912698 269.249141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m82cf8696f9" x="518.912698" y="269.249141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
   </g>
   <g id="matplotlib.axis_2">
    <g id="ytick_1">
     <g id="line2d_31">
      <path d="M 207.792812 252.867534 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m252d898387" d="M 0 0 
L -2.75 0 
" style="stroke: #8a9098"/>
      </defs>
      <g>
       <use xlink:href="#m252d898387" x="207.792812" y="252.867534" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_4">
      <!-- Current sensor: Texas Instruments -->
      <g style="fill: #a3a9b1" transform="translate(31.5475 256.666362) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-26" d="M 4122 4306 
L 4122 3641 
Q 3803 3938 3442 4084 
Q 3081 4231 2675 4231 
Q 1875 4231 1450 3742 
Q 1025 3253 1025 2328 
Q 1025 1406 1450 917 
Q 1875 428 2675 428 
Q 3081 428 3442 575 
Q 3803 722 4122 1019 
L 4122 359 
Q 3791 134 3420 21 
Q 3050 -91 2638 -91 
Q 1578 -91 968 557 
Q 359 1206 359 2328 
Q 359 3453 968 4101 
Q 1578 4750 2638 4750 
Q 3056 4750 3426 4639 
Q 3797 4528 4122 4306 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-55" d="M 2631 2963 
Q 2534 3019 2420 3045 
Q 2306 3072 2169 3072 
Q 1681 3072 1420 2755 
Q 1159 2438 1159 1844 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1341 3275 1631 3429 
Q 1922 3584 2338 3584 
Q 2397 3584 2469 3576 
Q 2541 3569 2628 3553 
L 2631 2963 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-48" d="M 3597 1894 
L 3597 1613 
L 953 1613 
Q 991 1019 1311 708 
Q 1631 397 2203 397 
Q 2534 397 2845 478 
Q 3156 559 3463 722 
L 3463 178 
Q 3153 47 2828 -22 
Q 2503 -91 2169 -91 
Q 1331 -91 842 396 
Q 353 884 353 1716 
Q 353 2575 817 3079 
Q 1281 3584 2069 3584 
Q 2775 3584 3186 3129 
Q 3597 2675 3597 1894 
z
M 3022 2063 
Q 3016 2534 2758 2815 
Q 2500 3097 2075 3097 
Q 1594 3097 1305 2825 
Q 1016 2553 972 2059 
L 3022 2063 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-51" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-57" d="M 1172 4494 
L 1172 3500 
L 2356 3500 
L 2356 3053 
L 1172 3053 
L 1172 1153 
Q 1172 725 1289 603 
Q 1406 481 1766 481 
L 2356 481 
L 2356 0 
L 1766 0 
Q 1100 0 847 248 
Q 594 497 594 1153 
L 594 3053 
L 172 3053 
L 172 3500 
L 594 3500 
L 594 4494 
L 1172 4494 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-3" transform="scale(0.015625)"/>
        <path id="DejaVuSans-56" d="M 2834 3397 
L 2834 2853 
Q 2591 2978 2328 3040 
Q 2066 3103 1784 3103 
Q 1356 3103 1142 2972 
Q 928 2841 928 2578 
Q 928 2378 1081 2264 
Q 1234 2150 1697 2047 
L 1894 2003 
Q 2506 1872 2764 1633 
Q 3022 1394 3022 966 
Q 3022 478 2636 193 
Q 2250 -91 1575 -91 
Q 1294 -91 989 -36 
Q 684 19 347 128 
L 347 722 
Q 666 556 975 473 
Q 1284 391 1588 391 
Q 1994 391 2212 530 
Q 2431 669 2431 922 
Q 2431 1156 2273 1281 
Q 2116 1406 1581 1522 
L 1381 1569 
Q 847 1681 609 1914 
Q 372 2147 372 2553 
Q 372 3047 722 3315 
Q 1072 3584 1716 3584 
Q 2034 3584 2315 3537 
Q 2597 3491 2834 3397 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-52" d="M 1959 3097 
Q 1497 3097 1228 2736 
Q 959 2375 959 1747 
Q 959 1119 1226 758 
Q 1494 397 1959 397 
Q 2419 397 2687 759 
Q 2956 1122 2956 1747 
Q 2956 2369 2687 2733 
Q 2419 3097 1959 3097 
z
M 1959 3584 
Q 2709 3584 3137 3096 
Q 3566 2609 3566 1747 
Q 3566 888 3137 398 
Q 2709 -91 1959 -91 
Q 1206 -91 779 398 
Q 353 888 353 1747 
Q 353 2609 779 3096 
Q 1206 3584 1959 3584 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-1d" d="M 750 794 
L 1409 794 
L 1409 0 
L 750 0 
L 750 794 
z
M 750 3309 
L 1409 3309 
L 1409 2516 
L 750 2516 
L 750 3309 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-37" d="M -19 4666 
L 3928 4666 
L 3928 4134 
L 2272 4134 
L 2272 0 
L 1638 0 
L 1638 4134 
L -19 4134 
L -19 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-5b" d="M 3513 3500 
L 2247 1797 
L 3578 0 
L 2900 0 
L 1881 1375 
L 863 0 
L 184 0 
L 1544 1831 
L 300 3500 
L 978 3500 
L 1906 2253 
L 2834 3500 
L 3513 3500 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-44" d="M 2194 1759 
Q 1497 1759 1228 1600 
Q 959 1441 959 1056 
Q 959 750 1161 570 
Q 1363 391 1709 391 
Q 2188 391 2477 730 
Q 2766 1069 2766 1631 
L 2766 1759 
L 2194 1759 
z
M 3341 1997 
L 3341 0 
L 2766 0 
L 2766 531 
Q 2569 213 2275 61 
Q 1981 -91 1556 -91 
Q 1019 -91 701 211 
Q 384 513 384 1019 
Q 384 1609 779 1909 
Q 1175 2209 1959 2209 
L 2766 2209 
L 2766 2266 
Q 2766 2663 2505 2880 
Q 2244 3097 1772 3097 
Q 1472 3097 1187 3025 
Q 903 2953 641 2809 
L 641 3341 
Q 956 3463 1253 3523 
Q 1550 3584 1831 3584 
Q 2591 3584 2966 3190 
Q 3341 2797 3341 1997 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-2c" d="M 628 4666 
L 1259 4666 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-50" d="M 3328 2828 
Q 3544 3216 3844 3400 
Q 4144 3584 4550 3584 
Q 5097 3584 5394 3201 
Q 5691 2819 5691 2113 
L 5691 0 
L 5113 0 
L 5113 2094 
Q 5113 2597 4934 2840 
Q 4756 3084 4391 3084 
Q 3944 3084 3684 2787 
Q 3425 2491 3425 1978 
L 3425 0 
L 2847 0 
L 2847 2094 
Q 2847 2600 2669 2842 
Q 2491 3084 2119 3084 
Q 1678 3084 1418 2786 
Q 1159 2488 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1356 3278 1631 3431 
Q 1906 3584 2284 3584 
Q 2666 3584 2933 3390 
Q 3200 3197 3328 2828 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-26"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(69.828125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(133.203125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(172.5625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(211.46875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(273 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(336.375 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(375.578125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(407.359375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(459.453125 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(520.984375 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(584.359375 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(636.453125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(697.640625 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(737 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(770.6875 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(802.46875 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(846.5625 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(906.34375 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(965.53125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1026.8125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(1078.90625 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(1110.6875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1140.1875 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1203.5625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1255.65625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1294.859375 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1335.96875 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1399.34375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1496.75 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1558.28125 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1621.65625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1660.859375 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_2">
     <g id="line2d_32">
      <path d="M 207.792812 225.564855 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m252d898387" x="207.792812" y="225.564855" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_5">
      <!-- Gate driver: Texas Instruments -->
      <g style="fill: #a3a9b1" transform="translate(48.874063 229.364074) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-2a" d="M 3809 666 
L 3809 1919 
L 2778 1919 
L 2778 2438 
L 4434 2438 
L 4434 434 
Q 4069 175 3628 42 
Q 3188 -91 2688 -91 
Q 1594 -91 976 548 
Q 359 1188 359 2328 
Q 359 3472 976 4111 
Q 1594 4750 2688 4750 
Q 3144 4750 3555 4637 
Q 3966 4525 4313 4306 
L 4313 3634 
Q 3963 3931 3569 4081 
Q 3175 4231 2741 4231 
Q 1884 4231 1454 3753 
Q 1025 3275 1025 2328 
Q 1025 1384 1454 906 
Q 1884 428 2741 428 
Q 3075 428 3337 486 
Q 3600 544 3809 666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-47" d="M 2906 2969 
L 2906 4863 
L 3481 4863 
L 3481 0 
L 2906 0 
L 2906 525 
Q 2725 213 2448 61 
Q 2172 -91 1784 -91 
Q 1150 -91 751 415 
Q 353 922 353 1747 
Q 353 2572 751 3078 
Q 1150 3584 1784 3584 
Q 2172 3584 2448 3432 
Q 2725 3281 2906 2969 
z
M 947 1747 
Q 947 1113 1208 752 
Q 1469 391 1925 391 
Q 2381 391 2643 752 
Q 2906 1113 2906 1747 
Q 2906 2381 2643 2742 
Q 2381 3103 1925 3103 
Q 1469 3103 1208 2742 
Q 947 2381 947 1747 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-4c" d="M 603 3500 
L 1178 3500 
L 1178 0 
L 603 0 
L 603 3500 
z
M 603 4863 
L 1178 4863 
L 1178 4134 
L 603 4134 
L 603 4863 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-59" d="M 191 3500 
L 800 3500 
L 1894 563 
L 2988 3500 
L 3597 3500 
L 2284 0 
L 1503 0 
L 191 3500 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-2a"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(77.484375 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(138.765625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(177.96875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(239.5 0)"/>
       <use xlink:href="#DejaVuSans-47" transform="translate(271.28125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(334.765625 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(375.875 0)"/>
       <use xlink:href="#DejaVuSans-59" transform="translate(403.65625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(462.84375 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(524.375 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(563.734375 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(597.421875 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(629.203125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(673.296875 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(733.078125 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(792.265625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(853.546875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(905.640625 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(937.421875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(966.921875 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1030.296875 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1082.390625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1121.59375 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1162.703125 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1226.078125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1323.484375 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1385.015625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1448.390625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1487.59375 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_3">
     <g id="line2d_33">
      <path d="M 207.792812 198.262177 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m252d898387" x="207.792812" y="198.262177" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_6">
      <!-- Temperature sensor: Texas Instruments -->
      <g style="fill: #a3a9b1" transform="translate(5.76 202.061005) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-53" d="M 1159 525 
L 1159 -1331 
L 581 -1331 
L 581 3500 
L 1159 3500 
L 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
z
M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-37"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(44.09375 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(105.625 0)"/>
       <use xlink:href="#DejaVuSans-53" transform="translate(203.03125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(266.515625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(328.046875 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(369.15625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(430.4375 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(469.640625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(533.015625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(571.921875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(633.453125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(665.234375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(717.328125 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(778.859375 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(842.234375 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(894.328125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(955.515625 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(994.875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(1028.5625 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(1060.34375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1104.4375 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(1164.21875 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(1223.40625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1284.6875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(1336.78125 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(1368.5625 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1398.0625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1461.4375 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1513.53125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1552.734375 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1593.84375 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1657.21875 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1754.625 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1816.15625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1879.53125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1918.734375 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_4">
     <g id="line2d_34">
      <path d="M 207.792812 170.959498 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m252d898387" x="207.792812" y="170.959498" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_7">
      <!-- Digital isolator: Texas Instruments -->
      <g style="fill: #a3a9b1" transform="translate(32.650625 174.758717) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-27" d="M 1259 4147 
L 1259 519 
L 2022 519 
Q 2988 519 3436 956 
Q 3884 1394 3884 2338 
Q 3884 3275 3436 3711 
Q 2988 4147 2022 4147 
L 1259 4147 
z
M 628 4666 
L 1925 4666 
Q 3281 4666 3915 4102 
Q 4550 3538 4550 2338 
Q 4550 1131 3912 565 
Q 3275 0 1925 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-4a" d="M 2906 1791 
Q 2906 2416 2648 2759 
Q 2391 3103 1925 3103 
Q 1463 3103 1205 2759 
Q 947 2416 947 1791 
Q 947 1169 1205 825 
Q 1463 481 1925 481 
Q 2391 481 2648 825 
Q 2906 1169 2906 1791 
z
M 3481 434 
Q 3481 -459 3084 -895 
Q 2688 -1331 1869 -1331 
Q 1566 -1331 1297 -1286 
Q 1028 -1241 775 -1147 
L 775 -588 
Q 1028 -725 1275 -790 
Q 1522 -856 1778 -856 
Q 2344 -856 2625 -561 
Q 2906 -266 2906 331 
L 2906 616 
Q 2728 306 2450 153 
Q 2172 0 1784 0 
Q 1141 0 747 490 
Q 353 981 353 1791 
Q 353 2603 747 3093 
Q 1141 3584 1784 3584 
Q 2172 3584 2450 3431 
Q 2728 3278 2906 2969 
L 2906 3500 
L 3481 3500 
L 3481 434 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-4f" d="M 603 4863 
L 1178 4863 
L 1178 0 
L 603 0 
L 603 4863 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-27"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(77 0)"/>
       <use xlink:href="#DejaVuSans-4a" transform="translate(104.78125 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(168.265625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(196.046875 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(235.25 0)"/>
       <use xlink:href="#DejaVuSans-4f" transform="translate(296.53125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(324.3125 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(356.09375 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(383.875 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(435.96875 0)"/>
       <use xlink:href="#DejaVuSans-4f" transform="translate(497.15625 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(524.9375 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(586.21875 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(625.421875 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(686.609375 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(725.96875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(759.65625 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(791.4375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(835.53125 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(895.3125 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(954.5 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1015.78125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(1067.875 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(1099.65625 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1129.15625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1192.53125 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1244.625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1283.828125 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1324.9375 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1388.3125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1485.71875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1547.25 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1610.625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1649.828125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_5">
     <g id="line2d_35">
      <path d="M 207.792812 143.65682 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m252d898387" x="207.792812" y="143.65682" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_8">
      <!-- BMS AFE: Texas Instruments -->
      <g style="fill: #a3a9b1" transform="translate(61.320938 147.455648) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-25" d="M 1259 2228 
L 1259 519 
L 2272 519 
Q 2781 519 3026 730 
Q 3272 941 3272 1375 
Q 3272 1813 3026 2020 
Q 2781 2228 2272 2228 
L 1259 2228 
z
M 1259 4147 
L 1259 2741 
L 2194 2741 
Q 2656 2741 2882 2914 
Q 3109 3088 3109 3444 
Q 3109 3797 2882 3972 
Q 2656 4147 2194 4147 
L 1259 4147 
z
M 628 4666 
L 2241 4666 
Q 2963 4666 3353 4366 
Q 3744 4066 3744 3513 
Q 3744 3084 3544 2831 
Q 3344 2578 2956 2516 
Q 3422 2416 3680 2098 
Q 3938 1781 3938 1306 
Q 3938 681 3513 340 
Q 3088 0 2303 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-30" d="M 628 4666 
L 1569 4666 
L 2759 1491 
L 3956 4666 
L 4897 4666 
L 4897 0 
L 4281 0 
L 4281 4097 
L 3078 897 
L 2444 897 
L 1241 4097 
L 1241 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-36" d="M 3425 4513 
L 3425 3897 
Q 3066 4069 2747 4153 
Q 2428 4238 2131 4238 
Q 1616 4238 1336 4038 
Q 1056 3838 1056 3469 
Q 1056 3159 1242 3001 
Q 1428 2844 1947 2747 
L 2328 2669 
Q 3034 2534 3370 2195 
Q 3706 1856 3706 1288 
Q 3706 609 3251 259 
Q 2797 -91 1919 -91 
Q 1588 -91 1214 -16 
Q 841 59 441 206 
L 441 856 
Q 825 641 1194 531 
Q 1563 422 1919 422 
Q 2459 422 2753 634 
Q 3047 847 3047 1241 
Q 3047 1584 2836 1778 
Q 2625 1972 2144 2069 
L 1759 2144 
Q 1053 2284 737 2584 
Q 422 2884 422 3419 
Q 422 4038 858 4394 
Q 1294 4750 2059 4750 
Q 2388 4750 2728 4690 
Q 3069 4631 3425 4513 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-24" d="M 2188 4044 
L 1331 1722 
L 3047 1722 
L 2188 4044 
z
M 1831 4666 
L 2547 4666 
L 4325 0 
L 3669 0 
L 3244 1197 
L 1141 1197 
L 716 0 
L 50 0 
L 1831 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-29" d="M 628 4666 
L 3309 4666 
L 3309 4134 
L 1259 4134 
L 1259 2759 
L 3109 2759 
L 3109 2228 
L 1259 2228 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-28" d="M 628 4666 
L 3578 4666 
L 3578 4134 
L 1259 4134 
L 1259 2753 
L 3481 2753 
L 3481 2222 
L 1259 2222 
L 1259 531 
L 3634 531 
L 3634 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-25"/>
       <use xlink:href="#DejaVuSans-30" transform="translate(68.609375 0)"/>
       <use xlink:href="#DejaVuSans-36" transform="translate(154.890625 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(218.375 0)"/>
       <use xlink:href="#DejaVuSans-24" transform="translate(250.15625 0)"/>
       <use xlink:href="#DejaVuSans-29" transform="translate(318.5625 0)"/>
       <use xlink:href="#DejaVuSans-28" transform="translate(376.078125 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(439.265625 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(472.953125 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(504.734375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(548.828125 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(608.609375 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(667.796875 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(729.078125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(781.171875 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(812.953125 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(842.453125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(905.828125 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(957.921875 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(997.125 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1038.234375 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1101.609375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1199.015625 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1260.546875 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1323.921875 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1363.125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_6">
     <g id="line2d_36">
      <path d="M 207.792812 116.354141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m252d898387" x="207.792812" y="116.354141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_9">
      <!-- ECU MCU: Norvane Devices -->
      <g style="fill: #a3a9b1" transform="translate(64.730313 120.15336) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-38" d="M 556 4666 
L 1191 4666 
L 1191 1831 
Q 1191 1081 1462 751 
Q 1734 422 2344 422 
Q 2950 422 3222 751 
Q 3494 1081 3494 1831 
L 3494 4666 
L 4128 4666 
L 4128 1753 
Q 4128 841 3676 375 
Q 3225 -91 2344 -91 
Q 1459 -91 1007 375 
Q 556 841 556 1753 
L 556 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-31" d="M 628 4666 
L 1478 4666 
L 3547 763 
L 3547 4666 
L 4159 4666 
L 4159 0 
L 3309 0 
L 1241 3903 
L 1241 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-46" d="M 3122 3366 
L 3122 2828 
Q 2878 2963 2633 3030 
Q 2388 3097 2138 3097 
Q 1578 3097 1268 2742 
Q 959 2388 959 1747 
Q 959 1106 1268 751 
Q 1578 397 2138 397 
Q 2388 397 2633 464 
Q 2878 531 3122 666 
L 3122 134 
Q 2881 22 2623 -34 
Q 2366 -91 2075 -91 
Q 1284 -91 818 406 
Q 353 903 353 1747 
Q 353 2603 823 3093 
Q 1294 3584 2113 3584 
Q 2378 3584 2631 3529 
Q 2884 3475 3122 3366 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-28"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(63.1875 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(133.015625 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(206.203125 0)"/>
       <use xlink:href="#DejaVuSans-30" transform="translate(237.984375 0)"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(324.265625 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(394.09375 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(467.28125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(500.96875 0)"/>
       <use xlink:href="#DejaVuSans-31" transform="translate(532.75 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(607.5625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(668.75 0)"/>
       <use xlink:href="#DejaVuSans-59" transform="translate(709.859375 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(769.046875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(830.328125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(893.703125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(955.234375 0)"/>
       <use xlink:href="#DejaVuSans-27" transform="translate(987.015625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1064.015625 0)"/>
       <use xlink:href="#DejaVuSans-59" transform="translate(1125.546875 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(1184.734375 0)"/>
       <use xlink:href="#DejaVuSans-46" transform="translate(1212.515625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1267.5 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1329.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_7">
     <g id="line2d_37">
      <path d="M 207.792812 89.051463 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m252d898387" x="207.792812" y="89.051463" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_10">
      <!-- ECU MCU: Texas Instruments -->
      <g style="fill: #a3a9b1" transform="translate(58.519375 92.850291) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-28"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(63.1875 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(133.015625 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(206.203125 0)"/>
       <use xlink:href="#DejaVuSans-30" transform="translate(237.984375 0)"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(324.265625 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(394.09375 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(467.28125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(500.96875 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(532.75 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(576.84375 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(636.625 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(695.8125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(757.09375 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(809.1875 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(840.96875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(870.46875 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(933.84375 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(985.9375 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1025.140625 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1066.25 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1129.625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1227.03125 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1288.5625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1351.9375 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1391.140625 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_8">
     <g id="line2d_38">
      <path d="M 207.792812 61.748784 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m252d898387" x="207.792812" y="61.748784" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_11">
      <!-- ECU MCU: Veltrix Micro -->
      <g style="fill: #a3a9b1" transform="translate(87.752188 65.548003) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-39" d="M 1831 0 
L 50 4666 
L 709 4666 
L 2188 738 
L 3669 4666 
L 4325 4666 
L 2547 0 
L 1831 0 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-28"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(63.1875 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(133.015625 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(206.203125 0)"/>
       <use xlink:href="#DejaVuSans-30" transform="translate(237.984375 0)"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(324.265625 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(394.09375 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(467.28125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(500.96875 0)"/>
       <use xlink:href="#DejaVuSans-39" transform="translate(532.75 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(593.390625 0)"/>
       <use xlink:href="#DejaVuSans-4f" transform="translate(654.921875 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(682.703125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(721.90625 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(763.015625 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(790.796875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(849.984375 0)"/>
       <use xlink:href="#DejaVuSans-30" transform="translate(881.765625 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(968.046875 0)"/>
       <use xlink:href="#DejaVuSans-46" transform="translate(995.828125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1050.8125 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(1089.71875 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="LineCollection_1">
    <path d="M 553.765128 269.249141 
L 553.765128 45.367177 
" clip-path="url(#pe057afc314)" style="fill: none; stroke-dasharray: 3.934848,1.701556; stroke-dashoffset: 0; stroke: #ff6b6b; stroke-width: 1.063472"/>
   </g>
   <g id="LineCollection_2">
    <path d="M 224.267685 252.867534 
L 452.473614 252.867534 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #4ea5f0; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_3">
    <path d="M 224.267685 225.564855 
L 440.745896 225.564855 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #4ea5f0; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_4">
    <path d="M 224.267685 198.262177 
L 383.169989 198.262177 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #4ea5f0; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_5">
    <path d="M 224.267685 170.959498 
L 387.136516 170.959498 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #4ea5f0; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_6">
    <path d="M 224.267685 143.65682 
L 383.169989 143.65682 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #4ea5f0; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_7">
    <path d="M 334.383471 116.354141 
L 473.839606 116.354141 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #4ea5f0; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_8">
    <path d="M 224.267685 89.051463 
L 486.089078 89.051463 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #4ea5f0; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_9">
    <path d="M 403.78804 61.748784 
L 543.244175 61.748784 
" clip-path="url(#pe057afc314)" style="fill: none; stroke: #4ea5f0; stroke-width: 1.949699"/>
   </g>
   <g id="PathCollection_1">
    <path d="M 409.249578 255.969328 
C 410.072184 255.969328 410.861208 255.642503 411.442878 255.060833 
C 412.024548 254.479163 412.351372 253.690139 412.351372 252.867534 
C 412.351372 252.044928 412.024548 251.255904 411.442878 250.674234 
C 410.861208 250.092564 410.072184 249.765739 409.249578 249.765739 
C 408.426973 249.765739 407.637948 250.092564 407.056279 250.674234 
C 406.474609 251.255904 406.147784 252.044928 406.147784 252.867534 
C 406.147784 253.690139 406.474609 254.479163 407.056279 255.060833 
C 407.637948 255.642503 408.426973 255.969328 409.249578 255.969328 
z
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 397.52186 228.666649 
C 398.344466 228.666649 399.13349 228.339825 399.71516 227.758155 
C 400.29683 227.176485 400.623654 226.38746 400.623654 225.564855 
C 400.623654 224.74225 400.29683 223.953225 399.71516 223.371555 
C 399.13349 222.789885 398.344466 222.463061 397.52186 222.463061 
C 396.699255 222.463061 395.91023 222.789885 395.32856 223.371555 
C 394.74689 223.953225 394.420066 224.74225 394.420066 225.564855 
C 394.420066 226.38746 394.74689 227.176485 395.32856 227.758155 
C 395.91023 228.339825 396.699255 228.666649 397.52186 228.666649 
z
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 339.945954 201.363971 
C 340.768559 201.363971 341.557583 201.037146 342.139253 200.455476 
C 342.720923 199.873806 343.047748 199.084782 343.047748 198.262177 
C 343.047748 197.439571 342.720923 196.650547 342.139253 196.068877 
C 341.557583 195.487207 340.768559 195.160382 339.945954 195.160382 
C 339.123348 195.160382 338.334324 195.487207 337.752654 196.068877 
C 337.170984 196.650547 336.844159 197.439571 336.844159 198.262177 
C 336.844159 199.084782 337.170984 199.873806 337.752654 200.455476 
C 338.334324 201.037146 339.123348 201.363971 339.945954 201.363971 
z
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 343.91248 174.061292 
C 344.735086 174.061292 345.52411 173.734468 346.10578 173.152798 
C 346.68745 172.571128 347.014274 171.782103 347.014274 170.959498 
C 347.014274 170.136893 346.68745 169.347868 346.10578 168.766198 
C 345.52411 168.184528 344.735086 167.857704 343.91248 167.857704 
C 343.089875 167.857704 342.30085 168.184528 341.71918 168.766198 
C 341.13751 169.347868 340.810686 170.136893 340.810686 170.959498 
C 340.810686 171.782103 341.13751 172.571128 341.71918 173.152798 
C 342.30085 173.734468 343.089875 174.061292 343.91248 174.061292 
z
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 339.945954 146.758614 
C 340.768559 146.758614 341.557583 146.431789 342.139253 145.850119 
C 342.720923 145.268449 343.047748 144.479425 343.047748 143.65682 
C 343.047748 142.834214 342.720923 142.04519 342.139253 141.46352 
C 341.557583 140.88185 340.768559 140.555025 339.945954 140.555025 
C 339.123348 140.555025 338.334324 140.88185 337.752654 141.46352 
C 337.170984 142.04519 336.844159 142.834214 336.844159 143.65682 
C 336.844159 144.479425 337.170984 145.268449 337.752654 145.850119 
C 338.334324 146.431789 339.123348 146.758614 339.945954 146.758614 
z
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 429.43004 119.455935 
C 430.252645 119.455935 431.04167 119.129111 431.62334 118.547441 
C 432.20501 117.965771 432.531834 117.176746 432.531834 116.354141 
C 432.531834 115.531536 432.20501 114.742511 431.62334 114.160841 
C 431.04167 113.579171 430.252645 113.252347 429.43004 113.252347 
C 428.607434 113.252347 427.81841 113.579171 427.23674 114.160841 
C 426.65507 114.742511 426.328246 115.531536 426.328246 116.354141 
C 426.328246 117.176746 426.65507 117.965771 427.23674 118.547441 
C 427.81841 119.129111 428.607434 119.455935 429.43004 119.455935 
z
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 442.865042 92.153257 
C 443.687647 92.153257 444.476672 91.826432 445.058342 91.244762 
C 445.640012 90.663092 445.966836 89.874068 445.966836 89.051463 
C 445.966836 88.228857 445.640012 87.439833 445.058342 86.858163 
C 444.476672 86.276493 443.687647 85.949668 442.865042 85.949668 
C 442.042437 85.949668 441.253412 86.276493 440.671742 86.858163 
C 440.090072 87.439833 439.763248 88.228857 439.763248 89.051463 
C 439.763248 89.874068 440.090072 90.663092 440.671742 91.244762 
C 441.253412 91.826432 442.042437 92.153257 442.865042 92.153257 
z
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 498.834608 64.850578 
C 499.657214 64.850578 500.446238 64.523754 501.027908 63.942084 
C 501.609578 63.360414 501.936403 62.57139 501.936403 61.748784 
C 501.936403 60.926179 501.609578 60.137154 501.027908 59.555484 
C 500.446238 58.973814 499.657214 58.64699 498.834608 58.64699 
C 498.012003 58.64699 497.222978 58.973814 496.641309 59.555484 
C 496.059639 60.137154 495.732814 60.926179 495.732814 61.748784 
C 495.732814 62.57139 496.059639 63.360414 496.641309 63.942084 
C 497.222978 64.523754 498.012003 64.850578 498.834608 64.850578 
z
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
   </g>
   <g id="PathCollection_2">
    <path d="M 447.092467 258.628009 
L 447.092467 247.107059 
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 435.364749 231.32533 
L 435.364749 219.80438 
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 377.788843 204.022652 
L 377.788843 192.501702 
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 381.755369 176.719973 
L 381.755369 165.199023 
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 377.788843 149.417295 
L 377.788843 137.896345 
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 469.681264 122.114616 
L 469.681264 110.593666 
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 480.707931 94.811938 
L 480.707931 83.290988 
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    <path d="M 539.085832 67.509259 
L 539.085832 55.988309 
" clip-path="url(#pe057afc314)" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
   </g>
  </g>
  <g id="patch_4">
   <path d="M 207.792812 269.249141 
L 570.24 269.249141 
L 570.24 45.367177 
L 207.792812 45.367177 
L 207.792812 269.249141 
z
" style="fill: none; stroke: #8a9098; stroke-width: 0.8; stroke-linejoin: miter"/>
  </g>
  <g id="text_12">
   <!-- FIT per vehicle (log scale); dashed = target, 343 FIT -->
   <g style="fill: #e8e8e8" transform="translate(245.899531 298.317422) scale(0.11 -0.11)">
    <defs>
     <path id="DejaVuSans-4b" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 4863 
L 1159 4863 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-b" d="M 1984 4856 
Q 1566 4138 1362 3434 
Q 1159 2731 1159 2009 
Q 1159 1288 1364 580 
Q 1569 -128 1984 -844 
L 1484 -844 
Q 1016 -109 783 600 
Q 550 1309 550 2009 
Q 550 2706 781 3412 
Q 1013 4119 1484 4856 
L 1984 4856 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-c" d="M 513 4856 
L 1013 4856 
Q 1481 4119 1714 3412 
Q 1947 2706 1947 2009 
Q 1947 1309 1714 600 
Q 1481 -109 1013 -844 
L 513 -844 
Q 928 -128 1133 580 
Q 1338 1288 1338 2009 
Q 1338 2731 1133 3434 
Q 928 4138 513 4856 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-1e" d="M 750 3309 
L 1409 3309 
L 1409 2516 
L 750 2516 
L 750 3309 
z
M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-20" d="M 678 2906 
L 4684 2906 
L 4684 2381 
L 678 2381 
L 678 2906 
z
M 678 1631 
L 4684 1631 
L 4684 1100 
L 678 1100 
L 678 1631 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-f" d="M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-16" d="M 2597 2516 
Q 3050 2419 3304 2112 
Q 3559 1806 3559 1356 
Q 3559 666 3084 287 
Q 2609 -91 1734 -91 
Q 1441 -91 1130 -33 
Q 819 25 488 141 
L 488 750 
Q 750 597 1062 519 
Q 1375 441 1716 441 
Q 2309 441 2620 675 
Q 2931 909 2931 1356 
Q 2931 1769 2642 2001 
Q 2353 2234 1838 2234 
L 1294 2234 
L 1294 2753 
L 1863 2753 
Q 2328 2753 2575 2939 
Q 2822 3125 2822 3475 
Q 2822 3834 2567 4026 
Q 2313 4219 1838 4219 
Q 1578 4219 1281 4162 
Q 984 4106 628 3988 
L 628 4550 
Q 988 4650 1302 4700 
Q 1616 4750 1894 4750 
Q 2613 4750 3031 4423 
Q 3450 4097 3450 3541 
Q 3450 3153 3228 2886 
Q 3006 2619 2597 2516 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-17" d="M 2419 4116 
L 825 1625 
L 2419 1625 
L 2419 4116 
z
M 2253 4666 
L 3047 4666 
L 3047 1625 
L 3713 1625 
L 3713 1100 
L 3047 1100 
L 3047 0 
L 2419 0 
L 2419 1100 
L 313 1100 
L 313 1709 
L 2253 4666 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-29"/>
    <use xlink:href="#DejaVuSans-2c" transform="translate(57.515625 0)"/>
    <use xlink:href="#DejaVuSans-37" transform="translate(87.015625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(148.09375 0)"/>
    <use xlink:href="#DejaVuSans-53" transform="translate(179.875 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(243.359375 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(304.890625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(346 0)"/>
    <use xlink:href="#DejaVuSans-59" transform="translate(377.78125 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(436.96875 0)"/>
    <use xlink:href="#DejaVuSans-4b" transform="translate(498.5 0)"/>
    <use xlink:href="#DejaVuSans-4c" transform="translate(561.875 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(589.65625 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(644.640625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(672.421875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(733.953125 0)"/>
    <use xlink:href="#DejaVuSans-b" transform="translate(765.734375 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(804.75 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(832.53125 0)"/>
    <use xlink:href="#DejaVuSans-4a" transform="translate(893.71875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(957.203125 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(988.984375 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(1041.078125 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(1096.0625 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(1157.34375 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(1185.125 0)"/>
    <use xlink:href="#DejaVuSans-c" transform="translate(1246.65625 0)"/>
    <use xlink:href="#DejaVuSans-1e" transform="translate(1285.671875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1319.359375 0)"/>
    <use xlink:href="#DejaVuSans-47" transform="translate(1351.140625 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(1414.625 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(1475.90625 0)"/>
    <use xlink:href="#DejaVuSans-4b" transform="translate(1528 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(1591.375 0)"/>
    <use xlink:href="#DejaVuSans-47" transform="translate(1652.90625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1716.390625 0)"/>
    <use xlink:href="#DejaVuSans-20" transform="translate(1748.171875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1831.96875 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(1863.75 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(1902.953125 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(1964.234375 0)"/>
    <use xlink:href="#DejaVuSans-4a" transform="translate(2003.59375 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(2067.078125 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(2128.609375 0)"/>
    <use xlink:href="#DejaVuSans-f" transform="translate(2167.8125 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(2199.59375 0)"/>
    <use xlink:href="#DejaVuSans-16" transform="translate(2231.375 0)"/>
    <use xlink:href="#DejaVuSans-17" transform="translate(2295 0)"/>
    <use xlink:href="#DejaVuSans-16" transform="translate(2358.625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(2422.25 0)"/>
    <use xlink:href="#DejaVuSans-29" transform="translate(2454.03125 0)"/>
    <use xlink:href="#DejaVuSans-2c" transform="translate(2511.546875 0)"/>
    <use xlink:href="#DejaVuSans-37" transform="translate(2541.046875 0)"/>
   </g>
  </g>
  <g id="patch_5">
   <path d="M 325.452349 28.087177 
L 452.580463 28.087177 
L 452.580463 5.76 
L 325.452349 5.76 
z
" style="fill: #26292d"/>
  </g>
  <g id="patch_6">
   <path d="M 326.452349 27.087177 
L 346.779526 27.087177 
L 346.779526 6.76 
L 326.452349 6.76 
z
" clip-path="url(#p8980e989f5)" style="fill: #26292d"/>
  </g>
  <g id="line2d_39">
   <path d="M 326.452349 16.923588 
L 346.779526 16.923588 
" clip-path="url(#p8980e989f5)" style="fill: none; stroke: #4ea5f0; stroke-width: 1.949699"/>
  </g>
  <g id="line2d_40">
   <path d="M 336.615937 16.923588 
" clip-path="url(#p8980e989f5)" style="fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square"/>
   <defs>
    <path id="m44cf24941a" d="M 0 3.101794 
C 0.822605 3.101794 1.61163 2.77497 2.1933 2.1933 
C 2.77497 1.61163 3.101794 0.822605 3.101794 0 
C 3.101794 -0.822605 2.77497 -1.61163 2.1933 -2.1933 
C 1.61163 -2.77497 0.822605 -3.101794 0 -3.101794 
C -0.822605 -3.101794 -1.61163 -2.77497 -2.1933 -2.1933 
C -2.77497 -1.61163 -3.101794 -0.822605 -3.101794 0 
C -3.101794 0.822605 -2.77497 1.61163 -2.1933 2.1933 
C -1.61163 2.77497 -0.822605 3.101794 0 3.101794 
z
" style="stroke: #4ea5f0; stroke-width: 0.886227"/>
   </defs>
   <g clip-path="url(#p8980e989f5)">
    <use xlink:href="#m44cf24941a" x="336.615937" y="16.923588" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
   </g>
  </g>
  <g id="line2d_41">
   <path d="M 336.615937 16.923588 
" clip-path="url(#p8980e989f5)" style="fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square"/>
   <defs>
    <path id="m5e0bb6b220" d="M 0 5.760475 
L 0 -5.760475 
" style="stroke: #4ea5f0; stroke-width: 0.886227"/>
   </defs>
   <g clip-path="url(#p8980e989f5)">
    <use xlink:href="#m5e0bb6b220" x="336.615937" y="16.923588" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
   </g>
  </g>
  <g id="text_13">
   <!-- most reliable or tied -->
   <g style="fill: #e8e8e8" transform="translate(350.619526 19.521635) scale(0.1 -0.1)">
    <defs>
     <path id="DejaVuSans-45" d="M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
M 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
L 1159 0 
L 581 0 
L 581 4863 
L 1159 4863 
L 1159 2969 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-50"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(97.40625 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(158.59375 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(210.6875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(249.890625 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(281.671875 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(320.578125 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(382.109375 0)"/>
    <use xlink:href="#DejaVuSans-4c" transform="translate(409.890625 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(437.671875 0)"/>
    <use xlink:href="#DejaVuSans-45" transform="translate(498.953125 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(562.4375 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(590.21875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(651.75 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(683.53125 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(744.71875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(785.828125 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(817.609375 0)"/>
    <use xlink:href="#DejaVuSans-4c" transform="translate(856.8125 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(884.59375 0)"/>
    <use xlink:href="#DejaVuSans-47" transform="translate(946.125 0)"/>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="pe057afc314">
   <rect x="207.792812" y="45.367177" width="362.447188" height="223.881964"/>
  </clipPath>
  <clipPath id="p8980e989f5">
   <path d="M 326.452349 27.087177 
L 326.452349 6.76 
L 346.779526 6.76 
L 346.779526 27.087177 
"/>
  </clipPath>
 </defs>
</svg>
`,ai=`<?xml version="1.0" encoding="utf-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="576pt" height="162.72pt" viewBox="0 0 576 162.72" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:date>2026-12-04T14:33:25.522903</dc:date>
    <dc:format>image/svg+xml</dc:format>
    <dc:creator>
     <cc:Agent>
      <dc:title>Matplotlib v3.11.2, https://matplotlib.org/</dc:title>
     </cc:Agent>
    </dc:creator>
   </cc:Work>
  </rdf:RDF>
 </metadata>
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="figure_1">
  <g id="patch_1">
   <path d="M 0 162.72 
L 576 162.72 
L 576 0 
L 0 0 
z
" style="fill: #ffffff"/>
  </g>
  <g id="patch_2">
   <path d="M 0 162.72 
L 576 162.72 
L 576 0 
L 0 0 
z
" style="fill: #26292d; stroke: #26292d; stroke-linejoin: miter"/>
  </g>
  <g id="axes_1">
   <g id="patch_3">
    <path d="M 44.600625 130.755312 
L 477.564687 130.755312 
L 477.564687 5.76 
L 44.600625 5.76 
z
" style="fill: #26292d"/>
   </g>
   <g id="matplotlib.axis_1">
    <g id="xtick_1">
     <g id="text_1">
      <!-- MCU -->
      <g style="fill: #a3a9b1" transform="translate(69.21612 140.552969) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-30" d="M 628 4666 
L 1569 4666 
L 2759 1491 
L 3956 4666 
L 4897 4666 
L 4897 0 
L 4281 0 
L 4281 4097 
L 3078 897 
L 2444 897 
L 1241 4097 
L 1241 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-26" d="M 4122 4306 
L 4122 3641 
Q 3803 3938 3442 4084 
Q 3081 4231 2675 4231 
Q 1875 4231 1450 3742 
Q 1025 3253 1025 2328 
Q 1025 1406 1450 917 
Q 1875 428 2675 428 
Q 3081 428 3442 575 
Q 3803 722 4122 1019 
L 4122 359 
Q 3791 134 3420 21 
Q 3050 -91 2638 -91 
Q 1578 -91 968 557 
Q 359 1206 359 2328 
Q 359 3453 968 4101 
Q 1578 4750 2638 4750 
Q 3056 4750 3426 4639 
Q 3797 4528 4122 4306 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-38" d="M 556 4666 
L 1191 4666 
L 1191 1831 
Q 1191 1081 1462 751 
Q 1734 422 2344 422 
Q 2950 422 3222 751 
Q 3494 1081 3494 1831 
L 3494 4666 
L 4128 4666 
L 4128 1753 
Q 4128 841 3676 375 
Q 3225 -91 2344 -91 
Q 1459 -91 1007 375 
Q 556 841 556 1753 
L 556 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-30"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(86.28125 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(156.109375 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_2">
     <g id="text_2">
      <!-- AFE -->
      <g style="fill: #a3a9b1" transform="translate(131.359392 140.552969) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-24" d="M 2188 4044 
L 1331 1722 
L 3047 1722 
L 2188 4044 
z
M 1831 4666 
L 2547 4666 
L 4325 0 
L 3669 0 
L 3244 1197 
L 1141 1197 
L 716 0 
L 50 0 
L 1831 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-29" d="M 628 4666 
L 3309 4666 
L 3309 4134 
L 1259 4134 
L 1259 2759 
L 3109 2759 
L 3109 2228 
L 1259 2228 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-28" d="M 628 4666 
L 3578 4666 
L 3578 4134 
L 1259 4134 
L 1259 2753 
L 3481 2753 
L 3481 2222 
L 1259 2222 
L 1259 531 
L 3634 531 
L 3634 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-24"/>
       <use xlink:href="#DejaVuSans-29" transform="translate(68.40625 0)"/>
       <use xlink:href="#DejaVuSans-28" transform="translate(125.921875 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_3">
     <g id="text_3">
      <!-- Isolator -->
      <g style="fill: #a3a9b1" transform="translate(182.281571 140.55375) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-2c" d="M 628 4666 
L 1259 4666 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-56" d="M 2834 3397 
L 2834 2853 
Q 2591 2978 2328 3040 
Q 2066 3103 1784 3103 
Q 1356 3103 1142 2972 
Q 928 2841 928 2578 
Q 928 2378 1081 2264 
Q 1234 2150 1697 2047 
L 1894 2003 
Q 2506 1872 2764 1633 
Q 3022 1394 3022 966 
Q 3022 478 2636 193 
Q 2250 -91 1575 -91 
Q 1294 -91 989 -36 
Q 684 19 347 128 
L 347 722 
Q 666 556 975 473 
Q 1284 391 1588 391 
Q 1994 391 2212 530 
Q 2431 669 2431 922 
Q 2431 1156 2273 1281 
Q 2116 1406 1581 1522 
L 1381 1569 
Q 847 1681 609 1914 
Q 372 2147 372 2553 
Q 372 3047 722 3315 
Q 1072 3584 1716 3584 
Q 2034 3584 2315 3537 
Q 2597 3491 2834 3397 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-52" d="M 1959 3097 
Q 1497 3097 1228 2736 
Q 959 2375 959 1747 
Q 959 1119 1226 758 
Q 1494 397 1959 397 
Q 2419 397 2687 759 
Q 2956 1122 2956 1747 
Q 2956 2369 2687 2733 
Q 2419 3097 1959 3097 
z
M 1959 3584 
Q 2709 3584 3137 3096 
Q 3566 2609 3566 1747 
Q 3566 888 3137 398 
Q 2709 -91 1959 -91 
Q 1206 -91 779 398 
Q 353 888 353 1747 
Q 353 2609 779 3096 
Q 1206 3584 1959 3584 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-4f" d="M 603 4863 
L 1178 4863 
L 1178 0 
L 603 0 
L 603 4863 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-44" d="M 2194 1759 
Q 1497 1759 1228 1600 
Q 959 1441 959 1056 
Q 959 750 1161 570 
Q 1363 391 1709 391 
Q 2188 391 2477 730 
Q 2766 1069 2766 1631 
L 2766 1759 
L 2194 1759 
z
M 3341 1997 
L 3341 0 
L 2766 0 
L 2766 531 
Q 2569 213 2275 61 
Q 1981 -91 1556 -91 
Q 1019 -91 701 211 
Q 384 513 384 1019 
Q 384 1609 779 1909 
Q 1175 2209 1959 2209 
L 2766 2209 
L 2766 2266 
Q 2766 2663 2505 2880 
Q 2244 3097 1772 3097 
Q 1472 3097 1187 3025 
Q 903 2953 641 2809 
L 641 3341 
Q 956 3463 1253 3523 
Q 1550 3584 1831 3584 
Q 2591 3584 2966 3190 
Q 3341 2797 3341 1997 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-57" d="M 1172 4494 
L 1172 3500 
L 2356 3500 
L 2356 3053 
L 1172 3053 
L 1172 1153 
Q 1172 725 1289 603 
Q 1406 481 1766 481 
L 2356 481 
L 2356 0 
L 1766 0 
Q 1100 0 847 248 
Q 594 497 594 1153 
L 594 3053 
L 172 3053 
L 172 3500 
L 594 3500 
L 594 4494 
L 1172 4494 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-55" d="M 2631 2963 
Q 2534 3019 2420 3045 
Q 2306 3072 2169 3072 
Q 1681 3072 1420 2755 
Q 1159 2438 1159 1844 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1341 3275 1631 3429 
Q 1922 3584 2338 3584 
Q 2397 3584 2469 3576 
Q 2541 3569 2628 3553 
L 2631 2963 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-2c"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(29.5 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(81.59375 0)"/>
       <use xlink:href="#DejaVuSans-4f" transform="translate(142.78125 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(170.5625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(231.84375 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(271.046875 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(332.234375 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_4">
     <g id="text_4">
      <!-- Temp. -->
      <g style="fill: #a3a9b1" transform="translate(246.167813 141.553945) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-37" d="M -19 4666 
L 3928 4666 
L 3928 4134 
L 2272 4134 
L 2272 0 
L 1638 0 
L 1638 4134 
L -19 4134 
L -19 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-48" d="M 3597 1894 
L 3597 1613 
L 953 1613 
Q 991 1019 1311 708 
Q 1631 397 2203 397 
Q 2534 397 2845 478 
Q 3156 559 3463 722 
L 3463 178 
Q 3153 47 2828 -22 
Q 2503 -91 2169 -91 
Q 1331 -91 842 396 
Q 353 884 353 1716 
Q 353 2575 817 3079 
Q 1281 3584 2069 3584 
Q 2775 3584 3186 3129 
Q 3597 2675 3597 1894 
z
M 3022 2063 
Q 3016 2534 2758 2815 
Q 2500 3097 2075 3097 
Q 1594 3097 1305 2825 
Q 1016 2553 972 2059 
L 3022 2063 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-50" d="M 3328 2828 
Q 3544 3216 3844 3400 
Q 4144 3584 4550 3584 
Q 5097 3584 5394 3201 
Q 5691 2819 5691 2113 
L 5691 0 
L 5113 0 
L 5113 2094 
Q 5113 2597 4934 2840 
Q 4756 3084 4391 3084 
Q 3944 3084 3684 2787 
Q 3425 2491 3425 1978 
L 3425 0 
L 2847 0 
L 2847 2094 
Q 2847 2600 2669 2842 
Q 2491 3084 2119 3084 
Q 1678 3084 1418 2786 
Q 1159 2488 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1356 3278 1631 3431 
Q 1906 3584 2284 3584 
Q 2666 3584 2933 3390 
Q 3200 3197 3328 2828 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-53" d="M 1159 525 
L 1159 -1331 
L 581 -1331 
L 581 3500 
L 1159 3500 
L 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
z
M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-37"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(44.09375 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(105.625 0)"/>
       <use xlink:href="#DejaVuSans-53" transform="translate(203.03125 0)"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(266.515625 0)"/>
      </g>
      <!-- sensor -->
      <g style="fill: #a3a9b1" transform="translate(244.513125 153.555898) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-51" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-56"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(52.09375 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(113.625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(177 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(229.09375 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(290.28125 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_5">
     <g id="text_5">
      <!-- Gate -->
      <g style="fill: #a3a9b1" transform="translate(309.241554 141.553945) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-2a" d="M 3809 666 
L 3809 1919 
L 2778 1919 
L 2778 2438 
L 4434 2438 
L 4434 434 
Q 4069 175 3628 42 
Q 3188 -91 2688 -91 
Q 1594 -91 976 548 
Q 359 1188 359 2328 
Q 359 3472 976 4111 
Q 1594 4750 2688 4750 
Q 3144 4750 3555 4637 
Q 3966 4525 4313 4306 
L 4313 3634 
Q 3963 3931 3569 4081 
Q 3175 4231 2741 4231 
Q 1884 4231 1454 3753 
Q 1025 3275 1025 2328 
Q 1025 1384 1454 906 
Q 1884 428 2741 428 
Q 3075 428 3337 486 
Q 3600 544 3809 666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-2a"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(77.484375 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(138.765625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(177.96875 0)"/>
      </g>
      <!-- driver -->
      <g style="fill: #a3a9b1" transform="translate(306.506398 153.55668) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-47" d="M 2906 2969 
L 2906 4863 
L 3481 4863 
L 3481 0 
L 2906 0 
L 2906 525 
Q 2725 213 2448 61 
Q 2172 -91 1784 -91 
Q 1150 -91 751 415 
Q 353 922 353 1747 
Q 353 2572 751 3078 
Q 1150 3584 1784 3584 
Q 2172 3584 2448 3432 
Q 2725 3281 2906 2969 
z
M 947 1747 
Q 947 1113 1208 752 
Q 1469 391 1925 391 
Q 2381 391 2643 752 
Q 2906 1113 2906 1747 
Q 2906 2381 2643 2742 
Q 2381 3103 1925 3103 
Q 1469 3103 1208 2742 
Q 947 2381 947 1747 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-4c" d="M 603 3500 
L 1178 3500 
L 1178 0 
L 603 0 
L 603 3500 
z
M 603 4863 
L 1178 4863 
L 1178 4134 
L 603 4134 
L 603 4863 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-59" d="M 191 3500 
L 800 3500 
L 1894 563 
L 2988 3500 
L 3597 3500 
L 2284 0 
L 1503 0 
L 191 3500 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-47"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(63.484375 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(104.59375 0)"/>
       <use xlink:href="#DejaVuSans-59" transform="translate(132.375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(191.5625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(253.09375 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_6">
     <g id="text_6">
      <!-- Current -->
      <g style="fill: #a3a9b1" transform="translate(362.571545 141.553945) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-26"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(69.828125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(133.203125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(172.5625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(211.46875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(273 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(336.375 0)"/>
      </g>
      <!-- sensor -->
      <g style="fill: #a3a9b1" transform="translate(364.78092 153.555898) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-56"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(52.09375 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(113.625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(177 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(229.09375 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(290.28125 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_7">
     <g id="text_7">
      <!-- System -->
      <g style="fill: #a3a9b1" transform="translate(422.839036 140.552969) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-36" d="M 3425 4513 
L 3425 3897 
Q 3066 4069 2747 4153 
Q 2428 4238 2131 4238 
Q 1616 4238 1336 4038 
Q 1056 3838 1056 3469 
Q 1056 3159 1242 3001 
Q 1428 2844 1947 2747 
L 2328 2669 
Q 3034 2534 3370 2195 
Q 3706 1856 3706 1288 
Q 3706 609 3251 259 
Q 2797 -91 1919 -91 
Q 1588 -91 1214 -16 
Q 841 59 441 206 
L 441 856 
Q 825 641 1194 531 
Q 1563 422 1919 422 
Q 2459 422 2753 634 
Q 3047 847 3047 1241 
Q 3047 1584 2836 1778 
Q 2625 1972 2144 2069 
L 1759 2144 
Q 1053 2284 737 2584 
Q 422 2884 422 3419 
Q 422 4038 858 4394 
Q 1294 4750 2059 4750 
Q 2388 4750 2728 4690 
Q 3069 4631 3425 4513 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-5c" d="M 2059 -325 
Q 1816 -950 1584 -1140 
Q 1353 -1331 966 -1331 
L 506 -1331 
L 506 -850 
L 844 -850 
Q 1081 -850 1212 -737 
Q 1344 -625 1503 -206 
L 1606 56 
L 191 3500 
L 800 3500 
L 1894 763 
L 2988 3500 
L 3597 3500 
L 2059 -325 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-36"/>
       <use xlink:href="#DejaVuSans-5c" transform="translate(63.484375 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(122.671875 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(174.765625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(213.96875 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(275.5 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="matplotlib.axis_2">
    <g id="ytick_1">
     <g id="text_8">
      <!-- #3 -->
      <g style="fill: #a3a9b1" transform="translate(27.658437 111.11752) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-6" d="M 3272 2816 
L 2363 2816 
L 2100 1772 
L 3016 1772 
L 3272 2816 
z
M 2803 4594 
L 2478 3297 
L 3391 3297 
L 3719 4594 
L 4219 4594 
L 3897 3297 
L 4872 3297 
L 4872 2816 
L 3775 2816 
L 3519 1772 
L 4513 1772 
L 4513 1294 
L 3397 1294 
L 3072 0 
L 2572 0 
L 2894 1294 
L 1978 1294 
L 1656 0 
L 1153 0 
L 1478 1294 
L 494 1294 
L 494 1772 
L 1594 1772 
L 1856 2816 
L 850 2816 
L 850 3297 
L 1978 3297 
L 2297 4594 
L 2803 4594 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-16" d="M 2597 2516 
Q 3050 2419 3304 2112 
Q 3559 1806 3559 1356 
Q 3559 666 3084 287 
Q 2609 -91 1734 -91 
Q 1441 -91 1130 -33 
Q 819 25 488 141 
L 488 750 
Q 750 597 1062 519 
Q 1375 441 1716 441 
Q 2309 441 2620 675 
Q 2931 909 2931 1356 
Q 2931 1769 2642 2001 
Q 2353 2234 1838 2234 
L 1294 2234 
L 1294 2753 
L 1863 2753 
Q 2328 2753 2575 2939 
Q 2822 3125 2822 3475 
Q 2822 3834 2567 4026 
Q 2313 4219 1838 4219 
Q 1578 4219 1281 4162 
Q 984 4106 628 3988 
L 628 4550 
Q 988 4650 1302 4700 
Q 1616 4750 1894 4750 
Q 2613 4750 3031 4423 
Q 3450 4097 3450 3541 
Q 3450 3153 3228 2886 
Q 3006 2619 2597 2516 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-6"/>
       <use xlink:href="#DejaVuSans-16" transform="translate(83.796875 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_2">
     <g id="text_9">
      <!-- #2 -->
      <g style="fill: #a3a9b1" transform="translate(27.658437 72.056484) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-15" d="M 1228 531 
L 3431 531 
L 3431 0 
L 469 0 
L 469 531 
Q 828 903 1448 1529 
Q 2069 2156 2228 2338 
Q 2531 2678 2651 2914 
Q 2772 3150 2772 3378 
Q 2772 3750 2511 3984 
Q 2250 4219 1831 4219 
Q 1534 4219 1204 4116 
Q 875 4013 500 3803 
L 500 4441 
Q 881 4594 1212 4672 
Q 1544 4750 1819 4750 
Q 2544 4750 2975 4387 
Q 3406 4025 3406 3419 
Q 3406 3131 3298 2873 
Q 3191 2616 2906 2266 
Q 2828 2175 2409 1742 
Q 1991 1309 1228 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-6"/>
       <use xlink:href="#DejaVuSans-15" transform="translate(83.796875 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_3">
     <g id="text_10">
      <!-- #1 rec. -->
      <g style="fill: #a3a9b1" transform="translate(5.76 32.995449) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-14" d="M 794 531 
L 1825 531 
L 1825 4091 
L 703 3866 
L 703 4441 
L 1819 4666 
L 2450 4666 
L 2450 531 
L 3481 531 
L 3481 0 
L 794 0 
L 794 531 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-3" transform="scale(0.015625)"/>
        <path id="DejaVuSans-46" d="M 3122 3366 
L 3122 2828 
Q 2878 2963 2633 3030 
Q 2388 3097 2138 3097 
Q 1578 3097 1268 2742 
Q 959 2388 959 1747 
Q 959 1106 1268 751 
Q 1578 397 2138 397 
Q 2388 397 2633 464 
Q 2878 531 3122 666 
L 3122 134 
Q 2881 22 2623 -34 
Q 2366 -91 2075 -91 
Q 1284 -91 818 406 
Q 353 903 353 1747 
Q 353 2603 823 3093 
Q 1294 3584 2113 3584 
Q 2378 3584 2631 3529 
Q 2884 3475 3122 3366 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-6"/>
       <use xlink:href="#DejaVuSans-14" transform="translate(83.796875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(147.421875 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(179.203125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(218.109375 0)"/>
       <use xlink:href="#DejaVuSans-46" transform="translate(279.640625 0)"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(334.625 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="PolyCollection_1">
    <path d="M 50.614015 48.727139 
L 50.614015 9.666104 
L 110.747912 9.666104 
L 110.747912 48.727139 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #9b6b42; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 110.747912 48.727139 
L 110.747912 9.666104 
L 170.88181 9.666104 
L 170.88181 48.727139 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #2b2622; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 170.88181 48.727139 
L 170.88181 9.666104 
L 231.015707 9.666104 
L 231.015707 48.727139 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #302923; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 231.015707 48.727139 
L 231.015707 9.666104 
L 291.149605 9.666104 
L 291.149605 48.727139 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #2b2622; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 291.149605 48.727139 
L 291.149605 9.666104 
L 351.283503 9.666104 
L 351.283503 48.727139 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #745337; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 351.283503 48.727139 
L 351.283503 9.666104 
L 411.4174 9.666104 
L 411.4174 48.727139 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #825b3b; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 411.4174 48.727139 
L 411.4174 9.666104 
L 471.551298 9.666104 
L 471.551298 48.727139 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #ae7748; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 50.614015 87.788174 
L 50.614015 48.727139 
L 110.747912 48.727139 
L 110.747912 87.788174 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #ad7647; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 110.747912 87.788174 
L 110.747912 48.727139 
L 170.88181 48.727139 
L 170.88181 87.788174 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #2b2622; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 170.88181 87.788174 
L 170.88181 48.727139 
L 231.015707 48.727139 
L 231.015707 87.788174 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #302923; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 231.015707 87.788174 
L 231.015707 48.727139 
L 291.149605 48.727139 
L 291.149605 87.788174 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #2b2622; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 291.149605 87.788174 
L 291.149605 48.727139 
L 351.283503 48.727139 
L 351.283503 87.788174 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #745337; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 351.283503 87.788174 
L 351.283503 48.727139 
L 411.4174 48.727139 
L 411.4174 87.788174 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #825b3b; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 411.4174 87.788174 
L 411.4174 48.727139 
L 471.551298 48.727139 
L 471.551298 87.788174 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #b97d4b; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 50.614015 126.849209 
L 50.614015 87.788174 
L 110.747912 87.788174 
L 110.747912 126.849209 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #f3a15c; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 110.747912 126.849209 
L 110.747912 87.788174 
L 170.88181 87.788174 
L 170.88181 126.849209 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #2b2622; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 170.88181 126.849209 
L 170.88181 87.788174 
L 231.015707 87.788174 
L 231.015707 126.849209 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #302923; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 231.015707 126.849209 
L 231.015707 87.788174 
L 291.149605 87.788174 
L 291.149605 126.849209 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #2b2622; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 291.149605 126.849209 
L 291.149605 87.788174 
L 351.283503 87.788174 
L 351.283503 126.849209 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #745337; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 351.283503 126.849209 
L 351.283503 87.788174 
L 411.4174 87.788174 
L 411.4174 126.849209 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #825b3b; stroke: #26292d; stroke-width: 2.126945"/>
    <path d="M 411.4174 126.849209 
L 411.4174 87.788174 
L 471.551298 87.788174 
L 471.551298 126.849209 
z
" clip-path="url(#p5e3ef79c47)" style="fill: #f5a25c; stroke: #26292d; stroke-width: 2.126945"/>
   </g>
   <g id="text_11">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- VM -->
     <g style="fill: #1b2128" transform="translate(73.720026 110.599473) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-39" d="M 1831 0 
L 50 4666 
L 709 4666 
L 2188 738 
L 3669 4666 
L 4325 4666 
L 2547 0 
L 1831 0 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-39"/>
      <use xlink:href="#DejaVuSans-30" transform="translate(68.40625 0)"/>
     </g>
    </g>
   </g>
   <g id="text_12">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(76.604948 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_13">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- ND -->
     <g style="fill: #1b2128" transform="translate(73.849401 32.477402) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-31" d="M 628 4666 
L 1478 4666 
L 3547 763 
L 3547 4666 
L 4159 4666 
L 4159 0 
L 3309 0 
L 1241 3903 
L 1241 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-27" d="M 1259 4147 
L 1259 519 
L 2022 519 
Q 2988 519 3436 956 
Q 3884 1394 3884 2338 
Q 3884 3275 3436 3711 
Q 2988 4147 2022 4147 
L 1259 4147 
z
M 628 4666 
L 1925 4666 
Q 3281 4666 3915 4102 
Q 4550 3538 4550 2338 
Q 4550 1131 3912 565 
Q 3275 0 1925 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-31"/>
      <use xlink:href="#DejaVuSans-27" transform="translate(74.8125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_14">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- 43.1 -->
     <g style="fill: #1b2128" transform="translate(431.464818 110.594551) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-17" d="M 2419 4116 
L 825 1625 
L 2419 1625 
L 2419 4116 
z
M 2253 4666 
L 3047 4666 
L 3047 1625 
L 3713 1625 
L 3713 1100 
L 3047 1100 
L 3047 0 
L 2419 0 
L 2419 1100 
L 313 1100 
L 313 1709 
L 2253 4666 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-17"/>
      <use xlink:href="#DejaVuSans-16" transform="translate(63.625 0)"/>
      <use xlink:href="#DejaVuSans-11" transform="translate(127.25 0)"/>
      <use xlink:href="#DejaVuSans-14" transform="translate(159.03125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_15">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- 6.88 -->
     <g style="fill: #1b2128" transform="translate(431.464818 71.533516) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-19" d="M 2113 2584 
Q 1688 2584 1439 2293 
Q 1191 2003 1191 1497 
Q 1191 994 1439 701 
Q 1688 409 2113 409 
Q 2538 409 2786 701 
Q 3034 994 3034 1497 
Q 3034 2003 2786 2293 
Q 2538 2584 2113 2584 
z
M 3366 4563 
L 3366 3988 
Q 3128 4100 2886 4159 
Q 2644 4219 2406 4219 
Q 1781 4219 1451 3797 
Q 1122 3375 1075 2522 
Q 1259 2794 1537 2939 
Q 1816 3084 2150 3084 
Q 2853 3084 3261 2657 
Q 3669 2231 3669 1497 
Q 3669 778 3244 343 
Q 2819 -91 2113 -91 
Q 1303 -91 875 529 
Q 447 1150 447 2328 
Q 447 3434 972 4092 
Q 1497 4750 2381 4750 
Q 2619 4750 2861 4703 
Q 3103 4656 3366 4563 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-1b" d="M 2034 2216 
Q 1584 2216 1326 1975 
Q 1069 1734 1069 1313 
Q 1069 891 1326 650 
Q 1584 409 2034 409 
Q 2484 409 2743 651 
Q 3003 894 3003 1313 
Q 3003 1734 2745 1975 
Q 2488 2216 2034 2216 
z
M 1403 2484 
Q 997 2584 770 2862 
Q 544 3141 544 3541 
Q 544 4100 942 4425 
Q 1341 4750 2034 4750 
Q 2731 4750 3128 4425 
Q 3525 4100 3525 3541 
Q 3525 3141 3298 2862 
Q 3072 2584 2669 2484 
Q 3125 2378 3379 2068 
Q 3634 1759 3634 1313 
Q 3634 634 3220 271 
Q 2806 -91 2034 -91 
Q 1263 -91 848 271 
Q 434 634 434 1313 
Q 434 1759 690 2068 
Q 947 2378 1403 2484 
z
M 1172 3481 
Q 1172 3119 1398 2916 
Q 1625 2713 2034 2713 
Q 2441 2713 2670 2916 
Q 2900 3119 2900 3481 
Q 2900 3844 2670 4047 
Q 2441 4250 2034 4250 
Q 1625 4250 1398 4047 
Q 1172 3844 1172 3481 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-19"/>
      <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
      <use xlink:href="#DejaVuSans-1b" transform="translate(95.40625 0)"/>
      <use xlink:href="#DejaVuSans-1b" transform="translate(159.03125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_16">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- 4.98 -->
     <g style="fill: #1b2128" transform="translate(431.464818 32.47248) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-1c" d="M 703 97 
L 703 672 
Q 941 559 1184 500 
Q 1428 441 1663 441 
Q 2288 441 2617 861 
Q 2947 1281 2994 2138 
Q 2813 1869 2534 1725 
Q 2256 1581 1919 1581 
Q 1219 1581 811 2004 
Q 403 2428 403 3163 
Q 403 3881 828 4315 
Q 1253 4750 1959 4750 
Q 2769 4750 3195 4129 
Q 3622 3509 3622 2328 
Q 3622 1225 3098 567 
Q 2575 -91 1691 -91 
Q 1453 -91 1209 -44 
Q 966 3 703 97 
z
M 1959 2075 
Q 2384 2075 2632 2365 
Q 2881 2656 2881 3163 
Q 2881 3666 2632 3958 
Q 2384 4250 1959 4250 
Q 1534 4250 1286 3958 
Q 1038 3666 1038 3163 
Q 1038 2656 1286 2365 
Q 1534 2075 1959 2075 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-17"/>
      <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
      <use xlink:href="#DejaVuSans-1c" transform="translate(95.40625 0)"/>
      <use xlink:href="#DejaVuSans-1b" transform="translate(159.03125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_17">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(136.738845 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_18">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(136.738845 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_19">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(136.738845 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_20">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(196.872743 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_21">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(196.872743 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_22">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(196.872743 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_23">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(257.006641 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_24">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(257.006641 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_25">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(257.006641 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_26">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(317.140538 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_27">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(317.140538 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_28">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(317.140538 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_29">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(377.274436 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_30">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(377.274436 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_31">
    <g clip-path="url(#p5e3ef79c47)">
     <!-- TI -->
     <g style="fill: #d9dfe6" transform="translate(377.274436 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
  </g>
  <g id="patch_4">
   <path d="M 44.600625 130.755312 
L 477.564687 130.755312 
L 477.564687 5.76 
L 44.600625 5.76 
L 44.600625 130.755312 
z
" style="fill: none; stroke: #8a9098; stroke-width: 0.8; stroke-linejoin: miter"/>
  </g>
  <g id="patch_5">
   <path d="M 494.844688 131.758047 
L 570.24 131.758047 
L 570.24 4.757266 
L 494.844688 4.757266 
z
" style="fill: #26292d"/>
  </g>
  <g id="text_32">
   <!-- FIT per vehicle -->
   <g style="fill: #e8e8e8" transform="translate(495.844687 13.355703) scale(0.1 -0.1)">
    <defs>
     <path id="DejaVuSans-4b" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 4863 
L 1159 4863 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-29"/>
    <use xlink:href="#DejaVuSans-2c" transform="translate(57.515625 0)"/>
    <use xlink:href="#DejaVuSans-37" transform="translate(87.015625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(148.09375 0)"/>
    <use xlink:href="#DejaVuSans-53" transform="translate(179.875 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(243.359375 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(304.890625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(346 0)"/>
    <use xlink:href="#DejaVuSans-59" transform="translate(377.78125 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(436.96875 0)"/>
    <use xlink:href="#DejaVuSans-4b" transform="translate(498.5 0)"/>
    <use xlink:href="#DejaVuSans-4c" transform="translate(561.875 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(589.65625 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(644.640625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(672.421875 0)"/>
   </g>
  </g>
  <g id="text_33">
   <!-- 0.1 -->
   <g style="fill: #e8e8e8" transform="translate(522.684687 126.337098) scale(0.1 -0.1)">
    <defs>
     <path id="DejaVuSans-13" d="M 2034 4250 
Q 1547 4250 1301 3770 
Q 1056 3291 1056 2328 
Q 1056 1369 1301 889 
Q 1547 409 2034 409 
Q 2525 409 2770 889 
Q 3016 1369 3016 2328 
Q 3016 3291 2770 3770 
Q 2525 4250 2034 4250 
z
M 2034 4750 
Q 2819 4750 3233 4129 
Q 3647 3509 3647 2328 
Q 3647 1150 3233 529 
Q 2819 -91 2034 -91 
Q 1250 -91 836 529 
Q 422 1150 422 2328 
Q 422 3509 836 4129 
Q 1250 4750 2034 4750 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-13"/>
    <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
    <use xlink:href="#DejaVuSans-14" transform="translate(95.40625 0)"/>
   </g>
  </g>
  <g id="text_34">
   <!-- 0.32 -->
   <g style="fill: #e8e8e8" transform="translate(522.684687 106.754036) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-13"/>
    <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
    <use xlink:href="#DejaVuSans-16" transform="translate(95.40625 0)"/>
    <use xlink:href="#DejaVuSans-15" transform="translate(159.03125 0)"/>
   </g>
  </g>
  <g id="text_35">
   <!-- 1 -->
   <g style="fill: #e8e8e8" transform="translate(522.684687 87.170974) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-14"/>
   </g>
  </g>
  <g id="text_36">
   <!-- 3.2 -->
   <g style="fill: #e8e8e8" transform="translate(522.684687 67.587911) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-16"/>
    <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
    <use xlink:href="#DejaVuSans-15" transform="translate(95.40625 0)"/>
   </g>
  </g>
  <g id="text_37">
   <!-- 10 -->
   <g style="fill: #e8e8e8" transform="translate(522.684687 48.004849) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-14"/>
    <use xlink:href="#DejaVuSans-13" transform="translate(63.625 0)"/>
   </g>
  </g>
  <g id="text_38">
   <!-- 32 -->
   <g style="fill: #e8e8e8" transform="translate(522.684687 28.421787) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-16"/>
    <use xlink:href="#DejaVuSans-15" transform="translate(63.625 0)"/>
   </g>
  </g>
  <g id="PolyCollection_2">
   <path d="M 495.844688 130.758047 
L 495.844688 121.174714 
L 518.844687 121.174714 
L 518.844687 130.758047 
z
" style="fill: #2b2622"/>
   <path d="M 495.844688 121.174714 
L 495.844688 111.59138 
L 518.844687 111.59138 
L 518.844687 121.174714 
z
" style="fill: #3d3127"/>
   <path d="M 495.844688 111.59138 
L 495.844688 102.008047 
L 518.844687 102.008047 
L 518.844687 111.59138 
z
" style="fill: #4f3c2c"/>
   <path d="M 495.844688 102.008047 
L 495.844688 92.424714 
L 518.844687 92.424714 
L 518.844687 102.008047 
z
" style="fill: #624832"/>
   <path d="M 495.844688 92.424714 
L 495.844688 82.84138 
L 518.844687 82.84138 
L 518.844687 92.424714 
z
" style="fill: #755337"/>
   <path d="M 495.844688 82.84138 
L 495.844688 73.258047 
L 518.844687 73.258047 
L 518.844687 82.84138 
z
" style="fill: #875e3c"/>
   <path d="M 495.844688 73.258047 
L 495.844688 63.674714 
L 518.844687 63.674714 
L 518.844687 73.258047 
z
" style="fill: #996a42"/>
   <path d="M 495.844688 63.674714 
L 495.844688 54.09138 
L 518.844687 54.09138 
L 518.844687 63.674714 
z
" style="fill: #ab7547"/>
   <path d="M 495.844688 54.09138 
L 495.844688 44.508047 
L 518.844687 44.508047 
L 518.844687 54.09138 
z
" style="fill: #be804c"/>
   <path d="M 495.844688 44.508047 
L 495.844688 34.924714 
L 518.844687 34.924714 
L 518.844687 44.508047 
z
" style="fill: #d18c52"/>
   <path d="M 495.844688 34.924714 
L 495.844688 25.34138 
L 518.844687 25.34138 
L 518.844687 34.924714 
z
" style="fill: #e39757"/>
   <path d="M 495.844688 25.34138 
L 495.844688 15.758047 
L 518.844687 15.758047 
L 518.844687 25.34138 
z
" style="fill: #f5a25c"/>
  </g>
  <g id="LineCollection_1">
   <path d="M 495.844688 123.739442 
L 500.444688 123.739442 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 123.739442 
L 518.844687 123.739442 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 495.844688 104.15638 
L 500.444688 104.15638 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 104.15638 
L 518.844687 104.15638 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 495.844688 84.573317 
L 500.444688 84.573317 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 84.573317 
L 518.844687 84.573317 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 495.844688 64.990255 
L 500.444688 64.990255 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 64.990255 
L 518.844687 64.990255 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 495.844688 45.407193 
L 500.444688 45.407193 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 45.407193 
L 518.844687 45.407193 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 495.844688 25.824131 
L 500.444688 25.824131 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 25.824131 
L 518.844687 25.824131 
" style="fill: none; stroke: #cccccc"/>
  </g>
 </g>
 <defs>
  <clipPath id="p5e3ef79c47">
   <rect x="44.600625" y="5.76" width="432.964063" height="124.995312"/>
  </clipPath>
 </defs>
</svg>
`,si=`<?xml version="1.0" encoding="utf-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="576pt" height="316.8pt" viewBox="0 0 576 316.8" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:date>2026-12-04T14:33:25.743377</dc:date>
    <dc:format>image/svg+xml</dc:format>
    <dc:creator>
     <cc:Agent>
      <dc:title>Matplotlib v3.11.2, https://matplotlib.org/</dc:title>
     </cc:Agent>
    </dc:creator>
   </cc:Work>
  </rdf:RDF>
 </metadata>
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="figure_1">
  <g id="patch_1">
   <path d="M 0 316.8 
L 576 316.8 
L 576 0 
L 0 0 
z
" style="fill: #ffffff"/>
  </g>
  <g id="patch_2">
   <path d="M 0 316.8 
L 576 316.8 
L 576 0 
L 0 0 
z
" style="fill: #26292d; stroke: #26292d; stroke-linejoin: miter"/>
  </g>
  <g id="axes_1">
   <g id="patch_3">
    <path d="M 75.186484 279.329141 
L 570.24 279.329141 
L 570.24 40.88 
L 75.186484 40.88 
z
" style="fill: #26292d"/>
   </g>
   <g id="matplotlib.axis_1">
    <g id="xtick_1">
     <g id="line2d_1">
      <path d="M 86.353105 279.329141 
L 86.353105 40.88 
" clip-path="url(#pa3edc0b7f2)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_2">
      <path d="M 86.353105 279.329141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m614e34d561" d="M 0 0 
L 0 2.75 
" style="stroke: #8a9098"/>
      </defs>
      <g>
       <use xlink:href="#m614e34d561" x="86.353105" y="279.329141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_1">
      <!-- 0.99900 -->
      <g style="fill: #a3a9b1" transform="translate(65.676543 291.876797) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-13" d="M 2034 4250 
Q 1547 4250 1301 3770 
Q 1056 3291 1056 2328 
Q 1056 1369 1301 889 
Q 1547 409 2034 409 
Q 2525 409 2770 889 
Q 3016 1369 3016 2328 
Q 3016 3291 2770 3770 
Q 2525 4250 2034 4250 
z
M 2034 4750 
Q 2819 4750 3233 4129 
Q 3647 3509 3647 2328 
Q 3647 1150 3233 529 
Q 2819 -91 2034 -91 
Q 1250 -91 836 529 
Q 422 1150 422 2328 
Q 422 3509 836 4129 
Q 1250 4750 2034 4750 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-1c" d="M 703 97 
L 703 672 
Q 941 559 1184 500 
Q 1428 441 1663 441 
Q 2288 441 2617 861 
Q 2947 1281 2994 2138 
Q 2813 1869 2534 1725 
Q 2256 1581 1919 1581 
Q 1219 1581 811 2004 
Q 403 2428 403 3163 
Q 403 3881 828 4315 
Q 1253 4750 1959 4750 
Q 2769 4750 3195 4129 
Q 3622 3509 3622 2328 
Q 3622 1225 3098 567 
Q 2575 -91 1691 -91 
Q 1453 -91 1209 -44 
Q 966 3 703 97 
z
M 1959 2075 
Q 2384 2075 2632 2365 
Q 2881 2656 2881 3163 
Q 2881 3666 2632 3958 
Q 2384 4250 1959 4250 
Q 1534 4250 1286 3958 
Q 1038 3666 1038 3163 
Q 1038 2656 1286 2365 
Q 1534 2075 1959 2075 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-13"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(159.03125 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(222.65625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_2">
     <g id="line2d_3">
      <path d="M 182.737622 279.329141 
L 182.737622 40.88 
" clip-path="url(#pa3edc0b7f2)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_4">
      <path d="M 182.737622 279.329141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m614e34d561" x="182.737622" y="279.329141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_2">
      <!-- 0.99925 -->
      <g style="fill: #a3a9b1" transform="translate(162.061059 291.876797) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-15" d="M 1228 531 
L 3431 531 
L 3431 0 
L 469 0 
L 469 531 
Q 828 903 1448 1529 
Q 2069 2156 2228 2338 
Q 2531 2678 2651 2914 
Q 2772 3150 2772 3378 
Q 2772 3750 2511 3984 
Q 2250 4219 1831 4219 
Q 1534 4219 1204 4116 
Q 875 4013 500 3803 
L 500 4441 
Q 881 4594 1212 4672 
Q 1544 4750 1819 4750 
Q 2544 4750 2975 4387 
Q 3406 4025 3406 3419 
Q 3406 3131 3298 2873 
Q 3191 2616 2906 2266 
Q 2828 2175 2409 1742 
Q 1991 1309 1228 531 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-18" d="M 691 4666 
L 3169 4666 
L 3169 4134 
L 1269 4134 
L 1269 2991 
Q 1406 3038 1543 3061 
Q 1681 3084 1819 3084 
Q 2600 3084 3056 2656 
Q 3513 2228 3513 1497 
Q 3513 744 3044 326 
Q 2575 -91 1722 -91 
Q 1428 -91 1123 -41 
Q 819 9 494 109 
L 494 744 
Q 775 591 1075 516 
Q 1375 441 1709 441 
Q 2250 441 2565 725 
Q 2881 1009 2881 1497 
Q 2881 1984 2565 2268 
Q 2250 2553 1709 2553 
Q 1456 2553 1204 2497 
Q 953 2441 691 2322 
L 691 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-13"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(159.03125 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(222.65625 0)"/>
       <use xlink:href="#DejaVuSans-15" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-18" transform="translate(349.90625 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_3">
     <g id="line2d_5">
      <path d="M 279.122138 279.329141 
L 279.122138 40.88 
" clip-path="url(#pa3edc0b7f2)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_6">
      <path d="M 279.122138 279.329141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m614e34d561" x="279.122138" y="279.329141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_3">
      <!-- 0.99950 -->
      <g style="fill: #a3a9b1" transform="translate(258.445576 291.876797) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-13"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(159.03125 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(222.65625 0)"/>
       <use xlink:href="#DejaVuSans-18" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_4">
     <g id="line2d_7">
      <path d="M 375.506655 279.329141 
L 375.506655 40.88 
" clip-path="url(#pa3edc0b7f2)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_8">
      <path d="M 375.506655 279.329141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m614e34d561" x="375.506655" y="279.329141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_4">
      <!-- 0.99975 -->
      <g style="fill: #a3a9b1" transform="translate(354.830092 291.876797) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-1a" d="M 525 4666 
L 3525 4666 
L 3525 4397 
L 1831 0 
L 1172 0 
L 2766 4134 
L 525 4134 
L 525 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-13"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(159.03125 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(222.65625 0)"/>
       <use xlink:href="#DejaVuSans-1a" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-18" transform="translate(349.90625 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_5">
     <g id="line2d_9">
      <path d="M 471.891172 279.329141 
L 471.891172 40.88 
" clip-path="url(#pa3edc0b7f2)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_10">
      <path d="M 471.891172 279.329141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m614e34d561" x="471.891172" y="279.329141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_5">
      <!-- 1.00000 -->
      <g style="fill: #a3a9b1" transform="translate(451.214609 291.876797) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-14" d="M 794 531 
L 1825 531 
L 1825 4091 
L 703 3866 
L 703 4441 
L 1819 4666 
L 2450 4666 
L 2450 531 
L 3481 531 
L 3481 0 
L 794 0 
L 794 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-14"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(159.03125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(222.65625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_6">
     <g id="line2d_11">
      <path d="M 134.545363 279.329141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m9add9a8a32" d="M 0 0 
L 0 1.375 
" style="stroke: #8a9098"/>
      </defs>
      <g>
       <use xlink:href="#m9add9a8a32" x="134.545363" y="279.329141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_7">
     <g id="line2d_12">
      <path d="M 230.92988 279.329141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m9add9a8a32" x="230.92988" y="279.329141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_8">
     <g id="line2d_13">
      <path d="M 327.314397 279.329141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m9add9a8a32" x="327.314397" y="279.329141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="xtick_9">
     <g id="line2d_14">
      <path d="M 423.698913 279.329141 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m9add9a8a32" x="423.698913" y="279.329141" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
   </g>
   <g id="matplotlib.axis_2">
    <g id="ytick_1">
     <g id="line2d_15">
      <path d="M 75.186484 217.172094 
L 570.24 217.172094 
" clip-path="url(#pa3edc0b7f2)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_16">
      <path d="M 75.186484 217.172094 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m39f8ce7612" d="M 0 0 
L -2.75 0 
" style="stroke: #8a9098"/>
      </defs>
      <g>
       <use xlink:href="#m39f8ce7612" x="75.186484" y="217.172094" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_6">
      <!-- $100,000 -->
      <g style="fill: #a3a9b1" transform="translate(22.520859 220.971313) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-7" d="M 2163 -941 
L 1850 -941 
L 1847 0 
Q 1519 6 1191 76 
Q 863 147 531 288 
L 531 850 
Q 850 650 1176 548 
Q 1503 447 1850 444 
L 1850 1869 
Q 1159 1981 845 2250 
Q 531 2519 531 2988 
Q 531 3497 872 3790 
Q 1213 4084 1850 4128 
L 1850 4863 
L 2163 4863 
L 2163 4138 
Q 2453 4125 2725 4076 
Q 2997 4028 3256 3944 
L 3256 3397 
Q 2997 3528 2723 3600 
Q 2450 3672 2163 3684 
L 2163 2350 
Q 2872 2241 3206 1959 
Q 3541 1678 3541 1191 
Q 3541 663 3186 358 
Q 2831 53 2163 6 
L 2163 -941 
z
M 1850 2406 
L 1850 3688 
Q 1488 3647 1297 3481 
Q 1106 3316 1106 3041 
Q 1106 2772 1282 2622 
Q 1459 2472 1850 2406 
z
M 2163 1806 
L 2163 453 
Q 2559 506 2761 678 
Q 2963 850 2963 1131 
Q 2963 1406 2770 1568 
Q 2578 1731 2163 1806 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-f" d="M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-7"/>
       <use xlink:href="#DejaVuSans-14" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(127.25 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(190.875 0)"/>
       <use xlink:href="#DejaVuSans-f" transform="translate(254.5 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(413.53125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_2">
     <g id="line2d_17">
      <path d="M 75.186484 97.83638 
L 570.24 97.83638 
" clip-path="url(#pa3edc0b7f2)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_18">
      <path d="M 75.186484 97.83638 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m39f8ce7612" x="75.186484" y="97.83638" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_7">
      <!-- $300,000 -->
      <g style="fill: #a3a9b1" transform="translate(22.520859 101.635599) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-16" d="M 2597 2516 
Q 3050 2419 3304 2112 
Q 3559 1806 3559 1356 
Q 3559 666 3084 287 
Q 2609 -91 1734 -91 
Q 1441 -91 1130 -33 
Q 819 25 488 141 
L 488 750 
Q 750 597 1062 519 
Q 1375 441 1716 441 
Q 2309 441 2620 675 
Q 2931 909 2931 1356 
Q 2931 1769 2642 2001 
Q 2353 2234 1838 2234 
L 1294 2234 
L 1294 2753 
L 1863 2753 
Q 2328 2753 2575 2939 
Q 2822 3125 2822 3475 
Q 2822 3834 2567 4026 
Q 2313 4219 1838 4219 
Q 1578 4219 1281 4162 
Q 984 4106 628 3988 
L 628 4550 
Q 988 4650 1302 4700 
Q 1616 4750 1894 4750 
Q 2613 4750 3031 4423 
Q 3450 4097 3450 3541 
Q 3450 3153 3228 2886 
Q 3006 2619 2597 2516 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-7"/>
       <use xlink:href="#DejaVuSans-16" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(127.25 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(190.875 0)"/>
       <use xlink:href="#DejaVuSans-f" transform="translate(254.5 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(413.53125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_3">
     <g id="line2d_19">
      <path d="M 75.186484 42.348433 
L 570.24 42.348433 
" clip-path="url(#pa3edc0b7f2)" style="fill: none; stroke: #3a3f45; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_20">
      <path d="M 75.186484 42.348433 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m39f8ce7612" x="75.186484" y="42.348433" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
     <g id="text_8">
      <!-- $500,000 -->
      <g style="fill: #a3a9b1" transform="translate(22.520859 46.147651) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-7"/>
       <use xlink:href="#DejaVuSans-18" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(127.25 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(190.875 0)"/>
       <use xlink:href="#DejaVuSans-f" transform="translate(254.5 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(413.53125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_4">
     <g id="line2d_21">
      <path d="M 75.186484 270.666883 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="me320930869" d="M 0 0 
L -1.375 0 
" style="stroke: #8a9098"/>
      </defs>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="270.666883" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_5">
     <g id="line2d_22">
      <path d="M 75.186484 261.215355 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="261.215355" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_6">
     <g id="line2d_23">
      <path d="M 75.186484 252.520793 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="252.520793" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_7">
     <g id="line2d_24">
      <path d="M 75.186484 244.470885 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="244.470885" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_8">
     <g id="line2d_25">
      <path d="M 75.186484 236.9766 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="236.9766" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_9">
     <g id="line2d_26">
      <path d="M 75.186484 229.966164 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="229.966164" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_10">
     <g id="line2d_27">
      <path d="M 75.186484 223.380872 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="223.380872" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_11">
     <g id="line2d_28">
      <path d="M 75.186484 195.374431 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="195.374431" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_12">
     <g id="line2d_29">
      <path d="M 75.186484 177.22834 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="177.22834" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_13">
     <g id="line2d_30">
      <path d="M 75.186484 161.684147 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="161.684147" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_14">
     <g id="line2d_31">
      <path d="M 75.186484 148.08842 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="148.08842" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_15">
     <g id="line2d_32">
      <path d="M 75.186484 136.006641 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="136.006641" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_16">
     <g id="line2d_33">
      <path d="M 75.186484 125.13517 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="125.13517" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_17">
     <g id="line2d_34">
      <path d="M 75.186484 115.253448 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="115.253448" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_18">
     <g id="line2d_35">
      <path d="M 75.186484 106.1962 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="106.1962" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_19">
     <g id="line2d_36">
      <path d="M 75.186484 90.074218 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="90.074218" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_20">
     <g id="line2d_37">
      <path d="M 75.186484 82.829931 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="82.829931" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_21">
     <g id="line2d_38">
      <path d="M 75.186484 76.038717 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="76.038717" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_22">
     <g id="line2d_39">
      <path d="M 75.186484 69.647223 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="69.647223" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_23">
     <g id="line2d_40">
      <path d="M 75.186484 63.611001 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="63.611001" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_24">
     <g id="line2d_41">
      <path d="M 75.186484 57.892626 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="57.892626" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_25">
     <g id="line2d_42">
      <path d="M 75.186484 52.460291 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="52.460291" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
    <g id="ytick_26">
     <g id="line2d_43">
      <path d="M 75.186484 47.28674 
" style="fill: none; stroke: #8a9098; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#me320930869" x="75.186484" y="47.28674" style="fill: #8a9098; stroke: #8a9098"/>
      </g>
     </g>
    </g>
   </g>
   <g id="LineCollection_1">
    <path d="M 86.353105 279.329141 
L 86.353105 40.88 
" clip-path="url(#pa3edc0b7f2)" style="fill: none; stroke-dasharray: 3.934848,1.701556; stroke-dashoffset: 0; stroke: #ff6b6b; stroke-width: 1.063472"/>
   </g>
   <g id="PathCollection_1">
    <path d="M 446.355577 271.592338 
C 447.178182 271.592338 447.967207 271.265513 448.548877 270.683843 
C 449.130547 270.102173 449.457371 269.313149 449.457371 268.490543 
C 449.457371 267.667938 449.130547 266.878913 448.548877 266.297244 
C 447.967207 265.715574 447.178182 265.388749 446.355577 265.388749 
C 445.532972 265.388749 444.743947 265.715574 444.162277 266.297244 
C 443.580607 266.878913 443.253783 267.667938 443.253783 268.490543 
C 443.253783 269.313149 443.580607 270.102173 444.162277 270.683843 
C 444.743947 271.265513 445.532972 271.592338 446.355577 271.592338 
z
" clip-path="url(#pa3edc0b7f2)" style="fill: #5cc46f; fill-opacity: 0.54902; stroke: #5cc46f; stroke-opacity: 0.54902; stroke-width: 0.886227"/>
    <path d="M 438.418917 267.835845 
C 439.241522 267.835845 440.030547 267.50902 440.612217 266.92735 
C 441.193887 266.34568 441.520711 265.556656 441.520711 264.73405 
C 441.520711 263.911445 441.193887 263.122421 440.612217 262.540751 
C 440.030547 261.959081 439.241522 261.632256 438.418917 261.632256 
C 437.596312 261.632256 436.807287 261.959081 436.225617 262.540751 
C 435.643947 263.122421 435.317123 263.911445 435.317123 264.73405 
C 435.317123 265.556656 435.643947 266.34568 436.225617 266.92735 
C 436.807287 267.50902 437.596312 267.835845 438.418917 267.835845 
z
" clip-path="url(#pa3edc0b7f2)" style="fill: #5cc46f; fill-opacity: 0.54902; stroke: #5cc46f; stroke-opacity: 0.54902; stroke-width: 0.886227"/>
    <path d="M 242.718635 54.820392 
C 243.541241 54.820392 244.330265 54.493567 244.911935 53.911897 
C 245.493605 53.330227 245.820429 52.541203 245.820429 51.718597 
C 245.820429 50.895992 245.493605 50.106967 244.911935 49.525298 
C 244.330265 48.943628 243.541241 48.616803 242.718635 48.616803 
C 241.89603 48.616803 241.107005 48.943628 240.525335 49.525298 
C 239.943665 50.106967 239.616841 50.895992 239.616841 51.718597 
C 239.616841 52.541203 239.943665 53.330227 240.525335 53.911897 
C 241.107005 54.493567 241.89603 54.820392 242.718635 54.820392 
z
" clip-path="url(#pa3edc0b7f2)" style="fill: #5cc46f; fill-opacity: 0.54902; stroke: #5cc46f; stroke-opacity: 0.54902; stroke-width: 0.886227"/>
   </g>
   <g id="line2d_44">
    <path d="M 446.355577 268.490543 
" clip-path="url(#pa3edc0b7f2)" style="fill: none; stroke: #e8e8e8; stroke-width: 1.595208; stroke-linejoin: miter"/>
   </g>
   <g id="PathCollection_2">
    <defs>
     <path id="m618fd2aafc" d="M 0 2.570058 
C 0.681587 2.570058 1.33535 2.299261 1.817305 1.817305 
C 2.299261 1.33535 2.570058 0.681587 2.570058 0 
C 2.570058 -0.681587 2.299261 -1.33535 1.817305 -1.817305 
C 1.33535 -2.299261 0.681587 -2.570058 0 -2.570058 
C -0.681587 -2.570058 -1.33535 -2.299261 -1.817305 -1.817305 
C -2.299261 -1.33535 -2.570058 -0.681587 -2.570058 0 
C -2.570058 0.681587 -2.299261 1.33535 -1.817305 1.817305 
C -1.33535 2.299261 -0.681587 2.570058 0 2.570058 
z
" style="stroke: #e8e8e8; stroke-width: 0.886227"/>
    </defs>
    <g clip-path="url(#pa3edc0b7f2)">
     <use xlink:href="#m618fd2aafc" x="446.355577" y="268.490543" style="fill: #e8e8e8; stroke: #e8e8e8; stroke-width: 0.886227"/>
    </g>
   </g>
   <g id="text_9">
    <g clip-path="url(#pa3edc0b7f2)">
     <!-- no recall likely -->
     <g style="fill: #a3a9b1" transform="translate(458.573793 269.079497) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-51" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-52" d="M 1959 3097 
Q 1497 3097 1228 2736 
Q 959 2375 959 1747 
Q 959 1119 1226 758 
Q 1494 397 1959 397 
Q 2419 397 2687 759 
Q 2956 1122 2956 1747 
Q 2956 2369 2687 2733 
Q 2419 3097 1959 3097 
z
M 1959 3584 
Q 2709 3584 3137 3096 
Q 3566 2609 3566 1747 
Q 3566 888 3137 398 
Q 2709 -91 1959 -91 
Q 1206 -91 779 398 
Q 353 888 353 1747 
Q 353 2609 779 3096 
Q 1206 3584 1959 3584 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-3" transform="scale(0.015625)"/>
       <path id="DejaVuSans-55" d="M 2631 2963 
Q 2534 3019 2420 3045 
Q 2306 3072 2169 3072 
Q 1681 3072 1420 2755 
Q 1159 2438 1159 1844 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1341 3275 1631 3429 
Q 1922 3584 2338 3584 
Q 2397 3584 2469 3576 
Q 2541 3569 2628 3553 
L 2631 2963 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-48" d="M 3597 1894 
L 3597 1613 
L 953 1613 
Q 991 1019 1311 708 
Q 1631 397 2203 397 
Q 2534 397 2845 478 
Q 3156 559 3463 722 
L 3463 178 
Q 3153 47 2828 -22 
Q 2503 -91 2169 -91 
Q 1331 -91 842 396 
Q 353 884 353 1716 
Q 353 2575 817 3079 
Q 1281 3584 2069 3584 
Q 2775 3584 3186 3129 
Q 3597 2675 3597 1894 
z
M 3022 2063 
Q 3016 2534 2758 2815 
Q 2500 3097 2075 3097 
Q 1594 3097 1305 2825 
Q 1016 2553 972 2059 
L 3022 2063 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-46" d="M 3122 3366 
L 3122 2828 
Q 2878 2963 2633 3030 
Q 2388 3097 2138 3097 
Q 1578 3097 1268 2742 
Q 959 2388 959 1747 
Q 959 1106 1268 751 
Q 1578 397 2138 397 
Q 2388 397 2633 464 
Q 2878 531 3122 666 
L 3122 134 
Q 2881 22 2623 -34 
Q 2366 -91 2075 -91 
Q 1284 -91 818 406 
Q 353 903 353 1747 
Q 353 2603 823 3093 
Q 1294 3584 2113 3584 
Q 2378 3584 2631 3529 
Q 2884 3475 3122 3366 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-44" d="M 2194 1759 
Q 1497 1759 1228 1600 
Q 959 1441 959 1056 
Q 959 750 1161 570 
Q 1363 391 1709 391 
Q 2188 391 2477 730 
Q 2766 1069 2766 1631 
L 2766 1759 
L 2194 1759 
z
M 3341 1997 
L 3341 0 
L 2766 0 
L 2766 531 
Q 2569 213 2275 61 
Q 1981 -91 1556 -91 
Q 1019 -91 701 211 
Q 384 513 384 1019 
Q 384 1609 779 1909 
Q 1175 2209 1959 2209 
L 2766 2209 
L 2766 2266 
Q 2766 2663 2505 2880 
Q 2244 3097 1772 3097 
Q 1472 3097 1187 3025 
Q 903 2953 641 2809 
L 641 3341 
Q 956 3463 1253 3523 
Q 1550 3584 1831 3584 
Q 2591 3584 2966 3190 
Q 3341 2797 3341 1997 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-4f" d="M 603 4863 
L 1178 4863 
L 1178 0 
L 603 0 
L 603 4863 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-4c" d="M 603 3500 
L 1178 3500 
L 1178 0 
L 603 0 
L 603 3500 
z
M 603 4863 
L 1178 4863 
L 1178 4134 
L 603 4134 
L 603 4863 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-4e" d="M 581 4863 
L 1159 4863 
L 1159 1991 
L 2875 3500 
L 3609 3500 
L 1753 1863 
L 3688 0 
L 2938 0 
L 1159 1709 
L 1159 0 
L 581 0 
L 581 4863 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-5c" d="M 2059 -325 
Q 1816 -950 1584 -1140 
Q 1353 -1331 966 -1331 
L 506 -1331 
L 506 -850 
L 844 -850 
Q 1081 -850 1212 -737 
Q 1344 -625 1503 -206 
L 1606 56 
L 191 3500 
L 800 3500 
L 1894 763 
L 2988 3500 
L 3597 3500 
L 2059 -325 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-51"/>
      <use xlink:href="#DejaVuSans-52" transform="translate(63.375 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(124.5625 0)"/>
      <use xlink:href="#DejaVuSans-55" transform="translate(156.34375 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(195.25 0)"/>
      <use xlink:href="#DejaVuSans-46" transform="translate(256.78125 0)"/>
      <use xlink:href="#DejaVuSans-44" transform="translate(311.765625 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(373.046875 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(400.828125 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(428.609375 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(460.390625 0)"/>
      <use xlink:href="#DejaVuSans-4c" transform="translate(488.171875 0)"/>
      <use xlink:href="#DejaVuSans-4e" transform="translate(515.953125 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(570.296875 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(631.828125 0)"/>
      <use xlink:href="#DejaVuSans-5c" transform="translate(659.609375 0)"/>
     </g>
    </g>
   </g>
   <g id="text_10">
    <g clip-path="url(#pa3edc0b7f2)">
     <!-- 1 recall likely -->
     <g style="fill: #a3a9b1" transform="translate(458.573793 54.202035) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-14"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(63.625 0)"/>
      <use xlink:href="#DejaVuSans-55" transform="translate(95.40625 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(134.3125 0)"/>
      <use xlink:href="#DejaVuSans-46" transform="translate(195.84375 0)"/>
      <use xlink:href="#DejaVuSans-44" transform="translate(250.828125 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(312.109375 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(339.890625 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(367.671875 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(399.453125 0)"/>
      <use xlink:href="#DejaVuSans-4c" transform="translate(427.234375 0)"/>
      <use xlink:href="#DejaVuSans-4e" transform="translate(455.015625 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(509.359375 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(570.890625 0)"/>
      <use xlink:href="#DejaVuSans-5c" transform="translate(598.671875 0)"/>
     </g>
    </g>
   </g>
   <g id="PathCollection_3">
    <defs>
     <path id="m6faecbf38e" d="M 0 -8.419156 
L -1.890218 -2.601662 
L -8.007093 -2.601662 
L -3.058437 0.993747 
L -4.948656 6.81124 
L -0 3.215831 
L 4.948656 6.81124 
L 3.058437 0.993747 
L 8.007093 -2.601662 
L 1.890218 -2.601662 
z
" style="stroke: #4ea5f0; stroke-width: 0.886227"/>
    </defs>
    <g clip-path="url(#pa3edc0b7f2)">
     <use xlink:href="#m6faecbf38e" x="446.355577" y="268.490543" style="fill: #4ea5f0; stroke: #4ea5f0; stroke-width: 0.886227"/>
    </g>
   </g>
   <g id="text_11">
    <g clip-path="url(#pa3edc0b7f2)">
     <!-- recommended    -->
     <g style="fill: #4ea5f0" transform="translate(364.338389 272.218668) scale(0.1 -0.1)">
      <defs>
       <path id="DejaVuSans-50" d="M 3328 2828 
Q 3544 3216 3844 3400 
Q 4144 3584 4550 3584 
Q 5097 3584 5394 3201 
Q 5691 2819 5691 2113 
L 5691 0 
L 5113 0 
L 5113 2094 
Q 5113 2597 4934 2840 
Q 4756 3084 4391 3084 
Q 3944 3084 3684 2787 
Q 3425 2491 3425 1978 
L 3425 0 
L 2847 0 
L 2847 2094 
Q 2847 2600 2669 2842 
Q 2491 3084 2119 3084 
Q 1678 3084 1418 2786 
Q 1159 2488 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1356 3278 1631 3431 
Q 1906 3584 2284 3584 
Q 2666 3584 2933 3390 
Q 3200 3197 3328 2828 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-47" d="M 2906 2969 
L 2906 4863 
L 3481 4863 
L 3481 0 
L 2906 0 
L 2906 525 
Q 2725 213 2448 61 
Q 2172 -91 1784 -91 
Q 1150 -91 751 415 
Q 353 922 353 1747 
Q 353 2572 751 3078 
Q 1150 3584 1784 3584 
Q 2172 3584 2448 3432 
Q 2725 3281 2906 2969 
z
M 947 1747 
Q 947 1113 1208 752 
Q 1469 391 1925 391 
Q 2381 391 2643 752 
Q 2906 1113 2906 1747 
Q 2906 2381 2643 2742 
Q 2381 3103 1925 3103 
Q 1469 3103 1208 2742 
Q 947 2381 947 1747 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-55"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(38.90625 0)"/>
      <use xlink:href="#DejaVuSans-46" transform="translate(100.4375 0)"/>
      <use xlink:href="#DejaVuSans-52" transform="translate(155.421875 0)"/>
      <use xlink:href="#DejaVuSans-50" transform="translate(216.609375 0)"/>
      <use xlink:href="#DejaVuSans-50" transform="translate(314.015625 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(411.421875 0)"/>
      <use xlink:href="#DejaVuSans-51" transform="translate(472.953125 0)"/>
      <use xlink:href="#DejaVuSans-47" transform="translate(536.328125 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(599.8125 0)"/>
      <use xlink:href="#DejaVuSans-47" transform="translate(661.34375 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(724.828125 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(756.609375 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(788.390625 0)"/>
     </g>
    </g>
   </g>
  </g>
  <g id="patch_4">
   <path d="M 75.186484 279.329141 
L 570.24 279.329141 
L 570.24 40.88 
L 75.186484 40.88 
L 75.186484 279.329141 
z
" style="fill: none; stroke: #8a9098; stroke-width: 0.8; stroke-linejoin: miter"/>
  </g>
  <g id="text_12">
   <!-- System R, 95% lower bound -->
   <g style="fill: #e8e8e8" transform="translate(245.060977 308.397422) scale(0.11 -0.11)">
    <defs>
     <path id="DejaVuSans-36" d="M 3425 4513 
L 3425 3897 
Q 3066 4069 2747 4153 
Q 2428 4238 2131 4238 
Q 1616 4238 1336 4038 
Q 1056 3838 1056 3469 
Q 1056 3159 1242 3001 
Q 1428 2844 1947 2747 
L 2328 2669 
Q 3034 2534 3370 2195 
Q 3706 1856 3706 1288 
Q 3706 609 3251 259 
Q 2797 -91 1919 -91 
Q 1588 -91 1214 -16 
Q 841 59 441 206 
L 441 856 
Q 825 641 1194 531 
Q 1563 422 1919 422 
Q 2459 422 2753 634 
Q 3047 847 3047 1241 
Q 3047 1584 2836 1778 
Q 2625 1972 2144 2069 
L 1759 2144 
Q 1053 2284 737 2584 
Q 422 2884 422 3419 
Q 422 4038 858 4394 
Q 1294 4750 2059 4750 
Q 2388 4750 2728 4690 
Q 3069 4631 3425 4513 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-56" d="M 2834 3397 
L 2834 2853 
Q 2591 2978 2328 3040 
Q 2066 3103 1784 3103 
Q 1356 3103 1142 2972 
Q 928 2841 928 2578 
Q 928 2378 1081 2264 
Q 1234 2150 1697 2047 
L 1894 2003 
Q 2506 1872 2764 1633 
Q 3022 1394 3022 966 
Q 3022 478 2636 193 
Q 2250 -91 1575 -91 
Q 1294 -91 989 -36 
Q 684 19 347 128 
L 347 722 
Q 666 556 975 473 
Q 1284 391 1588 391 
Q 1994 391 2212 530 
Q 2431 669 2431 922 
Q 2431 1156 2273 1281 
Q 2116 1406 1581 1522 
L 1381 1569 
Q 847 1681 609 1914 
Q 372 2147 372 2553 
Q 372 3047 722 3315 
Q 1072 3584 1716 3584 
Q 2034 3584 2315 3537 
Q 2597 3491 2834 3397 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-57" d="M 1172 4494 
L 1172 3500 
L 2356 3500 
L 2356 3053 
L 1172 3053 
L 1172 1153 
Q 1172 725 1289 603 
Q 1406 481 1766 481 
L 2356 481 
L 2356 0 
L 1766 0 
Q 1100 0 847 248 
Q 594 497 594 1153 
L 594 3053 
L 172 3053 
L 172 3500 
L 594 3500 
L 594 4494 
L 1172 4494 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-35" d="M 2841 2188 
Q 3044 2119 3236 1894 
Q 3428 1669 3622 1275 
L 4263 0 
L 3584 0 
L 2988 1197 
Q 2756 1666 2539 1819 
Q 2322 1972 1947 1972 
L 1259 1972 
L 1259 0 
L 628 0 
L 628 4666 
L 2053 4666 
Q 2853 4666 3247 4331 
Q 3641 3997 3641 3322 
Q 3641 2881 3436 2590 
Q 3231 2300 2841 2188 
z
M 1259 4147 
L 1259 2491 
L 2053 2491 
Q 2509 2491 2742 2702 
Q 2975 2913 2975 3322 
Q 2975 3731 2742 3939 
Q 2509 4147 2053 4147 
L 1259 4147 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-8" d="M 4653 2053 
Q 4381 2053 4226 1822 
Q 4072 1591 4072 1178 
Q 4072 772 4226 539 
Q 4381 306 4653 306 
Q 4919 306 5073 539 
Q 5228 772 5228 1178 
Q 5228 1588 5073 1820 
Q 4919 2053 4653 2053 
z
M 4653 2450 
Q 5147 2450 5437 2106 
Q 5728 1763 5728 1178 
Q 5728 594 5436 251 
Q 5144 -91 4653 -91 
Q 4153 -91 3862 251 
Q 3572 594 3572 1178 
Q 3572 1766 3864 2108 
Q 4156 2450 4653 2450 
z
M 1428 4353 
Q 1159 4353 1004 4120 
Q 850 3888 850 3481 
Q 850 3069 1003 2837 
Q 1156 2606 1428 2606 
Q 1700 2606 1854 2837 
Q 2009 3069 2009 3481 
Q 2009 3884 1853 4118 
Q 1697 4353 1428 4353 
z
M 4250 4750 
L 4750 4750 
L 1831 -91 
L 1331 -91 
L 4250 4750 
z
M 1428 4750 
Q 1922 4750 2215 4408 
Q 2509 4066 2509 3481 
Q 2509 2891 2217 2550 
Q 1925 2209 1428 2209 
Q 931 2209 642 2551 
Q 353 2894 353 3481 
Q 353 4063 643 4406 
Q 934 4750 1428 4750 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-5a" d="M 269 3500 
L 844 3500 
L 1563 769 
L 2278 3500 
L 2956 3500 
L 3675 769 
L 4391 3500 
L 4966 3500 
L 4050 0 
L 3372 0 
L 2619 2869 
L 1863 0 
L 1184 0 
L 269 3500 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-45" d="M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
M 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
L 1159 0 
L 581 0 
L 581 4863 
L 1159 4863 
L 1159 2969 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-36"/>
    <use xlink:href="#DejaVuSans-5c" transform="translate(63.484375 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(122.671875 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(174.765625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(213.96875 0)"/>
    <use xlink:href="#DejaVuSans-50" transform="translate(275.5 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(372.90625 0)"/>
    <use xlink:href="#DejaVuSans-35" transform="translate(404.6875 0)"/>
    <use xlink:href="#DejaVuSans-f" transform="translate(474.171875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(505.953125 0)"/>
    <use xlink:href="#DejaVuSans-1c" transform="translate(537.734375 0)"/>
    <use xlink:href="#DejaVuSans-18" transform="translate(601.359375 0)"/>
    <use xlink:href="#DejaVuSans-8" transform="translate(664.984375 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(760 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(791.78125 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(819.5625 0)"/>
    <use xlink:href="#DejaVuSans-5a" transform="translate(880.75 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(962.53125 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(1024.0625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1065.171875 0)"/>
    <use xlink:href="#DejaVuSans-45" transform="translate(1096.953125 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(1160.4375 0)"/>
    <use xlink:href="#DejaVuSans-58" transform="translate(1221.625 0)"/>
    <use xlink:href="#DejaVuSans-51" transform="translate(1285 0)"/>
    <use xlink:href="#DejaVuSans-47" transform="translate(1348.375 0)"/>
   </g>
  </g>
  <g id="text_13">
   <!-- Total cost per 1,000 vehicles (log scale) -->
   <g style="fill: #e8e8e8" transform="translate(14.118281 269.033789) rotate(-90) scale(0.11 -0.11)">
    <defs>
     <path id="DejaVuSans-37" d="M -19 4666 
L 3928 4666 
L 3928 4134 
L 2272 4134 
L 2272 0 
L 1638 0 
L 1638 4134 
L -19 4134 
L -19 4666 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-53" d="M 1159 525 
L 1159 -1331 
L 581 -1331 
L 581 3500 
L 1159 3500 
L 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
z
M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-59" d="M 191 3500 
L 800 3500 
L 1894 563 
L 2988 3500 
L 3597 3500 
L 2284 0 
L 1503 0 
L 191 3500 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-4b" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 4863 
L 1159 4863 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-b" d="M 1984 4856 
Q 1566 4138 1362 3434 
Q 1159 2731 1159 2009 
Q 1159 1288 1364 580 
Q 1569 -128 1984 -844 
L 1484 -844 
Q 1016 -109 783 600 
Q 550 1309 550 2009 
Q 550 2706 781 3412 
Q 1013 4119 1484 4856 
L 1984 4856 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-4a" d="M 2906 1791 
Q 2906 2416 2648 2759 
Q 2391 3103 1925 3103 
Q 1463 3103 1205 2759 
Q 947 2416 947 1791 
Q 947 1169 1205 825 
Q 1463 481 1925 481 
Q 2391 481 2648 825 
Q 2906 1169 2906 1791 
z
M 3481 434 
Q 3481 -459 3084 -895 
Q 2688 -1331 1869 -1331 
Q 1566 -1331 1297 -1286 
Q 1028 -1241 775 -1147 
L 775 -588 
Q 1028 -725 1275 -790 
Q 1522 -856 1778 -856 
Q 2344 -856 2625 -561 
Q 2906 -266 2906 331 
L 2906 616 
Q 2728 306 2450 153 
Q 2172 0 1784 0 
Q 1141 0 747 490 
Q 353 981 353 1791 
Q 353 2603 747 3093 
Q 1141 3584 1784 3584 
Q 2172 3584 2450 3431 
Q 2728 3278 2906 2969 
L 2906 3500 
L 3481 3500 
L 3481 434 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-c" d="M 513 4856 
L 1013 4856 
Q 1481 4119 1714 3412 
Q 1947 2706 1947 2009 
Q 1947 1309 1714 600 
Q 1481 -109 1013 -844 
L 513 -844 
Q 928 -128 1133 580 
Q 1338 1288 1338 2009 
Q 1338 2731 1133 3434 
Q 928 4138 513 4856 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-37"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(44.09375 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(105.28125 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(144.484375 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(205.765625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(233.546875 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(265.328125 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(320.3125 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(381.5 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(433.59375 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(472.796875 0)"/>
    <use xlink:href="#DejaVuSans-53" transform="translate(504.578125 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(568.0625 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(629.59375 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(670.703125 0)"/>
    <use xlink:href="#DejaVuSans-14" transform="translate(702.484375 0)"/>
    <use xlink:href="#DejaVuSans-f" transform="translate(766.109375 0)"/>
    <use xlink:href="#DejaVuSans-13" transform="translate(797.890625 0)"/>
    <use xlink:href="#DejaVuSans-13" transform="translate(861.515625 0)"/>
    <use xlink:href="#DejaVuSans-13" transform="translate(925.140625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(988.765625 0)"/>
    <use xlink:href="#DejaVuSans-59" transform="translate(1020.546875 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(1079.734375 0)"/>
    <use xlink:href="#DejaVuSans-4b" transform="translate(1141.265625 0)"/>
    <use xlink:href="#DejaVuSans-4c" transform="translate(1204.640625 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(1232.421875 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(1287.40625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(1315.1875 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(1376.71875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1428.8125 0)"/>
    <use xlink:href="#DejaVuSans-b" transform="translate(1460.59375 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(1499.609375 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(1527.390625 0)"/>
    <use xlink:href="#DejaVuSans-4a" transform="translate(1588.578125 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1652.0625 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(1683.84375 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(1735.9375 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(1790.921875 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(1852.203125 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(1879.984375 0)"/>
    <use xlink:href="#DejaVuSans-c" transform="translate(1941.515625 0)"/>
   </g>
  </g>
  <g id="patch_5">
   <path d="M 279.492773 23.6 
L 365.933711 23.6 
L 365.933711 5.76 
L 279.492773 5.76 
z
" style="fill: #26292d"/>
  </g>
  <g id="patch_6">
   <path d="M 280.492773 22.6 
L 296.332773 22.6 
L 296.332773 6.76 
L 280.492773 6.76 
z
" clip-path="url(#p7a22d3f941)" style="fill: #26292d"/>
  </g>
  <g id="line2d_45">
   <path d="M 288.412773 14.68 
" clip-path="url(#p7a22d3f941)" style="fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square"/>
   <defs>
    <path id="m68bb641793" d="M 0 3.101794 
C 0.822605 3.101794 1.61163 2.77497 2.1933 2.1933 
C 2.77497 1.61163 3.101794 0.822605 3.101794 0 
C 3.101794 -0.822605 2.77497 -1.61163 2.1933 -2.1933 
C 1.61163 -2.77497 0.822605 -3.101794 0 -3.101794 
C -0.822605 -3.101794 -1.61163 -2.77497 -2.1933 -2.1933 
C -2.77497 -1.61163 -3.101794 -0.822605 -3.101794 0 
C -3.101794 0.822605 -2.77497 1.61163 -2.1933 2.1933 
C -1.61163 2.77497 -0.822605 3.101794 0 3.101794 
z
" style="stroke: #5cc46f; stroke-width: 0.886227"/>
   </defs>
   <g clip-path="url(#p7a22d3f941)">
    <use xlink:href="#m68bb641793" x="288.412773" y="14.68" style="fill: #5cc46f; stroke: #5cc46f; stroke-width: 0.886227"/>
   </g>
  </g>
  <g id="text_14">
   <!-- meets target -->
   <g style="fill: #e8e8e8" transform="translate(300.172773 17.278047) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-50"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(97.40625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(158.9375 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(220.46875 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(259.671875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(311.765625 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(343.546875 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(382.75 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(444.03125 0)"/>
    <use xlink:href="#DejaVuSans-4a" transform="translate(483.390625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(546.875 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(608.40625 0)"/>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="pa3edc0b7f2">
   <rect x="75.186484" y="40.88" width="495.053516" height="238.449141"/>
  </clipPath>
  <clipPath id="p7a22d3f941">
   <path d="M 280.492773 22.6 
L 280.492773 6.76 
L 296.332773 6.76 
L 296.332773 22.6 
"/>
  </clipPath>
 </defs>
</svg>
`,li={theme:ti,rates_svg:ri,heatmap_svg:ai,cost_svg:si},ii="light",ui=`<?xml version="1.0" encoding="utf-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="576pt" height="306.72pt" viewBox="0 0 576 306.72" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:date>2026-12-04T14:33:25.993184</dc:date>
    <dc:format>image/svg+xml</dc:format>
    <dc:creator>
     <cc:Agent>
      <dc:title>Matplotlib v3.11.2, https://matplotlib.org/</dc:title>
     </cc:Agent>
    </dc:creator>
   </cc:Work>
  </rdf:RDF>
 </metadata>
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="figure_1">
  <g id="patch_1">
   <path d="M 0 306.72 
L 576 306.72 
L 576 0 
L 0 0 
z
" style="fill: #ffffff"/>
  </g>
  <g id="patch_2">
   <path d="M 0 306.72 
L 576 306.72 
L 576 0 
L 0 0 
z
" style="fill: #ffffff; stroke: #ffffff; stroke-linejoin: miter"/>
  </g>
  <g id="axes_1">
   <g id="patch_3">
    <path d="M 207.792812 269.249141 
L 570.24 269.249141 
L 570.24 45.367177 
L 207.792812 45.367177 
z
" style="fill: #ffffff"/>
   </g>
   <g id="matplotlib.axis_1">
    <g id="xtick_1">
     <g id="line2d_1">
      <path d="M 283.799266 269.249141 
L 283.799266 45.367177 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_2">
      <path d="M 283.799266 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="md4b1c8505a" d="M 0 0 
L 0 2.75 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#md4b1c8505a" x="283.799266" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_1">
      <!-- 0.01 -->
      <g style="fill: #4d535b" transform="translate(272.666453 281.796797) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-13" d="M 2034 4250 
Q 1547 4250 1301 3770 
Q 1056 3291 1056 2328 
Q 1056 1369 1301 889 
Q 1547 409 2034 409 
Q 2525 409 2770 889 
Q 3016 1369 3016 2328 
Q 3016 3291 2770 3770 
Q 2525 4250 2034 4250 
z
M 2034 4750 
Q 2819 4750 3233 4129 
Q 3647 3509 3647 2328 
Q 3647 1150 3233 529 
Q 2819 -91 2034 -91 
Q 1250 -91 836 529 
Q 422 1150 422 2328 
Q 422 3509 836 4129 
Q 1250 4750 2034 4750 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-14" d="M 794 531 
L 1825 531 
L 1825 4091 
L 703 3866 
L 703 4441 
L 1819 4666 
L 2450 4666 
L 2450 531 
L 3481 531 
L 3481 0 
L 794 0 
L 794 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-13"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-14" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_2">
     <g id="line2d_3">
      <path d="M 402.862429 269.249141 
L 402.862429 45.367177 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_4">
      <path d="M 402.862429 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#md4b1c8505a" x="402.862429" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_2">
      <!-- 1 -->
      <g style="fill: #4d535b" transform="translate(399.681179 281.796797) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="xtick_3">
     <g id="line2d_5">
      <path d="M 521.925591 269.249141 
L 521.925591 45.367177 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_6">
      <path d="M 521.925591 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#md4b1c8505a" x="521.925591" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_3">
      <!-- 100 -->
      <g style="fill: #4d535b" transform="translate(512.381841 281.796797) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-14"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(127.25 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_4">
     <g id="line2d_7">
      <path d="M 228.981469 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m8518aad0f0" d="M 0 0 
L 0 1.375 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#m8518aad0f0" x="228.981469" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_5">
     <g id="line2d_8">
      <path d="M 245.801915 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="245.801915" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_6">
     <g id="line2d_9">
      <path d="M 255.907465 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="255.907465" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_7">
     <g id="line2d_10">
      <path d="M 263.154459 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="263.154459" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_8">
     <g id="line2d_11">
      <path d="M 268.808501 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="268.808501" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_9">
     <g id="line2d_12">
      <path d="M 273.445224 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="273.445224" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_10">
     <g id="line2d_13">
      <path d="M 277.375487 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="277.375487" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_11">
     <g id="line2d_14">
      <path d="M 280.786373 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="280.786373" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_12">
     <g id="line2d_15">
      <path d="M 348.044632 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="348.044632" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_13">
     <g id="line2d_16">
      <path d="M 364.865077 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="364.865077" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_14">
     <g id="line2d_17">
      <path d="M 374.970628 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="374.970628" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_15">
     <g id="line2d_18">
      <path d="M 382.217621 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="382.217621" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_16">
     <g id="line2d_19">
      <path d="M 387.871664 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="387.871664" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_17">
     <g id="line2d_20">
      <path d="M 392.508387 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="392.508387" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_18">
     <g id="line2d_21">
      <path d="M 396.43865 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="396.43865" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_19">
     <g id="line2d_22">
      <path d="M 399.849536 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="399.849536" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_20">
     <g id="line2d_23">
      <path d="M 467.107795 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="467.107795" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_21">
     <g id="line2d_24">
      <path d="M 483.92824 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="483.92824" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_22">
     <g id="line2d_25">
      <path d="M 494.03379 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="494.03379" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_23">
     <g id="line2d_26">
      <path d="M 501.280784 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="501.280784" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_24">
     <g id="line2d_27">
      <path d="M 506.934826 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="506.934826" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_25">
     <g id="line2d_28">
      <path d="M 511.571549 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="511.571549" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_26">
     <g id="line2d_29">
      <path d="M 515.501812 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="515.501812" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_27">
     <g id="line2d_30">
      <path d="M 518.912698 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m8518aad0f0" x="518.912698" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
   </g>
   <g id="matplotlib.axis_2">
    <g id="ytick_1">
     <g id="line2d_31">
      <path d="M 207.792812 252.867534 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="mfdf353d6da" d="M 0 0 
L -2.75 0 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#mfdf353d6da" x="207.792812" y="252.867534" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_4">
      <!-- Current sensor: Texas Instruments -->
      <g style="fill: #4d535b" transform="translate(31.5475 256.666362) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-26" d="M 4122 4306 
L 4122 3641 
Q 3803 3938 3442 4084 
Q 3081 4231 2675 4231 
Q 1875 4231 1450 3742 
Q 1025 3253 1025 2328 
Q 1025 1406 1450 917 
Q 1875 428 2675 428 
Q 3081 428 3442 575 
Q 3803 722 4122 1019 
L 4122 359 
Q 3791 134 3420 21 
Q 3050 -91 2638 -91 
Q 1578 -91 968 557 
Q 359 1206 359 2328 
Q 359 3453 968 4101 
Q 1578 4750 2638 4750 
Q 3056 4750 3426 4639 
Q 3797 4528 4122 4306 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-55" d="M 2631 2963 
Q 2534 3019 2420 3045 
Q 2306 3072 2169 3072 
Q 1681 3072 1420 2755 
Q 1159 2438 1159 1844 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1341 3275 1631 3429 
Q 1922 3584 2338 3584 
Q 2397 3584 2469 3576 
Q 2541 3569 2628 3553 
L 2631 2963 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-48" d="M 3597 1894 
L 3597 1613 
L 953 1613 
Q 991 1019 1311 708 
Q 1631 397 2203 397 
Q 2534 397 2845 478 
Q 3156 559 3463 722 
L 3463 178 
Q 3153 47 2828 -22 
Q 2503 -91 2169 -91 
Q 1331 -91 842 396 
Q 353 884 353 1716 
Q 353 2575 817 3079 
Q 1281 3584 2069 3584 
Q 2775 3584 3186 3129 
Q 3597 2675 3597 1894 
z
M 3022 2063 
Q 3016 2534 2758 2815 
Q 2500 3097 2075 3097 
Q 1594 3097 1305 2825 
Q 1016 2553 972 2059 
L 3022 2063 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-51" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-57" d="M 1172 4494 
L 1172 3500 
L 2356 3500 
L 2356 3053 
L 1172 3053 
L 1172 1153 
Q 1172 725 1289 603 
Q 1406 481 1766 481 
L 2356 481 
L 2356 0 
L 1766 0 
Q 1100 0 847 248 
Q 594 497 594 1153 
L 594 3053 
L 172 3053 
L 172 3500 
L 594 3500 
L 594 4494 
L 1172 4494 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-3" transform="scale(0.015625)"/>
        <path id="DejaVuSans-56" d="M 2834 3397 
L 2834 2853 
Q 2591 2978 2328 3040 
Q 2066 3103 1784 3103 
Q 1356 3103 1142 2972 
Q 928 2841 928 2578 
Q 928 2378 1081 2264 
Q 1234 2150 1697 2047 
L 1894 2003 
Q 2506 1872 2764 1633 
Q 3022 1394 3022 966 
Q 3022 478 2636 193 
Q 2250 -91 1575 -91 
Q 1294 -91 989 -36 
Q 684 19 347 128 
L 347 722 
Q 666 556 975 473 
Q 1284 391 1588 391 
Q 1994 391 2212 530 
Q 2431 669 2431 922 
Q 2431 1156 2273 1281 
Q 2116 1406 1581 1522 
L 1381 1569 
Q 847 1681 609 1914 
Q 372 2147 372 2553 
Q 372 3047 722 3315 
Q 1072 3584 1716 3584 
Q 2034 3584 2315 3537 
Q 2597 3491 2834 3397 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-52" d="M 1959 3097 
Q 1497 3097 1228 2736 
Q 959 2375 959 1747 
Q 959 1119 1226 758 
Q 1494 397 1959 397 
Q 2419 397 2687 759 
Q 2956 1122 2956 1747 
Q 2956 2369 2687 2733 
Q 2419 3097 1959 3097 
z
M 1959 3584 
Q 2709 3584 3137 3096 
Q 3566 2609 3566 1747 
Q 3566 888 3137 398 
Q 2709 -91 1959 -91 
Q 1206 -91 779 398 
Q 353 888 353 1747 
Q 353 2609 779 3096 
Q 1206 3584 1959 3584 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-1d" d="M 750 794 
L 1409 794 
L 1409 0 
L 750 0 
L 750 794 
z
M 750 3309 
L 1409 3309 
L 1409 2516 
L 750 2516 
L 750 3309 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-37" d="M -19 4666 
L 3928 4666 
L 3928 4134 
L 2272 4134 
L 2272 0 
L 1638 0 
L 1638 4134 
L -19 4134 
L -19 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-5b" d="M 3513 3500 
L 2247 1797 
L 3578 0 
L 2900 0 
L 1881 1375 
L 863 0 
L 184 0 
L 1544 1831 
L 300 3500 
L 978 3500 
L 1906 2253 
L 2834 3500 
L 3513 3500 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-44" d="M 2194 1759 
Q 1497 1759 1228 1600 
Q 959 1441 959 1056 
Q 959 750 1161 570 
Q 1363 391 1709 391 
Q 2188 391 2477 730 
Q 2766 1069 2766 1631 
L 2766 1759 
L 2194 1759 
z
M 3341 1997 
L 3341 0 
L 2766 0 
L 2766 531 
Q 2569 213 2275 61 
Q 1981 -91 1556 -91 
Q 1019 -91 701 211 
Q 384 513 384 1019 
Q 384 1609 779 1909 
Q 1175 2209 1959 2209 
L 2766 2209 
L 2766 2266 
Q 2766 2663 2505 2880 
Q 2244 3097 1772 3097 
Q 1472 3097 1187 3025 
Q 903 2953 641 2809 
L 641 3341 
Q 956 3463 1253 3523 
Q 1550 3584 1831 3584 
Q 2591 3584 2966 3190 
Q 3341 2797 3341 1997 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-2c" d="M 628 4666 
L 1259 4666 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-50" d="M 3328 2828 
Q 3544 3216 3844 3400 
Q 4144 3584 4550 3584 
Q 5097 3584 5394 3201 
Q 5691 2819 5691 2113 
L 5691 0 
L 5113 0 
L 5113 2094 
Q 5113 2597 4934 2840 
Q 4756 3084 4391 3084 
Q 3944 3084 3684 2787 
Q 3425 2491 3425 1978 
L 3425 0 
L 2847 0 
L 2847 2094 
Q 2847 2600 2669 2842 
Q 2491 3084 2119 3084 
Q 1678 3084 1418 2786 
Q 1159 2488 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1356 3278 1631 3431 
Q 1906 3584 2284 3584 
Q 2666 3584 2933 3390 
Q 3200 3197 3328 2828 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-26"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(69.828125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(133.203125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(172.5625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(211.46875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(273 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(336.375 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(375.578125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(407.359375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(459.453125 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(520.984375 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(584.359375 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(636.453125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(697.640625 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(737 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(770.6875 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(802.46875 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(846.5625 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(906.34375 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(965.53125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1026.8125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(1078.90625 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(1110.6875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1140.1875 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1203.5625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1255.65625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1294.859375 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1335.96875 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1399.34375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1496.75 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1558.28125 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1621.65625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1660.859375 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_2">
     <g id="line2d_32">
      <path d="M 207.792812 225.564855 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mfdf353d6da" x="207.792812" y="225.564855" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_5">
      <!-- Gate driver: Texas Instruments -->
      <g style="fill: #4d535b" transform="translate(48.874063 229.364074) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-2a" d="M 3809 666 
L 3809 1919 
L 2778 1919 
L 2778 2438 
L 4434 2438 
L 4434 434 
Q 4069 175 3628 42 
Q 3188 -91 2688 -91 
Q 1594 -91 976 548 
Q 359 1188 359 2328 
Q 359 3472 976 4111 
Q 1594 4750 2688 4750 
Q 3144 4750 3555 4637 
Q 3966 4525 4313 4306 
L 4313 3634 
Q 3963 3931 3569 4081 
Q 3175 4231 2741 4231 
Q 1884 4231 1454 3753 
Q 1025 3275 1025 2328 
Q 1025 1384 1454 906 
Q 1884 428 2741 428 
Q 3075 428 3337 486 
Q 3600 544 3809 666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-47" d="M 2906 2969 
L 2906 4863 
L 3481 4863 
L 3481 0 
L 2906 0 
L 2906 525 
Q 2725 213 2448 61 
Q 2172 -91 1784 -91 
Q 1150 -91 751 415 
Q 353 922 353 1747 
Q 353 2572 751 3078 
Q 1150 3584 1784 3584 
Q 2172 3584 2448 3432 
Q 2725 3281 2906 2969 
z
M 947 1747 
Q 947 1113 1208 752 
Q 1469 391 1925 391 
Q 2381 391 2643 752 
Q 2906 1113 2906 1747 
Q 2906 2381 2643 2742 
Q 2381 3103 1925 3103 
Q 1469 3103 1208 2742 
Q 947 2381 947 1747 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-4c" d="M 603 3500 
L 1178 3500 
L 1178 0 
L 603 0 
L 603 3500 
z
M 603 4863 
L 1178 4863 
L 1178 4134 
L 603 4134 
L 603 4863 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-59" d="M 191 3500 
L 800 3500 
L 1894 563 
L 2988 3500 
L 3597 3500 
L 2284 0 
L 1503 0 
L 191 3500 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-2a"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(77.484375 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(138.765625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(177.96875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(239.5 0)"/>
       <use xlink:href="#DejaVuSans-47" transform="translate(271.28125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(334.765625 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(375.875 0)"/>
       <use xlink:href="#DejaVuSans-59" transform="translate(403.65625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(462.84375 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(524.375 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(563.734375 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(597.421875 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(629.203125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(673.296875 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(733.078125 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(792.265625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(853.546875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(905.640625 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(937.421875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(966.921875 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1030.296875 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1082.390625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1121.59375 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1162.703125 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1226.078125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1323.484375 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1385.015625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1448.390625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1487.59375 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_3">
     <g id="line2d_33">
      <path d="M 207.792812 198.262177 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mfdf353d6da" x="207.792812" y="198.262177" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_6">
      <!-- Temperature sensor: Texas Instruments -->
      <g style="fill: #4d535b" transform="translate(5.76 202.061005) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-53" d="M 1159 525 
L 1159 -1331 
L 581 -1331 
L 581 3500 
L 1159 3500 
L 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
z
M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-37"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(44.09375 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(105.625 0)"/>
       <use xlink:href="#DejaVuSans-53" transform="translate(203.03125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(266.515625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(328.046875 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(369.15625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(430.4375 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(469.640625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(533.015625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(571.921875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(633.453125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(665.234375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(717.328125 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(778.859375 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(842.234375 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(894.328125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(955.515625 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(994.875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(1028.5625 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(1060.34375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1104.4375 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(1164.21875 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(1223.40625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1284.6875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(1336.78125 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(1368.5625 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1398.0625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1461.4375 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1513.53125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1552.734375 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1593.84375 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1657.21875 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1754.625 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1816.15625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1879.53125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1918.734375 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_4">
     <g id="line2d_34">
      <path d="M 207.792812 170.959498 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mfdf353d6da" x="207.792812" y="170.959498" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_7">
      <!-- Digital isolator: Texas Instruments -->
      <g style="fill: #4d535b" transform="translate(32.650625 174.758717) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-27" d="M 1259 4147 
L 1259 519 
L 2022 519 
Q 2988 519 3436 956 
Q 3884 1394 3884 2338 
Q 3884 3275 3436 3711 
Q 2988 4147 2022 4147 
L 1259 4147 
z
M 628 4666 
L 1925 4666 
Q 3281 4666 3915 4102 
Q 4550 3538 4550 2338 
Q 4550 1131 3912 565 
Q 3275 0 1925 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-4a" d="M 2906 1791 
Q 2906 2416 2648 2759 
Q 2391 3103 1925 3103 
Q 1463 3103 1205 2759 
Q 947 2416 947 1791 
Q 947 1169 1205 825 
Q 1463 481 1925 481 
Q 2391 481 2648 825 
Q 2906 1169 2906 1791 
z
M 3481 434 
Q 3481 -459 3084 -895 
Q 2688 -1331 1869 -1331 
Q 1566 -1331 1297 -1286 
Q 1028 -1241 775 -1147 
L 775 -588 
Q 1028 -725 1275 -790 
Q 1522 -856 1778 -856 
Q 2344 -856 2625 -561 
Q 2906 -266 2906 331 
L 2906 616 
Q 2728 306 2450 153 
Q 2172 0 1784 0 
Q 1141 0 747 490 
Q 353 981 353 1791 
Q 353 2603 747 3093 
Q 1141 3584 1784 3584 
Q 2172 3584 2450 3431 
Q 2728 3278 2906 2969 
L 2906 3500 
L 3481 3500 
L 3481 434 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-4f" d="M 603 4863 
L 1178 4863 
L 1178 0 
L 603 0 
L 603 4863 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-27"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(77 0)"/>
       <use xlink:href="#DejaVuSans-4a" transform="translate(104.78125 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(168.265625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(196.046875 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(235.25 0)"/>
       <use xlink:href="#DejaVuSans-4f" transform="translate(296.53125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(324.3125 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(356.09375 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(383.875 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(435.96875 0)"/>
       <use xlink:href="#DejaVuSans-4f" transform="translate(497.15625 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(524.9375 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(586.21875 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(625.421875 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(686.609375 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(725.96875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(759.65625 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(791.4375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(835.53125 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(895.3125 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(954.5 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1015.78125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(1067.875 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(1099.65625 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1129.15625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1192.53125 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1244.625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1283.828125 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1324.9375 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1388.3125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1485.71875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1547.25 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1610.625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1649.828125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_5">
     <g id="line2d_35">
      <path d="M 207.792812 143.65682 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mfdf353d6da" x="207.792812" y="143.65682" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_8">
      <!-- BMS AFE: Texas Instruments -->
      <g style="fill: #4d535b" transform="translate(61.320938 147.455648) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-25" d="M 1259 2228 
L 1259 519 
L 2272 519 
Q 2781 519 3026 730 
Q 3272 941 3272 1375 
Q 3272 1813 3026 2020 
Q 2781 2228 2272 2228 
L 1259 2228 
z
M 1259 4147 
L 1259 2741 
L 2194 2741 
Q 2656 2741 2882 2914 
Q 3109 3088 3109 3444 
Q 3109 3797 2882 3972 
Q 2656 4147 2194 4147 
L 1259 4147 
z
M 628 4666 
L 2241 4666 
Q 2963 4666 3353 4366 
Q 3744 4066 3744 3513 
Q 3744 3084 3544 2831 
Q 3344 2578 2956 2516 
Q 3422 2416 3680 2098 
Q 3938 1781 3938 1306 
Q 3938 681 3513 340 
Q 3088 0 2303 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-30" d="M 628 4666 
L 1569 4666 
L 2759 1491 
L 3956 4666 
L 4897 4666 
L 4897 0 
L 4281 0 
L 4281 4097 
L 3078 897 
L 2444 897 
L 1241 4097 
L 1241 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-36" d="M 3425 4513 
L 3425 3897 
Q 3066 4069 2747 4153 
Q 2428 4238 2131 4238 
Q 1616 4238 1336 4038 
Q 1056 3838 1056 3469 
Q 1056 3159 1242 3001 
Q 1428 2844 1947 2747 
L 2328 2669 
Q 3034 2534 3370 2195 
Q 3706 1856 3706 1288 
Q 3706 609 3251 259 
Q 2797 -91 1919 -91 
Q 1588 -91 1214 -16 
Q 841 59 441 206 
L 441 856 
Q 825 641 1194 531 
Q 1563 422 1919 422 
Q 2459 422 2753 634 
Q 3047 847 3047 1241 
Q 3047 1584 2836 1778 
Q 2625 1972 2144 2069 
L 1759 2144 
Q 1053 2284 737 2584 
Q 422 2884 422 3419 
Q 422 4038 858 4394 
Q 1294 4750 2059 4750 
Q 2388 4750 2728 4690 
Q 3069 4631 3425 4513 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-24" d="M 2188 4044 
L 1331 1722 
L 3047 1722 
L 2188 4044 
z
M 1831 4666 
L 2547 4666 
L 4325 0 
L 3669 0 
L 3244 1197 
L 1141 1197 
L 716 0 
L 50 0 
L 1831 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-29" d="M 628 4666 
L 3309 4666 
L 3309 4134 
L 1259 4134 
L 1259 2759 
L 3109 2759 
L 3109 2228 
L 1259 2228 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-28" d="M 628 4666 
L 3578 4666 
L 3578 4134 
L 1259 4134 
L 1259 2753 
L 3481 2753 
L 3481 2222 
L 1259 2222 
L 1259 531 
L 3634 531 
L 3634 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-25"/>
       <use xlink:href="#DejaVuSans-30" transform="translate(68.609375 0)"/>
       <use xlink:href="#DejaVuSans-36" transform="translate(154.890625 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(218.375 0)"/>
       <use xlink:href="#DejaVuSans-24" transform="translate(250.15625 0)"/>
       <use xlink:href="#DejaVuSans-29" transform="translate(318.5625 0)"/>
       <use xlink:href="#DejaVuSans-28" transform="translate(376.078125 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(439.265625 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(472.953125 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(504.734375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(548.828125 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(608.609375 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(667.796875 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(729.078125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(781.171875 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(812.953125 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(842.453125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(905.828125 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(957.921875 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(997.125 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1038.234375 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1101.609375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1199.015625 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1260.546875 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1323.921875 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1363.125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_6">
     <g id="line2d_36">
      <path d="M 207.792812 116.354141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mfdf353d6da" x="207.792812" y="116.354141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_9">
      <!-- ECU MCU: Norvane Devices -->
      <g style="fill: #4d535b" transform="translate(64.730313 120.15336) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-38" d="M 556 4666 
L 1191 4666 
L 1191 1831 
Q 1191 1081 1462 751 
Q 1734 422 2344 422 
Q 2950 422 3222 751 
Q 3494 1081 3494 1831 
L 3494 4666 
L 4128 4666 
L 4128 1753 
Q 4128 841 3676 375 
Q 3225 -91 2344 -91 
Q 1459 -91 1007 375 
Q 556 841 556 1753 
L 556 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-31" d="M 628 4666 
L 1478 4666 
L 3547 763 
L 3547 4666 
L 4159 4666 
L 4159 0 
L 3309 0 
L 1241 3903 
L 1241 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-46" d="M 3122 3366 
L 3122 2828 
Q 2878 2963 2633 3030 
Q 2388 3097 2138 3097 
Q 1578 3097 1268 2742 
Q 959 2388 959 1747 
Q 959 1106 1268 751 
Q 1578 397 2138 397 
Q 2388 397 2633 464 
Q 2878 531 3122 666 
L 3122 134 
Q 2881 22 2623 -34 
Q 2366 -91 2075 -91 
Q 1284 -91 818 406 
Q 353 903 353 1747 
Q 353 2603 823 3093 
Q 1294 3584 2113 3584 
Q 2378 3584 2631 3529 
Q 2884 3475 3122 3366 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-28"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(63.1875 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(133.015625 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(206.203125 0)"/>
       <use xlink:href="#DejaVuSans-30" transform="translate(237.984375 0)"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(324.265625 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(394.09375 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(467.28125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(500.96875 0)"/>
       <use xlink:href="#DejaVuSans-31" transform="translate(532.75 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(607.5625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(668.75 0)"/>
       <use xlink:href="#DejaVuSans-59" transform="translate(709.859375 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(769.046875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(830.328125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(893.703125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(955.234375 0)"/>
       <use xlink:href="#DejaVuSans-27" transform="translate(987.015625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1064.015625 0)"/>
       <use xlink:href="#DejaVuSans-59" transform="translate(1125.546875 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(1184.734375 0)"/>
       <use xlink:href="#DejaVuSans-46" transform="translate(1212.515625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1267.5 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1329.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_7">
     <g id="line2d_37">
      <path d="M 207.792812 89.051463 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mfdf353d6da" x="207.792812" y="89.051463" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_10">
      <!-- ECU MCU: Texas Instruments -->
      <g style="fill: #4d535b" transform="translate(58.519375 92.850291) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-28"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(63.1875 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(133.015625 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(206.203125 0)"/>
       <use xlink:href="#DejaVuSans-30" transform="translate(237.984375 0)"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(324.265625 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(394.09375 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(467.28125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(500.96875 0)"/>
       <use xlink:href="#DejaVuSans-37" transform="translate(532.75 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(576.84375 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(636.625 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(695.8125 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(757.09375 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(809.1875 0)"/>
       <use xlink:href="#DejaVuSans-2c" transform="translate(840.96875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(870.46875 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(933.84375 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(985.9375 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1025.140625 0)"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(1066.25 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(1129.625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(1227.03125 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(1288.5625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(1351.9375 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(1391.140625 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_8">
     <g id="line2d_38">
      <path d="M 207.792812 61.748784 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mfdf353d6da" x="207.792812" y="61.748784" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_11">
      <!-- ECU MCU: Veltrix Micro -->
      <g style="fill: #4d535b" transform="translate(87.752188 65.548003) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-39" d="M 1831 0 
L 50 4666 
L 709 4666 
L 2188 738 
L 3669 4666 
L 4325 4666 
L 2547 0 
L 1831 0 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-28"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(63.1875 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(133.015625 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(206.203125 0)"/>
       <use xlink:href="#DejaVuSans-30" transform="translate(237.984375 0)"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(324.265625 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(394.09375 0)"/>
       <use xlink:href="#DejaVuSans-1d" transform="translate(467.28125 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(500.96875 0)"/>
       <use xlink:href="#DejaVuSans-39" transform="translate(532.75 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(593.390625 0)"/>
       <use xlink:href="#DejaVuSans-4f" transform="translate(654.921875 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(682.703125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(721.90625 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(763.015625 0)"/>
       <use xlink:href="#DejaVuSans-5b" transform="translate(790.796875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(849.984375 0)"/>
       <use xlink:href="#DejaVuSans-30" transform="translate(881.765625 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(968.046875 0)"/>
       <use xlink:href="#DejaVuSans-46" transform="translate(995.828125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(1050.8125 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(1089.71875 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="LineCollection_1">
    <path d="M 553.765128 269.249141 
L 553.765128 45.367177 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke-dasharray: 3.934848,1.701556; stroke-dashoffset: 0; stroke: #c00000; stroke-width: 1.063472"/>
   </g>
   <g id="LineCollection_2">
    <path d="M 224.267685 252.867534 
L 452.473614 252.867534 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_3">
    <path d="M 224.267685 225.564855 
L 440.745896 225.564855 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_4">
    <path d="M 224.267685 198.262177 
L 383.169989 198.262177 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_5">
    <path d="M 224.267685 170.959498 
L 387.136516 170.959498 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_6">
    <path d="M 224.267685 143.65682 
L 383.169989 143.65682 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_7">
    <path d="M 334.383471 116.354141 
L 473.839606 116.354141 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_8">
    <path d="M 224.267685 89.051463 
L 486.089078 89.051463 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_9">
    <path d="M 403.78804 61.748784 
L 543.244175 61.748784 
" clip-path="url(#p89eff64fd7)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="PathCollection_1">
    <path d="M 409.249578 255.969328 
C 410.072184 255.969328 410.861208 255.642503 411.442878 255.060833 
C 412.024548 254.479163 412.351372 253.690139 412.351372 252.867534 
C 412.351372 252.044928 412.024548 251.255904 411.442878 250.674234 
C 410.861208 250.092564 410.072184 249.765739 409.249578 249.765739 
C 408.426973 249.765739 407.637948 250.092564 407.056279 250.674234 
C 406.474609 251.255904 406.147784 252.044928 406.147784 252.867534 
C 406.147784 253.690139 406.474609 254.479163 407.056279 255.060833 
C 407.637948 255.642503 408.426973 255.969328 409.249578 255.969328 
z
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 397.52186 228.666649 
C 398.344466 228.666649 399.13349 228.339825 399.71516 227.758155 
C 400.29683 227.176485 400.623654 226.38746 400.623654 225.564855 
C 400.623654 224.74225 400.29683 223.953225 399.71516 223.371555 
C 399.13349 222.789885 398.344466 222.463061 397.52186 222.463061 
C 396.699255 222.463061 395.91023 222.789885 395.32856 223.371555 
C 394.74689 223.953225 394.420066 224.74225 394.420066 225.564855 
C 394.420066 226.38746 394.74689 227.176485 395.32856 227.758155 
C 395.91023 228.339825 396.699255 228.666649 397.52186 228.666649 
z
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 339.945954 201.363971 
C 340.768559 201.363971 341.557583 201.037146 342.139253 200.455476 
C 342.720923 199.873806 343.047748 199.084782 343.047748 198.262177 
C 343.047748 197.439571 342.720923 196.650547 342.139253 196.068877 
C 341.557583 195.487207 340.768559 195.160382 339.945954 195.160382 
C 339.123348 195.160382 338.334324 195.487207 337.752654 196.068877 
C 337.170984 196.650547 336.844159 197.439571 336.844159 198.262177 
C 336.844159 199.084782 337.170984 199.873806 337.752654 200.455476 
C 338.334324 201.037146 339.123348 201.363971 339.945954 201.363971 
z
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 343.91248 174.061292 
C 344.735086 174.061292 345.52411 173.734468 346.10578 173.152798 
C 346.68745 172.571128 347.014274 171.782103 347.014274 170.959498 
C 347.014274 170.136893 346.68745 169.347868 346.10578 168.766198 
C 345.52411 168.184528 344.735086 167.857704 343.91248 167.857704 
C 343.089875 167.857704 342.30085 168.184528 341.71918 168.766198 
C 341.13751 169.347868 340.810686 170.136893 340.810686 170.959498 
C 340.810686 171.782103 341.13751 172.571128 341.71918 173.152798 
C 342.30085 173.734468 343.089875 174.061292 343.91248 174.061292 
z
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 339.945954 146.758614 
C 340.768559 146.758614 341.557583 146.431789 342.139253 145.850119 
C 342.720923 145.268449 343.047748 144.479425 343.047748 143.65682 
C 343.047748 142.834214 342.720923 142.04519 342.139253 141.46352 
C 341.557583 140.88185 340.768559 140.555025 339.945954 140.555025 
C 339.123348 140.555025 338.334324 140.88185 337.752654 141.46352 
C 337.170984 142.04519 336.844159 142.834214 336.844159 143.65682 
C 336.844159 144.479425 337.170984 145.268449 337.752654 145.850119 
C 338.334324 146.431789 339.123348 146.758614 339.945954 146.758614 
z
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 429.43004 119.455935 
C 430.252645 119.455935 431.04167 119.129111 431.62334 118.547441 
C 432.20501 117.965771 432.531834 117.176746 432.531834 116.354141 
C 432.531834 115.531536 432.20501 114.742511 431.62334 114.160841 
C 431.04167 113.579171 430.252645 113.252347 429.43004 113.252347 
C 428.607434 113.252347 427.81841 113.579171 427.23674 114.160841 
C 426.65507 114.742511 426.328246 115.531536 426.328246 116.354141 
C 426.328246 117.176746 426.65507 117.965771 427.23674 118.547441 
C 427.81841 119.129111 428.607434 119.455935 429.43004 119.455935 
z
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 442.865042 92.153257 
C 443.687647 92.153257 444.476672 91.826432 445.058342 91.244762 
C 445.640012 90.663092 445.966836 89.874068 445.966836 89.051463 
C 445.966836 88.228857 445.640012 87.439833 445.058342 86.858163 
C 444.476672 86.276493 443.687647 85.949668 442.865042 85.949668 
C 442.042437 85.949668 441.253412 86.276493 440.671742 86.858163 
C 440.090072 87.439833 439.763248 88.228857 439.763248 89.051463 
C 439.763248 89.874068 440.090072 90.663092 440.671742 91.244762 
C 441.253412 91.826432 442.042437 92.153257 442.865042 92.153257 
z
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 498.834608 64.850578 
C 499.657214 64.850578 500.446238 64.523754 501.027908 63.942084 
C 501.609578 63.360414 501.936403 62.57139 501.936403 61.748784 
C 501.936403 60.926179 501.609578 60.137154 501.027908 59.555484 
C 500.446238 58.973814 499.657214 58.64699 498.834608 58.64699 
C 498.012003 58.64699 497.222978 58.973814 496.641309 59.555484 
C 496.059639 60.137154 495.732814 60.926179 495.732814 61.748784 
C 495.732814 62.57139 496.059639 63.360414 496.641309 63.942084 
C 497.222978 64.523754 498.012003 64.850578 498.834608 64.850578 
z
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
   </g>
   <g id="PathCollection_2">
    <path d="M 447.092467 258.628009 
L 447.092467 247.107059 
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 435.364749 231.32533 
L 435.364749 219.80438 
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 377.788843 204.022652 
L 377.788843 192.501702 
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 381.755369 176.719973 
L 381.755369 165.199023 
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 377.788843 149.417295 
L 377.788843 137.896345 
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 469.681264 122.114616 
L 469.681264 110.593666 
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 480.707931 94.811938 
L 480.707931 83.290988 
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 539.085832 67.509259 
L 539.085832 55.988309 
" clip-path="url(#p89eff64fd7)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
   </g>
  </g>
  <g id="patch_4">
   <path d="M 207.792812 269.249141 
L 570.24 269.249141 
L 570.24 45.367177 
L 207.792812 45.367177 
L 207.792812 269.249141 
z
" style="fill: none; stroke: #4d535b; stroke-width: 0.8; stroke-linejoin: miter"/>
  </g>
  <g id="text_12">
   <!-- FIT per vehicle (log scale); dashed = target, 343 FIT -->
   <g style="fill: #1a1a1a" transform="translate(245.899531 298.317422) scale(0.11 -0.11)">
    <defs>
     <path id="DejaVuSans-4b" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 4863 
L 1159 4863 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-b" d="M 1984 4856 
Q 1566 4138 1362 3434 
Q 1159 2731 1159 2009 
Q 1159 1288 1364 580 
Q 1569 -128 1984 -844 
L 1484 -844 
Q 1016 -109 783 600 
Q 550 1309 550 2009 
Q 550 2706 781 3412 
Q 1013 4119 1484 4856 
L 1984 4856 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-c" d="M 513 4856 
L 1013 4856 
Q 1481 4119 1714 3412 
Q 1947 2706 1947 2009 
Q 1947 1309 1714 600 
Q 1481 -109 1013 -844 
L 513 -844 
Q 928 -128 1133 580 
Q 1338 1288 1338 2009 
Q 1338 2731 1133 3434 
Q 928 4138 513 4856 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-1e" d="M 750 3309 
L 1409 3309 
L 1409 2516 
L 750 2516 
L 750 3309 
z
M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-20" d="M 678 2906 
L 4684 2906 
L 4684 2381 
L 678 2381 
L 678 2906 
z
M 678 1631 
L 4684 1631 
L 4684 1100 
L 678 1100 
L 678 1631 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-f" d="M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-16" d="M 2597 2516 
Q 3050 2419 3304 2112 
Q 3559 1806 3559 1356 
Q 3559 666 3084 287 
Q 2609 -91 1734 -91 
Q 1441 -91 1130 -33 
Q 819 25 488 141 
L 488 750 
Q 750 597 1062 519 
Q 1375 441 1716 441 
Q 2309 441 2620 675 
Q 2931 909 2931 1356 
Q 2931 1769 2642 2001 
Q 2353 2234 1838 2234 
L 1294 2234 
L 1294 2753 
L 1863 2753 
Q 2328 2753 2575 2939 
Q 2822 3125 2822 3475 
Q 2822 3834 2567 4026 
Q 2313 4219 1838 4219 
Q 1578 4219 1281 4162 
Q 984 4106 628 3988 
L 628 4550 
Q 988 4650 1302 4700 
Q 1616 4750 1894 4750 
Q 2613 4750 3031 4423 
Q 3450 4097 3450 3541 
Q 3450 3153 3228 2886 
Q 3006 2619 2597 2516 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-17" d="M 2419 4116 
L 825 1625 
L 2419 1625 
L 2419 4116 
z
M 2253 4666 
L 3047 4666 
L 3047 1625 
L 3713 1625 
L 3713 1100 
L 3047 1100 
L 3047 0 
L 2419 0 
L 2419 1100 
L 313 1100 
L 313 1709 
L 2253 4666 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-29"/>
    <use xlink:href="#DejaVuSans-2c" transform="translate(57.515625 0)"/>
    <use xlink:href="#DejaVuSans-37" transform="translate(87.015625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(148.09375 0)"/>
    <use xlink:href="#DejaVuSans-53" transform="translate(179.875 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(243.359375 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(304.890625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(346 0)"/>
    <use xlink:href="#DejaVuSans-59" transform="translate(377.78125 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(436.96875 0)"/>
    <use xlink:href="#DejaVuSans-4b" transform="translate(498.5 0)"/>
    <use xlink:href="#DejaVuSans-4c" transform="translate(561.875 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(589.65625 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(644.640625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(672.421875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(733.953125 0)"/>
    <use xlink:href="#DejaVuSans-b" transform="translate(765.734375 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(804.75 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(832.53125 0)"/>
    <use xlink:href="#DejaVuSans-4a" transform="translate(893.71875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(957.203125 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(988.984375 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(1041.078125 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(1096.0625 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(1157.34375 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(1185.125 0)"/>
    <use xlink:href="#DejaVuSans-c" transform="translate(1246.65625 0)"/>
    <use xlink:href="#DejaVuSans-1e" transform="translate(1285.671875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1319.359375 0)"/>
    <use xlink:href="#DejaVuSans-47" transform="translate(1351.140625 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(1414.625 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(1475.90625 0)"/>
    <use xlink:href="#DejaVuSans-4b" transform="translate(1528 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(1591.375 0)"/>
    <use xlink:href="#DejaVuSans-47" transform="translate(1652.90625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1716.390625 0)"/>
    <use xlink:href="#DejaVuSans-20" transform="translate(1748.171875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1831.96875 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(1863.75 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(1902.953125 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(1964.234375 0)"/>
    <use xlink:href="#DejaVuSans-4a" transform="translate(2003.59375 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(2067.078125 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(2128.609375 0)"/>
    <use xlink:href="#DejaVuSans-f" transform="translate(2167.8125 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(2199.59375 0)"/>
    <use xlink:href="#DejaVuSans-16" transform="translate(2231.375 0)"/>
    <use xlink:href="#DejaVuSans-17" transform="translate(2295 0)"/>
    <use xlink:href="#DejaVuSans-16" transform="translate(2358.625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(2422.25 0)"/>
    <use xlink:href="#DejaVuSans-29" transform="translate(2454.03125 0)"/>
    <use xlink:href="#DejaVuSans-2c" transform="translate(2511.546875 0)"/>
    <use xlink:href="#DejaVuSans-37" transform="translate(2541.046875 0)"/>
   </g>
  </g>
  <g id="patch_5">
   <path d="M 325.452349 28.087177 
L 452.580463 28.087177 
L 452.580463 5.76 
L 325.452349 5.76 
z
" style="fill: #ffffff"/>
  </g>
  <g id="patch_6">
   <path d="M 326.452349 27.087177 
L 346.779526 27.087177 
L 346.779526 6.76 
L 326.452349 6.76 
z
" clip-path="url(#p75e0b254b6)" style="fill: #ffffff"/>
  </g>
  <g id="line2d_39">
   <path d="M 326.452349 16.923588 
L 346.779526 16.923588 
" clip-path="url(#p75e0b254b6)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
  </g>
  <g id="line2d_40">
   <path d="M 336.615937 16.923588 
" clip-path="url(#p75e0b254b6)" style="fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square"/>
   <defs>
    <path id="m9a76bf3cca" d="M 0 3.101794 
C 0.822605 3.101794 1.61163 2.77497 2.1933 2.1933 
C 2.77497 1.61163 3.101794 0.822605 3.101794 0 
C 3.101794 -0.822605 2.77497 -1.61163 2.1933 -2.1933 
C 1.61163 -2.77497 0.822605 -3.101794 0 -3.101794 
C -0.822605 -3.101794 -1.61163 -2.77497 -2.1933 -2.1933 
C -2.77497 -1.61163 -3.101794 -0.822605 -3.101794 0 
C -3.101794 0.822605 -2.77497 1.61163 -2.1933 2.1933 
C -1.61163 2.77497 -0.822605 3.101794 0 3.101794 
z
" style="stroke: #0072bd; stroke-width: 0.886227"/>
   </defs>
   <g clip-path="url(#p75e0b254b6)">
    <use xlink:href="#m9a76bf3cca" x="336.615937" y="16.923588" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
   </g>
  </g>
  <g id="line2d_41">
   <path d="M 336.615937 16.923588 
" clip-path="url(#p75e0b254b6)" style="fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square"/>
   <defs>
    <path id="mbf29efecbb" d="M 0 5.760475 
L 0 -5.760475 
" style="stroke: #0072bd; stroke-width: 0.886227"/>
   </defs>
   <g clip-path="url(#p75e0b254b6)">
    <use xlink:href="#mbf29efecbb" x="336.615937" y="16.923588" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
   </g>
  </g>
  <g id="text_13">
   <!-- most reliable or tied -->
   <g style="fill: #1a1a1a" transform="translate(350.619526 19.521635) scale(0.1 -0.1)">
    <defs>
     <path id="DejaVuSans-45" d="M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
M 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
L 1159 0 
L 581 0 
L 581 4863 
L 1159 4863 
L 1159 2969 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-50"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(97.40625 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(158.59375 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(210.6875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(249.890625 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(281.671875 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(320.578125 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(382.109375 0)"/>
    <use xlink:href="#DejaVuSans-4c" transform="translate(409.890625 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(437.671875 0)"/>
    <use xlink:href="#DejaVuSans-45" transform="translate(498.953125 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(562.4375 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(590.21875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(651.75 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(683.53125 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(744.71875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(785.828125 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(817.609375 0)"/>
    <use xlink:href="#DejaVuSans-4c" transform="translate(856.8125 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(884.59375 0)"/>
    <use xlink:href="#DejaVuSans-47" transform="translate(946.125 0)"/>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="p89eff64fd7">
   <rect x="207.792812" y="45.367177" width="362.447188" height="223.881964"/>
  </clipPath>
  <clipPath id="p75e0b254b6">
   <path d="M 326.452349 27.087177 
L 326.452349 6.76 
L 346.779526 6.76 
L 346.779526 27.087177 
"/>
  </clipPath>
 </defs>
</svg>
`,oi=`<?xml version="1.0" encoding="utf-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="576pt" height="162.72pt" viewBox="0 0 576 162.72" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:date>2026-12-04T14:33:26.178138</dc:date>
    <dc:format>image/svg+xml</dc:format>
    <dc:creator>
     <cc:Agent>
      <dc:title>Matplotlib v3.11.2, https://matplotlib.org/</dc:title>
     </cc:Agent>
    </dc:creator>
   </cc:Work>
  </rdf:RDF>
 </metadata>
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="figure_1">
  <g id="patch_1">
   <path d="M 0 162.72 
L 576 162.72 
L 576 0 
L 0 0 
z
" style="fill: #ffffff"/>
  </g>
  <g id="patch_2">
   <path d="M 0 162.72 
L 576 162.72 
L 576 0 
L 0 0 
z
" style="fill: #ffffff; stroke: #ffffff; stroke-linejoin: miter"/>
  </g>
  <g id="axes_1">
   <g id="patch_3">
    <path d="M 44.600625 130.755312 
L 477.564687 130.755312 
L 477.564687 5.76 
L 44.600625 5.76 
z
" style="fill: #ffffff"/>
   </g>
   <g id="matplotlib.axis_1">
    <g id="xtick_1">
     <g id="text_1">
      <!-- MCU -->
      <g style="fill: #4d535b" transform="translate(69.21612 140.552969) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-30" d="M 628 4666 
L 1569 4666 
L 2759 1491 
L 3956 4666 
L 4897 4666 
L 4897 0 
L 4281 0 
L 4281 4097 
L 3078 897 
L 2444 897 
L 1241 4097 
L 1241 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-26" d="M 4122 4306 
L 4122 3641 
Q 3803 3938 3442 4084 
Q 3081 4231 2675 4231 
Q 1875 4231 1450 3742 
Q 1025 3253 1025 2328 
Q 1025 1406 1450 917 
Q 1875 428 2675 428 
Q 3081 428 3442 575 
Q 3803 722 4122 1019 
L 4122 359 
Q 3791 134 3420 21 
Q 3050 -91 2638 -91 
Q 1578 -91 968 557 
Q 359 1206 359 2328 
Q 359 3453 968 4101 
Q 1578 4750 2638 4750 
Q 3056 4750 3426 4639 
Q 3797 4528 4122 4306 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-38" d="M 556 4666 
L 1191 4666 
L 1191 1831 
Q 1191 1081 1462 751 
Q 1734 422 2344 422 
Q 2950 422 3222 751 
Q 3494 1081 3494 1831 
L 3494 4666 
L 4128 4666 
L 4128 1753 
Q 4128 841 3676 375 
Q 3225 -91 2344 -91 
Q 1459 -91 1007 375 
Q 556 841 556 1753 
L 556 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-30"/>
       <use xlink:href="#DejaVuSans-26" transform="translate(86.28125 0)"/>
       <use xlink:href="#DejaVuSans-38" transform="translate(156.109375 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_2">
     <g id="text_2">
      <!-- AFE -->
      <g style="fill: #4d535b" transform="translate(131.359392 140.552969) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-24" d="M 2188 4044 
L 1331 1722 
L 3047 1722 
L 2188 4044 
z
M 1831 4666 
L 2547 4666 
L 4325 0 
L 3669 0 
L 3244 1197 
L 1141 1197 
L 716 0 
L 50 0 
L 1831 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-29" d="M 628 4666 
L 3309 4666 
L 3309 4134 
L 1259 4134 
L 1259 2759 
L 3109 2759 
L 3109 2228 
L 1259 2228 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-28" d="M 628 4666 
L 3578 4666 
L 3578 4134 
L 1259 4134 
L 1259 2753 
L 3481 2753 
L 3481 2222 
L 1259 2222 
L 1259 531 
L 3634 531 
L 3634 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-24"/>
       <use xlink:href="#DejaVuSans-29" transform="translate(68.40625 0)"/>
       <use xlink:href="#DejaVuSans-28" transform="translate(125.921875 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_3">
     <g id="text_3">
      <!-- Isolator -->
      <g style="fill: #4d535b" transform="translate(182.281571 140.55375) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-2c" d="M 628 4666 
L 1259 4666 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-56" d="M 2834 3397 
L 2834 2853 
Q 2591 2978 2328 3040 
Q 2066 3103 1784 3103 
Q 1356 3103 1142 2972 
Q 928 2841 928 2578 
Q 928 2378 1081 2264 
Q 1234 2150 1697 2047 
L 1894 2003 
Q 2506 1872 2764 1633 
Q 3022 1394 3022 966 
Q 3022 478 2636 193 
Q 2250 -91 1575 -91 
Q 1294 -91 989 -36 
Q 684 19 347 128 
L 347 722 
Q 666 556 975 473 
Q 1284 391 1588 391 
Q 1994 391 2212 530 
Q 2431 669 2431 922 
Q 2431 1156 2273 1281 
Q 2116 1406 1581 1522 
L 1381 1569 
Q 847 1681 609 1914 
Q 372 2147 372 2553 
Q 372 3047 722 3315 
Q 1072 3584 1716 3584 
Q 2034 3584 2315 3537 
Q 2597 3491 2834 3397 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-52" d="M 1959 3097 
Q 1497 3097 1228 2736 
Q 959 2375 959 1747 
Q 959 1119 1226 758 
Q 1494 397 1959 397 
Q 2419 397 2687 759 
Q 2956 1122 2956 1747 
Q 2956 2369 2687 2733 
Q 2419 3097 1959 3097 
z
M 1959 3584 
Q 2709 3584 3137 3096 
Q 3566 2609 3566 1747 
Q 3566 888 3137 398 
Q 2709 -91 1959 -91 
Q 1206 -91 779 398 
Q 353 888 353 1747 
Q 353 2609 779 3096 
Q 1206 3584 1959 3584 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-4f" d="M 603 4863 
L 1178 4863 
L 1178 0 
L 603 0 
L 603 4863 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-44" d="M 2194 1759 
Q 1497 1759 1228 1600 
Q 959 1441 959 1056 
Q 959 750 1161 570 
Q 1363 391 1709 391 
Q 2188 391 2477 730 
Q 2766 1069 2766 1631 
L 2766 1759 
L 2194 1759 
z
M 3341 1997 
L 3341 0 
L 2766 0 
L 2766 531 
Q 2569 213 2275 61 
Q 1981 -91 1556 -91 
Q 1019 -91 701 211 
Q 384 513 384 1019 
Q 384 1609 779 1909 
Q 1175 2209 1959 2209 
L 2766 2209 
L 2766 2266 
Q 2766 2663 2505 2880 
Q 2244 3097 1772 3097 
Q 1472 3097 1187 3025 
Q 903 2953 641 2809 
L 641 3341 
Q 956 3463 1253 3523 
Q 1550 3584 1831 3584 
Q 2591 3584 2966 3190 
Q 3341 2797 3341 1997 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-57" d="M 1172 4494 
L 1172 3500 
L 2356 3500 
L 2356 3053 
L 1172 3053 
L 1172 1153 
Q 1172 725 1289 603 
Q 1406 481 1766 481 
L 2356 481 
L 2356 0 
L 1766 0 
Q 1100 0 847 248 
Q 594 497 594 1153 
L 594 3053 
L 172 3053 
L 172 3500 
L 594 3500 
L 594 4494 
L 1172 4494 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-55" d="M 2631 2963 
Q 2534 3019 2420 3045 
Q 2306 3072 2169 3072 
Q 1681 3072 1420 2755 
Q 1159 2438 1159 1844 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1341 3275 1631 3429 
Q 1922 3584 2338 3584 
Q 2397 3584 2469 3576 
Q 2541 3569 2628 3553 
L 2631 2963 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-2c"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(29.5 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(81.59375 0)"/>
       <use xlink:href="#DejaVuSans-4f" transform="translate(142.78125 0)"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(170.5625 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(231.84375 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(271.046875 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(332.234375 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_4">
     <g id="text_4">
      <!-- Temp. -->
      <g style="fill: #4d535b" transform="translate(246.167813 141.553945) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-37" d="M -19 4666 
L 3928 4666 
L 3928 4134 
L 2272 4134 
L 2272 0 
L 1638 0 
L 1638 4134 
L -19 4134 
L -19 4666 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-48" d="M 3597 1894 
L 3597 1613 
L 953 1613 
Q 991 1019 1311 708 
Q 1631 397 2203 397 
Q 2534 397 2845 478 
Q 3156 559 3463 722 
L 3463 178 
Q 3153 47 2828 -22 
Q 2503 -91 2169 -91 
Q 1331 -91 842 396 
Q 353 884 353 1716 
Q 353 2575 817 3079 
Q 1281 3584 2069 3584 
Q 2775 3584 3186 3129 
Q 3597 2675 3597 1894 
z
M 3022 2063 
Q 3016 2534 2758 2815 
Q 2500 3097 2075 3097 
Q 1594 3097 1305 2825 
Q 1016 2553 972 2059 
L 3022 2063 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-50" d="M 3328 2828 
Q 3544 3216 3844 3400 
Q 4144 3584 4550 3584 
Q 5097 3584 5394 3201 
Q 5691 2819 5691 2113 
L 5691 0 
L 5113 0 
L 5113 2094 
Q 5113 2597 4934 2840 
Q 4756 3084 4391 3084 
Q 3944 3084 3684 2787 
Q 3425 2491 3425 1978 
L 3425 0 
L 2847 0 
L 2847 2094 
Q 2847 2600 2669 2842 
Q 2491 3084 2119 3084 
Q 1678 3084 1418 2786 
Q 1159 2488 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1356 3278 1631 3431 
Q 1906 3584 2284 3584 
Q 2666 3584 2933 3390 
Q 3200 3197 3328 2828 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-53" d="M 1159 525 
L 1159 -1331 
L 581 -1331 
L 581 3500 
L 1159 3500 
L 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
z
M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-37"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(44.09375 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(105.625 0)"/>
       <use xlink:href="#DejaVuSans-53" transform="translate(203.03125 0)"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(266.515625 0)"/>
      </g>
      <!-- sensor -->
      <g style="fill: #4d535b" transform="translate(244.513125 153.555898) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-51" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-56"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(52.09375 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(113.625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(177 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(229.09375 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(290.28125 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_5">
     <g id="text_5">
      <!-- Gate -->
      <g style="fill: #4d535b" transform="translate(309.241554 141.553945) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-2a" d="M 3809 666 
L 3809 1919 
L 2778 1919 
L 2778 2438 
L 4434 2438 
L 4434 434 
Q 4069 175 3628 42 
Q 3188 -91 2688 -91 
Q 1594 -91 976 548 
Q 359 1188 359 2328 
Q 359 3472 976 4111 
Q 1594 4750 2688 4750 
Q 3144 4750 3555 4637 
Q 3966 4525 4313 4306 
L 4313 3634 
Q 3963 3931 3569 4081 
Q 3175 4231 2741 4231 
Q 1884 4231 1454 3753 
Q 1025 3275 1025 2328 
Q 1025 1384 1454 906 
Q 1884 428 2741 428 
Q 3075 428 3337 486 
Q 3600 544 3809 666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-2a"/>
       <use xlink:href="#DejaVuSans-44" transform="translate(77.484375 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(138.765625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(177.96875 0)"/>
      </g>
      <!-- driver -->
      <g style="fill: #4d535b" transform="translate(306.506398 153.55668) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-47" d="M 2906 2969 
L 2906 4863 
L 3481 4863 
L 3481 0 
L 2906 0 
L 2906 525 
Q 2725 213 2448 61 
Q 2172 -91 1784 -91 
Q 1150 -91 751 415 
Q 353 922 353 1747 
Q 353 2572 751 3078 
Q 1150 3584 1784 3584 
Q 2172 3584 2448 3432 
Q 2725 3281 2906 2969 
z
M 947 1747 
Q 947 1113 1208 752 
Q 1469 391 1925 391 
Q 2381 391 2643 752 
Q 2906 1113 2906 1747 
Q 2906 2381 2643 2742 
Q 2381 3103 1925 3103 
Q 1469 3103 1208 2742 
Q 947 2381 947 1747 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-4c" d="M 603 3500 
L 1178 3500 
L 1178 0 
L 603 0 
L 603 3500 
z
M 603 4863 
L 1178 4863 
L 1178 4134 
L 603 4134 
L 603 4863 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-59" d="M 191 3500 
L 800 3500 
L 1894 563 
L 2988 3500 
L 3597 3500 
L 2284 0 
L 1503 0 
L 191 3500 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-47"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(63.484375 0)"/>
       <use xlink:href="#DejaVuSans-4c" transform="translate(104.59375 0)"/>
       <use xlink:href="#DejaVuSans-59" transform="translate(132.375 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(191.5625 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(253.09375 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_6">
     <g id="text_6">
      <!-- Current -->
      <g style="fill: #4d535b" transform="translate(362.571545 141.553945) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-26"/>
       <use xlink:href="#DejaVuSans-58" transform="translate(69.828125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(133.203125 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(172.5625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(211.46875 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(273 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(336.375 0)"/>
      </g>
      <!-- sensor -->
      <g style="fill: #4d535b" transform="translate(364.78092 153.555898) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-56"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(52.09375 0)"/>
       <use xlink:href="#DejaVuSans-51" transform="translate(113.625 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(177 0)"/>
       <use xlink:href="#DejaVuSans-52" transform="translate(229.09375 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(290.28125 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_7">
     <g id="text_7">
      <!-- System -->
      <g style="fill: #4d535b" transform="translate(422.839036 140.552969) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-36" d="M 3425 4513 
L 3425 3897 
Q 3066 4069 2747 4153 
Q 2428 4238 2131 4238 
Q 1616 4238 1336 4038 
Q 1056 3838 1056 3469 
Q 1056 3159 1242 3001 
Q 1428 2844 1947 2747 
L 2328 2669 
Q 3034 2534 3370 2195 
Q 3706 1856 3706 1288 
Q 3706 609 3251 259 
Q 2797 -91 1919 -91 
Q 1588 -91 1214 -16 
Q 841 59 441 206 
L 441 856 
Q 825 641 1194 531 
Q 1563 422 1919 422 
Q 2459 422 2753 634 
Q 3047 847 3047 1241 
Q 3047 1584 2836 1778 
Q 2625 1972 2144 2069 
L 1759 2144 
Q 1053 2284 737 2584 
Q 422 2884 422 3419 
Q 422 4038 858 4394 
Q 1294 4750 2059 4750 
Q 2388 4750 2728 4690 
Q 3069 4631 3425 4513 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-5c" d="M 2059 -325 
Q 1816 -950 1584 -1140 
Q 1353 -1331 966 -1331 
L 506 -1331 
L 506 -850 
L 844 -850 
Q 1081 -850 1212 -737 
Q 1344 -625 1503 -206 
L 1606 56 
L 191 3500 
L 800 3500 
L 1894 763 
L 2988 3500 
L 3597 3500 
L 2059 -325 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-36"/>
       <use xlink:href="#DejaVuSans-5c" transform="translate(63.484375 0)"/>
       <use xlink:href="#DejaVuSans-56" transform="translate(122.671875 0)"/>
       <use xlink:href="#DejaVuSans-57" transform="translate(174.765625 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(213.96875 0)"/>
       <use xlink:href="#DejaVuSans-50" transform="translate(275.5 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="matplotlib.axis_2">
    <g id="ytick_1">
     <g id="text_8">
      <!-- #3 -->
      <g style="fill: #4d535b" transform="translate(27.658437 111.11752) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-6" d="M 3272 2816 
L 2363 2816 
L 2100 1772 
L 3016 1772 
L 3272 2816 
z
M 2803 4594 
L 2478 3297 
L 3391 3297 
L 3719 4594 
L 4219 4594 
L 3897 3297 
L 4872 3297 
L 4872 2816 
L 3775 2816 
L 3519 1772 
L 4513 1772 
L 4513 1294 
L 3397 1294 
L 3072 0 
L 2572 0 
L 2894 1294 
L 1978 1294 
L 1656 0 
L 1153 0 
L 1478 1294 
L 494 1294 
L 494 1772 
L 1594 1772 
L 1856 2816 
L 850 2816 
L 850 3297 
L 1978 3297 
L 2297 4594 
L 2803 4594 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-16" d="M 2597 2516 
Q 3050 2419 3304 2112 
Q 3559 1806 3559 1356 
Q 3559 666 3084 287 
Q 2609 -91 1734 -91 
Q 1441 -91 1130 -33 
Q 819 25 488 141 
L 488 750 
Q 750 597 1062 519 
Q 1375 441 1716 441 
Q 2309 441 2620 675 
Q 2931 909 2931 1356 
Q 2931 1769 2642 2001 
Q 2353 2234 1838 2234 
L 1294 2234 
L 1294 2753 
L 1863 2753 
Q 2328 2753 2575 2939 
Q 2822 3125 2822 3475 
Q 2822 3834 2567 4026 
Q 2313 4219 1838 4219 
Q 1578 4219 1281 4162 
Q 984 4106 628 3988 
L 628 4550 
Q 988 4650 1302 4700 
Q 1616 4750 1894 4750 
Q 2613 4750 3031 4423 
Q 3450 4097 3450 3541 
Q 3450 3153 3228 2886 
Q 3006 2619 2597 2516 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-6"/>
       <use xlink:href="#DejaVuSans-16" transform="translate(83.796875 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_2">
     <g id="text_9">
      <!-- #2 -->
      <g style="fill: #4d535b" transform="translate(27.658437 72.056484) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-15" d="M 1228 531 
L 3431 531 
L 3431 0 
L 469 0 
L 469 531 
Q 828 903 1448 1529 
Q 2069 2156 2228 2338 
Q 2531 2678 2651 2914 
Q 2772 3150 2772 3378 
Q 2772 3750 2511 3984 
Q 2250 4219 1831 4219 
Q 1534 4219 1204 4116 
Q 875 4013 500 3803 
L 500 4441 
Q 881 4594 1212 4672 
Q 1544 4750 1819 4750 
Q 2544 4750 2975 4387 
Q 3406 4025 3406 3419 
Q 3406 3131 3298 2873 
Q 3191 2616 2906 2266 
Q 2828 2175 2409 1742 
Q 1991 1309 1228 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-6"/>
       <use xlink:href="#DejaVuSans-15" transform="translate(83.796875 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_3">
     <g id="text_10">
      <!-- #1 rec. -->
      <g style="fill: #4d535b" transform="translate(5.76 32.995449) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-14" d="M 794 531 
L 1825 531 
L 1825 4091 
L 703 3866 
L 703 4441 
L 1819 4666 
L 2450 4666 
L 2450 531 
L 3481 531 
L 3481 0 
L 794 0 
L 794 531 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-3" transform="scale(0.015625)"/>
        <path id="DejaVuSans-46" d="M 3122 3366 
L 3122 2828 
Q 2878 2963 2633 3030 
Q 2388 3097 2138 3097 
Q 1578 3097 1268 2742 
Q 959 2388 959 1747 
Q 959 1106 1268 751 
Q 1578 397 2138 397 
Q 2388 397 2633 464 
Q 2878 531 3122 666 
L 3122 134 
Q 2881 22 2623 -34 
Q 2366 -91 2075 -91 
Q 1284 -91 818 406 
Q 353 903 353 1747 
Q 353 2603 823 3093 
Q 1294 3584 2113 3584 
Q 2378 3584 2631 3529 
Q 2884 3475 3122 3366 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-6"/>
       <use xlink:href="#DejaVuSans-14" transform="translate(83.796875 0)"/>
       <use xlink:href="#DejaVuSans-3" transform="translate(147.421875 0)"/>
       <use xlink:href="#DejaVuSans-55" transform="translate(179.203125 0)"/>
       <use xlink:href="#DejaVuSans-48" transform="translate(218.109375 0)"/>
       <use xlink:href="#DejaVuSans-46" transform="translate(279.640625 0)"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(334.625 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="PolyCollection_1">
    <path d="M 50.614015 48.727139 
L 50.614015 9.666104 
L 110.747912 9.666104 
L 110.747912 48.727139 
z
" clip-path="url(#p7fa4628400)" style="fill: #d4926d; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 110.747912 48.727139 
L 110.747912 9.666104 
L 170.88181 9.666104 
L 170.88181 48.727139 
z
" clip-path="url(#p7fa4628400)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 170.88181 48.727139 
L 170.88181 9.666104 
L 231.015707 9.666104 
L 231.015707 48.727139 
z
" clip-path="url(#p7fa4628400)" style="fill: #fbeddf; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 231.015707 48.727139 
L 231.015707 9.666104 
L 291.149605 9.666104 
L 291.149605 48.727139 
z
" clip-path="url(#p7fa4628400)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 291.149605 48.727139 
L 291.149605 9.666104 
L 351.283503 9.666104 
L 351.283503 48.727139 
z
" clip-path="url(#p7fa4628400)" style="fill: #e3b497; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 351.283503 48.727139 
L 351.283503 9.666104 
L 411.4174 9.666104 
L 411.4174 48.727139 
z
" clip-path="url(#p7fa4628400)" style="fill: #dea888; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 411.4174 48.727139 
L 411.4174 9.666104 
L 471.551298 9.666104 
L 471.551298 48.727139 
z
" clip-path="url(#p7fa4628400)" style="fill: #cd8259; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 50.614015 87.788174 
L 50.614015 48.727139 
L 110.747912 48.727139 
L 110.747912 87.788174 
z
" clip-path="url(#p7fa4628400)" style="fill: #ce845a; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 110.747912 87.788174 
L 110.747912 48.727139 
L 170.88181 48.727139 
L 170.88181 87.788174 
z
" clip-path="url(#p7fa4628400)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 170.88181 87.788174 
L 170.88181 48.727139 
L 231.015707 48.727139 
L 231.015707 87.788174 
z
" clip-path="url(#p7fa4628400)" style="fill: #fbeddf; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 231.015707 87.788174 
L 231.015707 48.727139 
L 291.149605 48.727139 
L 291.149605 87.788174 
z
" clip-path="url(#p7fa4628400)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 291.149605 87.788174 
L 291.149605 48.727139 
L 351.283503 48.727139 
L 351.283503 87.788174 
z
" clip-path="url(#p7fa4628400)" style="fill: #e3b497; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 351.283503 87.788174 
L 351.283503 48.727139 
L 411.4174 48.727139 
L 411.4174 87.788174 
z
" clip-path="url(#p7fa4628400)" style="fill: #dea888; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 411.4174 87.788174 
L 411.4174 48.727139 
L 471.551298 48.727139 
L 471.551298 87.788174 
z
" clip-path="url(#p7fa4628400)" style="fill: #ca7a4e; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 50.614015 126.849209 
L 50.614015 87.788174 
L 110.747912 87.788174 
L 110.747912 126.849209 
z
" clip-path="url(#p7fa4628400)" style="fill: #b54810; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 110.747912 126.849209 
L 110.747912 87.788174 
L 170.88181 87.788174 
L 170.88181 126.849209 
z
" clip-path="url(#p7fa4628400)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 170.88181 126.849209 
L 170.88181 87.788174 
L 231.015707 87.788174 
L 231.015707 126.849209 
z
" clip-path="url(#p7fa4628400)" style="fill: #fbeddf; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 231.015707 126.849209 
L 231.015707 87.788174 
L 291.149605 87.788174 
L 291.149605 126.849209 
z
" clip-path="url(#p7fa4628400)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 291.149605 126.849209 
L 291.149605 87.788174 
L 351.283503 87.788174 
L 351.283503 126.849209 
z
" clip-path="url(#p7fa4628400)" style="fill: #e3b497; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 351.283503 126.849209 
L 351.283503 87.788174 
L 411.4174 87.788174 
L 411.4174 126.849209 
z
" clip-path="url(#p7fa4628400)" style="fill: #dea888; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 411.4174 126.849209 
L 411.4174 87.788174 
L 471.551298 87.788174 
L 471.551298 126.849209 
z
" clip-path="url(#p7fa4628400)" style="fill: #b4470e; stroke: #ffffff; stroke-width: 2.126945"/>
   </g>
   <g id="text_11">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(136.738845 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_12">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(136.738845 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_13">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(136.738845 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_14">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(196.872743 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_15">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(196.872743 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_16">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(196.872743 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_17">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(257.006641 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_18">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(257.006641 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_19">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(257.006641 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_20">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(317.140538 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_21">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(317.140538 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_22">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(317.140538 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_23">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(377.274436 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_24">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(377.274436 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_25">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(377.274436 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_26">
    <g clip-path="url(#p7fa4628400)">
     <!-- VM -->
     <g style="fill: #ffffff" transform="translate(73.720026 110.599473) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-39" d="M 1831 0 
L 50 4666 
L 709 4666 
L 2188 738 
L 3669 4666 
L 4325 4666 
L 2547 0 
L 1831 0 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-39"/>
      <use xlink:href="#DejaVuSans-30" transform="translate(68.40625 0)"/>
     </g>
    </g>
   </g>
   <g id="text_27">
    <g clip-path="url(#p7fa4628400)">
     <!-- TI -->
     <g style="fill: #ffffff" transform="translate(76.604948 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_28">
    <g clip-path="url(#p7fa4628400)">
     <!-- ND -->
     <g style="fill: #ffffff" transform="translate(73.849401 32.477402) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-31" d="M 628 4666 
L 1478 4666 
L 3547 763 
L 3547 4666 
L 4159 4666 
L 4159 0 
L 3309 0 
L 1241 3903 
L 1241 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-27" d="M 1259 4147 
L 1259 519 
L 2022 519 
Q 2988 519 3436 956 
Q 3884 1394 3884 2338 
Q 3884 3275 3436 3711 
Q 2988 4147 2022 4147 
L 1259 4147 
z
M 628 4666 
L 1925 4666 
Q 3281 4666 3915 4102 
Q 4550 3538 4550 2338 
Q 4550 1131 3912 565 
Q 3275 0 1925 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-31"/>
      <use xlink:href="#DejaVuSans-27" transform="translate(74.8125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_29">
    <g clip-path="url(#p7fa4628400)">
     <!-- 43.1 -->
     <g style="fill: #ffffff" transform="translate(431.464818 110.594551) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-17" d="M 2419 4116 
L 825 1625 
L 2419 1625 
L 2419 4116 
z
M 2253 4666 
L 3047 4666 
L 3047 1625 
L 3713 1625 
L 3713 1100 
L 3047 1100 
L 3047 0 
L 2419 0 
L 2419 1100 
L 313 1100 
L 313 1709 
L 2253 4666 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-17"/>
      <use xlink:href="#DejaVuSans-16" transform="translate(63.625 0)"/>
      <use xlink:href="#DejaVuSans-11" transform="translate(127.25 0)"/>
      <use xlink:href="#DejaVuSans-14" transform="translate(159.03125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_30">
    <g clip-path="url(#p7fa4628400)">
     <!-- 6.88 -->
     <g style="fill: #ffffff" transform="translate(431.464818 71.533516) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-19" d="M 2113 2584 
Q 1688 2584 1439 2293 
Q 1191 2003 1191 1497 
Q 1191 994 1439 701 
Q 1688 409 2113 409 
Q 2538 409 2786 701 
Q 3034 994 3034 1497 
Q 3034 2003 2786 2293 
Q 2538 2584 2113 2584 
z
M 3366 4563 
L 3366 3988 
Q 3128 4100 2886 4159 
Q 2644 4219 2406 4219 
Q 1781 4219 1451 3797 
Q 1122 3375 1075 2522 
Q 1259 2794 1537 2939 
Q 1816 3084 2150 3084 
Q 2853 3084 3261 2657 
Q 3669 2231 3669 1497 
Q 3669 778 3244 343 
Q 2819 -91 2113 -91 
Q 1303 -91 875 529 
Q 447 1150 447 2328 
Q 447 3434 972 4092 
Q 1497 4750 2381 4750 
Q 2619 4750 2861 4703 
Q 3103 4656 3366 4563 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-1b" d="M 2034 2216 
Q 1584 2216 1326 1975 
Q 1069 1734 1069 1313 
Q 1069 891 1326 650 
Q 1584 409 2034 409 
Q 2484 409 2743 651 
Q 3003 894 3003 1313 
Q 3003 1734 2745 1975 
Q 2488 2216 2034 2216 
z
M 1403 2484 
Q 997 2584 770 2862 
Q 544 3141 544 3541 
Q 544 4100 942 4425 
Q 1341 4750 2034 4750 
Q 2731 4750 3128 4425 
Q 3525 4100 3525 3541 
Q 3525 3141 3298 2862 
Q 3072 2584 2669 2484 
Q 3125 2378 3379 2068 
Q 3634 1759 3634 1313 
Q 3634 634 3220 271 
Q 2806 -91 2034 -91 
Q 1263 -91 848 271 
Q 434 634 434 1313 
Q 434 1759 690 2068 
Q 947 2378 1403 2484 
z
M 1172 3481 
Q 1172 3119 1398 2916 
Q 1625 2713 2034 2713 
Q 2441 2713 2670 2916 
Q 2900 3119 2900 3481 
Q 2900 3844 2670 4047 
Q 2441 4250 2034 4250 
Q 1625 4250 1398 4047 
Q 1172 3844 1172 3481 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-19"/>
      <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
      <use xlink:href="#DejaVuSans-1b" transform="translate(95.40625 0)"/>
      <use xlink:href="#DejaVuSans-1b" transform="translate(159.03125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_31">
    <g clip-path="url(#p7fa4628400)">
     <!-- 4.98 -->
     <g style="fill: #ffffff" transform="translate(431.464818 32.47248) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-1c" d="M 703 97 
L 703 672 
Q 941 559 1184 500 
Q 1428 441 1663 441 
Q 2288 441 2617 861 
Q 2947 1281 2994 2138 
Q 2813 1869 2534 1725 
Q 2256 1581 1919 1581 
Q 1219 1581 811 2004 
Q 403 2428 403 3163 
Q 403 3881 828 4315 
Q 1253 4750 1959 4750 
Q 2769 4750 3195 4129 
Q 3622 3509 3622 2328 
Q 3622 1225 3098 567 
Q 2575 -91 1691 -91 
Q 1453 -91 1209 -44 
Q 966 3 703 97 
z
M 1959 2075 
Q 2384 2075 2632 2365 
Q 2881 2656 2881 3163 
Q 2881 3666 2632 3958 
Q 2384 4250 1959 4250 
Q 1534 4250 1286 3958 
Q 1038 3666 1038 3163 
Q 1038 2656 1286 2365 
Q 1534 2075 1959 2075 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-17"/>
      <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
      <use xlink:href="#DejaVuSans-1c" transform="translate(95.40625 0)"/>
      <use xlink:href="#DejaVuSans-1b" transform="translate(159.03125 0)"/>
     </g>
    </g>
   </g>
  </g>
  <g id="patch_4">
   <path d="M 44.600625 130.755312 
L 477.564687 130.755312 
L 477.564687 5.76 
L 44.600625 5.76 
L 44.600625 130.755312 
z
" style="fill: none; stroke: #4d535b; stroke-width: 0.8; stroke-linejoin: miter"/>
  </g>
  <g id="patch_5">
   <path d="M 494.844688 131.758047 
L 570.24 131.758047 
L 570.24 4.757266 
L 494.844688 4.757266 
z
" style="fill: #ffffff"/>
  </g>
  <g id="text_32">
   <!-- FIT per vehicle -->
   <g style="fill: #1a1a1a" transform="translate(495.844687 13.355703) scale(0.1 -0.1)">
    <defs>
     <path id="DejaVuSans-4b" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 4863 
L 1159 4863 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-29"/>
    <use xlink:href="#DejaVuSans-2c" transform="translate(57.515625 0)"/>
    <use xlink:href="#DejaVuSans-37" transform="translate(87.015625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(148.09375 0)"/>
    <use xlink:href="#DejaVuSans-53" transform="translate(179.875 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(243.359375 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(304.890625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(346 0)"/>
    <use xlink:href="#DejaVuSans-59" transform="translate(377.78125 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(436.96875 0)"/>
    <use xlink:href="#DejaVuSans-4b" transform="translate(498.5 0)"/>
    <use xlink:href="#DejaVuSans-4c" transform="translate(561.875 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(589.65625 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(644.640625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(672.421875 0)"/>
   </g>
  </g>
  <g id="text_33">
   <!-- 0.1 -->
   <g style="fill: #1a1a1a" transform="translate(522.684687 126.337098) scale(0.1 -0.1)">
    <defs>
     <path id="DejaVuSans-13" d="M 2034 4250 
Q 1547 4250 1301 3770 
Q 1056 3291 1056 2328 
Q 1056 1369 1301 889 
Q 1547 409 2034 409 
Q 2525 409 2770 889 
Q 3016 1369 3016 2328 
Q 3016 3291 2770 3770 
Q 2525 4250 2034 4250 
z
M 2034 4750 
Q 2819 4750 3233 4129 
Q 3647 3509 3647 2328 
Q 3647 1150 3233 529 
Q 2819 -91 2034 -91 
Q 1250 -91 836 529 
Q 422 1150 422 2328 
Q 422 3509 836 4129 
Q 1250 4750 2034 4750 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-13"/>
    <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
    <use xlink:href="#DejaVuSans-14" transform="translate(95.40625 0)"/>
   </g>
  </g>
  <g id="text_34">
   <!-- 0.32 -->
   <g style="fill: #1a1a1a" transform="translate(522.684687 106.754036) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-13"/>
    <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
    <use xlink:href="#DejaVuSans-16" transform="translate(95.40625 0)"/>
    <use xlink:href="#DejaVuSans-15" transform="translate(159.03125 0)"/>
   </g>
  </g>
  <g id="text_35">
   <!-- 1 -->
   <g style="fill: #1a1a1a" transform="translate(522.684687 87.170974) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-14"/>
   </g>
  </g>
  <g id="text_36">
   <!-- 3.2 -->
   <g style="fill: #1a1a1a" transform="translate(522.684687 67.587911) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-16"/>
    <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
    <use xlink:href="#DejaVuSans-15" transform="translate(95.40625 0)"/>
   </g>
  </g>
  <g id="text_37">
   <!-- 10 -->
   <g style="fill: #1a1a1a" transform="translate(522.684687 48.004849) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-14"/>
    <use xlink:href="#DejaVuSans-13" transform="translate(63.625 0)"/>
   </g>
  </g>
  <g id="text_38">
   <!-- 32 -->
   <g style="fill: #1a1a1a" transform="translate(522.684687 28.421787) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-16"/>
    <use xlink:href="#DejaVuSans-15" transform="translate(63.625 0)"/>
   </g>
  </g>
  <g id="PolyCollection_2">
   <path d="M 495.844688 130.758047 
L 495.844688 121.174714 
L 518.844687 121.174714 
L 518.844687 130.758047 
z
" style="fill: #fdf1e4"/>
   <path d="M 495.844688 121.174714 
L 495.844688 111.59138 
L 518.844687 111.59138 
L 518.844687 121.174714 
z
" style="fill: #f6e2d1"/>
   <path d="M 495.844688 111.59138 
L 495.844688 102.008047 
L 518.844687 102.008047 
L 518.844687 111.59138 
z
" style="fill: #f0d2bd"/>
   <path d="M 495.844688 102.008047 
L 495.844688 92.424714 
L 518.844687 92.424714 
L 518.844687 102.008047 
z
" style="fill: #e9c2a9"/>
   <path d="M 495.844688 92.424714 
L 495.844688 82.84138 
L 518.844687 82.84138 
L 518.844687 92.424714 
z
" style="fill: #e2b396"/>
   <path d="M 495.844688 82.84138 
L 495.844688 73.258047 
L 518.844687 73.258047 
L 518.844687 82.84138 
z
" style="fill: #dca483"/>
   <path d="M 495.844688 73.258047 
L 495.844688 63.674714 
L 518.844687 63.674714 
L 518.844687 73.258047 
z
" style="fill: #d5946f"/>
   <path d="M 495.844688 63.674714 
L 495.844688 54.09138 
L 518.844687 54.09138 
L 518.844687 63.674714 
z
" style="fill: #cf855c"/>
   <path d="M 495.844688 54.09138 
L 495.844688 44.508047 
L 518.844687 44.508047 
L 518.844687 54.09138 
z
" style="fill: #c87649"/>
   <path d="M 495.844688 44.508047 
L 495.844688 34.924714 
L 518.844687 34.924714 
L 518.844687 44.508047 
z
" style="fill: #c16635"/>
   <path d="M 495.844688 34.924714 
L 495.844688 25.34138 
L 518.844687 25.34138 
L 518.844687 34.924714 
z
" style="fill: #bb5621"/>
   <path d="M 495.844688 25.34138 
L 495.844688 15.758047 
L 518.844687 15.758047 
L 518.844687 25.34138 
z
" style="fill: #b4470e"/>
  </g>
  <g id="LineCollection_1">
   <path d="M 495.844688 123.739442 
L 500.444688 123.739442 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 123.739442 
L 518.844687 123.739442 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 495.844688 104.15638 
L 500.444688 104.15638 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 104.15638 
L 518.844687 104.15638 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 495.844688 84.573317 
L 500.444688 84.573317 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 84.573317 
L 518.844687 84.573317 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 495.844688 64.990255 
L 500.444688 64.990255 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 64.990255 
L 518.844687 64.990255 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 495.844688 45.407193 
L 500.444688 45.407193 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 45.407193 
L 518.844687 45.407193 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 495.844688 25.824131 
L 500.444688 25.824131 
" style="fill: none; stroke: #cccccc"/>
   <path d="M 514.244688 25.824131 
L 518.844687 25.824131 
" style="fill: none; stroke: #cccccc"/>
  </g>
 </g>
 <defs>
  <clipPath id="p7fa4628400">
   <rect x="44.600625" y="5.76" width="432.964063" height="124.995312"/>
  </clipPath>
 </defs>
</svg>
`,fi=`<?xml version="1.0" encoding="utf-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="576pt" height="316.8pt" viewBox="0 0 576 316.8" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:date>2026-12-04T14:33:26.401862</dc:date>
    <dc:format>image/svg+xml</dc:format>
    <dc:creator>
     <cc:Agent>
      <dc:title>Matplotlib v3.11.2, https://matplotlib.org/</dc:title>
     </cc:Agent>
    </dc:creator>
   </cc:Work>
  </rdf:RDF>
 </metadata>
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="figure_1">
  <g id="patch_1">
   <path d="M 0 316.8 
L 576 316.8 
L 576 0 
L 0 0 
z
" style="fill: #ffffff"/>
  </g>
  <g id="patch_2">
   <path d="M 0 316.8 
L 576 316.8 
L 576 0 
L 0 0 
z
" style="fill: #ffffff; stroke: #ffffff; stroke-linejoin: miter"/>
  </g>
  <g id="axes_1">
   <g id="patch_3">
    <path d="M 75.186484 279.329141 
L 570.24 279.329141 
L 570.24 40.88 
L 75.186484 40.88 
z
" style="fill: #ffffff"/>
   </g>
   <g id="matplotlib.axis_1">
    <g id="xtick_1">
     <g id="line2d_1">
      <path d="M 86.353105 279.329141 
L 86.353105 40.88 
" clip-path="url(#pa0974b207e)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_2">
      <path d="M 86.353105 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="maf922b1f11" d="M 0 0 
L 0 2.75 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#maf922b1f11" x="86.353105" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_1">
      <!-- 0.99900 -->
      <g style="fill: #4d535b" transform="translate(65.676543 291.876797) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-13" d="M 2034 4250 
Q 1547 4250 1301 3770 
Q 1056 3291 1056 2328 
Q 1056 1369 1301 889 
Q 1547 409 2034 409 
Q 2525 409 2770 889 
Q 3016 1369 3016 2328 
Q 3016 3291 2770 3770 
Q 2525 4250 2034 4250 
z
M 2034 4750 
Q 2819 4750 3233 4129 
Q 3647 3509 3647 2328 
Q 3647 1150 3233 529 
Q 2819 -91 2034 -91 
Q 1250 -91 836 529 
Q 422 1150 422 2328 
Q 422 3509 836 4129 
Q 1250 4750 2034 4750 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-1c" d="M 703 97 
L 703 672 
Q 941 559 1184 500 
Q 1428 441 1663 441 
Q 2288 441 2617 861 
Q 2947 1281 2994 2138 
Q 2813 1869 2534 1725 
Q 2256 1581 1919 1581 
Q 1219 1581 811 2004 
Q 403 2428 403 3163 
Q 403 3881 828 4315 
Q 1253 4750 1959 4750 
Q 2769 4750 3195 4129 
Q 3622 3509 3622 2328 
Q 3622 1225 3098 567 
Q 2575 -91 1691 -91 
Q 1453 -91 1209 -44 
Q 966 3 703 97 
z
M 1959 2075 
Q 2384 2075 2632 2365 
Q 2881 2656 2881 3163 
Q 2881 3666 2632 3958 
Q 2384 4250 1959 4250 
Q 1534 4250 1286 3958 
Q 1038 3666 1038 3163 
Q 1038 2656 1286 2365 
Q 1534 2075 1959 2075 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-13"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(159.03125 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(222.65625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_2">
     <g id="line2d_3">
      <path d="M 182.737622 279.329141 
L 182.737622 40.88 
" clip-path="url(#pa0974b207e)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_4">
      <path d="M 182.737622 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#maf922b1f11" x="182.737622" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_2">
      <!-- 0.99925 -->
      <g style="fill: #4d535b" transform="translate(162.061059 291.876797) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-15" d="M 1228 531 
L 3431 531 
L 3431 0 
L 469 0 
L 469 531 
Q 828 903 1448 1529 
Q 2069 2156 2228 2338 
Q 2531 2678 2651 2914 
Q 2772 3150 2772 3378 
Q 2772 3750 2511 3984 
Q 2250 4219 1831 4219 
Q 1534 4219 1204 4116 
Q 875 4013 500 3803 
L 500 4441 
Q 881 4594 1212 4672 
Q 1544 4750 1819 4750 
Q 2544 4750 2975 4387 
Q 3406 4025 3406 3419 
Q 3406 3131 3298 2873 
Q 3191 2616 2906 2266 
Q 2828 2175 2409 1742 
Q 1991 1309 1228 531 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-18" d="M 691 4666 
L 3169 4666 
L 3169 4134 
L 1269 4134 
L 1269 2991 
Q 1406 3038 1543 3061 
Q 1681 3084 1819 3084 
Q 2600 3084 3056 2656 
Q 3513 2228 3513 1497 
Q 3513 744 3044 326 
Q 2575 -91 1722 -91 
Q 1428 -91 1123 -41 
Q 819 9 494 109 
L 494 744 
Q 775 591 1075 516 
Q 1375 441 1709 441 
Q 2250 441 2565 725 
Q 2881 1009 2881 1497 
Q 2881 1984 2565 2268 
Q 2250 2553 1709 2553 
Q 1456 2553 1204 2497 
Q 953 2441 691 2322 
L 691 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-13"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(159.03125 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(222.65625 0)"/>
       <use xlink:href="#DejaVuSans-15" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-18" transform="translate(349.90625 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_3">
     <g id="line2d_5">
      <path d="M 279.122138 279.329141 
L 279.122138 40.88 
" clip-path="url(#pa0974b207e)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_6">
      <path d="M 279.122138 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#maf922b1f11" x="279.122138" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_3">
      <!-- 0.99950 -->
      <g style="fill: #4d535b" transform="translate(258.445576 291.876797) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-13"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(159.03125 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(222.65625 0)"/>
       <use xlink:href="#DejaVuSans-18" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_4">
     <g id="line2d_7">
      <path d="M 375.506655 279.329141 
L 375.506655 40.88 
" clip-path="url(#pa0974b207e)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_8">
      <path d="M 375.506655 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#maf922b1f11" x="375.506655" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_4">
      <!-- 0.99975 -->
      <g style="fill: #4d535b" transform="translate(354.830092 291.876797) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-1a" d="M 525 4666 
L 3525 4666 
L 3525 4397 
L 1831 0 
L 1172 0 
L 2766 4134 
L 525 4134 
L 525 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-13"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(159.03125 0)"/>
       <use xlink:href="#DejaVuSans-1c" transform="translate(222.65625 0)"/>
       <use xlink:href="#DejaVuSans-1a" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-18" transform="translate(349.90625 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_5">
     <g id="line2d_9">
      <path d="M 471.891172 279.329141 
L 471.891172 40.88 
" clip-path="url(#pa0974b207e)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_10">
      <path d="M 471.891172 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#maf922b1f11" x="471.891172" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_5">
      <!-- 1.00000 -->
      <g style="fill: #4d535b" transform="translate(451.214609 291.876797) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-14" d="M 794 531 
L 1825 531 
L 1825 4091 
L 703 3866 
L 703 4441 
L 1819 4666 
L 2450 4666 
L 2450 531 
L 3481 531 
L 3481 0 
L 794 0 
L 794 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-14"/>
       <use xlink:href="#DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(95.40625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(159.03125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(222.65625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
      </g>
     </g>
    </g>
    <g id="xtick_6">
     <g id="line2d_11">
      <path d="M 134.545363 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m36cfa68d97" d="M 0 0 
L 0 1.375 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#m36cfa68d97" x="134.545363" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_7">
     <g id="line2d_12">
      <path d="M 230.92988 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m36cfa68d97" x="230.92988" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_8">
     <g id="line2d_13">
      <path d="M 327.314397 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m36cfa68d97" x="327.314397" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_9">
     <g id="line2d_14">
      <path d="M 423.698913 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m36cfa68d97" x="423.698913" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
   </g>
   <g id="matplotlib.axis_2">
    <g id="ytick_1">
     <g id="line2d_15">
      <path d="M 75.186484 217.172094 
L 570.24 217.172094 
" clip-path="url(#pa0974b207e)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_16">
      <path d="M 75.186484 217.172094 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m245572a5d9" d="M 0 0 
L -2.75 0 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#m245572a5d9" x="75.186484" y="217.172094" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_6">
      <!-- $100,000 -->
      <g style="fill: #4d535b" transform="translate(22.520859 220.971313) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-7" d="M 2163 -941 
L 1850 -941 
L 1847 0 
Q 1519 6 1191 76 
Q 863 147 531 288 
L 531 850 
Q 850 650 1176 548 
Q 1503 447 1850 444 
L 1850 1869 
Q 1159 1981 845 2250 
Q 531 2519 531 2988 
Q 531 3497 872 3790 
Q 1213 4084 1850 4128 
L 1850 4863 
L 2163 4863 
L 2163 4138 
Q 2453 4125 2725 4076 
Q 2997 4028 3256 3944 
L 3256 3397 
Q 2997 3528 2723 3600 
Q 2450 3672 2163 3684 
L 2163 2350 
Q 2872 2241 3206 1959 
Q 3541 1678 3541 1191 
Q 3541 663 3186 358 
Q 2831 53 2163 6 
L 2163 -941 
z
M 1850 2406 
L 1850 3688 
Q 1488 3647 1297 3481 
Q 1106 3316 1106 3041 
Q 1106 2772 1282 2622 
Q 1459 2472 1850 2406 
z
M 2163 1806 
L 2163 453 
Q 2559 506 2761 678 
Q 2963 850 2963 1131 
Q 2963 1406 2770 1568 
Q 2578 1731 2163 1806 
z
" transform="scale(0.015625)"/>
        <path id="DejaVuSans-f" d="M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-7"/>
       <use xlink:href="#DejaVuSans-14" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(127.25 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(190.875 0)"/>
       <use xlink:href="#DejaVuSans-f" transform="translate(254.5 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(413.53125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_2">
     <g id="line2d_17">
      <path d="M 75.186484 97.83638 
L 570.24 97.83638 
" clip-path="url(#pa0974b207e)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_18">
      <path d="M 75.186484 97.83638 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m245572a5d9" x="75.186484" y="97.83638" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_7">
      <!-- $300,000 -->
      <g style="fill: #4d535b" transform="translate(22.520859 101.635599) scale(0.1 -0.1)">
       <defs>
        <path id="DejaVuSans-16" d="M 2597 2516 
Q 3050 2419 3304 2112 
Q 3559 1806 3559 1356 
Q 3559 666 3084 287 
Q 2609 -91 1734 -91 
Q 1441 -91 1130 -33 
Q 819 25 488 141 
L 488 750 
Q 750 597 1062 519 
Q 1375 441 1716 441 
Q 2309 441 2620 675 
Q 2931 909 2931 1356 
Q 2931 1769 2642 2001 
Q 2353 2234 1838 2234 
L 1294 2234 
L 1294 2753 
L 1863 2753 
Q 2328 2753 2575 2939 
Q 2822 3125 2822 3475 
Q 2822 3834 2567 4026 
Q 2313 4219 1838 4219 
Q 1578 4219 1281 4162 
Q 984 4106 628 3988 
L 628 4550 
Q 988 4650 1302 4700 
Q 1616 4750 1894 4750 
Q 2613 4750 3031 4423 
Q 3450 4097 3450 3541 
Q 3450 3153 3228 2886 
Q 3006 2619 2597 2516 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#DejaVuSans-7"/>
       <use xlink:href="#DejaVuSans-16" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(127.25 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(190.875 0)"/>
       <use xlink:href="#DejaVuSans-f" transform="translate(254.5 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(413.53125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_3">
     <g id="line2d_19">
      <path d="M 75.186484 42.348433 
L 570.24 42.348433 
" clip-path="url(#pa0974b207e)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_20">
      <path d="M 75.186484 42.348433 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m245572a5d9" x="75.186484" y="42.348433" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_8">
      <!-- $500,000 -->
      <g style="fill: #4d535b" transform="translate(22.520859 46.147651) scale(0.1 -0.1)">
       <use xlink:href="#DejaVuSans-7"/>
       <use xlink:href="#DejaVuSans-18" transform="translate(63.625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(127.25 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(190.875 0)"/>
       <use xlink:href="#DejaVuSans-f" transform="translate(254.5 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(286.28125 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(349.90625 0)"/>
       <use xlink:href="#DejaVuSans-13" transform="translate(413.53125 0)"/>
      </g>
     </g>
    </g>
    <g id="ytick_4">
     <g id="line2d_21">
      <path d="M 75.186484 270.666883 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m594b267478" d="M 0 0 
L -1.375 0 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="270.666883" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_5">
     <g id="line2d_22">
      <path d="M 75.186484 261.215355 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="261.215355" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_6">
     <g id="line2d_23">
      <path d="M 75.186484 252.520793 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="252.520793" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_7">
     <g id="line2d_24">
      <path d="M 75.186484 244.470885 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="244.470885" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_8">
     <g id="line2d_25">
      <path d="M 75.186484 236.9766 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="236.9766" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_9">
     <g id="line2d_26">
      <path d="M 75.186484 229.966164 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="229.966164" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_10">
     <g id="line2d_27">
      <path d="M 75.186484 223.380872 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="223.380872" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_11">
     <g id="line2d_28">
      <path d="M 75.186484 195.374431 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="195.374431" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_12">
     <g id="line2d_29">
      <path d="M 75.186484 177.22834 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="177.22834" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_13">
     <g id="line2d_30">
      <path d="M 75.186484 161.684147 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="161.684147" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_14">
     <g id="line2d_31">
      <path d="M 75.186484 148.08842 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="148.08842" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_15">
     <g id="line2d_32">
      <path d="M 75.186484 136.006641 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="136.006641" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_16">
     <g id="line2d_33">
      <path d="M 75.186484 125.13517 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="125.13517" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_17">
     <g id="line2d_34">
      <path d="M 75.186484 115.253448 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="115.253448" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_18">
     <g id="line2d_35">
      <path d="M 75.186484 106.1962 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="106.1962" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_19">
     <g id="line2d_36">
      <path d="M 75.186484 90.074218 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="90.074218" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_20">
     <g id="line2d_37">
      <path d="M 75.186484 82.829931 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="82.829931" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_21">
     <g id="line2d_38">
      <path d="M 75.186484 76.038717 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="76.038717" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_22">
     <g id="line2d_39">
      <path d="M 75.186484 69.647223 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="69.647223" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_23">
     <g id="line2d_40">
      <path d="M 75.186484 63.611001 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="63.611001" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_24">
     <g id="line2d_41">
      <path d="M 75.186484 57.892626 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="57.892626" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_25">
     <g id="line2d_42">
      <path d="M 75.186484 52.460291 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="52.460291" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_26">
     <g id="line2d_43">
      <path d="M 75.186484 47.28674 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m594b267478" x="75.186484" y="47.28674" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
   </g>
   <g id="LineCollection_1">
    <path d="M 86.353105 279.329141 
L 86.353105 40.88 
" clip-path="url(#pa0974b207e)" style="fill: none; stroke-dasharray: 3.934848,1.701556; stroke-dashoffset: 0; stroke: #c00000; stroke-width: 1.063472"/>
   </g>
   <g id="PathCollection_1">
    <path d="M 446.355577 271.592338 
C 447.178182 271.592338 447.967207 271.265513 448.548877 270.683843 
C 449.130547 270.102173 449.457371 269.313149 449.457371 268.490543 
C 449.457371 267.667938 449.130547 266.878913 448.548877 266.297244 
C 447.967207 265.715574 447.178182 265.388749 446.355577 265.388749 
C 445.532972 265.388749 444.743947 265.715574 444.162277 266.297244 
C 443.580607 266.878913 443.253783 267.667938 443.253783 268.490543 
C 443.253783 269.313149 443.580607 270.102173 444.162277 270.683843 
C 444.743947 271.265513 445.532972 271.592338 446.355577 271.592338 
z
" clip-path="url(#pa0974b207e)" style="fill: #1e7b34; fill-opacity: 0.54902; stroke: #1e7b34; stroke-opacity: 0.54902; stroke-width: 0.886227"/>
    <path d="M 438.418917 267.835845 
C 439.241522 267.835845 440.030547 267.50902 440.612217 266.92735 
C 441.193887 266.34568 441.520711 265.556656 441.520711 264.73405 
C 441.520711 263.911445 441.193887 263.122421 440.612217 262.540751 
C 440.030547 261.959081 439.241522 261.632256 438.418917 261.632256 
C 437.596312 261.632256 436.807287 261.959081 436.225617 262.540751 
C 435.643947 263.122421 435.317123 263.911445 435.317123 264.73405 
C 435.317123 265.556656 435.643947 266.34568 436.225617 266.92735 
C 436.807287 267.50902 437.596312 267.835845 438.418917 267.835845 
z
" clip-path="url(#pa0974b207e)" style="fill: #1e7b34; fill-opacity: 0.54902; stroke: #1e7b34; stroke-opacity: 0.54902; stroke-width: 0.886227"/>
    <path d="M 242.718635 54.820392 
C 243.541241 54.820392 244.330265 54.493567 244.911935 53.911897 
C 245.493605 53.330227 245.820429 52.541203 245.820429 51.718597 
C 245.820429 50.895992 245.493605 50.106967 244.911935 49.525298 
C 244.330265 48.943628 243.541241 48.616803 242.718635 48.616803 
C 241.89603 48.616803 241.107005 48.943628 240.525335 49.525298 
C 239.943665 50.106967 239.616841 50.895992 239.616841 51.718597 
C 239.616841 52.541203 239.943665 53.330227 240.525335 53.911897 
C 241.107005 54.493567 241.89603 54.820392 242.718635 54.820392 
z
" clip-path="url(#pa0974b207e)" style="fill: #1e7b34; fill-opacity: 0.54902; stroke: #1e7b34; stroke-opacity: 0.54902; stroke-width: 0.886227"/>
   </g>
   <g id="line2d_44">
    <path d="M 446.355577 268.490543 
" clip-path="url(#pa0974b207e)" style="fill: none; stroke: #1a1a1a; stroke-width: 1.595208; stroke-linejoin: miter"/>
   </g>
   <g id="PathCollection_2">
    <defs>
     <path id="m97825eb4f3" d="M 0 2.570058 
C 0.681587 2.570058 1.33535 2.299261 1.817305 1.817305 
C 2.299261 1.33535 2.570058 0.681587 2.570058 0 
C 2.570058 -0.681587 2.299261 -1.33535 1.817305 -1.817305 
C 1.33535 -2.299261 0.681587 -2.570058 0 -2.570058 
C -0.681587 -2.570058 -1.33535 -2.299261 -1.817305 -1.817305 
C -2.299261 -1.33535 -2.570058 -0.681587 -2.570058 0 
C -2.570058 0.681587 -2.299261 1.33535 -1.817305 1.817305 
C -1.33535 2.299261 -0.681587 2.570058 0 2.570058 
z
" style="stroke: #1a1a1a; stroke-width: 0.886227"/>
    </defs>
    <g clip-path="url(#pa0974b207e)">
     <use xlink:href="#m97825eb4f3" x="446.355577" y="268.490543" style="fill: #1a1a1a; stroke: #1a1a1a; stroke-width: 0.886227"/>
    </g>
   </g>
   <g id="text_9">
    <g clip-path="url(#pa0974b207e)">
     <!-- no recall likely -->
     <g style="fill: #4d535b" transform="translate(458.573793 269.079497) scale(0.09 -0.09)">
      <defs>
       <path id="DejaVuSans-51" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-52" d="M 1959 3097 
Q 1497 3097 1228 2736 
Q 959 2375 959 1747 
Q 959 1119 1226 758 
Q 1494 397 1959 397 
Q 2419 397 2687 759 
Q 2956 1122 2956 1747 
Q 2956 2369 2687 2733 
Q 2419 3097 1959 3097 
z
M 1959 3584 
Q 2709 3584 3137 3096 
Q 3566 2609 3566 1747 
Q 3566 888 3137 398 
Q 2709 -91 1959 -91 
Q 1206 -91 779 398 
Q 353 888 353 1747 
Q 353 2609 779 3096 
Q 1206 3584 1959 3584 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-3" transform="scale(0.015625)"/>
       <path id="DejaVuSans-55" d="M 2631 2963 
Q 2534 3019 2420 3045 
Q 2306 3072 2169 3072 
Q 1681 3072 1420 2755 
Q 1159 2438 1159 1844 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1341 3275 1631 3429 
Q 1922 3584 2338 3584 
Q 2397 3584 2469 3576 
Q 2541 3569 2628 3553 
L 2631 2963 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-48" d="M 3597 1894 
L 3597 1613 
L 953 1613 
Q 991 1019 1311 708 
Q 1631 397 2203 397 
Q 2534 397 2845 478 
Q 3156 559 3463 722 
L 3463 178 
Q 3153 47 2828 -22 
Q 2503 -91 2169 -91 
Q 1331 -91 842 396 
Q 353 884 353 1716 
Q 353 2575 817 3079 
Q 1281 3584 2069 3584 
Q 2775 3584 3186 3129 
Q 3597 2675 3597 1894 
z
M 3022 2063 
Q 3016 2534 2758 2815 
Q 2500 3097 2075 3097 
Q 1594 3097 1305 2825 
Q 1016 2553 972 2059 
L 3022 2063 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-46" d="M 3122 3366 
L 3122 2828 
Q 2878 2963 2633 3030 
Q 2388 3097 2138 3097 
Q 1578 3097 1268 2742 
Q 959 2388 959 1747 
Q 959 1106 1268 751 
Q 1578 397 2138 397 
Q 2388 397 2633 464 
Q 2878 531 3122 666 
L 3122 134 
Q 2881 22 2623 -34 
Q 2366 -91 2075 -91 
Q 1284 -91 818 406 
Q 353 903 353 1747 
Q 353 2603 823 3093 
Q 1294 3584 2113 3584 
Q 2378 3584 2631 3529 
Q 2884 3475 3122 3366 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-44" d="M 2194 1759 
Q 1497 1759 1228 1600 
Q 959 1441 959 1056 
Q 959 750 1161 570 
Q 1363 391 1709 391 
Q 2188 391 2477 730 
Q 2766 1069 2766 1631 
L 2766 1759 
L 2194 1759 
z
M 3341 1997 
L 3341 0 
L 2766 0 
L 2766 531 
Q 2569 213 2275 61 
Q 1981 -91 1556 -91 
Q 1019 -91 701 211 
Q 384 513 384 1019 
Q 384 1609 779 1909 
Q 1175 2209 1959 2209 
L 2766 2209 
L 2766 2266 
Q 2766 2663 2505 2880 
Q 2244 3097 1772 3097 
Q 1472 3097 1187 3025 
Q 903 2953 641 2809 
L 641 3341 
Q 956 3463 1253 3523 
Q 1550 3584 1831 3584 
Q 2591 3584 2966 3190 
Q 3341 2797 3341 1997 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-4f" d="M 603 4863 
L 1178 4863 
L 1178 0 
L 603 0 
L 603 4863 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-4c" d="M 603 3500 
L 1178 3500 
L 1178 0 
L 603 0 
L 603 3500 
z
M 603 4863 
L 1178 4863 
L 1178 4134 
L 603 4134 
L 603 4863 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-4e" d="M 581 4863 
L 1159 4863 
L 1159 1991 
L 2875 3500 
L 3609 3500 
L 1753 1863 
L 3688 0 
L 2938 0 
L 1159 1709 
L 1159 0 
L 581 0 
L 581 4863 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-5c" d="M 2059 -325 
Q 1816 -950 1584 -1140 
Q 1353 -1331 966 -1331 
L 506 -1331 
L 506 -850 
L 844 -850 
Q 1081 -850 1212 -737 
Q 1344 -625 1503 -206 
L 1606 56 
L 191 3500 
L 800 3500 
L 1894 763 
L 2988 3500 
L 3597 3500 
L 2059 -325 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-51"/>
      <use xlink:href="#DejaVuSans-52" transform="translate(63.375 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(124.5625 0)"/>
      <use xlink:href="#DejaVuSans-55" transform="translate(156.34375 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(195.25 0)"/>
      <use xlink:href="#DejaVuSans-46" transform="translate(256.78125 0)"/>
      <use xlink:href="#DejaVuSans-44" transform="translate(311.765625 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(373.046875 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(400.828125 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(428.609375 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(460.390625 0)"/>
      <use xlink:href="#DejaVuSans-4c" transform="translate(488.171875 0)"/>
      <use xlink:href="#DejaVuSans-4e" transform="translate(515.953125 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(570.296875 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(631.828125 0)"/>
      <use xlink:href="#DejaVuSans-5c" transform="translate(659.609375 0)"/>
     </g>
    </g>
   </g>
   <g id="text_10">
    <g clip-path="url(#pa0974b207e)">
     <!-- 1 recall likely -->
     <g style="fill: #4d535b" transform="translate(458.573793 54.202035) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-14"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(63.625 0)"/>
      <use xlink:href="#DejaVuSans-55" transform="translate(95.40625 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(134.3125 0)"/>
      <use xlink:href="#DejaVuSans-46" transform="translate(195.84375 0)"/>
      <use xlink:href="#DejaVuSans-44" transform="translate(250.828125 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(312.109375 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(339.890625 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(367.671875 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(399.453125 0)"/>
      <use xlink:href="#DejaVuSans-4c" transform="translate(427.234375 0)"/>
      <use xlink:href="#DejaVuSans-4e" transform="translate(455.015625 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(509.359375 0)"/>
      <use xlink:href="#DejaVuSans-4f" transform="translate(570.890625 0)"/>
      <use xlink:href="#DejaVuSans-5c" transform="translate(598.671875 0)"/>
     </g>
    </g>
   </g>
   <g id="PathCollection_3">
    <defs>
     <path id="m416fbc3cdd" d="M 0 -8.419156 
L -1.890218 -2.601662 
L -8.007093 -2.601662 
L -3.058437 0.993747 
L -4.948656 6.81124 
L -0 3.215831 
L 4.948656 6.81124 
L 3.058437 0.993747 
L 8.007093 -2.601662 
L 1.890218 -2.601662 
z
" style="stroke: #0072bd; stroke-width: 0.886227"/>
    </defs>
    <g clip-path="url(#pa0974b207e)">
     <use xlink:href="#m416fbc3cdd" x="446.355577" y="268.490543" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    </g>
   </g>
   <g id="text_11">
    <g clip-path="url(#pa0974b207e)">
     <!-- recommended    -->
     <g style="fill: #0072bd" transform="translate(364.338389 272.218668) scale(0.1 -0.1)">
      <defs>
       <path id="DejaVuSans-50" d="M 3328 2828 
Q 3544 3216 3844 3400 
Q 4144 3584 4550 3584 
Q 5097 3584 5394 3201 
Q 5691 2819 5691 2113 
L 5691 0 
L 5113 0 
L 5113 2094 
Q 5113 2597 4934 2840 
Q 4756 3084 4391 3084 
Q 3944 3084 3684 2787 
Q 3425 2491 3425 1978 
L 3425 0 
L 2847 0 
L 2847 2094 
Q 2847 2600 2669 2842 
Q 2491 3084 2119 3084 
Q 1678 3084 1418 2786 
Q 1159 2488 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1356 3278 1631 3431 
Q 1906 3584 2284 3584 
Q 2666 3584 2933 3390 
Q 3200 3197 3328 2828 
z
" transform="scale(0.015625)"/>
       <path id="DejaVuSans-47" d="M 2906 2969 
L 2906 4863 
L 3481 4863 
L 3481 0 
L 2906 0 
L 2906 525 
Q 2725 213 2448 61 
Q 2172 -91 1784 -91 
Q 1150 -91 751 415 
Q 353 922 353 1747 
Q 353 2572 751 3078 
Q 1150 3584 1784 3584 
Q 2172 3584 2448 3432 
Q 2725 3281 2906 2969 
z
M 947 1747 
Q 947 1113 1208 752 
Q 1469 391 1925 391 
Q 2381 391 2643 752 
Q 2906 1113 2906 1747 
Q 2906 2381 2643 2742 
Q 2381 3103 1925 3103 
Q 1469 3103 1208 2742 
Q 947 2381 947 1747 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#DejaVuSans-55"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(38.90625 0)"/>
      <use xlink:href="#DejaVuSans-46" transform="translate(100.4375 0)"/>
      <use xlink:href="#DejaVuSans-52" transform="translate(155.421875 0)"/>
      <use xlink:href="#DejaVuSans-50" transform="translate(216.609375 0)"/>
      <use xlink:href="#DejaVuSans-50" transform="translate(314.015625 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(411.421875 0)"/>
      <use xlink:href="#DejaVuSans-51" transform="translate(472.953125 0)"/>
      <use xlink:href="#DejaVuSans-47" transform="translate(536.328125 0)"/>
      <use xlink:href="#DejaVuSans-48" transform="translate(599.8125 0)"/>
      <use xlink:href="#DejaVuSans-47" transform="translate(661.34375 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(724.828125 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(756.609375 0)"/>
      <use xlink:href="#DejaVuSans-3" transform="translate(788.390625 0)"/>
     </g>
    </g>
   </g>
  </g>
  <g id="patch_4">
   <path d="M 75.186484 279.329141 
L 570.24 279.329141 
L 570.24 40.88 
L 75.186484 40.88 
L 75.186484 279.329141 
z
" style="fill: none; stroke: #4d535b; stroke-width: 0.8; stroke-linejoin: miter"/>
  </g>
  <g id="text_12">
   <!-- System R, 95% lower bound -->
   <g style="fill: #1a1a1a" transform="translate(245.060977 308.397422) scale(0.11 -0.11)">
    <defs>
     <path id="DejaVuSans-36" d="M 3425 4513 
L 3425 3897 
Q 3066 4069 2747 4153 
Q 2428 4238 2131 4238 
Q 1616 4238 1336 4038 
Q 1056 3838 1056 3469 
Q 1056 3159 1242 3001 
Q 1428 2844 1947 2747 
L 2328 2669 
Q 3034 2534 3370 2195 
Q 3706 1856 3706 1288 
Q 3706 609 3251 259 
Q 2797 -91 1919 -91 
Q 1588 -91 1214 -16 
Q 841 59 441 206 
L 441 856 
Q 825 641 1194 531 
Q 1563 422 1919 422 
Q 2459 422 2753 634 
Q 3047 847 3047 1241 
Q 3047 1584 2836 1778 
Q 2625 1972 2144 2069 
L 1759 2144 
Q 1053 2284 737 2584 
Q 422 2884 422 3419 
Q 422 4038 858 4394 
Q 1294 4750 2059 4750 
Q 2388 4750 2728 4690 
Q 3069 4631 3425 4513 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-56" d="M 2834 3397 
L 2834 2853 
Q 2591 2978 2328 3040 
Q 2066 3103 1784 3103 
Q 1356 3103 1142 2972 
Q 928 2841 928 2578 
Q 928 2378 1081 2264 
Q 1234 2150 1697 2047 
L 1894 2003 
Q 2506 1872 2764 1633 
Q 3022 1394 3022 966 
Q 3022 478 2636 193 
Q 2250 -91 1575 -91 
Q 1294 -91 989 -36 
Q 684 19 347 128 
L 347 722 
Q 666 556 975 473 
Q 1284 391 1588 391 
Q 1994 391 2212 530 
Q 2431 669 2431 922 
Q 2431 1156 2273 1281 
Q 2116 1406 1581 1522 
L 1381 1569 
Q 847 1681 609 1914 
Q 372 2147 372 2553 
Q 372 3047 722 3315 
Q 1072 3584 1716 3584 
Q 2034 3584 2315 3537 
Q 2597 3491 2834 3397 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-57" d="M 1172 4494 
L 1172 3500 
L 2356 3500 
L 2356 3053 
L 1172 3053 
L 1172 1153 
Q 1172 725 1289 603 
Q 1406 481 1766 481 
L 2356 481 
L 2356 0 
L 1766 0 
Q 1100 0 847 248 
Q 594 497 594 1153 
L 594 3053 
L 172 3053 
L 172 3500 
L 594 3500 
L 594 4494 
L 1172 4494 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-35" d="M 2841 2188 
Q 3044 2119 3236 1894 
Q 3428 1669 3622 1275 
L 4263 0 
L 3584 0 
L 2988 1197 
Q 2756 1666 2539 1819 
Q 2322 1972 1947 1972 
L 1259 1972 
L 1259 0 
L 628 0 
L 628 4666 
L 2053 4666 
Q 2853 4666 3247 4331 
Q 3641 3997 3641 3322 
Q 3641 2881 3436 2590 
Q 3231 2300 2841 2188 
z
M 1259 4147 
L 1259 2491 
L 2053 2491 
Q 2509 2491 2742 2702 
Q 2975 2913 2975 3322 
Q 2975 3731 2742 3939 
Q 2509 4147 2053 4147 
L 1259 4147 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-8" d="M 4653 2053 
Q 4381 2053 4226 1822 
Q 4072 1591 4072 1178 
Q 4072 772 4226 539 
Q 4381 306 4653 306 
Q 4919 306 5073 539 
Q 5228 772 5228 1178 
Q 5228 1588 5073 1820 
Q 4919 2053 4653 2053 
z
M 4653 2450 
Q 5147 2450 5437 2106 
Q 5728 1763 5728 1178 
Q 5728 594 5436 251 
Q 5144 -91 4653 -91 
Q 4153 -91 3862 251 
Q 3572 594 3572 1178 
Q 3572 1766 3864 2108 
Q 4156 2450 4653 2450 
z
M 1428 4353 
Q 1159 4353 1004 4120 
Q 850 3888 850 3481 
Q 850 3069 1003 2837 
Q 1156 2606 1428 2606 
Q 1700 2606 1854 2837 
Q 2009 3069 2009 3481 
Q 2009 3884 1853 4118 
Q 1697 4353 1428 4353 
z
M 4250 4750 
L 4750 4750 
L 1831 -91 
L 1331 -91 
L 4250 4750 
z
M 1428 4750 
Q 1922 4750 2215 4408 
Q 2509 4066 2509 3481 
Q 2509 2891 2217 2550 
Q 1925 2209 1428 2209 
Q 931 2209 642 2551 
Q 353 2894 353 3481 
Q 353 4063 643 4406 
Q 934 4750 1428 4750 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-5a" d="M 269 3500 
L 844 3500 
L 1563 769 
L 2278 3500 
L 2956 3500 
L 3675 769 
L 4391 3500 
L 4966 3500 
L 4050 0 
L 3372 0 
L 2619 2869 
L 1863 0 
L 1184 0 
L 269 3500 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-45" d="M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
M 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
L 1159 0 
L 581 0 
L 581 4863 
L 1159 4863 
L 1159 2969 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-36"/>
    <use xlink:href="#DejaVuSans-5c" transform="translate(63.484375 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(122.671875 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(174.765625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(213.96875 0)"/>
    <use xlink:href="#DejaVuSans-50" transform="translate(275.5 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(372.90625 0)"/>
    <use xlink:href="#DejaVuSans-35" transform="translate(404.6875 0)"/>
    <use xlink:href="#DejaVuSans-f" transform="translate(474.171875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(505.953125 0)"/>
    <use xlink:href="#DejaVuSans-1c" transform="translate(537.734375 0)"/>
    <use xlink:href="#DejaVuSans-18" transform="translate(601.359375 0)"/>
    <use xlink:href="#DejaVuSans-8" transform="translate(664.984375 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(760 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(791.78125 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(819.5625 0)"/>
    <use xlink:href="#DejaVuSans-5a" transform="translate(880.75 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(962.53125 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(1024.0625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1065.171875 0)"/>
    <use xlink:href="#DejaVuSans-45" transform="translate(1096.953125 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(1160.4375 0)"/>
    <use xlink:href="#DejaVuSans-58" transform="translate(1221.625 0)"/>
    <use xlink:href="#DejaVuSans-51" transform="translate(1285 0)"/>
    <use xlink:href="#DejaVuSans-47" transform="translate(1348.375 0)"/>
   </g>
  </g>
  <g id="text_13">
   <!-- Total cost per 1,000 vehicles (log scale) -->
   <g style="fill: #1a1a1a" transform="translate(14.118281 269.033789) rotate(-90) scale(0.11 -0.11)">
    <defs>
     <path id="DejaVuSans-37" d="M -19 4666 
L 3928 4666 
L 3928 4134 
L 2272 4134 
L 2272 0 
L 1638 0 
L 1638 4134 
L -19 4134 
L -19 4666 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-53" d="M 1159 525 
L 1159 -1331 
L 581 -1331 
L 581 3500 
L 1159 3500 
L 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
z
M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-59" d="M 191 3500 
L 800 3500 
L 1894 563 
L 2988 3500 
L 3597 3500 
L 2284 0 
L 1503 0 
L 191 3500 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-4b" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 4863 
L 1159 4863 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-b" d="M 1984 4856 
Q 1566 4138 1362 3434 
Q 1159 2731 1159 2009 
Q 1159 1288 1364 580 
Q 1569 -128 1984 -844 
L 1484 -844 
Q 1016 -109 783 600 
Q 550 1309 550 2009 
Q 550 2706 781 3412 
Q 1013 4119 1484 4856 
L 1984 4856 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-4a" d="M 2906 1791 
Q 2906 2416 2648 2759 
Q 2391 3103 1925 3103 
Q 1463 3103 1205 2759 
Q 947 2416 947 1791 
Q 947 1169 1205 825 
Q 1463 481 1925 481 
Q 2391 481 2648 825 
Q 2906 1169 2906 1791 
z
M 3481 434 
Q 3481 -459 3084 -895 
Q 2688 -1331 1869 -1331 
Q 1566 -1331 1297 -1286 
Q 1028 -1241 775 -1147 
L 775 -588 
Q 1028 -725 1275 -790 
Q 1522 -856 1778 -856 
Q 2344 -856 2625 -561 
Q 2906 -266 2906 331 
L 2906 616 
Q 2728 306 2450 153 
Q 2172 0 1784 0 
Q 1141 0 747 490 
Q 353 981 353 1791 
Q 353 2603 747 3093 
Q 1141 3584 1784 3584 
Q 2172 3584 2450 3431 
Q 2728 3278 2906 2969 
L 2906 3500 
L 3481 3500 
L 3481 434 
z
" transform="scale(0.015625)"/>
     <path id="DejaVuSans-c" d="M 513 4856 
L 1013 4856 
Q 1481 4119 1714 3412 
Q 1947 2706 1947 2009 
Q 1947 1309 1714 600 
Q 1481 -109 1013 -844 
L 513 -844 
Q 928 -128 1133 580 
Q 1338 1288 1338 2009 
Q 1338 2731 1133 3434 
Q 928 4138 513 4856 
z
" transform="scale(0.015625)"/>
    </defs>
    <use xlink:href="#DejaVuSans-37"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(44.09375 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(105.28125 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(144.484375 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(205.765625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(233.546875 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(265.328125 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(320.3125 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(381.5 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(433.59375 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(472.796875 0)"/>
    <use xlink:href="#DejaVuSans-53" transform="translate(504.578125 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(568.0625 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(629.59375 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(670.703125 0)"/>
    <use xlink:href="#DejaVuSans-14" transform="translate(702.484375 0)"/>
    <use xlink:href="#DejaVuSans-f" transform="translate(766.109375 0)"/>
    <use xlink:href="#DejaVuSans-13" transform="translate(797.890625 0)"/>
    <use xlink:href="#DejaVuSans-13" transform="translate(861.515625 0)"/>
    <use xlink:href="#DejaVuSans-13" transform="translate(925.140625 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(988.765625 0)"/>
    <use xlink:href="#DejaVuSans-59" transform="translate(1020.546875 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(1079.734375 0)"/>
    <use xlink:href="#DejaVuSans-4b" transform="translate(1141.265625 0)"/>
    <use xlink:href="#DejaVuSans-4c" transform="translate(1204.640625 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(1232.421875 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(1287.40625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(1315.1875 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(1376.71875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1428.8125 0)"/>
    <use xlink:href="#DejaVuSans-b" transform="translate(1460.59375 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(1499.609375 0)"/>
    <use xlink:href="#DejaVuSans-52" transform="translate(1527.390625 0)"/>
    <use xlink:href="#DejaVuSans-4a" transform="translate(1588.578125 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(1652.0625 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(1683.84375 0)"/>
    <use xlink:href="#DejaVuSans-46" transform="translate(1735.9375 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(1790.921875 0)"/>
    <use xlink:href="#DejaVuSans-4f" transform="translate(1852.203125 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(1879.984375 0)"/>
    <use xlink:href="#DejaVuSans-c" transform="translate(1941.515625 0)"/>
   </g>
  </g>
  <g id="patch_5">
   <path d="M 279.492773 23.6 
L 365.933711 23.6 
L 365.933711 5.76 
L 279.492773 5.76 
z
" style="fill: #ffffff"/>
  </g>
  <g id="patch_6">
   <path d="M 280.492773 22.6 
L 296.332773 22.6 
L 296.332773 6.76 
L 280.492773 6.76 
z
" clip-path="url(#p7ce15531dc)" style="fill: #ffffff"/>
  </g>
  <g id="line2d_45">
   <path d="M 288.412773 14.68 
" clip-path="url(#p7ce15531dc)" style="fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square"/>
   <defs>
    <path id="mcd2661546d" d="M 0 3.101794 
C 0.822605 3.101794 1.61163 2.77497 2.1933 2.1933 
C 2.77497 1.61163 3.101794 0.822605 3.101794 0 
C 3.101794 -0.822605 2.77497 -1.61163 2.1933 -2.1933 
C 1.61163 -2.77497 0.822605 -3.101794 0 -3.101794 
C -0.822605 -3.101794 -1.61163 -2.77497 -2.1933 -2.1933 
C -2.77497 -1.61163 -3.101794 -0.822605 -3.101794 0 
C -3.101794 0.822605 -2.77497 1.61163 -2.1933 2.1933 
C -1.61163 2.77497 -0.822605 3.101794 0 3.101794 
z
" style="stroke: #1e7b34; stroke-width: 0.886227"/>
   </defs>
   <g clip-path="url(#p7ce15531dc)">
    <use xlink:href="#mcd2661546d" x="288.412773" y="14.68" style="fill: #1e7b34; stroke: #1e7b34; stroke-width: 0.886227"/>
   </g>
  </g>
  <g id="text_14">
   <!-- meets target -->
   <g style="fill: #1a1a1a" transform="translate(300.172773 17.278047) scale(0.1 -0.1)">
    <use xlink:href="#DejaVuSans-50"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(97.40625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(158.9375 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(220.46875 0)"/>
    <use xlink:href="#DejaVuSans-56" transform="translate(259.671875 0)"/>
    <use xlink:href="#DejaVuSans-3" transform="translate(311.765625 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(343.546875 0)"/>
    <use xlink:href="#DejaVuSans-44" transform="translate(382.75 0)"/>
    <use xlink:href="#DejaVuSans-55" transform="translate(444.03125 0)"/>
    <use xlink:href="#DejaVuSans-4a" transform="translate(483.390625 0)"/>
    <use xlink:href="#DejaVuSans-48" transform="translate(546.875 0)"/>
    <use xlink:href="#DejaVuSans-57" transform="translate(608.40625 0)"/>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="pa0974b207e">
   <rect x="75.186484" y="40.88" width="495.053516" height="238.449141"/>
  </clipPath>
  <clipPath id="p7ce15531dc">
   <path d="M 280.492773 22.6 
L 280.492773 6.76 
L 296.332773 6.76 
L 296.332773 22.6 
"/>
  </clipPath>
 </defs>
</svg>
`,di={theme:ii,rates_svg:ui,heatmap_svg:oi,cost_svg:fi},$t={},nt=($t==null?void 0:$t.VITE_MOCK)==="1",t0=($t==null?void 0:$t.VITE_API_URL)??"",r0=".venv/Scripts/python -m uvicorn dashboard.api.app:app --port 8000",ci=u=>t0?`${t0.replace(/\/$/,"")}${u}`:u.replace(/^\//,"");async function Er(u,d){const o=await fetch(ci(u),d===void 0?void 0:{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});if(!o.ok){let _=`${o.status} ${o.statusText}`,x=!1;try{const D=await o.json();Array.isArray(D.detail)?_=D.detail.map(E=>{var z;return`${(z=E.loc)==null?void 0:z.slice(1).join(".")}: ${E.msg}`}).join("; "):D.detail&&(_=String(D.detail)),x=D.detail!=null}catch{}const V=new Error(_);throw V.serverFault=x&&o.status>=500,V}return o.json()}const hi=()=>nt?Promise.resolve(v3):Er("/api/library"),mi=()=>nt?Promise.resolve(w3):Er("/api/examples");function pi(u,d){return nt?Promise.resolve(ei):Er("/api/preview",{part:u,system:d})}function gi(u){return nt?Promise.resolve(R3):Er("/api/evaluate",u)}function ki(u,d){return nt?Promise.resolve(d==="light"?di:li):Er("/api/figures",{...u,theme:d})}const h0="taser-ev-dashboard-v1",a0=["op_temp_c","test_temp_c","sample_size","failures","test_hours","unit_price_usd","qty_per_vehicle","hours_powered","ea_ev"];function Wa(){return{slot:"",manufacturer:"",arrangement:"series",values:{},error:null}}const m0=.999;function Ha(u={mission_hours:2920}){return{system:{...u,target_r:m0},arrangement:{},parts:[],draft:Wa(),editingId:null,nextId:1}}const s0=(u,d)=>`${u}|${d.trim().toLowerCase()}`;function xi(u){const d=u.draft;if(!d.slot)return"Choose a component.";if(!d.manufacturer.trim())return"Enter the manufacturer.";if(u.parts.find(x=>x.id!==u.editingId&&s0(x.slot,x.manufacturer)===s0(d.slot,d.manufacturer)))return`${d.manufacturer.trim()} is already entered for ${d.slot}.`;const _=d.values;return _.failures>_.sample_size?"Failures cannot exceed the devices tested.":null}function _i(u,d){switch(d.type){case"setSystem":return d.key==="target_r"?u:{...u,system:{...u.system,[d.key]:d.value}};case"selectSlot":{const o=[...u.parts].reverse().find(x=>x.slot===d.slot),_=Object.fromEntries(a0.map(x=>[x,d.prefill[x]]));return o&&(_.op_temp_c=o.op_temp_c,_.hours_powered=o.hours_powered),{...u,editingId:null,draft:{slot:d.slot,manufacturer:o?"":d.prefill.manufacturer??"",arrangement:u.arrangement[d.slot]??"series",values:_,error:null}}}case"setDraft":return{...u,draft:{...u.draft,[d.key]:d.value,error:null}};case"setValue":{const o={...u.draft.values,[d.key]:d.value};return d.key==="sample_size"&&o.failures>o.sample_size&&(o.failures=o.sample_size),{...u,draft:{...u.draft,values:o,error:null}}}case"submit":{const o=xi(u);if(o)return{...u,draft:{...u.draft,error:o}};const _=u.draft,x={slot:_.slot,manufacturer:_.manufacturer.trim(),..._.values},V={...u.arrangement,[_.slot]:_.arrangement};if(u.editingId!=null){const D=u.parts.map(E=>E.id===u.editingId?{...E,...x,id:E.id}:E);return{...u,parts:D,arrangement:V,editingId:null,draft:Wa()}}return{...u,parts:[...u.parts,{...x,id:u.nextId}],arrangement:V,nextId:u.nextId+1,draft:{..._,manufacturer:"",error:null}}}case"edit":{const o=u.parts.find(x=>x.id===d.id);if(!o)return u;const _=Object.fromEntries(a0.map(x=>[x,o[x]]));return{...u,editingId:o.id,draft:{slot:o.slot,manufacturer:o.manufacturer,arrangement:u.arrangement[o.slot]??"series",values:_,error:null}}}case"cancelEdit":return{...u,editingId:null,draft:Wa()};case"remove":{const o=u.parts.filter(x=>x.id!==d.id),_=Object.fromEntries(Object.entries(u.arrangement).filter(([x])=>o.some(V=>V.slot===x)));return{...u,parts:o,arrangement:_,editingId:u.editingId===d.id?null:u.editingId}}case"setArrangement":return{...u,arrangement:{...u.arrangement,[d.slot]:d.value},draft:u.draft.slot===d.slot?{...u.draft,arrangement:d.value}:u.draft};case"loadExample":{const o=d.example.parts.map((_,x)=>({..._,id:x+1}));return{...Ha(d.example.system),arrangement:{...d.example.arrangement},parts:o,nextId:o.length+1}}case"clear":return Ha(u.system);default:throw new Error(`unknown action ${d.type}`)}}function yi(u){const d=Object.fromEntries(Object.entries(u.arrangement).filter(([o])=>u.parts.some(_=>_.slot===o)));return{system:{...u.system},slots:d,parts:u.parts.map(({id:o,..._})=>_)}}function Qi(u=globalThis.localStorage){try{const d=JSON.parse((u==null?void 0:u.getItem(h0))??"null");return d&&Array.isArray(d.parts)?{...Ha(),...d,system:{...d.system,target_r:m0},draft:Wa(),editingId:null}:null}catch{return null}}function Li(u,d=globalThis.localStorage){const{draft:o,editingId:_,...x}=u;d==null||d.setItem(h0,JSON.stringify(x))}function Si({system:u,knobs:d,dispatch:o}){const _=S=>T=>o({type:"setSystem",key:S,value:T}),x=d.mission_hours,V=S=>Number(S).toLocaleString("en-US"),[D,E]=nn.useState(V(u.mission_hours));nn.useEffect(()=>E(V(u.mission_hours)),[u.mission_hours]);const z=()=>{const S=Number(String(D).replace(/[,\s]/g,""));Number.isFinite(S)&&S>=x.min&&S<=x.max?_("mission_hours")(S):E(V(u.mission_hours))};return i.jsxs("section",{className:"panel system system-bar","aria-labelledby":"system-h",children:[i.jsx("h2",{id:"system-h",children:"System"}),i.jsxs("label",{className:"inline",children:["Mission hours",i.jsx("input",{className:"num",inputMode:"decimal",value:D,onChange:S=>E(S.target.value),onBlur:z,"aria-label":"Mission hours",onKeyDown:S=>{S.key==="Enter"&&S.currentTarget.blur()}}),"h"]}),i.jsxs("details",{className:"advanced",children:[i.jsx("summary",{children:"Fleet and repair cost"}),i.jsxs("div",{className:"adv-row",children:[i.jsxs("label",{className:"inline",children:["Vehicles",i.jsx("input",{className:"num",type:"number",min:"1",step:"1",value:u.fleet_size??1e3,onChange:S=>{const T=Number(S.target.value);T>0&&_("fleet_size")(T)}})]}),i.jsxs("label",{className:"inline",children:["Cost of one repair, $",i.jsx("input",{className:"num",type:"number",min:"0",step:"0.01",placeholder:"520",value:u.replacement_cost??"",onChange:S=>{const T=S.target.value;T===""?_("replacement_cost")(null):Number(T)>=0&&_("replacement_cost")(Number(T))}})]})]}),i.jsx("p",{className:"hint",children:"Costs are per this many vehicles (default 1,000). A warranty failure costs one field repair, $520 unless you enter a cost here (1.5 h dealer labour + a $300 module)."})]})]})}const Ka=(u,d,o)=>Math.min(o,Math.max(d,u));function p0(u,{min:d,max:o,log:_}){const x=Ka(u,d,o);return _?(Math.log10(x)-Math.log10(d))/(Math.log10(o)-Math.log10(d)):(x-d)/(o-d)}function g0(u,{min:d,max:o,log:_}){const x=Ka(u,0,1);return _?10**(Math.log10(d)+x*(Math.log10(o)-Math.log10(d))):d+x*(o-d)}function Ot(u,{min:d,max:o,step:_=1,log:x}){if(!Number.isFinite(u))return d;let V=u;if(x&&V>0){const E=10**(Math.floor(Math.log10(V))-2);V=Math.round(V/E)*E}V=Math.round(V/_)*_;const D=Math.max(0,-Math.floor(Math.log10(_)+1e-9));return Ka(Number(V.toFixed(D)),d,o)}function Cr(u,d,o,_=!1){if(d.log){const x=p0(u,d)+o*(_?.1:.01),V=Ot(g0(x,d),d);return V===u?Ot(u+o*d.step,d):V}return Ot(u+o*d.step*(_?10:1),d)}const ji=u=>-135+270*Ka(u,0,1),Tr=u=>typeof u=="number"&&Number.isFinite(u);function Bn(u){if(!Tr(u))return"–";if(u>=1)return"1";const d=Math.floor(-Math.log10(1-u)),o=Math.min(9,Math.max(4,d+2));return u.toFixed(o).startsWith("1")?"> 0.999999999":u.toFixed(o)}function qn(u,d=3){if(!Tr(u))return"–";if(u===0)return"0";const o=Math.abs(u);if(o>=1e9||o<1e-4)return u.toExponential(d-1);const _=Math.max(0,d-1-Math.floor(Math.log10(o)));return u.toLocaleString("en-US",{minimumFractionDigits:_,maximumFractionDigits:_})}const Ee=u=>Tr(u)?Math.round(u).toLocaleString("en-US"):"–";function zr(u){if(!Tr(u))return"–";const d=Math.abs(u)<100?2:0;return(u<0?"−$":"$")+Math.abs(u).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d})}const et=(u,d,o=qn)=>`[${o(u)}, ${o(d)}]`;function l0(u,d){return Tr(u)?d==="$"?zr(u):d==="eV"?u.toFixed(2):Number.isInteger(u)?Ee(u):qn(u,4):"–"}const Ze=30,Ga=40,Ft=(u,d=Ze)=>{const o=(u-90)*Math.PI/180;return[Ga+d*Math.cos(o),Ga+d*Math.sin(o)]};function i0(u,d){if(d-u<.01)return"";const[o,_]=Ft(u),[x,V]=Ft(d);return`M ${o} ${_} A ${Ze} ${Ze} 0 ${d-u>180?1:0} 1 ${x} ${V}`}function G1({spec:u,value:d,onChange:o,warn:_,small:x}){const V=nn.useId(),D=nn.useRef(null),E=nn.useRef(null),z=nn.useRef(!1),[S,T]=nn.useState(String(d??"")),[H,w]=nn.useState(!1),F=Number.isFinite(d)?d:u.min,q=p0(F,u);nn.useEffect(()=>{H||T(String(d??""))},[d,H]),nn.useEffect(()=>{const K=D.current,sn=$=>{$.preventDefault(),o(Cr(F,u,$.deltaY<0?1:-1,!1))};return K.addEventListener("wheel",sn,{passive:!1}),()=>K.removeEventListener("wheel",sn)},[F,u,o]);const Y=K=>{K.currentTarget.setPointerCapture(K.pointerId),E.current={y:K.clientY,norm:q}},B=K=>{if(!E.current)return;const sn=K.shiftKey?1e3:200,$=E.current.norm+(E.current.y-K.clientY)/sn,fn=Ot(g0($,u),u);fn!==F&&o(fn)},I=()=>{E.current=null},xn=K=>{const sn=K.key;let $=null;sn==="ArrowUp"||sn==="ArrowRight"?$=Cr(F,u,1,K.shiftKey):sn==="ArrowDown"||sn==="ArrowLeft"?$=Cr(F,u,-1,K.shiftKey):sn==="PageUp"?$=Cr(F,u,1,!0):sn==="PageDown"?$=Cr(F,u,-1,!0):sn==="Home"?$=u.min:sn==="End"&&($=u.max),$!==null&&(K.preventDefault(),o(Ot($,u)))},Qn=()=>{if(w(!1),z.current){z.current=!1,T(String(d??""));return}const K=Number(String(S).replace(/[,$\s]/g,""));Number.isFinite(K)?o(Ot(K,u)):T(String(d??""))},on=ji(q),[Vn,Ln]=Ft(on,Ze-9),[zn,bn]=Ft(on,Ze-20);return i.jsxs("div",{className:`knob ${x?"knob-small":""} ${_?"warn":""}`,children:[i.jsx("div",{ref:D,className:"knob-dial",role:"slider",tabIndex:0,"aria-labelledby":`${V}-label`,"aria-valuemin":u.min,"aria-valuemax":u.max,"aria-valuenow":F,"aria-valuetext":`${l0(F,u.unit)} ${u.unit}`.trim(),onPointerDown:Y,onPointerMove:B,onPointerUp:I,onPointerCancel:I,onKeyDown:xn,onDoubleClick:()=>{w(!0),setTimeout(()=>{var K;return(K=document.getElementById(`${V}-box`))==null?void 0:K.select()},0)},children:i.jsxs("svg",{viewBox:"0 0 80 80","aria-hidden":"true",children:[[...Array(11)].map((K,sn)=>{const $=-135+27*sn,[fn,hn]=Ft($,Ze+5),[Zn,se]=Ft($,Ze+(sn%5===0?9:7));return i.jsx("line",{x1:fn,y1:hn,x2:Zn,y2:se,className:"tick"},sn)}),i.jsx("path",{d:i0(-135,135),className:"track"}),i.jsx("path",{d:i0(-135,on),className:"value"}),i.jsx("circle",{cx:Ga,cy:Ga,r:Ze-6,className:"cap"}),i.jsx("line",{x1:zn,y1:bn,x2:Vn,y2:Ln,className:"pointer"})]})}),i.jsx("label",{id:`${V}-label`,htmlFor:`${V}-box`,className:"knob-label",children:u.label}),i.jsxs("div",{className:"knob-readout",children:[u.unit==="$"&&i.jsx("span",{className:"unit",children:"$"}),i.jsx("input",{id:`${V}-box`,className:"num",inputMode:"decimal",value:H?S:u.unit==="$"?F.toFixed(2):l0(F,u.unit),onFocus:()=>{w(!0),T(String(d??""))},onChange:K=>T(K.target.value),onBlur:Qn,onKeyDown:K=>{K.key==="Enter"&&K.currentTarget.blur(),K.key==="Escape"&&(z.current=!0,K.currentTarget.blur())}}),u.unit&&u.unit!=="$"&&i.jsx("span",{className:"unit",children:u.unit})]}),_&&i.jsx("div",{className:"knob-warn",role:"note",children:_})]})}const Di=["op_temp_c","test_temp_c","sample_size","failures","test_hours","unit_price_usd","qty_per_vehicle"];function vi({library:u,missionHours:d,draft:o,editing:_,preview:x,mock:V,dispatch:D}){const E=w=>{var F;return(F=u.slots.find(q=>q.slot===w))==null?void 0:F.prefill},z=w=>F=>D({type:"setValue",key:w,value:F}),S=u.knobs,T=o.values,H=w=>w==="failures"?{...S.failures,max:Math.max(0,Math.min(S.failures.max,T.sample_size??0))}:S[w];return i.jsxs("section",{className:"panel part-form","aria-labelledby":"part-h",children:[i.jsx("h2",{id:"part-h",children:_?"Edit part":"Add a part"}),i.jsxs("div",{className:"form-row",children:[i.jsxs("label",{className:"field",children:[i.jsx("span",{className:"field-label",children:"Component"}),i.jsxs("select",{value:o.slot,disabled:_,onChange:w=>w.target.value&&D({type:"selectSlot",slot:w.target.value,prefill:E(w.target.value)}),children:[i.jsx("option",{value:"",children:"Choose…"}),u.slots.map(w=>i.jsx("option",{value:w.slot,children:w.slot},w.slot))]})]}),i.jsxs("label",{className:"field",children:[i.jsx("span",{className:"field-label",children:"Manufacturer"}),i.jsx("input",{type:"text",value:o.manufacturer,placeholder:"e.g. Supplier B",disabled:!o.slot,onChange:w=>D({type:"setDraft",key:"manufacturer",value:w.target.value}),onKeyDown:w=>{w.key==="Enter"&&D({type:"submit"})}})]})]}),o.slot&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"field",children:[i.jsx("span",{className:"field-label",id:"arr-label",children:"Connected in the system"}),i.jsx("div",{className:"segmented",role:"radiogroup","aria-labelledby":"arr-label",children:["series","parallel"].map(w=>i.jsx("button",{type:"button",role:"radio","aria-checked":o.arrangement===w,className:o.arrangement===w?"on":"",onClick:()=>D({type:"setDraft",key:"arrangement",value:w}),children:w},w))}),i.jsxs("span",{className:"hint",children:["Applies to every manufacturer of ",o.slot,"."]})]}),i.jsxs("div",{className:"knob-grid",children:[Di.map(w=>i.jsx(G1,{spec:H(w),value:T[w],onChange:z(w)},w)),i.jsxs("div",{className:"knob-with-note",children:[i.jsx(G1,{spec:S.hours_powered,value:T.hours_powered??d,onChange:z("hours_powered")}),T.hours_powered==null?i.jsx("span",{className:"hint",children:"same as the mission"}):i.jsx("button",{type:"button",className:"link",onClick:()=>z("hours_powered")(null),children:"same as the mission"})]})]}),i.jsxs("details",{className:"advanced",children:[i.jsx("summary",{children:"Advanced"}),i.jsx("div",{className:"knob-grid",children:i.jsx(G1,{spec:S.ea_ev,value:T.ea_ev,onChange:z("ea_ev")})}),i.jsx("p",{className:"hint",children:"Activation energy 0.7 eV is what every report in our data assumes."})]}),i.jsx(Vi,{preview:x,mock:V}),o.error&&i.jsx("p",{className:"error",role:"alert",children:o.error}),i.jsxs("div",{className:"actions",children:[i.jsx("button",{type:"button",className:"primary",onClick:()=>D({type:"submit"}),children:_?"Save changes":"Submit to system"}),_&&i.jsx("button",{type:"button",onClick:()=>D({type:"cancelEdit"}),children:"Cancel"})]})]})]})}function Vi({preview:u,mock:d}){return u?u.status==="excluded"?i.jsxs("div",{className:"preview bad",role:"status",children:[i.jsx("strong",{children:"Can't be used:"})," ",u.reasons]}):i.jsxs("div",{className:`preview ${u.meets_target_at_confidence?"ok":"bad"}`,role:"status","aria-live":"polite",children:[d&&i.jsx("span",{className:"tag",children:"sample numbers"}),i.jsxs("div",{children:[i.jsxs("span",{className:"k",children:["Failure rate at ",qn(u.op_temp_c)," °C"]}),i.jsxs("span",{className:"num",children:[qn(u.fit_estimate)," FIT"]}),i.jsxs("span",{className:"num dim",children:["95% CI ",et(u.fit_lower,u.fit_upper)]})]}),i.jsxs("div",{children:[i.jsx("span",{className:"k",children:"R, 95% lower bound"}),i.jsx("span",{className:"num",children:Bn(u.r_mission_lower_bound)}),i.jsx("span",{className:`badge ${u.meets_target_at_confidence?"ok":"bad"}`,children:u.meets_target_at_confidence?"Meets target alone":"Below target alone"})]}),u.reasons&&i.jsxs("div",{className:"warn-text",children:["! ",u.reasons]})]}):null}function wi({slots:u,parts:d,arrangement:o,results:_,dispatch:x}){const V=Object.fromEntries(((_==null?void 0:_.parts)??[]).map(z=>[z.name,z])),D=Object.fromEntries(((_==null?void 0:_.input_report)??[]).map(z=>[z.name,z])),E=u.filter(z=>d.some(S=>S.slot===z));return E.length?i.jsxs("section",{className:"panel parts","aria-labelledby":"parts-h",children:[i.jsxs("h2",{id:"parts-h",children:["Parts in the system ",i.jsx("span",{className:"count",children:d.length})]}),E.map(z=>{const S=o[z]??"series",T=d.filter(F=>F.slot===z),H=T.map(F=>{var q;return(q=D[`${F.manufacturer} [${F.slot}]`])==null?void 0:q.status}),w=H.includes("excluded")?"excluded":H.includes("used with warning")?"note":null;return i.jsxs("details",{className:"slot-group",children:[i.jsxs("summary",{className:"slot-head",children:[i.jsxs("span",{className:"slot-name",children:[z," ",i.jsxs("span",{className:"dim part-count",children:[T.length," part",T.length===1?"":"s"]}),w&&i.jsxs("span",{className:w==="excluded"?"error-text":"warn-text",children:[" ! ",w]})]}),i.jsx("button",{type:"button",className:`chip ${S}`,title:"Switch how this component is connected",onClick:F=>{F.preventDefault(),x({type:"setArrangement",slot:z,value:S==="series"?"parallel":"series"})},children:S})]}),i.jsx("ul",{children:T.map(F=>{const q=`${F.manufacturer} [${F.slot}]`,Y=V[q],B=D[q];return i.jsxs("li",{className:(B==null?void 0:B.status)==="excluded"?"excluded":"",children:[i.jsxs("div",{className:"part-main",children:[i.jsx("strong",{children:F.manufacturer}),i.jsxs("span",{className:"num dim",children:[qn(F.op_temp_c)," °C · ",Ee(F.sample_size)," dev · ",Ee(F.failures)," f · ",Ee(F.test_hours)," h @ ",qn(F.test_temp_c)," °C"]})]}),Y&&i.jsxs("div",{className:"part-result",children:[Y.evidence==="report FIT"?i.jsxs("span",{className:"num",title:"Test data incomplete: the report's published FIT, converted to this part's operating temperature",children:[qn(Y.fit_estimate)," FIT ",i.jsx("span",{className:"dim",children:"from published FIT"})]}):i.jsxs("span",{className:"num",title:"Estimated from this part's own test data at its operating temperature",children:["est. ",qn(Y.fit_estimate)," FIT"]}),(B==null?void 0:B.status)==="used with warning"&&i.jsx("span",{className:"warn-text note-mark",tabIndex:0,title:B.reasons,"aria-label":`Input-check note: ${B.reasons}`,children:"! note"})]}),(B==null?void 0:B.status)==="excluded"&&i.jsxs("div",{className:"error",children:["✕ excluded: ",B.reasons]}),i.jsxs("div",{className:"row-actions",children:[i.jsx("button",{type:"button",onClick:()=>x({type:"edit",id:F.id}),children:"Edit"}),i.jsx("button",{type:"button",onClick:()=>x({type:"remove",id:F.id}),"aria-label":`Remove ${F.manufacturer} from ${z}`,children:"Remove"})]})]},F.id)})})]},z)})]}):i.jsxs("section",{className:"panel parts","aria-labelledby":"parts-h",children:[i.jsx("h2",{id:"parts-h",children:"Parts in the system"}),i.jsx("p",{className:"empty",children:"No parts yet. Choose a component above, check its knobs and submit."})]})}const Mi=[{name:"Janset Erdenbil",field:"Chemical Engineering",program:"M.Eng.",photo:"janset-erdenbil.jpg"},{name:"Alpomer Tolga Aksit",field:"Chemical Engineering",program:"M.S.",photo:"alpomer-tolga-aksit.jpg"},{name:"Luis Luna",field:"Mechanical Engineering",program:"M.Eng.",photo:"luis-luna.jpg"}];function Ci(){return i.jsxs("section",{className:"about","aria-labelledby":"about-problem",children:[i.jsx("h3",{id:"about-problem",children:"What is the problem?"}),i.jsx("p",{children:"Each supplier reports reliability in its own way. They test at different temperatures, use different confidence levels, and sometimes the published failure rate doesn't match their own test data. Datasheets can't be compared directly, and choosing on price alone can mean paying much more later in warranty repairs or a recall."}),i.jsx("h3",{children:"How do we solve it?"}),i.jsxs("ol",{children:[i.jsxs("li",{children:[i.jsx("strong",{children:"Start from the raw test data."})," Published failure rates are not used. Each part is recalculated from its high-temperature life test: devices tested (n), test hours (t) and failures (r)."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Bring the test to real conditions."})," The test runs hot to speed up failures. An acceleration factor (AF, Ea = 0.7 eV) converts the test hours into equivalent hours at the part's operating temperature."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Calculate the failure rate."})," λ = r / (n · t · AF), with a 95% confidence interval from the chi-square distribution. This is reported as FIT (failures per 10⁹ hours)."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Build the system."})," The parts are combined in series or parallel. Each part counts for the hours it is powered. This gives the chance the system survives the mission: R = e",i.jsx("sup",{children:"−λ·T"}),"."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Check the target."})," A scenario passes if its 95% lower bound on R is at least 0.999."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Compare suppliers fairly."})," One supplier is called better only if a two-rate test shows the difference is significant (p < 0.05). Otherwise they are tied."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Pick the cheapest that passes."})," Cost per 1,000 vehicles = part prices + expected repairs + recall risk."]})]}),i.jsx("h3",{children:"Who we are"}),i.jsx("ul",{className:"team",children:Mi.map(u=>i.jsxs("li",{children:[i.jsx("img",{src:`./team/${u.photo}`,alt:u.name,width:"56",height:"56",loading:"lazy"}),i.jsxs("span",{children:[i.jsx("strong",{children:u.name}),i.jsx("br",{}),u.field,", ",u.program]})]},u.name))})]})}function u0({text:u}){return i.jsxs("span",{className:"help",tabIndex:0,role:"note","aria-label":u,children:["?",i.jsx("span",{className:"help-tip","aria-hidden":"true",children:u})]})}const zi="The cheapest scenario that meets the target with 95% confidence, using only parts that no other part in their slot is significantly more reliable than (exact two-rate test, p < 0.05).",Ei="Parts: purchase price. Repairs: expected warranty failures × $520 per repair (1.5 h dealer labour + a $300 module). Recall risk: chance that a part type reaches 10 field failures in a model year of 100,000 vehicles, × $520 per recalled vehicle. All per the number of vehicles shown.";function Ti({results:u,system:d}){if(!u)return null;const o=u.recommended,_=u.settings.fleet_size,x=i.jsxs("h2",{id:"sum-h",children:["Recommended ",i.jsx(u0,{text:zi})]});if(!o)return i.jsxs("section",{className:"panel summary bad","aria-labelledby":"sum-h",children:[x,i.jsx("p",{children:"No scenario meets the target."})]});const V=u.scenarios.find(E=>E.recommended),D=o.system_r.lower_bound_95>=d.target_r;return i.jsxs("section",{className:"panel summary","aria-labelledby":"sum-h",children:[x,i.jsx("p",{className:"combo",children:Object.entries((V==null?void 0:V.parts)??{}).map(([E,z])=>i.jsxs("span",{className:"combo-part",children:[i.jsx("span",{className:"dim",children:E})," ",z.replace(` [${E}]`,"")]},E))}),i.jsxs("div",{className:"qoi",children:[i.jsxs("div",{className:"stat",children:[i.jsx("span",{className:"k",children:"System R"}),i.jsx("span",{className:"big num",children:Bn(o.system_r.estimate)}),i.jsxs("span",{className:"num dim",children:["95% CI ",et(o.system_r.lower,o.system_r.upper,Bn)]}),i.jsx("span",{className:`badge ${D?"ok":"bad"}`,title:`95% lower bound ${Bn(o.system_r.lower_bound_95)}`,children:D?"Meets target":"Below target"})]}),i.jsxs("div",{className:"stat",children:[i.jsxs("span",{className:"k",children:["Failures per ",qn(_)," vehicles"]}),i.jsx("span",{className:"big num",children:qn(o.warranty_failures.estimate)}),i.jsxs("span",{className:"num dim",children:["95% CI ",et(o.warranty_failures.lower,o.warranty_failures.upper)]})]}),i.jsxs("div",{className:"stat",children:[i.jsxs("span",{className:"k",children:["Total cost per ",qn(_)," vehicles"]}),i.jsx("span",{className:"big num",children:zr(o.total_cost.estimate)}),i.jsxs("span",{className:"num dim",children:["95% CI ",et(o.total_cost.lower,o.total_cost.upper,zr)]}),i.jsx("span",{className:"num dim cost-parts",children:i.jsx(u0,{text:Ei})})]})]})]})}const Ni={"ECU MCU":"ECU MCU","BMS AFE":"BMS AFE","Digital isolator":"Isolator","Temperature sensor":"Temp. sensor","Gate driver":"Gate driver","Current sensor":"Current sensor"},Je=136,Rt=60,o0=34,K1=14,f0=26,Ba=96;function bi(u){const d=[];let o=null;for(const S of u)S.arrangement==="parallel"?(o||(o={parallel:[]},d.push(o)),o.parallel.push(S)):d.push({block:S});const _=Math.max(1,(o==null?void 0:o.parallel.length)??1),x=_*Rt+(_-1)*K1+2*f0,V=x/2;let D=f0+16;const E=[];for(const S of d)if(S.block)E.push({kind:"block",b:S.block,x:D,y:V-Rt/2,left:D,right:D+Je}),D+=Je+o0;else{const T=D;D+=18;const H=S.parallel.length,w=V-(H*Rt+(H-1)*K1)/2,F=S.parallel.map((q,Y)=>w+Y*(Rt+K1));S.parallel.forEach((q,Y)=>E.push({kind:"block",b:q,x:D,y:F[Y],inBranch:!0,left:T,right:D+Je+18})),E.push({kind:"branch",x0:T,x1:D+Je+18,ys:F.map(q=>q+Rt/2),bx0:D,bx1:D+Je,top:w}),D+=Je+18+o0}const z=D+8;return{items:E,width:z+Ba+6,height:x,mid:V,sysX:z}}function Ii(u,d,o){if(!u.stop_at)return{flowTo:o,dimFrom:null};if(u.stop_at==="system")return{flowTo:o,dimFrom:null};const _=u.stop_at==="branch"?d.find(x=>x.kind==="branch"):d.find(x=>x.kind==="block"&&!x.inBranch&&x.b.slot===u.stop_at);return _?_.kind==="branch"?{flowTo:_.x0,dimFrom:_.x1}:{flowTo:_.x,dimFrom:_.x+Je}:{flowTo:o,dimFrom:null}}function Pi({card:u}){if(!u)return null;const{b:d,left:o,top:_}=u;return i.jsxs("div",{className:"block-card",role:"tooltip",style:{left:o,top:_},children:[i.jsx("strong",{children:d.slot})," · ",d.manufacturer,d.qty>1?` ×${d.qty}`:""," ",i.jsxs("span",{className:"dim",children:["(",d.arrangement,")"]}),i.jsxs("dl",{children:[i.jsx("dt",{children:"Test"}),i.jsxs("dd",{className:"num",children:[Ee(d.device_hours_test)," device-h at ",qn(d.test_temp_c)," °C, ",Ee(d.failures)," failure",d.failures===1?"":"s"]}),i.jsx("dt",{children:"Use"}),i.jsxs("dd",{className:"num",children:[qn(d.op_temp_c)," °C · AF ",qn(d.af)]}),i.jsx("dt",{children:"FIT"}),i.jsxs("dd",{className:"num",children:[qn(d.fit_estimate)," ",et(d.fit_lower,d.fit_upper)]}),i.jsx("dt",{children:"R"}),i.jsx("dd",{className:"num",children:Bn(d.r_estimate)}),i.jsx("dt",{children:"95% lower"}),i.jsx("dd",{className:"num",children:Bn(d.r_lower_bound)})]}),i.jsx("p",{className:d.meets_alone?"ok-text":"warn-text",children:d.meets_alone?"Meets the target alone":"Below the target alone"})]})}function qi({c:u}){const{items:d,width:o,height:_,mid:x,sysX:V}=bi(u.blocks),{flowTo:D,dimFrom:E}=Ii(u,d,V),z=u.meets_target_at_confidence?"ok":"bad",S=I=>E!=null&&I>=E,[T,H]=nn.useState(null),w=nn.useRef(null),F=(I,xn)=>{const Qn=w.current.getBoundingClientRect(),on=xn.getBoundingClientRect();H({b:I,left:Math.max(4,Math.min(on.left-Qn.left,Qn.width-300)),top:on.bottom-Qn.top+6})},q=d.find(I=>I.kind==="branch"),Y=q&&q.x1<=D,B=u.stop_at==="system"?"every part meets the target alone, together they miss it":u.stop_at==="branch"?"the parallel branch misses the target":u.stop_at?`${u.stop_at} misses the target`:null;return i.jsxs("figure",{ref:w,className:`circuit ${z} ${u.recommended?"recommended":""}`,onMouseLeave:()=>H(null),children:[i.jsxs("figcaption",{children:[i.jsxs("span",{className:"num",children:["#",u.scenario]}),u.recommended&&i.jsx("span",{className:"badge ok",children:"Recommended"})]}),i.jsx("div",{className:"circuit-scroll",children:i.jsxs("svg",{viewBox:`0 0 ${o} ${_}`,width:o,height:_,role:"img","aria-label":`Scenario ${u.scenario}: ${u.blocks.map(I=>`${I.slot} ${I.manufacturer} (${I.arrangement})`).join(", ")}; system reliability ${Bn(u.system_r_estimate)}, 95% lower bound ${Bn(u.system_r_lower_bound)}${B?`; current stops: ${B}`:""}`,children:[i.jsx("line",{x1:4,x2:E??V,y1:x,y2:x,className:"wire"}),E!=null&&i.jsx("line",{x1:E,x2:V,y1:x,y2:x,className:"wire dimmed"}),i.jsx("line",{x1:6,x2:D,y1:x,y2:x,className:"flow"}),i.jsx("circle",{cx:6,cy:x,r:4,className:"terminal"}),q&&i.jsxs("g",{className:`branch ${S(q.x0)?"dimmed":""}`,children:[i.jsx("rect",{x:q.x0-2,y:Math.min(...q.ys)-2,width:q.x1-q.x0+4,height:Math.max(...q.ys)-Math.min(...q.ys)+4,className:"wire-mask"}),i.jsx("line",{x1:q.x0,x2:q.x0,y1:Math.min(...q.ys),y2:Math.max(...q.ys),className:"wire"}),i.jsx("line",{x1:q.x1,x2:q.x1,y1:Math.min(...q.ys),y2:Math.max(...q.ys),className:"wire"}),q.ys.map((I,xn)=>i.jsxs("g",{children:[i.jsx("line",{x1:q.x0,x2:q.bx0,y1:I,y2:I,className:"wire"}),i.jsx("line",{x1:q.bx1,x2:q.x1,y1:I,y2:I,className:"wire"}),Y&&i.jsxs(i.Fragment,{children:[i.jsx("polyline",{points:`${q.x0},${x} ${q.x0},${I} ${q.bx0},${I}`,className:"flow"}),i.jsx("polyline",{points:`${q.bx1},${I} ${q.x1},${I} ${q.x1},${x}`,className:"flow"})]})]},xn))]}),d.filter(I=>I.kind==="block").map(({b:I,x:xn,y:Qn,left:on})=>i.jsx("g",{transform:`translate(${xn},${Qn})`,children:i.jsxs("g",{className:`block pulse ${I.arrangement} ${I.meets_alone?"ok":"warn"} ${S(on)?"dimmed":""}`,tabIndex:0,role:"button","aria-label":`${I.slot}: ${I.manufacturer}${I.qty>1?` ×${I.qty}`:""}, ${I.arrangement}. FIT ${qn(I.fit_estimate)} ${et(I.fit_lower,I.fit_upper)}; R ${Bn(I.r_estimate)}, 95% lower bound ${Bn(I.r_lower_bound)}; ${I.meets_alone?"meets":"misses"} the target alone`,onMouseEnter:Vn=>F(I,Vn.currentTarget),onFocus:Vn=>F(I,Vn.currentTarget),onBlur:()=>H(null),children:[i.jsx("rect",{width:Je,height:Rt,rx:6}),i.jsxs("text",{x:10,y:16,className:"b-slot",children:[Ni[I.slot]??I.slot,I.qty>1?` ×${I.qty}`:""]}),i.jsx("text",{x:10,y:33,className:"b-maker",children:I.manufacturer.length>18?`${I.manufacturer.slice(0,17)}…`:I.manufacturer}),i.jsxs("text",{x:10,y:51,className:"b-r",children:["R ",Bn(I.r_estimate)]})]})},`${I.name}|${I.r_estimate}|${I.r_lower_bound}`)),i.jsx("g",{transform:`translate(${V},${x-22})`,children:i.jsxs("g",{className:`sys-node pulse ${z}`,children:[i.jsx("title",{children:`95% lower bound ${Bn(u.system_r_lower_bound)}: ${u.meets_target_at_confidence?"meets":"below"} the target`}),i.jsx("rect",{width:Ba,height:44,rx:22}),i.jsx("text",{x:Ba/2,y:18,textAnchor:"middle",className:"b-slot",children:"system"}),i.jsx("text",{x:Ba/2,y:34,textAnchor:"middle",className:"b-r",children:Bn(u.system_r_estimate)})]},`${u.combination}|${u.system_r_lower_bound}`)})]})}),i.jsx(Pi,{card:T})]})}function Ui({results:u}){return u?i.jsxs("section",{className:"panel circuits","aria-labelledby":"circ-h",children:[i.jsxs("h2",{id:"circ-h",children:["Top ",Math.min(3,u.circuits.length)," circuits"]}),u.circuits.map(d=>i.jsx(qi,{c:d},d.scenario))]}):null}const Y1=3,Ri=[{key:"scenario",label:"#"},{key:"parts",label:"Parts",sort:!1},{key:"system_r_mission_estimate",label:"System R"},{key:"system_r_lower_bound",label:"95% lower bound"},{key:"system_fit_estimate",label:"System FIT [95% CI]"},{key:"meets_target_at_confidence",label:"Meets target"},{key:"total_cost_estimate",label:"Total cost [95% CI]"}];function Fi({results:u,slots:d}){const[o,_]=nn.useState({key:"scenario",dir:1}),[x,V]=nn.useState(!1),D=nn.useMemo(()=>[...(u==null?void 0:u.scenarios)??[]].sort((T,H)=>(T[o.key]>H[o.key]?1:T[o.key]<H[o.key]?-1:0)*o.dir),[u,o]);if(!u)return null;const E=d.filter(S=>new Set(u.scenarios.map(T=>T.parts[S])).size>1),z=S=>_(T=>({key:S,dir:T.key===S?-T.dir:1}));return i.jsxs("section",{className:"panel table-panel","aria-labelledby":"tab-h",children:[i.jsxs("h2",{id:"tab-h",children:["Scenarios (",Ee(u.n_scenarios),")"]}),x&&u.scenarios.length<u.n_scenarios&&i.jsxs("p",{className:"hint",children:["First ",Ee(u.scenarios.length)," shown."]}),i.jsx("div",{className:"table-scroll",children:i.jsxs("table",{children:[i.jsx("thead",{children:i.jsx("tr",{children:Ri.map(S=>i.jsx("th",{"aria-sort":o.key===S.key?o.dir>0?"ascending":"descending":"none",children:S.sort===!1?S.label:i.jsxs("button",{type:"button",onClick:()=>z(S.key),children:[S.label,o.key===S.key?o.dir>0?" ▲":" ▼":""]})},S.key))})}),i.jsx("tbody",{children:(x?D:D.slice(0,Y1)).map(S=>i.jsxs("tr",{className:S.recommended?"recommended":"",children:[i.jsx("td",{className:"num",title:S.recommended?"Recommended":void 0,children:S.scenario}),i.jsx("td",{children:(E.length?E:Object.keys(S.parts)).map(T=>i.jsxs("span",{className:"combo-part",children:[i.jsx("span",{className:"dim",children:T})," ",S.parts[T].replace(` [${T}]`,"")]},T))}),i.jsx("td",{className:"num",children:Bn(S.system_r_mission_estimate)}),i.jsx("td",{className:"num",children:Bn(S.system_r_lower_bound)}),i.jsxs("td",{className:"num",children:[qn(S.system_fit_estimate)," ",i.jsx("span",{className:"dim",children:et(S.system_fit_lower,S.system_fit_upper)})]}),i.jsx("td",{children:i.jsx("span",{className:`badge ${S.meets_target_at_confidence?"ok":"bad"}`,children:S.meets_target_at_confidence?"Yes":"No"})}),i.jsxs("td",{className:"num",children:[zr(S.total_cost_estimate)," ",i.jsx("span",{className:"dim",children:et(S.total_cost_lower,S.total_cost_upper,zr)})]})]},S.scenario))})]})}),D.length>Y1&&i.jsx("button",{type:"button",className:"show-all","aria-expanded":x,onClick:()=>V(S=>!S),children:x?`Show first ${Y1}`:`Show all scenarios (${Ee(u.n_scenarios)})`})]})}const d0=[{id:"a",key:"rates_svg",title:"Failure rate of each part at its operating temperature",read:"FIT per vehicle (quantity × FIT), log scale. Dot = estimate, line = 95% interval, | = 95% maximum, the value checked against the target (dashed). Colour: better-or-tied group within the slot. A line reaching the left edge: zero failures, lower bound 0."},{id:"b",key:"heatmap_svg",title:"Which part drives each scenario",read:"One row per scenario, in the table's order; one column per component. Colour = that part's FIT per vehicle (log scale): the stronger the colour, the more failures. The last column is the system FIT; a red outline means the scenario is below the target."},{id:"c",key:"cost_svg",title:"Reliability vs cost, every scenario",read:"Right and low is better: more reliable for less money. Each faded point is a scenario (green meets the target, red is below it). The line joins the scenarios no other scenario beats on both; the star is the recommended scenario; dashed = target. When recalls separate the scenarios, costs form bands (log scale): a recall is close to all-or-nothing, so each band up is one more part type likely to be recalled. Cost intervals are in the table."}];function $i({results:u,figs:d}){const[o,_]=nn.useState(null),x=nn.useRef(null);if(nn.useEffect(()=>{const D=x.current;D&&(o&&!D.open&&D.showModal(),!o&&D.open&&D.close())},[o]),!u)return null;const V=d0.find(D=>D.id===o);return i.jsxs("section",{className:"panel figures","aria-labelledby":"fig-h","aria-busy":!!(d!=null&&d.loading),children:[i.jsxs("h2",{id:"fig-h",children:["Figures ",(d==null?void 0:d.loading)&&i.jsx("span",{className:"count",children:"drawing…"})]}),(d==null?void 0:d.error)&&i.jsx("p",{className:"error-note",role:"alert",children:"The figures could not be drawn."}),i.jsx("p",{className:"hint fig-hint",children:"Click a figure to open it full size."}),i.jsx("div",{className:"fig-list",children:d0.map(D=>i.jsxs("button",{type:"button",className:`fig-card ${d!=null&&d.loading?"stale":""}`,disabled:!(d!=null&&d[D.key]),onClick:()=>_(D.id),"aria-label":`Open figure (${D.id}): ${D.title}`,children:[d!=null&&d[D.key]?i.jsx("span",{className:"fig-thumb","aria-hidden":"true",dangerouslySetInnerHTML:{__html:d[D.key]}}):i.jsx("span",{className:"fig-placeholder","aria-hidden":"true",children:d!=null&&d.error?"not drawn":"drawing…"}),i.jsxs("span",{className:"fig-title",children:["(",D.id,") ",D.title]})]},D.id))}),i.jsx("dialog",{ref:x,className:"fig-dialog","aria-labelledby":"fig-dialog-h",onClose:()=>_(null),onClick:D=>{D.target===D.currentTarget&&_(null)},children:V&&i.jsxs("figure",{className:"fig",children:[i.jsxs("header",{className:"fig-dialog-head",children:[i.jsxs("h3",{id:"fig-dialog-h",children:["(",V.id,") ",V.title]}),i.jsx("button",{type:"button",onClick:()=>_(null),"aria-label":"Close the figure",children:"✕"})]}),i.jsx("div",{className:"fig-svg",role:"img","aria-label":`(${V.id}) ${V.title}`,dangerouslySetInnerHTML:{__html:(d==null?void 0:d[V.key])??""}}),i.jsx("figcaption",{children:V.read})]})})]})}const c0="taser-ev-theme",X1="server-fault";function Oi(){const[u,d]=nn.useState(null),[o,_]=nn.useReducer(_i,null,()=>Qi()??Ha()),[x,V]=nn.useState(null),[D,E]=nn.useState(null),[z,S]=nn.useState(!1),[T,H]=nn.useState(null),[w,F]=nn.useState(()=>localStorage.getItem(c0)??"dark"),q=nn.useRef(0),[Y,B]=nn.useState(null),I=nn.useRef(0),[xn,Qn]=nn.useState([]),on=()=>hi().then($=>{d($),H(null)}).catch($=>H($.message));nn.useEffect(()=>{on()},[]),nn.useEffect(()=>{u&&mi().then($=>Qn($.examples)).catch(()=>Qn([]))},[u]);const Vn=$=>{const fn=xn.find(hn=>hn.id===$);fn&&_({type:"loadExample",example:fn})};nn.useEffect(()=>{Li(o)},[o]),nn.useEffect(()=>{document.documentElement.dataset.theme=w,localStorage.setItem(c0,w)},[w]);const Ln=JSON.stringify(yi(o));nn.useEffect(()=>{if(!o.parts.length){V(null);return}const $=++q.current;S(!0),gi(JSON.parse(Ln)).then(fn=>{$===q.current&&(V(fn),H(null))}).catch(fn=>{$===q.current&&(V(null),H(fn.serverFault?X1:fn.message))}).finally(()=>{$===q.current&&S(!1)})},[Ln]),nn.useEffect(()=>{if(!o.parts.length){B(null);return}const $=++I.current;B(hn=>({...hn??{},loading:!0}));const fn=setTimeout(()=>ki(JSON.parse(Ln),w).then(hn=>{$===I.current&&B(hn)}).catch(hn=>{$===I.current&&B({error:hn.message})}),400);return()=>clearTimeout(fn)},[Ln,w]);const zn=JSON.stringify([o.draft.slot,o.draft.values,o.system]);if(nn.useEffect(()=>{if(!o.draft.slot){E(null);return}const $={slot:o.draft.slot,manufacturer:o.draft.manufacturer,...o.draft.values},fn=setTimeout(()=>pi($,o.system).then(E).catch(hn=>E({status:"excluded",reasons:`the API did not answer (${hn.message})`})),150);return()=>clearTimeout(fn)},[zn]),!u)return T?i.jsxs("div",{className:"panel api-down",role:"alert",children:[i.jsx("h2",{children:"The simulator API is not running"}),i.jsx("p",{children:"Start it from the project folder, then retry:"}),i.jsx("pre",{className:"num",children:r0}),i.jsxs("p",{className:"dim",children:["(",T,")"]}),i.jsx("button",{type:"button",className:"primary",onClick:on,children:"Retry"})]}):i.jsx("p",{className:"loading",children:"Loading…"});const bn=u.slots.map($=>$.slot),K=x&&!x.error?x:null,sn={...u.system_knobs};return i.jsxs(i.Fragment,{children:[i.jsxs("header",{className:"top",children:[i.jsxs("div",{className:"brand",children:[i.jsxs("svg",{className:"logo",viewBox:"0 0 48 48","aria-hidden":"true",children:[i.jsx("circle",{cx:"24",cy:"24",r:"23",fill:"#2fa04f"}),i.jsx("path",{d:"M8 30v-5c0-2 1.2-2.8 3-3.2l4-.9 4.2-5.2c.8-1 1.8-1.4 3-1.4h8.6c1.2 0 2.2.4 3 1.4l4 5.2 3.2.9c1.8.4 2.9 1.2 2.9 3.2v5c0 .8-.6 1.4-1.4 1.4H9.4c-.8 0-1.4-.6-1.4-1.4z",fill:"#000"}),i.jsx("circle",{cx:"16",cy:"31",r:"4.2",fill:"#000",stroke:"#2fa04f",strokeWidth:"1.6"}),i.jsx("circle",{cx:"33",cy:"31",r:"4.2",fill:"#000",stroke:"#2fa04f",strokeWidth:"1.6"}),i.jsx("rect",{x:"12.5",y:"11",width:"24",height:"4.6",fill:"#fff"}),i.jsx("rect",{x:"22.2",y:"11",width:"4.6",height:"26",fill:"#fff"})]}),i.jsxs("div",{children:[i.jsxs("h1",{children:["TASER",i.jsx("span",{className:"ev",children:"-EV"})]}),i.jsx("p",{children:"Reliability simulator for EV electronics suppliers"})]})]}),i.jsxs("div",{className:"top-actions",children:[nt&&i.jsx("span",{className:"tag",title:"Results are the example system's saved numbers (VITE_MOCK=1)",children:"mock results"}),i.jsxs("label",{className:"example-pick",children:[i.jsx("span",{className:"sr-only",children:"Load an example system"}),i.jsxs("select",{value:"",onChange:$=>Vn($.target.value),disabled:!xn.length,children:[i.jsx("option",{value:"",children:"Load example…"}),xn.map($=>i.jsx("option",{value:$.id,title:$.description,children:$.title},$.id))]})]}),i.jsx("button",{type:"button",onClick:()=>_({type:"clear"}),disabled:!o.parts.length,children:"Clear"}),i.jsx("button",{type:"button",className:"theme","aria-label":`Switch to ${w==="dark"?"light":"dark"} theme`,onClick:()=>F(w==="dark"?"light":"dark"),children:w==="dark"?"☀ Light":"☾ Dark"})]})]}),i.jsxs("main",{className:"layout",children:[i.jsxs("aside",{className:"inputs",children:[i.jsx(Si,{system:o.system,knobs:sn,dispatch:_}),i.jsx(vi,{library:u,missionHours:o.system.mission_hours,draft:o.draft,editing:o.editingId!=null,preview:D,mock:nt,dispatch:_}),i.jsx(wi,{slots:bn,parts:o.parts,arrangement:o.arrangement,results:x,dispatch:_}),i.jsx(Ci,{})]}),i.jsx("section",{className:"results","aria-busy":z,children:o.parts.length?i.jsxs(i.Fragment,{children:[nt&&i.jsx("p",{className:"mock-note",role:"note",children:"Mock mode: these results are the example system's saved numbers from the simulator, whatever you enter."}),T===X1&&i.jsx("p",{className:"error-note",role:"alert",children:"The calculation failed on the server. The error is saved in dashboard/api/errors.log."}),T&&T!==X1&&i.jsxs("p",{className:"error-note",role:"alert",children:["The simulator API did not answer: ",T,". Start it with ",i.jsx("code",{children:r0}),"."]}),(x==null?void 0:x.error)&&i.jsxs("div",{className:"panel summary bad",role:"alert",children:[i.jsx("h2",{children:"No results"}),i.jsxs("p",{children:[x.error,". Every part was excluded by the input check; see the reasons in the parts list."]})]}),i.jsx("p",{className:"busy","aria-live":"polite",children:z?"Calculating…":""}),i.jsx(Ti,{results:K,system:o.system}),i.jsx(Ui,{results:K}),i.jsx(Fi,{results:K,slots:bn}),i.jsx($i,{results:K,figs:Y})]}):i.jsxs("div",{className:"panel empty-state",children:[i.jsxs("svg",{viewBox:"0 0 400 60","aria-hidden":"true",children:[i.jsx("line",{x1:"10",x2:"390",y1:"30",y2:"30",className:"wire"}),i.jsx("circle",{cx:"12",cy:"30",r:"4",className:"terminal"}),i.jsx("circle",{cx:"388",cy:"30",r:"4",className:"terminal"})]}),i.jsx("h2",{children:"Add a part or load an example"}),i.jsx("div",{className:"example-list",children:xn.map($=>i.jsx("button",{type:"button",className:$.id==="small"?"primary":"",onClick:()=>Vn($.id),children:i.jsx("strong",{title:$.description,children:$.title})},$.id))})]})})]}),i.jsx("footer",{className:"foot",children:"TASER-EV · SYSEN 5300 · Cornell"})]})}Q3.createRoot(document.getElementById("root")).render(i.jsx(nn.StrictMode,{children:i.jsx(Oi,{})}));
