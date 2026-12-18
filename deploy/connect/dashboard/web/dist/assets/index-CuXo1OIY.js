(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const y of document.querySelectorAll('link[rel="modulepreload"]'))k(y);new MutationObserver(y=>{for(const D of y)if(D.type==="childList")for(const x of D.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&k(x)}).observe(document,{childList:!0,subtree:!0});function u(y){const D={};return y.integrity&&(D.integrity=y.integrity),y.referrerPolicy&&(D.referrerPolicy=y.referrerPolicy),y.crossOrigin==="use-credentials"?D.credentials="include":y.crossOrigin==="anonymous"?D.credentials="omit":D.credentials="same-origin",D}function k(y){if(y.ep)return;y.ep=!0;const D=u(y);fetch(y.href,D)}})();var Al={exports:{}},Cr={},$l={exports:{}},Z={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ko;function _0(){if(Ko)return Z;Ko=1;var o=Symbol.for("react.element"),c=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),D=Symbol.for("react.provider"),x=Symbol.for("react.context"),M=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),$=Symbol.iterator;function E(m){return m===null||typeof m!="object"?null:(m=$&&m[$]||m["@@iterator"],typeof m=="function"?m:null)}var O={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Q=Object.assign,q={};function U(m,L,J){this.props=m,this.context=L,this.refs=q,this.updater=J||O}U.prototype.isReactComponent={},U.prototype.setState=function(m,L){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,L,"setState")},U.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function I(){}I.prototype=U.prototype;function ie(m,L,J){this.props=m,this.context=L,this.refs=q,this.updater=J||O}var xe=ie.prototype=new I;xe.constructor=ie,Q(xe,U.prototype),xe.isPureReactComponent=!0;var ce=Array.isArray,De=Object.prototype.hasOwnProperty,ge={current:null},Ee={key:!0,ref:!0,__self:!0,__source:!0};function Pe(m,L,J){var ee,se={},ae=null,pe=null;if(L!=null)for(ee in L.ref!==void 0&&(pe=L.ref),L.key!==void 0&&(ae=""+L.key),L)De.call(L,ee)&&!Ee.hasOwnProperty(ee)&&(se[ee]=L[ee]);var oe=arguments.length-2;if(oe===1)se.children=J;else if(1<oe){for(var ye=Array(oe),en=0;en<oe;en++)ye[en]=arguments[en+2];se.children=ye}if(m&&m.defaultProps)for(ee in oe=m.defaultProps,oe)se[ee]===void 0&&(se[ee]=oe[ee]);return{$$typeof:o,type:m,key:ae,ref:pe,props:se,_owner:ge.current}}function X(m,L){return{$$typeof:o,type:m.type,key:L,ref:m.ref,props:m.props,_owner:m._owner}}function ne(m){return typeof m=="object"&&m!==null&&m.$$typeof===o}function de(m){var L={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(J){return L[J]})}var ze=/\/+/g;function Le(m,L){return typeof m=="object"&&m!==null&&m.key!=null?de(""+m.key):L.toString(36)}function qe(m,L,J,ee,se){var ae=typeof m;(ae==="undefined"||ae==="boolean")&&(m=null);var pe=!1;if(m===null)pe=!0;else switch(ae){case"string":case"number":pe=!0;break;case"object":switch(m.$$typeof){case o:case c:pe=!0}}if(pe)return pe=m,se=se(pe),m=ee===""?"."+Le(pe,0):ee,ce(se)?(J="",m!=null&&(J=m.replace(ze,"$&/")+"/"),qe(se,L,J,"",function(en){return en})):se!=null&&(ne(se)&&(se=X(se,J+(!se.key||pe&&pe.key===se.key?"":(""+se.key).replace(ze,"$&/")+"/")+m)),L.push(se)),1;if(pe=0,ee=ee===""?".":ee+":",ce(m))for(var oe=0;oe<m.length;oe++){ae=m[oe];var ye=ee+Le(ae,oe);pe+=qe(ae,L,J,ye,se)}else if(ye=E(m),typeof ye=="function")for(m=ye.call(m),oe=0;!(ae=m.next()).done;)ae=ae.value,ye=ee+Le(ae,oe++),pe+=qe(ae,L,J,ye,se);else if(ae==="object")throw L=String(m),Error("Objects are not valid as a React child (found: "+(L==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":L)+"). If you meant to render a collection of children, use an array instead.");return pe}function H(m,L,J){if(m==null)return m;var ee=[],se=0;return qe(m,ee,"","",function(ae){return L.call(J,ae,se++)}),ee}function fe(m){if(m._status===-1){var L=m._result;L=L(),L.then(function(J){(m._status===0||m._status===-1)&&(m._status=1,m._result=J)},function(J){(m._status===0||m._status===-1)&&(m._status=2,m._result=J)}),m._status===-1&&(m._status=0,m._result=L)}if(m._status===1)return m._result.default;throw m._result}var re={current:null},N={transition:null},G={ReactCurrentDispatcher:re,ReactCurrentBatchConfig:N,ReactCurrentOwner:ge};function b(){throw Error("act(...) is not supported in production builds of React.")}return Z.Children={map:H,forEach:function(m,L,J){H(m,function(){L.apply(this,arguments)},J)},count:function(m){var L=0;return H(m,function(){L++}),L},toArray:function(m){return H(m,function(L){return L})||[]},only:function(m){if(!ne(m))throw Error("React.Children.only expected to receive a single React element child.");return m}},Z.Component=U,Z.Fragment=u,Z.Profiler=y,Z.PureComponent=ie,Z.StrictMode=k,Z.Suspense=z,Z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G,Z.act=b,Z.cloneElement=function(m,L,J){if(m==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+m+".");var ee=Q({},m.props),se=m.key,ae=m.ref,pe=m._owner;if(L!=null){if(L.ref!==void 0&&(ae=L.ref,pe=ge.current),L.key!==void 0&&(se=""+L.key),m.type&&m.type.defaultProps)var oe=m.type.defaultProps;for(ye in L)De.call(L,ye)&&!Ee.hasOwnProperty(ye)&&(ee[ye]=L[ye]===void 0&&oe!==void 0?oe[ye]:L[ye])}var ye=arguments.length-2;if(ye===1)ee.children=J;else if(1<ye){oe=Array(ye);for(var en=0;en<ye;en++)oe[en]=arguments[en+2];ee.children=oe}return{$$typeof:o,type:m.type,key:se,ref:ae,props:ee,_owner:pe}},Z.createContext=function(m){return m={$$typeof:x,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},m.Provider={$$typeof:D,_context:m},m.Consumer=m},Z.createElement=Pe,Z.createFactory=function(m){var L=Pe.bind(null,m);return L.type=m,L},Z.createRef=function(){return{current:null}},Z.forwardRef=function(m){return{$$typeof:M,render:m}},Z.isValidElement=ne,Z.lazy=function(m){return{$$typeof:C,_payload:{_status:-1,_result:m},_init:fe}},Z.memo=function(m,L){return{$$typeof:v,type:m,compare:L===void 0?null:L}},Z.startTransition=function(m){var L=N.transition;N.transition={};try{m()}finally{N.transition=L}},Z.unstable_act=b,Z.useCallback=function(m,L){return re.current.useCallback(m,L)},Z.useContext=function(m){return re.current.useContext(m)},Z.useDebugValue=function(){},Z.useDeferredValue=function(m){return re.current.useDeferredValue(m)},Z.useEffect=function(m,L){return re.current.useEffect(m,L)},Z.useId=function(){return re.current.useId()},Z.useImperativeHandle=function(m,L,J){return re.current.useImperativeHandle(m,L,J)},Z.useInsertionEffect=function(m,L){return re.current.useInsertionEffect(m,L)},Z.useLayoutEffect=function(m,L){return re.current.useLayoutEffect(m,L)},Z.useMemo=function(m,L){return re.current.useMemo(m,L)},Z.useReducer=function(m,L,J){return re.current.useReducer(m,L,J)},Z.useRef=function(m){return re.current.useRef(m)},Z.useState=function(m){return re.current.useState(m)},Z.useSyncExternalStore=function(m,L,J){return re.current.useSyncExternalStore(m,L,J)},Z.useTransition=function(){return re.current.useTransition()},Z.version="18.3.1",Z}var Yo;function Zl(){return Yo||(Yo=1,$l.exports=_0()),$l.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xo;function g0(){if(Xo)return Cr;Xo=1;var o=Zl(),c=Symbol.for("react.element"),u=Symbol.for("react.fragment"),k=Object.prototype.hasOwnProperty,y=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,D={key:!0,ref:!0,__self:!0,__source:!0};function x(M,z,v){var C,$={},E=null,O=null;v!==void 0&&(E=""+v),z.key!==void 0&&(E=""+z.key),z.ref!==void 0&&(O=z.ref);for(C in z)k.call(z,C)&&!D.hasOwnProperty(C)&&($[C]=z[C]);if(M&&M.defaultProps)for(C in z=M.defaultProps,z)$[C]===void 0&&($[C]=z[C]);return{$$typeof:c,type:M,key:E,ref:O,props:$,_owner:y.current}}return Cr.Fragment=u,Cr.jsx=x,Cr.jsxs=x,Cr}var Jo;function y0(){return Jo||(Jo=1,Al.exports=g0()),Al.exports}var i=y0(),Y=Zl(),qs={},ql={exports:{}},Ze={},Bl={exports:{}},Wl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zo;function k0(){return Zo||(Zo=1,(function(o){function c(N,G){var b=N.length;N.push(G);e:for(;0<b;){var m=b-1>>>1,L=N[m];if(0<y(L,G))N[m]=G,N[b]=L,b=m;else break e}}function u(N){return N.length===0?null:N[0]}function k(N){if(N.length===0)return null;var G=N[0],b=N.pop();if(b!==G){N[0]=b;e:for(var m=0,L=N.length,J=L>>>1;m<J;){var ee=2*(m+1)-1,se=N[ee],ae=ee+1,pe=N[ae];if(0>y(se,b))ae<L&&0>y(pe,se)?(N[m]=pe,N[ae]=b,m=ae):(N[m]=se,N[ee]=b,m=ee);else if(ae<L&&0>y(pe,b))N[m]=pe,N[ae]=b,m=ae;else break e}}return G}function y(N,G){var b=N.sortIndex-G.sortIndex;return b!==0?b:N.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var D=performance;o.unstable_now=function(){return D.now()}}else{var x=Date,M=x.now();o.unstable_now=function(){return x.now()-M}}var z=[],v=[],C=1,$=null,E=3,O=!1,Q=!1,q=!1,U=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,ie=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function xe(N){for(var G=u(v);G!==null;){if(G.callback===null)k(v);else if(G.startTime<=N)k(v),G.sortIndex=G.expirationTime,c(z,G);else break;G=u(v)}}function ce(N){if(q=!1,xe(N),!Q)if(u(z)!==null)Q=!0,fe(De);else{var G=u(v);G!==null&&re(ce,G.startTime-N)}}function De(N,G){Q=!1,q&&(q=!1,I(Pe),Pe=-1),O=!0;var b=E;try{for(xe(G),$=u(z);$!==null&&(!($.expirationTime>G)||N&&!de());){var m=$.callback;if(typeof m=="function"){$.callback=null,E=$.priorityLevel;var L=m($.expirationTime<=G);G=o.unstable_now(),typeof L=="function"?$.callback=L:$===u(z)&&k(z),xe(G)}else k(z);$=u(z)}if($!==null)var J=!0;else{var ee=u(v);ee!==null&&re(ce,ee.startTime-G),J=!1}return J}finally{$=null,E=b,O=!1}}var ge=!1,Ee=null,Pe=-1,X=5,ne=-1;function de(){return!(o.unstable_now()-ne<X)}function ze(){if(Ee!==null){var N=o.unstable_now();ne=N;var G=!0;try{G=Ee(!0,N)}finally{G?Le():(ge=!1,Ee=null)}}else ge=!1}var Le;if(typeof ie=="function")Le=function(){ie(ze)};else if(typeof MessageChannel<"u"){var qe=new MessageChannel,H=qe.port2;qe.port1.onmessage=ze,Le=function(){H.postMessage(null)}}else Le=function(){U(ze,0)};function fe(N){Ee=N,ge||(ge=!0,Le())}function re(N,G){Pe=U(function(){N(o.unstable_now())},G)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(N){N.callback=null},o.unstable_continueExecution=function(){Q||O||(Q=!0,fe(De))},o.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<N?Math.floor(1e3/N):5},o.unstable_getCurrentPriorityLevel=function(){return E},o.unstable_getFirstCallbackNode=function(){return u(z)},o.unstable_next=function(N){switch(E){case 1:case 2:case 3:var G=3;break;default:G=E}var b=E;E=G;try{return N()}finally{E=b}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(N,G){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var b=E;E=N;try{return G()}finally{E=b}},o.unstable_scheduleCallback=function(N,G,b){var m=o.unstable_now();switch(typeof b=="object"&&b!==null?(b=b.delay,b=typeof b=="number"&&0<b?m+b:m):b=m,N){case 1:var L=-1;break;case 2:L=250;break;case 5:L=1073741823;break;case 4:L=1e4;break;default:L=5e3}return L=b+L,N={id:C++,callback:G,priorityLevel:N,startTime:b,expirationTime:L,sortIndex:-1},b>m?(N.sortIndex=b,c(v,N),u(z)===null&&N===u(v)&&(q?(I(Pe),Pe=-1):q=!0,re(ce,b-m))):(N.sortIndex=L,c(z,N),Q||O||(Q=!0,fe(De))),N},o.unstable_shouldYield=de,o.unstable_wrapCallback=function(N){var G=E;return function(){var b=E;E=G;try{return N.apply(this,arguments)}finally{E=b}}}})(Wl)),Wl}var eu;function x0(){return eu||(eu=1,Bl.exports=k0()),Bl.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nu;function v0(){if(nu)return Ze;nu=1;var o=Zl(),c=x0();function u(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var k=new Set,y={};function D(e,n){x(e,n),x(e+"Capture",n)}function x(e,n){for(y[e]=n,e=0;e<n.length;e++)k.add(n[e])}var M=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),z=Object.prototype.hasOwnProperty,v=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},$={};function E(e){return z.call($,e)?!0:z.call(C,e)?!1:v.test(e)?$[e]=!0:(C[e]=!0,!1)}function O(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Q(e,n,t,r){if(n===null||typeof n>"u"||O(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function q(e,n,t,r,s,a,l){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=a,this.removeEmptyString=l}var U={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){U[e]=new q(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];U[n]=new q(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){U[e]=new q(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){U[e]=new q(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){U[e]=new q(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){U[e]=new q(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){U[e]=new q(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){U[e]=new q(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){U[e]=new q(e,5,!1,e.toLowerCase(),null,!1,!1)});var I=/[\-:]([a-z])/g;function ie(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(I,ie);U[n]=new q(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(I,ie);U[n]=new q(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(I,ie);U[n]=new q(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){U[e]=new q(e,1,!1,e.toLowerCase(),null,!1,!1)}),U.xlinkHref=new q("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){U[e]=new q(e,1,!1,e.toLowerCase(),null,!0,!0)});function xe(e,n,t,r){var s=U.hasOwnProperty(n)?U[n]:null;(s!==null?s.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Q(n,t,s,r)&&(t=null),r||s===null?E(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):s.mustUseProperty?e[s.propertyName]=t===null?s.type===3?!1:"":t:(n=s.attributeName,r=s.attributeNamespace,t===null?e.removeAttribute(n):(s=s.type,t=s===3||s===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var ce=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,De=Symbol.for("react.element"),ge=Symbol.for("react.portal"),Ee=Symbol.for("react.fragment"),Pe=Symbol.for("react.strict_mode"),X=Symbol.for("react.profiler"),ne=Symbol.for("react.provider"),de=Symbol.for("react.context"),ze=Symbol.for("react.forward_ref"),Le=Symbol.for("react.suspense"),qe=Symbol.for("react.suspense_list"),H=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),re=Symbol.for("react.offscreen"),N=Symbol.iterator;function G(e){return e===null||typeof e!="object"?null:(e=N&&e[N]||e["@@iterator"],typeof e=="function"?e:null)}var b=Object.assign,m;function L(e){if(m===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);m=n&&n[1]||""}return`
`+m+e}var J=!1;function ee(e,n){if(!e||J)return"";J=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(g){var r=g}Reflect.construct(e,[],n)}else{try{n.call()}catch(g){r=g}e.call(n.prototype)}else{try{throw Error()}catch(g){r=g}e()}}catch(g){if(g&&r&&typeof g.stack=="string"){for(var s=g.stack.split(`
`),a=r.stack.split(`
`),l=s.length-1,f=a.length-1;1<=l&&0<=f&&s[l]!==a[f];)f--;for(;1<=l&&0<=f;l--,f--)if(s[l]!==a[f]){if(l!==1||f!==1)do if(l--,f--,0>f||s[l]!==a[f]){var d=`
`+s[l].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=l&&0<=f);break}}}finally{J=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?L(e):""}function se(e){switch(e.tag){case 5:return L(e.type);case 16:return L("Lazy");case 13:return L("Suspense");case 19:return L("SuspenseList");case 0:case 2:case 15:return e=ee(e.type,!1),e;case 11:return e=ee(e.type.render,!1),e;case 1:return e=ee(e.type,!0),e;default:return""}}function ae(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ee:return"Fragment";case ge:return"Portal";case X:return"Profiler";case Pe:return"StrictMode";case Le:return"Suspense";case qe:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case de:return(e.displayName||"Context")+".Consumer";case ne:return(e._context.displayName||"Context")+".Provider";case ze:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case H:return n=e.displayName||null,n!==null?n:ae(e.type)||"Memo";case fe:n=e._payload,e=e._init;try{return ae(e(n))}catch{}}return null}function pe(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ae(n);case 8:return n===Pe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function oe(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ye(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function en(e){var n=ye(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var s=t.get,a=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return s.call(this)},set:function(l){r=""+l,a.call(this,l)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Tr(e){e._valueTracker||(e._valueTracker=en(e))}function ei(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ye(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Ir(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ks(e,n){var t=n.checked;return b({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function ni(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=oe(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function ti(e,n){n=n.checked,n!=null&&xe(e,"checked",n,!1)}function Ys(e,n){ti(e,n);var t=oe(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Xs(e,n.type,t):n.hasOwnProperty("defaultValue")&&Xs(e,n.type,oe(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function ri(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Xs(e,n,t){(n!=="number"||Ir(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Bt=Array.isArray;function ht(e,n,t,r){if(e=e.options,n){n={};for(var s=0;s<t.length;s++)n["$"+t[s]]=!0;for(t=0;t<e.length;t++)s=n.hasOwnProperty("$"+e[t].value),e[t].selected!==s&&(e[t].selected=s),s&&r&&(e[t].defaultSelected=!0)}else{for(t=""+oe(t),n=null,s=0;s<e.length;s++){if(e[s].value===t){e[s].selected=!0,r&&(e[s].defaultSelected=!0);return}n!==null||e[s].disabled||(n=e[s])}n!==null&&(n.selected=!0)}}function Js(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(u(91));return b({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function si(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(u(92));if(Bt(t)){if(1<t.length)throw Error(u(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:oe(t)}}function ai(e,n){var t=oe(n.value),r=oe(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function li(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function ii(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Zs(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?ii(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Pr,oi=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,s){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,s)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Pr=Pr||document.createElement("div"),Pr.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Pr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Wt(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Ht={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},xu=["Webkit","ms","Moz","O"];Object.keys(Ht).forEach(function(e){xu.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Ht[n]=Ht[e]})});function ui(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Ht.hasOwnProperty(e)&&Ht[e]?(""+n).trim():n+"px"}function fi(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,s=ui(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,s):e[t]=s}}var vu=b({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ea(e,n){if(n){if(vu[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(u(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(u(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(u(61))}if(n.style!=null&&typeof n.style!="object")throw Error(u(62))}}function na(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ta=null;function ra(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var sa=null,_t=null,gt=null;function ci(e){if(e=hr(e)){if(typeof sa!="function")throw Error(u(280));var n=e.stateNode;n&&(n=as(n),sa(e.stateNode,e.type,n))}}function di(e){_t?gt?gt.push(e):gt=[e]:_t=e}function pi(){if(_t){var e=_t,n=gt;if(gt=_t=null,ci(e),n)for(e=0;e<n.length;e++)ci(n[e])}}function mi(e,n){return e(n)}function hi(){}var aa=!1;function _i(e,n,t){if(aa)return e(n,t);aa=!0;try{return mi(e,n,t)}finally{aa=!1,(_t!==null||gt!==null)&&(hi(),pi())}}function Gt(e,n){var t=e.stateNode;if(t===null)return null;var r=as(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(u(231,n,typeof t));return t}var la=!1;if(M)try{var Kt={};Object.defineProperty(Kt,"passive",{get:function(){la=!0}}),window.addEventListener("test",Kt,Kt),window.removeEventListener("test",Kt,Kt)}catch{la=!1}function Su(e,n,t,r,s,a,l,f,d){var g=Array.prototype.slice.call(arguments,3);try{n.apply(t,g)}catch(j){this.onError(j)}}var Yt=!1,br=null,Rr=!1,ia=null,Lu={onError:function(e){Yt=!0,br=e}};function ju(e,n,t,r,s,a,l,f,d){Yt=!1,br=null,Su.apply(Lu,arguments)}function Qu(e,n,t,r,s,a,l,f,d){if(ju.apply(this,arguments),Yt){if(Yt){var g=br;Yt=!1,br=null}else throw Error(u(198));Rr||(Rr=!0,ia=g)}}function tt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function gi(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function yi(e){if(tt(e)!==e)throw Error(u(188))}function wu(e){var n=e.alternate;if(!n){if(n=tt(e),n===null)throw Error(u(188));return n!==e?null:e}for(var t=e,r=n;;){var s=t.return;if(s===null)break;var a=s.alternate;if(a===null){if(r=s.return,r!==null){t=r;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===t)return yi(s),e;if(a===r)return yi(s),n;a=a.sibling}throw Error(u(188))}if(t.return!==r.return)t=s,r=a;else{for(var l=!1,f=s.child;f;){if(f===t){l=!0,t=s,r=a;break}if(f===r){l=!0,r=s,t=a;break}f=f.sibling}if(!l){for(f=a.child;f;){if(f===t){l=!0,t=a,r=s;break}if(f===r){l=!0,r=a,t=s;break}f=f.sibling}if(!l)throw Error(u(189))}}if(t.alternate!==r)throw Error(u(190))}if(t.tag!==3)throw Error(u(188));return t.stateNode.current===t?e:n}function ki(e){return e=wu(e),e!==null?xi(e):null}function xi(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=xi(e);if(n!==null)return n;e=e.sibling}return null}var vi=c.unstable_scheduleCallback,Si=c.unstable_cancelCallback,Du=c.unstable_shouldYield,Vu=c.unstable_requestPaint,Qe=c.unstable_now,Mu=c.unstable_getCurrentPriorityLevel,oa=c.unstable_ImmediatePriority,Li=c.unstable_UserBlockingPriority,Ur=c.unstable_NormalPriority,Cu=c.unstable_LowPriority,ji=c.unstable_IdlePriority,Fr=null,kn=null;function Eu(e){if(kn&&typeof kn.onCommitFiberRoot=="function")try{kn.onCommitFiberRoot(Fr,e,void 0,(e.current.flags&128)===128)}catch{}}var dn=Math.clz32?Math.clz32:Tu,zu=Math.log,Nu=Math.LN2;function Tu(e){return e>>>=0,e===0?32:31-(zu(e)/Nu|0)|0}var Or=64,Ar=4194304;function Xt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function $r(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,s=e.suspendedLanes,a=e.pingedLanes,l=t&268435455;if(l!==0){var f=l&~s;f!==0?r=Xt(f):(a&=l,a!==0&&(r=Xt(a)))}else l=t&~s,l!==0?r=Xt(l):a!==0&&(r=Xt(a));if(r===0)return 0;if(n!==0&&n!==r&&(n&s)===0&&(s=r&-r,a=n&-n,s>=a||s===16&&(a&4194240)!==0))return n;if((r&4)!==0&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-dn(n),s=1<<t,r|=e[t],n&=~s;return r}function Iu(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pu(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes;0<a;){var l=31-dn(a),f=1<<l,d=s[l];d===-1?((f&t)===0||(f&r)!==0)&&(s[l]=Iu(f,n)):d<=n&&(e.expiredLanes|=f),a&=~f}}function ua(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Qi(){var e=Or;return Or<<=1,(Or&4194240)===0&&(Or=64),e}function fa(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Jt(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-dn(n),e[n]=t}function bu(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var s=31-dn(t),a=1<<s;n[s]=0,r[s]=-1,e[s]=-1,t&=~a}}function ca(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-dn(t),s=1<<r;s&n|e[r]&n&&(e[r]|=n),t&=~s}}var ue=0;function wi(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Di,da,Vi,Mi,Ci,pa=!1,qr=[],Tn=null,In=null,Pn=null,Zt=new Map,er=new Map,bn=[],Ru="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ei(e,n){switch(e){case"focusin":case"focusout":Tn=null;break;case"dragenter":case"dragleave":In=null;break;case"mouseover":case"mouseout":Pn=null;break;case"pointerover":case"pointerout":Zt.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":er.delete(n.pointerId)}}function nr(e,n,t,r,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[s]},n!==null&&(n=hr(n),n!==null&&da(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,s!==null&&n.indexOf(s)===-1&&n.push(s),e)}function Uu(e,n,t,r,s){switch(n){case"focusin":return Tn=nr(Tn,e,n,t,r,s),!0;case"dragenter":return In=nr(In,e,n,t,r,s),!0;case"mouseover":return Pn=nr(Pn,e,n,t,r,s),!0;case"pointerover":var a=s.pointerId;return Zt.set(a,nr(Zt.get(a)||null,e,n,t,r,s)),!0;case"gotpointercapture":return a=s.pointerId,er.set(a,nr(er.get(a)||null,e,n,t,r,s)),!0}return!1}function zi(e){var n=rt(e.target);if(n!==null){var t=tt(n);if(t!==null){if(n=t.tag,n===13){if(n=gi(t),n!==null){e.blockedOn=n,Ci(e.priority,function(){Vi(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Br(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=ha(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);ta=r,t.target.dispatchEvent(r),ta=null}else return n=hr(t),n!==null&&da(n),e.blockedOn=t,!1;n.shift()}return!0}function Ni(e,n,t){Br(e)&&t.delete(n)}function Fu(){pa=!1,Tn!==null&&Br(Tn)&&(Tn=null),In!==null&&Br(In)&&(In=null),Pn!==null&&Br(Pn)&&(Pn=null),Zt.forEach(Ni),er.forEach(Ni)}function tr(e,n){e.blockedOn===n&&(e.blockedOn=null,pa||(pa=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,Fu)))}function rr(e){function n(s){return tr(s,e)}if(0<qr.length){tr(qr[0],e);for(var t=1;t<qr.length;t++){var r=qr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Tn!==null&&tr(Tn,e),In!==null&&tr(In,e),Pn!==null&&tr(Pn,e),Zt.forEach(n),er.forEach(n),t=0;t<bn.length;t++)r=bn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<bn.length&&(t=bn[0],t.blockedOn===null);)zi(t),t.blockedOn===null&&bn.shift()}var yt=ce.ReactCurrentBatchConfig,Wr=!0;function Ou(e,n,t,r){var s=ue,a=yt.transition;yt.transition=null;try{ue=1,ma(e,n,t,r)}finally{ue=s,yt.transition=a}}function Au(e,n,t,r){var s=ue,a=yt.transition;yt.transition=null;try{ue=4,ma(e,n,t,r)}finally{ue=s,yt.transition=a}}function ma(e,n,t,r){if(Wr){var s=ha(e,n,t,r);if(s===null)za(e,n,r,Hr,t),Ei(e,r);else if(Uu(s,e,n,t,r))r.stopPropagation();else if(Ei(e,r),n&4&&-1<Ru.indexOf(e)){for(;s!==null;){var a=hr(s);if(a!==null&&Di(a),a=ha(e,n,t,r),a===null&&za(e,n,r,Hr,t),a===s)break;s=a}s!==null&&r.stopPropagation()}else za(e,n,r,null,t)}}var Hr=null;function ha(e,n,t,r){if(Hr=null,e=ra(r),e=rt(e),e!==null)if(n=tt(e),n===null)e=null;else if(t=n.tag,t===13){if(e=gi(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Hr=e,null}function Ti(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Mu()){case oa:return 1;case Li:return 4;case Ur:case Cu:return 16;case ji:return 536870912;default:return 16}default:return 16}}var Rn=null,_a=null,Gr=null;function Ii(){if(Gr)return Gr;var e,n=_a,t=n.length,r,s="value"in Rn?Rn.value:Rn.textContent,a=s.length;for(e=0;e<t&&n[e]===s[e];e++);var l=t-e;for(r=1;r<=l&&n[t-r]===s[a-r];r++);return Gr=s.slice(e,1<r?1-r:void 0)}function Kr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Yr(){return!0}function Pi(){return!1}function nn(e){function n(t,r,s,a,l){this._reactName=t,this._targetInst=s,this.type=r,this.nativeEvent=a,this.target=l,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(a):a[f]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Yr:Pi,this.isPropagationStopped=Pi,this}return b(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Yr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Yr)},persist:function(){},isPersistent:Yr}),n}var kt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ga=nn(kt),sr=b({},kt,{view:0,detail:0}),$u=nn(sr),ya,ka,ar,Xr=b({},sr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:va,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ar&&(ar&&e.type==="mousemove"?(ya=e.screenX-ar.screenX,ka=e.screenY-ar.screenY):ka=ya=0,ar=e),ya)},movementY:function(e){return"movementY"in e?e.movementY:ka}}),bi=nn(Xr),qu=b({},Xr,{dataTransfer:0}),Bu=nn(qu),Wu=b({},sr,{relatedTarget:0}),xa=nn(Wu),Hu=b({},kt,{animationName:0,elapsedTime:0,pseudoElement:0}),Gu=nn(Hu),Ku=b({},kt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Yu=nn(Ku),Xu=b({},kt,{data:0}),Ri=nn(Xu),Ju={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zu={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},e2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function n2(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=e2[e])?!!n[e]:!1}function va(){return n2}var t2=b({},sr,{key:function(e){if(e.key){var n=Ju[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Kr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Zu[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:va,charCode:function(e){return e.type==="keypress"?Kr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Kr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),r2=nn(t2),s2=b({},Xr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ui=nn(s2),a2=b({},sr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:va}),l2=nn(a2),i2=b({},kt,{propertyName:0,elapsedTime:0,pseudoElement:0}),o2=nn(i2),u2=b({},Xr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),f2=nn(u2),c2=[9,13,27,32],Sa=M&&"CompositionEvent"in window,lr=null;M&&"documentMode"in document&&(lr=document.documentMode);var d2=M&&"TextEvent"in window&&!lr,Fi=M&&(!Sa||lr&&8<lr&&11>=lr),Oi=" ",Ai=!1;function $i(e,n){switch(e){case"keyup":return c2.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qi(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var xt=!1;function p2(e,n){switch(e){case"compositionend":return qi(n);case"keypress":return n.which!==32?null:(Ai=!0,Oi);case"textInput":return e=n.data,e===Oi&&Ai?null:e;default:return null}}function m2(e,n){if(xt)return e==="compositionend"||!Sa&&$i(e,n)?(e=Ii(),Gr=_a=Rn=null,xt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Fi&&n.locale!=="ko"?null:n.data;default:return null}}var h2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bi(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!h2[e.type]:n==="textarea"}function Wi(e,n,t,r){di(r),n=ts(n,"onChange"),0<n.length&&(t=new ga("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var ir=null,or=null;function _2(e){f1(e,0)}function Jr(e){var n=Qt(e);if(ei(n))return e}function g2(e,n){if(e==="change")return n}var Hi=!1;if(M){var La;if(M){var ja="oninput"in document;if(!ja){var Gi=document.createElement("div");Gi.setAttribute("oninput","return;"),ja=typeof Gi.oninput=="function"}La=ja}else La=!1;Hi=La&&(!document.documentMode||9<document.documentMode)}function Ki(){ir&&(ir.detachEvent("onpropertychange",Yi),or=ir=null)}function Yi(e){if(e.propertyName==="value"&&Jr(or)){var n=[];Wi(n,or,e,ra(e)),_i(_2,n)}}function y2(e,n,t){e==="focusin"?(Ki(),ir=n,or=t,ir.attachEvent("onpropertychange",Yi)):e==="focusout"&&Ki()}function k2(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Jr(or)}function x2(e,n){if(e==="click")return Jr(n)}function v2(e,n){if(e==="input"||e==="change")return Jr(n)}function S2(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var pn=typeof Object.is=="function"?Object.is:S2;function ur(e,n){if(pn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var s=t[r];if(!z.call(n,s)||!pn(e[s],n[s]))return!1}return!0}function Xi(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ji(e,n){var t=Xi(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Xi(t)}}function Zi(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Zi(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function e1(){for(var e=window,n=Ir();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Ir(e.document)}return n}function Qa(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function L2(e){var n=e1(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Zi(t.ownerDocument.documentElement,t)){if(r!==null&&Qa(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var s=t.textContent.length,a=Math.min(r.start,s);r=r.end===void 0?a:Math.min(r.end,s),!e.extend&&a>r&&(s=r,r=a,a=s),s=Ji(t,a);var l=Ji(t,r);s&&l&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(n=n.createRange(),n.setStart(s.node,s.offset),e.removeAllRanges(),a>r?(e.addRange(n),e.extend(l.node,l.offset)):(n.setEnd(l.node,l.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var j2=M&&"documentMode"in document&&11>=document.documentMode,vt=null,wa=null,fr=null,Da=!1;function n1(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Da||vt==null||vt!==Ir(r)||(r=vt,"selectionStart"in r&&Qa(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),fr&&ur(fr,r)||(fr=r,r=ts(wa,"onSelect"),0<r.length&&(n=new ga("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=vt)))}function Zr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var St={animationend:Zr("Animation","AnimationEnd"),animationiteration:Zr("Animation","AnimationIteration"),animationstart:Zr("Animation","AnimationStart"),transitionend:Zr("Transition","TransitionEnd")},Va={},t1={};M&&(t1=document.createElement("div").style,"AnimationEvent"in window||(delete St.animationend.animation,delete St.animationiteration.animation,delete St.animationstart.animation),"TransitionEvent"in window||delete St.transitionend.transition);function es(e){if(Va[e])return Va[e];if(!St[e])return e;var n=St[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in t1)return Va[e]=n[t];return e}var r1=es("animationend"),s1=es("animationiteration"),a1=es("animationstart"),l1=es("transitionend"),i1=new Map,o1="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Un(e,n){i1.set(e,n),D(n,[e])}for(var Ma=0;Ma<o1.length;Ma++){var Ca=o1[Ma],Q2=Ca.toLowerCase(),w2=Ca[0].toUpperCase()+Ca.slice(1);Un(Q2,"on"+w2)}Un(r1,"onAnimationEnd"),Un(s1,"onAnimationIteration"),Un(a1,"onAnimationStart"),Un("dblclick","onDoubleClick"),Un("focusin","onFocus"),Un("focusout","onBlur"),Un(l1,"onTransitionEnd"),x("onMouseEnter",["mouseout","mouseover"]),x("onMouseLeave",["mouseout","mouseover"]),x("onPointerEnter",["pointerout","pointerover"]),x("onPointerLeave",["pointerout","pointerover"]),D("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),D("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),D("onBeforeInput",["compositionend","keypress","textInput","paste"]),D("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),D("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),D("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),D2=new Set("cancel close invalid load scroll toggle".split(" ").concat(cr));function u1(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Qu(r,n,void 0,e),e.currentTarget=null}function f1(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],s=r.event;r=r.listeners;e:{var a=void 0;if(n)for(var l=r.length-1;0<=l;l--){var f=r[l],d=f.instance,g=f.currentTarget;if(f=f.listener,d!==a&&s.isPropagationStopped())break e;u1(s,f,g),a=d}else for(l=0;l<r.length;l++){if(f=r[l],d=f.instance,g=f.currentTarget,f=f.listener,d!==a&&s.isPropagationStopped())break e;u1(s,f,g),a=d}}}if(Rr)throw e=ia,Rr=!1,ia=null,e}function he(e,n){var t=n[Ra];t===void 0&&(t=n[Ra]=new Set);var r=e+"__bubble";t.has(r)||(c1(n,e,2,!1),t.add(r))}function Ea(e,n,t){var r=0;n&&(r|=4),c1(t,e,r,n)}var ns="_reactListening"+Math.random().toString(36).slice(2);function dr(e){if(!e[ns]){e[ns]=!0,k.forEach(function(t){t!=="selectionchange"&&(D2.has(t)||Ea(t,!1,e),Ea(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[ns]||(n[ns]=!0,Ea("selectionchange",!1,n))}}function c1(e,n,t,r){switch(Ti(n)){case 1:var s=Ou;break;case 4:s=Au;break;default:s=ma}t=s.bind(null,n,t,e),s=void 0,!la||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(s=!0),r?s!==void 0?e.addEventListener(n,t,{capture:!0,passive:s}):e.addEventListener(n,t,!0):s!==void 0?e.addEventListener(n,t,{passive:s}):e.addEventListener(n,t,!1)}function za(e,n,t,r,s){var a=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var f=r.stateNode.containerInfo;if(f===s||f.nodeType===8&&f.parentNode===s)break;if(l===4)for(l=r.return;l!==null;){var d=l.tag;if((d===3||d===4)&&(d=l.stateNode.containerInfo,d===s||d.nodeType===8&&d.parentNode===s))return;l=l.return}for(;f!==null;){if(l=rt(f),l===null)return;if(d=l.tag,d===5||d===6){r=a=l;continue e}f=f.parentNode}}r=r.return}_i(function(){var g=a,j=ra(t),w=[];e:{var S=i1.get(e);if(S!==void 0){var T=ga,R=e;switch(e){case"keypress":if(Kr(t)===0)break e;case"keydown":case"keyup":T=r2;break;case"focusin":R="focus",T=xa;break;case"focusout":R="blur",T=xa;break;case"beforeblur":case"afterblur":T=xa;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=bi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=Bu;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=l2;break;case r1:case s1:case a1:T=Gu;break;case l1:T=o2;break;case"scroll":T=$u;break;case"wheel":T=f2;break;case"copy":case"cut":case"paste":T=Yu;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Ui}var F=(n&4)!==0,we=!F&&e==="scroll",h=F?S!==null?S+"Capture":null:S;F=[];for(var p=g,_;p!==null;){_=p;var V=_.stateNode;if(_.tag===5&&V!==null&&(_=V,h!==null&&(V=Gt(p,h),V!=null&&F.push(pr(p,V,_)))),we)break;p=p.return}0<F.length&&(S=new T(S,R,null,t,j),w.push({event:S,listeners:F}))}}if((n&7)===0){e:{if(S=e==="mouseover"||e==="pointerover",T=e==="mouseout"||e==="pointerout",S&&t!==ta&&(R=t.relatedTarget||t.fromElement)&&(rt(R)||R[Qn]))break e;if((T||S)&&(S=j.window===j?j:(S=j.ownerDocument)?S.defaultView||S.parentWindow:window,T?(R=t.relatedTarget||t.toElement,T=g,R=R?rt(R):null,R!==null&&(we=tt(R),R!==we||R.tag!==5&&R.tag!==6)&&(R=null)):(T=null,R=g),T!==R)){if(F=bi,V="onMouseLeave",h="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(F=Ui,V="onPointerLeave",h="onPointerEnter",p="pointer"),we=T==null?S:Qt(T),_=R==null?S:Qt(R),S=new F(V,p+"leave",T,t,j),S.target=we,S.relatedTarget=_,V=null,rt(j)===g&&(F=new F(h,p+"enter",R,t,j),F.target=_,F.relatedTarget=we,V=F),we=V,T&&R)n:{for(F=T,h=R,p=0,_=F;_;_=Lt(_))p++;for(_=0,V=h;V;V=Lt(V))_++;for(;0<p-_;)F=Lt(F),p--;for(;0<_-p;)h=Lt(h),_--;for(;p--;){if(F===h||h!==null&&F===h.alternate)break n;F=Lt(F),h=Lt(h)}F=null}else F=null;T!==null&&d1(w,S,T,F,!1),R!==null&&we!==null&&d1(w,we,R,F,!0)}}e:{if(S=g?Qt(g):window,T=S.nodeName&&S.nodeName.toLowerCase(),T==="select"||T==="input"&&S.type==="file")var A=g2;else if(Bi(S))if(Hi)A=v2;else{A=k2;var B=y2}else(T=S.nodeName)&&T.toLowerCase()==="input"&&(S.type==="checkbox"||S.type==="radio")&&(A=x2);if(A&&(A=A(e,g))){Wi(w,A,t,j);break e}B&&B(e,S,g),e==="focusout"&&(B=S._wrapperState)&&B.controlled&&S.type==="number"&&Xs(S,"number",S.value)}switch(B=g?Qt(g):window,e){case"focusin":(Bi(B)||B.contentEditable==="true")&&(vt=B,wa=g,fr=null);break;case"focusout":fr=wa=vt=null;break;case"mousedown":Da=!0;break;case"contextmenu":case"mouseup":case"dragend":Da=!1,n1(w,t,j);break;case"selectionchange":if(j2)break;case"keydown":case"keyup":n1(w,t,j)}var W;if(Sa)e:{switch(e){case"compositionstart":var K="onCompositionStart";break e;case"compositionend":K="onCompositionEnd";break e;case"compositionupdate":K="onCompositionUpdate";break e}K=void 0}else xt?$i(e,t)&&(K="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(K="onCompositionStart");K&&(Fi&&t.locale!=="ko"&&(xt||K!=="onCompositionStart"?K==="onCompositionEnd"&&xt&&(W=Ii()):(Rn=j,_a="value"in Rn?Rn.value:Rn.textContent,xt=!0)),B=ts(g,K),0<B.length&&(K=new Ri(K,e,null,t,j),w.push({event:K,listeners:B}),W?K.data=W:(W=qi(t),W!==null&&(K.data=W)))),(W=d2?p2(e,t):m2(e,t))&&(g=ts(g,"onBeforeInput"),0<g.length&&(j=new Ri("onBeforeInput","beforeinput",null,t,j),w.push({event:j,listeners:g}),j.data=W))}f1(w,n)})}function pr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function ts(e,n){for(var t=n+"Capture",r=[];e!==null;){var s=e,a=s.stateNode;s.tag===5&&a!==null&&(s=a,a=Gt(e,t),a!=null&&r.unshift(pr(e,a,s)),a=Gt(e,n),a!=null&&r.push(pr(e,a,s))),e=e.return}return r}function Lt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function d1(e,n,t,r,s){for(var a=n._reactName,l=[];t!==null&&t!==r;){var f=t,d=f.alternate,g=f.stateNode;if(d!==null&&d===r)break;f.tag===5&&g!==null&&(f=g,s?(d=Gt(t,a),d!=null&&l.unshift(pr(t,d,f))):s||(d=Gt(t,a),d!=null&&l.push(pr(t,d,f)))),t=t.return}l.length!==0&&e.push({event:n,listeners:l})}var V2=/\r\n?/g,M2=/\u0000|\uFFFD/g;function p1(e){return(typeof e=="string"?e:""+e).replace(V2,`
`).replace(M2,"")}function rs(e,n,t){if(n=p1(n),p1(e)!==n&&t)throw Error(u(425))}function ss(){}var Na=null,Ta=null;function Ia(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Pa=typeof setTimeout=="function"?setTimeout:void 0,C2=typeof clearTimeout=="function"?clearTimeout:void 0,m1=typeof Promise=="function"?Promise:void 0,E2=typeof queueMicrotask=="function"?queueMicrotask:typeof m1<"u"?function(e){return m1.resolve(null).then(e).catch(z2)}:Pa;function z2(e){setTimeout(function(){throw e})}function ba(e,n){var t=n,r=0;do{var s=t.nextSibling;if(e.removeChild(t),s&&s.nodeType===8)if(t=s.data,t==="/$"){if(r===0){e.removeChild(s),rr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=s}while(t);rr(n)}function Fn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function h1(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var jt=Math.random().toString(36).slice(2),xn="__reactFiber$"+jt,mr="__reactProps$"+jt,Qn="__reactContainer$"+jt,Ra="__reactEvents$"+jt,N2="__reactListeners$"+jt,T2="__reactHandles$"+jt;function rt(e){var n=e[xn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Qn]||t[xn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=h1(e);e!==null;){if(t=e[xn])return t;e=h1(e)}return n}e=t,t=e.parentNode}return null}function hr(e){return e=e[xn]||e[Qn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Qt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(u(33))}function as(e){return e[mr]||null}var Ua=[],wt=-1;function On(e){return{current:e}}function _e(e){0>wt||(e.current=Ua[wt],Ua[wt]=null,wt--)}function me(e,n){wt++,Ua[wt]=e.current,e.current=n}var An={},Fe=On(An),Ge=On(!1),st=An;function Dt(e,n){var t=e.type.contextTypes;if(!t)return An;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var s={},a;for(a in t)s[a]=n[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=s),s}function Ke(e){return e=e.childContextTypes,e!=null}function ls(){_e(Ge),_e(Fe)}function _1(e,n,t){if(Fe.current!==An)throw Error(u(168));me(Fe,n),me(Ge,t)}function g1(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var s in r)if(!(s in n))throw Error(u(108,pe(e)||"Unknown",s));return b({},t,r)}function is(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||An,st=Fe.current,me(Fe,e),me(Ge,Ge.current),!0}function y1(e,n,t){var r=e.stateNode;if(!r)throw Error(u(169));t?(e=g1(e,n,st),r.__reactInternalMemoizedMergedChildContext=e,_e(Ge),_e(Fe),me(Fe,e)):_e(Ge),me(Ge,t)}var wn=null,os=!1,Fa=!1;function k1(e){wn===null?wn=[e]:wn.push(e)}function I2(e){os=!0,k1(e)}function $n(){if(!Fa&&wn!==null){Fa=!0;var e=0,n=ue;try{var t=wn;for(ue=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}wn=null,os=!1}catch(s){throw wn!==null&&(wn=wn.slice(e+1)),vi(oa,$n),s}finally{ue=n,Fa=!1}}return null}var Vt=[],Mt=0,us=null,fs=0,an=[],ln=0,at=null,Dn=1,Vn="";function lt(e,n){Vt[Mt++]=fs,Vt[Mt++]=us,us=e,fs=n}function x1(e,n,t){an[ln++]=Dn,an[ln++]=Vn,an[ln++]=at,at=e;var r=Dn;e=Vn;var s=32-dn(r)-1;r&=~(1<<s),t+=1;var a=32-dn(n)+s;if(30<a){var l=s-s%5;a=(r&(1<<l)-1).toString(32),r>>=l,s-=l,Dn=1<<32-dn(n)+s|t<<s|r,Vn=a+e}else Dn=1<<a|t<<s|r,Vn=e}function Oa(e){e.return!==null&&(lt(e,1),x1(e,1,0))}function Aa(e){for(;e===us;)us=Vt[--Mt],Vt[Mt]=null,fs=Vt[--Mt],Vt[Mt]=null;for(;e===at;)at=an[--ln],an[ln]=null,Vn=an[--ln],an[ln]=null,Dn=an[--ln],an[ln]=null}var tn=null,rn=null,ke=!1,mn=null;function v1(e,n){var t=cn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function S1(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,tn=e,rn=Fn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,tn=e,rn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=at!==null?{id:Dn,overflow:Vn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=cn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,tn=e,rn=null,!0):!1;default:return!1}}function $a(e){return(e.mode&1)!==0&&(e.flags&128)===0}function qa(e){if(ke){var n=rn;if(n){var t=n;if(!S1(e,n)){if($a(e))throw Error(u(418));n=Fn(t.nextSibling);var r=tn;n&&S1(e,n)?v1(r,t):(e.flags=e.flags&-4097|2,ke=!1,tn=e)}}else{if($a(e))throw Error(u(418));e.flags=e.flags&-4097|2,ke=!1,tn=e}}}function L1(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;tn=e}function cs(e){if(e!==tn)return!1;if(!ke)return L1(e),ke=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Ia(e.type,e.memoizedProps)),n&&(n=rn)){if($a(e))throw j1(),Error(u(418));for(;n;)v1(e,n),n=Fn(n.nextSibling)}if(L1(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){rn=Fn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}rn=null}}else rn=tn?Fn(e.stateNode.nextSibling):null;return!0}function j1(){for(var e=rn;e;)e=Fn(e.nextSibling)}function Ct(){rn=tn=null,ke=!1}function Ba(e){mn===null?mn=[e]:mn.push(e)}var P2=ce.ReactCurrentBatchConfig;function _r(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(u(309));var r=t.stateNode}if(!r)throw Error(u(147,e));var s=r,a=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===a?n.ref:(n=function(l){var f=s.refs;l===null?delete f[a]:f[a]=l},n._stringRef=a,n)}if(typeof e!="string")throw Error(u(284));if(!t._owner)throw Error(u(290,e))}return e}function ds(e,n){throw e=Object.prototype.toString.call(n),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Q1(e){var n=e._init;return n(e._payload)}function w1(e){function n(h,p){if(e){var _=h.deletions;_===null?(h.deletions=[p],h.flags|=16):_.push(p)}}function t(h,p){if(!e)return null;for(;p!==null;)n(h,p),p=p.sibling;return null}function r(h,p){for(h=new Map;p!==null;)p.key!==null?h.set(p.key,p):h.set(p.index,p),p=p.sibling;return h}function s(h,p){return h=Xn(h,p),h.index=0,h.sibling=null,h}function a(h,p,_){return h.index=_,e?(_=h.alternate,_!==null?(_=_.index,_<p?(h.flags|=2,p):_):(h.flags|=2,p)):(h.flags|=1048576,p)}function l(h){return e&&h.alternate===null&&(h.flags|=2),h}function f(h,p,_,V){return p===null||p.tag!==6?(p=Pl(_,h.mode,V),p.return=h,p):(p=s(p,_),p.return=h,p)}function d(h,p,_,V){var A=_.type;return A===Ee?j(h,p,_.props.children,V,_.key):p!==null&&(p.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===fe&&Q1(A)===p.type)?(V=s(p,_.props),V.ref=_r(h,p,_),V.return=h,V):(V=Ps(_.type,_.key,_.props,null,h.mode,V),V.ref=_r(h,p,_),V.return=h,V)}function g(h,p,_,V){return p===null||p.tag!==4||p.stateNode.containerInfo!==_.containerInfo||p.stateNode.implementation!==_.implementation?(p=bl(_,h.mode,V),p.return=h,p):(p=s(p,_.children||[]),p.return=h,p)}function j(h,p,_,V,A){return p===null||p.tag!==7?(p=mt(_,h.mode,V,A),p.return=h,p):(p=s(p,_),p.return=h,p)}function w(h,p,_){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Pl(""+p,h.mode,_),p.return=h,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case De:return _=Ps(p.type,p.key,p.props,null,h.mode,_),_.ref=_r(h,null,p),_.return=h,_;case ge:return p=bl(p,h.mode,_),p.return=h,p;case fe:var V=p._init;return w(h,V(p._payload),_)}if(Bt(p)||G(p))return p=mt(p,h.mode,_,null),p.return=h,p;ds(h,p)}return null}function S(h,p,_,V){var A=p!==null?p.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return A!==null?null:f(h,p,""+_,V);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case De:return _.key===A?d(h,p,_,V):null;case ge:return _.key===A?g(h,p,_,V):null;case fe:return A=_._init,S(h,p,A(_._payload),V)}if(Bt(_)||G(_))return A!==null?null:j(h,p,_,V,null);ds(h,_)}return null}function T(h,p,_,V,A){if(typeof V=="string"&&V!==""||typeof V=="number")return h=h.get(_)||null,f(p,h,""+V,A);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case De:return h=h.get(V.key===null?_:V.key)||null,d(p,h,V,A);case ge:return h=h.get(V.key===null?_:V.key)||null,g(p,h,V,A);case fe:var B=V._init;return T(h,p,_,B(V._payload),A)}if(Bt(V)||G(V))return h=h.get(_)||null,j(p,h,V,A,null);ds(p,V)}return null}function R(h,p,_,V){for(var A=null,B=null,W=p,K=p=0,Ie=null;W!==null&&K<_.length;K++){W.index>K?(Ie=W,W=null):Ie=W.sibling;var le=S(h,W,_[K],V);if(le===null){W===null&&(W=Ie);break}e&&W&&le.alternate===null&&n(h,W),p=a(le,p,K),B===null?A=le:B.sibling=le,B=le,W=Ie}if(K===_.length)return t(h,W),ke&&lt(h,K),A;if(W===null){for(;K<_.length;K++)W=w(h,_[K],V),W!==null&&(p=a(W,p,K),B===null?A=W:B.sibling=W,B=W);return ke&&lt(h,K),A}for(W=r(h,W);K<_.length;K++)Ie=T(W,h,K,_[K],V),Ie!==null&&(e&&Ie.alternate!==null&&W.delete(Ie.key===null?K:Ie.key),p=a(Ie,p,K),B===null?A=Ie:B.sibling=Ie,B=Ie);return e&&W.forEach(function(Jn){return n(h,Jn)}),ke&&lt(h,K),A}function F(h,p,_,V){var A=G(_);if(typeof A!="function")throw Error(u(150));if(_=A.call(_),_==null)throw Error(u(151));for(var B=A=null,W=p,K=p=0,Ie=null,le=_.next();W!==null&&!le.done;K++,le=_.next()){W.index>K?(Ie=W,W=null):Ie=W.sibling;var Jn=S(h,W,le.value,V);if(Jn===null){W===null&&(W=Ie);break}e&&W&&Jn.alternate===null&&n(h,W),p=a(Jn,p,K),B===null?A=Jn:B.sibling=Jn,B=Jn,W=Ie}if(le.done)return t(h,W),ke&&lt(h,K),A;if(W===null){for(;!le.done;K++,le=_.next())le=w(h,le.value,V),le!==null&&(p=a(le,p,K),B===null?A=le:B.sibling=le,B=le);return ke&&lt(h,K),A}for(W=r(h,W);!le.done;K++,le=_.next())le=T(W,h,K,le.value,V),le!==null&&(e&&le.alternate!==null&&W.delete(le.key===null?K:le.key),p=a(le,p,K),B===null?A=le:B.sibling=le,B=le);return e&&W.forEach(function(h0){return n(h,h0)}),ke&&lt(h,K),A}function we(h,p,_,V){if(typeof _=="object"&&_!==null&&_.type===Ee&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case De:e:{for(var A=_.key,B=p;B!==null;){if(B.key===A){if(A=_.type,A===Ee){if(B.tag===7){t(h,B.sibling),p=s(B,_.props.children),p.return=h,h=p;break e}}else if(B.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===fe&&Q1(A)===B.type){t(h,B.sibling),p=s(B,_.props),p.ref=_r(h,B,_),p.return=h,h=p;break e}t(h,B);break}else n(h,B);B=B.sibling}_.type===Ee?(p=mt(_.props.children,h.mode,V,_.key),p.return=h,h=p):(V=Ps(_.type,_.key,_.props,null,h.mode,V),V.ref=_r(h,p,_),V.return=h,h=V)}return l(h);case ge:e:{for(B=_.key;p!==null;){if(p.key===B)if(p.tag===4&&p.stateNode.containerInfo===_.containerInfo&&p.stateNode.implementation===_.implementation){t(h,p.sibling),p=s(p,_.children||[]),p.return=h,h=p;break e}else{t(h,p);break}else n(h,p);p=p.sibling}p=bl(_,h.mode,V),p.return=h,h=p}return l(h);case fe:return B=_._init,we(h,p,B(_._payload),V)}if(Bt(_))return R(h,p,_,V);if(G(_))return F(h,p,_,V);ds(h,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,p!==null&&p.tag===6?(t(h,p.sibling),p=s(p,_),p.return=h,h=p):(t(h,p),p=Pl(_,h.mode,V),p.return=h,h=p),l(h)):t(h,p)}return we}var Et=w1(!0),D1=w1(!1),ps=On(null),ms=null,zt=null,Wa=null;function Ha(){Wa=zt=ms=null}function Ga(e){var n=ps.current;_e(ps),e._currentValue=n}function Ka(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Nt(e,n){ms=e,Wa=zt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(Ye=!0),e.firstContext=null)}function on(e){var n=e._currentValue;if(Wa!==e)if(e={context:e,memoizedValue:n,next:null},zt===null){if(ms===null)throw Error(u(308));zt=e,ms.dependencies={lanes:0,firstContext:e}}else zt=zt.next=e;return n}var it=null;function Ya(e){it===null?it=[e]:it.push(e)}function V1(e,n,t,r){var s=n.interleaved;return s===null?(t.next=t,Ya(n)):(t.next=s.next,s.next=t),n.interleaved=t,Mn(e,r)}function Mn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var qn=!1;function Xa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function M1(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Cn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Bn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(te&2)!==0){var s=r.pending;return s===null?n.next=n:(n.next=s.next,s.next=n),r.pending=n,Mn(e,t)}return s=r.interleaved,s===null?(n.next=n,Ya(r)):(n.next=s.next,s.next=n),r.interleaved=n,Mn(e,t)}function hs(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,ca(e,t)}}function C1(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var s=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var l={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?s=a=l:a=a.next=l,t=t.next}while(t!==null);a===null?s=a=n:a=a.next=n}else s=a=n;t={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function _s(e,n,t,r){var s=e.updateQueue;qn=!1;var a=s.firstBaseUpdate,l=s.lastBaseUpdate,f=s.shared.pending;if(f!==null){s.shared.pending=null;var d=f,g=d.next;d.next=null,l===null?a=g:l.next=g,l=d;var j=e.alternate;j!==null&&(j=j.updateQueue,f=j.lastBaseUpdate,f!==l&&(f===null?j.firstBaseUpdate=g:f.next=g,j.lastBaseUpdate=d))}if(a!==null){var w=s.baseState;l=0,j=g=d=null,f=a;do{var S=f.lane,T=f.eventTime;if((r&S)===S){j!==null&&(j=j.next={eventTime:T,lane:0,tag:f.tag,payload:f.payload,callback:f.callback,next:null});e:{var R=e,F=f;switch(S=n,T=t,F.tag){case 1:if(R=F.payload,typeof R=="function"){w=R.call(T,w,S);break e}w=R;break e;case 3:R.flags=R.flags&-65537|128;case 0:if(R=F.payload,S=typeof R=="function"?R.call(T,w,S):R,S==null)break e;w=b({},w,S);break e;case 2:qn=!0}}f.callback!==null&&f.lane!==0&&(e.flags|=64,S=s.effects,S===null?s.effects=[f]:S.push(f))}else T={eventTime:T,lane:S,tag:f.tag,payload:f.payload,callback:f.callback,next:null},j===null?(g=j=T,d=w):j=j.next=T,l|=S;if(f=f.next,f===null){if(f=s.shared.pending,f===null)break;S=f,f=S.next,S.next=null,s.lastBaseUpdate=S,s.shared.pending=null}}while(!0);if(j===null&&(d=w),s.baseState=d,s.firstBaseUpdate=g,s.lastBaseUpdate=j,n=s.shared.interleaved,n!==null){s=n;do l|=s.lane,s=s.next;while(s!==n)}else a===null&&(s.shared.lanes=0);ft|=l,e.lanes=l,e.memoizedState=w}}function E1(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],s=r.callback;if(s!==null){if(r.callback=null,r=t,typeof s!="function")throw Error(u(191,s));s.call(r)}}}var gr={},vn=On(gr),yr=On(gr),kr=On(gr);function ot(e){if(e===gr)throw Error(u(174));return e}function Ja(e,n){switch(me(kr,n),me(yr,e),me(vn,gr),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Zs(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Zs(n,e)}_e(vn),me(vn,n)}function Tt(){_e(vn),_e(yr),_e(kr)}function z1(e){ot(kr.current);var n=ot(vn.current),t=Zs(n,e.type);n!==t&&(me(yr,e),me(vn,t))}function Za(e){yr.current===e&&(_e(vn),_e(yr))}var ve=On(0);function gs(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var el=[];function nl(){for(var e=0;e<el.length;e++)el[e]._workInProgressVersionPrimary=null;el.length=0}var ys=ce.ReactCurrentDispatcher,tl=ce.ReactCurrentBatchConfig,ut=0,Se=null,Me=null,Ne=null,ks=!1,xr=!1,vr=0,b2=0;function Oe(){throw Error(u(321))}function rl(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!pn(e[t],n[t]))return!1;return!0}function sl(e,n,t,r,s,a){if(ut=a,Se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ys.current=e===null||e.memoizedState===null?O2:A2,e=t(r,s),xr){a=0;do{if(xr=!1,vr=0,25<=a)throw Error(u(301));a+=1,Ne=Me=null,n.updateQueue=null,ys.current=$2,e=t(r,s)}while(xr)}if(ys.current=Ss,n=Me!==null&&Me.next!==null,ut=0,Ne=Me=Se=null,ks=!1,n)throw Error(u(300));return e}function al(){var e=vr!==0;return vr=0,e}function Sn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ne===null?Se.memoizedState=Ne=e:Ne=Ne.next=e,Ne}function un(){if(Me===null){var e=Se.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var n=Ne===null?Se.memoizedState:Ne.next;if(n!==null)Ne=n,Me=e;else{if(e===null)throw Error(u(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},Ne===null?Se.memoizedState=Ne=e:Ne=Ne.next=e}return Ne}function Sr(e,n){return typeof n=="function"?n(e):n}function ll(e){var n=un(),t=n.queue;if(t===null)throw Error(u(311));t.lastRenderedReducer=e;var r=Me,s=r.baseQueue,a=t.pending;if(a!==null){if(s!==null){var l=s.next;s.next=a.next,a.next=l}r.baseQueue=s=a,t.pending=null}if(s!==null){a=s.next,r=r.baseState;var f=l=null,d=null,g=a;do{var j=g.lane;if((ut&j)===j)d!==null&&(d=d.next={lane:0,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),r=g.hasEagerState?g.eagerState:e(r,g.action);else{var w={lane:j,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null};d===null?(f=d=w,l=r):d=d.next=w,Se.lanes|=j,ft|=j}g=g.next}while(g!==null&&g!==a);d===null?l=r:d.next=f,pn(r,n.memoizedState)||(Ye=!0),n.memoizedState=r,n.baseState=l,n.baseQueue=d,t.lastRenderedState=r}if(e=t.interleaved,e!==null){s=e;do a=s.lane,Se.lanes|=a,ft|=a,s=s.next;while(s!==e)}else s===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function il(e){var n=un(),t=n.queue;if(t===null)throw Error(u(311));t.lastRenderedReducer=e;var r=t.dispatch,s=t.pending,a=n.memoizedState;if(s!==null){t.pending=null;var l=s=s.next;do a=e(a,l.action),l=l.next;while(l!==s);pn(a,n.memoizedState)||(Ye=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),t.lastRenderedState=a}return[a,r]}function N1(){}function T1(e,n){var t=Se,r=un(),s=n(),a=!pn(r.memoizedState,s);if(a&&(r.memoizedState=s,Ye=!0),r=r.queue,ol(b1.bind(null,t,r,e),[e]),r.getSnapshot!==n||a||Ne!==null&&Ne.memoizedState.tag&1){if(t.flags|=2048,Lr(9,P1.bind(null,t,r,s,n),void 0,null),Te===null)throw Error(u(349));(ut&30)!==0||I1(t,n,s)}return s}function I1(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Se.updateQueue,n===null?(n={lastEffect:null,stores:null},Se.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function P1(e,n,t,r){n.value=t,n.getSnapshot=r,R1(n)&&U1(e)}function b1(e,n,t){return t(function(){R1(n)&&U1(e)})}function R1(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!pn(e,t)}catch{return!0}}function U1(e){var n=Mn(e,1);n!==null&&yn(n,e,1,-1)}function F1(e){var n=Sn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Sr,lastRenderedState:e},n.queue=e,e=e.dispatch=F2.bind(null,Se,e),[n.memoizedState,e]}function Lr(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=Se.updateQueue,n===null?(n={lastEffect:null,stores:null},Se.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function O1(){return un().memoizedState}function xs(e,n,t,r){var s=Sn();Se.flags|=e,s.memoizedState=Lr(1|n,t,void 0,r===void 0?null:r)}function vs(e,n,t,r){var s=un();r=r===void 0?null:r;var a=void 0;if(Me!==null){var l=Me.memoizedState;if(a=l.destroy,r!==null&&rl(r,l.deps)){s.memoizedState=Lr(n,t,a,r);return}}Se.flags|=e,s.memoizedState=Lr(1|n,t,a,r)}function A1(e,n){return xs(8390656,8,e,n)}function ol(e,n){return vs(2048,8,e,n)}function $1(e,n){return vs(4,2,e,n)}function q1(e,n){return vs(4,4,e,n)}function B1(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function W1(e,n,t){return t=t!=null?t.concat([e]):null,vs(4,4,B1.bind(null,n,e),t)}function ul(){}function H1(e,n){var t=un();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&rl(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function G1(e,n){var t=un();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&rl(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function K1(e,n,t){return(ut&21)===0?(e.baseState&&(e.baseState=!1,Ye=!0),e.memoizedState=t):(pn(t,n)||(t=Qi(),Se.lanes|=t,ft|=t,e.baseState=!0),n)}function R2(e,n){var t=ue;ue=t!==0&&4>t?t:4,e(!0);var r=tl.transition;tl.transition={};try{e(!1),n()}finally{ue=t,tl.transition=r}}function Y1(){return un().memoizedState}function U2(e,n,t){var r=Kn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},X1(e))J1(n,t);else if(t=V1(e,n,t,r),t!==null){var s=We();yn(t,e,r,s),Z1(t,n,r)}}function F2(e,n,t){var r=Kn(e),s={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(X1(e))J1(n,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var l=n.lastRenderedState,f=a(l,t);if(s.hasEagerState=!0,s.eagerState=f,pn(f,l)){var d=n.interleaved;d===null?(s.next=s,Ya(n)):(s.next=d.next,d.next=s),n.interleaved=s;return}}catch{}finally{}t=V1(e,n,s,r),t!==null&&(s=We(),yn(t,e,r,s),Z1(t,n,r))}}function X1(e){var n=e.alternate;return e===Se||n!==null&&n===Se}function J1(e,n){xr=ks=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Z1(e,n,t){if((t&4194240)!==0){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,ca(e,t)}}var Ss={readContext:on,useCallback:Oe,useContext:Oe,useEffect:Oe,useImperativeHandle:Oe,useInsertionEffect:Oe,useLayoutEffect:Oe,useMemo:Oe,useReducer:Oe,useRef:Oe,useState:Oe,useDebugValue:Oe,useDeferredValue:Oe,useTransition:Oe,useMutableSource:Oe,useSyncExternalStore:Oe,useId:Oe,unstable_isNewReconciler:!1},O2={readContext:on,useCallback:function(e,n){return Sn().memoizedState=[e,n===void 0?null:n],e},useContext:on,useEffect:A1,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,xs(4194308,4,B1.bind(null,n,e),t)},useLayoutEffect:function(e,n){return xs(4194308,4,e,n)},useInsertionEffect:function(e,n){return xs(4,2,e,n)},useMemo:function(e,n){var t=Sn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Sn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=U2.bind(null,Se,e),[r.memoizedState,e]},useRef:function(e){var n=Sn();return e={current:e},n.memoizedState=e},useState:F1,useDebugValue:ul,useDeferredValue:function(e){return Sn().memoizedState=e},useTransition:function(){var e=F1(!1),n=e[0];return e=R2.bind(null,e[1]),Sn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=Se,s=Sn();if(ke){if(t===void 0)throw Error(u(407));t=t()}else{if(t=n(),Te===null)throw Error(u(349));(ut&30)!==0||I1(r,n,t)}s.memoizedState=t;var a={value:t,getSnapshot:n};return s.queue=a,A1(b1.bind(null,r,a,e),[e]),r.flags|=2048,Lr(9,P1.bind(null,r,a,t,n),void 0,null),t},useId:function(){var e=Sn(),n=Te.identifierPrefix;if(ke){var t=Vn,r=Dn;t=(r&~(1<<32-dn(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=vr++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=b2++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},A2={readContext:on,useCallback:H1,useContext:on,useEffect:ol,useImperativeHandle:W1,useInsertionEffect:$1,useLayoutEffect:q1,useMemo:G1,useReducer:ll,useRef:O1,useState:function(){return ll(Sr)},useDebugValue:ul,useDeferredValue:function(e){var n=un();return K1(n,Me.memoizedState,e)},useTransition:function(){var e=ll(Sr)[0],n=un().memoizedState;return[e,n]},useMutableSource:N1,useSyncExternalStore:T1,useId:Y1,unstable_isNewReconciler:!1},$2={readContext:on,useCallback:H1,useContext:on,useEffect:ol,useImperativeHandle:W1,useInsertionEffect:$1,useLayoutEffect:q1,useMemo:G1,useReducer:il,useRef:O1,useState:function(){return il(Sr)},useDebugValue:ul,useDeferredValue:function(e){var n=un();return Me===null?n.memoizedState=e:K1(n,Me.memoizedState,e)},useTransition:function(){var e=il(Sr)[0],n=un().memoizedState;return[e,n]},useMutableSource:N1,useSyncExternalStore:T1,useId:Y1,unstable_isNewReconciler:!1};function hn(e,n){if(e&&e.defaultProps){n=b({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function fl(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:b({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Ls={isMounted:function(e){return(e=e._reactInternals)?tt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=We(),s=Kn(e),a=Cn(r,s);a.payload=n,t!=null&&(a.callback=t),n=Bn(e,a,s),n!==null&&(yn(n,e,s,r),hs(n,e,s))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=We(),s=Kn(e),a=Cn(r,s);a.tag=1,a.payload=n,t!=null&&(a.callback=t),n=Bn(e,a,s),n!==null&&(yn(n,e,s,r),hs(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=We(),r=Kn(e),s=Cn(t,r);s.tag=2,n!=null&&(s.callback=n),n=Bn(e,s,r),n!==null&&(yn(n,e,r,t),hs(n,e,r))}};function eo(e,n,t,r,s,a,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,l):n.prototype&&n.prototype.isPureReactComponent?!ur(t,r)||!ur(s,a):!0}function no(e,n,t){var r=!1,s=An,a=n.contextType;return typeof a=="object"&&a!==null?a=on(a):(s=Ke(n)?st:Fe.current,r=n.contextTypes,a=(r=r!=null)?Dt(e,s):An),n=new n(t,a),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ls,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=a),n}function to(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Ls.enqueueReplaceState(n,n.state,null)}function cl(e,n,t,r){var s=e.stateNode;s.props=t,s.state=e.memoizedState,s.refs={},Xa(e);var a=n.contextType;typeof a=="object"&&a!==null?s.context=on(a):(a=Ke(n)?st:Fe.current,s.context=Dt(e,a)),s.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(fl(e,n,a,t),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(n=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),n!==s.state&&Ls.enqueueReplaceState(s,s.state,null),_s(e,t,s,r),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function It(e,n){try{var t="",r=n;do t+=se(r),r=r.return;while(r);var s=t}catch(a){s=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:n,stack:s,digest:null}}function dl(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function pl(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var q2=typeof WeakMap=="function"?WeakMap:Map;function ro(e,n,t){t=Cn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Cs||(Cs=!0,Vl=r),pl(e,n)},t}function so(e,n,t){t=Cn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var s=n.value;t.payload=function(){return r(s)},t.callback=function(){pl(e,n)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){pl(e,n),typeof r!="function"&&(Hn===null?Hn=new Set([this]):Hn.add(this));var l=n.stack;this.componentDidCatch(n.value,{componentStack:l!==null?l:""})}),t}function ao(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new q2;var s=new Set;r.set(n,s)}else s=r.get(n),s===void 0&&(s=new Set,r.set(n,s));s.has(t)||(s.add(t),e=s0.bind(null,e,n,t),n.then(e,e))}function lo(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function io(e,n,t,r,s){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Cn(-1,1),n.tag=2,Bn(t,n,1))),t.lanes|=1),e):(e.flags|=65536,e.lanes=s,e)}var B2=ce.ReactCurrentOwner,Ye=!1;function Be(e,n,t,r){n.child=e===null?D1(n,null,t,r):Et(n,e.child,t,r)}function oo(e,n,t,r,s){t=t.render;var a=n.ref;return Nt(n,s),r=sl(e,n,t,r,a,s),t=al(),e!==null&&!Ye?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~s,En(e,n,s)):(ke&&t&&Oa(n),n.flags|=1,Be(e,n,r,s),n.child)}function uo(e,n,t,r,s){if(e===null){var a=t.type;return typeof a=="function"&&!Il(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=a,fo(e,n,a,r,s)):(e=Ps(t.type,null,r,n,n.mode,s),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,(e.lanes&s)===0){var l=a.memoizedProps;if(t=t.compare,t=t!==null?t:ur,t(l,r)&&e.ref===n.ref)return En(e,n,s)}return n.flags|=1,e=Xn(a,r),e.ref=n.ref,e.return=n,n.child=e}function fo(e,n,t,r,s){if(e!==null){var a=e.memoizedProps;if(ur(a,r)&&e.ref===n.ref)if(Ye=!1,n.pendingProps=r=a,(e.lanes&s)!==0)(e.flags&131072)!==0&&(Ye=!0);else return n.lanes=e.lanes,En(e,n,s)}return ml(e,n,t,r,s)}function co(e,n,t){var r=n.pendingProps,s=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},me(bt,sn),sn|=t;else{if((t&1073741824)===0)return e=a!==null?a.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,me(bt,sn),sn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:t,me(bt,sn),sn|=r}else a!==null?(r=a.baseLanes|t,n.memoizedState=null):r=t,me(bt,sn),sn|=r;return Be(e,n,s,t),n.child}function po(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function ml(e,n,t,r,s){var a=Ke(t)?st:Fe.current;return a=Dt(n,a),Nt(n,s),t=sl(e,n,t,r,a,s),r=al(),e!==null&&!Ye?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~s,En(e,n,s)):(ke&&r&&Oa(n),n.flags|=1,Be(e,n,t,s),n.child)}function mo(e,n,t,r,s){if(Ke(t)){var a=!0;is(n)}else a=!1;if(Nt(n,s),n.stateNode===null)Qs(e,n),no(n,t,r),cl(n,t,r,s),r=!0;else if(e===null){var l=n.stateNode,f=n.memoizedProps;l.props=f;var d=l.context,g=t.contextType;typeof g=="object"&&g!==null?g=on(g):(g=Ke(t)?st:Fe.current,g=Dt(n,g));var j=t.getDerivedStateFromProps,w=typeof j=="function"||typeof l.getSnapshotBeforeUpdate=="function";w||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(f!==r||d!==g)&&to(n,l,r,g),qn=!1;var S=n.memoizedState;l.state=S,_s(n,r,l,s),d=n.memoizedState,f!==r||S!==d||Ge.current||qn?(typeof j=="function"&&(fl(n,t,j,r),d=n.memoizedState),(f=qn||eo(n,t,f,r,S,d,g))?(w||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(n.flags|=4194308)):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=d),l.props=r,l.state=d,l.context=g,r=f):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{l=n.stateNode,M1(e,n),f=n.memoizedProps,g=n.type===n.elementType?f:hn(n.type,f),l.props=g,w=n.pendingProps,S=l.context,d=t.contextType,typeof d=="object"&&d!==null?d=on(d):(d=Ke(t)?st:Fe.current,d=Dt(n,d));var T=t.getDerivedStateFromProps;(j=typeof T=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(f!==w||S!==d)&&to(n,l,r,d),qn=!1,S=n.memoizedState,l.state=S,_s(n,r,l,s);var R=n.memoizedState;f!==w||S!==R||Ge.current||qn?(typeof T=="function"&&(fl(n,t,T,r),R=n.memoizedState),(g=qn||eo(n,t,g,r,S,R,d)||!1)?(j||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,R,d),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,R,d)),typeof l.componentDidUpdate=="function"&&(n.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof l.componentDidUpdate!="function"||f===e.memoizedProps&&S===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&S===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=R),l.props=r,l.state=R,l.context=d,r=g):(typeof l.componentDidUpdate!="function"||f===e.memoizedProps&&S===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&S===e.memoizedState||(n.flags|=1024),r=!1)}return hl(e,n,t,r,a,s)}function hl(e,n,t,r,s,a){po(e,n);var l=(n.flags&128)!==0;if(!r&&!l)return s&&y1(n,t,!1),En(e,n,a);r=n.stateNode,B2.current=n;var f=l&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&l?(n.child=Et(n,e.child,null,a),n.child=Et(n,null,f,a)):Be(e,n,f,a),n.memoizedState=r.state,s&&y1(n,t,!0),n.child}function ho(e){var n=e.stateNode;n.pendingContext?_1(e,n.pendingContext,n.pendingContext!==n.context):n.context&&_1(e,n.context,!1),Ja(e,n.containerInfo)}function _o(e,n,t,r,s){return Ct(),Ba(s),n.flags|=256,Be(e,n,t,r),n.child}var _l={dehydrated:null,treeContext:null,retryLane:0};function gl(e){return{baseLanes:e,cachePool:null,transitions:null}}function go(e,n,t){var r=n.pendingProps,s=ve.current,a=!1,l=(n.flags&128)!==0,f;if((f=l)||(f=e!==null&&e.memoizedState===null?!1:(s&2)!==0),f?(a=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),me(ve,s&1),e===null)return qa(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(l=r.children,e=r.fallback,a?(r=n.mode,a=n.child,l={mode:"hidden",children:l},(r&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=l):a=bs(l,r,0,null),e=mt(e,r,t,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=gl(t),n.memoizedState=_l,e):yl(n,l));if(s=e.memoizedState,s!==null&&(f=s.dehydrated,f!==null))return W2(e,n,l,r,f,s,t);if(a){a=r.fallback,l=n.mode,s=e.child,f=s.sibling;var d={mode:"hidden",children:r.children};return(l&1)===0&&n.child!==s?(r=n.child,r.childLanes=0,r.pendingProps=d,n.deletions=null):(r=Xn(s,d),r.subtreeFlags=s.subtreeFlags&14680064),f!==null?a=Xn(f,a):(a=mt(a,l,t,null),a.flags|=2),a.return=n,r.return=n,r.sibling=a,n.child=r,r=a,a=n.child,l=e.child.memoizedState,l=l===null?gl(t):{baseLanes:l.baseLanes|t,cachePool:null,transitions:l.transitions},a.memoizedState=l,a.childLanes=e.childLanes&~t,n.memoizedState=_l,r}return a=e.child,e=a.sibling,r=Xn(a,{mode:"visible",children:r.children}),(n.mode&1)===0&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function yl(e,n){return n=bs({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function js(e,n,t,r){return r!==null&&Ba(r),Et(n,e.child,null,t),e=yl(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function W2(e,n,t,r,s,a,l){if(t)return n.flags&256?(n.flags&=-257,r=dl(Error(u(422))),js(e,n,l,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(a=r.fallback,s=n.mode,r=bs({mode:"visible",children:r.children},s,0,null),a=mt(a,s,l,null),a.flags|=2,r.return=n,a.return=n,r.sibling=a,n.child=r,(n.mode&1)!==0&&Et(n,e.child,null,l),n.child.memoizedState=gl(l),n.memoizedState=_l,a);if((n.mode&1)===0)return js(e,n,l,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var f=r.dgst;return r=f,a=Error(u(419)),r=dl(a,r,void 0),js(e,n,l,r)}if(f=(l&e.childLanes)!==0,Ye||f){if(r=Te,r!==null){switch(l&-l){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=(s&(r.suspendedLanes|l))!==0?0:s,s!==0&&s!==a.retryLane&&(a.retryLane=s,Mn(e,s),yn(r,e,s,-1))}return Tl(),r=dl(Error(u(421))),js(e,n,l,r)}return s.data==="$?"?(n.flags|=128,n.child=e.child,n=a0.bind(null,e),s._reactRetry=n,null):(e=a.treeContext,rn=Fn(s.nextSibling),tn=n,ke=!0,mn=null,e!==null&&(an[ln++]=Dn,an[ln++]=Vn,an[ln++]=at,Dn=e.id,Vn=e.overflow,at=n),n=yl(n,r.children),n.flags|=4096,n)}function yo(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Ka(e.return,n,t)}function kl(e,n,t,r,s){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:s}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=s)}function ko(e,n,t){var r=n.pendingProps,s=r.revealOrder,a=r.tail;if(Be(e,n,r.children,t),r=ve.current,(r&2)!==0)r=r&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&yo(e,t,n);else if(e.tag===19)yo(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(me(ve,r),(n.mode&1)===0)n.memoizedState=null;else switch(s){case"forwards":for(t=n.child,s=null;t!==null;)e=t.alternate,e!==null&&gs(e)===null&&(s=t),t=t.sibling;t=s,t===null?(s=n.child,n.child=null):(s=t.sibling,t.sibling=null),kl(n,!1,s,t,a);break;case"backwards":for(t=null,s=n.child,n.child=null;s!==null;){if(e=s.alternate,e!==null&&gs(e)===null){n.child=s;break}e=s.sibling,s.sibling=t,t=s,s=e}kl(n,!0,t,null,a);break;case"together":kl(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Qs(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function En(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),ft|=n.lanes,(t&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(u(153));if(n.child!==null){for(e=n.child,t=Xn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Xn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function H2(e,n,t){switch(n.tag){case 3:ho(n),Ct();break;case 5:z1(n);break;case 1:Ke(n.type)&&is(n);break;case 4:Ja(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,s=n.memoizedProps.value;me(ps,r._currentValue),r._currentValue=s;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(me(ve,ve.current&1),n.flags|=128,null):(t&n.child.childLanes)!==0?go(e,n,t):(me(ve,ve.current&1),e=En(e,n,t),e!==null?e.sibling:null);me(ve,ve.current&1);break;case 19:if(r=(t&n.childLanes)!==0,(e.flags&128)!==0){if(r)return ko(e,n,t);n.flags|=128}if(s=n.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),me(ve,ve.current),r)break;return null;case 22:case 23:return n.lanes=0,co(e,n,t)}return En(e,n,t)}var xo,xl,vo,So;xo=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},xl=function(){},vo=function(e,n,t,r){var s=e.memoizedProps;if(s!==r){e=n.stateNode,ot(vn.current);var a=null;switch(t){case"input":s=Ks(e,s),r=Ks(e,r),a=[];break;case"select":s=b({},s,{value:void 0}),r=b({},r,{value:void 0}),a=[];break;case"textarea":s=Js(e,s),r=Js(e,r),a=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ss)}ea(t,r);var l;t=null;for(g in s)if(!r.hasOwnProperty(g)&&s.hasOwnProperty(g)&&s[g]!=null)if(g==="style"){var f=s[g];for(l in f)f.hasOwnProperty(l)&&(t||(t={}),t[l]="")}else g!=="dangerouslySetInnerHTML"&&g!=="children"&&g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(y.hasOwnProperty(g)?a||(a=[]):(a=a||[]).push(g,null));for(g in r){var d=r[g];if(f=s!=null?s[g]:void 0,r.hasOwnProperty(g)&&d!==f&&(d!=null||f!=null))if(g==="style")if(f){for(l in f)!f.hasOwnProperty(l)||d&&d.hasOwnProperty(l)||(t||(t={}),t[l]="");for(l in d)d.hasOwnProperty(l)&&f[l]!==d[l]&&(t||(t={}),t[l]=d[l])}else t||(a||(a=[]),a.push(g,t)),t=d;else g==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,f=f?f.__html:void 0,d!=null&&f!==d&&(a=a||[]).push(g,d)):g==="children"?typeof d!="string"&&typeof d!="number"||(a=a||[]).push(g,""+d):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&(y.hasOwnProperty(g)?(d!=null&&g==="onScroll"&&he("scroll",e),a||f===d||(a=[])):(a=a||[]).push(g,d))}t&&(a=a||[]).push("style",t);var g=a;(n.updateQueue=g)&&(n.flags|=4)}},So=function(e,n,t,r){t!==r&&(n.flags|=4)};function jr(e,n){if(!ke)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ae(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var s=e.child;s!==null;)t|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)t|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function G2(e,n,t){var r=n.pendingProps;switch(Aa(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ae(n),null;case 1:return Ke(n.type)&&ls(),Ae(n),null;case 3:return r=n.stateNode,Tt(),_e(Ge),_e(Fe),nl(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(cs(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,mn!==null&&(El(mn),mn=null))),xl(e,n),Ae(n),null;case 5:Za(n);var s=ot(kr.current);if(t=n.type,e!==null&&n.stateNode!=null)vo(e,n,t,r,s),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(u(166));return Ae(n),null}if(e=ot(vn.current),cs(n)){r=n.stateNode,t=n.type;var a=n.memoizedProps;switch(r[xn]=n,r[mr]=a,e=(n.mode&1)!==0,t){case"dialog":he("cancel",r),he("close",r);break;case"iframe":case"object":case"embed":he("load",r);break;case"video":case"audio":for(s=0;s<cr.length;s++)he(cr[s],r);break;case"source":he("error",r);break;case"img":case"image":case"link":he("error",r),he("load",r);break;case"details":he("toggle",r);break;case"input":ni(r,a),he("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},he("invalid",r);break;case"textarea":si(r,a),he("invalid",r)}ea(t,a),s=null;for(var l in a)if(a.hasOwnProperty(l)){var f=a[l];l==="children"?typeof f=="string"?r.textContent!==f&&(a.suppressHydrationWarning!==!0&&rs(r.textContent,f,e),s=["children",f]):typeof f=="number"&&r.textContent!==""+f&&(a.suppressHydrationWarning!==!0&&rs(r.textContent,f,e),s=["children",""+f]):y.hasOwnProperty(l)&&f!=null&&l==="onScroll"&&he("scroll",r)}switch(t){case"input":Tr(r),ri(r,a,!0);break;case"textarea":Tr(r),li(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=ss)}r=s,n.updateQueue=r,r!==null&&(n.flags|=4)}else{l=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ii(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(t,{is:r.is}):(e=l.createElement(t),t==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,t),e[xn]=n,e[mr]=r,xo(e,n,!1,!1),n.stateNode=e;e:{switch(l=na(t,r),t){case"dialog":he("cancel",e),he("close",e),s=r;break;case"iframe":case"object":case"embed":he("load",e),s=r;break;case"video":case"audio":for(s=0;s<cr.length;s++)he(cr[s],e);s=r;break;case"source":he("error",e),s=r;break;case"img":case"image":case"link":he("error",e),he("load",e),s=r;break;case"details":he("toggle",e),s=r;break;case"input":ni(e,r),s=Ks(e,r),he("invalid",e);break;case"option":s=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},s=b({},r,{value:void 0}),he("invalid",e);break;case"textarea":si(e,r),s=Js(e,r),he("invalid",e);break;default:s=r}ea(t,s),f=s;for(a in f)if(f.hasOwnProperty(a)){var d=f[a];a==="style"?fi(e,d):a==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,d!=null&&oi(e,d)):a==="children"?typeof d=="string"?(t!=="textarea"||d!=="")&&Wt(e,d):typeof d=="number"&&Wt(e,""+d):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(y.hasOwnProperty(a)?d!=null&&a==="onScroll"&&he("scroll",e):d!=null&&xe(e,a,d,l))}switch(t){case"input":Tr(e),ri(e,r,!1);break;case"textarea":Tr(e),li(e);break;case"option":r.value!=null&&e.setAttribute("value",""+oe(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?ht(e,!!r.multiple,a,!1):r.defaultValue!=null&&ht(e,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=ss)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Ae(n),null;case 6:if(e&&n.stateNode!=null)So(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(u(166));if(t=ot(kr.current),ot(vn.current),cs(n)){if(r=n.stateNode,t=n.memoizedProps,r[xn]=n,(a=r.nodeValue!==t)&&(e=tn,e!==null))switch(e.tag){case 3:rs(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&rs(r.nodeValue,t,(e.mode&1)!==0)}a&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[xn]=n,n.stateNode=r}return Ae(n),null;case 13:if(_e(ve),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ke&&rn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)j1(),Ct(),n.flags|=98560,a=!1;else if(a=cs(n),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(u(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(317));a[xn]=n}else Ct(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ae(n),a=!1}else mn!==null&&(El(mn),mn=null),a=!0;if(!a)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(ve.current&1)!==0?Ce===0&&(Ce=3):Tl())),n.updateQueue!==null&&(n.flags|=4),Ae(n),null);case 4:return Tt(),xl(e,n),e===null&&dr(n.stateNode.containerInfo),Ae(n),null;case 10:return Ga(n.type._context),Ae(n),null;case 17:return Ke(n.type)&&ls(),Ae(n),null;case 19:if(_e(ve),a=n.memoizedState,a===null)return Ae(n),null;if(r=(n.flags&128)!==0,l=a.rendering,l===null)if(r)jr(a,!1);else{if(Ce!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(l=gs(e),l!==null){for(n.flags|=128,jr(a,!1),r=l.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)a=t,e=r,a.flags&=14680066,l=a.alternate,l===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=l.childLanes,a.lanes=l.lanes,a.child=l.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=l.memoizedProps,a.memoizedState=l.memoizedState,a.updateQueue=l.updateQueue,a.type=l.type,e=l.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return me(ve,ve.current&1|2),n.child}e=e.sibling}a.tail!==null&&Qe()>Rt&&(n.flags|=128,r=!0,jr(a,!1),n.lanes=4194304)}else{if(!r)if(e=gs(l),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),jr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!l.alternate&&!ke)return Ae(n),null}else 2*Qe()-a.renderingStartTime>Rt&&t!==1073741824&&(n.flags|=128,r=!0,jr(a,!1),n.lanes=4194304);a.isBackwards?(l.sibling=n.child,n.child=l):(t=a.last,t!==null?t.sibling=l:n.child=l,a.last=l)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=Qe(),n.sibling=null,t=ve.current,me(ve,r?t&1|2:t&1),n):(Ae(n),null);case 22:case 23:return Nl(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&(n.mode&1)!==0?(sn&1073741824)!==0&&(Ae(n),n.subtreeFlags&6&&(n.flags|=8192)):Ae(n),null;case 24:return null;case 25:return null}throw Error(u(156,n.tag))}function K2(e,n){switch(Aa(n),n.tag){case 1:return Ke(n.type)&&ls(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Tt(),_e(Ge),_e(Fe),nl(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return Za(n),null;case 13:if(_e(ve),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(u(340));Ct()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return _e(ve),null;case 4:return Tt(),null;case 10:return Ga(n.type._context),null;case 22:case 23:return Nl(),null;case 24:return null;default:return null}}var ws=!1,$e=!1,Y2=typeof WeakSet=="function"?WeakSet:Set,P=null;function Pt(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){je(e,n,r)}else t.current=null}function vl(e,n,t){try{t()}catch(r){je(e,n,r)}}var Lo=!1;function X2(e,n){if(Na=Wr,e=e1(),Qa(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var s=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break e}var l=0,f=-1,d=-1,g=0,j=0,w=e,S=null;n:for(;;){for(var T;w!==t||s!==0&&w.nodeType!==3||(f=l+s),w!==a||r!==0&&w.nodeType!==3||(d=l+r),w.nodeType===3&&(l+=w.nodeValue.length),(T=w.firstChild)!==null;)S=w,w=T;for(;;){if(w===e)break n;if(S===t&&++g===s&&(f=l),S===a&&++j===r&&(d=l),(T=w.nextSibling)!==null)break;w=S,S=w.parentNode}w=T}t=f===-1||d===-1?null:{start:f,end:d}}else t=null}t=t||{start:0,end:0}}else t=null;for(Ta={focusedElem:e,selectionRange:t},Wr=!1,P=n;P!==null;)if(n=P,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,P=e;else for(;P!==null;){n=P;try{var R=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(R!==null){var F=R.memoizedProps,we=R.memoizedState,h=n.stateNode,p=h.getSnapshotBeforeUpdate(n.elementType===n.type?F:hn(n.type,F),we);h.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var _=n.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(u(163))}}catch(V){je(n,n.return,V)}if(e=n.sibling,e!==null){e.return=n.return,P=e;break}P=n.return}return R=Lo,Lo=!1,R}function Qr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&e)===e){var a=s.destroy;s.destroy=void 0,a!==void 0&&vl(n,t,a)}s=s.next}while(s!==r)}}function Ds(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Sl(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function jo(e){var n=e.alternate;n!==null&&(e.alternate=null,jo(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[xn],delete n[mr],delete n[Ra],delete n[N2],delete n[T2])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Qo(e){return e.tag===5||e.tag===3||e.tag===4}function wo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Qo(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ll(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ss));else if(r!==4&&(e=e.child,e!==null))for(Ll(e,n,t),e=e.sibling;e!==null;)Ll(e,n,t),e=e.sibling}function jl(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(jl(e,n,t),e=e.sibling;e!==null;)jl(e,n,t),e=e.sibling}var be=null,_n=!1;function Wn(e,n,t){for(t=t.child;t!==null;)Do(e,n,t),t=t.sibling}function Do(e,n,t){if(kn&&typeof kn.onCommitFiberUnmount=="function")try{kn.onCommitFiberUnmount(Fr,t)}catch{}switch(t.tag){case 5:$e||Pt(t,n);case 6:var r=be,s=_n;be=null,Wn(e,n,t),be=r,_n=s,be!==null&&(_n?(e=be,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):be.removeChild(t.stateNode));break;case 18:be!==null&&(_n?(e=be,t=t.stateNode,e.nodeType===8?ba(e.parentNode,t):e.nodeType===1&&ba(e,t),rr(e)):ba(be,t.stateNode));break;case 4:r=be,s=_n,be=t.stateNode.containerInfo,_n=!0,Wn(e,n,t),be=r,_n=s;break;case 0:case 11:case 14:case 15:if(!$e&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var a=s,l=a.destroy;a=a.tag,l!==void 0&&((a&2)!==0||(a&4)!==0)&&vl(t,n,l),s=s.next}while(s!==r)}Wn(e,n,t);break;case 1:if(!$e&&(Pt(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(f){je(t,n,f)}Wn(e,n,t);break;case 21:Wn(e,n,t);break;case 22:t.mode&1?($e=(r=$e)||t.memoizedState!==null,Wn(e,n,t),$e=r):Wn(e,n,t);break;default:Wn(e,n,t)}}function Vo(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new Y2),n.forEach(function(r){var s=l0.bind(null,e,r);t.has(r)||(t.add(r),r.then(s,s))})}}function gn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var s=t[r];try{var a=e,l=n,f=l;e:for(;f!==null;){switch(f.tag){case 5:be=f.stateNode,_n=!1;break e;case 3:be=f.stateNode.containerInfo,_n=!0;break e;case 4:be=f.stateNode.containerInfo,_n=!0;break e}f=f.return}if(be===null)throw Error(u(160));Do(a,l,s),be=null,_n=!1;var d=s.alternate;d!==null&&(d.return=null),s.return=null}catch(g){je(s,n,g)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Mo(n,e),n=n.sibling}function Mo(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(gn(n,e),Ln(e),r&4){try{Qr(3,e,e.return),Ds(3,e)}catch(F){je(e,e.return,F)}try{Qr(5,e,e.return)}catch(F){je(e,e.return,F)}}break;case 1:gn(n,e),Ln(e),r&512&&t!==null&&Pt(t,t.return);break;case 5:if(gn(n,e),Ln(e),r&512&&t!==null&&Pt(t,t.return),e.flags&32){var s=e.stateNode;try{Wt(s,"")}catch(F){je(e,e.return,F)}}if(r&4&&(s=e.stateNode,s!=null)){var a=e.memoizedProps,l=t!==null?t.memoizedProps:a,f=e.type,d=e.updateQueue;if(e.updateQueue=null,d!==null)try{f==="input"&&a.type==="radio"&&a.name!=null&&ti(s,a),na(f,l);var g=na(f,a);for(l=0;l<d.length;l+=2){var j=d[l],w=d[l+1];j==="style"?fi(s,w):j==="dangerouslySetInnerHTML"?oi(s,w):j==="children"?Wt(s,w):xe(s,j,w,g)}switch(f){case"input":Ys(s,a);break;case"textarea":ai(s,a);break;case"select":var S=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!a.multiple;var T=a.value;T!=null?ht(s,!!a.multiple,T,!1):S!==!!a.multiple&&(a.defaultValue!=null?ht(s,!!a.multiple,a.defaultValue,!0):ht(s,!!a.multiple,a.multiple?[]:"",!1))}s[mr]=a}catch(F){je(e,e.return,F)}}break;case 6:if(gn(n,e),Ln(e),r&4){if(e.stateNode===null)throw Error(u(162));s=e.stateNode,a=e.memoizedProps;try{s.nodeValue=a}catch(F){je(e,e.return,F)}}break;case 3:if(gn(n,e),Ln(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{rr(n.containerInfo)}catch(F){je(e,e.return,F)}break;case 4:gn(n,e),Ln(e);break;case 13:gn(n,e),Ln(e),s=e.child,s.flags&8192&&(a=s.memoizedState!==null,s.stateNode.isHidden=a,!a||s.alternate!==null&&s.alternate.memoizedState!==null||(Dl=Qe())),r&4&&Vo(e);break;case 22:if(j=t!==null&&t.memoizedState!==null,e.mode&1?($e=(g=$e)||j,gn(n,e),$e=g):gn(n,e),Ln(e),r&8192){if(g=e.memoizedState!==null,(e.stateNode.isHidden=g)&&!j&&(e.mode&1)!==0)for(P=e,j=e.child;j!==null;){for(w=P=j;P!==null;){switch(S=P,T=S.child,S.tag){case 0:case 11:case 14:case 15:Qr(4,S,S.return);break;case 1:Pt(S,S.return);var R=S.stateNode;if(typeof R.componentWillUnmount=="function"){r=S,t=S.return;try{n=r,R.props=n.memoizedProps,R.state=n.memoizedState,R.componentWillUnmount()}catch(F){je(r,t,F)}}break;case 5:Pt(S,S.return);break;case 22:if(S.memoizedState!==null){zo(w);continue}}T!==null?(T.return=S,P=T):zo(w)}j=j.sibling}e:for(j=null,w=e;;){if(w.tag===5){if(j===null){j=w;try{s=w.stateNode,g?(a=s.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(f=w.stateNode,d=w.memoizedProps.style,l=d!=null&&d.hasOwnProperty("display")?d.display:null,f.style.display=ui("display",l))}catch(F){je(e,e.return,F)}}}else if(w.tag===6){if(j===null)try{w.stateNode.nodeValue=g?"":w.memoizedProps}catch(F){je(e,e.return,F)}}else if((w.tag!==22&&w.tag!==23||w.memoizedState===null||w===e)&&w.child!==null){w.child.return=w,w=w.child;continue}if(w===e)break e;for(;w.sibling===null;){if(w.return===null||w.return===e)break e;j===w&&(j=null),w=w.return}j===w&&(j=null),w.sibling.return=w.return,w=w.sibling}}break;case 19:gn(n,e),Ln(e),r&4&&Vo(e);break;case 21:break;default:gn(n,e),Ln(e)}}function Ln(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Qo(t)){var r=t;break e}t=t.return}throw Error(u(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Wt(s,""),r.flags&=-33);var a=wo(e);jl(e,a,s);break;case 3:case 4:var l=r.stateNode.containerInfo,f=wo(e);Ll(e,f,l);break;default:throw Error(u(161))}}catch(d){je(e,e.return,d)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function J2(e,n,t){P=e,Co(e)}function Co(e,n,t){for(var r=(e.mode&1)!==0;P!==null;){var s=P,a=s.child;if(s.tag===22&&r){var l=s.memoizedState!==null||ws;if(!l){var f=s.alternate,d=f!==null&&f.memoizedState!==null||$e;f=ws;var g=$e;if(ws=l,($e=d)&&!g)for(P=s;P!==null;)l=P,d=l.child,l.tag===22&&l.memoizedState!==null?No(s):d!==null?(d.return=l,P=d):No(s);for(;a!==null;)P=a,Co(a),a=a.sibling;P=s,ws=f,$e=g}Eo(e)}else(s.subtreeFlags&8772)!==0&&a!==null?(a.return=s,P=a):Eo(e)}}function Eo(e){for(;P!==null;){var n=P;if((n.flags&8772)!==0){var t=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:$e||Ds(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!$e)if(t===null)r.componentDidMount();else{var s=n.elementType===n.type?t.memoizedProps:hn(n.type,t.memoizedProps);r.componentDidUpdate(s,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=n.updateQueue;a!==null&&E1(n,a,r);break;case 3:var l=n.updateQueue;if(l!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}E1(n,l,t)}break;case 5:var f=n.stateNode;if(t===null&&n.flags&4){t=f;var d=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":d.autoFocus&&t.focus();break;case"img":d.src&&(t.src=d.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var g=n.alternate;if(g!==null){var j=g.memoizedState;if(j!==null){var w=j.dehydrated;w!==null&&rr(w)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(u(163))}$e||n.flags&512&&Sl(n)}catch(S){je(n,n.return,S)}}if(n===e){P=null;break}if(t=n.sibling,t!==null){t.return=n.return,P=t;break}P=n.return}}function zo(e){for(;P!==null;){var n=P;if(n===e){P=null;break}var t=n.sibling;if(t!==null){t.return=n.return,P=t;break}P=n.return}}function No(e){for(;P!==null;){var n=P;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{Ds(4,n)}catch(d){je(n,t,d)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var s=n.return;try{r.componentDidMount()}catch(d){je(n,s,d)}}var a=n.return;try{Sl(n)}catch(d){je(n,a,d)}break;case 5:var l=n.return;try{Sl(n)}catch(d){je(n,l,d)}}}catch(d){je(n,n.return,d)}if(n===e){P=null;break}var f=n.sibling;if(f!==null){f.return=n.return,P=f;break}P=n.return}}var Z2=Math.ceil,Vs=ce.ReactCurrentDispatcher,Ql=ce.ReactCurrentOwner,fn=ce.ReactCurrentBatchConfig,te=0,Te=null,Ve=null,Re=0,sn=0,bt=On(0),Ce=0,wr=null,ft=0,Ms=0,wl=0,Dr=null,Xe=null,Dl=0,Rt=1/0,zn=null,Cs=!1,Vl=null,Hn=null,Es=!1,Gn=null,zs=0,Vr=0,Ml=null,Ns=-1,Ts=0;function We(){return(te&6)!==0?Qe():Ns!==-1?Ns:Ns=Qe()}function Kn(e){return(e.mode&1)===0?1:(te&2)!==0&&Re!==0?Re&-Re:P2.transition!==null?(Ts===0&&(Ts=Qi()),Ts):(e=ue,e!==0||(e=window.event,e=e===void 0?16:Ti(e.type)),e)}function yn(e,n,t,r){if(50<Vr)throw Vr=0,Ml=null,Error(u(185));Jt(e,t,r),((te&2)===0||e!==Te)&&(e===Te&&((te&2)===0&&(Ms|=t),Ce===4&&Yn(e,Re)),Je(e,r),t===1&&te===0&&(n.mode&1)===0&&(Rt=Qe()+500,os&&$n()))}function Je(e,n){var t=e.callbackNode;Pu(e,n);var r=$r(e,e===Te?Re:0);if(r===0)t!==null&&Si(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Si(t),n===1)e.tag===0?I2(Io.bind(null,e)):k1(Io.bind(null,e)),E2(function(){(te&6)===0&&$n()}),t=null;else{switch(wi(r)){case 1:t=oa;break;case 4:t=Li;break;case 16:t=Ur;break;case 536870912:t=ji;break;default:t=Ur}t=$o(t,To.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function To(e,n){if(Ns=-1,Ts=0,(te&6)!==0)throw Error(u(327));var t=e.callbackNode;if(Ut()&&e.callbackNode!==t)return null;var r=$r(e,e===Te?Re:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||n)n=Is(e,r);else{n=r;var s=te;te|=2;var a=bo();(Te!==e||Re!==n)&&(zn=null,Rt=Qe()+500,dt(e,n));do try{t0();break}catch(f){Po(e,f)}while(!0);Ha(),Vs.current=a,te=s,Ve!==null?n=0:(Te=null,Re=0,n=Ce)}if(n!==0){if(n===2&&(s=ua(e),s!==0&&(r=s,n=Cl(e,s))),n===1)throw t=wr,dt(e,0),Yn(e,r),Je(e,Qe()),t;if(n===6)Yn(e,r);else{if(s=e.current.alternate,(r&30)===0&&!e0(s)&&(n=Is(e,r),n===2&&(a=ua(e),a!==0&&(r=a,n=Cl(e,a))),n===1))throw t=wr,dt(e,0),Yn(e,r),Je(e,Qe()),t;switch(e.finishedWork=s,e.finishedLanes=r,n){case 0:case 1:throw Error(u(345));case 2:pt(e,Xe,zn);break;case 3:if(Yn(e,r),(r&130023424)===r&&(n=Dl+500-Qe(),10<n)){if($r(e,0)!==0)break;if(s=e.suspendedLanes,(s&r)!==r){We(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=Pa(pt.bind(null,e,Xe,zn),n);break}pt(e,Xe,zn);break;case 4:if(Yn(e,r),(r&4194240)===r)break;for(n=e.eventTimes,s=-1;0<r;){var l=31-dn(r);a=1<<l,l=n[l],l>s&&(s=l),r&=~a}if(r=s,r=Qe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Z2(r/1960))-r,10<r){e.timeoutHandle=Pa(pt.bind(null,e,Xe,zn),r);break}pt(e,Xe,zn);break;case 5:pt(e,Xe,zn);break;default:throw Error(u(329))}}}return Je(e,Qe()),e.callbackNode===t?To.bind(null,e):null}function Cl(e,n){var t=Dr;return e.current.memoizedState.isDehydrated&&(dt(e,n).flags|=256),e=Is(e,n),e!==2&&(n=Xe,Xe=t,n!==null&&El(n)),e}function El(e){Xe===null?Xe=e:Xe.push.apply(Xe,e)}function e0(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var s=t[r],a=s.getSnapshot;s=s.value;try{if(!pn(a(),s))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Yn(e,n){for(n&=~wl,n&=~Ms,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-dn(n),r=1<<t;e[t]=-1,n&=~r}}function Io(e){if((te&6)!==0)throw Error(u(327));Ut();var n=$r(e,0);if((n&1)===0)return Je(e,Qe()),null;var t=Is(e,n);if(e.tag!==0&&t===2){var r=ua(e);r!==0&&(n=r,t=Cl(e,r))}if(t===1)throw t=wr,dt(e,0),Yn(e,n),Je(e,Qe()),t;if(t===6)throw Error(u(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,pt(e,Xe,zn),Je(e,Qe()),null}function zl(e,n){var t=te;te|=1;try{return e(n)}finally{te=t,te===0&&(Rt=Qe()+500,os&&$n())}}function ct(e){Gn!==null&&Gn.tag===0&&(te&6)===0&&Ut();var n=te;te|=1;var t=fn.transition,r=ue;try{if(fn.transition=null,ue=1,e)return e()}finally{ue=r,fn.transition=t,te=n,(te&6)===0&&$n()}}function Nl(){sn=bt.current,_e(bt)}function dt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,C2(t)),Ve!==null)for(t=Ve.return;t!==null;){var r=t;switch(Aa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ls();break;case 3:Tt(),_e(Ge),_e(Fe),nl();break;case 5:Za(r);break;case 4:Tt();break;case 13:_e(ve);break;case 19:_e(ve);break;case 10:Ga(r.type._context);break;case 22:case 23:Nl()}t=t.return}if(Te=e,Ve=e=Xn(e.current,null),Re=sn=n,Ce=0,wr=null,wl=Ms=ft=0,Xe=Dr=null,it!==null){for(n=0;n<it.length;n++)if(t=it[n],r=t.interleaved,r!==null){t.interleaved=null;var s=r.next,a=t.pending;if(a!==null){var l=a.next;a.next=s,r.next=l}t.pending=r}it=null}return e}function Po(e,n){do{var t=Ve;try{if(Ha(),ys.current=Ss,ks){for(var r=Se.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}ks=!1}if(ut=0,Ne=Me=Se=null,xr=!1,vr=0,Ql.current=null,t===null||t.return===null){Ce=1,wr=n,Ve=null;break}e:{var a=e,l=t.return,f=t,d=n;if(n=Re,f.flags|=32768,d!==null&&typeof d=="object"&&typeof d.then=="function"){var g=d,j=f,w=j.tag;if((j.mode&1)===0&&(w===0||w===11||w===15)){var S=j.alternate;S?(j.updateQueue=S.updateQueue,j.memoizedState=S.memoizedState,j.lanes=S.lanes):(j.updateQueue=null,j.memoizedState=null)}var T=lo(l);if(T!==null){T.flags&=-257,io(T,l,f,a,n),T.mode&1&&ao(a,g,n),n=T,d=g;var R=n.updateQueue;if(R===null){var F=new Set;F.add(d),n.updateQueue=F}else R.add(d);break e}else{if((n&1)===0){ao(a,g,n),Tl();break e}d=Error(u(426))}}else if(ke&&f.mode&1){var we=lo(l);if(we!==null){(we.flags&65536)===0&&(we.flags|=256),io(we,l,f,a,n),Ba(It(d,f));break e}}a=d=It(d,f),Ce!==4&&(Ce=2),Dr===null?Dr=[a]:Dr.push(a),a=l;do{switch(a.tag){case 3:a.flags|=65536,n&=-n,a.lanes|=n;var h=ro(a,d,n);C1(a,h);break e;case 1:f=d;var p=a.type,_=a.stateNode;if((a.flags&128)===0&&(typeof p.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Hn===null||!Hn.has(_)))){a.flags|=65536,n&=-n,a.lanes|=n;var V=so(a,f,n);C1(a,V);break e}}a=a.return}while(a!==null)}Uo(t)}catch(A){n=A,Ve===t&&t!==null&&(Ve=t=t.return);continue}break}while(!0)}function bo(){var e=Vs.current;return Vs.current=Ss,e===null?Ss:e}function Tl(){(Ce===0||Ce===3||Ce===2)&&(Ce=4),Te===null||(ft&268435455)===0&&(Ms&268435455)===0||Yn(Te,Re)}function Is(e,n){var t=te;te|=2;var r=bo();(Te!==e||Re!==n)&&(zn=null,dt(e,n));do try{n0();break}catch(s){Po(e,s)}while(!0);if(Ha(),te=t,Vs.current=r,Ve!==null)throw Error(u(261));return Te=null,Re=0,Ce}function n0(){for(;Ve!==null;)Ro(Ve)}function t0(){for(;Ve!==null&&!Du();)Ro(Ve)}function Ro(e){var n=Ao(e.alternate,e,sn);e.memoizedProps=e.pendingProps,n===null?Uo(e):Ve=n,Ql.current=null}function Uo(e){var n=e;do{var t=n.alternate;if(e=n.return,(n.flags&32768)===0){if(t=G2(t,n,sn),t!==null){Ve=t;return}}else{if(t=K2(t,n),t!==null){t.flags&=32767,Ve=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ce=6,Ve=null;return}}if(n=n.sibling,n!==null){Ve=n;return}Ve=n=e}while(n!==null);Ce===0&&(Ce=5)}function pt(e,n,t){var r=ue,s=fn.transition;try{fn.transition=null,ue=1,r0(e,n,t,r)}finally{fn.transition=s,ue=r}return null}function r0(e,n,t,r){do Ut();while(Gn!==null);if((te&6)!==0)throw Error(u(327));t=e.finishedWork;var s=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(u(177));e.callbackNode=null,e.callbackPriority=0;var a=t.lanes|t.childLanes;if(bu(e,a),e===Te&&(Ve=Te=null,Re=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||Es||(Es=!0,$o(Ur,function(){return Ut(),null})),a=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||a){a=fn.transition,fn.transition=null;var l=ue;ue=1;var f=te;te|=4,Ql.current=null,X2(e,t),Mo(t,e),L2(Ta),Wr=!!Na,Ta=Na=null,e.current=t,J2(t),Vu(),te=f,ue=l,fn.transition=a}else e.current=t;if(Es&&(Es=!1,Gn=e,zs=s),a=e.pendingLanes,a===0&&(Hn=null),Eu(t.stateNode),Je(e,Qe()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)s=n[t],r(s.value,{componentStack:s.stack,digest:s.digest});if(Cs)throw Cs=!1,e=Vl,Vl=null,e;return(zs&1)!==0&&e.tag!==0&&Ut(),a=e.pendingLanes,(a&1)!==0?e===Ml?Vr++:(Vr=0,Ml=e):Vr=0,$n(),null}function Ut(){if(Gn!==null){var e=wi(zs),n=fn.transition,t=ue;try{if(fn.transition=null,ue=16>e?16:e,Gn===null)var r=!1;else{if(e=Gn,Gn=null,zs=0,(te&6)!==0)throw Error(u(331));var s=te;for(te|=4,P=e.current;P!==null;){var a=P,l=a.child;if((P.flags&16)!==0){var f=a.deletions;if(f!==null){for(var d=0;d<f.length;d++){var g=f[d];for(P=g;P!==null;){var j=P;switch(j.tag){case 0:case 11:case 15:Qr(8,j,a)}var w=j.child;if(w!==null)w.return=j,P=w;else for(;P!==null;){j=P;var S=j.sibling,T=j.return;if(jo(j),j===g){P=null;break}if(S!==null){S.return=T,P=S;break}P=T}}}var R=a.alternate;if(R!==null){var F=R.child;if(F!==null){R.child=null;do{var we=F.sibling;F.sibling=null,F=we}while(F!==null)}}P=a}}if((a.subtreeFlags&2064)!==0&&l!==null)l.return=a,P=l;else e:for(;P!==null;){if(a=P,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:Qr(9,a,a.return)}var h=a.sibling;if(h!==null){h.return=a.return,P=h;break e}P=a.return}}var p=e.current;for(P=p;P!==null;){l=P;var _=l.child;if((l.subtreeFlags&2064)!==0&&_!==null)_.return=l,P=_;else e:for(l=p;P!==null;){if(f=P,(f.flags&2048)!==0)try{switch(f.tag){case 0:case 11:case 15:Ds(9,f)}}catch(A){je(f,f.return,A)}if(f===l){P=null;break e}var V=f.sibling;if(V!==null){V.return=f.return,P=V;break e}P=f.return}}if(te=s,$n(),kn&&typeof kn.onPostCommitFiberRoot=="function")try{kn.onPostCommitFiberRoot(Fr,e)}catch{}r=!0}return r}finally{ue=t,fn.transition=n}}return!1}function Fo(e,n,t){n=It(t,n),n=ro(e,n,1),e=Bn(e,n,1),n=We(),e!==null&&(Jt(e,1,n),Je(e,n))}function je(e,n,t){if(e.tag===3)Fo(e,e,t);else for(;n!==null;){if(n.tag===3){Fo(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Hn===null||!Hn.has(r))){e=It(t,e),e=so(n,e,1),n=Bn(n,e,1),e=We(),n!==null&&(Jt(n,1,e),Je(n,e));break}}n=n.return}}function s0(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=We(),e.pingedLanes|=e.suspendedLanes&t,Te===e&&(Re&t)===t&&(Ce===4||Ce===3&&(Re&130023424)===Re&&500>Qe()-Dl?dt(e,0):wl|=t),Je(e,n)}function Oo(e,n){n===0&&((e.mode&1)===0?n=1:(n=Ar,Ar<<=1,(Ar&130023424)===0&&(Ar=4194304)));var t=We();e=Mn(e,n),e!==null&&(Jt(e,n,t),Je(e,t))}function a0(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Oo(e,t)}function l0(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,s=e.memoizedState;s!==null&&(t=s.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(u(314))}r!==null&&r.delete(n),Oo(e,t)}var Ao;Ao=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Ge.current)Ye=!0;else{if((e.lanes&t)===0&&(n.flags&128)===0)return Ye=!1,H2(e,n,t);Ye=(e.flags&131072)!==0}else Ye=!1,ke&&(n.flags&1048576)!==0&&x1(n,fs,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Qs(e,n),e=n.pendingProps;var s=Dt(n,Fe.current);Nt(n,t),s=sl(null,n,r,e,s,t);var a=al();return n.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Ke(r)?(a=!0,is(n)):a=!1,n.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Xa(n),s.updater=Ls,n.stateNode=s,s._reactInternals=n,cl(n,r,e,t),n=hl(null,n,r,!0,a,t)):(n.tag=0,ke&&a&&Oa(n),Be(null,n,s,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Qs(e,n),e=n.pendingProps,s=r._init,r=s(r._payload),n.type=r,s=n.tag=o0(r),e=hn(r,e),s){case 0:n=ml(null,n,r,e,t);break e;case 1:n=mo(null,n,r,e,t);break e;case 11:n=oo(null,n,r,e,t);break e;case 14:n=uo(null,n,r,hn(r.type,e),t);break e}throw Error(u(306,r,""))}return n;case 0:return r=n.type,s=n.pendingProps,s=n.elementType===r?s:hn(r,s),ml(e,n,r,s,t);case 1:return r=n.type,s=n.pendingProps,s=n.elementType===r?s:hn(r,s),mo(e,n,r,s,t);case 3:e:{if(ho(n),e===null)throw Error(u(387));r=n.pendingProps,a=n.memoizedState,s=a.element,M1(e,n),_s(n,r,null,t);var l=n.memoizedState;if(r=l.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){s=It(Error(u(423)),n),n=_o(e,n,r,t,s);break e}else if(r!==s){s=It(Error(u(424)),n),n=_o(e,n,r,t,s);break e}else for(rn=Fn(n.stateNode.containerInfo.firstChild),tn=n,ke=!0,mn=null,t=D1(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ct(),r===s){n=En(e,n,t);break e}Be(e,n,r,t)}n=n.child}return n;case 5:return z1(n),e===null&&qa(n),r=n.type,s=n.pendingProps,a=e!==null?e.memoizedProps:null,l=s.children,Ia(r,s)?l=null:a!==null&&Ia(r,a)&&(n.flags|=32),po(e,n),Be(e,n,l,t),n.child;case 6:return e===null&&qa(n),null;case 13:return go(e,n,t);case 4:return Ja(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Et(n,null,r,t):Be(e,n,r,t),n.child;case 11:return r=n.type,s=n.pendingProps,s=n.elementType===r?s:hn(r,s),oo(e,n,r,s,t);case 7:return Be(e,n,n.pendingProps,t),n.child;case 8:return Be(e,n,n.pendingProps.children,t),n.child;case 12:return Be(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,s=n.pendingProps,a=n.memoizedProps,l=s.value,me(ps,r._currentValue),r._currentValue=l,a!==null)if(pn(a.value,l)){if(a.children===s.children&&!Ge.current){n=En(e,n,t);break e}}else for(a=n.child,a!==null&&(a.return=n);a!==null;){var f=a.dependencies;if(f!==null){l=a.child;for(var d=f.firstContext;d!==null;){if(d.context===r){if(a.tag===1){d=Cn(-1,t&-t),d.tag=2;var g=a.updateQueue;if(g!==null){g=g.shared;var j=g.pending;j===null?d.next=d:(d.next=j.next,j.next=d),g.pending=d}}a.lanes|=t,d=a.alternate,d!==null&&(d.lanes|=t),Ka(a.return,t,n),f.lanes|=t;break}d=d.next}}else if(a.tag===10)l=a.type===n.type?null:a.child;else if(a.tag===18){if(l=a.return,l===null)throw Error(u(341));l.lanes|=t,f=l.alternate,f!==null&&(f.lanes|=t),Ka(l,t,n),l=a.sibling}else l=a.child;if(l!==null)l.return=a;else for(l=a;l!==null;){if(l===n){l=null;break}if(a=l.sibling,a!==null){a.return=l.return,l=a;break}l=l.return}a=l}Be(e,n,s.children,t),n=n.child}return n;case 9:return s=n.type,r=n.pendingProps.children,Nt(n,t),s=on(s),r=r(s),n.flags|=1,Be(e,n,r,t),n.child;case 14:return r=n.type,s=hn(r,n.pendingProps),s=hn(r.type,s),uo(e,n,r,s,t);case 15:return fo(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,s=n.pendingProps,s=n.elementType===r?s:hn(r,s),Qs(e,n),n.tag=1,Ke(r)?(e=!0,is(n)):e=!1,Nt(n,t),no(n,r,s),cl(n,r,s,t),hl(null,n,r,!0,e,t);case 19:return ko(e,n,t);case 22:return co(e,n,t)}throw Error(u(156,n.tag))};function $o(e,n){return vi(e,n)}function i0(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function cn(e,n,t,r){return new i0(e,n,t,r)}function Il(e){return e=e.prototype,!(!e||!e.isReactComponent)}function o0(e){if(typeof e=="function")return Il(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ze)return 11;if(e===H)return 14}return 2}function Xn(e,n){var t=e.alternate;return t===null?(t=cn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Ps(e,n,t,r,s,a){var l=2;if(r=e,typeof e=="function")Il(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Ee:return mt(t.children,s,a,n);case Pe:l=8,s|=8;break;case X:return e=cn(12,t,n,s|2),e.elementType=X,e.lanes=a,e;case Le:return e=cn(13,t,n,s),e.elementType=Le,e.lanes=a,e;case qe:return e=cn(19,t,n,s),e.elementType=qe,e.lanes=a,e;case re:return bs(t,s,a,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ne:l=10;break e;case de:l=9;break e;case ze:l=11;break e;case H:l=14;break e;case fe:l=16,r=null;break e}throw Error(u(130,e==null?e:typeof e,""))}return n=cn(l,t,n,s),n.elementType=e,n.type=r,n.lanes=a,n}function mt(e,n,t,r){return e=cn(7,e,r,n),e.lanes=t,e}function bs(e,n,t,r){return e=cn(22,e,r,n),e.elementType=re,e.lanes=t,e.stateNode={isHidden:!1},e}function Pl(e,n,t){return e=cn(6,e,null,n),e.lanes=t,e}function bl(e,n,t){return n=cn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function u0(e,n,t,r,s){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=fa(0),this.expirationTimes=fa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fa(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Rl(e,n,t,r,s,a,l,f,d){return e=new u0(e,n,t,f,d),n===1?(n=1,a===!0&&(n|=8)):n=0,a=cn(3,null,null,n),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xa(a),e}function f0(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ge,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function qo(e){if(!e)return An;e=e._reactInternals;e:{if(tt(e)!==e||e.tag!==1)throw Error(u(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Ke(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(u(171))}if(e.tag===1){var t=e.type;if(Ke(t))return g1(e,t,n)}return n}function Bo(e,n,t,r,s,a,l,f,d){return e=Rl(t,r,!0,e,s,a,l,f,d),e.context=qo(null),t=e.current,r=We(),s=Kn(t),a=Cn(r,s),a.callback=n??null,Bn(t,a,s),e.current.lanes=s,Jt(e,s,r),Je(e,r),e}function Rs(e,n,t,r){var s=n.current,a=We(),l=Kn(s);return t=qo(t),n.context===null?n.context=t:n.pendingContext=t,n=Cn(a,l),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Bn(s,n,l),e!==null&&(yn(e,s,l,a),hs(e,s,l)),l}function Us(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Wo(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Ul(e,n){Wo(e,n),(e=e.alternate)&&Wo(e,n)}function c0(){return null}var Ho=typeof reportError=="function"?reportError:function(e){console.error(e)};function Fl(e){this._internalRoot=e}Fs.prototype.render=Fl.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(u(409));Rs(e,n,null,null)},Fs.prototype.unmount=Fl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;ct(function(){Rs(null,e,null,null)}),n[Qn]=null}};function Fs(e){this._internalRoot=e}Fs.prototype.unstable_scheduleHydration=function(e){if(e){var n=Mi();e={blockedOn:null,target:e,priority:n};for(var t=0;t<bn.length&&n!==0&&n<bn[t].priority;t++);bn.splice(t,0,e),t===0&&zi(e)}};function Ol(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Os(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Go(){}function d0(e,n,t,r,s){if(s){if(typeof r=="function"){var a=r;r=function(){var g=Us(l);a.call(g)}}var l=Bo(n,r,e,0,null,!1,!1,"",Go);return e._reactRootContainer=l,e[Qn]=l.current,dr(e.nodeType===8?e.parentNode:e),ct(),l}for(;s=e.lastChild;)e.removeChild(s);if(typeof r=="function"){var f=r;r=function(){var g=Us(d);f.call(g)}}var d=Rl(e,0,!1,null,null,!1,!1,"",Go);return e._reactRootContainer=d,e[Qn]=d.current,dr(e.nodeType===8?e.parentNode:e),ct(function(){Rs(n,d,t,r)}),d}function As(e,n,t,r,s){var a=t._reactRootContainer;if(a){var l=a;if(typeof s=="function"){var f=s;s=function(){var d=Us(l);f.call(d)}}Rs(n,l,e,s)}else l=d0(t,n,e,s,r);return Us(l)}Di=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Xt(n.pendingLanes);t!==0&&(ca(n,t|1),Je(n,Qe()),(te&6)===0&&(Rt=Qe()+500,$n()))}break;case 13:ct(function(){var r=Mn(e,1);if(r!==null){var s=We();yn(r,e,1,s)}}),Ul(e,1)}},da=function(e){if(e.tag===13){var n=Mn(e,134217728);if(n!==null){var t=We();yn(n,e,134217728,t)}Ul(e,134217728)}},Vi=function(e){if(e.tag===13){var n=Kn(e),t=Mn(e,n);if(t!==null){var r=We();yn(t,e,n,r)}Ul(e,n)}},Mi=function(){return ue},Ci=function(e,n){var t=ue;try{return ue=e,n()}finally{ue=t}},sa=function(e,n,t){switch(n){case"input":if(Ys(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var s=as(r);if(!s)throw Error(u(90));ei(r),Ys(r,s)}}}break;case"textarea":ai(e,t);break;case"select":n=t.value,n!=null&&ht(e,!!t.multiple,n,!1)}},mi=zl,hi=ct;var p0={usingClientEntryPoint:!1,Events:[hr,Qt,as,di,pi,zl]},Mr={findFiberByHostInstance:rt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},m0={bundleType:Mr.bundleType,version:Mr.version,rendererPackageName:Mr.rendererPackageName,rendererConfig:Mr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ce.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ki(e),e===null?null:e.stateNode},findFiberByHostInstance:Mr.findFiberByHostInstance||c0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $s=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$s.isDisabled&&$s.supportsFiber)try{Fr=$s.inject(m0),kn=$s}catch{}}return Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=p0,Ze.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ol(n))throw Error(u(200));return f0(e,n,null,t)},Ze.createRoot=function(e,n){if(!Ol(e))throw Error(u(299));var t=!1,r="",s=Ho;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),n=Rl(e,1,!1,null,null,t,!1,r,s),e[Qn]=n.current,dr(e.nodeType===8?e.parentNode:e),new Fl(n)},Ze.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=ki(n),e=e===null?null:e.stateNode,e},Ze.flushSync=function(e){return ct(e)},Ze.hydrate=function(e,n,t){if(!Os(n))throw Error(u(200));return As(null,e,n,!0,t)},Ze.hydrateRoot=function(e,n,t){if(!Ol(e))throw Error(u(405));var r=t!=null&&t.hydratedSources||null,s=!1,a="",l=Ho;if(t!=null&&(t.unstable_strictMode===!0&&(s=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),n=Bo(n,null,e,1,t??null,s,!1,a,l),e[Qn]=n.current,dr(e),r)for(e=0;e<r.length;e++)t=r[e],s=t._getVersion,s=s(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,s]:n.mutableSourceEagerHydrationData.push(t,s);return new Fs(n)},Ze.render=function(e,n,t){if(!Os(n))throw Error(u(200));return As(null,e,n,!1,t)},Ze.unmountComponentAtNode=function(e){if(!Os(e))throw Error(u(40));return e._reactRootContainer?(ct(function(){As(null,null,e,!1,function(){e._reactRootContainer=null,e[Qn]=null})}),!0):!1},Ze.unstable_batchedUpdates=zl,Ze.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!Os(t))throw Error(u(200));if(e==null||e._reactInternals===void 0)throw Error(u(38));return As(e,n,t,!1,r)},Ze.version="18.3.1-next-f1338f8080-20240426",Ze}var tu;function S0(){if(tu)return ql.exports;tu=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),ql.exports=v0(),ql.exports}var ru;function L0(){if(ru)return qs;ru=1;var o=S0();return qs.createRoot=o.createRoot,qs.hydrateRoot=o.hydrateRoot,qs}var j0=L0();const Q0="modulepreload",w0=function(o,c){return new URL(o,c).href},su={},D0=function(c,u,k){let y=Promise.resolve();if(u&&u.length>0){let x=function(C){return Promise.all(C.map($=>Promise.resolve($).then(E=>({status:"fulfilled",value:E}),E=>({status:"rejected",reason:E}))))};const M=document.getElementsByTagName("link"),z=document.querySelector("meta[property=csp-nonce]"),v=(z==null?void 0:z.nonce)||(z==null?void 0:z.getAttribute("nonce"));y=x(u.map(C=>{if(C=w0(C,k),C in su)return;su[C]=!0;const $=C.endsWith(".css"),E=$?'[rel="stylesheet"]':"";if(!!k)for(let q=M.length-1;q>=0;q--){const U=M[q];if(U.href===C&&(!$||U.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${C}"]${E}`))return;const Q=document.createElement("link");if(Q.rel=$?"stylesheet":Q0,$||(Q.as="script"),Q.crossOrigin="",Q.href=C,v&&Q.setAttribute("nonce",v),document.head.appendChild(Q),$)return new Promise((q,U)=>{Q.addEventListener("load",q),Q.addEventListener("error",()=>U(new Error(`Unable to preload CSS for ${C}`)))})}))}function D(x){const M=new Event("vite:preloadError",{cancelable:!0});if(M.payload=x,window.dispatchEvent(M),!M.defaultPrevented)throw x}return y.then(x=>{for(const M of x||[])M.status==="rejected"&&D(M.reason);return c().catch(D)})},V0=[{slot:"ECU MCU",prefill:{part:"F280049CPZQR",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:1900,failures:0,ea_ev:.7,unit_price_usd:8.21,price_source:"Sheet2 price for this part",qty_per_vehicle:1}},{slot:"BMS AFE",prefill:{part:"BQ79656PAPRQ1",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:101758,failures:0,ea_ev:.7,unit_price_usd:25.82,price_source:"Sheet2 price for this part",qty_per_vehicle:1}},{slot:"Digital isolator",prefill:{part:"ISO7741QDWRQ1",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:87285,failures:0,ea_ev:.7,unit_price_usd:3.83,price_source:"Sheet2 price for this part",qty_per_vehicle:1}},{slot:"Temperature sensor",prefill:{part:"TMP4719QDGSRQ1",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:101758,failures:0,ea_ev:.7,unit_price_usd:1.29,price_source:"Sheet2 price for this part",qty_per_vehicle:1}},{slot:"Gate driver",prefill:{part:"UCC21750QDWRQ1",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:87285,failures:0,ea_ev:.7,unit_price_usd:8.03,price_source:"Sheet2 price for this part",qty_per_vehicle:1}},{slot:"Current sensor",prefill:{part:"TMCS1101A4UQDRQ1",manufacturer:"Texas Instruments",op_temp_c:55,test_temp_c:125,test_hours:1e3,sample_size:6973,failures:0,ea_ev:.7,unit_price_usd:17.35,price_source:"Sheet2 average for Current sensor",qty_per_vehicle:1}}],M0={op_temp_c:{label:"Operating temperature",unit:"°C",min:-40,max:175,step:1,log:!1},test_temp_c:{label:"Test temperature",unit:"°C",min:25,max:200,step:1,log:!1},sample_size:{label:"Devices tested",unit:"",min:1,max:1e6,step:1,log:!0},failures:{label:"Failures",unit:"",min:0,max:100,step:1,log:!1},test_hours:{label:"Test hours",unit:"h",min:1,max:1e5,step:1,log:!0},unit_price_usd:{label:"Unit price",unit:"$",min:.01,max:1e3,step:.01,log:!0},qty_per_vehicle:{label:"Quantity per vehicle",unit:"",min:1,max:200,step:1,log:!1},hours_powered:{label:"Hours powered",unit:"h",min:10,max:2e5,step:10,log:!0},ea_ev:{label:"Activation energy",unit:"eV",min:.3,max:1.5,step:.01,log:!1}},C0={mission_hours:{label:"Mission hours",unit:"h",min:100,max:2e5,step:10,log:!0},target_r:{label:"Target reliability",unit:"",min:.9,max:.999999,step:1e-4,log:!1}},E0={mission_hours:2920,target_r:.999},z0={slots:V0,knobs:M0,system_knobs:C0,defaults:E0},N0=JSON.parse(`[{"id":"small","title":"Small demo","description":"The six real TI parts, the gate driver at 85 °C, two example MCU suppliers (made-up names); the AFE and the isolator in parallel.","parts":[{"slot":"ECU MCU","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":8.21,"qty_per_vehicle":1},{"slot":"BMS AFE","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":25.82,"qty_per_vehicle":1},{"slot":"Digital isolator","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":3.83,"qty_per_vehicle":1},{"slot":"Temperature sensor","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":1.29,"qty_per_vehicle":1},{"slot":"Gate driver","manufacturer":"Texas Instruments","op_temp_c":85,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":8.03,"qty_per_vehicle":1},{"slot":"Current sensor","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":6973,"failures":0,"ea_ev":0.7,"unit_price_usd":17.35,"qty_per_vehicle":1},{"slot":"ECU MCU","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":408,"sample_size":231,"failures":1,"ea_ev":0.7,"unit_price_usd":10.48},{"slot":"ECU MCU","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":4609,"failures":1,"ea_ev":0.7,"unit_price_usd":6.02}],"arrangement":{"BMS AFE":"parallel","Digital isolator":"parallel"},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"all_ti","title":"All TI","description":"One real TI part per slot at 55 °C, all in series: the model's real data (A20).","parts":[{"slot":"ECU MCU","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":8.21,"qty_per_vehicle":1},{"slot":"BMS AFE","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":25.82,"qty_per_vehicle":1},{"slot":"Digital isolator","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":3.83,"qty_per_vehicle":1},{"slot":"Temperature sensor","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":1.29,"qty_per_vehicle":1},{"slot":"Gate driver","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":8.03,"qty_per_vehicle":1},{"slot":"Current sensor","manufacturer":"Texas Instruments","op_temp_c":55,"test_temp_c":125,"test_hours":1000,"sample_size":6973,"failures":0,"ea_ev":0.7,"unit_price_usd":17.35,"qty_per_vehicle":1}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"ti_hyp","title":"TI + example suppliers (the report's case)","description":"The real TI part plus three example suppliers per slot (made-up names, generated data, not real reports), with the report's parts per vehicle (A17): the final report's case study at 55 °C.","parts":[{"slot":"ECU MCU","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":8.21},{"slot":"ECU MCU","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":408,"sample_size":231,"failures":1,"ea_ev":0.7,"unit_price_usd":10.48},{"slot":"ECU MCU","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":4609,"failures":1,"ea_ev":0.7,"unit_price_usd":6.02},{"slot":"ECU MCU","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":408,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":9.44},{"slot":"BMS AFE","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":6,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":25.82},{"slot":"BMS AFE","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":6,"test_temp_c":125,"test_hours":1000,"sample_size":6215,"failures":0,"ea_ev":0.7,"unit_price_usd":18.35},{"slot":"BMS AFE","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":6,"test_temp_c":125,"test_hours":1000,"sample_size":1798,"failures":0,"ea_ev":0.7,"unit_price_usd":18.1},{"slot":"BMS AFE","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":6,"test_temp_c":125,"test_hours":1000,"sample_size":1822,"failures":0,"ea_ev":0.7,"unit_price_usd":18.28},{"slot":"Digital isolator","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":2,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":3.83},{"slot":"Digital isolator","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":2,"test_temp_c":125,"test_hours":1000,"sample_size":65603,"failures":0,"ea_ev":0.7,"unit_price_usd":2.4},{"slot":"Digital isolator","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":2,"test_temp_c":125,"test_hours":1000,"sample_size":38903,"failures":2,"ea_ev":0.7,"unit_price_usd":3.49},{"slot":"Digital isolator","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":2,"test_temp_c":150,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":3.68},{"slot":"Temperature sensor","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":2,"test_temp_c":125,"test_hours":1000,"sample_size":101758,"failures":0,"ea_ev":0.7,"unit_price_usd":1.29},{"slot":"Temperature sensor","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":2,"test_temp_c":125,"test_hours":1000,"sample_size":2638,"failures":0,"ea_ev":0.7,"unit_price_usd":2.21},{"slot":"Temperature sensor","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":2,"test_temp_c":125,"test_hours":1000,"sample_size":95219,"failures":0,"ea_ev":0.7,"unit_price_usd":2.66},{"slot":"Temperature sensor","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":2,"test_temp_c":125,"test_hours":1000,"sample_size":22704,"failures":0,"ea_ev":0.7,"unit_price_usd":2.19},{"slot":"Gate driver","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":6,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":8.03},{"slot":"Gate driver","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":6,"test_temp_c":125,"test_hours":1000,"sample_size":20705,"failures":0,"ea_ev":0.7,"unit_price_usd":7.95},{"slot":"Gate driver","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":6,"test_temp_c":125,"test_hours":1000,"sample_size":4112,"failures":0,"ea_ev":0.7,"unit_price_usd":6.96},{"slot":"Gate driver","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":6,"test_temp_c":125,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":9.1},{"slot":"Current sensor","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":3,"test_temp_c":125,"test_hours":1000,"sample_size":6973,"failures":0,"ea_ev":0.7,"unit_price_usd":17.35},{"slot":"Current sensor","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":3,"test_temp_c":125,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":19.13},{"slot":"Current sensor","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":3,"test_temp_c":125,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":20.61},{"slot":"Current sensor","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":3,"test_temp_c":125,"test_hours":1000,"sample_size":4163,"failures":0,"ea_ev":0.7,"unit_price_usd":13.59}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"trade_off","title":"Trade-off demo","description":"24 scenarios from the TI + hypothetical rows (data/examples/trade_off_demo.csv), picked so every figure is readable: some scenarios meet the target, some miss it, and a weak gate driver makes a recall likely. The battery-side parts are powered 5,840 h (illustrative: also while charging, A29).","parts":[{"slot":"ECU MCU","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":8.21},{"slot":"ECU MCU","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":408,"sample_size":231,"failures":1,"ea_ev":0.7,"unit_price_usd":10.48},{"slot":"BMS AFE","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":6215,"failures":0,"ea_ev":0.7,"unit_price_usd":18.35,"hours_powered":5840},{"slot":"Digital isolator","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":87285,"failures":0,"ea_ev":0.7,"unit_price_usd":3.83,"hours_powered":5840},{"slot":"Temperature sensor","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":95219,"failures":0,"ea_ev":0.7,"unit_price_usd":2.66,"hours_powered":5840},{"slot":"Temperature sensor","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":22704,"failures":0,"ea_ev":0.7,"unit_price_usd":2.19,"hours_powered":5840},{"slot":"Gate driver","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":4112,"failures":0,"ea_ev":0.7,"unit_price_usd":6.96},{"slot":"Gate driver","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":9.1},{"slot":"Current sensor","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":6973,"failures":0,"ea_ev":0.7,"hours_powered":5840,"unit_price_usd":17.35},{"slot":"Current sensor","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"unit_price_usd":19.13,"hours_powered":5840},{"slot":"Current sensor","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":4163,"failures":0,"ea_ev":0.7,"unit_price_usd":13.59,"hours_powered":5840}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"input_check","title":"Input-check demo","description":"Real report rows from TI, Renesas and ADI (the non-TI rows are reference only, A20): two have a blank in their test data, so their published value is used; four are flagged where the test data and the published FIT disagree more than 2x.","parts":[{"slot":"ECU MCU","manufacturer":"Texas Instruments","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"fit":6.19,"mttf_hours":161550888,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":15.85},{"slot":"ECU MCU","manufacturer":"Renesas Electronics","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":150,"test_hours":1000,"sample_size":231,"failures":0,"ea_ev":0.7,"fit":0.0011,"mttf_hours":909000000000,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":15.85},{"slot":"BMS AFE","manufacturer":"Analog Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":37101,"failures":0,"ea_ev":0.7,"fit":33.95,"mttf_hours":6073756730,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":15.94},{"slot":"BMS AFE","manufacturer":"Renesas Electronics","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":3856,"ea_ev":0.7,"fit":3.72,"mttf_hours":269000000,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":15.94},{"slot":"Digital isolator","manufacturer":"Analog Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":58148,"failures":1,"ea_ev":0.7,"fit":20.23,"mttf_hours":49916683,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":3.42},{"slot":"Temperature sensor","manufacturer":"Analog Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"failures":0,"ea_ev":0.7,"fit":28.1,"mttf_hours":35574360,"ref_temp_c":25,"conf_level":0.6,"unit_price_usd":1.75},{"slot":"Gate driver","manufacturer":"Analog Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":31664,"failures":0,"ea_ev":0.7,"fit":11.28,"mttf_hours":88652581,"ref_temp_c":55,"conf_level":0.6,"unit_price_usd":6.6}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"zero_failures","title":"Zero failures, small vs large test","description":"Four example suppliers, every test with 0 failures; only the number of devices tested differs (30 to 1,900). With no failures the estimate is set by the test size alone: the 30- and 77-device tests miss the target, the 300- and 1,900-device tests meet it.","parts":[{"slot":"ECU MCU","manufacturer":"Veltrix Micro (n=30)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":30,"failures":0,"ea_ev":0.7,"unit_price_usd":6.4},{"slot":"ECU MCU","manufacturer":"Norvane Devices (n=77)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":77,"failures":0,"ea_ev":0.7,"unit_price_usd":6.9},{"slot":"ECU MCU","manufacturer":"Quillon Semi (n=300)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":300,"failures":0,"ea_ev":0.7,"unit_price_usd":7.6},{"slot":"ECU MCU","manufacturer":"Halvern Systems (n=1900)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":8.3}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"tied","title":"Tied despite different counts","description":"Three example suppliers with 0, 2 and 12 failures in 1,900 devices each. The exact test cannot separate 0 from 2 (tied), so the recommendation is the cheaper of the two, not the one with the lower estimate. 12 failures is significantly worse and carries a recall risk.","parts":[{"slot":"ECU MCU","manufacturer":"Veltrix Micro","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":14.2},{"slot":"ECU MCU","manufacturer":"Norvane Devices","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":2,"ea_ev":0.7,"unit_price_usd":6.4},{"slot":"ECU MCU","manufacturer":"Quillon Semi","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":12,"ea_ev":0.7,"unit_price_usd":5.6}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"premium","title":"Premium vs budget","description":"A premium supplier with 0 failures in 1,900 devices against a mid-range and a budget supplier. The budget part is cheapest per unit but misses the target; the mid-range part meets it but is significantly less reliable. Both carry a recall risk, so their total cost per 1,000 vehicles is far higher than the premium part's.","parts":[{"slot":"ECU MCU","manufacturer":"Veltrix Micro (premium)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":0,"ea_ev":0.7,"unit_price_usd":14.5},{"slot":"ECU MCU","manufacturer":"Norvane Devices (mid-range)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":600,"failures":3,"ea_ev":0.7,"unit_price_usd":9.2},{"slot":"ECU MCU","manufacturer":"Quillon Semi (budget)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":600,"failures":16,"ea_ev":0.7,"unit_price_usd":4.8}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"hot_climate","title":"Same part, five climates","description":"One example part with identical test data, used at 35, 55, 85, 105 and 125 °C. Arrhenius acceleration shrinks as the use temperature rises, so the same part passes the target in a cool car and fails in a hot engine bay. The page takes one operating temperature per part, so a duty cycle is shown as separate rows.","parts":[{"slot":"ECU MCU","manufacturer":"Norvane Devices (arctic, 35 °C)","op_temp_c":35,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":1,"ea_ev":0.7,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Norvane Devices (temperate, 55 °C)","op_temp_c":55,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":1,"ea_ev":0.7,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Norvane Devices (warm engine bay, 85 °C)","op_temp_c":85,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":1,"ea_ev":0.7,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Norvane Devices (hot engine bay, 105 °C)","op_temp_c":105,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":1,"ea_ev":0.7,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Norvane Devices (worst case, 125 °C)","op_temp_c":125,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":1900,"failures":1,"ea_ev":0.7,"unit_price_usd":7.2}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}},{"id":"activation_energy","title":"Activation energy sensitivity","description":"One example part, identical test data, assumed activation energy 0.5, 0.7 and 0.9 eV. At 0.5 eV the part misses the target; at 0.7 and 0.9 it meets it. The verdict rests on an assumption, which is why 0.5 and 0.9 eV are sensitivity rows in the method.","parts":[{"slot":"ECU MCU","manufacturer":"Quillon Semi (Ea 0.5 eV)","op_temp_c":65,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":600,"failures":2,"ea_ev":0.5,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Quillon Semi (Ea 0.7 eV)","op_temp_c":65,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":600,"failures":2,"ea_ev":0.7,"unit_price_usd":7.2},{"slot":"ECU MCU","manufacturer":"Quillon Semi (Ea 0.9 eV)","op_temp_c":65,"qty_per_vehicle":1,"test_temp_c":125,"test_hours":1000,"sample_size":600,"failures":2,"ea_ev":0.9,"unit_price_usd":7.2}],"arrangement":{},"system":{"mission_hours":2920,"target_r":0.999}}]`),T0={examples:N0},I0={mission_hours:2920,target_r:.999,target_fit:342.6371005423063,fleet_size:1e3,arrangement:{"BMS AFE":"parallel","Digital isolator":"parallel"},repair_cost:520,recall:{k:10,model_year_fleet:1e5,cost_per_vehicle:520},slot_verdicts:{"BMS AFE":"only candidate","Current sensor":"only candidate","Digital isolator":"only candidate","ECU MCU":"all 3 tied: the tests cannot separate them, so cost decides","Gate driver":"only candidate","Temperature sensor":"only candidate"}},P0=[{entry:1,slot:"ECU MCU",name:"Texas Instruments [ECU MCU]",status:"used",reasons:""},{entry:2,slot:"BMS AFE",name:"Texas Instruments [BMS AFE]",status:"used",reasons:""},{entry:3,slot:"Digital isolator",name:"Texas Instruments [Digital isolator]",status:"used",reasons:""},{entry:4,slot:"Temperature sensor",name:"Texas Instruments [Temperature sensor]",status:"used",reasons:""},{entry:5,slot:"Gate driver",name:"Texas Instruments [Gate driver]",status:"used",reasons:""},{entry:6,slot:"Current sensor",name:"Texas Instruments [Current sensor]",status:"used",reasons:""},{entry:7,slot:"ECU MCU",name:"Veltrix Micro [ECU MCU]",status:"used",reasons:""},{entry:8,slot:"ECU MCU",name:"Norvane Devices [ECU MCU]",status:"used",reasons:""}],b0=[],R0=[{slot:"BMS AFE",name:"Texas Instruments [BMS AFE]",evidence:"raw test data",op_temp_c:55,arrangement:"parallel",test_temp_c:125,device_hours_test:101758e3,failures:0,ea_ev:.7,af_eff:77.6453923295056,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:25.82,price_source:"entered by user",fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288,fit_upper_one_sided:.3791567106355445,r_mission_estimate:.9999997438325143,r_mission_lower_bound:.9999988928630178,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"only candidate in this slot",warranty_failures_estimate:.00025616748565510583,total_cost_estimate:25820.133207092542},{slot:"Current sensor",name:"Texas Instruments [Current sensor]",evidence:"raw test data",op_temp_c:55,arrangement:"series",test_temp_c:125,device_hours_test:6973e3,failures:0,ea_ev:.7,af_eff:77.64539232950558,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:17.35,price_source:"entered by user",fit_estimate:1.280236211692429,fit_lower:0,fit_upper:6.813325063098101,fit_upper_one_sided:5.533088851405671,r_mission_estimate:.9999962617172492,r_mission_lower_bound:.9999838435110714,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"only candidate in this slot",warranty_failures_estimate:.003738282750745517,total_cost_estimate:17351.943912470153},{slot:"Digital isolator",name:"Texas Instruments [Digital isolator]",evidence:"raw test data",op_temp_c:55,arrangement:"parallel",test_temp_c:125,device_hours_test:87285e3,failures:0,ea_ev:.7,af_eff:77.6453923295056,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:3.83,price_source:"entered by user",fit_estimate:.10227515729084385,fit_lower:0,fit_upper:.5443010329951659,fit_upper_one_sided:.44202587570432195,r_mission_estimate:.9999997013565853,r_mission_lower_bound:.9999987092852759,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"only candidate in this slot",warranty_failures_estimate:.0002986434146953106,total_cost_estimate:3830.1552945756416},{slot:"ECU MCU",name:"Norvane Devices [ECU MCU]",evidence:"raw test data",op_temp_c:55,arrangement:"series",test_temp_c:125,device_hours_test:4609e3,failures:1,ea_ev:.7,af_eff:77.6453923295056,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:6.02,price_source:"entered by user",fit_estimate:2.7943294195517585,fit_lower:.07074629568906365,fit_upper:15.56900704255168,fit_upper_one_sided:13.255920186106524,r_mission_estimate:.999991840591383,r_mission_lower_bound:.9999612934621739,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"not enough test data to rank against the others",warranty_failures_estimate:.00815940861693557,total_cost_estimate:6024.251840156086},{slot:"ECU MCU",name:"Texas Instruments [ECU MCU]",evidence:"raw test data",op_temp_c:55,arrangement:"series",test_temp_c:125,device_hours_test:19e5,failures:0,ea_ev:.7,af_eff:77.6453923295056,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:8.21,price_source:"entered by user",fit_estimate:4.6984668969112136,fit_lower:0,fit_upper:25.004902981570027,fit_upper_one_sided:20.30643608465881,r_mission_estimate:.9999862805707732,r_mission_lower_bound:.9999407069645343,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"not enough test data to rank against the others",warranty_failures_estimate:.01371942922675081,total_cost_estimate:8218.113411324408},{slot:"ECU MCU",name:"Veltrix Micro [ECU MCU]",evidence:"raw test data",op_temp_c:55,arrangement:"series",test_temp_c:150,device_hours_test:94248,failures:1,ea_ev:.7,af_eff:259.1825292859798,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:10.48,price_source:"entered by user",fit_estimate:40.937576916090926,fit_lower:1.0364497117036886,fit_upper:228.0895798655908,fit_upper_one_sided:194.20231860112887,r_mission_estimate:.9998804694197542,r_mission_lower_bound:.9994330899839262,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"not enough test data to rank against the others",warranty_failures_estimate:.11953058024586075,total_cost_estimate:402306.3361415226},{slot:"Gate driver",name:"Texas Instruments [Gate driver]",evidence:"raw test data",op_temp_c:85,arrangement:"series",test_temp_c:125,device_hours_test:87285e3,failures:0,ea_ev:.7,af_eff:9.763278579438657,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:8.03,price_source:"entered by user",fit_estimate:.8133737707877684,fit_lower:0,fit_upper:4.328716722399897,fit_upper_one_sided:3.515342951612128,r_mission_estimate:.9999976249514098,r_mission_lower_bound:.9999897352512642,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"only candidate in this slot",warranty_failures_estimate:.0023750485902679147,total_cost_estimate:8031.235025332899},{slot:"Temperature sensor",name:"Texas Instruments [Temperature sensor]",evidence:"raw test data",op_temp_c:55,arrangement:"series",test_temp_c:125,device_hours_test:101758e3,failures:0,ea_ev:.7,af_eff:77.6453923295056,qty_per_vehicle:1,hours_powered:2920,unit_price_usd:1.29,price_source:"entered by user",fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288,fit_upper_one_sided:.3791567106355445,r_mission_estimate:.9999997438325143,r_mission_lower_bound:.9999988928630178,meets_target_at_confidence:!0,reliability_tier:1,reliability_verdict:"only candidate in this slot",warranty_failures_estimate:.00025616748565510583,total_cost_estimate:1290.1332070925407}],U0=3,F0=3,O0=[{scenario:1,recommended:!0,combination:"Norvane Devices [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",system_r_mission_estimate:.9999854711548958,system_r_mission_lower:.9999206435790292,system_r_mission_upper:.9999997934208379,system_r_lower_bound:.999933766346713,system_fit_estimate:4.975668030450276,system_fit_lower:.07074629570110706,system_fit_upper:27.17793488292946,system_fit_upper_one_sided:22.683509189117558,meets_target_at_confidence:!0,top_tier_parts:!0,warranty_failures_estimate:.014528845104222476,warranty_failures_lower:.00020657916210975458,warranty_failures_upper:.07935642097078865,purchase_cost:62340,total_cost_estimate:62347.85248671986,total_cost_lower:62340.10742116428,total_cost_upper:71861.75876647113,parts:{"ECU MCU":"Norvane Devices [ECU MCU]","BMS AFE":"Texas Instruments [BMS AFE]","Digital isolator":"Texas Instruments [Digital isolator]","Temperature sensor":"Texas Instruments [Temperature sensor]","Gate driver":"Texas Instruments [Gate driver]","Current sensor":"Texas Instruments [Current sensor]"}},{scenario:2,recommended:!1,combination:"Texas Instruments [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",system_r_mission_estimate:.9999799111697004,system_r_mission_lower:.9998930933289253,system_r_mission_upper:1,system_r_lower_bound:.9999131804157823,system_fit_estimate:6.879805507819976,system_fit_lower:0,system_fit_upper:36.613830821981644,system_fit_upper_one_sided:29.734025087671174,meets_target_at_confidence:!0,top_tier_parts:!0,warranty_failures_estimate:.02008883029958053,warranty_failures_lower:0,warranty_failures_upper:.10690667107471352,purchase_cost:64530,total_cost_estimate:64541.71405788819,total_cost_lower:64530,total_cost_upper:169283.12071123353,parts:{"ECU MCU":"Texas Instruments [ECU MCU]","BMS AFE":"Texas Instruments [BMS AFE]","Digital isolator":"Texas Instruments [Digital isolator]","Temperature sensor":"Texas Instruments [Temperature sensor]","Gate driver":"Texas Instruments [Gate driver]","Current sensor":"Texas Instruments [Current sensor]"}},{scenario:3,recommended:!1,combination:"Veltrix Micro [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",system_r_mission_estimate:.9998741006926443,system_r_mission_lower:.9993003252441145,system_r_mission_upper:.9999969735714215,system_r_lower_bound:.9994055774089462,system_fit_estimate:43.11891552698311,system_fit_lower:1.0364497117011295,system_fit_upper:239.69850770599348,system_fit_upper_one_sided:203.62990760415897,meets_target_at_confidence:!0,top_tier_parts:!0,warranty_failures_estimate:.12589930735573684,warranty_failures_lower:.0030264285785230882,warranty_failures_upper:.6996747558855043,purchase_cost:66800,total_cost_estimate:458629.93678808643,total_cost_lower:66801.5737435626,total_cost_upper:586842.789854834,parts:{"ECU MCU":"Veltrix Micro [ECU MCU]","BMS AFE":"Texas Instruments [BMS AFE]","Digital isolator":"Texas Instruments [Digital isolator]","Temperature sensor":"Texas Instruments [Temperature sensor]","Gate driver":"Texas Instruments [Gate driver]","Current sensor":"Texas Instruments [Current sensor]"}}],A0=[{scenario:1,combination:"Norvane Devices [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",recommended:!0,blocks:[{slot:"ECU MCU",name:"Norvane Devices [ECU MCU]",manufacturer:"Norvane Devices",arrangement:"series",qty:1,r_estimate:.999991840591383,r_lower_bound:.9999612934621739,tier:1,meets_alone:!0,verdict:"not enough test data to rank against the others",op_temp_c:55,test_temp_c:125,device_hours_test:4609e3,failures:1,af:77.6453923295056,fit_estimate:2.7943294195517585,fit_lower:.07074629568906365,fit_upper:15.56900704255168},{slot:"BMS AFE",name:"Texas Instruments [BMS AFE]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Digital isolator",name:"Texas Instruments [Digital isolator]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997013565853,r_lower_bound:.9999987092852759,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:87285e3,failures:0,af:77.6453923295056,fit_estimate:.10227515729084385,fit_lower:0,fit_upper:.5443010329951659},{slot:"Temperature sensor",name:"Texas Instruments [Temperature sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Gate driver",name:"Texas Instruments [Gate driver]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999976249514098,r_lower_bound:.9999897352512642,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:85,test_temp_c:125,device_hours_test:87285e3,failures:0,af:9.763278579438657,fit_estimate:.8133737707877684,fit_lower:0,fit_upper:4.328716722399897},{slot:"Current sensor",name:"Texas Instruments [Current sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999962617172492,r_lower_bound:.9999838435110714,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:6973e3,failures:0,af:77.64539232950558,fit_estimate:1.280236211692429,fit_lower:0,fit_upper:6.813325063098101}],branch_r_lower_bound:.999999999998571,stop_at:null,system_r_estimate:.9999854711548958,system_r_lower_bound:.999933766346713,meets_target_at_confidence:!0,total_cost_estimate:62347.85248671986},{scenario:2,combination:"Texas Instruments [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",recommended:!1,blocks:[{slot:"ECU MCU",name:"Texas Instruments [ECU MCU]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999862805707732,r_lower_bound:.9999407069645343,tier:1,meets_alone:!0,verdict:"not enough test data to rank against the others",op_temp_c:55,test_temp_c:125,device_hours_test:19e5,failures:0,af:77.6453923295056,fit_estimate:4.6984668969112136,fit_lower:0,fit_upper:25.004902981570027},{slot:"BMS AFE",name:"Texas Instruments [BMS AFE]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Digital isolator",name:"Texas Instruments [Digital isolator]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997013565853,r_lower_bound:.9999987092852759,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:87285e3,failures:0,af:77.6453923295056,fit_estimate:.10227515729084385,fit_lower:0,fit_upper:.5443010329951659},{slot:"Temperature sensor",name:"Texas Instruments [Temperature sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Gate driver",name:"Texas Instruments [Gate driver]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999976249514098,r_lower_bound:.9999897352512642,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:85,test_temp_c:125,device_hours_test:87285e3,failures:0,af:9.763278579438657,fit_estimate:.8133737707877684,fit_lower:0,fit_upper:4.328716722399897},{slot:"Current sensor",name:"Texas Instruments [Current sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999962617172492,r_lower_bound:.9999838435110714,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:6973e3,failures:0,af:77.64539232950558,fit_estimate:1.280236211692429,fit_lower:0,fit_upper:6.813325063098101}],branch_r_lower_bound:.999999999998571,stop_at:null,system_r_estimate:.9999799111697004,system_r_lower_bound:.9999131804157823,meets_target_at_confidence:!0,total_cost_estimate:64541.71405788819},{scenario:3,combination:"Veltrix Micro [ECU MCU] + Texas Instruments [BMS AFE] + Texas Instruments [Digital isolator] + Texas Instruments [Temperature sensor] + Texas Instruments [Gate driver] + Texas Instruments [Current sensor]",recommended:!1,blocks:[{slot:"ECU MCU",name:"Veltrix Micro [ECU MCU]",manufacturer:"Veltrix Micro",arrangement:"series",qty:1,r_estimate:.9998804694197542,r_lower_bound:.9994330899839262,tier:1,meets_alone:!0,verdict:"not enough test data to rank against the others",op_temp_c:55,test_temp_c:150,device_hours_test:94248,failures:1,af:259.1825292859798,fit_estimate:40.937576916090926,fit_lower:1.0364497117036886,fit_upper:228.0895798655908},{slot:"BMS AFE",name:"Texas Instruments [BMS AFE]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Digital isolator",name:"Texas Instruments [Digital isolator]",manufacturer:"Texas Instruments",arrangement:"parallel",qty:1,r_estimate:.9999997013565853,r_lower_bound:.9999987092852759,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:87285e3,failures:0,af:77.6453923295056,fit_estimate:.10227515729084385,fit_lower:0,fit_upper:.5443010329951659},{slot:"Temperature sensor",name:"Texas Instruments [Temperature sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999997438325143,r_lower_bound:.9999988928630178,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:101758e3,failures:0,af:77.6453923295056,fit_estimate:.0877286022143842,fit_lower:0,fit_upper:.4668853128499288},{slot:"Gate driver",name:"Texas Instruments [Gate driver]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999976249514098,r_lower_bound:.9999897352512642,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:85,test_temp_c:125,device_hours_test:87285e3,failures:0,af:9.763278579438657,fit_estimate:.8133737707877684,fit_lower:0,fit_upper:4.328716722399897},{slot:"Current sensor",name:"Texas Instruments [Current sensor]",manufacturer:"Texas Instruments",arrangement:"series",qty:1,r_estimate:.9999962617172492,r_lower_bound:.9999838435110714,tier:1,meets_alone:!0,verdict:"only candidate in this slot",op_temp_c:55,test_temp_c:125,device_hours_test:6973e3,failures:0,af:77.64539232950558,fit_estimate:1.280236211692429,fit_lower:0,fit_upper:6.813325063098101}],branch_r_lower_bound:.999999999998571,stop_at:null,system_r_estimate:.9998741006926443,system_r_lower_bound:.9994055774089462,meets_target_at_confidence:!0,total_cost_estimate:458629.93678808643}],$0={system_r:{estimate:.9999854711548958,lower:.9999206435790292,upper:.9999997934208379,lower_bound_95:.999933766346713},system_fit:{estimate:4.975668030450276,lower:.07074629570110706,upper:27.17793488292946},warranty_failures:{estimate:.014528845104222476,lower:.00020657916210975458,upper:.07935642097078865},total_cost:{estimate:62347.85248671986,lower:62340.10742116428,upper:71861.75876647113},purchase_cost:62340,warranty_cost:{estimate:7.843533538856351,lower:.10742116427878567,upper:42.801677129281344},recall_cost:{estimate:.008953181003772962,lower:19904439731167947e-34,upper:9478.95708934185}},q0=2193.8615711683306,B0=[{scenario:1,hours:[0,146,292,438,584,730,876,1022,1168,1314,1460,1606,1752,1898,2044,2190,2336,2482,2628,2774,2920,3066,3212,3358,3504,3650,3796,3942,4088,4234,4380,4526,4672,4818,4964,5110,5256,5402,5548,5694,5840],r_estimate:[1,.999999273552735,.9999985471059974,.9999978206597872,.9999970942141042,.9999963677689487,.9999956413243205,.9999949148802196,.999994188436646,.9999934619935997,.9999927355510809,.9999920091090895,.9999912826676252,.9999905562266883,.9999898297862788,.9999891033463966,.9999883769070418,.9999876504682143,.9999869240299142,.9999861975921412,.9999854711548958,.9999847447181776,.9999840182819868,.9999832918463234,.9999825654111872,.9999818389765783,.9999811125424968,.9999803861089427,.9999796596759158,.9999789332434164,.9999782068114443,.9999774803799993,.9999767539490819,.9999760275186917,.999975301088829,.9999745746594935,.9999738482306852,.9999731218024045,.9999723953746509,.9999716689474247,.9999709425207259],r_lower_bound:[1,.9999966882132103,.9999933764373813,.999990064672513,.9999867529186055,.9999834411756587,.9999801294436725,.9999768177226469,.999973506012582,.9999701943134774,.9999668826253334,.9999635709481499,.9999602592819268,.9999569476266641,.9999536359823618,.9999503243490196,.9999470127266379,.9999437011152166,.9999403895147552,.9999370779252541,.999933766346713,.999930454779132,.9999271432225112,.9999238316768504,.9999205201421495,.9999172086184087,.9999138971056277,.9999105856038066,.9999072741129453,.9999039626330439,.9999006511641023,.9998973397061204,.9998940282590981,.9998907168230357,.9998874053979326,.9998840939837894,.9998807825806055,.9998774711883812,.9998741598071165,.9998708484368111,.9998675370774652]},{scenario:2,hours:[0,146,292,438,584,730,876,1022,1168,1314,1460,1606,1752,1898,2044,2190,2336,2482,2628,2774,2920,3066,3212,3358,3504,3650,3796,3942,4088,4234,4380,4526,4672,4818,4964,5110,5256,5402,5548,5694,5840],r_estimate:[1,.9999989955489039,.9999979910988165,.9999969866497375,.999995982201667,.9999949777546052,.9999939733085518,.9999929688635071,.9999919644194707,.9999909599764429,.9999899555344237,.999988951093413,.9999879466534108,.9999869422144172,.9999859377764321,.9999849333394555,.9999839289034874,.9999829244685279,.999981920034577,.9999809156016344,.9999799111697004,.999978906738775,.9999779023088581,.9999768978799497,.9999758934520498,.9999748890251584,.9999738845992755,.9999728801744012,.9999718757505354,.999970871327678,.9999698669058292,.9999688624849888,.9999678580651572,.9999668536463339,.9999658492285192,.9999648448117129,.999963840395915,.9999628359811258,.999961831567345,.9999608271545728,.999959822742809],r_lower_bound:[1,.999995658841828,.9999913177024944,.9999869765819992,.9999826354803424,.999978294397524,.9999739533335437,.9999696122884013,.9999652712620971,.9999609302546308,.9999565892660024,.9999522482962117,.9999479073452587,.9999435664131434,.9999392254998656,.9999348846054252,.9999305437298223,.9999262028730566,.9999218620351279,.9999175212160366,.9999131804157823,.9999088396343647,.9999044988717842,.9999001581280406,.9998958174031334,.9998914766970631,.9998871360098293,.9998827953414319,.9998784546918708,.999874114061146,.9998697734492578,.9998654328562053,.9998610922819892,.9998567517266087,.9998524111900643,.9998480706723557,.9998437301734829,.9998393896934457,.9998350492322441,.9998307087898778,.9998263683663471]},{scenario:3,hours:[0,146,292,438,584,730,876,1022,1168,1314,1460,1606,1752,1898,2044,2190,2336,2482,2628,2774,2920,3066,3212,3358,3504,3650,3796,3942,4088,4234,4380,4526,4672,4818,4964,5110,5256,5402,5548,5694,5840],r_estimate:[1,.9999937046581524,.9999874093559358,.9999811140933499,.9999748188703944,.9999685236870692,.9999622285433739,.9999559334393083,.999949638374872,.9999433433500651,.9999370483648871,.9999307534193378,.9999244585134169,.9999181636471243,.9999118688204595,.9999055740334224,.999899279286013,.9998929845782306,.9998866899100752,.9998803952815465,.9998741006926443,.9998678061433682,.9998615116337182,.9998552171636939,.9998489227332948,.9998426283425211,.9998363339913724,.9998300396798484,.9998237454079488,.9998174511756734,.9998111569830221,.9998048628299944,.9997985687165901,.9997922746428092,.9997859806086511,.9997796866141158,.999773392659203,.9997670987439123,.9997608048682436,.9997545110321967,.9997482172357712],r_lower_bound:[1,.9999702704754888,.999940541834815,.9999108140779523,.9998810872048748,.9998513612155558,.9998216361099692,.9997919118880887,.9997621885498881,.999732466095341,.9997027445244212,.9996730238371024,.9996433040333585,.999613585113163,.9995838670764898,.9995541499233125,.9995244336536049,.9994947182673408,.9994650037644938,.9994352901450377,.9994055774089462,.9993758655561931,.9993461545867521,.9993164445005971,.9992867352977015,.9992570269780394,.9992273195415844,.9991976129883101,.9991679073181904,.999138202531199,.9991084986273098,.9990787956064962,.9990490934687323,.9990193922139916,.9989896918422481,.9989599923534752,.998930293747647,.998900596024737,.9988708991847192,.9988412032275671,.9988115081532545]}],W0={settings:I0,input_report:P0,warnings:b0,parts:R0,n_scenarios:U0,n_meeting_target:F0,scenarios:O0,circuits:A0,recommended:$0,cost_difference_to_next:q0,curves:B0},H0="used",G0="",K0=[],Y0=55,X0=77.6453923295056,J0=4.6984668969112136,Z0=0,e5=25.004902981570027,n5=20.30643608465881,t5=1,r5=2920,s5=.9999862805707732,a5=.9999407069645343,l5=!0,i5={status:H0,reasons:G0,warnings:K0,op_temp_c:Y0,af:X0,fit_estimate:J0,fit_lower:Z0,fit_upper:e5,fit_upper_one_sided:n5,qty_per_vehicle:t5,hours_powered:r5,r_mission_estimate:s5,r_mission_lower_bound:a5,meets_target_at_confidence:l5},o5="light",u5=`<?xml version="1.0" encoding="utf-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="576pt" height="306.72pt" viewBox="0 0 576 306.72" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:date>2026-12-13T21:11:50.790927</dc:date>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_2">
      <path d="M 283.799266 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m090028d1cc" d="M 0 0 
L 0 2.75 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#m090028d1cc" x="283.799266" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_4">
      <path d="M 402.862429 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m090028d1cc" x="402.862429" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_6">
      <path d="M 521.925591 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m090028d1cc" x="521.925591" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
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
       <path id="mad441e8089" d="M 0 0 
L 0 1.375 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#mad441e8089" x="228.981469" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_5">
     <g id="line2d_8">
      <path d="M 245.801915 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="245.801915" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_6">
     <g id="line2d_9">
      <path d="M 255.907465 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="255.907465" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_7">
     <g id="line2d_10">
      <path d="M 263.154459 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="263.154459" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_8">
     <g id="line2d_11">
      <path d="M 268.808501 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="268.808501" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_9">
     <g id="line2d_12">
      <path d="M 273.445224 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="273.445224" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_10">
     <g id="line2d_13">
      <path d="M 277.375487 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="277.375487" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_11">
     <g id="line2d_14">
      <path d="M 280.786373 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="280.786373" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_12">
     <g id="line2d_15">
      <path d="M 348.044632 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="348.044632" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_13">
     <g id="line2d_16">
      <path d="M 364.865077 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="364.865077" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_14">
     <g id="line2d_17">
      <path d="M 374.970628 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="374.970628" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_15">
     <g id="line2d_18">
      <path d="M 382.217621 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="382.217621" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_16">
     <g id="line2d_19">
      <path d="M 387.871664 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="387.871664" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_17">
     <g id="line2d_20">
      <path d="M 392.508387 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="392.508387" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_18">
     <g id="line2d_21">
      <path d="M 396.43865 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="396.43865" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_19">
     <g id="line2d_22">
      <path d="M 399.849536 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="399.849536" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_20">
     <g id="line2d_23">
      <path d="M 467.107795 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="467.107795" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_21">
     <g id="line2d_24">
      <path d="M 483.92824 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="483.92824" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_22">
     <g id="line2d_25">
      <path d="M 494.03379 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="494.03379" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_23">
     <g id="line2d_26">
      <path d="M 501.280784 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="501.280784" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_24">
     <g id="line2d_27">
      <path d="M 506.934826 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="506.934826" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_25">
     <g id="line2d_28">
      <path d="M 511.571549 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="511.571549" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_26">
     <g id="line2d_29">
      <path d="M 515.501812 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="515.501812" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_27">
     <g id="line2d_30">
      <path d="M 518.912698 269.249141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mad441e8089" x="518.912698" y="269.249141" style="fill: #4d535b; stroke: #4d535b"/>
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
       <path id="m50e56f75f5" d="M 0 0 
L -2.75 0 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#m50e56f75f5" x="207.792812" y="252.867534" style="fill: #4d535b; stroke: #4d535b"/>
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
       <use xlink:href="#m50e56f75f5" x="207.792812" y="225.564855" style="fill: #4d535b; stroke: #4d535b"/>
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
       <use xlink:href="#m50e56f75f5" x="207.792812" y="198.262177" style="fill: #4d535b; stroke: #4d535b"/>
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
       <use xlink:href="#m50e56f75f5" x="207.792812" y="170.959498" style="fill: #4d535b; stroke: #4d535b"/>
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
       <use xlink:href="#m50e56f75f5" x="207.792812" y="143.65682" style="fill: #4d535b; stroke: #4d535b"/>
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
       <use xlink:href="#m50e56f75f5" x="207.792812" y="116.354141" style="fill: #4d535b; stroke: #4d535b"/>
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
       <use xlink:href="#m50e56f75f5" x="207.792812" y="89.051463" style="fill: #4d535b; stroke: #4d535b"/>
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
       <use xlink:href="#m50e56f75f5" x="207.792812" y="61.748784" style="fill: #4d535b; stroke: #4d535b"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke-dasharray: 3.934848,1.701556; stroke-dashoffset: 0; stroke: #c00000; stroke-width: 1.063472"/>
   </g>
   <g id="LineCollection_2">
    <path d="M 224.267685 252.867534 
L 452.473614 252.867534 
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_3">
    <path d="M 224.267685 225.564855 
L 440.745896 225.564855 
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_4">
    <path d="M 224.267685 198.262177 
L 383.169989 198.262177 
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_5">
    <path d="M 224.267685 170.959498 
L 387.136516 170.959498 
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_6">
    <path d="M 224.267685 143.65682 
L 383.169989 143.65682 
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_7">
    <path d="M 334.383471 116.354141 
L 473.839606 116.354141 
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_8">
    <path d="M 224.267685 89.051463 
L 486.089078 89.051463 
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
   </g>
   <g id="LineCollection_9">
    <path d="M 403.78804 61.748784 
L 543.244175 61.748784 
" clip-path="url(#p8ce77d7f4f)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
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
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
   </g>
   <g id="PathCollection_2">
    <path d="M 447.092467 258.628009 
L 447.092467 247.107059 
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 435.364749 231.32533 
L 435.364749 219.80438 
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 377.788843 204.022652 
L 377.788843 192.501702 
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 381.755369 176.719973 
L 381.755369 165.199023 
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 377.788843 149.417295 
L 377.788843 137.896345 
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 469.681264 122.114616 
L 469.681264 110.593666 
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 480.707931 94.811938 
L 480.707931 83.290988 
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    <path d="M 539.085832 67.509259 
L 539.085832 55.988309 
" clip-path="url(#p8ce77d7f4f)" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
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
" clip-path="url(#peae4c8f842)" style="fill: #ffffff"/>
  </g>
  <g id="line2d_39">
   <path d="M 326.452349 16.923588 
L 346.779526 16.923588 
" clip-path="url(#peae4c8f842)" style="fill: none; stroke: #0072bd; stroke-width: 1.949699"/>
  </g>
  <g id="line2d_40">
   <path d="M 336.615937 16.923588 
" clip-path="url(#peae4c8f842)" style="fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square"/>
   <defs>
    <path id="m89b8775657" d="M 0 3.101794 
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
   <g clip-path="url(#peae4c8f842)">
    <use xlink:href="#m89b8775657" x="336.615937" y="16.923588" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
   </g>
  </g>
  <g id="line2d_41">
   <path d="M 336.615937 16.923588 
" clip-path="url(#peae4c8f842)" style="fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square"/>
   <defs>
    <path id="m78b2a00c2e" d="M 0 5.760475 
L 0 -5.760475 
" style="stroke: #0072bd; stroke-width: 0.886227"/>
   </defs>
   <g clip-path="url(#peae4c8f842)">
    <use xlink:href="#m78b2a00c2e" x="336.615937" y="16.923588" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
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
  <clipPath id="p8ce77d7f4f">
   <rect x="207.792812" y="45.367177" width="362.447188" height="223.881964"/>
  </clipPath>
  <clipPath id="peae4c8f842">
   <path d="M 326.452349 27.087177 
L 326.452349 6.76 
L 346.779526 6.76 
L 346.779526 27.087177 
"/>
  </clipPath>
 </defs>
</svg>
`,f5=`<?xml version="1.0" encoding="utf-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="576pt" height="162.72pt" viewBox="0 0 576 162.72" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:date>2026-12-13T21:11:51.556791</dc:date>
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
" clip-path="url(#p7627e7c275)" style="fill: #d4926d; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 110.747912 48.727139 
L 110.747912 9.666104 
L 170.88181 9.666104 
L 170.88181 48.727139 
z
" clip-path="url(#p7627e7c275)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 170.88181 48.727139 
L 170.88181 9.666104 
L 231.015707 9.666104 
L 231.015707 48.727139 
z
" clip-path="url(#p7627e7c275)" style="fill: #fbeddf; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 231.015707 48.727139 
L 231.015707 9.666104 
L 291.149605 9.666104 
L 291.149605 48.727139 
z
" clip-path="url(#p7627e7c275)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 291.149605 48.727139 
L 291.149605 9.666104 
L 351.283503 9.666104 
L 351.283503 48.727139 
z
" clip-path="url(#p7627e7c275)" style="fill: #e3b497; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 351.283503 48.727139 
L 351.283503 9.666104 
L 411.4174 9.666104 
L 411.4174 48.727139 
z
" clip-path="url(#p7627e7c275)" style="fill: #dea888; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 411.4174 48.727139 
L 411.4174 9.666104 
L 471.551298 9.666104 
L 471.551298 48.727139 
z
" clip-path="url(#p7627e7c275)" style="fill: #cd8259; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 50.614015 87.788174 
L 50.614015 48.727139 
L 110.747912 48.727139 
L 110.747912 87.788174 
z
" clip-path="url(#p7627e7c275)" style="fill: #ce845a; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 110.747912 87.788174 
L 110.747912 48.727139 
L 170.88181 48.727139 
L 170.88181 87.788174 
z
" clip-path="url(#p7627e7c275)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 170.88181 87.788174 
L 170.88181 48.727139 
L 231.015707 48.727139 
L 231.015707 87.788174 
z
" clip-path="url(#p7627e7c275)" style="fill: #fbeddf; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 231.015707 87.788174 
L 231.015707 48.727139 
L 291.149605 48.727139 
L 291.149605 87.788174 
z
" clip-path="url(#p7627e7c275)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 291.149605 87.788174 
L 291.149605 48.727139 
L 351.283503 48.727139 
L 351.283503 87.788174 
z
" clip-path="url(#p7627e7c275)" style="fill: #e3b497; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 351.283503 87.788174 
L 351.283503 48.727139 
L 411.4174 48.727139 
L 411.4174 87.788174 
z
" clip-path="url(#p7627e7c275)" style="fill: #dea888; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 411.4174 87.788174 
L 411.4174 48.727139 
L 471.551298 48.727139 
L 471.551298 87.788174 
z
" clip-path="url(#p7627e7c275)" style="fill: #ca7a4e; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 50.614015 126.849209 
L 50.614015 87.788174 
L 110.747912 87.788174 
L 110.747912 126.849209 
z
" clip-path="url(#p7627e7c275)" style="fill: #b54810; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 110.747912 126.849209 
L 110.747912 87.788174 
L 170.88181 87.788174 
L 170.88181 126.849209 
z
" clip-path="url(#p7627e7c275)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 170.88181 126.849209 
L 170.88181 87.788174 
L 231.015707 87.788174 
L 231.015707 126.849209 
z
" clip-path="url(#p7627e7c275)" style="fill: #fbeddf; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 231.015707 126.849209 
L 231.015707 87.788174 
L 291.149605 87.788174 
L 291.149605 126.849209 
z
" clip-path="url(#p7627e7c275)" style="fill: #fdf1e4; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 291.149605 126.849209 
L 291.149605 87.788174 
L 351.283503 87.788174 
L 351.283503 126.849209 
z
" clip-path="url(#p7627e7c275)" style="fill: #e3b497; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 351.283503 126.849209 
L 351.283503 87.788174 
L 411.4174 87.788174 
L 411.4174 126.849209 
z
" clip-path="url(#p7627e7c275)" style="fill: #dea888; stroke: #ffffff; stroke-width: 2.126945"/>
    <path d="M 411.4174 126.849209 
L 411.4174 87.788174 
L 471.551298 87.788174 
L 471.551298 126.849209 
z
" clip-path="url(#p7627e7c275)" style="fill: #b4470e; stroke: #ffffff; stroke-width: 2.126945"/>
   </g>
   <g id="text_11">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(136.738845 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_12">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(136.738845 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_13">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(136.738845 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_14">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(196.872743 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_15">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(196.872743 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_16">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(196.872743 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_17">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(257.006641 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_18">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(257.006641 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_19">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(257.006641 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_20">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(317.140538 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_21">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(317.140538 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_22">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(317.140538 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_23">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(377.274436 110.599473) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_24">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(377.274436 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_25">
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #1b2128" transform="translate(377.274436 32.477402) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_26">
    <g clip-path="url(#p7627e7c275)">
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
    <g clip-path="url(#p7627e7c275)">
     <!-- TI -->
     <g style="fill: #ffffff" transform="translate(76.604948 71.538438) scale(0.09 -0.09)">
      <use xlink:href="#DejaVuSans-37"/>
      <use xlink:href="#DejaVuSans-2c" transform="translate(61.078125 0)"/>
     </g>
    </g>
   </g>
   <g id="text_28">
    <g clip-path="url(#p7627e7c275)">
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
    <g clip-path="url(#p7627e7c275)">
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
    <g clip-path="url(#p7627e7c275)">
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
    <g clip-path="url(#p7627e7c275)">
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
  <clipPath id="p7627e7c275">
   <rect x="44.600625" y="5.76" width="432.964063" height="124.995312"/>
  </clipPath>
 </defs>
</svg>
`,c5=`<?xml version="1.0" encoding="utf-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="576pt" height="316.8pt" viewBox="0 0 576 316.8" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:date>2026-12-13T21:11:52.381250</dc:date>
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
" clip-path="url(#p79692fd5cc)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_2">
      <path d="M 86.353105 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="mee34e9f204" d="M 0 0 
L 0 2.75 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#mee34e9f204" x="86.353105" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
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
" clip-path="url(#p79692fd5cc)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_4">
      <path d="M 182.737622 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mee34e9f204" x="182.737622" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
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
" clip-path="url(#p79692fd5cc)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_6">
      <path d="M 279.122138 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mee34e9f204" x="279.122138" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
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
" clip-path="url(#p79692fd5cc)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_8">
      <path d="M 375.506655 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mee34e9f204" x="375.506655" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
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
" clip-path="url(#p79692fd5cc)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_10">
      <path d="M 471.891172 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#mee34e9f204" x="471.891172" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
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
       <path id="m5cb7e7f04e" d="M 0 0 
L 0 1.375 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#m5cb7e7f04e" x="134.545363" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_7">
     <g id="line2d_12">
      <path d="M 230.92988 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m5cb7e7f04e" x="230.92988" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_8">
     <g id="line2d_13">
      <path d="M 327.314397 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m5cb7e7f04e" x="327.314397" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="xtick_9">
     <g id="line2d_14">
      <path d="M 423.698913 279.329141 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m5cb7e7f04e" x="423.698913" y="279.329141" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
   </g>
   <g id="matplotlib.axis_2">
    <g id="ytick_1">
     <g id="line2d_15">
      <path d="M 75.186484 217.169468 
L 570.24 217.169468 
" clip-path="url(#p79692fd5cc)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_16">
      <path d="M 75.186484 217.169468 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m9fad272208" d="M 0 0 
L -2.75 0 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#m9fad272208" x="75.186484" y="217.169468" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_6">
      <!-- $100,000 -->
      <g style="fill: #4d535b" transform="translate(22.520859 220.968687) scale(0.1 -0.1)">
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
      <path d="M 75.186484 97.827647 
L 570.24 97.827647 
" clip-path="url(#p79692fd5cc)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_18">
      <path d="M 75.186484 97.827647 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m9fad272208" x="75.186484" y="97.827647" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_7">
      <!-- $300,000 -->
      <g style="fill: #4d535b" transform="translate(22.520859 101.626866) scale(0.1 -0.1)">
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
      <path d="M 75.186484 42.336861 
L 570.24 42.336861 
" clip-path="url(#p79692fd5cc)" style="fill: none; stroke: #e3e5e8; stroke-width: 0.5; stroke-linecap: square"/>
     </g>
     <g id="line2d_20">
      <path d="M 75.186484 42.336861 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m9fad272208" x="75.186484" y="42.336861" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
     <g id="text_8">
      <!-- $500,000 -->
      <g style="fill: #4d535b" transform="translate(22.520859 46.13608) scale(0.1 -0.1)">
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
      <path d="M 75.186484 270.666995 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <defs>
       <path id="m97ff281228" d="M 0 0 
L -1.375 0 
" style="stroke: #4d535b"/>
      </defs>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="270.666995" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_5">
     <g id="line2d_22">
      <path d="M 75.186484 261.214983 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="261.214983" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_6">
     <g id="line2d_23">
      <path d="M 75.186484 252.519975 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="252.519975" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_7">
     <g id="line2d_24">
      <path d="M 75.186484 244.469655 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="244.469655" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_8">
     <g id="line2d_25">
      <path d="M 75.186484 236.974987 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="236.974987" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_9">
     <g id="line2d_26">
      <path d="M 75.186484 229.964193 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="229.964193" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_10">
     <g id="line2d_27">
      <path d="M 75.186484 223.378564 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="223.378564" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_11">
     <g id="line2d_28">
      <path d="M 75.186484 195.370689 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="195.370689" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_12">
     <g id="line2d_29">
      <path d="M 75.186484 177.22367 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="177.22367" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_13">
     <g id="line2d_30">
      <path d="M 75.186484 161.678682 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="161.678682" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_14">
     <g id="line2d_31">
      <path d="M 75.186484 148.082259 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="148.082259" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_15">
     <g id="line2d_32">
      <path d="M 75.186484 135.999862 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="135.999862" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_16">
     <g id="line2d_33">
      <path d="M 75.186484 125.127835 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="125.127835" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_17">
     <g id="line2d_34">
      <path d="M 75.186484 115.245606 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="115.245606" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_18">
     <g id="line2d_35">
      <path d="M 75.186484 106.187895 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="106.187895" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_19">
     <g id="line2d_36">
      <path d="M 75.186484 90.065088 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="90.065088" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_20">
     <g id="line2d_37">
      <path d="M 75.186484 82.820431 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="82.820431" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_21">
     <g id="line2d_38">
      <path d="M 75.186484 76.028869 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="76.028869" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_22">
     <g id="line2d_39">
      <path d="M 75.186484 69.637048 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="69.637048" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_23">
     <g id="line2d_40">
      <path d="M 75.186484 63.600517 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="63.600517" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_24">
     <g id="line2d_41">
      <path d="M 75.186484 57.881849 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="57.881849" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_25">
     <g id="line2d_42">
      <path d="M 75.186484 52.449237 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="52.449237" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
    <g id="ytick_26">
     <g id="line2d_43">
      <path d="M 75.186484 47.275421 
" style="fill: none; stroke: #4d535b; stroke-width: 1.5; stroke-linecap: square"/>
      <g>
       <use xlink:href="#m97ff281228" x="75.186484" y="47.275421" style="fill: #4d535b; stroke: #4d535b"/>
      </g>
     </g>
    </g>
   </g>
   <g id="LineCollection_1">
    <path d="M 86.353105 279.329141 
L 86.353105 40.88 
" clip-path="url(#p79692fd5cc)" style="fill: none; stroke-dasharray: 3.934848,1.701556; stroke-dashoffset: 0; stroke: #c00000; stroke-width: 1.063472"/>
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
" clip-path="url(#p79692fd5cc)" style="fill: #1e7b34; fill-opacity: 0.54902; stroke: #1e7b34; stroke-opacity: 0.54902; stroke-width: 0.886227"/>
    <path d="M 438.418917 267.835652 
C 439.241522 267.835652 440.030547 267.508828 440.612217 266.927158 
C 441.193887 266.345488 441.520711 265.556464 441.520711 264.733858 
C 441.520711 263.911253 441.193887 263.122228 440.612217 262.540559 
C 440.030547 261.958889 439.241522 261.632064 438.418917 261.632064 
C 437.596312 261.632064 436.807287 261.958889 436.225617 262.540559 
C 435.643947 263.122228 435.317123 263.911253 435.317123 264.733858 
C 435.317123 265.556464 435.643947 266.345488 436.225617 266.927158 
C 436.807287 267.508828 437.596312 267.835652 438.418917 267.835652 
z
" clip-path="url(#p79692fd5cc)" style="fill: #1e7b34; fill-opacity: 0.54902; stroke: #1e7b34; stroke-opacity: 0.54902; stroke-width: 0.886227"/>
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
" clip-path="url(#p79692fd5cc)" style="fill: #1e7b34; fill-opacity: 0.54902; stroke: #1e7b34; stroke-opacity: 0.54902; stroke-width: 0.886227"/>
   </g>
   <g id="line2d_44">
    <path d="M 446.355577 268.490543 
" clip-path="url(#p79692fd5cc)" style="fill: none; stroke: #1a1a1a; stroke-width: 1.595208; stroke-linejoin: miter"/>
   </g>
   <g id="PathCollection_2">
    <defs>
     <path id="m2c0058e9c8" d="M 0 2.570058 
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
    <g clip-path="url(#p79692fd5cc)">
     <use xlink:href="#m2c0058e9c8" x="446.355577" y="268.490543" style="fill: #1a1a1a; stroke: #1a1a1a; stroke-width: 0.886227"/>
    </g>
   </g>
   <g id="text_9">
    <g clip-path="url(#p79692fd5cc)">
     <!-- no recall likely -->
     <g style="fill: #4d535b" transform="translate(458.573793 269.0794) scale(0.09 -0.09)">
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
    <g clip-path="url(#p79692fd5cc)">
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
     <path id="m0c307acd59" d="M 0 -8.419156 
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
    <g clip-path="url(#p79692fd5cc)">
     <use xlink:href="#m0c307acd59" x="446.355577" y="268.490543" style="fill: #0072bd; stroke: #0072bd; stroke-width: 0.886227"/>
    </g>
   </g>
   <g id="text_11">
    <g clip-path="url(#p79692fd5cc)">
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
" clip-path="url(#p0578381386)" style="fill: #ffffff"/>
  </g>
  <g id="line2d_45">
   <path d="M 288.412773 14.68 
" clip-path="url(#p0578381386)" style="fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square"/>
   <defs>
    <path id="mcb3b391fe9" d="M 0 3.101794 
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
   <g clip-path="url(#p0578381386)">
    <use xlink:href="#mcb3b391fe9" x="288.412773" y="14.68" style="fill: #1e7b34; stroke: #1e7b34; stroke-width: 0.886227"/>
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
  <clipPath id="p79692fd5cc">
   <rect x="75.186484" y="40.88" width="495.053516" height="238.449141"/>
  </clipPath>
  <clipPath id="p0578381386">
   <path d="M 280.492773 22.6 
L 280.492773 6.76 
L 296.332773 6.76 
L 296.332773 22.6 
"/>
  </clipPath>
 </defs>
</svg>
`,d5={theme:o5,rates_svg:u5,heatmap_svg:f5,cost_svg:c5},At={},jn=(At==null?void 0:At.VITE_MOCK)==="1",au=(At==null?void 0:At.VITE_API_URL)??"",lu=".venv/Scripts/python -m uvicorn dashboard.api.app:app --port 8000",gu=o=>au?`${au.replace(/\/$/,"")}${o}`:o.replace(/^\//,"");async function zr(o,c){const u=await fetch(gu(o),c===void 0?void 0:{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(c)});if(!u.ok){let k=`${u.status} ${u.statusText}`,y=!1;try{const x=await u.json();Array.isArray(x.detail)?k=x.detail.map(M=>{var z;return`${(z=M.loc)==null?void 0:z.slice(1).join(".")}: ${M.msg}`}).join("; "):x.detail&&(k=String(x.detail)),y=x.detail!=null}catch{}const D=new Error(k);throw D.serverFault=y&&u.status>=500,D}return u.json()}const p5=()=>jn?Promise.resolve(z0):zr("/api/library"),m5=()=>jn?Promise.resolve(T0):zr("/api/examples");function h5(o,c){return jn?Promise.resolve(i5):zr("/api/preview",{part:o,system:c})}function _5(o){return jn?Promise.resolve(W0):zr("/api/evaluate",o)}function g5(o,c){return jn?Promise.resolve(d5):zr("/api/figures",{...o,theme:c})}async function y5(o,c,u){var D;if(jn)throw new Error("export needs the simulator API (not available in mock mode)");const k=await fetch(gu("/api/export"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...o,format:c,sections:u})});if(!k.ok){let x=`${k.status} ${k.statusText}`;try{const M=await k.json();M.detail&&(x=typeof M.detail=="string"?M.detail:JSON.stringify(M.detail))}catch{}throw new Error(x)}const y=((D=/filename="([^"]+)"/.exec(k.headers.get("Content-Disposition")??""))==null?void 0:D[1])??`taser-ev-results.${c}`;return{blob:await k.blob(),name:y}}const iu=["op_temp_c","test_temp_c","sample_size","failures","test_hours","unit_price_usd","qty_per_vehicle","hours_powered","ea_ev"];function Xl(){return{slot:"",manufacturer:"",arrangement:"series",values:{},error:null}}const k5=.999;function Jl(o={mission_hours:2920}){return{system:{...o,target_r:k5},arrangement:{},parts:[],draft:Xl(),editingId:null,nextId:1}}const ou=(o,c)=>`${o}|${c.trim().toLowerCase()}`;function x5(o){const c=o.draft;if(!c.slot)return"Choose a component.";if(!c.manufacturer.trim())return"Enter the manufacturer.";if(o.parts.find(y=>y.id!==o.editingId&&ou(y.slot,y.manufacturer)===ou(c.slot,c.manufacturer)))return`${c.manufacturer.trim()} is already entered for ${c.slot}.`;const k=c.values;return k.failures>k.sample_size?"Failures cannot exceed the devices tested.":null}function v5(o,c){switch(c.type){case"setSystem":return c.key==="target_r"?o:{...o,system:{...o.system,[c.key]:c.value}};case"selectSlot":{const u=[...o.parts].reverse().find(y=>y.slot===c.slot),k=Object.fromEntries(iu.map(y=>[y,c.prefill[y]]));return u&&(k.op_temp_c=u.op_temp_c,k.hours_powered=u.hours_powered),{...o,editingId:null,draft:{slot:c.slot,manufacturer:u?"":c.prefill.manufacturer??"",arrangement:o.arrangement[c.slot]??"series",values:k,error:null}}}case"setDraft":return{...o,draft:{...o.draft,[c.key]:c.value,error:null}};case"setValue":{const u={...o.draft.values,[c.key]:c.value};return c.key==="sample_size"&&u.failures>u.sample_size&&(u.failures=u.sample_size),{...o,draft:{...o.draft,values:u,error:null}}}case"submit":{const u=x5(o);if(u)return{...o,draft:{...o.draft,error:u}};const k=o.draft,y={slot:k.slot,manufacturer:k.manufacturer.trim(),...k.values},D={...o.arrangement,[k.slot]:k.arrangement};if(o.editingId!=null){const x=o.parts.map(M=>M.id===o.editingId?{...M,...y,id:M.id}:M);return{...o,parts:x,arrangement:D,editingId:null,draft:Xl()}}return{...o,parts:[...o.parts,{...y,id:o.nextId}],arrangement:D,nextId:o.nextId+1,draft:{...k,manufacturer:"",error:null}}}case"edit":{const u=o.parts.find(y=>y.id===c.id);if(!u)return o;const k=Object.fromEntries(iu.map(y=>[y,u[y]]));return{...o,editingId:u.id,draft:{slot:u.slot,manufacturer:u.manufacturer,arrangement:o.arrangement[u.slot]??"series",values:k,error:null}}}case"cancelEdit":return{...o,editingId:null,draft:Xl()};case"remove":{const u=o.parts.filter(y=>y.id!==c.id),k=Object.fromEntries(Object.entries(o.arrangement).filter(([y])=>u.some(D=>D.slot===y)));return{...o,parts:u,arrangement:k,editingId:o.editingId===c.id?null:o.editingId}}case"setArrangement":return{...o,arrangement:{...o.arrangement,[c.slot]:c.value},draft:o.draft.slot===c.slot?{...o.draft,arrangement:c.value}:o.draft};case"loadExample":{const u=c.example.parts.map((k,y)=>({...k,id:y+1}));return{...Jl(c.example.system),arrangement:{...c.example.arrangement},parts:u,nextId:u.length+1}}case"clear":return Jl();default:throw new Error(`unknown action ${c.type}`)}}function S5(o){const c=Object.fromEntries(Object.entries(o.arrangement).filter(([u])=>o.parts.some(k=>k.slot===u)));return{system:{...o.system},slots:c,parts:o.parts.map(({id:u,...k})=>k)}}function L5({system:o,knobs:c,dispatch:u}){const k=v=>C=>u({type:"setSystem",key:v,value:C}),y=c.mission_hours,D=v=>Number(v).toLocaleString("en-US"),[x,M]=Y.useState(D(o.mission_hours));Y.useEffect(()=>M(D(o.mission_hours)),[o.mission_hours]);const z=()=>{const v=Number(String(x).replace(/[,\s]/g,""));Number.isFinite(v)&&v>=y.min&&v<=y.max?k("mission_hours")(v):M(D(o.mission_hours))};return i.jsxs("section",{className:"panel system system-bar","aria-labelledby":"system-h",children:[i.jsx("h2",{id:"system-h",children:"System"}),i.jsxs("label",{className:"inline",children:["Mission hours",i.jsx("input",{className:"num",inputMode:"decimal",value:x,onChange:v=>M(v.target.value),onBlur:z,"aria-label":"Mission hours",onKeyDown:v=>{v.key==="Enter"&&v.currentTarget.blur()}}),"h"]}),i.jsxs("details",{className:"advanced",children:[i.jsx("summary",{children:"Fleet and repair cost"}),i.jsxs("div",{className:"adv-row",children:[i.jsxs("label",{className:"inline",children:["Vehicles",i.jsx("input",{className:"num",type:"number",min:"1",step:"1",value:o.fleet_size??1e3,onChange:v=>{const C=Number(v.target.value);C>0&&k("fleet_size")(C)}})]}),i.jsxs("label",{className:"inline",children:["Cost of one repair, $",i.jsx("input",{className:"num",type:"number",min:"0",step:"0.01",placeholder:"520",value:o.replacement_cost??"",onChange:v=>{const C=v.target.value;C===""?k("replacement_cost")(null):Number(C)>=0&&k("replacement_cost")(Number(C))}})]})]}),i.jsx("p",{className:"hint",children:"Costs are per this many vehicles (default 1,000). A warranty failure costs one field repair, $520 unless you enter a cost here (1.5 h dealer labour + a $300 module)."})]})]})}const Gs=(o,c,u)=>Math.min(u,Math.max(c,o));function yu(o,{min:c,max:u,log:k}){const y=Gs(o,c,u);return k?(Math.log10(y)-Math.log10(c))/(Math.log10(u)-Math.log10(c)):(y-c)/(u-c)}function ku(o,{min:c,max:u,log:k}){const y=Gs(o,0,1);return k?10**(Math.log10(c)+y*(Math.log10(u)-Math.log10(c))):c+y*(u-c)}function $t(o,{min:c,max:u,step:k=1,log:y}){if(!Number.isFinite(o))return c;let D=o;if(y&&D>0){const M=10**(Math.floor(Math.log10(D))-2);D=Math.round(D/M)*M}D=Math.round(D/k)*k;const x=Math.max(0,-Math.floor(Math.log10(k)+1e-9));return Gs(Number(D.toFixed(x)),c,u)}function Er(o,c,u,k=!1){if(c.log){const y=yu(o,c)+u*(k?.1:.01),D=$t(ku(y,c),c);return D===o?$t(o+u*c.step,c):D}return $t(o+u*c.step*(k?10:1),c)}const j5=o=>-135+270*Gs(o,0,1),Nr=o=>typeof o=="number"&&Number.isFinite(o);function He(o){if(!Nr(o))return"–";if(o>=1)return"1";const c=Math.floor(-Math.log10(1-o)),u=Math.min(9,Math.max(4,c+2));return o.toFixed(u).startsWith("1")?"> 0.999999999":o.toFixed(u)}function Ue(o,c=3){if(!Nr(o))return"–";if(o===0)return"0";const u=Math.abs(o);if(u>=1e9||u<1e-4)return o.toExponential(c-1);const k=Math.max(0,c-1-Math.floor(Math.log10(u)));return o.toLocaleString("en-US",{minimumFractionDigits:k,maximumFractionDigits:k})}const Nn=o=>Nr(o)?Math.round(o).toLocaleString("en-US"):"–";function qt(o){if(!Nr(o))return"–";const c=Math.abs(o)<100?2:0;return(o<0?"−$":"$")+Math.abs(o).toLocaleString("en-US",{minimumFractionDigits:c,maximumFractionDigits:c})}const nt=(o,c,u=Ue)=>`[${u(o)}, ${u(c)}]`;function uu(o,c){return Nr(o)?c==="$"?qt(o):c==="eV"?o.toFixed(2):Number.isInteger(o)?Nn(o):Ue(o,4):"–"}const et=30,Hs=40,Ot=(o,c=et)=>{const u=(o-90)*Math.PI/180;return[Hs+c*Math.cos(u),Hs+c*Math.sin(u)]};function fu(o,c){if(c-o<.01)return"";const[u,k]=Ot(o),[y,D]=Ot(c);return`M ${u} ${k} A ${et} ${et} 0 ${c-o>180?1:0} 1 ${y} ${D}`}function Hl({spec:o,value:c,onChange:u,warn:k,small:y}){const D=Y.useId(),x=Y.useRef(null),M=Y.useRef(null),z=Y.useRef(!1),[v,C]=Y.useState(String(c??"")),[$,E]=Y.useState(!1),O=Number.isFinite(c)?c:o.min,Q=yu(O,o);Y.useEffect(()=>{$||C(String(c??""))},[c,$]),Y.useEffect(()=>{const X=x.current,ne=de=>{de.preventDefault(),u(Er(O,o,de.deltaY<0?1:-1,!1))};return X.addEventListener("wheel",ne,{passive:!1}),()=>X.removeEventListener("wheel",ne)},[O,o,u]);const q=X=>{X.currentTarget.setPointerCapture(X.pointerId),M.current={y:X.clientY,norm:Q}},U=X=>{if(!M.current)return;const ne=X.shiftKey?1e3:200,de=M.current.norm+(M.current.y-X.clientY)/ne,ze=$t(ku(de,o),o);ze!==O&&u(ze)},I=()=>{M.current=null},ie=X=>{const ne=X.key;let de=null;ne==="ArrowUp"||ne==="ArrowRight"?de=Er(O,o,1,X.shiftKey):ne==="ArrowDown"||ne==="ArrowLeft"?de=Er(O,o,-1,X.shiftKey):ne==="PageUp"?de=Er(O,o,1,!0):ne==="PageDown"?de=Er(O,o,-1,!0):ne==="Home"?de=o.min:ne==="End"&&(de=o.max),de!==null&&(X.preventDefault(),u($t(de,o)))},xe=()=>{if(E(!1),z.current){z.current=!1,C(String(c??""));return}const X=Number(String(v).replace(/[,$\s]/g,""));Number.isFinite(X)?u($t(X,o)):C(String(c??""))},ce=j5(Q),[De,ge]=Ot(ce,et-9),[Ee,Pe]=Ot(ce,et-20);return i.jsxs("div",{className:`knob ${y?"knob-small":""} ${k?"warn":""}`,children:[i.jsx("div",{ref:x,className:"knob-dial",role:"slider",tabIndex:0,"aria-labelledby":`${D}-label`,"aria-valuemin":o.min,"aria-valuemax":o.max,"aria-valuenow":O,"aria-valuetext":`${uu(O,o.unit)} ${o.unit}`.trim(),onPointerDown:q,onPointerMove:U,onPointerUp:I,onPointerCancel:I,onKeyDown:ie,onDoubleClick:()=>{E(!0),setTimeout(()=>{var X;return(X=document.getElementById(`${D}-box`))==null?void 0:X.select()},0)},children:i.jsxs("svg",{viewBox:"0 0 80 80","aria-hidden":"true",children:[[...Array(11)].map((X,ne)=>{const de=-135+27*ne,[ze,Le]=Ot(de,et+5),[qe,H]=Ot(de,et+(ne%5===0?9:7));return i.jsx("line",{x1:ze,y1:Le,x2:qe,y2:H,className:"tick"},ne)}),i.jsx("path",{d:fu(-135,135),className:"track"}),i.jsx("path",{d:fu(-135,ce),className:"value"}),i.jsx("circle",{cx:Hs,cy:Hs,r:et-6,className:"cap"}),i.jsx("line",{x1:Ee,y1:Pe,x2:De,y2:ge,className:"pointer"})]})}),i.jsx("label",{id:`${D}-label`,htmlFor:`${D}-box`,className:"knob-label",children:o.label}),i.jsxs("div",{className:"knob-readout",children:[o.unit==="$"&&i.jsx("span",{className:"unit",children:"$"}),i.jsx("input",{id:`${D}-box`,className:"num",inputMode:"decimal",value:$?v:o.unit==="$"?O.toFixed(2):uu(O,o.unit),onFocus:()=>{E(!0),C(String(c??""))},onChange:X=>C(X.target.value),onBlur:xe,onKeyDown:X=>{X.key==="Enter"&&X.currentTarget.blur(),X.key==="Escape"&&(z.current=!0,X.currentTarget.blur())}}),o.unit&&o.unit!=="$"&&i.jsx("span",{className:"unit",children:o.unit})]}),k&&i.jsx("div",{className:"knob-warn",role:"note",children:k})]})}const Q5=["op_temp_c","test_temp_c","sample_size","failures","test_hours","unit_price_usd","qty_per_vehicle"];function w5({library:o,missionHours:c,draft:u,editing:k,preview:y,mock:D,dispatch:x}){const M=E=>{var O;return(O=o.slots.find(Q=>Q.slot===E))==null?void 0:O.prefill},z=E=>O=>x({type:"setValue",key:E,value:O}),v=o.knobs,C=u.values,$=E=>E==="failures"?{...v.failures,max:Math.max(0,Math.min(v.failures.max,C.sample_size??0))}:v[E];return i.jsxs("section",{className:"panel part-form","aria-labelledby":"part-h",children:[i.jsx("h2",{id:"part-h",children:k?"Edit part":"Add a part"}),i.jsxs("div",{className:"form-row",children:[i.jsxs("label",{className:"field",children:[i.jsx("span",{className:"field-label",children:"Component"}),i.jsxs("select",{value:u.slot,disabled:k,onChange:E=>E.target.value&&x({type:"selectSlot",slot:E.target.value,prefill:M(E.target.value)}),children:[i.jsx("option",{value:"",children:"Choose…"}),o.slots.map(E=>i.jsx("option",{value:E.slot,children:E.slot},E.slot))]})]}),i.jsxs("label",{className:"field",children:[i.jsx("span",{className:"field-label",children:"Manufacturer"}),i.jsx("input",{type:"text",value:u.manufacturer,placeholder:"e.g. Supplier B",disabled:!u.slot,onChange:E=>x({type:"setDraft",key:"manufacturer",value:E.target.value}),onKeyDown:E=>{E.key==="Enter"&&x({type:"submit"})}})]})]}),u.slot&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"field",children:[i.jsx("span",{className:"field-label",id:"arr-label",children:"Connected in the system"}),i.jsx("div",{className:"segmented",role:"radiogroup","aria-labelledby":"arr-label",children:["series","parallel"].map(E=>i.jsx("button",{type:"button",role:"radio","aria-checked":u.arrangement===E,className:u.arrangement===E?"on":"",onClick:()=>x({type:"setDraft",key:"arrangement",value:E}),children:E},E))}),i.jsxs("span",{className:"hint",children:["Applies to every manufacturer of ",u.slot,"."]})]}),i.jsxs("div",{className:"knob-grid",children:[Q5.map(E=>i.jsx(Hl,{spec:$(E),value:C[E],onChange:z(E)},E)),i.jsxs("div",{className:"knob-with-note",children:[i.jsx(Hl,{spec:v.hours_powered,value:C.hours_powered??c,onChange:z("hours_powered")}),C.hours_powered==null?i.jsx("span",{className:"hint",children:"same as the mission"}):i.jsx("button",{type:"button",className:"link",onClick:()=>z("hours_powered")(null),children:"same as the mission"})]})]}),i.jsxs("details",{className:"advanced",children:[i.jsx("summary",{children:"Advanced"}),i.jsx("div",{className:"knob-grid",children:i.jsx(Hl,{spec:v.ea_ev,value:C.ea_ev,onChange:z("ea_ev")})}),i.jsx("p",{className:"hint",children:"Activation energy 0.7 eV is what every report in our data assumes."})]}),i.jsx(D5,{preview:y,mock:D}),u.error&&i.jsx("p",{className:"error",role:"alert",children:u.error}),i.jsxs("div",{className:"actions",children:[i.jsx("button",{type:"button",className:"primary",onClick:()=>x({type:"submit"}),children:k?"Save changes":"Submit to system"}),k&&i.jsx("button",{type:"button",onClick:()=>x({type:"cancelEdit"}),children:"Cancel"})]})]})]})}function D5({preview:o,mock:c}){return o?o.status==="excluded"?i.jsxs("div",{className:"preview bad",role:"status",children:[i.jsx("strong",{children:"Can't be used:"})," ",o.reasons]}):i.jsxs("div",{className:`preview ${o.meets_target_at_confidence?"ok":"bad"}`,role:"status","aria-live":"polite",children:[c&&i.jsx("span",{className:"tag",children:"sample numbers"}),i.jsxs("div",{children:[i.jsxs("span",{className:"k",children:["Failure rate at ",Ue(o.op_temp_c)," °C"]}),i.jsxs("span",{className:"num",children:[Ue(o.fit_estimate)," FIT"]}),i.jsxs("span",{className:"num dim",children:["95% CI ",nt(o.fit_lower,o.fit_upper)]})]}),i.jsxs("div",{children:[i.jsx("span",{className:"k",children:"R, 95% lower bound"}),i.jsx("span",{className:"num",children:He(o.r_mission_lower_bound)}),i.jsx("span",{className:`badge ${o.meets_target_at_confidence?"ok":"bad"}`,children:o.meets_target_at_confidence?"Meets target alone":"Below target alone"})]}),o.reasons&&i.jsxs("div",{className:"warn-text",children:["! ",o.reasons]})]}):null}function V5({slots:o,parts:c,arrangement:u,results:k,dispatch:y}){const D=Object.fromEntries(((k==null?void 0:k.parts)??[]).map(z=>[z.name,z])),x=Object.fromEntries(((k==null?void 0:k.input_report)??[]).map(z=>[z.name,z])),M=o.filter(z=>c.some(v=>v.slot===z));return M.length?i.jsxs("section",{className:"panel parts","aria-labelledby":"parts-h",children:[i.jsxs("h2",{id:"parts-h",children:["Parts in the system ",i.jsx("span",{className:"count",children:c.length})]}),M.map(z=>{const v=u[z]??"series",C=c.filter(O=>O.slot===z),$=C.map(O=>{var Q;return(Q=x[`${O.manufacturer} [${O.slot}]`])==null?void 0:Q.status}),E=$.includes("excluded")?"excluded":$.includes("used with warning")?"note":null;return i.jsxs("details",{className:"slot-group",children:[i.jsxs("summary",{className:"slot-head",children:[i.jsxs("span",{className:"slot-name",children:[z," ",i.jsxs("span",{className:"dim part-count",children:[C.length," part",C.length===1?"":"s"]}),E&&i.jsxs("span",{className:E==="excluded"?"error-text":"warn-text",children:[" ! ",E]})]}),i.jsx("button",{type:"button",className:`chip ${v}`,title:"Switch how this component is connected",onClick:O=>{O.preventDefault(),y({type:"setArrangement",slot:z,value:v==="series"?"parallel":"series"})},children:v})]}),i.jsx("ul",{children:C.map(O=>{const Q=`${O.manufacturer} [${O.slot}]`,q=D[Q],U=x[Q];return i.jsxs("li",{className:(U==null?void 0:U.status)==="excluded"?"excluded":"",children:[i.jsxs("div",{className:"part-main",children:[i.jsx("strong",{children:O.manufacturer}),i.jsxs("span",{className:"num dim",children:[Ue(O.op_temp_c)," °C · ",Nn(O.sample_size)," dev · ",Nn(O.failures)," f · ",Nn(O.test_hours)," h @ ",Ue(O.test_temp_c)," °C"]})]}),q&&i.jsxs("div",{className:"part-result",children:[q.evidence==="report FIT"?i.jsxs("span",{className:"num",title:"Test data incomplete: the report's published FIT, converted to this part's operating temperature",children:[Ue(q.fit_estimate)," FIT ",i.jsx("span",{className:"dim",children:"from published FIT"})]}):i.jsxs("span",{className:"num",title:"Estimated from this part's own test data at its operating temperature",children:["est. ",Ue(q.fit_estimate)," FIT"]}),(U==null?void 0:U.status)==="used with warning"&&i.jsx("span",{className:"warn-text note-mark",tabIndex:0,title:U.reasons,"aria-label":`Input-check note: ${U.reasons}`,children:"! note"})]}),(U==null?void 0:U.status)==="excluded"&&i.jsxs("div",{className:"error",children:["Excluded: ",U.reasons]}),i.jsxs("div",{className:"row-actions",children:[i.jsx("button",{type:"button",onClick:()=>y({type:"edit",id:O.id}),children:"Edit"}),i.jsx("button",{type:"button",onClick:()=>y({type:"remove",id:O.id}),"aria-label":`Remove ${O.manufacturer} from ${z}`,children:"Remove"})]})]},O.id)})})]},z)})]}):i.jsxs("section",{className:"panel parts","aria-labelledby":"parts-h",children:[i.jsx("h2",{id:"parts-h",children:"Parts in the system"}),i.jsx("p",{className:"empty",children:"No parts yet. Choose a component above, check its knobs and submit."})]})}const M5=[{name:"Janset Erdenbil",field:"Chemical Engineering",program:"M.Eng.",photo:"janset-erdenbil.jpg"},{name:"Alpomer Tolga Aksit",field:"Chemical Engineering",program:"M.S.",photo:"alpomer-tolga-aksit.jpg"},{name:"Luis Luna",field:"Mechanical Engineering",program:"M.Eng.",photo:"luis-luna.jpg"}];function C5(){return i.jsxs("article",{className:"about",children:[i.jsx("header",{className:"about-head",children:i.jsx("p",{className:"lede",children:"Each supplier reports reliability in its own way. They test at different temperatures, use different confidence levels, and sometimes the published failure rate doesn't match their own test data. Datasheets can't be compared directly, and choosing on price alone can mean paying much more later in warranty repairs or a recall. TASER-EV puts every candidate on one basis and recommends the cheapest combination that meets the target."})}),i.jsxs("section",{"aria-labelledby":"how-to",children:[i.jsx("h3",{id:"how-to",children:"How to use it"}),i.jsxs("ol",{className:"steps",children:[i.jsxs("li",{children:[i.jsx("strong",{children:"Set the mission."})," Enter the vehicle's mission hours (default 2,920 h, 8 years at 1 h a day). Under ",i.jsx("em",{children:"Fleet and repair cost"})," you can change the number of vehicles and the cost of one repair."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Add parts."})," Choose a component, enter the manufacturer, pick series or parallel, and turn the knobs to the numbers in the supplier's report: temperatures, devices tested, failures, test hours, price, quantity and hours powered. Click Submit. Or load an example from the menu on the left."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Add alternatives."})," Several manufacturers for one component become alternative scenarios, one for every combination."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Read the recommendation."})," The recommended scenario is the cheapest one that meets the target with 95% confidence among parts no other part beats. The circuits show the top three; the table lists every scenario with its total cost."]})]})]}),i.jsxs("section",{"aria-labelledby":"how-it-works",children:[i.jsx("h3",{id:"how-it-works",children:"How it works"}),i.jsxs("ol",{className:"steps",children:[i.jsxs("li",{children:[i.jsx("strong",{children:"Start from the raw test data."})," Published failure rates are not used. Each part is recalculated from its high-temperature life test: devices tested (n), test hours (t) and failures (r)."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Bring the test to real conditions."})," An acceleration factor (AF, Ea = 0.7 eV) converts the test hours into equivalent hours at the part's operating temperature."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Calculate the failure rate."})," λ = r / (n · t · AF), with a 95% confidence interval from the chi-square distribution, reported as FIT (failures per 10⁹ hours)."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Build the system."})," The parts are combined in series or parallel, each for the hours it is powered. The chance the system survives the mission is R = e",i.jsx("sup",{children:"−λ·T"}),"."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Check the target."})," A scenario passes if its 95% lower bound on R is at least 0.999."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Compare suppliers fairly."})," One supplier is called better only if a two-rate test shows the difference is significant (p < 0.05). Otherwise they are tied."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Pick the cheapest that passes."})," Cost per 1,000 vehicles = part prices + expected repairs + recall risk."]})]})]}),i.jsxs("section",{className:"who","aria-labelledby":"team",children:[i.jsx("h3",{id:"team",children:"Who we are"}),i.jsx("ul",{className:"team",children:M5.map(o=>i.jsxs("li",{children:[i.jsx("img",{src:`./team/${o.photo}`,alt:o.name,width:"100",height:"100",loading:"lazy"}),i.jsxs("span",{children:[i.jsx("strong",{children:o.name}),i.jsxs("span",{className:"dim",children:[o.field,", ",o.program]})]})]},o.name))}),i.jsx("p",{className:"dim small",children:"SYSEN 5300, Cornell University, Fall 2026."})]})]})}function Bs({text:o}){return i.jsxs("span",{className:"help",tabIndex:0,role:"note","aria-label":o,children:["?",i.jsx("span",{className:"help-tip","aria-hidden":"true",children:o})]})}const E5="The cheapest scenario that meets the target with 95% confidence, using only parts that no other part in their slot is significantly more reliable than (exact two-rate test, p < 0.05).",z5="Range: the same quantity with every part at its 2.5th and at its 97.5th percentile failure rate at once. Each part's own interval is a 95% CI; all parts at their extremes together is a wider, cautious range. Repair and recall costs are fixed inside it.",N5=o=>`Parts: purchase price. Repairs: expected warranty failures × ${o} per repair. Recall risk: chance that a part type reaches 10 field failures in a model year of 100,000 vehicles, × ${o} per recalled vehicle, counting only vehicles not already repaired. All per the number of vehicles shown.`;function cu({verdicts:o}){const c=Object.entries(o??{});return c.length?i.jsxs("details",{className:"verdicts",children:[i.jsxs("summary",{children:["Better or tied, by slot ",i.jsx(Bs,{text:"A part is called more reliable only when the exact two-rate test on failures shows it (p < 0.05); otherwise the parts are tied and cost decides."})]}),i.jsx("ul",{children:c.map(([u,k])=>i.jsxs("li",{children:[i.jsx("span",{className:"dim",children:u})," ",k.replace(/ \[[^\]]+\]/g,"")]},u))})]}):null}function T5({results:o,system:c}){if(!o)return null;const u=o.recommended,k=o.settings.fleet_size,y=i.jsxs("h2",{id:"sum-h",children:["Recommended ",i.jsx(Bs,{text:E5})," ",i.jsxs("span",{className:"dim",children:["ranges ",i.jsx(Bs,{text:z5})]})]});if(!u)return i.jsxs("section",{className:"panel summary bad","aria-labelledby":"sum-h",children:[y,i.jsx("p",{children:"No scenario meets the target."}),i.jsx(cu,{verdicts:o.settings.slot_verdicts})]});const D=o.scenarios.find(M=>M.recommended),x=u.system_r.lower_bound_95>=c.target_r;return i.jsxs("section",{className:"panel summary","aria-labelledby":"sum-h",children:[y,i.jsx("p",{className:"combo",children:Object.entries((D==null?void 0:D.parts)??{}).map(([M,z])=>i.jsxs("span",{className:"combo-part",children:[i.jsx("span",{className:"dim",children:M})," ",z.replace(` [${M}]`,"")]},M))}),i.jsx(cu,{verdicts:o.settings.slot_verdicts}),i.jsxs("div",{className:"qoi",children:[i.jsxs("div",{className:"stat",children:[i.jsx("span",{className:"k",children:"System R"}),i.jsx("span",{className:"big num",children:He(u.system_r.estimate)}),i.jsxs("span",{className:"num dim",children:["Range ",nt(u.system_r.lower,u.system_r.upper,He)]}),i.jsx("span",{className:`badge ${x?"ok":"bad"}`,title:`95% lower bound ${He(u.system_r.lower_bound_95)}`,children:x?"Meets target":"Below target"})]}),i.jsxs("div",{className:"stat",children:[i.jsxs("span",{className:"k",children:["Failures per ",Ue(k)," vehicles"]}),i.jsx("span",{className:"big num",children:Ue(u.warranty_failures.estimate)}),i.jsxs("span",{className:"num dim",children:["Range ",nt(u.warranty_failures.lower,u.warranty_failures.upper)]})]}),i.jsxs("div",{className:"stat",children:[i.jsxs("span",{className:"k",children:["Total cost per ",Ue(k)," vehicles"]}),i.jsx("span",{className:"big num",children:qt(u.total_cost.estimate)}),i.jsxs("span",{className:"num dim",children:["Range ",nt(u.total_cost.lower,u.total_cost.upper,qt)]}),i.jsx("span",{className:"num dim cost-parts",children:i.jsx(Bs,{text:N5(qt(o.settings.repair_cost??520))})})]})]})]})}const I5={"ECU MCU":"ECU MCU","BMS AFE":"BMS AFE","Digital isolator":"Isolator","Temperature sensor":"Temp. sensor","Gate driver":"Gate driver","Current sensor":"Current sensor"},Zn=150,Ft=60,du=34,Gl=14,pu=26,Ws=96;function P5(o){const c=[];let u=null;for(const v of o)v.arrangement==="parallel"?(u||(u={parallel:[]},c.push(u)),u.parallel.push(v)):c.push({block:v});const k=Math.max(1,(u==null?void 0:u.parallel.length)??1),y=k*Ft+(k-1)*Gl+2*pu,D=y/2;let x=pu+16;const M=[];for(const v of c)if(v.block)M.push({kind:"block",b:v.block,x,y:D-Ft/2,left:x,right:x+Zn}),x+=Zn+du;else{const C=x;x+=18;const $=v.parallel.length,E=D-($*Ft+($-1)*Gl)/2,O=v.parallel.map((Q,q)=>E+q*(Ft+Gl));v.parallel.forEach((Q,q)=>M.push({kind:"block",b:Q,x,y:O[q],inBranch:!0,left:C,right:x+Zn+18})),M.push({kind:"branch",x0:C,x1:x+Zn+18,ys:O.map(Q=>Q+Ft/2),bx0:x,bx1:x+Zn,top:E}),x+=Zn+18+du}const z=x+8;return{items:M,width:z+Ws+6,height:y,mid:D,sysX:z}}function b5(o,c,u){if(!o.stop_at)return{flowTo:u,dimFrom:null};if(o.stop_at==="system")return{flowTo:u,dimFrom:null};const k=o.stop_at==="branch"?c.find(y=>y.kind==="branch"):c.find(y=>y.kind==="block"&&!y.inBranch&&y.b.slot===o.stop_at);return k?k.kind==="branch"?{flowTo:k.x0,dimFrom:k.x1}:{flowTo:k.x,dimFrom:k.x+Zn}:{flowTo:u,dimFrom:null}}function R5({card:o}){if(!o)return null;const{b:c,left:u,top:k}=o;return i.jsxs("div",{className:"block-card",role:"tooltip",style:{left:u,top:k},children:[i.jsx("strong",{children:c.slot})," · ",c.manufacturer,c.qty>1?` ×${c.qty}`:""," ",i.jsxs("span",{className:"dim",children:["(",c.arrangement,")"]}),i.jsxs("dl",{children:[i.jsx("dt",{children:"Test"}),i.jsxs("dd",{className:"num",children:[Nn(c.device_hours_test)," device-h at ",Ue(c.test_temp_c)," °C, ",Nn(c.failures)," failure",c.failures===1?"":"s"]}),i.jsx("dt",{children:"Use"}),i.jsxs("dd",{className:"num",children:[Ue(c.op_temp_c)," °C · AF ",Ue(c.af)]}),i.jsx("dt",{children:"FIT"}),i.jsxs("dd",{className:"num",children:[Ue(c.fit_estimate)," ",nt(c.fit_lower,c.fit_upper)]}),i.jsx("dt",{children:"R"}),i.jsx("dd",{className:"num",children:He(c.r_estimate)}),i.jsx("dt",{children:"95% lower"}),i.jsx("dd",{className:"num",children:He(c.r_lower_bound)})]}),i.jsx("p",{className:c.meets_alone?"ok-text":"warn-text",children:c.meets_alone?"Meets the target alone":"Below the target alone"})]})}function U5({c:o}){const{items:c,width:u,height:k,mid:y,sysX:D}=P5(o.blocks),{flowTo:x,dimFrom:M}=b5(o,c,D),z=o.meets_target_at_confidence?"ok":"bad",v=I=>M!=null&&I>=M,[C,$]=Y.useState(null),E=Y.useRef(null),O=(I,ie)=>{const xe=E.current.getBoundingClientRect(),ce=ie.getBoundingClientRect();$({b:I,left:Math.max(4,Math.min(ce.left-xe.left,xe.width-300)),top:ce.bottom-xe.top+6})},Q=c.find(I=>I.kind==="branch"),q=Q&&Q.x1<=x,U=o.stop_at==="system"?"every part meets the target alone, together they miss it":o.stop_at==="branch"?"the parallel branch misses the target":o.stop_at?`${o.stop_at} misses the target`:null;return i.jsxs("figure",{ref:E,className:`circuit ${z} ${o.recommended?"recommended":""}`,onMouseLeave:()=>$(null),children:[i.jsxs("figcaption",{children:[i.jsxs("span",{className:"num",children:["#",o.scenario]}),o.recommended&&i.jsx("span",{className:"badge ok",children:"Recommended"})]}),i.jsx("div",{className:"circuit-scroll",children:i.jsxs("svg",{viewBox:`0 0 ${u} ${k}`,width:u,height:k,role:"img","aria-label":`Scenario ${o.scenario}: ${o.blocks.map(I=>`${I.slot} ${I.manufacturer} (${I.arrangement})`).join(", ")}; system reliability ${He(o.system_r_estimate)}, 95% lower bound ${He(o.system_r_lower_bound)}${U?`; current stops: ${U}`:""}`,children:[i.jsx("line",{x1:4,x2:M??D,y1:y,y2:y,className:"wire"}),M!=null&&i.jsx("line",{x1:M,x2:D,y1:y,y2:y,className:"wire dimmed"}),i.jsx("line",{x1:6,x2:x,y1:y,y2:y,className:"flow"}),i.jsx("circle",{cx:6,cy:y,r:4,className:"terminal"}),Q&&i.jsxs("g",{className:`branch ${v(Q.x0)?"dimmed":""}`,children:[i.jsx("rect",{x:Q.x0-2,y:Math.min(...Q.ys)-2,width:Q.x1-Q.x0+4,height:Math.max(...Q.ys)-Math.min(...Q.ys)+4,className:"wire-mask"}),i.jsx("line",{x1:Q.x0,x2:Q.x0,y1:Math.min(...Q.ys),y2:Math.max(...Q.ys),className:"wire"}),i.jsx("line",{x1:Q.x1,x2:Q.x1,y1:Math.min(...Q.ys),y2:Math.max(...Q.ys),className:"wire"}),Q.ys.map((I,ie)=>i.jsxs("g",{children:[i.jsx("line",{x1:Q.x0,x2:Q.bx0,y1:I,y2:I,className:"wire"}),i.jsx("line",{x1:Q.bx1,x2:Q.x1,y1:I,y2:I,className:"wire"}),q&&i.jsxs(i.Fragment,{children:[i.jsx("polyline",{points:`${Q.x0},${y} ${Q.x0},${I} ${Q.bx0},${I}`,className:"flow"}),i.jsx("polyline",{points:`${Q.bx1},${I} ${Q.x1},${I} ${Q.x1},${y}`,className:"flow"})]})]},ie))]}),c.filter(I=>I.kind==="block").map(({b:I,x:ie,y:xe,left:ce})=>i.jsx("g",{transform:`translate(${ie},${xe})`,children:i.jsxs("g",{className:`block pulse ${I.arrangement} ${I.meets_alone?"ok":"warn"} ${v(ce)?"dimmed":""}`,tabIndex:0,role:"button","aria-label":`${I.slot}: ${I.manufacturer}${I.qty>1?` ×${I.qty}`:""}, ${I.arrangement}. FIT ${Ue(I.fit_estimate)} ${nt(I.fit_lower,I.fit_upper)}; R ${He(I.r_estimate)}, 95% lower bound ${He(I.r_lower_bound)}; ${I.meets_alone?"meets":"misses"} the target alone`,onMouseEnter:De=>O(I,De.currentTarget),onFocus:De=>O(I,De.currentTarget),onBlur:()=>$(null),children:[i.jsx("rect",{width:Zn,height:Ft,rx:6}),i.jsxs("text",{x:10,y:16,className:"b-slot",children:[I5[I.slot]??I.slot,I.qty>1?` ×${I.qty}`:""]}),i.jsx("text",{x:10,y:33,className:"b-maker",children:I.manufacturer.length>18?`${I.manufacturer.slice(0,17)}…`:I.manufacturer}),i.jsxs("text",{x:10,y:51,className:"b-r",children:["R ",He(I.r_estimate)]})]})},`${I.name}|${I.r_estimate}|${I.r_lower_bound}`)),i.jsx("g",{transform:`translate(${D},${y-22})`,children:i.jsxs("g",{className:`sys-node pulse ${z}`,children:[i.jsx("title",{children:`95% lower bound ${He(o.system_r_lower_bound)}: ${o.meets_target_at_confidence?"meets":"below"} the target`}),i.jsx("rect",{width:Ws,height:44,rx:22}),i.jsx("text",{x:Ws/2,y:18,textAnchor:"middle",className:"b-slot",children:"system"}),i.jsx("text",{x:Ws/2,y:34,textAnchor:"middle",className:"b-r",children:He(o.system_r_estimate)})]},`${o.combination}|${o.system_r_lower_bound}`)})]})}),i.jsx(R5,{card:C})]})}function F5({results:o}){return o?i.jsxs("section",{className:"panel circuits","aria-labelledby":"circ-h",children:[i.jsxs("h2",{id:"circ-h",children:["Top ",Math.min(3,o.circuits.length)," circuits"]}),o.circuits.map(c=>i.jsx(U5,{c},c.scenario))]}):null}const Kl=3,O5=[{key:"scenario",label:"#"},{key:"parts",label:"Parts",sort:!1},{key:"system_r_mission_estimate",label:"System R"},{key:"system_r_lower_bound",label:"95% lower bound"},{key:"system_fit_estimate",label:"System FIT [range*]"},{key:"meets_target_at_confidence",label:"Meets target"},{key:"total_cost_estimate",label:"Total cost [range*]"}];function A5({results:o,slots:c}){const[u,k]=Y.useState({key:"scenario",dir:1}),[y,D]=Y.useState(!1),x=Y.useMemo(()=>[...(o==null?void 0:o.scenarios)??[]].sort((C,$)=>(C[u.key]>$[u.key]?1:C[u.key]<$[u.key]?-1:0)*u.dir),[o,u]);if(!o)return null;const M=c.filter(v=>new Set(o.scenarios.map(C=>C.parts[v])).size>1),z=v=>k(C=>({key:v,dir:C.key===v?-C.dir:1}));return i.jsxs("section",{className:"panel table-panel","aria-labelledby":"tab-h",children:[i.jsxs("h2",{id:"tab-h",children:["Scenarios (",Nn(o.n_scenarios),")"]}),y&&o.scenarios.length<o.n_scenarios&&i.jsxs("p",{className:"hint",children:["First ",Nn(o.scenarios.length)," shown."]}),i.jsx("div",{className:"table-scroll",children:i.jsxs("table",{children:[i.jsx("thead",{children:i.jsx("tr",{children:O5.map(v=>i.jsx("th",{"aria-sort":u.key===v.key?u.dir>0?"ascending":"descending":"none",children:v.sort===!1?v.label:i.jsxs("button",{type:"button",onClick:()=>z(v.key),children:[v.label,u.key===v.key?u.dir>0?" ▲":" ▼":""]})},v.key))})}),i.jsx("tbody",{children:(y?x:x.slice(0,Kl)).map(v=>i.jsxs("tr",{className:v.recommended?"recommended":"",children:[i.jsx("td",{className:"num",title:v.recommended?"Recommended":void 0,children:v.scenario}),i.jsx("td",{children:(M.length?M:Object.keys(v.parts)).map(C=>i.jsxs("span",{className:"combo-part",children:[i.jsx("span",{className:"dim",children:C})," ",v.parts[C].replace(` [${C}]`,"")]},C))}),i.jsx("td",{className:"num",children:He(v.system_r_mission_estimate)}),i.jsx("td",{className:"num",children:He(v.system_r_lower_bound)}),i.jsxs("td",{className:"num",children:[Ue(v.system_fit_estimate)," ",i.jsx("span",{className:"dim",children:nt(v.system_fit_lower,v.system_fit_upper)})]}),i.jsx("td",{children:i.jsx("span",{className:`badge ${v.meets_target_at_confidence?"ok":"bad"}`,children:v.meets_target_at_confidence?"Yes":"No"})}),i.jsxs("td",{className:"num",children:[qt(v.total_cost_estimate)," ",i.jsx("span",{className:"dim",children:nt(v.total_cost_lower,v.total_cost_upper,qt)})]})]},v.scenario))})]})}),i.jsx("p",{className:"hint",children:"* Range: every part at its 2.5th and at its 97.5th percentile failure rate at once (wider than a 95% CI of the system)."}),x.length>Kl&&i.jsx("button",{type:"button",className:"show-all","aria-expanded":y,onClick:()=>D(v=>!v),children:y?`Show first ${Kl}`:`Show all scenarios (${Nn(o.n_scenarios)})`})]})}const mu=[{id:"a",key:"rates_svg",title:"Failure rate of each part at its operating temperature",read:"FIT per vehicle (quantity × FIT), log scale. Dot = estimate, line = 95% interval, | = 95% maximum, the value checked against the target (dashed). Colour: better-or-tied group within the slot. A line reaching the left edge: zero failures, lower bound 0."},{id:"b",key:"heatmap_svg",title:"Which part drives each scenario",read:"One row per scenario, in the table's order; one column per component. Colour = that part's FIT per vehicle (log scale): the stronger the colour, the more failures. The last column is the system FIT; a red outline means the scenario is below the target."},{id:"c",key:"cost_svg",title:"Reliability vs cost, every scenario",read:"Right and low is better: more reliable for less money. Each faded point is a scenario (green meets the target, red is below it). The line joins the scenarios no other scenario beats on both; the star is the recommended scenario; dashed = target. When recalls separate the scenarios, costs form bands (log scale): a recall is close to all-or-nothing, so each band up is one more part type likely to be recalled. Cost intervals are in the table."}];function $5({results:o,figs:c}){const[u,k]=Y.useState(null),y=Y.useRef(null);if(Y.useEffect(()=>{const x=y.current;x&&(u&&!x.open&&x.showModal(),!u&&x.open&&x.close())},[u]),!o)return null;const D=mu.find(x=>x.id===u);return i.jsxs("section",{className:"panel figures","aria-labelledby":"fig-h","aria-busy":!!(c!=null&&c.loading),children:[i.jsxs("h2",{id:"fig-h",children:["Figures ",(c==null?void 0:c.loading)&&i.jsx("span",{className:"count",children:"drawing…"})]}),(c==null?void 0:c.error)&&i.jsx("p",{className:"error-note",role:"alert",children:"The figures could not be drawn."}),i.jsx("p",{className:"hint fig-hint",children:"Click a figure to open it full size."}),i.jsx("div",{className:"fig-list",children:mu.map(x=>i.jsxs("button",{type:"button",className:`fig-card ${c!=null&&c.loading?"stale":""}`,disabled:!(c!=null&&c[x.key]),onClick:()=>k(x.id),"aria-label":`Open figure (${x.id}): ${x.title}`,children:[c!=null&&c[x.key]?i.jsx("span",{className:"fig-thumb","aria-hidden":"true",dangerouslySetInnerHTML:{__html:c[x.key]}}):i.jsx("span",{className:"fig-placeholder","aria-hidden":"true",children:c!=null&&c.error?"not drawn":"drawing…"}),i.jsxs("span",{className:"fig-title",children:["(",x.id,") ",x.title]})]},x.id))}),i.jsx("dialog",{ref:y,className:"fig-dialog","aria-labelledby":"fig-dialog-h",onClose:()=>k(null),onClick:x=>{x.target===x.currentTarget&&k(null)},children:D&&i.jsxs("figure",{className:"fig",children:[i.jsxs("header",{className:"fig-dialog-head",children:[i.jsxs("h3",{id:"fig-dialog-h",children:["(",D.id,") ",D.title]}),i.jsx("button",{type:"button",onClick:()=>k(null),"aria-label":"Close the figure",children:"Close"})]}),i.jsx("div",{className:"fig-svg",role:"img","aria-label":`(${D.id}) ${D.title}`,dangerouslySetInnerHTML:{__html:(c==null?void 0:c[D.key])??""}}),i.jsx("figcaption",{children:D.read})]})})]})}const hu=[["recommendation","Recommendation","The recommended scenario, its reliability, failures and cost, and its parts"],["circuits","Top 3 circuit scenarios","Each scenario’s system numbers and its parts"],["scenarios","All scenarios","Every scenario with its reliability, whether it meets the target, failures and cost"],["figures","Figures","The three figures: failure rates, which part drives each scenario, reliability vs cost"]];function q5({open:o,onClose:c,request:u}){const k=Y.useRef(null),[y,D]=Y.useState("xlsx"),[x,M]=Y.useState(["recommendation","circuits","scenarios","figures"]),[z,v]=Y.useState(!1),[C,$]=Y.useState(null);Y.useEffect(()=>{const Q=k.current;Q&&(o&&!Q.open&&($(null),Q.showModal()),!o&&Q.open&&Q.close())},[o]);const E=Q=>M(q=>q.includes(Q)?q.filter(U=>U!==Q):[...q,Q]),O=async()=>{v(!0),$(null);try{const{blob:Q,name:q}=await y5(u,y,hu.map(([ie])=>ie).filter(ie=>x.includes(ie))),U=URL.createObjectURL(Q),I=document.createElement("a");I.href=U,I.download=q,document.body.appendChild(I),I.click(),I.remove(),setTimeout(()=>URL.revokeObjectURL(U),1e3),c()}catch(Q){$(Q.message)}finally{v(!1)}};return i.jsxs("dialog",{ref:k,className:"fig-dialog export-dialog","aria-labelledby":"export-h",onClose:c,onClick:Q=>{Q.target===Q.currentTarget&&c()},children:[i.jsxs("header",{className:"fig-dialog-head",children:[i.jsx("h3",{id:"export-h",children:"Export the results"}),i.jsx("button",{type:"button",onClick:c,"aria-label":"Close",children:"Close"})]}),i.jsxs("div",{className:"export-body",children:[i.jsxs("fieldset",{children:[i.jsx("legend",{children:"File"}),i.jsx("div",{className:"segmented",role:"radiogroup","aria-label":"File type",children:[["xlsx","Excel"],["pdf","PDF"]].map(([Q,q])=>i.jsx("button",{type:"button",role:"radio","aria-checked":y===Q,className:y===Q?"on":"",onClick:()=>D(Q),children:q},Q))})]}),i.jsxs("fieldset",{children:[i.jsx("legend",{children:"Include"}),hu.map(([Q,q,U])=>i.jsxs("label",{className:"check",children:[i.jsx("input",{type:"checkbox",checked:x.includes(Q),onChange:()=>E(Q)}),i.jsxs("span",{children:[i.jsx("strong",{children:q}),i.jsx("span",{className:"dim small",children:U})]})]},Q))]}),C&&i.jsxs("p",{className:"error-note",role:"alert",children:["The file could not be made: ",C]}),i.jsxs("div",{className:"export-actions",children:[i.jsx("button",{type:"button",className:"primary",onClick:O,disabled:z||!x.length,children:z?"Making the file…":`Download ${y==="xlsx"?"Excel":"PDF"}`}),!x.length&&i.jsx("span",{className:"dim small",children:"Tick at least one section."})]})]})]})}const B5=Y.lazy(()=>D0(()=>import("./EVCar-CF63w0Nq.js"),[],import.meta.url)),W5="light",_u="taser-ev-theme",Yl="server-fault";function H5(){const[o,c]=Y.useState(null),[u,k]=Y.useReducer(v5,null,()=>Jl()),[y,D]=Y.useState(null),[x,M]=Y.useState(null),[z,v]=Y.useState(!1),[C,$]=Y.useState(null),E=Y.useRef(0),[O,Q]=Y.useState(null),q=Y.useRef(0),[U,I]=Y.useState([]),[ie,xe]=Y.useState("simulator"),[ce,De]=Y.useState(!1),[ge,Ee]=Y.useState(()=>localStorage.getItem(_u)??"light");Y.useEffect(()=>{document.documentElement.dataset.theme=ge,localStorage.setItem(_u,ge)},[ge]);const Pe=()=>p5().then(H=>{c(H),$(null)}).catch(H=>$(H.message));Y.useEffect(()=>{Pe()},[]),Y.useEffect(()=>{o&&m5().then(H=>I(H.examples)).catch(()=>I([]))},[o]);const X=H=>{const fe=U.find(re=>re.id===H);fe&&k({type:"loadExample",example:fe})},ne=JSON.stringify(S5(u));Y.useEffect(()=>{if(!u.parts.length){D(null);return}const H=++E.current;v(!0),_5(JSON.parse(ne)).then(fe=>{H===E.current&&(D(fe),$(null))}).catch(fe=>{H===E.current&&(D(null),$(fe.serverFault?Yl:fe.message))}).finally(()=>{H===E.current&&v(!1)})},[ne]),Y.useEffect(()=>{if(!u.parts.length){Q(null);return}const H=++q.current;Q(re=>({...re??{},loading:!0}));const fe=setTimeout(()=>g5(JSON.parse(ne),W5).then(re=>{H===q.current&&Q(re)}).catch(re=>{H===q.current&&Q({error:re.message})}),400);return()=>clearTimeout(fe)},[ne]);const de=JSON.stringify([u.draft.slot,u.draft.values,u.system]);if(Y.useEffect(()=>{if(!u.draft.slot){M(null);return}const H={slot:u.draft.slot,manufacturer:u.draft.manufacturer,...u.draft.values},fe=setTimeout(()=>h5(H,u.system).then(M).catch(re=>M({status:"excluded",reasons:`the API did not answer (${re.message})`})),150);return()=>clearTimeout(fe)},[de]),!o)return C?i.jsxs("div",{className:"panel api-down",role:"alert",children:[i.jsx("h2",{children:"The simulator API is not running"}),i.jsx("p",{children:"Start it from the project folder, then retry:"}),i.jsx("pre",{className:"num",children:lu}),i.jsxs("p",{className:"dim",children:["(",C,")"]}),i.jsx("button",{type:"button",className:"primary",onClick:Pe,children:"Retry"})]}):i.jsx("p",{className:"loading",children:"Loading…"});const ze=o.slots.map(H=>H.slot),Le=y&&!y.error?y:null,qe={...o.system_knobs};return i.jsxs(i.Fragment,{children:[i.jsxs("header",{className:"topbar",children:[i.jsxs("div",{className:"brand",children:[i.jsxs("svg",{className:"logo",viewBox:"0 0 48 48","aria-hidden":"true",children:[i.jsx("circle",{cx:"24",cy:"24",r:"23",fill:"#2fa04f"}),i.jsx("path",{d:"M8 30v-5c0-2 1.2-2.8 3-3.2l4-.9 4.2-5.2c.8-1 1.8-1.4 3-1.4h8.6c1.2 0 2.2.4 3 1.4l4 5.2 3.2.9c1.8.4 2.9 1.2 2.9 3.2v5c0 .8-.6 1.4-1.4 1.4H9.4c-.8 0-1.4-.6-1.4-1.4z",fill:"#000"}),i.jsx("circle",{cx:"16",cy:"31",r:"4.2",fill:"#000",stroke:"#2fa04f",strokeWidth:"1.6"}),i.jsx("circle",{cx:"33",cy:"31",r:"4.2",fill:"#000",stroke:"#2fa04f",strokeWidth:"1.6"}),i.jsx("rect",{x:"12.5",y:"11",width:"24",height:"4.6",fill:"#fff"}),i.jsx("rect",{x:"22.2",y:"11",width:"4.6",height:"26",fill:"#fff"})]}),i.jsxs("h1",{children:["TASER",i.jsx("span",{className:"ev",children:"-EV"})]})]}),i.jsx("nav",{className:"nav","aria-label":"Sections",children:[["simulator","Simulator"],["about","About"]].map(([H,fe])=>i.jsx("button",{type:"button",className:ie===H?"on":"","aria-current":ie===H?"page":void 0,onClick:()=>xe(H),children:fe},H))}),i.jsxs("div",{className:"top-actions",children:[jn&&i.jsx("span",{className:"tag",title:"Results are the example system's saved numbers (VITE_MOCK=1)",children:"mock results"}),i.jsxs("label",{className:"example-pick",children:[i.jsx("span",{className:"sr-only",children:"Load an example system"}),i.jsxs("select",{value:"",onChange:H=>{X(H.target.value),xe("simulator")},disabled:!U.length,children:[i.jsx("option",{value:"",children:"Load example…"}),U.map(H=>i.jsx("option",{value:H.id,title:H.description,children:H.title},H.id))]})]}),i.jsx("button",{type:"button",onClick:()=>De(!0),disabled:!Le||jn,title:Le?"Download the results as Excel or PDF":"Add parts first",children:"Export"}),i.jsx("button",{type:"button",className:"theme","aria-label":`Switch to ${ge==="dark"?"light":"dark"} theme`,onClick:()=>Ee(ge==="dark"?"light":"dark"),children:ge==="dark"?"☀ Light":"☾ Dark"}),i.jsx("button",{type:"button",className:"clear",onClick:()=>{k({type:"clear"}),xe("simulator")},disabled:!u.parts.length&&!u.draft.slot,children:"Clear"})]})]}),i.jsx(q5,{open:ce,onClose:()=>De(!1),request:JSON.parse(ne)}),i.jsxs("div",{className:"main",children:[i.jsxs("header",{className:"page-head",children:[i.jsxs("p",{className:"crumb",children:["TASER-EV / ",ie==="about"?"About":"Simulator"]}),i.jsx("h2",{className:"page-title",children:ie==="about"?"About TASER-EV":"Reliability simulator"}),i.jsx("p",{className:"page-sub",children:ie==="about"?"What it does, how to use it and who built it.":"For EV electronics suppliers"})]}),ie==="about"?i.jsx("main",{className:"about-page",children:i.jsx(C5,{})}):i.jsxs("main",{className:"layout",children:[i.jsxs("aside",{className:"inputs",children:[i.jsx(L5,{system:u.system,knobs:qe,dispatch:k}),i.jsx(w5,{library:o,missionHours:u.system.mission_hours,draft:u.draft,editing:u.editingId!=null,preview:x,mock:jn,dispatch:k}),i.jsx(V5,{slots:ze,parts:u.parts,arrangement:u.arrangement,results:y,dispatch:k})]}),i.jsx("section",{className:"results","aria-busy":z,children:u.parts.length?i.jsxs(i.Fragment,{children:[jn&&i.jsx("p",{className:"mock-note",role:"note",children:"Mock mode: these results are the example system's saved numbers from the simulator, whatever you enter."}),C===Yl&&i.jsx("p",{className:"error-note",role:"alert",children:"The calculation failed on the server. The error is saved in dashboard/api/errors.log."}),C&&C!==Yl&&i.jsxs("p",{className:"error-note",role:"alert",children:["The simulator API did not answer: ",C,". Start it with ",i.jsx("code",{children:lu}),"."]}),(y==null?void 0:y.error)&&i.jsxs("div",{className:"panel summary bad",role:"alert",children:[i.jsx("h2",{children:"No results"}),i.jsxs("p",{children:[y.error,". Every part was excluded by the input check; see the reasons in the parts list."]})]}),i.jsx("p",{className:"busy","aria-live":"polite",children:z?"Calculating…":""}),i.jsx(T5,{results:Le,system:u.system}),i.jsx(F5,{results:Le}),i.jsx(A5,{results:Le,slots:ze}),i.jsx($5,{results:Le,figs:O})]}):i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"panel empty-state",children:[i.jsxs("svg",{viewBox:"0 0 400 60","aria-hidden":"true",children:[i.jsx("line",{x1:"10",x2:"390",y1:"30",y2:"30",className:"wire"}),i.jsx("circle",{cx:"12",cy:"30",r:"4",className:"terminal"}),i.jsx("circle",{cx:"388",cy:"30",r:"4",className:"terminal"})]}),i.jsx("h2",{children:"Add a part or load an example"}),i.jsx("div",{className:"example-list",children:U.map(H=>i.jsx("button",{type:"button",className:H.id==="small"?"primary":"",onClick:()=>X(H.id),children:i.jsx("strong",{title:H.description,children:H.title})},H.id))})]}),i.jsx(Y.Suspense,{fallback:null,children:i.jsx(B5,{})})]})})]})]})]})}j0.createRoot(document.getElementById("root")).render(i.jsx(Y.StrictMode,{children:i.jsx(H5,{})}));export{i as j,Y as r};
