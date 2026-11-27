var e_=Object.defineProperty;var t_=(i,e,t)=>e in i?e_(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var be=(i,e,t)=>t_(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();var yd={exports:{}},sa={},_d={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gm;function n_(){if(Gm)return Mt;Gm=1;var i=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),v=Symbol.iterator;function g(F){return F===null||typeof F!="object"?null:(F=v&&F[v]||F["@@iterator"],typeof F=="function"?F:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(F,Q,pe){this.props=F,this.context=Q,this.refs=E,this.updater=pe||y}S.prototype.isReactComponent={},S.prototype.setState=function(F,Q){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,Q,"setState")},S.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function x(){}x.prototype=S.prototype;function b(F,Q,pe){this.props=F,this.context=Q,this.refs=E,this.updater=pe||y}var C=b.prototype=new x;C.constructor=b,M(C,S.prototype),C.isPureReactComponent=!0;var w=Array.isArray,G=Object.prototype.hasOwnProperty,I={current:null},N={key:!0,ref:!0,__self:!0,__source:!0};function k(F,Q,pe){var ee,ce={},ve=null,fe=null;if(Q!=null)for(ee in Q.ref!==void 0&&(fe=Q.ref),Q.key!==void 0&&(ve=""+Q.key),Q)G.call(Q,ee)&&!N.hasOwnProperty(ee)&&(ce[ee]=Q[ee]);var Se=arguments.length-2;if(Se===1)ce.children=pe;else if(1<Se){for(var Ie=Array(Se),He=0;He<Se;He++)Ie[He]=arguments[He+2];ce.children=Ie}if(F&&F.defaultProps)for(ee in Se=F.defaultProps,Se)ce[ee]===void 0&&(ce[ee]=Se[ee]);return{$$typeof:i,type:F,key:ve,ref:fe,props:ce,_owner:I.current}}function R(F,Q){return{$$typeof:i,type:F.type,key:Q,ref:F.ref,props:F.props,_owner:F._owner}}function T(F){return typeof F=="object"&&F!==null&&F.$$typeof===i}function U(F){var Q={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(pe){return Q[pe]})}var Y=/\/+/g;function j(F,Q){return typeof F=="object"&&F!==null&&F.key!=null?U(""+F.key):Q.toString(36)}function ne(F,Q,pe,ee,ce){var ve=typeof F;(ve==="undefined"||ve==="boolean")&&(F=null);var fe=!1;if(F===null)fe=!0;else switch(ve){case"string":case"number":fe=!0;break;case"object":switch(F.$$typeof){case i:case e:fe=!0}}if(fe)return fe=F,ce=ce(fe),F=ee===""?"."+j(fe,0):ee,w(ce)?(pe="",F!=null&&(pe=F.replace(Y,"$&/")+"/"),ne(ce,Q,pe,"",function(He){return He})):ce!=null&&(T(ce)&&(ce=R(ce,pe+(!ce.key||fe&&fe.key===ce.key?"":(""+ce.key).replace(Y,"$&/")+"/")+F)),Q.push(ce)),1;if(fe=0,ee=ee===""?".":ee+":",w(F))for(var Se=0;Se<F.length;Se++){ve=F[Se];var Ie=ee+j(ve,Se);fe+=ne(ve,Q,pe,Ie,ce)}else if(Ie=g(F),typeof Ie=="function")for(F=Ie.call(F),Se=0;!(ve=F.next()).done;)ve=ve.value,Ie=ee+j(ve,Se++),fe+=ne(ve,Q,pe,Ie,ce);else if(ve==="object")throw Q=String(F),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return fe}function he(F,Q,pe){if(F==null)return F;var ee=[],ce=0;return ne(F,ee,"","",function(ve){return Q.call(pe,ve,ce++)}),ee}function ae(F){if(F._status===-1){var Q=F._result;Q=Q(),Q.then(function(pe){(F._status===0||F._status===-1)&&(F._status=1,F._result=pe)},function(pe){(F._status===0||F._status===-1)&&(F._status=2,F._result=pe)}),F._status===-1&&(F._status=0,F._result=Q)}if(F._status===1)return F._result.default;throw F._result}var de={current:null},W={transition:null},X={ReactCurrentDispatcher:de,ReactCurrentBatchConfig:W,ReactCurrentOwner:I};function $(){throw Error("act(...) is not supported in production builds of React.")}return Mt.Children={map:he,forEach:function(F,Q,pe){he(F,function(){Q.apply(this,arguments)},pe)},count:function(F){var Q=0;return he(F,function(){Q++}),Q},toArray:function(F){return he(F,function(Q){return Q})||[]},only:function(F){if(!T(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},Mt.Component=S,Mt.Fragment=t,Mt.Profiler=o,Mt.PureComponent=b,Mt.StrictMode=r,Mt.Suspense=h,Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X,Mt.act=$,Mt.cloneElement=function(F,Q,pe){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var ee=M({},F.props),ce=F.key,ve=F.ref,fe=F._owner;if(Q!=null){if(Q.ref!==void 0&&(ve=Q.ref,fe=I.current),Q.key!==void 0&&(ce=""+Q.key),F.type&&F.type.defaultProps)var Se=F.type.defaultProps;for(Ie in Q)G.call(Q,Ie)&&!N.hasOwnProperty(Ie)&&(ee[Ie]=Q[Ie]===void 0&&Se!==void 0?Se[Ie]:Q[Ie])}var Ie=arguments.length-2;if(Ie===1)ee.children=pe;else if(1<Ie){Se=Array(Ie);for(var He=0;He<Ie;He++)Se[He]=arguments[He+2];ee.children=Se}return{$$typeof:i,type:F.type,key:ce,ref:ve,props:ee,_owner:fe}},Mt.createContext=function(F){return F={$$typeof:c,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:a,_context:F},F.Consumer=F},Mt.createElement=k,Mt.createFactory=function(F){var Q=k.bind(null,F);return Q.type=F,Q},Mt.createRef=function(){return{current:null}},Mt.forwardRef=function(F){return{$$typeof:u,render:F}},Mt.isValidElement=T,Mt.lazy=function(F){return{$$typeof:p,_payload:{_status:-1,_result:F},_init:ae}},Mt.memo=function(F,Q){return{$$typeof:f,type:F,compare:Q===void 0?null:Q}},Mt.startTransition=function(F){var Q=W.transition;W.transition={};try{F()}finally{W.transition=Q}},Mt.unstable_act=$,Mt.useCallback=function(F,Q){return de.current.useCallback(F,Q)},Mt.useContext=function(F){return de.current.useContext(F)},Mt.useDebugValue=function(){},Mt.useDeferredValue=function(F){return de.current.useDeferredValue(F)},Mt.useEffect=function(F,Q){return de.current.useEffect(F,Q)},Mt.useId=function(){return de.current.useId()},Mt.useImperativeHandle=function(F,Q,pe){return de.current.useImperativeHandle(F,Q,pe)},Mt.useInsertionEffect=function(F,Q){return de.current.useInsertionEffect(F,Q)},Mt.useLayoutEffect=function(F,Q){return de.current.useLayoutEffect(F,Q)},Mt.useMemo=function(F,Q){return de.current.useMemo(F,Q)},Mt.useReducer=function(F,Q,pe){return de.current.useReducer(F,Q,pe)},Mt.useRef=function(F){return de.current.useRef(F)},Mt.useState=function(F){return de.current.useState(F)},Mt.useSyncExternalStore=function(F,Q,pe){return de.current.useSyncExternalStore(F,Q,pe)},Mt.useTransition=function(){return de.current.useTransition()},Mt.version="18.3.1",Mt}var Hm;function Qh(){return Hm||(Hm=1,_d.exports=n_()),_d.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wm;function i_(){if(Wm)return sa;Wm=1;var i=Qh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(u,h,f){var p,v={},g=null,y=null;f!==void 0&&(g=""+f),h.key!==void 0&&(g=""+h.key),h.ref!==void 0&&(y=h.ref);for(p in h)r.call(h,p)&&!a.hasOwnProperty(p)&&(v[p]=h[p]);if(u&&u.defaultProps)for(p in h=u.defaultProps,h)v[p]===void 0&&(v[p]=h[p]);return{$$typeof:e,type:u,key:g,ref:y,props:v,_owner:o.current}}return sa.Fragment=t,sa.jsx=c,sa.jsxs=c,sa}var Xm;function r_(){return Xm||(Xm=1,yd.exports=i_()),yd.exports}var B=r_(),Wt=Qh(),Nl={},xd={exports:{}},Fn={},Sd={exports:{}},Md={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jm;function s_(){return jm||(jm=1,(function(i){function e(W,X){var $=W.length;W.push(X);e:for(;0<$;){var F=$-1>>>1,Q=W[F];if(0<o(Q,X))W[F]=X,W[$]=Q,$=F;else break e}}function t(W){return W.length===0?null:W[0]}function r(W){if(W.length===0)return null;var X=W[0],$=W.pop();if($!==X){W[0]=$;e:for(var F=0,Q=W.length,pe=Q>>>1;F<pe;){var ee=2*(F+1)-1,ce=W[ee],ve=ee+1,fe=W[ve];if(0>o(ce,$))ve<Q&&0>o(fe,ce)?(W[F]=fe,W[ve]=$,F=ve):(W[F]=ce,W[ee]=$,F=ee);else if(ve<Q&&0>o(fe,$))W[F]=fe,W[ve]=$,F=ve;else break e}}return X}function o(W,X){var $=W.sortIndex-X.sortIndex;return $!==0?$:W.id-X.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;i.unstable_now=function(){return a.now()}}else{var c=Date,u=c.now();i.unstable_now=function(){return c.now()-u}}var h=[],f=[],p=1,v=null,g=3,y=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function C(W){for(var X=t(f);X!==null;){if(X.callback===null)r(f);else if(X.startTime<=W)r(f),X.sortIndex=X.expirationTime,e(h,X);else break;X=t(f)}}function w(W){if(E=!1,C(W),!M)if(t(h)!==null)M=!0,ae(G);else{var X=t(f);X!==null&&de(w,X.startTime-W)}}function G(W,X){M=!1,E&&(E=!1,x(k),k=-1),y=!0;var $=g;try{for(C(X),v=t(h);v!==null&&(!(v.expirationTime>X)||W&&!U());){var F=v.callback;if(typeof F=="function"){v.callback=null,g=v.priorityLevel;var Q=F(v.expirationTime<=X);X=i.unstable_now(),typeof Q=="function"?v.callback=Q:v===t(h)&&r(h),C(X)}else r(h);v=t(h)}if(v!==null)var pe=!0;else{var ee=t(f);ee!==null&&de(w,ee.startTime-X),pe=!1}return pe}finally{v=null,g=$,y=!1}}var I=!1,N=null,k=-1,R=5,T=-1;function U(){return!(i.unstable_now()-T<R)}function Y(){if(N!==null){var W=i.unstable_now();T=W;var X=!0;try{X=N(!0,W)}finally{X?j():(I=!1,N=null)}}else I=!1}var j;if(typeof b=="function")j=function(){b(Y)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,he=ne.port2;ne.port1.onmessage=Y,j=function(){he.postMessage(null)}}else j=function(){S(Y,0)};function ae(W){N=W,I||(I=!0,j())}function de(W,X){k=S(function(){W(i.unstable_now())},X)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(W){W.callback=null},i.unstable_continueExecution=function(){M||y||(M=!0,ae(G))},i.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<W?Math.floor(1e3/W):5},i.unstable_getCurrentPriorityLevel=function(){return g},i.unstable_getFirstCallbackNode=function(){return t(h)},i.unstable_next=function(W){switch(g){case 1:case 2:case 3:var X=3;break;default:X=g}var $=g;g=X;try{return W()}finally{g=$}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(W,X){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var $=g;g=W;try{return X()}finally{g=$}},i.unstable_scheduleCallback=function(W,X,$){var F=i.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?F+$:F):$=F,W){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=$+Q,W={id:p++,callback:X,priorityLevel:W,startTime:$,expirationTime:Q,sortIndex:-1},$>F?(W.sortIndex=$,e(f,W),t(h)===null&&W===t(f)&&(E?(x(k),k=-1):E=!0,de(w,$-F))):(W.sortIndex=Q,e(h,W),M||y||(M=!0,ae(G))),W},i.unstable_shouldYield=U,i.unstable_wrapCallback=function(W){var X=g;return function(){var $=g;g=X;try{return W.apply(this,arguments)}finally{g=$}}}})(Md)),Md}var qm;function o_(){return qm||(qm=1,Sd.exports=s_()),Sd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ym;function a_(){if(Ym)return Fn;Ym=1;var i=Qh(),e=o_();function t(n){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)s+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function a(n,s){c(n,s),c(n+"Capture",s)}function c(n,s){for(o[n]=s,n=0;n<s.length;n++)r.add(s[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},v={};function g(n){return h.call(v,n)?!0:h.call(p,n)?!1:f.test(n)?v[n]=!0:(p[n]=!0,!1)}function y(n,s,l,d){if(l!==null&&l.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return d?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,s,l,d){if(s===null||typeof s>"u"||y(n,s,l,d))return!0;if(d)return!1;if(l!==null)switch(l.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function E(n,s,l,d,m,_,A){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=d,this.attributeNamespace=m,this.mustUseProperty=l,this.propertyName=n,this.type=s,this.sanitizeURL=_,this.removeEmptyString=A}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var s=n[0];S[s]=new E(s,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function b(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var s=n.replace(x,b);S[s]=new E(s,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var s=n.replace(x,b);S[s]=new E(s,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var s=n.replace(x,b);S[s]=new E(s,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function C(n,s,l,d){var m=S.hasOwnProperty(s)?S[s]:null;(m!==null?m.type!==0:d||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(M(s,l,m,d)&&(l=null),d||m===null?g(s)&&(l===null?n.removeAttribute(s):n.setAttribute(s,""+l)):m.mustUseProperty?n[m.propertyName]=l===null?m.type===3?!1:"":l:(s=m.attributeName,d=m.attributeNamespace,l===null?n.removeAttribute(s):(m=m.type,l=m===3||m===4&&l===!0?"":""+l,d?n.setAttributeNS(d,s,l):n.setAttribute(s,l))))}var w=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,G=Symbol.for("react.element"),I=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),T=Symbol.for("react.provider"),U=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),he=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),de=Symbol.for("react.offscreen"),W=Symbol.iterator;function X(n){return n===null||typeof n!="object"?null:(n=W&&n[W]||n["@@iterator"],typeof n=="function"?n:null)}var $=Object.assign,F;function Q(n){if(F===void 0)try{throw Error()}catch(l){var s=l.stack.trim().match(/\n( *(at )?)/);F=s&&s[1]||""}return`
`+F+n}var pe=!1;function ee(n,s){if(!n||pe)return"";pe=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(se){var d=se}Reflect.construct(n,[],s)}else{try{s.call()}catch(se){d=se}n.call(s.prototype)}else{try{throw Error()}catch(se){d=se}n()}}catch(se){if(se&&d&&typeof se.stack=="string"){for(var m=se.stack.split(`
`),_=d.stack.split(`
`),A=m.length-1,O=_.length-1;1<=A&&0<=O&&m[A]!==_[O];)O--;for(;1<=A&&0<=O;A--,O--)if(m[A]!==_[O]){if(A!==1||O!==1)do if(A--,O--,0>O||m[A]!==_[O]){var H=`
`+m[A].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=A&&0<=O);break}}}finally{pe=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?Q(n):""}function ce(n){switch(n.tag){case 5:return Q(n.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function ve(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case N:return"Fragment";case I:return"Portal";case R:return"Profiler";case k:return"StrictMode";case j:return"Suspense";case ne:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case U:return(n.displayName||"Context")+".Consumer";case T:return(n._context.displayName||"Context")+".Provider";case Y:var s=n.render;return n=n.displayName,n||(n=s.displayName||s.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case he:return s=n.displayName||null,s!==null?s:ve(n.type)||"Memo";case ae:s=n._payload,n=n._init;try{return ve(n(s))}catch{}}return null}function fe(n){var s=n.type;switch(n.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=s.render,n=n.displayName||n.name||"",s.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ve(s);case 8:return s===k?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Se(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ie(n){var s=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function He(n){var s=Ie(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,s),d=""+n[s];if(!n.hasOwnProperty(s)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,_=l.set;return Object.defineProperty(n,s,{configurable:!0,get:function(){return m.call(this)},set:function(A){d=""+A,_.call(this,A)}}),Object.defineProperty(n,s,{enumerable:l.enumerable}),{getValue:function(){return d},setValue:function(A){d=""+A},stopTracking:function(){n._valueTracker=null,delete n[s]}}}}function ct(n){n._valueTracker||(n._valueTracker=He(n))}function _e(n){if(!n)return!1;var s=n._valueTracker;if(!s)return!0;var l=s.getValue(),d="";return n&&(d=Ie(n)?n.checked?"true":"false":n.value),n=d,n!==l?(s.setValue(n),!0):!1}function Te(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function z(n,s){var l=s.checked;return $({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function et(n,s){var l=s.defaultValue==null?"":s.defaultValue,d=s.checked!=null?s.checked:s.defaultChecked;l=Se(s.value!=null?s.value:l),n._wrapperState={initialChecked:d,initialValue:l,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function Ae(n,s){s=s.checked,s!=null&&C(n,"checked",s,!1)}function We(n,s){Ae(n,s);var l=Se(s.value),d=s.type;if(l!=null)d==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(d==="submit"||d==="reset"){n.removeAttribute("value");return}s.hasOwnProperty("value")?st(n,s.type,l):s.hasOwnProperty("defaultValue")&&st(n,s.type,Se(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(n.defaultChecked=!!s.defaultChecked)}function De(n,s,l){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var d=s.type;if(!(d!=="submit"&&d!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+n._wrapperState.initialValue,l||s===n.value||(n.value=s),n.defaultValue=s}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function st(n,s,l){(s!=="number"||Te(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var ze=Array.isArray;function D(n,s,l,d){if(n=n.options,s){s={};for(var m=0;m<l.length;m++)s["$"+l[m]]=!0;for(l=0;l<n.length;l++)m=s.hasOwnProperty("$"+n[l].value),n[l].selected!==m&&(n[l].selected=m),m&&d&&(n[l].defaultSelected=!0)}else{for(l=""+Se(l),s=null,m=0;m<n.length;m++){if(n[m].value===l){n[m].selected=!0,d&&(n[m].defaultSelected=!0);return}s!==null||n[m].disabled||(s=n[m])}s!==null&&(s.selected=!0)}}function P(n,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return $({},s,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ie(n,s){var l=s.value;if(l==null){if(l=s.children,s=s.defaultValue,l!=null){if(s!=null)throw Error(t(92));if(ze(l)){if(1<l.length)throw Error(t(93));l=l[0]}s=l}s==null&&(s=""),l=s}n._wrapperState={initialValue:Se(l)}}function me(n,s){var l=Se(s.value),d=Se(s.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),s.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),d!=null&&(n.defaultValue=""+d)}function xe(n){var s=n.textContent;s===n._wrapperState.initialValue&&s!==""&&s!==null&&(n.value=s)}function ge(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Je(n,s){return n==null||n==="http://www.w3.org/1999/xhtml"?ge(s):n==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ne,Xe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,l,d,m){MSApp.execUnsafeLocalFunction(function(){return n(s,l,d,m)})}:n})(function(n,s){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=s;else{for(Ne=Ne||document.createElement("div"),Ne.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=Ne.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;s.firstChild;)n.appendChild(s.firstChild)}});function vt(n,s){if(s){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=s;return}}n.textContent=s}var Ce={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qe=["Webkit","ms","Moz","O"];Object.keys(Ce).forEach(function(n){qe.forEach(function(s){s=s+n.charAt(0).toUpperCase()+n.substring(1),Ce[s]=Ce[n]})});function lt(n,s,l){return s==null||typeof s=="boolean"||s===""?"":l||typeof s!="number"||s===0||Ce.hasOwnProperty(n)&&Ce[n]?(""+s).trim():s+"px"}function ut(n,s){n=n.style;for(var l in s)if(s.hasOwnProperty(l)){var d=l.indexOf("--")===0,m=lt(l,s[l],d);l==="float"&&(l="cssFloat"),d?n.setProperty(l,m):n[l]=m}}var Ye=$({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function St(n,s){if(s){if(Ye[n]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function pt(n,s){if(n.indexOf("-")===-1)return typeof s.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lt=null;function K(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ue=null,ue=null,ye=null;function Be(n){if(n=Wo(n)){if(typeof Ue!="function")throw Error(t(280));var s=n.stateNode;s&&(s=$a(s),Ue(n.stateNode,n.type,s))}}function Oe(n){ue?ye?ye.push(n):ye=[n]:ue=n}function mt(){if(ue){var n=ue,s=ye;if(ye=ue=null,Be(n),s)for(n=0;n<s.length;n++)Be(s[n])}}function kt(n,s){return n(s)}function Qt(){}var Tt=!1;function Rn(n,s,l){if(Tt)return n(s,l);Tt=!0;try{return kt(n,s,l)}finally{Tt=!1,(ue!==null||ye!==null)&&(Qt(),mt())}}function Sn(n,s){var l=n.stateNode;if(l===null)return null;var d=$a(l);if(d===null)return null;l=d[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(n=n.type,d=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!d;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,s,typeof l));return l}var gs=!1;if(u)try{var tr={};Object.defineProperty(tr,"passive",{get:function(){gs=!0}}),window.addEventListener("test",tr,tr),window.removeEventListener("test",tr,tr)}catch{gs=!1}function Di(n,s,l,d,m,_,A,O,H){var se=Array.prototype.slice.call(arguments,3);try{s.apply(l,se)}catch(Ee){this.onError(Ee)}}var Ii=!1,Ur=null,Fr=!1,nr=null,Ra={onError:function(n){Ii=!0,Ur=n}};function vs(n,s,l,d,m,_,A,O,H){Ii=!1,Ur=null,Di.apply(Ra,arguments)}function Pa(n,s,l,d,m,_,A,O,H){if(vs.apply(this,arguments),Ii){if(Ii){var se=Ur;Ii=!1,Ur=null}else throw Error(t(198));Fr||(Fr=!0,nr=se)}}function xi(n){var s=n,l=n;if(n.alternate)for(;s.return;)s=s.return;else{n=s;do s=n,(s.flags&4098)!==0&&(l=s.return),n=s.return;while(n)}return s.tag===3?l:null}function La(n){if(n.tag===13){var s=n.memoizedState;if(s===null&&(n=n.alternate,n!==null&&(s=n.memoizedState)),s!==null)return s.dehydrated}return null}function Da(n){if(xi(n)!==n)throw Error(t(188))}function Bc(n){var s=n.alternate;if(!s){if(s=xi(n),s===null)throw Error(t(188));return s!==n?null:n}for(var l=n,d=s;;){var m=l.return;if(m===null)break;var _=m.alternate;if(_===null){if(d=m.return,d!==null){l=d;continue}break}if(m.child===_.child){for(_=m.child;_;){if(_===l)return Da(m),n;if(_===d)return Da(m),s;_=_.sibling}throw Error(t(188))}if(l.return!==d.return)l=m,d=_;else{for(var A=!1,O=m.child;O;){if(O===l){A=!0,l=m,d=_;break}if(O===d){A=!0,d=m,l=_;break}O=O.sibling}if(!A){for(O=_.child;O;){if(O===l){A=!0,l=_,d=m;break}if(O===d){A=!0,d=_,l=m;break}O=O.sibling}if(!A)throw Error(t(189))}}if(l.alternate!==d)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:s}function L(n){return n=Bc(n),n!==null?J(n):null}function J(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var s=J(n);if(s!==null)return s;n=n.sibling}return null}var oe=e.unstable_scheduleCallback,le=e.unstable_cancelCallback,Z=e.unstable_shouldYield,Le=e.unstable_requestPaint,Re=e.unstable_now,tt=e.unstable_getCurrentPriorityLevel,Ze=e.unstable_ImmediatePriority,dt=e.unstable_UserBlockingPriority,ft=e.unstable_NormalPriority,nt=e.unstable_LowPriority,wt=e.unstable_IdlePriority,Pt=null,Et=null;function fn(n){if(Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(Pt,n,void 0,(n.current.flags&128)===128)}catch{}}var yt=Math.clz32?Math.clz32:bt,rt=Math.log,ri=Math.LN2;function bt(n){return n>>>=0,n===0?32:31-(rt(n)/ri|0)|0}var pn=64,si=4194304;function en(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Si(n,s){var l=n.pendingLanes;if(l===0)return 0;var d=0,m=n.suspendedLanes,_=n.pingedLanes,A=l&268435455;if(A!==0){var O=A&~m;O!==0?d=en(O):(_&=A,_!==0&&(d=en(_)))}else A=l&~m,A!==0?d=en(A):_!==0&&(d=en(_));if(d===0)return 0;if(s!==0&&s!==d&&(s&m)===0&&(m=d&-d,_=s&-s,m>=_||m===16&&(_&4194240)!==0))return s;if((d&4)!==0&&(d|=l&16),s=n.entangledLanes,s!==0)for(n=n.entanglements,s&=d;0<s;)l=31-yt(s),m=1<<l,d|=n[l],s&=~m;return d}function Ut(n,s){switch(n){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qn(n,s){for(var l=n.suspendedLanes,d=n.pingedLanes,m=n.expirationTimes,_=n.pendingLanes;0<_;){var A=31-yt(_),O=1<<A,H=m[A];H===-1?((O&l)===0||(O&d)!==0)&&(m[A]=Ut(O,s)):H<=s&&(n.expiredLanes|=O),_&=~O}}function Ni(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Mn(){var n=pn;return pn<<=1,(pn&4194240)===0&&(pn=64),n}function Yn(n){for(var s=[],l=0;31>l;l++)s.push(n);return s}function Pn(n,s,l){n.pendingLanes|=s,s!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,s=31-yt(s),n[s]=l}function Ia(n,s){var l=n.pendingLanes&~s;n.pendingLanes=s,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=s,n.mutableReadLanes&=s,n.entangledLanes&=s,s=n.entanglements;var d=n.eventTimes;for(n=n.expirationTimes;0<l;){var m=31-yt(l),_=1<<m;s[m]=0,d[m]=-1,n[m]=-1,l&=~_}}function Vc(n,s){var l=n.entangledLanes|=s;for(n=n.entanglements;l;){var d=31-yt(l),m=1<<d;m&s|n[d]&s&&(n[d]|=s),l&=~m}}var Dt=0;function xf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Sf,Gc,Mf,Ef,wf,Hc=!1,Na=[],ir=null,rr=null,sr=null,bo=new Map,Ro=new Map,or=[],Mv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Tf(n,s){switch(n){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":sr=null;break;case"pointerover":case"pointerout":bo.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ro.delete(s.pointerId)}}function Po(n,s,l,d,m,_){return n===null||n.nativeEvent!==_?(n={blockedOn:s,domEventName:l,eventSystemFlags:d,nativeEvent:_,targetContainers:[m]},s!==null&&(s=Wo(s),s!==null&&Gc(s)),n):(n.eventSystemFlags|=d,s=n.targetContainers,m!==null&&s.indexOf(m)===-1&&s.push(m),n)}function Ev(n,s,l,d,m){switch(s){case"focusin":return ir=Po(ir,n,s,l,d,m),!0;case"dragenter":return rr=Po(rr,n,s,l,d,m),!0;case"mouseover":return sr=Po(sr,n,s,l,d,m),!0;case"pointerover":var _=m.pointerId;return bo.set(_,Po(bo.get(_)||null,n,s,l,d,m)),!0;case"gotpointercapture":return _=m.pointerId,Ro.set(_,Po(Ro.get(_)||null,n,s,l,d,m)),!0}return!1}function Af(n){var s=kr(n.target);if(s!==null){var l=xi(s);if(l!==null){if(s=l.tag,s===13){if(s=La(l),s!==null){n.blockedOn=s,wf(n.priority,function(){Mf(l)});return}}else if(s===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ua(n){if(n.blockedOn!==null)return!1;for(var s=n.targetContainers;0<s.length;){var l=Xc(n.domEventName,n.eventSystemFlags,s[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var d=new l.constructor(l.type,l);Lt=d,l.target.dispatchEvent(d),Lt=null}else return s=Wo(l),s!==null&&Gc(s),n.blockedOn=l,!1;s.shift()}return!0}function Cf(n,s,l){Ua(n)&&l.delete(s)}function wv(){Hc=!1,ir!==null&&Ua(ir)&&(ir=null),rr!==null&&Ua(rr)&&(rr=null),sr!==null&&Ua(sr)&&(sr=null),bo.forEach(Cf),Ro.forEach(Cf)}function Lo(n,s){n.blockedOn===s&&(n.blockedOn=null,Hc||(Hc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,wv)))}function Do(n){function s(m){return Lo(m,n)}if(0<Na.length){Lo(Na[0],n);for(var l=1;l<Na.length;l++){var d=Na[l];d.blockedOn===n&&(d.blockedOn=null)}}for(ir!==null&&Lo(ir,n),rr!==null&&Lo(rr,n),sr!==null&&Lo(sr,n),bo.forEach(s),Ro.forEach(s),l=0;l<or.length;l++)d=or[l],d.blockedOn===n&&(d.blockedOn=null);for(;0<or.length&&(l=or[0],l.blockedOn===null);)Af(l),l.blockedOn===null&&or.shift()}var ys=w.ReactCurrentBatchConfig,Fa=!0;function Tv(n,s,l,d){var m=Dt,_=ys.transition;ys.transition=null;try{Dt=1,Wc(n,s,l,d)}finally{Dt=m,ys.transition=_}}function Av(n,s,l,d){var m=Dt,_=ys.transition;ys.transition=null;try{Dt=4,Wc(n,s,l,d)}finally{Dt=m,ys.transition=_}}function Wc(n,s,l,d){if(Fa){var m=Xc(n,s,l,d);if(m===null)lu(n,s,d,ka,l),Tf(n,d);else if(Ev(m,n,s,l,d))d.stopPropagation();else if(Tf(n,d),s&4&&-1<Mv.indexOf(n)){for(;m!==null;){var _=Wo(m);if(_!==null&&Sf(_),_=Xc(n,s,l,d),_===null&&lu(n,s,d,ka,l),_===m)break;m=_}m!==null&&d.stopPropagation()}else lu(n,s,d,null,l)}}var ka=null;function Xc(n,s,l,d){if(ka=null,n=K(d),n=kr(n),n!==null)if(s=xi(n),s===null)n=null;else if(l=s.tag,l===13){if(n=La(s),n!==null)return n;n=null}else if(l===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;n=null}else s!==n&&(n=null);return ka=n,null}function bf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(tt()){case Ze:return 1;case dt:return 4;case ft:case nt:return 16;case wt:return 536870912;default:return 16}default:return 16}}var ar=null,jc=null,Oa=null;function Rf(){if(Oa)return Oa;var n,s=jc,l=s.length,d,m="value"in ar?ar.value:ar.textContent,_=m.length;for(n=0;n<l&&s[n]===m[n];n++);var A=l-n;for(d=1;d<=A&&s[l-d]===m[_-d];d++);return Oa=m.slice(n,1<d?1-d:void 0)}function za(n){var s=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&s===13&&(n=13)):n=s,n===10&&(n=13),32<=n||n===13?n:0}function Ba(){return!0}function Pf(){return!1}function On(n){function s(l,d,m,_,A){this._reactName=l,this._targetInst=m,this.type=d,this.nativeEvent=_,this.target=A,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(l=n[O],this[O]=l?l(_):_[O]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Ba:Pf,this.isPropagationStopped=Pf,this}return $(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Ba)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Ba)},persist:function(){},isPersistent:Ba}),s}var _s={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qc=On(_s),Io=$({},_s,{view:0,detail:0}),Cv=On(Io),Yc,$c,No,Va=$({},Io,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==No&&(No&&n.type==="mousemove"?(Yc=n.screenX-No.screenX,$c=n.screenY-No.screenY):$c=Yc=0,No=n),Yc)},movementY:function(n){return"movementY"in n?n.movementY:$c}}),Lf=On(Va),bv=$({},Va,{dataTransfer:0}),Rv=On(bv),Pv=$({},Io,{relatedTarget:0}),Kc=On(Pv),Lv=$({},_s,{animationName:0,elapsedTime:0,pseudoElement:0}),Dv=On(Lv),Iv=$({},_s,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Nv=On(Iv),Uv=$({},_s,{data:0}),Df=On(Uv),Fv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ov={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zv(n){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(n):(n=Ov[n])?!!s[n]:!1}function Jc(){return zv}var Bv=$({},Io,{key:function(n){if(n.key){var s=Fv[n.key]||n.key;if(s!=="Unidentified")return s}return n.type==="keypress"?(n=za(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?kv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jc,charCode:function(n){return n.type==="keypress"?za(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?za(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Vv=On(Bv),Gv=$({},Va,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),If=On(Gv),Hv=$({},Io,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jc}),Wv=On(Hv),Xv=$({},_s,{propertyName:0,elapsedTime:0,pseudoElement:0}),jv=On(Xv),qv=$({},Va,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Yv=On(qv),$v=[9,13,27,32],Zc=u&&"CompositionEvent"in window,Uo=null;u&&"documentMode"in document&&(Uo=document.documentMode);var Kv=u&&"TextEvent"in window&&!Uo,Nf=u&&(!Zc||Uo&&8<Uo&&11>=Uo),Uf=" ",Ff=!1;function kf(n,s){switch(n){case"keyup":return $v.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Of(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var xs=!1;function Jv(n,s){switch(n){case"compositionend":return Of(s);case"keypress":return s.which!==32?null:(Ff=!0,Uf);case"textInput":return n=s.data,n===Uf&&Ff?null:n;default:return null}}function Zv(n,s){if(xs)return n==="compositionend"||!Zc&&kf(n,s)?(n=Rf(),Oa=jc=ar=null,xs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return Nf&&s.locale!=="ko"?null:s.data;default:return null}}var Qv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zf(n){var s=n&&n.nodeName&&n.nodeName.toLowerCase();return s==="input"?!!Qv[n.type]:s==="textarea"}function Bf(n,s,l,d){Oe(d),s=ja(s,"onChange"),0<s.length&&(l=new qc("onChange","change",null,l,d),n.push({event:l,listeners:s}))}var Fo=null,ko=null;function ey(n){rp(n,0)}function Ga(n){var s=Ts(n);if(_e(s))return n}function ty(n,s){if(n==="change")return s}var Vf=!1;if(u){var Qc;if(u){var eu="oninput"in document;if(!eu){var Gf=document.createElement("div");Gf.setAttribute("oninput","return;"),eu=typeof Gf.oninput=="function"}Qc=eu}else Qc=!1;Vf=Qc&&(!document.documentMode||9<document.documentMode)}function Hf(){Fo&&(Fo.detachEvent("onpropertychange",Wf),ko=Fo=null)}function Wf(n){if(n.propertyName==="value"&&Ga(ko)){var s=[];Bf(s,ko,n,K(n)),Rn(ey,s)}}function ny(n,s,l){n==="focusin"?(Hf(),Fo=s,ko=l,Fo.attachEvent("onpropertychange",Wf)):n==="focusout"&&Hf()}function iy(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ga(ko)}function ry(n,s){if(n==="click")return Ga(s)}function sy(n,s){if(n==="input"||n==="change")return Ga(s)}function oy(n,s){return n===s&&(n!==0||1/n===1/s)||n!==n&&s!==s}var oi=typeof Object.is=="function"?Object.is:oy;function Oo(n,s){if(oi(n,s))return!0;if(typeof n!="object"||n===null||typeof s!="object"||s===null)return!1;var l=Object.keys(n),d=Object.keys(s);if(l.length!==d.length)return!1;for(d=0;d<l.length;d++){var m=l[d];if(!h.call(s,m)||!oi(n[m],s[m]))return!1}return!0}function Xf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function jf(n,s){var l=Xf(n);n=0;for(var d;l;){if(l.nodeType===3){if(d=n+l.textContent.length,n<=s&&d>=s)return{node:l,offset:s-n};n=d}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Xf(l)}}function qf(n,s){return n&&s?n===s?!0:n&&n.nodeType===3?!1:s&&s.nodeType===3?qf(n,s.parentNode):"contains"in n?n.contains(s):n.compareDocumentPosition?!!(n.compareDocumentPosition(s)&16):!1:!1}function Yf(){for(var n=window,s=Te();s instanceof n.HTMLIFrameElement;){try{var l=typeof s.contentWindow.location.href=="string"}catch{l=!1}if(l)n=s.contentWindow;else break;s=Te(n.document)}return s}function tu(n){var s=n&&n.nodeName&&n.nodeName.toLowerCase();return s&&(s==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||s==="textarea"||n.contentEditable==="true")}function ay(n){var s=Yf(),l=n.focusedElem,d=n.selectionRange;if(s!==l&&l&&l.ownerDocument&&qf(l.ownerDocument.documentElement,l)){if(d!==null&&tu(l)){if(s=d.start,n=d.end,n===void 0&&(n=s),"selectionStart"in l)l.selectionStart=s,l.selectionEnd=Math.min(n,l.value.length);else if(n=(s=l.ownerDocument||document)&&s.defaultView||window,n.getSelection){n=n.getSelection();var m=l.textContent.length,_=Math.min(d.start,m);d=d.end===void 0?_:Math.min(d.end,m),!n.extend&&_>d&&(m=d,d=_,_=m),m=jf(l,_);var A=jf(l,d);m&&A&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(s=s.createRange(),s.setStart(m.node,m.offset),n.removeAllRanges(),_>d?(n.addRange(s),n.extend(A.node,A.offset)):(s.setEnd(A.node,A.offset),n.addRange(s)))}}for(s=[],n=l;n=n.parentNode;)n.nodeType===1&&s.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<s.length;l++)n=s[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ly=u&&"documentMode"in document&&11>=document.documentMode,Ss=null,nu=null,zo=null,iu=!1;function $f(n,s,l){var d=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;iu||Ss==null||Ss!==Te(d)||(d=Ss,"selectionStart"in d&&tu(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),zo&&Oo(zo,d)||(zo=d,d=ja(nu,"onSelect"),0<d.length&&(s=new qc("onSelect","select",null,s,l),n.push({event:s,listeners:d}),s.target=Ss)))}function Ha(n,s){var l={};return l[n.toLowerCase()]=s.toLowerCase(),l["Webkit"+n]="webkit"+s,l["Moz"+n]="moz"+s,l}var Ms={animationend:Ha("Animation","AnimationEnd"),animationiteration:Ha("Animation","AnimationIteration"),animationstart:Ha("Animation","AnimationStart"),transitionend:Ha("Transition","TransitionEnd")},ru={},Kf={};u&&(Kf=document.createElement("div").style,"AnimationEvent"in window||(delete Ms.animationend.animation,delete Ms.animationiteration.animation,delete Ms.animationstart.animation),"TransitionEvent"in window||delete Ms.transitionend.transition);function Wa(n){if(ru[n])return ru[n];if(!Ms[n])return n;var s=Ms[n],l;for(l in s)if(s.hasOwnProperty(l)&&l in Kf)return ru[n]=s[l];return n}var Jf=Wa("animationend"),Zf=Wa("animationiteration"),Qf=Wa("animationstart"),ep=Wa("transitionend"),tp=new Map,np="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function lr(n,s){tp.set(n,s),a(s,[n])}for(var su=0;su<np.length;su++){var ou=np[su],cy=ou.toLowerCase(),uy=ou[0].toUpperCase()+ou.slice(1);lr(cy,"on"+uy)}lr(Jf,"onAnimationEnd"),lr(Zf,"onAnimationIteration"),lr(Qf,"onAnimationStart"),lr("dblclick","onDoubleClick"),lr("focusin","onFocus"),lr("focusout","onBlur"),lr(ep,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dy=new Set("cancel close invalid load scroll toggle".split(" ").concat(Bo));function ip(n,s,l){var d=n.type||"unknown-event";n.currentTarget=l,Pa(d,s,void 0,n),n.currentTarget=null}function rp(n,s){s=(s&4)!==0;for(var l=0;l<n.length;l++){var d=n[l],m=d.event;d=d.listeners;e:{var _=void 0;if(s)for(var A=d.length-1;0<=A;A--){var O=d[A],H=O.instance,se=O.currentTarget;if(O=O.listener,H!==_&&m.isPropagationStopped())break e;ip(m,O,se),_=H}else for(A=0;A<d.length;A++){if(O=d[A],H=O.instance,se=O.currentTarget,O=O.listener,H!==_&&m.isPropagationStopped())break e;ip(m,O,se),_=H}}}if(Fr)throw n=nr,Fr=!1,nr=null,n}function Ot(n,s){var l=s[pu];l===void 0&&(l=s[pu]=new Set);var d=n+"__bubble";l.has(d)||(sp(s,n,2,!1),l.add(d))}function au(n,s,l){var d=0;s&&(d|=4),sp(l,n,d,s)}var Xa="_reactListening"+Math.random().toString(36).slice(2);function Vo(n){if(!n[Xa]){n[Xa]=!0,r.forEach(function(l){l!=="selectionchange"&&(dy.has(l)||au(l,!1,n),au(l,!0,n))});var s=n.nodeType===9?n:n.ownerDocument;s===null||s[Xa]||(s[Xa]=!0,au("selectionchange",!1,s))}}function sp(n,s,l,d){switch(bf(s)){case 1:var m=Tv;break;case 4:m=Av;break;default:m=Wc}l=m.bind(null,s,l,n),m=void 0,!gs||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(m=!0),d?m!==void 0?n.addEventListener(s,l,{capture:!0,passive:m}):n.addEventListener(s,l,!0):m!==void 0?n.addEventListener(s,l,{passive:m}):n.addEventListener(s,l,!1)}function lu(n,s,l,d,m){var _=d;if((s&1)===0&&(s&2)===0&&d!==null)e:for(;;){if(d===null)return;var A=d.tag;if(A===3||A===4){var O=d.stateNode.containerInfo;if(O===m||O.nodeType===8&&O.parentNode===m)break;if(A===4)for(A=d.return;A!==null;){var H=A.tag;if((H===3||H===4)&&(H=A.stateNode.containerInfo,H===m||H.nodeType===8&&H.parentNode===m))return;A=A.return}for(;O!==null;){if(A=kr(O),A===null)return;if(H=A.tag,H===5||H===6){d=_=A;continue e}O=O.parentNode}}d=d.return}Rn(function(){var se=_,Ee=K(l),we=[];e:{var Me=tp.get(n);if(Me!==void 0){var Ge=qc,Ke=n;switch(n){case"keypress":if(za(l)===0)break e;case"keydown":case"keyup":Ge=Vv;break;case"focusin":Ke="focus",Ge=Kc;break;case"focusout":Ke="blur",Ge=Kc;break;case"beforeblur":case"afterblur":Ge=Kc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ge=Lf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ge=Rv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ge=Wv;break;case Jf:case Zf:case Qf:Ge=Dv;break;case ep:Ge=jv;break;case"scroll":Ge=Cv;break;case"wheel":Ge=Yv;break;case"copy":case"cut":case"paste":Ge=Nv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ge=If}var Qe=(s&4)!==0,Yt=!Qe&&n==="scroll",te=Qe?Me!==null?Me+"Capture":null:Me;Qe=[];for(var q=se,re;q!==null;){re=q;var Pe=re.stateNode;if(re.tag===5&&Pe!==null&&(re=Pe,te!==null&&(Pe=Sn(q,te),Pe!=null&&Qe.push(Go(q,Pe,re)))),Yt)break;q=q.return}0<Qe.length&&(Me=new Ge(Me,Ke,null,l,Ee),we.push({event:Me,listeners:Qe}))}}if((s&7)===0){e:{if(Me=n==="mouseover"||n==="pointerover",Ge=n==="mouseout"||n==="pointerout",Me&&l!==Lt&&(Ke=l.relatedTarget||l.fromElement)&&(kr(Ke)||Ke[Ui]))break e;if((Ge||Me)&&(Me=Ee.window===Ee?Ee:(Me=Ee.ownerDocument)?Me.defaultView||Me.parentWindow:window,Ge?(Ke=l.relatedTarget||l.toElement,Ge=se,Ke=Ke?kr(Ke):null,Ke!==null&&(Yt=xi(Ke),Ke!==Yt||Ke.tag!==5&&Ke.tag!==6)&&(Ke=null)):(Ge=null,Ke=se),Ge!==Ke)){if(Qe=Lf,Pe="onMouseLeave",te="onMouseEnter",q="mouse",(n==="pointerout"||n==="pointerover")&&(Qe=If,Pe="onPointerLeave",te="onPointerEnter",q="pointer"),Yt=Ge==null?Me:Ts(Ge),re=Ke==null?Me:Ts(Ke),Me=new Qe(Pe,q+"leave",Ge,l,Ee),Me.target=Yt,Me.relatedTarget=re,Pe=null,kr(Ee)===se&&(Qe=new Qe(te,q+"enter",Ke,l,Ee),Qe.target=re,Qe.relatedTarget=Yt,Pe=Qe),Yt=Pe,Ge&&Ke)t:{for(Qe=Ge,te=Ke,q=0,re=Qe;re;re=Es(re))q++;for(re=0,Pe=te;Pe;Pe=Es(Pe))re++;for(;0<q-re;)Qe=Es(Qe),q--;for(;0<re-q;)te=Es(te),re--;for(;q--;){if(Qe===te||te!==null&&Qe===te.alternate)break t;Qe=Es(Qe),te=Es(te)}Qe=null}else Qe=null;Ge!==null&&op(we,Me,Ge,Qe,!1),Ke!==null&&Yt!==null&&op(we,Yt,Ke,Qe,!0)}}e:{if(Me=se?Ts(se):window,Ge=Me.nodeName&&Me.nodeName.toLowerCase(),Ge==="select"||Ge==="input"&&Me.type==="file")var it=ty;else if(zf(Me))if(Vf)it=sy;else{it=iy;var ot=ny}else(Ge=Me.nodeName)&&Ge.toLowerCase()==="input"&&(Me.type==="checkbox"||Me.type==="radio")&&(it=ry);if(it&&(it=it(n,se))){Bf(we,it,l,Ee);break e}ot&&ot(n,Me,se),n==="focusout"&&(ot=Me._wrapperState)&&ot.controlled&&Me.type==="number"&&st(Me,"number",Me.value)}switch(ot=se?Ts(se):window,n){case"focusin":(zf(ot)||ot.contentEditable==="true")&&(Ss=ot,nu=se,zo=null);break;case"focusout":zo=nu=Ss=null;break;case"mousedown":iu=!0;break;case"contextmenu":case"mouseup":case"dragend":iu=!1,$f(we,l,Ee);break;case"selectionchange":if(ly)break;case"keydown":case"keyup":$f(we,l,Ee)}var at;if(Zc)e:{switch(n){case"compositionstart":var ht="onCompositionStart";break e;case"compositionend":ht="onCompositionEnd";break e;case"compositionupdate":ht="onCompositionUpdate";break e}ht=void 0}else xs?kf(n,l)&&(ht="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(ht="onCompositionStart");ht&&(Nf&&l.locale!=="ko"&&(xs||ht!=="onCompositionStart"?ht==="onCompositionEnd"&&xs&&(at=Rf()):(ar=Ee,jc="value"in ar?ar.value:ar.textContent,xs=!0)),ot=ja(se,ht),0<ot.length&&(ht=new Df(ht,n,null,l,Ee),we.push({event:ht,listeners:ot}),at?ht.data=at:(at=Of(l),at!==null&&(ht.data=at)))),(at=Kv?Jv(n,l):Zv(n,l))&&(se=ja(se,"onBeforeInput"),0<se.length&&(Ee=new Df("onBeforeInput","beforeinput",null,l,Ee),we.push({event:Ee,listeners:se}),Ee.data=at))}rp(we,s)})}function Go(n,s,l){return{instance:n,listener:s,currentTarget:l}}function ja(n,s){for(var l=s+"Capture",d=[];n!==null;){var m=n,_=m.stateNode;m.tag===5&&_!==null&&(m=_,_=Sn(n,l),_!=null&&d.unshift(Go(n,_,m)),_=Sn(n,s),_!=null&&d.push(Go(n,_,m))),n=n.return}return d}function Es(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function op(n,s,l,d,m){for(var _=s._reactName,A=[];l!==null&&l!==d;){var O=l,H=O.alternate,se=O.stateNode;if(H!==null&&H===d)break;O.tag===5&&se!==null&&(O=se,m?(H=Sn(l,_),H!=null&&A.unshift(Go(l,H,O))):m||(H=Sn(l,_),H!=null&&A.push(Go(l,H,O)))),l=l.return}A.length!==0&&n.push({event:s,listeners:A})}var hy=/\r\n?/g,fy=/\u0000|\uFFFD/g;function ap(n){return(typeof n=="string"?n:""+n).replace(hy,`
`).replace(fy,"")}function qa(n,s,l){if(s=ap(s),ap(n)!==s&&l)throw Error(t(425))}function Ya(){}var cu=null,uu=null;function du(n,s){return n==="textarea"||n==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var hu=typeof setTimeout=="function"?setTimeout:void 0,py=typeof clearTimeout=="function"?clearTimeout:void 0,lp=typeof Promise=="function"?Promise:void 0,my=typeof queueMicrotask=="function"?queueMicrotask:typeof lp<"u"?function(n){return lp.resolve(null).then(n).catch(gy)}:hu;function gy(n){setTimeout(function(){throw n})}function fu(n,s){var l=s,d=0;do{var m=l.nextSibling;if(n.removeChild(l),m&&m.nodeType===8)if(l=m.data,l==="/$"){if(d===0){n.removeChild(m),Do(s);return}d--}else l!=="$"&&l!=="$?"&&l!=="$!"||d++;l=m}while(l);Do(s)}function cr(n){for(;n!=null;n=n.nextSibling){var s=n.nodeType;if(s===1||s===3)break;if(s===8){if(s=n.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return n}function cp(n){n=n.previousSibling;for(var s=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(s===0)return n;s--}else l==="/$"&&s++}n=n.previousSibling}return null}var ws=Math.random().toString(36).slice(2),Mi="__reactFiber$"+ws,Ho="__reactProps$"+ws,Ui="__reactContainer$"+ws,pu="__reactEvents$"+ws,vy="__reactListeners$"+ws,yy="__reactHandles$"+ws;function kr(n){var s=n[Mi];if(s)return s;for(var l=n.parentNode;l;){if(s=l[Ui]||l[Mi]){if(l=s.alternate,s.child!==null||l!==null&&l.child!==null)for(n=cp(n);n!==null;){if(l=n[Mi])return l;n=cp(n)}return s}n=l,l=n.parentNode}return null}function Wo(n){return n=n[Mi]||n[Ui],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ts(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function $a(n){return n[Ho]||null}var mu=[],As=-1;function ur(n){return{current:n}}function zt(n){0>As||(n.current=mu[As],mu[As]=null,As--)}function Ft(n,s){As++,mu[As]=n.current,n.current=s}var dr={},mn=ur(dr),Ln=ur(!1),Or=dr;function Cs(n,s){var l=n.type.contextTypes;if(!l)return dr;var d=n.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===s)return d.__reactInternalMemoizedMaskedChildContext;var m={},_;for(_ in l)m[_]=s[_];return d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=s,n.__reactInternalMemoizedMaskedChildContext=m),m}function Dn(n){return n=n.childContextTypes,n!=null}function Ka(){zt(Ln),zt(mn)}function up(n,s,l){if(mn.current!==dr)throw Error(t(168));Ft(mn,s),Ft(Ln,l)}function dp(n,s,l){var d=n.stateNode;if(s=s.childContextTypes,typeof d.getChildContext!="function")return l;d=d.getChildContext();for(var m in d)if(!(m in s))throw Error(t(108,fe(n)||"Unknown",m));return $({},l,d)}function Ja(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||dr,Or=mn.current,Ft(mn,n),Ft(Ln,Ln.current),!0}function hp(n,s,l){var d=n.stateNode;if(!d)throw Error(t(169));l?(n=dp(n,s,Or),d.__reactInternalMemoizedMergedChildContext=n,zt(Ln),zt(mn),Ft(mn,n)):zt(Ln),Ft(Ln,l)}var Fi=null,Za=!1,gu=!1;function fp(n){Fi===null?Fi=[n]:Fi.push(n)}function _y(n){Za=!0,fp(n)}function hr(){if(!gu&&Fi!==null){gu=!0;var n=0,s=Dt;try{var l=Fi;for(Dt=1;n<l.length;n++){var d=l[n];do d=d(!0);while(d!==null)}Fi=null,Za=!1}catch(m){throw Fi!==null&&(Fi=Fi.slice(n+1)),oe(Ze,hr),m}finally{Dt=s,gu=!1}}return null}var bs=[],Rs=0,Qa=null,el=0,$n=[],Kn=0,zr=null,ki=1,Oi="";function Br(n,s){bs[Rs++]=el,bs[Rs++]=Qa,Qa=n,el=s}function pp(n,s,l){$n[Kn++]=ki,$n[Kn++]=Oi,$n[Kn++]=zr,zr=n;var d=ki;n=Oi;var m=32-yt(d)-1;d&=~(1<<m),l+=1;var _=32-yt(s)+m;if(30<_){var A=m-m%5;_=(d&(1<<A)-1).toString(32),d>>=A,m-=A,ki=1<<32-yt(s)+m|l<<m|d,Oi=_+n}else ki=1<<_|l<<m|d,Oi=n}function vu(n){n.return!==null&&(Br(n,1),pp(n,1,0))}function yu(n){for(;n===Qa;)Qa=bs[--Rs],bs[Rs]=null,el=bs[--Rs],bs[Rs]=null;for(;n===zr;)zr=$n[--Kn],$n[Kn]=null,Oi=$n[--Kn],$n[Kn]=null,ki=$n[--Kn],$n[Kn]=null}var zn=null,Bn=null,Vt=!1,ai=null;function mp(n,s){var l=ei(5,null,null,0);l.elementType="DELETED",l.stateNode=s,l.return=n,s=n.deletions,s===null?(n.deletions=[l],n.flags|=16):s.push(l)}function gp(n,s){switch(n.tag){case 5:var l=n.type;return s=s.nodeType!==1||l.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(n.stateNode=s,zn=n,Bn=cr(s.firstChild),!0):!1;case 6:return s=n.pendingProps===""||s.nodeType!==3?null:s,s!==null?(n.stateNode=s,zn=n,Bn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(l=zr!==null?{id:ki,overflow:Oi}:null,n.memoizedState={dehydrated:s,treeContext:l,retryLane:1073741824},l=ei(18,null,null,0),l.stateNode=s,l.return=n,n.child=l,zn=n,Bn=null,!0):!1;default:return!1}}function _u(n){return(n.mode&1)!==0&&(n.flags&128)===0}function xu(n){if(Vt){var s=Bn;if(s){var l=s;if(!gp(n,s)){if(_u(n))throw Error(t(418));s=cr(l.nextSibling);var d=zn;s&&gp(n,s)?mp(d,l):(n.flags=n.flags&-4097|2,Vt=!1,zn=n)}}else{if(_u(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,zn=n}}}function vp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;zn=n}function tl(n){if(n!==zn)return!1;if(!Vt)return vp(n),Vt=!0,!1;var s;if((s=n.tag!==3)&&!(s=n.tag!==5)&&(s=n.type,s=s!=="head"&&s!=="body"&&!du(n.type,n.memoizedProps)),s&&(s=Bn)){if(_u(n))throw yp(),Error(t(418));for(;s;)mp(n,s),s=cr(s.nextSibling)}if(vp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,s=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(s===0){Bn=cr(n.nextSibling);break e}s--}else l!=="$"&&l!=="$!"&&l!=="$?"||s++}n=n.nextSibling}Bn=null}}else Bn=zn?cr(n.stateNode.nextSibling):null;return!0}function yp(){for(var n=Bn;n;)n=cr(n.nextSibling)}function Ps(){Bn=zn=null,Vt=!1}function Su(n){ai===null?ai=[n]:ai.push(n)}var xy=w.ReactCurrentBatchConfig;function Xo(n,s,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var d=l.stateNode}if(!d)throw Error(t(147,n));var m=d,_=""+n;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===_?s.ref:(s=function(A){var O=m.refs;A===null?delete O[_]:O[_]=A},s._stringRef=_,s)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function nl(n,s){throw n=Object.prototype.toString.call(s),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":n))}function _p(n){var s=n._init;return s(n._payload)}function xp(n){function s(te,q){if(n){var re=te.deletions;re===null?(te.deletions=[q],te.flags|=16):re.push(q)}}function l(te,q){if(!n)return null;for(;q!==null;)s(te,q),q=q.sibling;return null}function d(te,q){for(te=new Map;q!==null;)q.key!==null?te.set(q.key,q):te.set(q.index,q),q=q.sibling;return te}function m(te,q){return te=xr(te,q),te.index=0,te.sibling=null,te}function _(te,q,re){return te.index=re,n?(re=te.alternate,re!==null?(re=re.index,re<q?(te.flags|=2,q):re):(te.flags|=2,q)):(te.flags|=1048576,q)}function A(te){return n&&te.alternate===null&&(te.flags|=2),te}function O(te,q,re,Pe){return q===null||q.tag!==6?(q=hd(re,te.mode,Pe),q.return=te,q):(q=m(q,re),q.return=te,q)}function H(te,q,re,Pe){var it=re.type;return it===N?Ee(te,q,re.props.children,Pe,re.key):q!==null&&(q.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===ae&&_p(it)===q.type)?(Pe=m(q,re.props),Pe.ref=Xo(te,q,re),Pe.return=te,Pe):(Pe=Al(re.type,re.key,re.props,null,te.mode,Pe),Pe.ref=Xo(te,q,re),Pe.return=te,Pe)}function se(te,q,re,Pe){return q===null||q.tag!==4||q.stateNode.containerInfo!==re.containerInfo||q.stateNode.implementation!==re.implementation?(q=fd(re,te.mode,Pe),q.return=te,q):(q=m(q,re.children||[]),q.return=te,q)}function Ee(te,q,re,Pe,it){return q===null||q.tag!==7?(q=Yr(re,te.mode,Pe,it),q.return=te,q):(q=m(q,re),q.return=te,q)}function we(te,q,re){if(typeof q=="string"&&q!==""||typeof q=="number")return q=hd(""+q,te.mode,re),q.return=te,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case G:return re=Al(q.type,q.key,q.props,null,te.mode,re),re.ref=Xo(te,null,q),re.return=te,re;case I:return q=fd(q,te.mode,re),q.return=te,q;case ae:var Pe=q._init;return we(te,Pe(q._payload),re)}if(ze(q)||X(q))return q=Yr(q,te.mode,re,null),q.return=te,q;nl(te,q)}return null}function Me(te,q,re,Pe){var it=q!==null?q.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return it!==null?null:O(te,q,""+re,Pe);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case G:return re.key===it?H(te,q,re,Pe):null;case I:return re.key===it?se(te,q,re,Pe):null;case ae:return it=re._init,Me(te,q,it(re._payload),Pe)}if(ze(re)||X(re))return it!==null?null:Ee(te,q,re,Pe,null);nl(te,re)}return null}function Ge(te,q,re,Pe,it){if(typeof Pe=="string"&&Pe!==""||typeof Pe=="number")return te=te.get(re)||null,O(q,te,""+Pe,it);if(typeof Pe=="object"&&Pe!==null){switch(Pe.$$typeof){case G:return te=te.get(Pe.key===null?re:Pe.key)||null,H(q,te,Pe,it);case I:return te=te.get(Pe.key===null?re:Pe.key)||null,se(q,te,Pe,it);case ae:var ot=Pe._init;return Ge(te,q,re,ot(Pe._payload),it)}if(ze(Pe)||X(Pe))return te=te.get(re)||null,Ee(q,te,Pe,it,null);nl(q,Pe)}return null}function Ke(te,q,re,Pe){for(var it=null,ot=null,at=q,ht=q=0,ln=null;at!==null&&ht<re.length;ht++){at.index>ht?(ln=at,at=null):ln=at.sibling;var Rt=Me(te,at,re[ht],Pe);if(Rt===null){at===null&&(at=ln);break}n&&at&&Rt.alternate===null&&s(te,at),q=_(Rt,q,ht),ot===null?it=Rt:ot.sibling=Rt,ot=Rt,at=ln}if(ht===re.length)return l(te,at),Vt&&Br(te,ht),it;if(at===null){for(;ht<re.length;ht++)at=we(te,re[ht],Pe),at!==null&&(q=_(at,q,ht),ot===null?it=at:ot.sibling=at,ot=at);return Vt&&Br(te,ht),it}for(at=d(te,at);ht<re.length;ht++)ln=Ge(at,te,ht,re[ht],Pe),ln!==null&&(n&&ln.alternate!==null&&at.delete(ln.key===null?ht:ln.key),q=_(ln,q,ht),ot===null?it=ln:ot.sibling=ln,ot=ln);return n&&at.forEach(function(Sr){return s(te,Sr)}),Vt&&Br(te,ht),it}function Qe(te,q,re,Pe){var it=X(re);if(typeof it!="function")throw Error(t(150));if(re=it.call(re),re==null)throw Error(t(151));for(var ot=it=null,at=q,ht=q=0,ln=null,Rt=re.next();at!==null&&!Rt.done;ht++,Rt=re.next()){at.index>ht?(ln=at,at=null):ln=at.sibling;var Sr=Me(te,at,Rt.value,Pe);if(Sr===null){at===null&&(at=ln);break}n&&at&&Sr.alternate===null&&s(te,at),q=_(Sr,q,ht),ot===null?it=Sr:ot.sibling=Sr,ot=Sr,at=ln}if(Rt.done)return l(te,at),Vt&&Br(te,ht),it;if(at===null){for(;!Rt.done;ht++,Rt=re.next())Rt=we(te,Rt.value,Pe),Rt!==null&&(q=_(Rt,q,ht),ot===null?it=Rt:ot.sibling=Rt,ot=Rt);return Vt&&Br(te,ht),it}for(at=d(te,at);!Rt.done;ht++,Rt=re.next())Rt=Ge(at,te,ht,Rt.value,Pe),Rt!==null&&(n&&Rt.alternate!==null&&at.delete(Rt.key===null?ht:Rt.key),q=_(Rt,q,ht),ot===null?it=Rt:ot.sibling=Rt,ot=Rt);return n&&at.forEach(function(Qy){return s(te,Qy)}),Vt&&Br(te,ht),it}function Yt(te,q,re,Pe){if(typeof re=="object"&&re!==null&&re.type===N&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case G:e:{for(var it=re.key,ot=q;ot!==null;){if(ot.key===it){if(it=re.type,it===N){if(ot.tag===7){l(te,ot.sibling),q=m(ot,re.props.children),q.return=te,te=q;break e}}else if(ot.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===ae&&_p(it)===ot.type){l(te,ot.sibling),q=m(ot,re.props),q.ref=Xo(te,ot,re),q.return=te,te=q;break e}l(te,ot);break}else s(te,ot);ot=ot.sibling}re.type===N?(q=Yr(re.props.children,te.mode,Pe,re.key),q.return=te,te=q):(Pe=Al(re.type,re.key,re.props,null,te.mode,Pe),Pe.ref=Xo(te,q,re),Pe.return=te,te=Pe)}return A(te);case I:e:{for(ot=re.key;q!==null;){if(q.key===ot)if(q.tag===4&&q.stateNode.containerInfo===re.containerInfo&&q.stateNode.implementation===re.implementation){l(te,q.sibling),q=m(q,re.children||[]),q.return=te,te=q;break e}else{l(te,q);break}else s(te,q);q=q.sibling}q=fd(re,te.mode,Pe),q.return=te,te=q}return A(te);case ae:return ot=re._init,Yt(te,q,ot(re._payload),Pe)}if(ze(re))return Ke(te,q,re,Pe);if(X(re))return Qe(te,q,re,Pe);nl(te,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,q!==null&&q.tag===6?(l(te,q.sibling),q=m(q,re),q.return=te,te=q):(l(te,q),q=hd(re,te.mode,Pe),q.return=te,te=q),A(te)):l(te,q)}return Yt}var Ls=xp(!0),Sp=xp(!1),il=ur(null),rl=null,Ds=null,Mu=null;function Eu(){Mu=Ds=rl=null}function wu(n){var s=il.current;zt(il),n._currentValue=s}function Tu(n,s,l){for(;n!==null;){var d=n.alternate;if((n.childLanes&s)!==s?(n.childLanes|=s,d!==null&&(d.childLanes|=s)):d!==null&&(d.childLanes&s)!==s&&(d.childLanes|=s),n===l)break;n=n.return}}function Is(n,s){rl=n,Mu=Ds=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&s)!==0&&(In=!0),n.firstContext=null)}function Jn(n){var s=n._currentValue;if(Mu!==n)if(n={context:n,memoizedValue:s,next:null},Ds===null){if(rl===null)throw Error(t(308));Ds=n,rl.dependencies={lanes:0,firstContext:n}}else Ds=Ds.next=n;return s}var Vr=null;function Au(n){Vr===null?Vr=[n]:Vr.push(n)}function Mp(n,s,l,d){var m=s.interleaved;return m===null?(l.next=l,Au(s)):(l.next=m.next,m.next=l),s.interleaved=l,zi(n,d)}function zi(n,s){n.lanes|=s;var l=n.alternate;for(l!==null&&(l.lanes|=s),l=n,n=n.return;n!==null;)n.childLanes|=s,l=n.alternate,l!==null&&(l.childLanes|=s),l=n,n=n.return;return l.tag===3?l.stateNode:null}var fr=!1;function Cu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ep(n,s){n=n.updateQueue,s.updateQueue===n&&(s.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Bi(n,s){return{eventTime:n,lane:s,tag:0,payload:null,callback:null,next:null}}function pr(n,s,l){var d=n.updateQueue;if(d===null)return null;if(d=d.shared,(At&2)!==0){var m=d.pending;return m===null?s.next=s:(s.next=m.next,m.next=s),d.pending=s,zi(n,l)}return m=d.interleaved,m===null?(s.next=s,Au(d)):(s.next=m.next,m.next=s),d.interleaved=s,zi(n,l)}function sl(n,s,l){if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194240)!==0)){var d=s.lanes;d&=n.pendingLanes,l|=d,s.lanes=l,Vc(n,l)}}function wp(n,s){var l=n.updateQueue,d=n.alternate;if(d!==null&&(d=d.updateQueue,l===d)){var m=null,_=null;if(l=l.firstBaseUpdate,l!==null){do{var A={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};_===null?m=_=A:_=_.next=A,l=l.next}while(l!==null);_===null?m=_=s:_=_.next=s}else m=_=s;l={baseState:d.baseState,firstBaseUpdate:m,lastBaseUpdate:_,shared:d.shared,effects:d.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=s:n.next=s,l.lastBaseUpdate=s}function ol(n,s,l,d){var m=n.updateQueue;fr=!1;var _=m.firstBaseUpdate,A=m.lastBaseUpdate,O=m.shared.pending;if(O!==null){m.shared.pending=null;var H=O,se=H.next;H.next=null,A===null?_=se:A.next=se,A=H;var Ee=n.alternate;Ee!==null&&(Ee=Ee.updateQueue,O=Ee.lastBaseUpdate,O!==A&&(O===null?Ee.firstBaseUpdate=se:O.next=se,Ee.lastBaseUpdate=H))}if(_!==null){var we=m.baseState;A=0,Ee=se=H=null,O=_;do{var Me=O.lane,Ge=O.eventTime;if((d&Me)===Me){Ee!==null&&(Ee=Ee.next={eventTime:Ge,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var Ke=n,Qe=O;switch(Me=s,Ge=l,Qe.tag){case 1:if(Ke=Qe.payload,typeof Ke=="function"){we=Ke.call(Ge,we,Me);break e}we=Ke;break e;case 3:Ke.flags=Ke.flags&-65537|128;case 0:if(Ke=Qe.payload,Me=typeof Ke=="function"?Ke.call(Ge,we,Me):Ke,Me==null)break e;we=$({},we,Me);break e;case 2:fr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,Me=m.effects,Me===null?m.effects=[O]:Me.push(O))}else Ge={eventTime:Ge,lane:Me,tag:O.tag,payload:O.payload,callback:O.callback,next:null},Ee===null?(se=Ee=Ge,H=we):Ee=Ee.next=Ge,A|=Me;if(O=O.next,O===null){if(O=m.shared.pending,O===null)break;Me=O,O=Me.next,Me.next=null,m.lastBaseUpdate=Me,m.shared.pending=null}}while(!0);if(Ee===null&&(H=we),m.baseState=H,m.firstBaseUpdate=se,m.lastBaseUpdate=Ee,s=m.shared.interleaved,s!==null){m=s;do A|=m.lane,m=m.next;while(m!==s)}else _===null&&(m.shared.lanes=0);Wr|=A,n.lanes=A,n.memoizedState=we}}function Tp(n,s,l){if(n=s.effects,s.effects=null,n!==null)for(s=0;s<n.length;s++){var d=n[s],m=d.callback;if(m!==null){if(d.callback=null,d=l,typeof m!="function")throw Error(t(191,m));m.call(d)}}}var jo={},Ei=ur(jo),qo=ur(jo),Yo=ur(jo);function Gr(n){if(n===jo)throw Error(t(174));return n}function bu(n,s){switch(Ft(Yo,s),Ft(qo,n),Ft(Ei,jo),n=s.nodeType,n){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:Je(null,"");break;default:n=n===8?s.parentNode:s,s=n.namespaceURI||null,n=n.tagName,s=Je(s,n)}zt(Ei),Ft(Ei,s)}function Ns(){zt(Ei),zt(qo),zt(Yo)}function Ap(n){Gr(Yo.current);var s=Gr(Ei.current),l=Je(s,n.type);s!==l&&(Ft(qo,n),Ft(Ei,l))}function Ru(n){qo.current===n&&(zt(Ei),zt(qo))}var Gt=ur(0);function al(n){for(var s=n;s!==null;){if(s.tag===13){var l=s.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var Pu=[];function Lu(){for(var n=0;n<Pu.length;n++)Pu[n]._workInProgressVersionPrimary=null;Pu.length=0}var ll=w.ReactCurrentDispatcher,Du=w.ReactCurrentBatchConfig,Hr=0,Ht=null,tn=null,on=null,cl=!1,$o=!1,Ko=0,Sy=0;function gn(){throw Error(t(321))}function Iu(n,s){if(s===null)return!1;for(var l=0;l<s.length&&l<n.length;l++)if(!oi(n[l],s[l]))return!1;return!0}function Nu(n,s,l,d,m,_){if(Hr=_,Ht=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,ll.current=n===null||n.memoizedState===null?Ty:Ay,n=l(d,m),$o){_=0;do{if($o=!1,Ko=0,25<=_)throw Error(t(301));_+=1,on=tn=null,s.updateQueue=null,ll.current=Cy,n=l(d,m)}while($o)}if(ll.current=hl,s=tn!==null&&tn.next!==null,Hr=0,on=tn=Ht=null,cl=!1,s)throw Error(t(300));return n}function Uu(){var n=Ko!==0;return Ko=0,n}function wi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?Ht.memoizedState=on=n:on=on.next=n,on}function Zn(){if(tn===null){var n=Ht.alternate;n=n!==null?n.memoizedState:null}else n=tn.next;var s=on===null?Ht.memoizedState:on.next;if(s!==null)on=s,tn=n;else{if(n===null)throw Error(t(310));tn=n,n={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},on===null?Ht.memoizedState=on=n:on=on.next=n}return on}function Jo(n,s){return typeof s=="function"?s(n):s}function Fu(n){var s=Zn(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var d=tn,m=d.baseQueue,_=l.pending;if(_!==null){if(m!==null){var A=m.next;m.next=_.next,_.next=A}d.baseQueue=m=_,l.pending=null}if(m!==null){_=m.next,d=d.baseState;var O=A=null,H=null,se=_;do{var Ee=se.lane;if((Hr&Ee)===Ee)H!==null&&(H=H.next={lane:0,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null}),d=se.hasEagerState?se.eagerState:n(d,se.action);else{var we={lane:Ee,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null};H===null?(O=H=we,A=d):H=H.next=we,Ht.lanes|=Ee,Wr|=Ee}se=se.next}while(se!==null&&se!==_);H===null?A=d:H.next=O,oi(d,s.memoizedState)||(In=!0),s.memoizedState=d,s.baseState=A,s.baseQueue=H,l.lastRenderedState=d}if(n=l.interleaved,n!==null){m=n;do _=m.lane,Ht.lanes|=_,Wr|=_,m=m.next;while(m!==n)}else m===null&&(l.lanes=0);return[s.memoizedState,l.dispatch]}function ku(n){var s=Zn(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var d=l.dispatch,m=l.pending,_=s.memoizedState;if(m!==null){l.pending=null;var A=m=m.next;do _=n(_,A.action),A=A.next;while(A!==m);oi(_,s.memoizedState)||(In=!0),s.memoizedState=_,s.baseQueue===null&&(s.baseState=_),l.lastRenderedState=_}return[_,d]}function Cp(){}function bp(n,s){var l=Ht,d=Zn(),m=s(),_=!oi(d.memoizedState,m);if(_&&(d.memoizedState=m,In=!0),d=d.queue,Ou(Lp.bind(null,l,d,n),[n]),d.getSnapshot!==s||_||on!==null&&on.memoizedState.tag&1){if(l.flags|=2048,Zo(9,Pp.bind(null,l,d,m,s),void 0,null),an===null)throw Error(t(349));(Hr&30)!==0||Rp(l,s,m)}return m}function Rp(n,s,l){n.flags|=16384,n={getSnapshot:s,value:l},s=Ht.updateQueue,s===null?(s={lastEffect:null,stores:null},Ht.updateQueue=s,s.stores=[n]):(l=s.stores,l===null?s.stores=[n]:l.push(n))}function Pp(n,s,l,d){s.value=l,s.getSnapshot=d,Dp(s)&&Ip(n)}function Lp(n,s,l){return l(function(){Dp(s)&&Ip(n)})}function Dp(n){var s=n.getSnapshot;n=n.value;try{var l=s();return!oi(n,l)}catch{return!0}}function Ip(n){var s=zi(n,1);s!==null&&di(s,n,1,-1)}function Np(n){var s=wi();return typeof n=="function"&&(n=n()),s.memoizedState=s.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Jo,lastRenderedState:n},s.queue=n,n=n.dispatch=wy.bind(null,Ht,n),[s.memoizedState,n]}function Zo(n,s,l,d){return n={tag:n,create:s,destroy:l,deps:d,next:null},s=Ht.updateQueue,s===null?(s={lastEffect:null,stores:null},Ht.updateQueue=s,s.lastEffect=n.next=n):(l=s.lastEffect,l===null?s.lastEffect=n.next=n:(d=l.next,l.next=n,n.next=d,s.lastEffect=n)),n}function Up(){return Zn().memoizedState}function ul(n,s,l,d){var m=wi();Ht.flags|=n,m.memoizedState=Zo(1|s,l,void 0,d===void 0?null:d)}function dl(n,s,l,d){var m=Zn();d=d===void 0?null:d;var _=void 0;if(tn!==null){var A=tn.memoizedState;if(_=A.destroy,d!==null&&Iu(d,A.deps)){m.memoizedState=Zo(s,l,_,d);return}}Ht.flags|=n,m.memoizedState=Zo(1|s,l,_,d)}function Fp(n,s){return ul(8390656,8,n,s)}function Ou(n,s){return dl(2048,8,n,s)}function kp(n,s){return dl(4,2,n,s)}function Op(n,s){return dl(4,4,n,s)}function zp(n,s){if(typeof s=="function")return n=n(),s(n),function(){s(null)};if(s!=null)return n=n(),s.current=n,function(){s.current=null}}function Bp(n,s,l){return l=l!=null?l.concat([n]):null,dl(4,4,zp.bind(null,s,n),l)}function zu(){}function Vp(n,s){var l=Zn();s=s===void 0?null:s;var d=l.memoizedState;return d!==null&&s!==null&&Iu(s,d[1])?d[0]:(l.memoizedState=[n,s],n)}function Gp(n,s){var l=Zn();s=s===void 0?null:s;var d=l.memoizedState;return d!==null&&s!==null&&Iu(s,d[1])?d[0]:(n=n(),l.memoizedState=[n,s],n)}function Hp(n,s,l){return(Hr&21)===0?(n.baseState&&(n.baseState=!1,In=!0),n.memoizedState=l):(oi(l,s)||(l=Mn(),Ht.lanes|=l,Wr|=l,n.baseState=!0),s)}function My(n,s){var l=Dt;Dt=l!==0&&4>l?l:4,n(!0);var d=Du.transition;Du.transition={};try{n(!1),s()}finally{Dt=l,Du.transition=d}}function Wp(){return Zn().memoizedState}function Ey(n,s,l){var d=yr(n);if(l={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null},Xp(n))jp(s,l);else if(l=Mp(n,s,l,d),l!==null){var m=wn();di(l,n,d,m),qp(l,s,d)}}function wy(n,s,l){var d=yr(n),m={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null};if(Xp(n))jp(s,m);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=s.lastRenderedReducer,_!==null))try{var A=s.lastRenderedState,O=_(A,l);if(m.hasEagerState=!0,m.eagerState=O,oi(O,A)){var H=s.interleaved;H===null?(m.next=m,Au(s)):(m.next=H.next,H.next=m),s.interleaved=m;return}}catch{}finally{}l=Mp(n,s,m,d),l!==null&&(m=wn(),di(l,n,d,m),qp(l,s,d))}}function Xp(n){var s=n.alternate;return n===Ht||s!==null&&s===Ht}function jp(n,s){$o=cl=!0;var l=n.pending;l===null?s.next=s:(s.next=l.next,l.next=s),n.pending=s}function qp(n,s,l){if((l&4194240)!==0){var d=s.lanes;d&=n.pendingLanes,l|=d,s.lanes=l,Vc(n,l)}}var hl={readContext:Jn,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},Ty={readContext:Jn,useCallback:function(n,s){return wi().memoizedState=[n,s===void 0?null:s],n},useContext:Jn,useEffect:Fp,useImperativeHandle:function(n,s,l){return l=l!=null?l.concat([n]):null,ul(4194308,4,zp.bind(null,s,n),l)},useLayoutEffect:function(n,s){return ul(4194308,4,n,s)},useInsertionEffect:function(n,s){return ul(4,2,n,s)},useMemo:function(n,s){var l=wi();return s=s===void 0?null:s,n=n(),l.memoizedState=[n,s],n},useReducer:function(n,s,l){var d=wi();return s=l!==void 0?l(s):s,d.memoizedState=d.baseState=s,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:s},d.queue=n,n=n.dispatch=Ey.bind(null,Ht,n),[d.memoizedState,n]},useRef:function(n){var s=wi();return n={current:n},s.memoizedState=n},useState:Np,useDebugValue:zu,useDeferredValue:function(n){return wi().memoizedState=n},useTransition:function(){var n=Np(!1),s=n[0];return n=My.bind(null,n[1]),wi().memoizedState=n,[s,n]},useMutableSource:function(){},useSyncExternalStore:function(n,s,l){var d=Ht,m=wi();if(Vt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=s(),an===null)throw Error(t(349));(Hr&30)!==0||Rp(d,s,l)}m.memoizedState=l;var _={value:l,getSnapshot:s};return m.queue=_,Fp(Lp.bind(null,d,_,n),[n]),d.flags|=2048,Zo(9,Pp.bind(null,d,_,l,s),void 0,null),l},useId:function(){var n=wi(),s=an.identifierPrefix;if(Vt){var l=Oi,d=ki;l=(d&~(1<<32-yt(d)-1)).toString(32)+l,s=":"+s+"R"+l,l=Ko++,0<l&&(s+="H"+l.toString(32)),s+=":"}else l=Sy++,s=":"+s+"r"+l.toString(32)+":";return n.memoizedState=s},unstable_isNewReconciler:!1},Ay={readContext:Jn,useCallback:Vp,useContext:Jn,useEffect:Ou,useImperativeHandle:Bp,useInsertionEffect:kp,useLayoutEffect:Op,useMemo:Gp,useReducer:Fu,useRef:Up,useState:function(){return Fu(Jo)},useDebugValue:zu,useDeferredValue:function(n){var s=Zn();return Hp(s,tn.memoizedState,n)},useTransition:function(){var n=Fu(Jo)[0],s=Zn().memoizedState;return[n,s]},useMutableSource:Cp,useSyncExternalStore:bp,useId:Wp,unstable_isNewReconciler:!1},Cy={readContext:Jn,useCallback:Vp,useContext:Jn,useEffect:Ou,useImperativeHandle:Bp,useInsertionEffect:kp,useLayoutEffect:Op,useMemo:Gp,useReducer:ku,useRef:Up,useState:function(){return ku(Jo)},useDebugValue:zu,useDeferredValue:function(n){var s=Zn();return tn===null?s.memoizedState=n:Hp(s,tn.memoizedState,n)},useTransition:function(){var n=ku(Jo)[0],s=Zn().memoizedState;return[n,s]},useMutableSource:Cp,useSyncExternalStore:bp,useId:Wp,unstable_isNewReconciler:!1};function li(n,s){if(n&&n.defaultProps){s=$({},s),n=n.defaultProps;for(var l in n)s[l]===void 0&&(s[l]=n[l]);return s}return s}function Bu(n,s,l,d){s=n.memoizedState,l=l(d,s),l=l==null?s:$({},s,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var fl={isMounted:function(n){return(n=n._reactInternals)?xi(n)===n:!1},enqueueSetState:function(n,s,l){n=n._reactInternals;var d=wn(),m=yr(n),_=Bi(d,m);_.payload=s,l!=null&&(_.callback=l),s=pr(n,_,m),s!==null&&(di(s,n,m,d),sl(s,n,m))},enqueueReplaceState:function(n,s,l){n=n._reactInternals;var d=wn(),m=yr(n),_=Bi(d,m);_.tag=1,_.payload=s,l!=null&&(_.callback=l),s=pr(n,_,m),s!==null&&(di(s,n,m,d),sl(s,n,m))},enqueueForceUpdate:function(n,s){n=n._reactInternals;var l=wn(),d=yr(n),m=Bi(l,d);m.tag=2,s!=null&&(m.callback=s),s=pr(n,m,d),s!==null&&(di(s,n,d,l),sl(s,n,d))}};function Yp(n,s,l,d,m,_,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(d,_,A):s.prototype&&s.prototype.isPureReactComponent?!Oo(l,d)||!Oo(m,_):!0}function $p(n,s,l){var d=!1,m=dr,_=s.contextType;return typeof _=="object"&&_!==null?_=Jn(_):(m=Dn(s)?Or:mn.current,d=s.contextTypes,_=(d=d!=null)?Cs(n,m):dr),s=new s(l,_),n.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=fl,n.stateNode=s,s._reactInternals=n,d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=_),s}function Kp(n,s,l,d){n=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,d),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,d),s.state!==n&&fl.enqueueReplaceState(s,s.state,null)}function Vu(n,s,l,d){var m=n.stateNode;m.props=l,m.state=n.memoizedState,m.refs={},Cu(n);var _=s.contextType;typeof _=="object"&&_!==null?m.context=Jn(_):(_=Dn(s)?Or:mn.current,m.context=Cs(n,_)),m.state=n.memoizedState,_=s.getDerivedStateFromProps,typeof _=="function"&&(Bu(n,s,_,l),m.state=n.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(s=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),s!==m.state&&fl.enqueueReplaceState(m,m.state,null),ol(n,l,m,d),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function Us(n,s){try{var l="",d=s;do l+=ce(d),d=d.return;while(d);var m=l}catch(_){m=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:s,stack:m,digest:null}}function Gu(n,s,l){return{value:n,source:null,stack:l??null,digest:s??null}}function Hu(n,s){try{console.error(s.value)}catch(l){setTimeout(function(){throw l})}}var by=typeof WeakMap=="function"?WeakMap:Map;function Jp(n,s,l){l=Bi(-1,l),l.tag=3,l.payload={element:null};var d=s.value;return l.callback=function(){xl||(xl=!0,rd=d),Hu(n,s)},l}function Zp(n,s,l){l=Bi(-1,l),l.tag=3;var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var m=s.value;l.payload=function(){return d(m)},l.callback=function(){Hu(n,s)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(l.callback=function(){Hu(n,s),typeof d!="function"&&(gr===null?gr=new Set([this]):gr.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})}),l}function Qp(n,s,l){var d=n.pingCache;if(d===null){d=n.pingCache=new by;var m=new Set;d.set(s,m)}else m=d.get(s),m===void 0&&(m=new Set,d.set(s,m));m.has(l)||(m.add(l),n=Gy.bind(null,n,s,l),s.then(n,n))}function em(n){do{var s;if((s=n.tag===13)&&(s=n.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return n;n=n.return}while(n!==null);return null}function tm(n,s,l,d,m){return(n.mode&1)===0?(n===s?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(s=Bi(-1,1),s.tag=2,pr(l,s,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var Ry=w.ReactCurrentOwner,In=!1;function En(n,s,l,d){s.child=n===null?Sp(s,null,l,d):Ls(s,n.child,l,d)}function nm(n,s,l,d,m){l=l.render;var _=s.ref;return Is(s,m),d=Nu(n,s,l,d,_,m),l=Uu(),n!==null&&!In?(s.updateQueue=n.updateQueue,s.flags&=-2053,n.lanes&=~m,Vi(n,s,m)):(Vt&&l&&vu(s),s.flags|=1,En(n,s,d,m),s.child)}function im(n,s,l,d,m){if(n===null){var _=l.type;return typeof _=="function"&&!dd(_)&&_.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(s.tag=15,s.type=_,rm(n,s,_,d,m)):(n=Al(l.type,null,d,s,s.mode,m),n.ref=s.ref,n.return=s,s.child=n)}if(_=n.child,(n.lanes&m)===0){var A=_.memoizedProps;if(l=l.compare,l=l!==null?l:Oo,l(A,d)&&n.ref===s.ref)return Vi(n,s,m)}return s.flags|=1,n=xr(_,d),n.ref=s.ref,n.return=s,s.child=n}function rm(n,s,l,d,m){if(n!==null){var _=n.memoizedProps;if(Oo(_,d)&&n.ref===s.ref)if(In=!1,s.pendingProps=d=_,(n.lanes&m)!==0)(n.flags&131072)!==0&&(In=!0);else return s.lanes=n.lanes,Vi(n,s,m)}return Wu(n,s,l,d,m)}function sm(n,s,l){var d=s.pendingProps,m=d.children,_=n!==null?n.memoizedState:null;if(d.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(ks,Vn),Vn|=l;else{if((l&1073741824)===0)return n=_!==null?_.baseLanes|l:l,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:n,cachePool:null,transitions:null},s.updateQueue=null,Ft(ks,Vn),Vn|=n,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=_!==null?_.baseLanes:l,Ft(ks,Vn),Vn|=d}else _!==null?(d=_.baseLanes|l,s.memoizedState=null):d=l,Ft(ks,Vn),Vn|=d;return En(n,s,m,l),s.child}function om(n,s){var l=s.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(s.flags|=512,s.flags|=2097152)}function Wu(n,s,l,d,m){var _=Dn(l)?Or:mn.current;return _=Cs(s,_),Is(s,m),l=Nu(n,s,l,d,_,m),d=Uu(),n!==null&&!In?(s.updateQueue=n.updateQueue,s.flags&=-2053,n.lanes&=~m,Vi(n,s,m)):(Vt&&d&&vu(s),s.flags|=1,En(n,s,l,m),s.child)}function am(n,s,l,d,m){if(Dn(l)){var _=!0;Ja(s)}else _=!1;if(Is(s,m),s.stateNode===null)ml(n,s),$p(s,l,d),Vu(s,l,d,m),d=!0;else if(n===null){var A=s.stateNode,O=s.memoizedProps;A.props=O;var H=A.context,se=l.contextType;typeof se=="object"&&se!==null?se=Jn(se):(se=Dn(l)?Or:mn.current,se=Cs(s,se));var Ee=l.getDerivedStateFromProps,we=typeof Ee=="function"||typeof A.getSnapshotBeforeUpdate=="function";we||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(O!==d||H!==se)&&Kp(s,A,d,se),fr=!1;var Me=s.memoizedState;A.state=Me,ol(s,d,A,m),H=s.memoizedState,O!==d||Me!==H||Ln.current||fr?(typeof Ee=="function"&&(Bu(s,l,Ee,d),H=s.memoizedState),(O=fr||Yp(s,l,O,d,Me,H,se))?(we||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(s.flags|=4194308)):(typeof A.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=d,s.memoizedState=H),A.props=d,A.state=H,A.context=se,d=O):(typeof A.componentDidMount=="function"&&(s.flags|=4194308),d=!1)}else{A=s.stateNode,Ep(n,s),O=s.memoizedProps,se=s.type===s.elementType?O:li(s.type,O),A.props=se,we=s.pendingProps,Me=A.context,H=l.contextType,typeof H=="object"&&H!==null?H=Jn(H):(H=Dn(l)?Or:mn.current,H=Cs(s,H));var Ge=l.getDerivedStateFromProps;(Ee=typeof Ge=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(O!==we||Me!==H)&&Kp(s,A,d,H),fr=!1,Me=s.memoizedState,A.state=Me,ol(s,d,A,m);var Ke=s.memoizedState;O!==we||Me!==Ke||Ln.current||fr?(typeof Ge=="function"&&(Bu(s,l,Ge,d),Ke=s.memoizedState),(se=fr||Yp(s,l,se,d,Me,Ke,H)||!1)?(Ee||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(d,Ke,H),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(d,Ke,H)),typeof A.componentDidUpdate=="function"&&(s.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof A.componentDidUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(s.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(s.flags|=1024),s.memoizedProps=d,s.memoizedState=Ke),A.props=d,A.state=Ke,A.context=H,d=se):(typeof A.componentDidUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(s.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(s.flags|=1024),d=!1)}return Xu(n,s,l,d,_,m)}function Xu(n,s,l,d,m,_){om(n,s);var A=(s.flags&128)!==0;if(!d&&!A)return m&&hp(s,l,!1),Vi(n,s,_);d=s.stateNode,Ry.current=s;var O=A&&typeof l.getDerivedStateFromError!="function"?null:d.render();return s.flags|=1,n!==null&&A?(s.child=Ls(s,n.child,null,_),s.child=Ls(s,null,O,_)):En(n,s,O,_),s.memoizedState=d.state,m&&hp(s,l,!0),s.child}function lm(n){var s=n.stateNode;s.pendingContext?up(n,s.pendingContext,s.pendingContext!==s.context):s.context&&up(n,s.context,!1),bu(n,s.containerInfo)}function cm(n,s,l,d,m){return Ps(),Su(m),s.flags|=256,En(n,s,l,d),s.child}var ju={dehydrated:null,treeContext:null,retryLane:0};function qu(n){return{baseLanes:n,cachePool:null,transitions:null}}function um(n,s,l){var d=s.pendingProps,m=Gt.current,_=!1,A=(s.flags&128)!==0,O;if((O=A)||(O=n!==null&&n.memoizedState===null?!1:(m&2)!==0),O?(_=!0,s.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Ft(Gt,m&1),n===null)return xu(s),n=s.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((s.mode&1)===0?s.lanes=1:n.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(A=d.children,n=d.fallback,_?(d=s.mode,_=s.child,A={mode:"hidden",children:A},(d&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=A):_=Cl(A,d,0,null),n=Yr(n,d,l,null),_.return=s,n.return=s,_.sibling=n,s.child=_,s.child.memoizedState=qu(l),s.memoizedState=ju,n):Yu(s,A));if(m=n.memoizedState,m!==null&&(O=m.dehydrated,O!==null))return Py(n,s,A,d,O,m,l);if(_){_=d.fallback,A=s.mode,m=n.child,O=m.sibling;var H={mode:"hidden",children:d.children};return(A&1)===0&&s.child!==m?(d=s.child,d.childLanes=0,d.pendingProps=H,s.deletions=null):(d=xr(m,H),d.subtreeFlags=m.subtreeFlags&14680064),O!==null?_=xr(O,_):(_=Yr(_,A,l,null),_.flags|=2),_.return=s,d.return=s,d.sibling=_,s.child=d,d=_,_=s.child,A=n.child.memoizedState,A=A===null?qu(l):{baseLanes:A.baseLanes|l,cachePool:null,transitions:A.transitions},_.memoizedState=A,_.childLanes=n.childLanes&~l,s.memoizedState=ju,d}return _=n.child,n=_.sibling,d=xr(_,{mode:"visible",children:d.children}),(s.mode&1)===0&&(d.lanes=l),d.return=s,d.sibling=null,n!==null&&(l=s.deletions,l===null?(s.deletions=[n],s.flags|=16):l.push(n)),s.child=d,s.memoizedState=null,d}function Yu(n,s){return s=Cl({mode:"visible",children:s},n.mode,0,null),s.return=n,n.child=s}function pl(n,s,l,d){return d!==null&&Su(d),Ls(s,n.child,null,l),n=Yu(s,s.pendingProps.children),n.flags|=2,s.memoizedState=null,n}function Py(n,s,l,d,m,_,A){if(l)return s.flags&256?(s.flags&=-257,d=Gu(Error(t(422))),pl(n,s,A,d)):s.memoizedState!==null?(s.child=n.child,s.flags|=128,null):(_=d.fallback,m=s.mode,d=Cl({mode:"visible",children:d.children},m,0,null),_=Yr(_,m,A,null),_.flags|=2,d.return=s,_.return=s,d.sibling=_,s.child=d,(s.mode&1)!==0&&Ls(s,n.child,null,A),s.child.memoizedState=qu(A),s.memoizedState=ju,_);if((s.mode&1)===0)return pl(n,s,A,null);if(m.data==="$!"){if(d=m.nextSibling&&m.nextSibling.dataset,d)var O=d.dgst;return d=O,_=Error(t(419)),d=Gu(_,d,void 0),pl(n,s,A,d)}if(O=(A&n.childLanes)!==0,In||O){if(d=an,d!==null){switch(A&-A){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(d.suspendedLanes|A))!==0?0:m,m!==0&&m!==_.retryLane&&(_.retryLane=m,zi(n,m),di(d,n,m,-1))}return ud(),d=Gu(Error(t(421))),pl(n,s,A,d)}return m.data==="$?"?(s.flags|=128,s.child=n.child,s=Hy.bind(null,n),m._reactRetry=s,null):(n=_.treeContext,Bn=cr(m.nextSibling),zn=s,Vt=!0,ai=null,n!==null&&($n[Kn++]=ki,$n[Kn++]=Oi,$n[Kn++]=zr,ki=n.id,Oi=n.overflow,zr=s),s=Yu(s,d.children),s.flags|=4096,s)}function dm(n,s,l){n.lanes|=s;var d=n.alternate;d!==null&&(d.lanes|=s),Tu(n.return,s,l)}function $u(n,s,l,d,m){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:d,tail:l,tailMode:m}:(_.isBackwards=s,_.rendering=null,_.renderingStartTime=0,_.last=d,_.tail=l,_.tailMode=m)}function hm(n,s,l){var d=s.pendingProps,m=d.revealOrder,_=d.tail;if(En(n,s,d.children,l),d=Gt.current,(d&2)!==0)d=d&1|2,s.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=s.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&dm(n,l,s);else if(n.tag===19)dm(n,l,s);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===s)break e;for(;n.sibling===null;){if(n.return===null||n.return===s)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}d&=1}if(Ft(Gt,d),(s.mode&1)===0)s.memoizedState=null;else switch(m){case"forwards":for(l=s.child,m=null;l!==null;)n=l.alternate,n!==null&&al(n)===null&&(m=l),l=l.sibling;l=m,l===null?(m=s.child,s.child=null):(m=l.sibling,l.sibling=null),$u(s,!1,m,l,_);break;case"backwards":for(l=null,m=s.child,s.child=null;m!==null;){if(n=m.alternate,n!==null&&al(n)===null){s.child=m;break}n=m.sibling,m.sibling=l,l=m,m=n}$u(s,!0,l,null,_);break;case"together":$u(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function ml(n,s){(s.mode&1)===0&&n!==null&&(n.alternate=null,s.alternate=null,s.flags|=2)}function Vi(n,s,l){if(n!==null&&(s.dependencies=n.dependencies),Wr|=s.lanes,(l&s.childLanes)===0)return null;if(n!==null&&s.child!==n.child)throw Error(t(153));if(s.child!==null){for(n=s.child,l=xr(n,n.pendingProps),s.child=l,l.return=s;n.sibling!==null;)n=n.sibling,l=l.sibling=xr(n,n.pendingProps),l.return=s;l.sibling=null}return s.child}function Ly(n,s,l){switch(s.tag){case 3:lm(s),Ps();break;case 5:Ap(s);break;case 1:Dn(s.type)&&Ja(s);break;case 4:bu(s,s.stateNode.containerInfo);break;case 10:var d=s.type._context,m=s.memoizedProps.value;Ft(il,d._currentValue),d._currentValue=m;break;case 13:if(d=s.memoizedState,d!==null)return d.dehydrated!==null?(Ft(Gt,Gt.current&1),s.flags|=128,null):(l&s.child.childLanes)!==0?um(n,s,l):(Ft(Gt,Gt.current&1),n=Vi(n,s,l),n!==null?n.sibling:null);Ft(Gt,Gt.current&1);break;case 19:if(d=(l&s.childLanes)!==0,(n.flags&128)!==0){if(d)return hm(n,s,l);s.flags|=128}if(m=s.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Ft(Gt,Gt.current),d)break;return null;case 22:case 23:return s.lanes=0,sm(n,s,l)}return Vi(n,s,l)}var fm,Ku,pm,mm;fm=function(n,s){for(var l=s.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break;for(;l.sibling===null;){if(l.return===null||l.return===s)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},Ku=function(){},pm=function(n,s,l,d){var m=n.memoizedProps;if(m!==d){n=s.stateNode,Gr(Ei.current);var _=null;switch(l){case"input":m=z(n,m),d=z(n,d),_=[];break;case"select":m=$({},m,{value:void 0}),d=$({},d,{value:void 0}),_=[];break;case"textarea":m=P(n,m),d=P(n,d),_=[];break;default:typeof m.onClick!="function"&&typeof d.onClick=="function"&&(n.onclick=Ya)}St(l,d);var A;l=null;for(se in m)if(!d.hasOwnProperty(se)&&m.hasOwnProperty(se)&&m[se]!=null)if(se==="style"){var O=m[se];for(A in O)O.hasOwnProperty(A)&&(l||(l={}),l[A]="")}else se!=="dangerouslySetInnerHTML"&&se!=="children"&&se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&se!=="autoFocus"&&(o.hasOwnProperty(se)?_||(_=[]):(_=_||[]).push(se,null));for(se in d){var H=d[se];if(O=m!=null?m[se]:void 0,d.hasOwnProperty(se)&&H!==O&&(H!=null||O!=null))if(se==="style")if(O){for(A in O)!O.hasOwnProperty(A)||H&&H.hasOwnProperty(A)||(l||(l={}),l[A]="");for(A in H)H.hasOwnProperty(A)&&O[A]!==H[A]&&(l||(l={}),l[A]=H[A])}else l||(_||(_=[]),_.push(se,l)),l=H;else se==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,O=O?O.__html:void 0,H!=null&&O!==H&&(_=_||[]).push(se,H)):se==="children"?typeof H!="string"&&typeof H!="number"||(_=_||[]).push(se,""+H):se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&(o.hasOwnProperty(se)?(H!=null&&se==="onScroll"&&Ot("scroll",n),_||O===H||(_=[])):(_=_||[]).push(se,H))}l&&(_=_||[]).push("style",l);var se=_;(s.updateQueue=se)&&(s.flags|=4)}},mm=function(n,s,l,d){l!==d&&(s.flags|=4)};function Qo(n,s){if(!Vt)switch(n.tailMode){case"hidden":s=n.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var d=null;l!==null;)l.alternate!==null&&(d=l),l=l.sibling;d===null?s||n.tail===null?n.tail=null:n.tail.sibling=null:d.sibling=null}}function vn(n){var s=n.alternate!==null&&n.alternate.child===n.child,l=0,d=0;if(s)for(var m=n.child;m!==null;)l|=m.lanes|m.childLanes,d|=m.subtreeFlags&14680064,d|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)l|=m.lanes|m.childLanes,d|=m.subtreeFlags,d|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=d,n.childLanes=l,s}function Dy(n,s,l){var d=s.pendingProps;switch(yu(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(s),null;case 1:return Dn(s.type)&&Ka(),vn(s),null;case 3:return d=s.stateNode,Ns(),zt(Ln),zt(mn),Lu(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(n===null||n.child===null)&&(tl(s)?s.flags|=4:n===null||n.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,ai!==null&&(ad(ai),ai=null))),Ku(n,s),vn(s),null;case 5:Ru(s);var m=Gr(Yo.current);if(l=s.type,n!==null&&s.stateNode!=null)pm(n,s,l,d,m),n.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!d){if(s.stateNode===null)throw Error(t(166));return vn(s),null}if(n=Gr(Ei.current),tl(s)){d=s.stateNode,l=s.type;var _=s.memoizedProps;switch(d[Mi]=s,d[Ho]=_,n=(s.mode&1)!==0,l){case"dialog":Ot("cancel",d),Ot("close",d);break;case"iframe":case"object":case"embed":Ot("load",d);break;case"video":case"audio":for(m=0;m<Bo.length;m++)Ot(Bo[m],d);break;case"source":Ot("error",d);break;case"img":case"image":case"link":Ot("error",d),Ot("load",d);break;case"details":Ot("toggle",d);break;case"input":et(d,_),Ot("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!_.multiple},Ot("invalid",d);break;case"textarea":ie(d,_),Ot("invalid",d)}St(l,_),m=null;for(var A in _)if(_.hasOwnProperty(A)){var O=_[A];A==="children"?typeof O=="string"?d.textContent!==O&&(_.suppressHydrationWarning!==!0&&qa(d.textContent,O,n),m=["children",O]):typeof O=="number"&&d.textContent!==""+O&&(_.suppressHydrationWarning!==!0&&qa(d.textContent,O,n),m=["children",""+O]):o.hasOwnProperty(A)&&O!=null&&A==="onScroll"&&Ot("scroll",d)}switch(l){case"input":ct(d),De(d,_,!0);break;case"textarea":ct(d),xe(d);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(d.onclick=Ya)}d=m,s.updateQueue=d,d!==null&&(s.flags|=4)}else{A=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ge(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof d.is=="string"?n=A.createElement(l,{is:d.is}):(n=A.createElement(l),l==="select"&&(A=n,d.multiple?A.multiple=!0:d.size&&(A.size=d.size))):n=A.createElementNS(n,l),n[Mi]=s,n[Ho]=d,fm(n,s,!1,!1),s.stateNode=n;e:{switch(A=pt(l,d),l){case"dialog":Ot("cancel",n),Ot("close",n),m=d;break;case"iframe":case"object":case"embed":Ot("load",n),m=d;break;case"video":case"audio":for(m=0;m<Bo.length;m++)Ot(Bo[m],n);m=d;break;case"source":Ot("error",n),m=d;break;case"img":case"image":case"link":Ot("error",n),Ot("load",n),m=d;break;case"details":Ot("toggle",n),m=d;break;case"input":et(n,d),m=z(n,d),Ot("invalid",n);break;case"option":m=d;break;case"select":n._wrapperState={wasMultiple:!!d.multiple},m=$({},d,{value:void 0}),Ot("invalid",n);break;case"textarea":ie(n,d),m=P(n,d),Ot("invalid",n);break;default:m=d}St(l,m),O=m;for(_ in O)if(O.hasOwnProperty(_)){var H=O[_];_==="style"?ut(n,H):_==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Xe(n,H)):_==="children"?typeof H=="string"?(l!=="textarea"||H!=="")&&vt(n,H):typeof H=="number"&&vt(n,""+H):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?H!=null&&_==="onScroll"&&Ot("scroll",n):H!=null&&C(n,_,H,A))}switch(l){case"input":ct(n),De(n,d,!1);break;case"textarea":ct(n),xe(n);break;case"option":d.value!=null&&n.setAttribute("value",""+Se(d.value));break;case"select":n.multiple=!!d.multiple,_=d.value,_!=null?D(n,!!d.multiple,_,!1):d.defaultValue!=null&&D(n,!!d.multiple,d.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=Ya)}switch(l){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return vn(s),null;case 6:if(n&&s.stateNode!=null)mm(n,s,n.memoizedProps,d);else{if(typeof d!="string"&&s.stateNode===null)throw Error(t(166));if(l=Gr(Yo.current),Gr(Ei.current),tl(s)){if(d=s.stateNode,l=s.memoizedProps,d[Mi]=s,(_=d.nodeValue!==l)&&(n=zn,n!==null))switch(n.tag){case 3:qa(d.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&qa(d.nodeValue,l,(n.mode&1)!==0)}_&&(s.flags|=4)}else d=(l.nodeType===9?l:l.ownerDocument).createTextNode(d),d[Mi]=s,s.stateNode=d}return vn(s),null;case 13:if(zt(Gt),d=s.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&Bn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)yp(),Ps(),s.flags|=98560,_=!1;else if(_=tl(s),d!==null&&d.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=s.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Mi]=s}else Ps(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;vn(s),_=!1}else ai!==null&&(ad(ai),ai=null),_=!0;if(!_)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=l,s):(d=d!==null,d!==(n!==null&&n.memoizedState!==null)&&d&&(s.child.flags|=8192,(s.mode&1)!==0&&(n===null||(Gt.current&1)!==0?nn===0&&(nn=3):ud())),s.updateQueue!==null&&(s.flags|=4),vn(s),null);case 4:return Ns(),Ku(n,s),n===null&&Vo(s.stateNode.containerInfo),vn(s),null;case 10:return wu(s.type._context),vn(s),null;case 17:return Dn(s.type)&&Ka(),vn(s),null;case 19:if(zt(Gt),_=s.memoizedState,_===null)return vn(s),null;if(d=(s.flags&128)!==0,A=_.rendering,A===null)if(d)Qo(_,!1);else{if(nn!==0||n!==null&&(n.flags&128)!==0)for(n=s.child;n!==null;){if(A=al(n),A!==null){for(s.flags|=128,Qo(_,!1),d=A.updateQueue,d!==null&&(s.updateQueue=d,s.flags|=4),s.subtreeFlags=0,d=l,l=s.child;l!==null;)_=l,n=d,_.flags&=14680066,A=_.alternate,A===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=A.childLanes,_.lanes=A.lanes,_.child=A.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=A.memoizedProps,_.memoizedState=A.memoizedState,_.updateQueue=A.updateQueue,_.type=A.type,n=A.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Ft(Gt,Gt.current&1|2),s.child}n=n.sibling}_.tail!==null&&Re()>Os&&(s.flags|=128,d=!0,Qo(_,!1),s.lanes=4194304)}else{if(!d)if(n=al(A),n!==null){if(s.flags|=128,d=!0,l=n.updateQueue,l!==null&&(s.updateQueue=l,s.flags|=4),Qo(_,!0),_.tail===null&&_.tailMode==="hidden"&&!A.alternate&&!Vt)return vn(s),null}else 2*Re()-_.renderingStartTime>Os&&l!==1073741824&&(s.flags|=128,d=!0,Qo(_,!1),s.lanes=4194304);_.isBackwards?(A.sibling=s.child,s.child=A):(l=_.last,l!==null?l.sibling=A:s.child=A,_.last=A)}return _.tail!==null?(s=_.tail,_.rendering=s,_.tail=s.sibling,_.renderingStartTime=Re(),s.sibling=null,l=Gt.current,Ft(Gt,d?l&1|2:l&1),s):(vn(s),null);case 22:case 23:return cd(),d=s.memoizedState!==null,n!==null&&n.memoizedState!==null!==d&&(s.flags|=8192),d&&(s.mode&1)!==0?(Vn&1073741824)!==0&&(vn(s),s.subtreeFlags&6&&(s.flags|=8192)):vn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function Iy(n,s){switch(yu(s),s.tag){case 1:return Dn(s.type)&&Ka(),n=s.flags,n&65536?(s.flags=n&-65537|128,s):null;case 3:return Ns(),zt(Ln),zt(mn),Lu(),n=s.flags,(n&65536)!==0&&(n&128)===0?(s.flags=n&-65537|128,s):null;case 5:return Ru(s),null;case 13:if(zt(Gt),n=s.memoizedState,n!==null&&n.dehydrated!==null){if(s.alternate===null)throw Error(t(340));Ps()}return n=s.flags,n&65536?(s.flags=n&-65537|128,s):null;case 19:return zt(Gt),null;case 4:return Ns(),null;case 10:return wu(s.type._context),null;case 22:case 23:return cd(),null;case 24:return null;default:return null}}var gl=!1,yn=!1,Ny=typeof WeakSet=="function"?WeakSet:Set,je=null;function Fs(n,s){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(d){jt(n,s,d)}else l.current=null}function Ju(n,s,l){try{l()}catch(d){jt(n,s,d)}}var gm=!1;function Uy(n,s){if(cu=Fa,n=Yf(),tu(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var d=l.getSelection&&l.getSelection();if(d&&d.rangeCount!==0){l=d.anchorNode;var m=d.anchorOffset,_=d.focusNode;d=d.focusOffset;try{l.nodeType,_.nodeType}catch{l=null;break e}var A=0,O=-1,H=-1,se=0,Ee=0,we=n,Me=null;t:for(;;){for(var Ge;we!==l||m!==0&&we.nodeType!==3||(O=A+m),we!==_||d!==0&&we.nodeType!==3||(H=A+d),we.nodeType===3&&(A+=we.nodeValue.length),(Ge=we.firstChild)!==null;)Me=we,we=Ge;for(;;){if(we===n)break t;if(Me===l&&++se===m&&(O=A),Me===_&&++Ee===d&&(H=A),(Ge=we.nextSibling)!==null)break;we=Me,Me=we.parentNode}we=Ge}l=O===-1||H===-1?null:{start:O,end:H}}else l=null}l=l||{start:0,end:0}}else l=null;for(uu={focusedElem:n,selectionRange:l},Fa=!1,je=s;je!==null;)if(s=je,n=s.child,(s.subtreeFlags&1028)!==0&&n!==null)n.return=s,je=n;else for(;je!==null;){s=je;try{var Ke=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(Ke!==null){var Qe=Ke.memoizedProps,Yt=Ke.memoizedState,te=s.stateNode,q=te.getSnapshotBeforeUpdate(s.elementType===s.type?Qe:li(s.type,Qe),Yt);te.__reactInternalSnapshotBeforeUpdate=q}break;case 3:var re=s.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Pe){jt(s,s.return,Pe)}if(n=s.sibling,n!==null){n.return=s.return,je=n;break}je=s.return}return Ke=gm,gm=!1,Ke}function ea(n,s,l){var d=s.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var m=d=d.next;do{if((m.tag&n)===n){var _=m.destroy;m.destroy=void 0,_!==void 0&&Ju(s,l,_)}m=m.next}while(m!==d)}}function vl(n,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var l=s=s.next;do{if((l.tag&n)===n){var d=l.create;l.destroy=d()}l=l.next}while(l!==s)}}function Zu(n){var s=n.ref;if(s!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof s=="function"?s(n):s.current=n}}function vm(n){var s=n.alternate;s!==null&&(n.alternate=null,vm(s)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(s=n.stateNode,s!==null&&(delete s[Mi],delete s[Ho],delete s[pu],delete s[vy],delete s[yy])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function ym(n){return n.tag===5||n.tag===3||n.tag===4}function _m(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||ym(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Qu(n,s,l){var d=n.tag;if(d===5||d===6)n=n.stateNode,s?l.nodeType===8?l.parentNode.insertBefore(n,s):l.insertBefore(n,s):(l.nodeType===8?(s=l.parentNode,s.insertBefore(n,l)):(s=l,s.appendChild(n)),l=l._reactRootContainer,l!=null||s.onclick!==null||(s.onclick=Ya));else if(d!==4&&(n=n.child,n!==null))for(Qu(n,s,l),n=n.sibling;n!==null;)Qu(n,s,l),n=n.sibling}function ed(n,s,l){var d=n.tag;if(d===5||d===6)n=n.stateNode,s?l.insertBefore(n,s):l.appendChild(n);else if(d!==4&&(n=n.child,n!==null))for(ed(n,s,l),n=n.sibling;n!==null;)ed(n,s,l),n=n.sibling}var un=null,ci=!1;function mr(n,s,l){for(l=l.child;l!==null;)xm(n,s,l),l=l.sibling}function xm(n,s,l){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(Pt,l)}catch{}switch(l.tag){case 5:yn||Fs(l,s);case 6:var d=un,m=ci;un=null,mr(n,s,l),un=d,ci=m,un!==null&&(ci?(n=un,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):un.removeChild(l.stateNode));break;case 18:un!==null&&(ci?(n=un,l=l.stateNode,n.nodeType===8?fu(n.parentNode,l):n.nodeType===1&&fu(n,l),Do(n)):fu(un,l.stateNode));break;case 4:d=un,m=ci,un=l.stateNode.containerInfo,ci=!0,mr(n,s,l),un=d,ci=m;break;case 0:case 11:case 14:case 15:if(!yn&&(d=l.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){m=d=d.next;do{var _=m,A=_.destroy;_=_.tag,A!==void 0&&((_&2)!==0||(_&4)!==0)&&Ju(l,s,A),m=m.next}while(m!==d)}mr(n,s,l);break;case 1:if(!yn&&(Fs(l,s),d=l.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=l.memoizedProps,d.state=l.memoizedState,d.componentWillUnmount()}catch(O){jt(l,s,O)}mr(n,s,l);break;case 21:mr(n,s,l);break;case 22:l.mode&1?(yn=(d=yn)||l.memoizedState!==null,mr(n,s,l),yn=d):mr(n,s,l);break;default:mr(n,s,l)}}function Sm(n){var s=n.updateQueue;if(s!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new Ny),s.forEach(function(d){var m=Wy.bind(null,n,d);l.has(d)||(l.add(d),d.then(m,m))})}}function ui(n,s){var l=s.deletions;if(l!==null)for(var d=0;d<l.length;d++){var m=l[d];try{var _=n,A=s,O=A;e:for(;O!==null;){switch(O.tag){case 5:un=O.stateNode,ci=!1;break e;case 3:un=O.stateNode.containerInfo,ci=!0;break e;case 4:un=O.stateNode.containerInfo,ci=!0;break e}O=O.return}if(un===null)throw Error(t(160));xm(_,A,m),un=null,ci=!1;var H=m.alternate;H!==null&&(H.return=null),m.return=null}catch(se){jt(m,s,se)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)Mm(s,n),s=s.sibling}function Mm(n,s){var l=n.alternate,d=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ui(s,n),Ti(n),d&4){try{ea(3,n,n.return),vl(3,n)}catch(Qe){jt(n,n.return,Qe)}try{ea(5,n,n.return)}catch(Qe){jt(n,n.return,Qe)}}break;case 1:ui(s,n),Ti(n),d&512&&l!==null&&Fs(l,l.return);break;case 5:if(ui(s,n),Ti(n),d&512&&l!==null&&Fs(l,l.return),n.flags&32){var m=n.stateNode;try{vt(m,"")}catch(Qe){jt(n,n.return,Qe)}}if(d&4&&(m=n.stateNode,m!=null)){var _=n.memoizedProps,A=l!==null?l.memoizedProps:_,O=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{O==="input"&&_.type==="radio"&&_.name!=null&&Ae(m,_),pt(O,A);var se=pt(O,_);for(A=0;A<H.length;A+=2){var Ee=H[A],we=H[A+1];Ee==="style"?ut(m,we):Ee==="dangerouslySetInnerHTML"?Xe(m,we):Ee==="children"?vt(m,we):C(m,Ee,we,se)}switch(O){case"input":We(m,_);break;case"textarea":me(m,_);break;case"select":var Me=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!_.multiple;var Ge=_.value;Ge!=null?D(m,!!_.multiple,Ge,!1):Me!==!!_.multiple&&(_.defaultValue!=null?D(m,!!_.multiple,_.defaultValue,!0):D(m,!!_.multiple,_.multiple?[]:"",!1))}m[Ho]=_}catch(Qe){jt(n,n.return,Qe)}}break;case 6:if(ui(s,n),Ti(n),d&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,_=n.memoizedProps;try{m.nodeValue=_}catch(Qe){jt(n,n.return,Qe)}}break;case 3:if(ui(s,n),Ti(n),d&4&&l!==null&&l.memoizedState.isDehydrated)try{Do(s.containerInfo)}catch(Qe){jt(n,n.return,Qe)}break;case 4:ui(s,n),Ti(n);break;case 13:ui(s,n),Ti(n),m=n.child,m.flags&8192&&(_=m.memoizedState!==null,m.stateNode.isHidden=_,!_||m.alternate!==null&&m.alternate.memoizedState!==null||(id=Re())),d&4&&Sm(n);break;case 22:if(Ee=l!==null&&l.memoizedState!==null,n.mode&1?(yn=(se=yn)||Ee,ui(s,n),yn=se):ui(s,n),Ti(n),d&8192){if(se=n.memoizedState!==null,(n.stateNode.isHidden=se)&&!Ee&&(n.mode&1)!==0)for(je=n,Ee=n.child;Ee!==null;){for(we=je=Ee;je!==null;){switch(Me=je,Ge=Me.child,Me.tag){case 0:case 11:case 14:case 15:ea(4,Me,Me.return);break;case 1:Fs(Me,Me.return);var Ke=Me.stateNode;if(typeof Ke.componentWillUnmount=="function"){d=Me,l=Me.return;try{s=d,Ke.props=s.memoizedProps,Ke.state=s.memoizedState,Ke.componentWillUnmount()}catch(Qe){jt(d,l,Qe)}}break;case 5:Fs(Me,Me.return);break;case 22:if(Me.memoizedState!==null){Tm(we);continue}}Ge!==null?(Ge.return=Me,je=Ge):Tm(we)}Ee=Ee.sibling}e:for(Ee=null,we=n;;){if(we.tag===5){if(Ee===null){Ee=we;try{m=we.stateNode,se?(_=m.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(O=we.stateNode,H=we.memoizedProps.style,A=H!=null&&H.hasOwnProperty("display")?H.display:null,O.style.display=lt("display",A))}catch(Qe){jt(n,n.return,Qe)}}}else if(we.tag===6){if(Ee===null)try{we.stateNode.nodeValue=se?"":we.memoizedProps}catch(Qe){jt(n,n.return,Qe)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;Ee===we&&(Ee=null),we=we.return}Ee===we&&(Ee=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:ui(s,n),Ti(n),d&4&&Sm(n);break;case 21:break;default:ui(s,n),Ti(n)}}function Ti(n){var s=n.flags;if(s&2){try{e:{for(var l=n.return;l!==null;){if(ym(l)){var d=l;break e}l=l.return}throw Error(t(160))}switch(d.tag){case 5:var m=d.stateNode;d.flags&32&&(vt(m,""),d.flags&=-33);var _=_m(n);ed(n,_,m);break;case 3:case 4:var A=d.stateNode.containerInfo,O=_m(n);Qu(n,O,A);break;default:throw Error(t(161))}}catch(H){jt(n,n.return,H)}n.flags&=-3}s&4096&&(n.flags&=-4097)}function Fy(n,s,l){je=n,Em(n)}function Em(n,s,l){for(var d=(n.mode&1)!==0;je!==null;){var m=je,_=m.child;if(m.tag===22&&d){var A=m.memoizedState!==null||gl;if(!A){var O=m.alternate,H=O!==null&&O.memoizedState!==null||yn;O=gl;var se=yn;if(gl=A,(yn=H)&&!se)for(je=m;je!==null;)A=je,H=A.child,A.tag===22&&A.memoizedState!==null?Am(m):H!==null?(H.return=A,je=H):Am(m);for(;_!==null;)je=_,Em(_),_=_.sibling;je=m,gl=O,yn=se}wm(n)}else(m.subtreeFlags&8772)!==0&&_!==null?(_.return=m,je=_):wm(n)}}function wm(n){for(;je!==null;){var s=je;if((s.flags&8772)!==0){var l=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:yn||vl(5,s);break;case 1:var d=s.stateNode;if(s.flags&4&&!yn)if(l===null)d.componentDidMount();else{var m=s.elementType===s.type?l.memoizedProps:li(s.type,l.memoizedProps);d.componentDidUpdate(m,l.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var _=s.updateQueue;_!==null&&Tp(s,_,d);break;case 3:var A=s.updateQueue;if(A!==null){if(l=null,s.child!==null)switch(s.child.tag){case 5:l=s.child.stateNode;break;case 1:l=s.child.stateNode}Tp(s,A,l)}break;case 5:var O=s.stateNode;if(l===null&&s.flags&4){l=O;var H=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&l.focus();break;case"img":H.src&&(l.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var se=s.alternate;if(se!==null){var Ee=se.memoizedState;if(Ee!==null){var we=Ee.dehydrated;we!==null&&Do(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}yn||s.flags&512&&Zu(s)}catch(Me){jt(s,s.return,Me)}}if(s===n){je=null;break}if(l=s.sibling,l!==null){l.return=s.return,je=l;break}je=s.return}}function Tm(n){for(;je!==null;){var s=je;if(s===n){je=null;break}var l=s.sibling;if(l!==null){l.return=s.return,je=l;break}je=s.return}}function Am(n){for(;je!==null;){var s=je;try{switch(s.tag){case 0:case 11:case 15:var l=s.return;try{vl(4,s)}catch(H){jt(s,l,H)}break;case 1:var d=s.stateNode;if(typeof d.componentDidMount=="function"){var m=s.return;try{d.componentDidMount()}catch(H){jt(s,m,H)}}var _=s.return;try{Zu(s)}catch(H){jt(s,_,H)}break;case 5:var A=s.return;try{Zu(s)}catch(H){jt(s,A,H)}}}catch(H){jt(s,s.return,H)}if(s===n){je=null;break}var O=s.sibling;if(O!==null){O.return=s.return,je=O;break}je=s.return}}var ky=Math.ceil,yl=w.ReactCurrentDispatcher,td=w.ReactCurrentOwner,Qn=w.ReactCurrentBatchConfig,At=0,an=null,$t=null,dn=0,Vn=0,ks=ur(0),nn=0,ta=null,Wr=0,_l=0,nd=0,na=null,Nn=null,id=0,Os=1/0,Gi=null,xl=!1,rd=null,gr=null,Sl=!1,vr=null,Ml=0,ia=0,sd=null,El=-1,wl=0;function wn(){return(At&6)!==0?Re():El!==-1?El:El=Re()}function yr(n){return(n.mode&1)===0?1:(At&2)!==0&&dn!==0?dn&-dn:xy.transition!==null?(wl===0&&(wl=Mn()),wl):(n=Dt,n!==0||(n=window.event,n=n===void 0?16:bf(n.type)),n)}function di(n,s,l,d){if(50<ia)throw ia=0,sd=null,Error(t(185));Pn(n,l,d),((At&2)===0||n!==an)&&(n===an&&((At&2)===0&&(_l|=l),nn===4&&_r(n,dn)),Un(n,d),l===1&&At===0&&(s.mode&1)===0&&(Os=Re()+500,Za&&hr()))}function Un(n,s){var l=n.callbackNode;qn(n,s);var d=Si(n,n===an?dn:0);if(d===0)l!==null&&le(l),n.callbackNode=null,n.callbackPriority=0;else if(s=d&-d,n.callbackPriority!==s){if(l!=null&&le(l),s===1)n.tag===0?_y(bm.bind(null,n)):fp(bm.bind(null,n)),my(function(){(At&6)===0&&hr()}),l=null;else{switch(xf(d)){case 1:l=Ze;break;case 4:l=dt;break;case 16:l=ft;break;case 536870912:l=wt;break;default:l=ft}l=Fm(l,Cm.bind(null,n))}n.callbackPriority=s,n.callbackNode=l}}function Cm(n,s){if(El=-1,wl=0,(At&6)!==0)throw Error(t(327));var l=n.callbackNode;if(zs()&&n.callbackNode!==l)return null;var d=Si(n,n===an?dn:0);if(d===0)return null;if((d&30)!==0||(d&n.expiredLanes)!==0||s)s=Tl(n,d);else{s=d;var m=At;At|=2;var _=Pm();(an!==n||dn!==s)&&(Gi=null,Os=Re()+500,jr(n,s));do try{By();break}catch(O){Rm(n,O)}while(!0);Eu(),yl.current=_,At=m,$t!==null?s=0:(an=null,dn=0,s=nn)}if(s!==0){if(s===2&&(m=Ni(n),m!==0&&(d=m,s=od(n,m))),s===1)throw l=ta,jr(n,0),_r(n,d),Un(n,Re()),l;if(s===6)_r(n,d);else{if(m=n.current.alternate,(d&30)===0&&!Oy(m)&&(s=Tl(n,d),s===2&&(_=Ni(n),_!==0&&(d=_,s=od(n,_))),s===1))throw l=ta,jr(n,0),_r(n,d),Un(n,Re()),l;switch(n.finishedWork=m,n.finishedLanes=d,s){case 0:case 1:throw Error(t(345));case 2:qr(n,Nn,Gi);break;case 3:if(_r(n,d),(d&130023424)===d&&(s=id+500-Re(),10<s)){if(Si(n,0)!==0)break;if(m=n.suspendedLanes,(m&d)!==d){wn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=hu(qr.bind(null,n,Nn,Gi),s);break}qr(n,Nn,Gi);break;case 4:if(_r(n,d),(d&4194240)===d)break;for(s=n.eventTimes,m=-1;0<d;){var A=31-yt(d);_=1<<A,A=s[A],A>m&&(m=A),d&=~_}if(d=m,d=Re()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*ky(d/1960))-d,10<d){n.timeoutHandle=hu(qr.bind(null,n,Nn,Gi),d);break}qr(n,Nn,Gi);break;case 5:qr(n,Nn,Gi);break;default:throw Error(t(329))}}}return Un(n,Re()),n.callbackNode===l?Cm.bind(null,n):null}function od(n,s){var l=na;return n.current.memoizedState.isDehydrated&&(jr(n,s).flags|=256),n=Tl(n,s),n!==2&&(s=Nn,Nn=l,s!==null&&ad(s)),n}function ad(n){Nn===null?Nn=n:Nn.push.apply(Nn,n)}function Oy(n){for(var s=n;;){if(s.flags&16384){var l=s.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var d=0;d<l.length;d++){var m=l[d],_=m.getSnapshot;m=m.value;try{if(!oi(_(),m))return!1}catch{return!1}}}if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;else{if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function _r(n,s){for(s&=~nd,s&=~_l,n.suspendedLanes|=s,n.pingedLanes&=~s,n=n.expirationTimes;0<s;){var l=31-yt(s),d=1<<l;n[l]=-1,s&=~d}}function bm(n){if((At&6)!==0)throw Error(t(327));zs();var s=Si(n,0);if((s&1)===0)return Un(n,Re()),null;var l=Tl(n,s);if(n.tag!==0&&l===2){var d=Ni(n);d!==0&&(s=d,l=od(n,d))}if(l===1)throw l=ta,jr(n,0),_r(n,s),Un(n,Re()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=s,qr(n,Nn,Gi),Un(n,Re()),null}function ld(n,s){var l=At;At|=1;try{return n(s)}finally{At=l,At===0&&(Os=Re()+500,Za&&hr())}}function Xr(n){vr!==null&&vr.tag===0&&(At&6)===0&&zs();var s=At;At|=1;var l=Qn.transition,d=Dt;try{if(Qn.transition=null,Dt=1,n)return n()}finally{Dt=d,Qn.transition=l,At=s,(At&6)===0&&hr()}}function cd(){Vn=ks.current,zt(ks)}function jr(n,s){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,py(l)),$t!==null)for(l=$t.return;l!==null;){var d=l;switch(yu(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&Ka();break;case 3:Ns(),zt(Ln),zt(mn),Lu();break;case 5:Ru(d);break;case 4:Ns();break;case 13:zt(Gt);break;case 19:zt(Gt);break;case 10:wu(d.type._context);break;case 22:case 23:cd()}l=l.return}if(an=n,$t=n=xr(n.current,null),dn=Vn=s,nn=0,ta=null,nd=_l=Wr=0,Nn=na=null,Vr!==null){for(s=0;s<Vr.length;s++)if(l=Vr[s],d=l.interleaved,d!==null){l.interleaved=null;var m=d.next,_=l.pending;if(_!==null){var A=_.next;_.next=m,d.next=A}l.pending=d}Vr=null}return n}function Rm(n,s){do{var l=$t;try{if(Eu(),ll.current=hl,cl){for(var d=Ht.memoizedState;d!==null;){var m=d.queue;m!==null&&(m.pending=null),d=d.next}cl=!1}if(Hr=0,on=tn=Ht=null,$o=!1,Ko=0,td.current=null,l===null||l.return===null){nn=1,ta=s,$t=null;break}e:{var _=n,A=l.return,O=l,H=s;if(s=dn,O.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var se=H,Ee=O,we=Ee.tag;if((Ee.mode&1)===0&&(we===0||we===11||we===15)){var Me=Ee.alternate;Me?(Ee.updateQueue=Me.updateQueue,Ee.memoizedState=Me.memoizedState,Ee.lanes=Me.lanes):(Ee.updateQueue=null,Ee.memoizedState=null)}var Ge=em(A);if(Ge!==null){Ge.flags&=-257,tm(Ge,A,O,_,s),Ge.mode&1&&Qp(_,se,s),s=Ge,H=se;var Ke=s.updateQueue;if(Ke===null){var Qe=new Set;Qe.add(H),s.updateQueue=Qe}else Ke.add(H);break e}else{if((s&1)===0){Qp(_,se,s),ud();break e}H=Error(t(426))}}else if(Vt&&O.mode&1){var Yt=em(A);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),tm(Yt,A,O,_,s),Su(Us(H,O));break e}}_=H=Us(H,O),nn!==4&&(nn=2),na===null?na=[_]:na.push(_),_=A;do{switch(_.tag){case 3:_.flags|=65536,s&=-s,_.lanes|=s;var te=Jp(_,H,s);wp(_,te);break e;case 1:O=H;var q=_.type,re=_.stateNode;if((_.flags&128)===0&&(typeof q.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(gr===null||!gr.has(re)))){_.flags|=65536,s&=-s,_.lanes|=s;var Pe=Zp(_,O,s);wp(_,Pe);break e}}_=_.return}while(_!==null)}Dm(l)}catch(it){s=it,$t===l&&l!==null&&($t=l=l.return);continue}break}while(!0)}function Pm(){var n=yl.current;return yl.current=hl,n===null?hl:n}function ud(){(nn===0||nn===3||nn===2)&&(nn=4),an===null||(Wr&268435455)===0&&(_l&268435455)===0||_r(an,dn)}function Tl(n,s){var l=At;At|=2;var d=Pm();(an!==n||dn!==s)&&(Gi=null,jr(n,s));do try{zy();break}catch(m){Rm(n,m)}while(!0);if(Eu(),At=l,yl.current=d,$t!==null)throw Error(t(261));return an=null,dn=0,nn}function zy(){for(;$t!==null;)Lm($t)}function By(){for(;$t!==null&&!Z();)Lm($t)}function Lm(n){var s=Um(n.alternate,n,Vn);n.memoizedProps=n.pendingProps,s===null?Dm(n):$t=s,td.current=null}function Dm(n){var s=n;do{var l=s.alternate;if(n=s.return,(s.flags&32768)===0){if(l=Dy(l,s,Vn),l!==null){$t=l;return}}else{if(l=Iy(l,s),l!==null){l.flags&=32767,$t=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{nn=6,$t=null;return}}if(s=s.sibling,s!==null){$t=s;return}$t=s=n}while(s!==null);nn===0&&(nn=5)}function qr(n,s,l){var d=Dt,m=Qn.transition;try{Qn.transition=null,Dt=1,Vy(n,s,l,d)}finally{Qn.transition=m,Dt=d}return null}function Vy(n,s,l,d){do zs();while(vr!==null);if((At&6)!==0)throw Error(t(327));l=n.finishedWork;var m=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=l.lanes|l.childLanes;if(Ia(n,_),n===an&&($t=an=null,dn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Sl||(Sl=!0,Fm(ft,function(){return zs(),null})),_=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||_){_=Qn.transition,Qn.transition=null;var A=Dt;Dt=1;var O=At;At|=4,td.current=null,Uy(n,l),Mm(l,n),ay(uu),Fa=!!cu,uu=cu=null,n.current=l,Fy(l),Le(),At=O,Dt=A,Qn.transition=_}else n.current=l;if(Sl&&(Sl=!1,vr=n,Ml=m),_=n.pendingLanes,_===0&&(gr=null),fn(l.stateNode),Un(n,Re()),s!==null)for(d=n.onRecoverableError,l=0;l<s.length;l++)m=s[l],d(m.value,{componentStack:m.stack,digest:m.digest});if(xl)throw xl=!1,n=rd,rd=null,n;return(Ml&1)!==0&&n.tag!==0&&zs(),_=n.pendingLanes,(_&1)!==0?n===sd?ia++:(ia=0,sd=n):ia=0,hr(),null}function zs(){if(vr!==null){var n=xf(Ml),s=Qn.transition,l=Dt;try{if(Qn.transition=null,Dt=16>n?16:n,vr===null)var d=!1;else{if(n=vr,vr=null,Ml=0,(At&6)!==0)throw Error(t(331));var m=At;for(At|=4,je=n.current;je!==null;){var _=je,A=_.child;if((je.flags&16)!==0){var O=_.deletions;if(O!==null){for(var H=0;H<O.length;H++){var se=O[H];for(je=se;je!==null;){var Ee=je;switch(Ee.tag){case 0:case 11:case 15:ea(8,Ee,_)}var we=Ee.child;if(we!==null)we.return=Ee,je=we;else for(;je!==null;){Ee=je;var Me=Ee.sibling,Ge=Ee.return;if(vm(Ee),Ee===se){je=null;break}if(Me!==null){Me.return=Ge,je=Me;break}je=Ge}}}var Ke=_.alternate;if(Ke!==null){var Qe=Ke.child;if(Qe!==null){Ke.child=null;do{var Yt=Qe.sibling;Qe.sibling=null,Qe=Yt}while(Qe!==null)}}je=_}}if((_.subtreeFlags&2064)!==0&&A!==null)A.return=_,je=A;else e:for(;je!==null;){if(_=je,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:ea(9,_,_.return)}var te=_.sibling;if(te!==null){te.return=_.return,je=te;break e}je=_.return}}var q=n.current;for(je=q;je!==null;){A=je;var re=A.child;if((A.subtreeFlags&2064)!==0&&re!==null)re.return=A,je=re;else e:for(A=q;je!==null;){if(O=je,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:vl(9,O)}}catch(it){jt(O,O.return,it)}if(O===A){je=null;break e}var Pe=O.sibling;if(Pe!==null){Pe.return=O.return,je=Pe;break e}je=O.return}}if(At=m,hr(),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(Pt,n)}catch{}d=!0}return d}finally{Dt=l,Qn.transition=s}}return!1}function Im(n,s,l){s=Us(l,s),s=Jp(n,s,1),n=pr(n,s,1),s=wn(),n!==null&&(Pn(n,1,s),Un(n,s))}function jt(n,s,l){if(n.tag===3)Im(n,n,l);else for(;s!==null;){if(s.tag===3){Im(s,n,l);break}else if(s.tag===1){var d=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(gr===null||!gr.has(d))){n=Us(l,n),n=Zp(s,n,1),s=pr(s,n,1),n=wn(),s!==null&&(Pn(s,1,n),Un(s,n));break}}s=s.return}}function Gy(n,s,l){var d=n.pingCache;d!==null&&d.delete(s),s=wn(),n.pingedLanes|=n.suspendedLanes&l,an===n&&(dn&l)===l&&(nn===4||nn===3&&(dn&130023424)===dn&&500>Re()-id?jr(n,0):nd|=l),Un(n,s)}function Nm(n,s){s===0&&((n.mode&1)===0?s=1:(s=si,si<<=1,(si&130023424)===0&&(si=4194304)));var l=wn();n=zi(n,s),n!==null&&(Pn(n,s,l),Un(n,l))}function Hy(n){var s=n.memoizedState,l=0;s!==null&&(l=s.retryLane),Nm(n,l)}function Wy(n,s){var l=0;switch(n.tag){case 13:var d=n.stateNode,m=n.memoizedState;m!==null&&(l=m.retryLane);break;case 19:d=n.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(s),Nm(n,l)}var Um;Um=function(n,s,l){if(n!==null)if(n.memoizedProps!==s.pendingProps||Ln.current)In=!0;else{if((n.lanes&l)===0&&(s.flags&128)===0)return In=!1,Ly(n,s,l);In=(n.flags&131072)!==0}else In=!1,Vt&&(s.flags&1048576)!==0&&pp(s,el,s.index);switch(s.lanes=0,s.tag){case 2:var d=s.type;ml(n,s),n=s.pendingProps;var m=Cs(s,mn.current);Is(s,l),m=Nu(null,s,d,n,m,l);var _=Uu();return s.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Dn(d)?(_=!0,Ja(s)):_=!1,s.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,Cu(s),m.updater=fl,s.stateNode=m,m._reactInternals=s,Vu(s,d,n,l),s=Xu(null,s,d,!0,_,l)):(s.tag=0,Vt&&_&&vu(s),En(null,s,m,l),s=s.child),s;case 16:d=s.elementType;e:{switch(ml(n,s),n=s.pendingProps,m=d._init,d=m(d._payload),s.type=d,m=s.tag=jy(d),n=li(d,n),m){case 0:s=Wu(null,s,d,n,l);break e;case 1:s=am(null,s,d,n,l);break e;case 11:s=nm(null,s,d,n,l);break e;case 14:s=im(null,s,d,li(d.type,n),l);break e}throw Error(t(306,d,""))}return s;case 0:return d=s.type,m=s.pendingProps,m=s.elementType===d?m:li(d,m),Wu(n,s,d,m,l);case 1:return d=s.type,m=s.pendingProps,m=s.elementType===d?m:li(d,m),am(n,s,d,m,l);case 3:e:{if(lm(s),n===null)throw Error(t(387));d=s.pendingProps,_=s.memoizedState,m=_.element,Ep(n,s),ol(s,d,null,l);var A=s.memoizedState;if(d=A.element,_.isDehydrated)if(_={element:d,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},s.updateQueue.baseState=_,s.memoizedState=_,s.flags&256){m=Us(Error(t(423)),s),s=cm(n,s,d,l,m);break e}else if(d!==m){m=Us(Error(t(424)),s),s=cm(n,s,d,l,m);break e}else for(Bn=cr(s.stateNode.containerInfo.firstChild),zn=s,Vt=!0,ai=null,l=Sp(s,null,d,l),s.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Ps(),d===m){s=Vi(n,s,l);break e}En(n,s,d,l)}s=s.child}return s;case 5:return Ap(s),n===null&&xu(s),d=s.type,m=s.pendingProps,_=n!==null?n.memoizedProps:null,A=m.children,du(d,m)?A=null:_!==null&&du(d,_)&&(s.flags|=32),om(n,s),En(n,s,A,l),s.child;case 6:return n===null&&xu(s),null;case 13:return um(n,s,l);case 4:return bu(s,s.stateNode.containerInfo),d=s.pendingProps,n===null?s.child=Ls(s,null,d,l):En(n,s,d,l),s.child;case 11:return d=s.type,m=s.pendingProps,m=s.elementType===d?m:li(d,m),nm(n,s,d,m,l);case 7:return En(n,s,s.pendingProps,l),s.child;case 8:return En(n,s,s.pendingProps.children,l),s.child;case 12:return En(n,s,s.pendingProps.children,l),s.child;case 10:e:{if(d=s.type._context,m=s.pendingProps,_=s.memoizedProps,A=m.value,Ft(il,d._currentValue),d._currentValue=A,_!==null)if(oi(_.value,A)){if(_.children===m.children&&!Ln.current){s=Vi(n,s,l);break e}}else for(_=s.child,_!==null&&(_.return=s);_!==null;){var O=_.dependencies;if(O!==null){A=_.child;for(var H=O.firstContext;H!==null;){if(H.context===d){if(_.tag===1){H=Bi(-1,l&-l),H.tag=2;var se=_.updateQueue;if(se!==null){se=se.shared;var Ee=se.pending;Ee===null?H.next=H:(H.next=Ee.next,Ee.next=H),se.pending=H}}_.lanes|=l,H=_.alternate,H!==null&&(H.lanes|=l),Tu(_.return,l,s),O.lanes|=l;break}H=H.next}}else if(_.tag===10)A=_.type===s.type?null:_.child;else if(_.tag===18){if(A=_.return,A===null)throw Error(t(341));A.lanes|=l,O=A.alternate,O!==null&&(O.lanes|=l),Tu(A,l,s),A=_.sibling}else A=_.child;if(A!==null)A.return=_;else for(A=_;A!==null;){if(A===s){A=null;break}if(_=A.sibling,_!==null){_.return=A.return,A=_;break}A=A.return}_=A}En(n,s,m.children,l),s=s.child}return s;case 9:return m=s.type,d=s.pendingProps.children,Is(s,l),m=Jn(m),d=d(m),s.flags|=1,En(n,s,d,l),s.child;case 14:return d=s.type,m=li(d,s.pendingProps),m=li(d.type,m),im(n,s,d,m,l);case 15:return rm(n,s,s.type,s.pendingProps,l);case 17:return d=s.type,m=s.pendingProps,m=s.elementType===d?m:li(d,m),ml(n,s),s.tag=1,Dn(d)?(n=!0,Ja(s)):n=!1,Is(s,l),$p(s,d,m),Vu(s,d,m,l),Xu(null,s,d,!0,n,l);case 19:return hm(n,s,l);case 22:return sm(n,s,l)}throw Error(t(156,s.tag))};function Fm(n,s){return oe(n,s)}function Xy(n,s,l,d){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(n,s,l,d){return new Xy(n,s,l,d)}function dd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function jy(n){if(typeof n=="function")return dd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Y)return 11;if(n===he)return 14}return 2}function xr(n,s){var l=n.alternate;return l===null?(l=ei(n.tag,s,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=s,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,s=n.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Al(n,s,l,d,m,_){var A=2;if(d=n,typeof n=="function")dd(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case N:return Yr(l.children,m,_,s);case k:A=8,m|=8;break;case R:return n=ei(12,l,s,m|2),n.elementType=R,n.lanes=_,n;case j:return n=ei(13,l,s,m),n.elementType=j,n.lanes=_,n;case ne:return n=ei(19,l,s,m),n.elementType=ne,n.lanes=_,n;case de:return Cl(l,m,_,s);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case T:A=10;break e;case U:A=9;break e;case Y:A=11;break e;case he:A=14;break e;case ae:A=16,d=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return s=ei(A,l,s,m),s.elementType=n,s.type=d,s.lanes=_,s}function Yr(n,s,l,d){return n=ei(7,n,d,s),n.lanes=l,n}function Cl(n,s,l,d){return n=ei(22,n,d,s),n.elementType=de,n.lanes=l,n.stateNode={isHidden:!1},n}function hd(n,s,l){return n=ei(6,n,null,s),n.lanes=l,n}function fd(n,s,l){return s=ei(4,n.children!==null?n.children:[],n.key,s),s.lanes=l,s.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},s}function qy(n,s,l,d,m){this.tag=s,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Yn(0),this.expirationTimes=Yn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Yn(0),this.identifierPrefix=d,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function pd(n,s,l,d,m,_,A,O,H){return n=new qy(n,s,l,O,H),s===1?(s=1,_===!0&&(s|=8)):s=0,_=ei(3,null,null,s),n.current=_,_.stateNode=n,_.memoizedState={element:d,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cu(_),n}function Yy(n,s,l){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:d==null?null:""+d,children:n,containerInfo:s,implementation:l}}function km(n){if(!n)return dr;n=n._reactInternals;e:{if(xi(n)!==n||n.tag!==1)throw Error(t(170));var s=n;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Dn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(Dn(l))return dp(n,l,s)}return s}function Om(n,s,l,d,m,_,A,O,H){return n=pd(l,d,!0,n,m,_,A,O,H),n.context=km(null),l=n.current,d=wn(),m=yr(l),_=Bi(d,m),_.callback=s??null,pr(l,_,m),n.current.lanes=m,Pn(n,m,d),Un(n,d),n}function bl(n,s,l,d){var m=s.current,_=wn(),A=yr(m);return l=km(l),s.context===null?s.context=l:s.pendingContext=l,s=Bi(_,A),s.payload={element:n},d=d===void 0?null:d,d!==null&&(s.callback=d),n=pr(m,s,A),n!==null&&(di(n,m,A,_),sl(n,m,A)),A}function Rl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function zm(n,s){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<s?l:s}}function md(n,s){zm(n,s),(n=n.alternate)&&zm(n,s)}function $y(){return null}var Bm=typeof reportError=="function"?reportError:function(n){console.error(n)};function gd(n){this._internalRoot=n}Pl.prototype.render=gd.prototype.render=function(n){var s=this._internalRoot;if(s===null)throw Error(t(409));bl(n,s,null,null)},Pl.prototype.unmount=gd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var s=n.containerInfo;Xr(function(){bl(null,n,null,null)}),s[Ui]=null}};function Pl(n){this._internalRoot=n}Pl.prototype.unstable_scheduleHydration=function(n){if(n){var s=Ef();n={blockedOn:null,target:n,priority:s};for(var l=0;l<or.length&&s!==0&&s<or[l].priority;l++);or.splice(l,0,n),l===0&&Af(n)}};function vd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Ll(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Vm(){}function Ky(n,s,l,d,m){if(m){if(typeof d=="function"){var _=d;d=function(){var se=Rl(A);_.call(se)}}var A=Om(s,d,n,0,null,!1,!1,"",Vm);return n._reactRootContainer=A,n[Ui]=A.current,Vo(n.nodeType===8?n.parentNode:n),Xr(),A}for(;m=n.lastChild;)n.removeChild(m);if(typeof d=="function"){var O=d;d=function(){var se=Rl(H);O.call(se)}}var H=pd(n,0,!1,null,null,!1,!1,"",Vm);return n._reactRootContainer=H,n[Ui]=H.current,Vo(n.nodeType===8?n.parentNode:n),Xr(function(){bl(s,H,l,d)}),H}function Dl(n,s,l,d,m){var _=l._reactRootContainer;if(_){var A=_;if(typeof m=="function"){var O=m;m=function(){var H=Rl(A);O.call(H)}}bl(s,A,n,m)}else A=Ky(l,s,n,m,d);return Rl(A)}Sf=function(n){switch(n.tag){case 3:var s=n.stateNode;if(s.current.memoizedState.isDehydrated){var l=en(s.pendingLanes);l!==0&&(Vc(s,l|1),Un(s,Re()),(At&6)===0&&(Os=Re()+500,hr()))}break;case 13:Xr(function(){var d=zi(n,1);if(d!==null){var m=wn();di(d,n,1,m)}}),md(n,1)}},Gc=function(n){if(n.tag===13){var s=zi(n,134217728);if(s!==null){var l=wn();di(s,n,134217728,l)}md(n,134217728)}},Mf=function(n){if(n.tag===13){var s=yr(n),l=zi(n,s);if(l!==null){var d=wn();di(l,n,s,d)}md(n,s)}},Ef=function(){return Dt},wf=function(n,s){var l=Dt;try{return Dt=n,s()}finally{Dt=l}},Ue=function(n,s,l){switch(s){case"input":if(We(n,l),s=l.name,l.type==="radio"&&s!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<l.length;s++){var d=l[s];if(d!==n&&d.form===n.form){var m=$a(d);if(!m)throw Error(t(90));_e(d),We(d,m)}}}break;case"textarea":me(n,l);break;case"select":s=l.value,s!=null&&D(n,!!l.multiple,s,!1)}},kt=ld,Qt=Xr;var Jy={usingClientEntryPoint:!1,Events:[Wo,Ts,$a,Oe,mt,ld]},ra={findFiberByHostInstance:kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Zy={bundleType:ra.bundleType,version:ra.version,rendererPackageName:ra.rendererPackageName,rendererConfig:ra.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=L(n),n===null?null:n.stateNode},findFiberByHostInstance:ra.findFiberByHostInstance||$y,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Il.isDisabled&&Il.supportsFiber)try{Pt=Il.inject(Zy),Et=Il}catch{}}return Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jy,Fn.createPortal=function(n,s){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vd(s))throw Error(t(200));return Yy(n,s,null,l)},Fn.createRoot=function(n,s){if(!vd(n))throw Error(t(299));var l=!1,d="",m=Bm;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(m=s.onRecoverableError)),s=pd(n,1,!1,null,null,l,!1,d,m),n[Ui]=s.current,Vo(n.nodeType===8?n.parentNode:n),new gd(s)},Fn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var s=n._reactInternals;if(s===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=L(s),n=n===null?null:n.stateNode,n},Fn.flushSync=function(n){return Xr(n)},Fn.hydrate=function(n,s,l){if(!Ll(s))throw Error(t(200));return Dl(null,n,s,!0,l)},Fn.hydrateRoot=function(n,s,l){if(!vd(n))throw Error(t(405));var d=l!=null&&l.hydratedSources||null,m=!1,_="",A=Bm;if(l!=null&&(l.unstable_strictMode===!0&&(m=!0),l.identifierPrefix!==void 0&&(_=l.identifierPrefix),l.onRecoverableError!==void 0&&(A=l.onRecoverableError)),s=Om(s,null,n,1,l??null,m,!1,_,A),n[Ui]=s.current,Vo(n),d)for(n=0;n<d.length;n++)l=d[n],m=l._getVersion,m=m(l._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[l,m]:s.mutableSourceEagerHydrationData.push(l,m);return new Pl(s)},Fn.render=function(n,s,l){if(!Ll(s))throw Error(t(200));return Dl(null,n,s,!1,l)},Fn.unmountComponentAtNode=function(n){if(!Ll(n))throw Error(t(40));return n._reactRootContainer?(Xr(function(){Dl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ui]=null})}),!0):!1},Fn.unstable_batchedUpdates=ld,Fn.unstable_renderSubtreeIntoContainer=function(n,s,l,d){if(!Ll(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Dl(n,s,l,!1,d)},Fn.version="18.3.1-next-f1338f8080-20240426",Fn}var $m;function l_(){if($m)return xd.exports;$m=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(e){console.error(e)}}return i(),xd.exports=a_(),xd.exports}var Km;function c_(){if(Km)return Nl;Km=1;var i=l_();return Nl.createRoot=i.createRoot,Nl.hydrateRoot=i.hydrateRoot,Nl}var u_=c_();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ef="170",d_=0,Jm=1,h_=2,w0=1,f_=2,Yi=3,Ir=0,Cn=1,Ci=2,Lr=0,co=1,Zm=2,Qm=3,eg=4,p_=5,is=100,m_=101,g_=102,v_=103,y_=104,__=200,x_=201,S_=202,M_=203,ah=204,lh=205,E_=206,w_=207,T_=208,A_=209,C_=210,b_=211,R_=212,P_=213,L_=214,ch=0,uh=1,dh=2,mo=3,hh=4,fh=5,ph=6,mh=7,T0=0,D_=1,I_=2,Dr=0,N_=1,U_=2,F_=3,k_=4,O_=5,z_=6,B_=7,A0=300,go=301,vo=302,gh=303,vh=304,Ic=306,yh=1e3,os=1001,_h=1002,jn=1003,V_=1004,Ul=1005,Ri=1006,Ed=1007,as=1008,Qi=1009,C0=1010,b0=1011,Ma=1012,tf=1013,cs=1014,Pi=1015,ba=1016,nf=1017,rf=1018,yo=1020,R0=35902,P0=1021,L0=1022,yi=1023,D0=1024,I0=1025,uo=1026,_o=1027,sf=1028,of=1029,N0=1030,af=1031,lf=1033,_c=33776,xc=33777,Sc=33778,Mc=33779,xh=35840,Sh=35841,Mh=35842,Eh=35843,wh=36196,Th=37492,Ah=37496,Ch=37808,bh=37809,Rh=37810,Ph=37811,Lh=37812,Dh=37813,Ih=37814,Nh=37815,Uh=37816,Fh=37817,kh=37818,Oh=37819,zh=37820,Bh=37821,Ec=36492,Vh=36494,Gh=36495,U0=36283,Hh=36284,Wh=36285,Xh=36286,G_=3200,H_=3201,F0=0,W_=1,br="",ni="srgb",Eo="srgb-linear",Nc="linear",It="srgb",Bs=7680,tg=519,X_=512,j_=513,q_=514,k0=515,Y_=516,$_=517,K_=518,J_=519,ng=35044,Z_=35048,ig="300 es",Ki=2e3,bc=2001;class wo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let a=0,c=o.length;a<c;a++)o[a].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rg=1234567;const va=Math.PI/180,Ea=180/Math.PI;function ps(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]).toLowerCase()}function hn(i,e,t){return Math.max(e,Math.min(t,i))}function cf(i,e){return(i%e+e)%e}function Q_(i,e,t,r,o){return r+(i-e)*(o-r)/(t-e)}function ex(i,e,t){return i!==e?(t-i)/(e-i):0}function ya(i,e,t){return(1-t)*i+t*e}function tx(i,e,t,r){return ya(i,e,1-Math.exp(-t*r))}function nx(i,e=1){return e-Math.abs(cf(i,e*2)-e)}function ix(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ox(i,e){return i+Math.random()*(e-i)}function ax(i){return i*(.5-Math.random())}function lx(i){i!==void 0&&(rg=i);let e=rg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cx(i){return i*va}function ux(i){return i*Ea}function dx(i){return(i&i-1)===0&&i!==0}function hx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function px(i,e,t,r,o){const a=Math.cos,c=Math.sin,u=a(t/2),h=c(t/2),f=a((e+r)/2),p=c((e+r)/2),v=a((e-r)/2),g=c((e-r)/2),y=a((r-e)/2),M=c((r-e)/2);switch(o){case"XYX":i.set(u*p,h*v,h*g,u*f);break;case"YZY":i.set(h*g,u*p,h*v,u*f);break;case"ZXZ":i.set(h*v,h*g,u*p,u*f);break;case"XZX":i.set(u*p,h*M,h*y,u*f);break;case"YXY":i.set(h*y,u*p,h*M,u*f);break;case"ZYZ":i.set(h*M,h*y,u*p,u*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function oo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $e={DEG2RAD:va,RAD2DEG:Ea,generateUUID:ps,clamp:hn,euclideanModulo:cf,mapLinear:Q_,inverseLerp:ex,lerp:ya,damp:tx,pingpong:nx,smoothstep:ix,smootherstep:rx,randInt:sx,randFloat:ox,randFloatSpread:ax,seededRandom:lx,degToRad:cx,radToDeg:ux,isPowerOfTwo:dx,ceilPowerOfTwo:hx,floorPowerOfTwo:fx,setQuaternionFromProperEuler:px,normalize:Tn,denormalize:oo};class ke{constructor(e=0,t=0){ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(hn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),a=this.x-e.x,c=this.y-e.y;return this.x=a*r-c*o+e.x,this.y=a*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _t{constructor(e,t,r,o,a,c,u,h,f){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,c,u,h,f)}set(e,t,r,o,a,c,u,h,f){const p=this.elements;return p[0]=e,p[1]=o,p[2]=u,p[3]=t,p[4]=a,p[5]=h,p[6]=r,p[7]=c,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,a=this.elements,c=r[0],u=r[3],h=r[6],f=r[1],p=r[4],v=r[7],g=r[2],y=r[5],M=r[8],E=o[0],S=o[3],x=o[6],b=o[1],C=o[4],w=o[7],G=o[2],I=o[5],N=o[8];return a[0]=c*E+u*b+h*G,a[3]=c*S+u*C+h*I,a[6]=c*x+u*w+h*N,a[1]=f*E+p*b+v*G,a[4]=f*S+p*C+v*I,a[7]=f*x+p*w+v*N,a[2]=g*E+y*b+M*G,a[5]=g*S+y*C+M*I,a[8]=g*x+y*w+M*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],u=e[5],h=e[6],f=e[7],p=e[8];return t*c*p-t*u*f-r*a*p+r*u*h+o*a*f-o*c*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],u=e[5],h=e[6],f=e[7],p=e[8],v=p*c-u*f,g=u*h-p*a,y=f*a-c*h,M=t*v+r*g+o*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=v*E,e[1]=(o*f-p*r)*E,e[2]=(u*r-o*c)*E,e[3]=g*E,e[4]=(p*t-o*h)*E,e[5]=(o*a-u*t)*E,e[6]=y*E,e[7]=(r*h-f*t)*E,e[8]=(c*t-r*a)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,a,c,u){const h=Math.cos(a),f=Math.sin(a);return this.set(r*h,r*f,-r*(h*c+f*u)+c+e,-o*f,o*h,-o*(-f*c+h*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(wd.makeScale(e,t)),this}rotate(e){return this.premultiply(wd.makeRotation(-e)),this}translate(e,t){return this.premultiply(wd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wd=new _t;function O0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mx(){const i=Rc("canvas");return i.style.display="block",i}const sg={};function pa(i){i in sg||(sg[i]=!0,console.warn(i))}function gx(i,e,t){return new Promise(function(r,o){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:r()}}setTimeout(a,t)})}function vx(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yx(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ct={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(i.r=ho(i.r),i.g=ho(i.g),i.b=ho(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===br?Nc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ho(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const og=[.64,.33,.3,.6,.15,.06],ag=[.2126,.7152,.0722],lg=[.3127,.329],cg=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ug=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[Eo]:{primaries:og,whitePoint:lg,transfer:Nc,toXYZ:cg,fromXYZ:ug,luminanceCoefficients:ag,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:og,whitePoint:lg,transfer:It,toXYZ:cg,fromXYZ:ug,luminanceCoefficients:ag,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}});let Vs;class _x{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=Rc("canvas")),Vs.width=e.width,Vs.height=e.height;const r=Vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),a=o.data;for(let c=0;c<a.length;c++)a[c]=Zi(a[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Zi(t[r]/255)*255):t[r]=Zi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xx=0;class z0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?a.push(Td(o[c].image)):a.push(Td(o[c]))}else a=Td(o);r.url=a}return t||(e.images[this.uuid]=r),r}}function Td(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_x.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sx=0;class bn extends wo{constructor(e=bn.DEFAULT_IMAGE,t=bn.DEFAULT_MAPPING,r=os,o=os,a=Ri,c=as,u=yi,h=Qi,f=bn.DEFAULT_ANISOTROPY,p=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=ps(),this.name="",this.source=new z0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=a,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=h,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==A0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yh:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case _h:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yh:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case _h:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=A0;bn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,r=0,o=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,a=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*a,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*a,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*a,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,a;const h=e.elements,f=h[0],p=h[4],v=h[8],g=h[1],y=h[5],M=h[9],E=h[2],S=h[6],x=h[10];if(Math.abs(p-g)<.01&&Math.abs(v-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(p+g)<.1&&Math.abs(v+E)<.1&&Math.abs(M+S)<.1&&Math.abs(f+y+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(f+1)/2,w=(y+1)/2,G=(x+1)/2,I=(p+g)/4,N=(v+E)/4,k=(M+S)/4;return C>w&&C>G?C<.01?(r=0,o=.707106781,a=.707106781):(r=Math.sqrt(C),o=I/r,a=N/r):w>G?w<.01?(r=.707106781,o=0,a=.707106781):(o=Math.sqrt(w),r=I/o,a=k/o):G<.01?(r=.707106781,o=.707106781,a=0):(a=Math.sqrt(G),r=N/a,o=k/a),this.set(r,o,a,t),this}let b=Math.sqrt((S-M)*(S-M)+(v-E)*(v-E)+(g-p)*(g-p));return Math.abs(b)<.001&&(b=1),this.x=(S-M)/b,this.y=(v-E)/b,this.z=(g-p)/b,this.w=Math.acos((f+y+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mx extends wo{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const a=new bn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);a.flipY=!1,a.generateMipmaps=r.generateMipmaps,a.internalFormat=r.internalFormat,this.textures=[];const c=r.count;for(let u=0;u<c;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new z0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends Mx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class B0 extends bn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=jn,this.minFilter=jn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ex extends bn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=jn,this.minFilter=jn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nr{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,a,c,u){let h=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];const g=a[c+0],y=a[c+1],M=a[c+2],E=a[c+3];if(u===0){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(u===1){e[t+0]=g,e[t+1]=y,e[t+2]=M,e[t+3]=E;return}if(v!==E||h!==g||f!==y||p!==M){let S=1-u;const x=h*g+f*y+p*M+v*E,b=x>=0?1:-1,C=1-x*x;if(C>Number.EPSILON){const G=Math.sqrt(C),I=Math.atan2(G,x*b);S=Math.sin(S*I)/G,u=Math.sin(u*I)/G}const w=u*b;if(h=h*S+g*w,f=f*S+y*w,p=p*S+M*w,v=v*S+E*w,S===1-u){const G=1/Math.sqrt(h*h+f*f+p*p+v*v);h*=G,f*=G,p*=G,v*=G}}e[t]=h,e[t+1]=f,e[t+2]=p,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,a,c){const u=r[o],h=r[o+1],f=r[o+2],p=r[o+3],v=a[c],g=a[c+1],y=a[c+2],M=a[c+3];return e[t]=u*M+p*v+h*y-f*g,e[t+1]=h*M+p*g+f*v-u*y,e[t+2]=f*M+p*y+u*g-h*v,e[t+3]=p*M-u*v-h*g-f*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,a=e._z,c=e._order,u=Math.cos,h=Math.sin,f=u(r/2),p=u(o/2),v=u(a/2),g=h(r/2),y=h(o/2),M=h(a/2);switch(c){case"XYZ":this._x=g*p*v+f*y*M,this._y=f*y*v-g*p*M,this._z=f*p*M+g*y*v,this._w=f*p*v-g*y*M;break;case"YXZ":this._x=g*p*v+f*y*M,this._y=f*y*v-g*p*M,this._z=f*p*M-g*y*v,this._w=f*p*v+g*y*M;break;case"ZXY":this._x=g*p*v-f*y*M,this._y=f*y*v+g*p*M,this._z=f*p*M+g*y*v,this._w=f*p*v-g*y*M;break;case"ZYX":this._x=g*p*v-f*y*M,this._y=f*y*v+g*p*M,this._z=f*p*M-g*y*v,this._w=f*p*v+g*y*M;break;case"YZX":this._x=g*p*v+f*y*M,this._y=f*y*v+g*p*M,this._z=f*p*M-g*y*v,this._w=f*p*v-g*y*M;break;case"XZY":this._x=g*p*v-f*y*M,this._y=f*y*v-g*p*M,this._z=f*p*M+g*y*v,this._w=f*p*v+g*y*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],a=t[8],c=t[1],u=t[5],h=t[9],f=t[2],p=t[6],v=t[10],g=r+u+v;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(p-h)*y,this._y=(a-f)*y,this._z=(c-o)*y}else if(r>u&&r>v){const y=2*Math.sqrt(1+r-u-v);this._w=(p-h)/y,this._x=.25*y,this._y=(o+c)/y,this._z=(a+f)/y}else if(u>v){const y=2*Math.sqrt(1+u-r-v);this._w=(a-f)/y,this._x=(o+c)/y,this._y=.25*y,this._z=(h+p)/y}else{const y=2*Math.sqrt(1+v-r-u);this._w=(c-o)/y,this._x=(a+f)/y,this._y=(h+p)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,a=e._z,c=e._w,u=t._x,h=t._y,f=t._z,p=t._w;return this._x=r*p+c*u+o*f-a*h,this._y=o*p+c*h+a*u-r*f,this._z=a*p+c*f+r*h-o*u,this._w=c*p-r*u-o*h-a*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,a=this._z,c=this._w;let u=c*e._w+r*e._x+o*e._y+a*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=r,this._y=o,this._z=a,this;const h=1-u*u;if(h<=Number.EPSILON){const y=1-t;return this._w=y*c+t*this._w,this._x=y*r+t*this._x,this._y=y*o+t*this._y,this._z=y*a+t*this._z,this.normalize(),this}const f=Math.sqrt(h),p=Math.atan2(f,u),v=Math.sin((1-t)*p)/f,g=Math.sin(t*p)/f;return this._w=c*v+this._w*g,this._x=r*v+this._x*g,this._y=o*v+this._y*g,this._z=a*v+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,r=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*o,this.y=a[1]*t+a[4]*r+a[7]*o,this.z=a[2]*t+a[5]*r+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,a=e.elements,c=1/(a[3]*t+a[7]*r+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*o+a[12])*c,this.y=(a[1]*t+a[5]*r+a[9]*o+a[13])*c,this.z=(a[2]*t+a[6]*r+a[10]*o+a[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,a=e.x,c=e.y,u=e.z,h=e.w,f=2*(c*o-u*r),p=2*(u*t-a*o),v=2*(a*r-c*t);return this.x=t+h*f+c*v-u*p,this.y=r+h*p+u*f-a*v,this.z=o+h*v+a*p-c*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*o,this.y=a[1]*t+a[5]*r+a[9]*o,this.z=a[2]*t+a[6]*r+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,a=e.z,c=t.x,u=t.y,h=t.z;return this.x=o*h-a*u,this.y=a*c-r*h,this.z=r*u-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(hn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ad=new V,dg=new Nr;class ms{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=a.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,hi):hi.fromBufferAttribute(a,c),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Fl.copy(r.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}const o=e.children;for(let a=0,c=o.length;a<c;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),kl.subVectors(this.max,oa),Gs.subVectors(e.a,oa),Hs.subVectors(e.b,oa),Ws.subVectors(e.c,oa),Mr.subVectors(Hs,Gs),Er.subVectors(Ws,Hs),$r.subVectors(Gs,Ws);let t=[0,-Mr.z,Mr.y,0,-Er.z,Er.y,0,-$r.z,$r.y,Mr.z,0,-Mr.x,Er.z,0,-Er.x,$r.z,0,-$r.x,-Mr.y,Mr.x,0,-Er.y,Er.x,0,-$r.y,$r.x,0];return!Cd(t,Gs,Hs,Ws,kl)||(t=[1,0,0,0,1,0,0,0,1],!Cd(t,Gs,Hs,Ws,kl))?!1:(Ol.crossVectors(Mr,Er),t=[Ol.x,Ol.y,Ol.z],Cd(t,Gs,Hs,Ws,kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hi=[new V,new V,new V,new V,new V,new V,new V,new V],hi=new V,Fl=new ms,Gs=new V,Hs=new V,Ws=new V,Mr=new V,Er=new V,$r=new V,oa=new V,kl=new V,Ol=new V,Kr=new V;function Cd(i,e,t,r,o){for(let a=0,c=i.length-3;a<=c;a+=3){Kr.fromArray(i,a);const u=o.x*Math.abs(Kr.x)+o.y*Math.abs(Kr.y)+o.z*Math.abs(Kr.z),h=e.dot(Kr),f=t.dot(Kr),p=r.dot(Kr);if(Math.max(-Math.max(h,f,p),Math.min(h,f,p))>u)return!1}return!0}const wx=new ms,aa=new V,bd=new V;class To{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):wx.setFromPoints(e).getCenter(r);let o=0;for(let a=0,c=e.length;a<c;a++)o=Math.max(o,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);const t=aa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(aa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(bd)),this.expandByPoint(aa.copy(e.center).sub(bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wi=new V,Rd=new V,zl=new V,wr=new V,Pd=new V,Bl=new V,Ld=new V;class V0{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Rd.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(Rd);const a=e.distanceTo(t)*.5,c=-this.direction.dot(zl),u=wr.dot(this.direction),h=-wr.dot(zl),f=wr.lengthSq(),p=Math.abs(1-c*c);let v,g,y,M;if(p>0)if(v=c*h-u,g=c*u-h,M=a*p,v>=0)if(g>=-M)if(g<=M){const E=1/p;v*=E,g*=E,y=v*(v+c*g+2*u)+g*(c*v+g+2*h)+f}else g=a,v=Math.max(0,-(c*g+u)),y=-v*v+g*(g+2*h)+f;else g=-a,v=Math.max(0,-(c*g+u)),y=-v*v+g*(g+2*h)+f;else g<=-M?(v=Math.max(0,-(-c*a+u)),g=v>0?-a:Math.min(Math.max(-a,-h),a),y=-v*v+g*(g+2*h)+f):g<=M?(v=0,g=Math.min(Math.max(-a,-h),a),y=g*(g+2*h)+f):(v=Math.max(0,-(c*a+u)),g=v>0?a:Math.min(Math.max(-a,-h),a),y=-v*v+g*(g+2*h)+f);else g=c>0?-a:a,v=Math.max(0,-(c*g+u)),y=-v*v+g*(g+2*h)+f;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Rd).addScaledVector(zl,g),y}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);const r=Wi.dot(this.direction),o=Wi.dot(Wi)-r*r,a=e.radius*e.radius;if(o>a)return null;const c=Math.sqrt(a-o),u=r-c,h=r+c;return h<0?null:u<0?this.at(h,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,a,c,u,h;const f=1/this.direction.x,p=1/this.direction.y,v=1/this.direction.z,g=this.origin;return f>=0?(r=(e.min.x-g.x)*f,o=(e.max.x-g.x)*f):(r=(e.max.x-g.x)*f,o=(e.min.x-g.x)*f),p>=0?(a=(e.min.y-g.y)*p,c=(e.max.y-g.y)*p):(a=(e.max.y-g.y)*p,c=(e.min.y-g.y)*p),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),v>=0?(u=(e.min.z-g.z)*v,h=(e.max.z-g.z)*v):(u=(e.max.z-g.z)*v,h=(e.min.z-g.z)*v),r>h||u>o)||((u>r||r!==r)&&(r=u),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,r,o,a){Pd.subVectors(t,e),Bl.subVectors(r,e),Ld.crossVectors(Pd,Bl);let c=this.direction.dot(Ld),u;if(c>0){if(o)return null;u=1}else if(c<0)u=-1,c=-c;else return null;wr.subVectors(this.origin,e);const h=u*this.direction.dot(Bl.crossVectors(wr,Bl));if(h<0)return null;const f=u*this.direction.dot(Pd.cross(wr));if(f<0||h+f>c)return null;const p=-u*wr.dot(Ld);return p<0?null:this.at(p/c,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(e,t,r,o,a,c,u,h,f,p,v,g,y,M,E,S){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,c,u,h,f,p,v,g,y,M,E,S)}set(e,t,r,o,a,c,u,h,f,p,v,g,y,M,E,S){const x=this.elements;return x[0]=e,x[4]=t,x[8]=r,x[12]=o,x[1]=a,x[5]=c,x[9]=u,x[13]=h,x[2]=f,x[6]=p,x[10]=v,x[14]=g,x[3]=y,x[7]=M,x[11]=E,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Xs.setFromMatrixColumn(e,0).length(),a=1/Xs.setFromMatrixColumn(e,1).length(),c=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*a,t[5]=r[5]*a,t[6]=r[6]*a,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,a=e.z,c=Math.cos(r),u=Math.sin(r),h=Math.cos(o),f=Math.sin(o),p=Math.cos(a),v=Math.sin(a);if(e.order==="XYZ"){const g=c*p,y=c*v,M=u*p,E=u*v;t[0]=h*p,t[4]=-h*v,t[8]=f,t[1]=y+M*f,t[5]=g-E*f,t[9]=-u*h,t[2]=E-g*f,t[6]=M+y*f,t[10]=c*h}else if(e.order==="YXZ"){const g=h*p,y=h*v,M=f*p,E=f*v;t[0]=g+E*u,t[4]=M*u-y,t[8]=c*f,t[1]=c*v,t[5]=c*p,t[9]=-u,t[2]=y*u-M,t[6]=E+g*u,t[10]=c*h}else if(e.order==="ZXY"){const g=h*p,y=h*v,M=f*p,E=f*v;t[0]=g-E*u,t[4]=-c*v,t[8]=M+y*u,t[1]=y+M*u,t[5]=c*p,t[9]=E-g*u,t[2]=-c*f,t[6]=u,t[10]=c*h}else if(e.order==="ZYX"){const g=c*p,y=c*v,M=u*p,E=u*v;t[0]=h*p,t[4]=M*f-y,t[8]=g*f+E,t[1]=h*v,t[5]=E*f+g,t[9]=y*f-M,t[2]=-f,t[6]=u*h,t[10]=c*h}else if(e.order==="YZX"){const g=c*h,y=c*f,M=u*h,E=u*f;t[0]=h*p,t[4]=E-g*v,t[8]=M*v+y,t[1]=v,t[5]=c*p,t[9]=-u*p,t[2]=-f*p,t[6]=y*v+M,t[10]=g-E*v}else if(e.order==="XZY"){const g=c*h,y=c*f,M=u*h,E=u*f;t[0]=h*p,t[4]=-v,t[8]=f*p,t[1]=g*v+E,t[5]=c*p,t[9]=y*v-M,t[2]=M*v-y,t[6]=u*p,t[10]=E*v+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tx,e,Ax)}lookAt(e,t,r){const o=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Tr.crossVectors(r,Gn),Tr.lengthSq()===0&&(Math.abs(r.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Tr.crossVectors(r,Gn)),Tr.normalize(),Vl.crossVectors(Gn,Tr),o[0]=Tr.x,o[4]=Vl.x,o[8]=Gn.x,o[1]=Tr.y,o[5]=Vl.y,o[9]=Gn.y,o[2]=Tr.z,o[6]=Vl.z,o[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,a=this.elements,c=r[0],u=r[4],h=r[8],f=r[12],p=r[1],v=r[5],g=r[9],y=r[13],M=r[2],E=r[6],S=r[10],x=r[14],b=r[3],C=r[7],w=r[11],G=r[15],I=o[0],N=o[4],k=o[8],R=o[12],T=o[1],U=o[5],Y=o[9],j=o[13],ne=o[2],he=o[6],ae=o[10],de=o[14],W=o[3],X=o[7],$=o[11],F=o[15];return a[0]=c*I+u*T+h*ne+f*W,a[4]=c*N+u*U+h*he+f*X,a[8]=c*k+u*Y+h*ae+f*$,a[12]=c*R+u*j+h*de+f*F,a[1]=p*I+v*T+g*ne+y*W,a[5]=p*N+v*U+g*he+y*X,a[9]=p*k+v*Y+g*ae+y*$,a[13]=p*R+v*j+g*de+y*F,a[2]=M*I+E*T+S*ne+x*W,a[6]=M*N+E*U+S*he+x*X,a[10]=M*k+E*Y+S*ae+x*$,a[14]=M*R+E*j+S*de+x*F,a[3]=b*I+C*T+w*ne+G*W,a[7]=b*N+C*U+w*he+G*X,a[11]=b*k+C*Y+w*ae+G*$,a[15]=b*R+C*j+w*de+G*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],a=e[12],c=e[1],u=e[5],h=e[9],f=e[13],p=e[2],v=e[6],g=e[10],y=e[14],M=e[3],E=e[7],S=e[11],x=e[15];return M*(+a*h*v-o*f*v-a*u*g+r*f*g+o*u*y-r*h*y)+E*(+t*h*y-t*f*g+a*c*g-o*c*y+o*f*p-a*h*p)+S*(+t*f*v-t*u*y-a*c*v+r*c*y+a*u*p-r*f*p)+x*(-o*u*p-t*h*v+t*u*g+o*c*v-r*c*g+r*h*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],u=e[5],h=e[6],f=e[7],p=e[8],v=e[9],g=e[10],y=e[11],M=e[12],E=e[13],S=e[14],x=e[15],b=v*S*f-E*g*f+E*h*y-u*S*y-v*h*x+u*g*x,C=M*g*f-p*S*f-M*h*y+c*S*y+p*h*x-c*g*x,w=p*E*f-M*v*f+M*u*y-c*E*y-p*u*x+c*v*x,G=M*v*h-p*E*h-M*u*g+c*E*g+p*u*S-c*v*S,I=t*b+r*C+o*w+a*G;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/I;return e[0]=b*N,e[1]=(E*g*a-v*S*a-E*o*y+r*S*y+v*o*x-r*g*x)*N,e[2]=(u*S*a-E*h*a+E*o*f-r*S*f-u*o*x+r*h*x)*N,e[3]=(v*h*a-u*g*a-v*o*f+r*g*f+u*o*y-r*h*y)*N,e[4]=C*N,e[5]=(p*S*a-M*g*a+M*o*y-t*S*y-p*o*x+t*g*x)*N,e[6]=(M*h*a-c*S*a-M*o*f+t*S*f+c*o*x-t*h*x)*N,e[7]=(c*g*a-p*h*a+p*o*f-t*g*f-c*o*y+t*h*y)*N,e[8]=w*N,e[9]=(M*v*a-p*E*a-M*r*y+t*E*y+p*r*x-t*v*x)*N,e[10]=(c*E*a-M*u*a+M*r*f-t*E*f-c*r*x+t*u*x)*N,e[11]=(p*u*a-c*v*a-p*r*f+t*v*f+c*r*y-t*u*y)*N,e[12]=G*N,e[13]=(p*E*o-M*v*o+M*r*g-t*E*g-p*r*S+t*v*S)*N,e[14]=(M*u*o-c*E*o-M*r*h+t*E*h+c*r*S-t*u*S)*N,e[15]=(c*v*o-p*u*o+p*r*h-t*v*h-c*r*g+t*u*g)*N,this}scale(e){const t=this.elements,r=e.x,o=e.y,a=e.z;return t[0]*=r,t[4]*=o,t[8]*=a,t[1]*=r,t[5]*=o,t[9]*=a,t[2]*=r,t[6]*=o,t[10]*=a,t[3]*=r,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),a=1-r,c=e.x,u=e.y,h=e.z,f=a*c,p=a*u;return this.set(f*c+r,f*u-o*h,f*h+o*u,0,f*u+o*h,p*u+r,p*h-o*c,0,f*h-o*u,p*h+o*c,a*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,a,c){return this.set(1,r,a,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,a=t._x,c=t._y,u=t._z,h=t._w,f=a+a,p=c+c,v=u+u,g=a*f,y=a*p,M=a*v,E=c*p,S=c*v,x=u*v,b=h*f,C=h*p,w=h*v,G=r.x,I=r.y,N=r.z;return o[0]=(1-(E+x))*G,o[1]=(y+w)*G,o[2]=(M-C)*G,o[3]=0,o[4]=(y-w)*I,o[5]=(1-(g+x))*I,o[6]=(S+b)*I,o[7]=0,o[8]=(M+C)*N,o[9]=(S-b)*N,o[10]=(1-(g+E))*N,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let a=Xs.set(o[0],o[1],o[2]).length();const c=Xs.set(o[4],o[5],o[6]).length(),u=Xs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(a=-a),e.x=o[12],e.y=o[13],e.z=o[14],fi.copy(this);const f=1/a,p=1/c,v=1/u;return fi.elements[0]*=f,fi.elements[1]*=f,fi.elements[2]*=f,fi.elements[4]*=p,fi.elements[5]*=p,fi.elements[6]*=p,fi.elements[8]*=v,fi.elements[9]*=v,fi.elements[10]*=v,t.setFromRotationMatrix(fi),r.x=a,r.y=c,r.z=u,this}makePerspective(e,t,r,o,a,c,u=Ki){const h=this.elements,f=2*a/(t-e),p=2*a/(r-o),v=(t+e)/(t-e),g=(r+o)/(r-o);let y,M;if(u===Ki)y=-(c+a)/(c-a),M=-2*c*a/(c-a);else if(u===bc)y=-c/(c-a),M=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=f,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=p,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,a,c,u=Ki){const h=this.elements,f=1/(t-e),p=1/(r-o),v=1/(c-a),g=(t+e)*f,y=(r+o)*p;let M,E;if(u===Ki)M=(c+a)*v,E=-2*v;else if(u===bc)M=a*v,E=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*f,h[4]=0,h[8]=0,h[12]=-g,h[1]=0,h[5]=2*p,h[9]=0,h[13]=-y,h[2]=0,h[6]=0,h[10]=E,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Xs=new V,fi=new Nt,Tx=new V(0,0,0),Ax=new V(1,1,1),Tr=new V,Vl=new V,Gn=new V,hg=new Nt,fg=new Nr;class _i{constructor(e=0,t=0,r=0,o=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,a=o[0],c=o[4],u=o[8],h=o[1],f=o[5],p=o[9],v=o[2],g=o[6],y=o[10];switch(t){case"XYZ":this._y=Math.asin(hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,y),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,y),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-v,a),this._z=0);break;case"ZXY":this._x=Math.asin(hn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-hn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-v,a)):(this._x=0,this._y=Math.atan2(u,y));break;case"XZY":this._z=Math.asin(-hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return hg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hg,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fg.setFromEuler(this),this.setFromQuaternion(fg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class G0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cx=0;const pg=new V,js=new Nr,Xi=new Nt,Gl=new V,la=new V,bx=new V,Rx=new Nr,mg=new V(1,0,0),gg=new V(0,1,0),vg=new V(0,0,1),yg={type:"added"},Px={type:"removed"},qs={type:"childadded",child:null},Dd={type:"childremoved",child:null};class Zt extends wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new V,t=new _i,r=new Nr,o=new V(1,1,1);function a(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(a),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Nt},normalMatrix:{value:new _t}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new G0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(mg,e)}rotateY(e){return this.rotateOnAxis(gg,e)}rotateZ(e){return this.rotateOnAxis(vg,e)}translateOnAxis(e,t){return pg.copy(e).applyQuaternion(this.quaternion),this.position.add(pg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mg,e)}translateY(e){return this.translateOnAxis(gg,e)}translateZ(e){return this.translateOnAxis(vg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Gl.copy(e):Gl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(la,Gl,this.up):Xi.lookAt(Gl,la,this.up),this.quaternion.setFromRotationMatrix(Xi),o&&(Xi.extractRotation(o.matrixWorld),js.setFromRotationMatrix(Xi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yg),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Px),Dd.child=e,this.dispatchEvent(Dd),Dd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yg),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,bx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,Rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function a(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let f=0,p=h.length;f<p;f++){const v=h[f];a(e.shapes,v)}else a(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,f=this.material.length;h<f;h++)u.push(a(e.materials,this.material[h]));o.material=u}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];o.animations.push(a(e.animations,h))}}if(t){const u=c(e.geometries),h=c(e.materials),f=c(e.textures),p=c(e.images),v=c(e.shapes),g=c(e.skeletons),y=c(e.animations),M=c(e.nodes);u.length>0&&(r.geometries=u),h.length>0&&(r.materials=h),f.length>0&&(r.textures=f),p.length>0&&(r.images=p),v.length>0&&(r.shapes=v),g.length>0&&(r.skeletons=g),y.length>0&&(r.animations=y),M.length>0&&(r.nodes=M)}return r.object=o,r;function c(u){const h=[];for(const f in u){const p=u[f];delete p.metadata,h.push(p)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}Zt.DEFAULT_UP=new V(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new V,ji=new V,Id=new V,qi=new V,Ys=new V,$s=new V,_g=new V,Nd=new V,Ud=new V,Fd=new V,kd=new qt,Od=new qt,zd=new qt;class gi{constructor(e=new V,t=new V,r=new V){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),pi.subVectors(e,t),o.cross(pi);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,r,o,a){pi.subVectors(o,t),ji.subVectors(r,t),Id.subVectors(e,t);const c=pi.dot(pi),u=pi.dot(ji),h=pi.dot(Id),f=ji.dot(ji),p=ji.dot(Id),v=c*f-u*u;if(v===0)return a.set(0,0,0),null;const g=1/v,y=(f*h-u*p)*g,M=(c*p-u*h)*g;return a.set(1-y-M,M,y)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,r,o,a,c,u,h){return this.getBarycoord(e,t,r,o,qi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,qi.x),h.addScaledVector(c,qi.y),h.addScaledVector(u,qi.z),h)}static getInterpolatedAttribute(e,t,r,o,a,c){return kd.setScalar(0),Od.setScalar(0),zd.setScalar(0),kd.fromBufferAttribute(e,t),Od.fromBufferAttribute(e,r),zd.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(kd,a.x),c.addScaledVector(Od,a.y),c.addScaledVector(zd,a.z),c}static isFrontFacing(e,t,r,o){return pi.subVectors(r,t),ji.subVectors(e,t),pi.cross(ji).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),pi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,a){return gi.getInterpolation(e,this.a,this.b,this.c,t,r,o,a)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,a=this.c;let c,u;Ys.subVectors(o,r),$s.subVectors(a,r),Nd.subVectors(e,r);const h=Ys.dot(Nd),f=$s.dot(Nd);if(h<=0&&f<=0)return t.copy(r);Ud.subVectors(e,o);const p=Ys.dot(Ud),v=$s.dot(Ud);if(p>=0&&v<=p)return t.copy(o);const g=h*v-p*f;if(g<=0&&h>=0&&p<=0)return c=h/(h-p),t.copy(r).addScaledVector(Ys,c);Fd.subVectors(e,a);const y=Ys.dot(Fd),M=$s.dot(Fd);if(M>=0&&y<=M)return t.copy(a);const E=y*f-h*M;if(E<=0&&f>=0&&M<=0)return u=f/(f-M),t.copy(r).addScaledVector($s,u);const S=p*M-y*v;if(S<=0&&v-p>=0&&y-M>=0)return _g.subVectors(a,o),u=(v-p)/(v-p+(y-M)),t.copy(o).addScaledVector(_g,u);const x=1/(S+E+g);return c=E*x,u=g*x,t.copy(r).addScaledVector(Ys,c).addScaledVector($s,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const H0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},Hl={h:0,s:0,l:0};function Bd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class gt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Ct.workingColorSpace){if(e=cf(e,1),t=hn(t,0,1),r=hn(r,0,1),t===0)this.r=this.g=this.b=r;else{const a=r<=.5?r*(1+t):r+t-r*t,c=2*r-a;this.r=Bd(c,a,e+1/3),this.g=Bd(c,a,e),this.b=Bd(c,a,e-1/3)}return Ct.toWorkingColorSpace(this,o),this}setStyle(e,t=ni){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=o[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const r=H0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return Ct.fromWorkingColorSpace(xn.copy(this),e),Math.round(hn(xn.r*255,0,255))*65536+Math.round(hn(xn.g*255,0,255))*256+Math.round(hn(xn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(xn.copy(this),t);const r=xn.r,o=xn.g,a=xn.b,c=Math.max(r,o,a),u=Math.min(r,o,a);let h,f;const p=(u+c)/2;if(u===c)h=0,f=0;else{const v=c-u;switch(f=p<=.5?v/(c+u):v/(2-c-u),c){case r:h=(o-a)/v+(o<a?6:0);break;case o:h=(a-r)/v+2;break;case a:h=(r-o)/v+4;break}h/=6}return e.h=h,e.s=f,e.l=p,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=ni){Ct.fromWorkingColorSpace(xn.copy(this),e);const t=xn.r,r=xn.g,o=xn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(Hl);const r=ya(Ar.h,Hl.h,t),o=ya(Ar.s,Hl.s,t),a=ya(Ar.l,Hl.l,t);return this.setHSL(r,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*o,this.g=a[1]*t+a[4]*r+a[7]*o,this.b=a[2]*t+a[5]*r+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new gt;gt.NAMES=H0;let Lx=0;class Ao extends wo{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=ps(),this.name="",this.blending=co,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=lh,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(r.blending=this.blending),this.side!==Ir&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==ah&&(r.blendSrc=this.blendSrc),this.blendDst!==lh&&(r.blendDst=this.blendDst),this.blendEquation!==is&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tg&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(a){const c=[];for(const u in a){const h=a[u];delete h.metadata,c.push(h)}return c}if(t){const a=o(e.textures),c=o(e.images);a.length>0&&(r.textures=a),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let a=0;a!==o;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ji extends Ao{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=T0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kt=new V,Wl=new ke;class ii{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=ng,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=oo(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Tn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),r=Tn(r,this.array),o=Tn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,a){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),r=Tn(r,this.array),o=Tn(o,this.array),a=Tn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ng&&(e.usage=this.usage),e}}class W0 extends ii{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class X0 extends ii{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Bt extends ii{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Dx=0;const ti=new Nt,Vd=new Zt,Ks=new V,Hn=new ms,ca=new ms,cn=new V;class kn extends wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(O0(e)?X0:W0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const a=new _t().getNormalMatrix(e);r.applyNormalMatrix(a),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,r){return ti.makeTranslation(e,t,r),this.applyMatrix4(ti),this}scale(e,t,r){return ti.makeScale(e,t,r),this.applyMatrix4(ti),this}lookAt(e){return Vd.lookAt(e),Vd.updateMatrix(),this.applyMatrix4(Vd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,a=e.length;o<a;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Bt(r,3))}else{for(let r=0,o=t.count;r<o;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Hn.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const r=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let a=0,c=t.length;a<c;a++){const u=t[a];ca.setFromBufferAttribute(u),this.morphTargetsRelative?(cn.addVectors(Hn.min,ca.min),Hn.expandByPoint(cn),cn.addVectors(Hn.max,ca.max),Hn.expandByPoint(cn)):(Hn.expandByPoint(ca.min),Hn.expandByPoint(ca.max))}Hn.getCenter(r);let o=0;for(let a=0,c=e.count;a<c;a++)cn.fromBufferAttribute(e,a),o=Math.max(o,r.distanceToSquared(cn));if(t)for(let a=0,c=t.length;a<c;a++){const u=t[a],h=this.morphTargetsRelative;for(let f=0,p=u.count;f<p;f++)cn.fromBufferAttribute(u,f),h&&(Ks.fromBufferAttribute(e,f),cn.add(Ks)),o=Math.max(o,r.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),u=[],h=[];for(let k=0;k<r.count;k++)u[k]=new V,h[k]=new V;const f=new V,p=new V,v=new V,g=new ke,y=new ke,M=new ke,E=new V,S=new V;function x(k,R,T){f.fromBufferAttribute(r,k),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,T),g.fromBufferAttribute(a,k),y.fromBufferAttribute(a,R),M.fromBufferAttribute(a,T),p.sub(f),v.sub(f),y.sub(g),M.sub(g);const U=1/(y.x*M.y-M.x*y.y);isFinite(U)&&(E.copy(p).multiplyScalar(M.y).addScaledVector(v,-y.y).multiplyScalar(U),S.copy(v).multiplyScalar(y.x).addScaledVector(p,-M.x).multiplyScalar(U),u[k].add(E),u[R].add(E),u[T].add(E),h[k].add(S),h[R].add(S),h[T].add(S))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let k=0,R=b.length;k<R;++k){const T=b[k],U=T.start,Y=T.count;for(let j=U,ne=U+Y;j<ne;j+=3)x(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const C=new V,w=new V,G=new V,I=new V;function N(k){G.fromBufferAttribute(o,k),I.copy(G);const R=u[k];C.copy(R),C.sub(G.multiplyScalar(G.dot(R))).normalize(),w.crossVectors(I,R);const U=w.dot(h[k])<0?-1:1;c.setXYZW(k,C.x,C.y,C.z,U)}for(let k=0,R=b.length;k<R;++k){const T=b[k],U=T.start,Y=T.count;for(let j=U,ne=U+Y;j<ne;j+=3)N(e.getX(j+0)),N(e.getX(j+1)),N(e.getX(j+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ii(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,y=r.count;g<y;g++)r.setXYZ(g,0,0,0);const o=new V,a=new V,c=new V,u=new V,h=new V,f=new V,p=new V,v=new V;if(e)for(let g=0,y=e.count;g<y;g+=3){const M=e.getX(g+0),E=e.getX(g+1),S=e.getX(g+2);o.fromBufferAttribute(t,M),a.fromBufferAttribute(t,E),c.fromBufferAttribute(t,S),p.subVectors(c,a),v.subVectors(o,a),p.cross(v),u.fromBufferAttribute(r,M),h.fromBufferAttribute(r,E),f.fromBufferAttribute(r,S),u.add(p),h.add(p),f.add(p),r.setXYZ(M,u.x,u.y,u.z),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(S,f.x,f.y,f.z)}else for(let g=0,y=t.count;g<y;g+=3)o.fromBufferAttribute(t,g+0),a.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),p.subVectors(c,a),v.subVectors(o,a),p.cross(v),r.setXYZ(g+0,p.x,p.y,p.z),r.setXYZ(g+1,p.x,p.y,p.z),r.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(u,h){const f=u.array,p=u.itemSize,v=u.normalized,g=new f.constructor(h.length*p);let y=0,M=0;for(let E=0,S=h.length;E<S;E++){u.isInterleavedBufferAttribute?y=h[E]*u.data.stride+u.offset:y=h[E]*p;for(let x=0;x<p;x++)g[M++]=f[y++]}return new ii(g,p,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kn,r=this.index.array,o=this.attributes;for(const u in o){const h=o[u],f=e(h,r);t.setAttribute(u,f)}const a=this.morphAttributes;for(const u in a){const h=[],f=a[u];for(let p=0,v=f.length;p<v;p++){const g=f[p],y=e(g,r);h.push(y)}t.morphAttributes[u]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,h=c.length;u<h;u++){const f=c[u];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const f=r[h];e.data.attributes[h]=f.toJSON(e.data)}const o={};let a=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],p=[];for(let v=0,g=f.length;v<g;v++){const y=f[v];p.push(y.toJSON(e.data))}p.length>0&&(o[h]=p,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const f in o){const p=o[f];this.setAttribute(f,p.clone(t))}const a=e.morphAttributes;for(const f in a){const p=[],v=a[f];for(let g=0,y=v.length;g<y;g++)p.push(v[g].clone(t));this.morphAttributes[f]=p}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let f=0,p=c.length;f<p;f++){const v=c[f];this.addGroup(v.start,v.count,v.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xg=new Nt,Jr=new V0,Xl=new To,Sg=new V,jl=new V,ql=new V,Yl=new V,Gd=new V,$l=new V,Mg=new V,Kl=new V;class Ve extends Zt{constructor(e=new kn,t=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){const u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,a=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const u=this.morphTargetInfluences;if(a&&u){$l.set(0,0,0);for(let h=0,f=a.length;h<f;h++){const p=u[h],v=a[h];p!==0&&(Gd.fromBufferAttribute(v,e),c?$l.addScaledVector(Gd,p):$l.addScaledVector(Gd.sub(t),p))}t.add($l)}return t}raycast(e,t){const r=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Xl.copy(r.boundingSphere),Xl.applyMatrix4(a),Jr.copy(e.ray).recast(e.near),!(Xl.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Xl,Sg)===null||Jr.origin.distanceToSquared(Sg)>(e.far-e.near)**2))&&(xg.copy(a).invert(),Jr.copy(e.ray).applyMatrix4(xg),!(r.boundingBox!==null&&Jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,r){let o;const a=this.geometry,c=this.material,u=a.index,h=a.attributes.position,f=a.attributes.uv,p=a.attributes.uv1,v=a.attributes.normal,g=a.groups,y=a.drawRange;if(u!==null)if(Array.isArray(c))for(let M=0,E=g.length;M<E;M++){const S=g[M],x=c[S.materialIndex],b=Math.max(S.start,y.start),C=Math.min(u.count,Math.min(S.start+S.count,y.start+y.count));for(let w=b,G=C;w<G;w+=3){const I=u.getX(w),N=u.getX(w+1),k=u.getX(w+2);o=Jl(this,x,e,r,f,p,v,I,N,k),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),E=Math.min(u.count,y.start+y.count);for(let S=M,x=E;S<x;S+=3){const b=u.getX(S),C=u.getX(S+1),w=u.getX(S+2);o=Jl(this,c,e,r,f,p,v,b,C,w),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(c))for(let M=0,E=g.length;M<E;M++){const S=g[M],x=c[S.materialIndex],b=Math.max(S.start,y.start),C=Math.min(h.count,Math.min(S.start+S.count,y.start+y.count));for(let w=b,G=C;w<G;w+=3){const I=w,N=w+1,k=w+2;o=Jl(this,x,e,r,f,p,v,I,N,k),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),E=Math.min(h.count,y.start+y.count);for(let S=M,x=E;S<x;S+=3){const b=S,C=S+1,w=S+2;o=Jl(this,c,e,r,f,p,v,b,C,w),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function Ix(i,e,t,r,o,a,c,u){let h;if(e.side===Cn?h=r.intersectTriangle(c,a,o,!0,u):h=r.intersectTriangle(o,a,c,e.side===Ir,u),h===null)return null;Kl.copy(u),Kl.applyMatrix4(i.matrixWorld);const f=t.ray.origin.distanceTo(Kl);return f<t.near||f>t.far?null:{distance:f,point:Kl.clone(),object:i}}function Jl(i,e,t,r,o,a,c,u,h,f){i.getVertexPosition(u,jl),i.getVertexPosition(h,ql),i.getVertexPosition(f,Yl);const p=Ix(i,e,t,r,jl,ql,Yl,Mg);if(p){const v=new V;gi.getBarycoord(Mg,jl,ql,Yl,v),o&&(p.uv=gi.getInterpolatedAttribute(o,u,h,f,v,new ke)),a&&(p.uv1=gi.getInterpolatedAttribute(a,u,h,f,v,new ke)),c&&(p.normal=gi.getInterpolatedAttribute(c,u,h,f,v,new V),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));const g={a:u,b:h,c:f,normal:new V,materialIndex:0};gi.getNormal(jl,ql,Yl,g.normal),p.face=g,p.barycoord=v}return p}class Jt extends kn{constructor(e=1,t=1,r=1,o=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:a,depthSegments:c};const u=this;o=Math.floor(o),a=Math.floor(a),c=Math.floor(c);const h=[],f=[],p=[],v=[];let g=0,y=0;M("z","y","x",-1,-1,r,t,e,c,a,0),M("z","y","x",1,-1,r,t,-e,c,a,1),M("x","z","y",1,1,e,r,t,o,c,2),M("x","z","y",1,-1,e,r,-t,o,c,3),M("x","y","z",1,-1,e,t,r,o,a,4),M("x","y","z",-1,-1,e,t,-r,o,a,5),this.setIndex(h),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(p,3)),this.setAttribute("uv",new Bt(v,2));function M(E,S,x,b,C,w,G,I,N,k,R){const T=w/N,U=G/k,Y=w/2,j=G/2,ne=I/2,he=N+1,ae=k+1;let de=0,W=0;const X=new V;for(let $=0;$<ae;$++){const F=$*U-j;for(let Q=0;Q<he;Q++){const pe=Q*T-Y;X[E]=pe*b,X[S]=F*C,X[x]=ne,f.push(X.x,X.y,X.z),X[E]=0,X[S]=0,X[x]=I>0?1:-1,p.push(X.x,X.y,X.z),v.push(Q/N),v.push(1-$/k),de+=1}}for(let $=0;$<k;$++)for(let F=0;F<N;F++){const Q=g+F+he*$,pe=g+F+he*($+1),ee=g+(F+1)+he*($+1),ce=g+(F+1)+he*$;h.push(Q,pe,ce),h.push(pe,ee,ce),W+=6}u.addGroup(y,W,R),y+=W,g+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xo(i){const e={};for(const t in i){e[t]={};for(const r in i[t]){const o=i[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function An(i){const e={};for(let t=0;t<i.length;t++){const r=xo(i[t]);for(const o in r)e[o]=r[o]}return e}function Nx(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function j0(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const Ux={clone:xo,merge:An};var Fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class er extends Ao{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fx,this.fragmentShader=kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=Nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class q0 extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cr=new V,Eg=new ke,wg=new ke;class Xn extends q0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,Eg,wg),t.subVectors(wg,Eg)}setViewOffset(e,t,r,o,a,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(va*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,a=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,f=c.fullHeight;a+=c.offsetX*o/h,t-=c.offsetY*r/f,o*=c.width/h,r*=c.height/f}const u=this.filmOffset;u!==0&&(a+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Js=-90,Zs=1;class Ox extends Zt{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Xn(Js,Zs,e,t);o.layers=this.layers,this.add(o);const a=new Xn(Js,Zs,e,t);a.layers=this.layers,this.add(a);const c=new Xn(Js,Zs,e,t);c.layers=this.layers,this.add(c);const u=new Xn(Js,Zs,e,t);u.layers=this.layers,this.add(u);const h=new Xn(Js,Zs,e,t);h.layers=this.layers,this.add(h);const f=new Xn(Js,Zs,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,a,c,u,h]=t;for(const f of t)this.remove(f);if(e===Ki)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===bc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,c,u,h,f,p]=this.children,v=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,a),e.setRenderTarget(r,1,o),e.render(t,c),e.setRenderTarget(r,2,o),e.render(t,u),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,f),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,p),e.setRenderTarget(v,g,y),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Y0 extends bn{constructor(e,t,r,o,a,c,u,h,f,p){e=e!==void 0?e:[],t=t!==void 0?t:go,super(e,t,r,o,a,c,u,h,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zx extends us{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Y0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Jt(5,5,5),a=new er({name:"CubemapFromEquirect",uniforms:xo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Cn,blending:Lr});a.uniforms.tEquirect.value=t;const c=new Ve(o,a),u=t.minFilter;return t.minFilter===as&&(t.minFilter=Ri),new Ox(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,r,o){const a=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(a)}}const Hd=new V,Bx=new V,Vx=new _t;class ts{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Hd.subVectors(r,t).cross(Bx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Hd),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/o;return a<0||a>1?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Vx.getNormalMatrix(e),o=this.coplanarPoint(Hd).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zr=new To,Zl=new V;class uf{constructor(e=new ts,t=new ts,r=new ts,o=new ts,a=new ts,c=new ts){this.planes=[e,t,r,o,a,c]}set(e,t,r,o,a,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(r),u[3].copy(o),u[4].copy(a),u[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ki){const r=this.planes,o=e.elements,a=o[0],c=o[1],u=o[2],h=o[3],f=o[4],p=o[5],v=o[6],g=o[7],y=o[8],M=o[9],E=o[10],S=o[11],x=o[12],b=o[13],C=o[14],w=o[15];if(r[0].setComponents(h-a,g-f,S-y,w-x).normalize(),r[1].setComponents(h+a,g+f,S+y,w+x).normalize(),r[2].setComponents(h+c,g+p,S+M,w+b).normalize(),r[3].setComponents(h-c,g-p,S-M,w-b).normalize(),r[4].setComponents(h-u,g-v,S-E,w-C).normalize(),t===Ki)r[5].setComponents(h+u,g+v,S+E,w+C).normalize();else if(t===bc)r[5].setComponents(u,v,E,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){return Zr.center.set(0,0,0),Zr.radius=.7071067811865476,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Zl.x=o.normal.x>0?e.max.x:e.min.x,Zl.y=o.normal.y>0?e.max.y:e.min.y,Zl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Zl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $0(){let i=null,e=!1,t=null,r=null;function o(a,c){t(a,c),r=i.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=i.requestAnimationFrame(o),e=!0)},stop:function(){i.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Gx(i){const e=new WeakMap;function t(u,h){const f=u.array,p=u.usage,v=f.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,f,p),u.onUploadCallback();let y;if(f instanceof Float32Array)y=i.FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?y=i.HALF_FLOAT:y=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=i.SHORT;else if(f instanceof Uint32Array)y=i.UNSIGNED_INT;else if(f instanceof Int32Array)y=i.INT;else if(f instanceof Int8Array)y=i.BYTE;else if(f instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:v}}function r(u,h,f){const p=h.array,v=h.updateRanges;if(i.bindBuffer(f,u),v.length===0)i.bufferSubData(f,0,p);else{v.sort((y,M)=>y.start-M.start);let g=0;for(let y=1;y<v.length;y++){const M=v[g],E=v[y];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++g,v[g]=E)}v.length=g+1;for(let y=0,M=v.length;y<M;y++){const E=v[y];i.bufferSubData(f,E.start*p.BYTES_PER_ELEMENT,p,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=e.get(u);h&&(i.deleteBuffer(h.buffer),e.delete(u))}function c(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const p=e.get(u);(!p||p.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const f=e.get(u);if(f===void 0)e.set(u,t(u,h));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,u,h),f.version=u.version}}return{get:o,remove:a,update:c}}class ds extends kn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const a=e/2,c=t/2,u=Math.floor(r),h=Math.floor(o),f=u+1,p=h+1,v=e/u,g=t/h,y=[],M=[],E=[],S=[];for(let x=0;x<p;x++){const b=x*g-c;for(let C=0;C<f;C++){const w=C*v-a;M.push(w,-b,0),E.push(0,0,1),S.push(C/u),S.push(1-x/h)}}for(let x=0;x<h;x++)for(let b=0;b<u;b++){const C=b+f*x,w=b+f*(x+1),G=b+1+f*(x+1),I=b+1+f*x;y.push(C,w,I),y.push(w,G,I)}this.setIndex(y),this.setAttribute("position",new Bt(M,3)),this.setAttribute("normal",new Bt(E,3)),this.setAttribute("uv",new Bt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ds(e.width,e.height,e.widthSegments,e.heightSegments)}}var Hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wx=`#ifdef USE_ALPHAHASH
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
#endif`,Xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$x=`#ifdef USE_AOMAP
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
#endif`,Kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jx=`#ifdef USE_BATCHING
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
#endif`,Zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n1=`#ifdef USE_IRIDESCENCE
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
#endif`,i1=`#ifdef USE_BUMPMAP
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h1=`#define PI 3.141592653589793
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
} // validated`,f1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p1=`vec3 transformedNormal = objectNormal;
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
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_1="gl_FragColor = linearToOutputTexel( gl_FragColor );",x1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P1=`#ifdef USE_GRADIENTMAP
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
}`,L1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N1=`uniform bool receiveShadow;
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
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,F1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B1=`PhysicalMaterial material;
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
#endif`,V1=`struct PhysicalMaterial {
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
}`,G1=`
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z1=`#if defined( USE_POINTS_UV )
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
#endif`,Q1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rS=`#ifdef USE_MORPHTARGETS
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
#endif`,sS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dS=`#ifdef USE_NORMALMAP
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
#endif`,hS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_S=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ES=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CS=`float getShadowMask() {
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
}`,bS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RS=`#ifdef USE_SKINNING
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
#endif`,PS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LS=`#ifdef USE_SKINNING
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
#endif`,DS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,US=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,FS=`#ifdef USE_TRANSMISSION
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
#endif`,kS=`#ifdef USE_TRANSMISSION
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
#endif`,OS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const GS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HS=`uniform sampler2D t2D;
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
}`,WS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YS=`#include <common>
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
}`,$S=`#if DEPTH_PACKING == 3200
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
}`,KS=`#define DISTANCE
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
}`,JS=`#define DISTANCE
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
}`,ZS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,QS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`uniform float scale;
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
}`,tM=`uniform vec3 diffuse;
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
}`,nM=`#include <common>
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
}`,iM=`uniform vec3 diffuse;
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
}`,rM=`#define LAMBERT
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
}`,sM=`#define LAMBERT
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
}`,oM=`#define MATCAP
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
}`,aM=`#define MATCAP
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
}`,lM=`#define NORMAL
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
}`,cM=`#define NORMAL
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
}`,uM=`#define PHONG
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
}`,dM=`#define PHONG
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
}`,hM=`#define STANDARD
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
}`,fM=`#define STANDARD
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
}`,pM=`#define TOON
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
}`,mM=`#define TOON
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
}`,gM=`uniform float size;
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
}`,vM=`uniform vec3 diffuse;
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
}`,yM=`#include <common>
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
}`,_M=`uniform vec3 color;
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
}`,xM=`uniform float rotation;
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
}`,SM=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Hx,alphahash_pars_fragment:Wx,alphamap_fragment:Xx,alphamap_pars_fragment:jx,alphatest_fragment:qx,alphatest_pars_fragment:Yx,aomap_fragment:$x,aomap_pars_fragment:Kx,batching_pars_vertex:Jx,batching_vertex:Zx,begin_vertex:Qx,beginnormal_vertex:e1,bsdfs:t1,iridescence_fragment:n1,bumpmap_pars_fragment:i1,clipping_planes_fragment:r1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:a1,color_fragment:l1,color_pars_fragment:c1,color_pars_vertex:u1,color_vertex:d1,common:h1,cube_uv_reflection_fragment:f1,defaultnormal_vertex:p1,displacementmap_pars_vertex:m1,displacementmap_vertex:g1,emissivemap_fragment:v1,emissivemap_pars_fragment:y1,colorspace_fragment:_1,colorspace_pars_fragment:x1,envmap_fragment:S1,envmap_common_pars_fragment:M1,envmap_pars_fragment:E1,envmap_pars_vertex:w1,envmap_physical_pars_fragment:U1,envmap_vertex:T1,fog_vertex:A1,fog_pars_vertex:C1,fog_fragment:b1,fog_pars_fragment:R1,gradientmap_pars_fragment:P1,lightmap_pars_fragment:L1,lights_lambert_fragment:D1,lights_lambert_pars_fragment:I1,lights_pars_begin:N1,lights_toon_fragment:F1,lights_toon_pars_fragment:k1,lights_phong_fragment:O1,lights_phong_pars_fragment:z1,lights_physical_fragment:B1,lights_physical_pars_fragment:V1,lights_fragment_begin:G1,lights_fragment_maps:H1,lights_fragment_end:W1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:j1,logdepthbuf_pars_vertex:q1,logdepthbuf_vertex:Y1,map_fragment:$1,map_pars_fragment:K1,map_particle_fragment:J1,map_particle_pars_fragment:Z1,metalnessmap_fragment:Q1,metalnessmap_pars_fragment:eS,morphinstance_vertex:tS,morphcolor_vertex:nS,morphnormal_vertex:iS,morphtarget_pars_vertex:rS,morphtarget_vertex:sS,normal_fragment_begin:oS,normal_fragment_maps:aS,normal_pars_fragment:lS,normal_pars_vertex:cS,normal_vertex:uS,normalmap_pars_fragment:dS,clearcoat_normal_fragment_begin:hS,clearcoat_normal_fragment_maps:fS,clearcoat_pars_fragment:pS,iridescence_pars_fragment:mS,opaque_fragment:gS,packing:vS,premultiplied_alpha_fragment:yS,project_vertex:_S,dithering_fragment:xS,dithering_pars_fragment:SS,roughnessmap_fragment:MS,roughnessmap_pars_fragment:ES,shadowmap_pars_fragment:wS,shadowmap_pars_vertex:TS,shadowmap_vertex:AS,shadowmask_pars_fragment:CS,skinbase_vertex:bS,skinning_pars_vertex:RS,skinning_vertex:PS,skinnormal_vertex:LS,specularmap_fragment:DS,specularmap_pars_fragment:IS,tonemapping_fragment:NS,tonemapping_pars_fragment:US,transmission_fragment:FS,transmission_pars_fragment:kS,uv_pars_fragment:OS,uv_pars_vertex:zS,uv_vertex:BS,worldpos_vertex:VS,background_vert:GS,background_frag:HS,backgroundCube_vert:WS,backgroundCube_frag:XS,cube_vert:jS,cube_frag:qS,depth_vert:YS,depth_frag:$S,distanceRGBA_vert:KS,distanceRGBA_frag:JS,equirect_vert:ZS,equirect_frag:QS,linedashed_vert:eM,linedashed_frag:tM,meshbasic_vert:nM,meshbasic_frag:iM,meshlambert_vert:rM,meshlambert_frag:sM,meshmatcap_vert:oM,meshmatcap_frag:aM,meshnormal_vert:lM,meshnormal_frag:cM,meshphong_vert:uM,meshphong_frag:dM,meshphysical_vert:hM,meshphysical_frag:fM,meshtoon_vert:pM,meshtoon_frag:mM,points_vert:gM,points_frag:vM,shadow_vert:yM,shadow_frag:_M,sprite_vert:xM,sprite_frag:SM},Fe={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Ai={basic:{uniforms:An([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:An([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:An([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:An([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:An([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:An([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:An([Fe.points,Fe.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:An([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:An([Fe.common,Fe.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:An([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:An([Fe.sprite,Fe.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:An([Fe.common,Fe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:An([Fe.lights,Fe.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ai.physical={uniforms:An([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Ql={r:0,b:0,g:0},Qr=new _i,MM=new Nt;function EM(i,e,t,r,o,a,c){const u=new gt(0);let h=a===!0?0:1,f,p,v=null,g=0,y=null;function M(b){let C=b.isScene===!0?b.background:null;return C&&C.isTexture&&(C=(b.backgroundBlurriness>0?t:e).get(C)),C}function E(b){let C=!1;const w=M(b);w===null?x(u,h):w&&w.isColor&&(x(w,1),C=!0);const G=i.xr.getEnvironmentBlendMode();G==="additive"?r.buffers.color.setClear(0,0,0,1,c):G==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(i.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(b,C){const w=M(C);w&&(w.isCubeTexture||w.mapping===Ic)?(p===void 0&&(p=new Ve(new Jt(1,1,1),new er({name:"BackgroundCubeMaterial",uniforms:xo(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(G,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),Qr.copy(C.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),p.material.uniforms.envMap.value=w,p.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(MM.makeRotationFromEuler(Qr)),p.material.toneMapped=Ct.getTransfer(w.colorSpace)!==It,(v!==w||g!==w.version||y!==i.toneMapping)&&(p.material.needsUpdate=!0,v=w,g=w.version,y=i.toneMapping),p.layers.enableAll(),b.unshift(p,p.geometry,p.material,0,0,null)):w&&w.isTexture&&(f===void 0&&(f=new Ve(new ds(2,2),new er({name:"BackgroundMaterial",uniforms:xo(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=w,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.toneMapped=Ct.getTransfer(w.colorSpace)!==It,w.matrixAutoUpdate===!0&&w.updateMatrix(),f.material.uniforms.uvTransform.value.copy(w.matrix),(v!==w||g!==w.version||y!==i.toneMapping)&&(f.material.needsUpdate=!0,v=w,g=w.version,y=i.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null))}function x(b,C){b.getRGB(Ql,j0(i)),r.buffers.color.setClear(Ql.r,Ql.g,Ql.b,C,c)}return{getClearColor:function(){return u},setClearColor:function(b,C=1){u.set(b),h=C,x(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,x(u,h)},render:E,addToRenderList:S}}function wM(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},o=g(null);let a=o,c=!1;function u(T,U,Y,j,ne){let he=!1;const ae=v(j,Y,U);a!==ae&&(a=ae,f(a.object)),he=y(T,j,Y,ne),he&&M(T,j,Y,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(he||c)&&(c=!1,w(T,U,Y,j),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function h(){return i.createVertexArray()}function f(T){return i.bindVertexArray(T)}function p(T){return i.deleteVertexArray(T)}function v(T,U,Y){const j=Y.wireframe===!0;let ne=r[T.id];ne===void 0&&(ne={},r[T.id]=ne);let he=ne[U.id];he===void 0&&(he={},ne[U.id]=he);let ae=he[j];return ae===void 0&&(ae=g(h()),he[j]=ae),ae}function g(T){const U=[],Y=[],j=[];for(let ne=0;ne<t;ne++)U[ne]=0,Y[ne]=0,j[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Y,attributeDivisors:j,object:T,attributes:{},index:null}}function y(T,U,Y,j){const ne=a.attributes,he=U.attributes;let ae=0;const de=Y.getAttributes();for(const W in de)if(de[W].location>=0){const $=ne[W];let F=he[W];if(F===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(F=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(F=T.instanceColor)),$===void 0||$.attribute!==F||F&&$.data!==F.data)return!0;ae++}return a.attributesNum!==ae||a.index!==j}function M(T,U,Y,j){const ne={},he=U.attributes;let ae=0;const de=Y.getAttributes();for(const W in de)if(de[W].location>=0){let $=he[W];$===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&($=T.instanceColor));const F={};F.attribute=$,$&&$.data&&(F.data=$.data),ne[W]=F,ae++}a.attributes=ne,a.attributesNum=ae,a.index=j}function E(){const T=a.newAttributes;for(let U=0,Y=T.length;U<Y;U++)T[U]=0}function S(T){x(T,0)}function x(T,U){const Y=a.newAttributes,j=a.enabledAttributes,ne=a.attributeDivisors;Y[T]=1,j[T]===0&&(i.enableVertexAttribArray(T),j[T]=1),ne[T]!==U&&(i.vertexAttribDivisor(T,U),ne[T]=U)}function b(){const T=a.newAttributes,U=a.enabledAttributes;for(let Y=0,j=U.length;Y<j;Y++)U[Y]!==T[Y]&&(i.disableVertexAttribArray(Y),U[Y]=0)}function C(T,U,Y,j,ne,he,ae){ae===!0?i.vertexAttribIPointer(T,U,Y,ne,he):i.vertexAttribPointer(T,U,Y,j,ne,he)}function w(T,U,Y,j){E();const ne=j.attributes,he=Y.getAttributes(),ae=U.defaultAttributeValues;for(const de in he){const W=he[de];if(W.location>=0){let X=ne[de];if(X===void 0&&(de==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),de==="instanceColor"&&T.instanceColor&&(X=T.instanceColor)),X!==void 0){const $=X.normalized,F=X.itemSize,Q=e.get(X);if(Q===void 0)continue;const pe=Q.buffer,ee=Q.type,ce=Q.bytesPerElement,ve=ee===i.INT||ee===i.UNSIGNED_INT||X.gpuType===tf;if(X.isInterleavedBufferAttribute){const fe=X.data,Se=fe.stride,Ie=X.offset;if(fe.isInstancedInterleavedBuffer){for(let He=0;He<W.locationSize;He++)x(W.location+He,fe.meshPerAttribute);T.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let He=0;He<W.locationSize;He++)S(W.location+He);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let He=0;He<W.locationSize;He++)C(W.location+He,F/W.locationSize,ee,$,Se*ce,(Ie+F/W.locationSize*He)*ce,ve)}else{if(X.isInstancedBufferAttribute){for(let fe=0;fe<W.locationSize;fe++)x(W.location+fe,X.meshPerAttribute);T.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let fe=0;fe<W.locationSize;fe++)S(W.location+fe);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let fe=0;fe<W.locationSize;fe++)C(W.location+fe,F/W.locationSize,ee,$,F*ce,F/W.locationSize*fe*ce,ve)}}else if(ae!==void 0){const $=ae[de];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(W.location,$);break;case 3:i.vertexAttrib3fv(W.location,$);break;case 4:i.vertexAttrib4fv(W.location,$);break;default:i.vertexAttrib1fv(W.location,$)}}}}b()}function G(){k();for(const T in r){const U=r[T];for(const Y in U){const j=U[Y];for(const ne in j)p(j[ne].object),delete j[ne];delete U[Y]}delete r[T]}}function I(T){if(r[T.id]===void 0)return;const U=r[T.id];for(const Y in U){const j=U[Y];for(const ne in j)p(j[ne].object),delete j[ne];delete U[Y]}delete r[T.id]}function N(T){for(const U in r){const Y=r[U];if(Y[T.id]===void 0)continue;const j=Y[T.id];for(const ne in j)p(j[ne].object),delete j[ne];delete Y[T.id]}}function k(){R(),c=!0,a!==o&&(a=o,f(a.object))}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:k,resetDefaultState:R,dispose:G,releaseStatesOfGeometry:I,releaseStatesOfProgram:N,initAttributes:E,enableAttribute:S,disableUnusedAttributes:b}}function TM(i,e,t){let r;function o(f){r=f}function a(f,p){i.drawArrays(r,f,p),t.update(p,r,1)}function c(f,p,v){v!==0&&(i.drawArraysInstanced(r,f,p,v),t.update(p,r,v))}function u(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,p,0,v);let y=0;for(let M=0;M<v;M++)y+=p[M];t.update(y,r,1)}function h(f,p,v,g){if(v===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let M=0;M<f.length;M++)c(f[M],p[M],g[M]);else{y.multiDrawArraysInstancedWEBGL(r,f,0,p,0,g,0,v);let M=0;for(let E=0;E<v;E++)M+=p[E]*g[E];t.update(M,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function AM(i,e,t,r){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");o=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(N){return!(N!==yi&&r.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(N){const k=N===ba&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Qi&&r.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Pi&&!k)}function h(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const p=h(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);const v=t.logarithmicDepthBuffer===!0,g=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=M>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:v,reverseDepthBuffer:g,maxTextures:y,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:w,vertexTextures:G,maxSamples:I}}function CM(i){const e=this;let t=null,r=0,o=!1,a=!1;const c=new ts,u=new _t,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const y=v.length!==0||g||r!==0||o;return o=g,r=v.length,y},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(v,g){t=p(v,g,0)},this.setState=function(v,g,y){const M=v.clippingPlanes,E=v.clipIntersection,S=v.clipShadows,x=i.get(v);if(!o||M===null||M.length===0||a&&!S)a?p(null):f();else{const b=a?0:r,C=b*4;let w=x.clippingState||null;h.value=w,w=p(M,g,C,y);for(let G=0;G!==C;++G)w[G]=t[G];x.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function p(v,g,y,M){const E=v!==null?v.length:0;let S=null;if(E!==0){if(S=h.value,M!==!0||S===null){const x=y+E*4,b=g.matrixWorldInverse;u.getNormalMatrix(b),(S===null||S.length<x)&&(S=new Float32Array(x));for(let C=0,w=y;C!==E;++C,w+=4)c.copy(v[C]).applyMatrix4(b,u),c.normal.toArray(S,w),S[w+3]=c.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function bM(i){let e=new WeakMap;function t(c,u){return u===gh?c.mapping=go:u===vh&&(c.mapping=vo),c}function r(c){if(c&&c.isTexture){const u=c.mapping;if(u===gh||u===vh)if(e.has(c)){const h=e.get(c).texture;return t(h,c.mapping)}else{const h=c.image;if(h&&h.height>0){const f=new zx(h.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",o),t(f.texture,c.mapping)}else return null}}return c}function o(c){const u=c.target;u.removeEventListener("dispose",o);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function a(){e=new WeakMap}return{get:r,dispose:a}}class K0 extends q0{constructor(e=-1,t=1,r=1,o=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=r-e,c=r+e,u=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,c=a+f*this.view.width,u-=p*this.view.offsetY,h=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ao=4,Tg=[.125,.215,.35,.446,.526,.582],rs=20,Wd=new K0,Ag=new gt;let Xd=null,jd=0,qd=0,Yd=!1;const ns=(1+Math.sqrt(5))/2,Qs=1/ns,Cg=[new V(-ns,Qs,0),new V(ns,Qs,0),new V(-Qs,0,ns),new V(Qs,0,ns),new V(0,ns,-Qs),new V(0,ns,Qs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class bg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Xd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),qd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,r,o,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xd,jd,qd),this._renderer.xr.enabled=Yd,e.scissorTest=!1,ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===go||e.mapping===vo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),qd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:ba,format:yi,colorSpace:Eo,depthBuffer:!1},o=Rg(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rg(e,t,r);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=RM(a)),this._blurMaterial=PM(a,e,t)}return o}_compileMaterial(e){const t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,Wd)}_sceneToCubeUV(e,t,r,o){const u=new Xn(90,1,t,r),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,v=p.autoClear,g=p.toneMapping;p.getClearColor(Ag),p.toneMapping=Dr,p.autoClear=!1;const y=new Ji({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),M=new Ve(new Jt,y);let E=!1;const S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,E=!0):(y.color.copy(Ag),E=!0);for(let x=0;x<6;x++){const b=x%3;b===0?(u.up.set(0,h[x],0),u.lookAt(f[x],0,0)):b===1?(u.up.set(0,0,h[x]),u.lookAt(0,f[x],0)):(u.up.set(0,h[x],0),u.lookAt(0,0,f[x]));const C=this._cubeSize;ec(o,b*C,x>2?C:0,C,C),p.setRenderTarget(o),E&&p.render(M,u),p.render(e,u)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=g,p.autoClear=v,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===go||e.mapping===vo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pg());const a=o?this._cubemapMaterial:this._equirectMaterial,c=new Ve(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=e;const h=this._cubeSize;ec(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(c,Wd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=Cg[(o-a-1)%Cg.length];this._blur(e,a-1,a,c,u)}t.autoClear=r}_blur(e,t,r,o,a){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,o,"latitudinal",a),this._halfBlur(c,e,r,r,o,"longitudinal",a)}_halfBlur(e,t,r,o,a,c,u){const h=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,v=new Ve(this._lodPlanes[o],f),g=f.uniforms,y=this._sizeLods[r]-1,M=isFinite(a)?Math.PI/(2*y):2*Math.PI/(2*rs-1),E=a/M,S=isFinite(a)?1+Math.floor(p*E):rs;S>rs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${rs}`);const x=[];let b=0;for(let N=0;N<rs;++N){const k=N/E,R=Math.exp(-k*k/2);x.push(R),N===0?b+=R:N<S&&(b+=2*R)}for(let N=0;N<x.length;N++)x[N]=x[N]/b;g.envMap.value=e.texture,g.samples.value=S,g.weights.value=x,g.latitudinal.value=c==="latitudinal",u&&(g.poleAxis.value=u);const{_lodMax:C}=this;g.dTheta.value=M,g.mipInt.value=C-r;const w=this._sizeLods[o],G=3*w*(o>C-ao?o-C+ao:0),I=4*(this._cubeSize-w);ec(t,G,I,3*w,2*w),h.setRenderTarget(t),h.render(v,Wd)}}function RM(i){const e=[],t=[],r=[];let o=i;const a=i-ao+1+Tg.length;for(let c=0;c<a;c++){const u=Math.pow(2,o);t.push(u);let h=1/u;c>i-ao?h=Tg[c-i+ao-1]:c===0&&(h=0),r.push(h);const f=1/(u-2),p=-f,v=1+f,g=[p,p,v,p,v,v,p,p,v,v,p,v],y=6,M=6,E=3,S=2,x=1,b=new Float32Array(E*M*y),C=new Float32Array(S*M*y),w=new Float32Array(x*M*y);for(let I=0;I<y;I++){const N=I%3*2/3-1,k=I>2?0:-1,R=[N,k,0,N+2/3,k,0,N+2/3,k+1,0,N,k,0,N+2/3,k+1,0,N,k+1,0];b.set(R,E*M*I),C.set(g,S*M*I);const T=[I,I,I,I,I,I];w.set(T,x*M*I)}const G=new kn;G.setAttribute("position",new ii(b,E)),G.setAttribute("uv",new ii(C,S)),G.setAttribute("faceIndex",new ii(w,x)),e.push(G),o>ao&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Rg(i,e,t){const r=new us(i,e,t);return r.texture.mapping=Ic,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ec(i,e,t,r,o){i.viewport.set(e,t,r,o),i.scissor.set(e,t,r,o)}function PM(i,e,t){const r=new Float32Array(rs),o=new V(0,1,0);return new er({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:df(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Pg(){return new er({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:df(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Lg(){return new er({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function df(){return`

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
	`}function LM(i){let e=new WeakMap,t=null;function r(u){if(u&&u.isTexture){const h=u.mapping,f=h===gh||h===vh,p=h===go||h===vo;if(f||p){let v=e.get(u);const g=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return t===null&&(t=new bg(i)),v=f?t.fromEquirectangular(u,v):t.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{const y=u.image;return f&&y&&y.height>0||p&&y&&o(y)?(t===null&&(t=new bg(i)),v=f?t.fromEquirectangular(u):t.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",a),v.texture):null}}}return u}function o(u){let h=0;const f=6;for(let p=0;p<f;p++)u[p]!==void 0&&h++;return h===f}function a(u){const h=u.target;h.removeEventListener("dispose",a);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function DM(i){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&pa("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function IM(i,e,t,r){const o={},a=new WeakMap;function c(v){const g=v.target;g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);for(const M in g.morphAttributes){const E=g.morphAttributes[M];for(let S=0,x=E.length;S<x;S++)e.remove(E[S])}g.removeEventListener("dispose",c),delete o[g.id];const y=a.get(g);y&&(e.remove(y),a.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(v,g){return o[g.id]===!0||(g.addEventListener("dispose",c),o[g.id]=!0,t.memory.geometries++),g}function h(v){const g=v.attributes;for(const M in g)e.update(g[M],i.ARRAY_BUFFER);const y=v.morphAttributes;for(const M in y){const E=y[M];for(let S=0,x=E.length;S<x;S++)e.update(E[S],i.ARRAY_BUFFER)}}function f(v){const g=[],y=v.index,M=v.attributes.position;let E=0;if(y!==null){const b=y.array;E=y.version;for(let C=0,w=b.length;C<w;C+=3){const G=b[C+0],I=b[C+1],N=b[C+2];g.push(G,I,I,N,N,G)}}else if(M!==void 0){const b=M.array;E=M.version;for(let C=0,w=b.length/3-1;C<w;C+=3){const G=C+0,I=C+1,N=C+2;g.push(G,I,I,N,N,G)}}else return;const S=new(O0(g)?X0:W0)(g,1);S.version=E;const x=a.get(v);x&&e.remove(x),a.set(v,S)}function p(v){const g=a.get(v);if(g){const y=v.index;y!==null&&g.version<y.version&&f(v)}else f(v);return a.get(v)}return{get:u,update:h,getWireframeAttribute:p}}function NM(i,e,t){let r;function o(g){r=g}let a,c;function u(g){a=g.type,c=g.bytesPerElement}function h(g,y){i.drawElements(r,y,a,g*c),t.update(y,r,1)}function f(g,y,M){M!==0&&(i.drawElementsInstanced(r,y,a,g*c,M),t.update(y,r,M))}function p(g,y,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,a,g,0,M);let S=0;for(let x=0;x<M;x++)S+=y[x];t.update(S,r,1)}function v(g,y,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<g.length;x++)f(g[x]/c,y[x],E[x]);else{S.multiDrawElementsInstancedWEBGL(r,y,0,a,g,0,E,0,M);let x=0;for(let b=0;b<M;b++)x+=y[b]*E[b];t.update(x,r,1)}}this.setMode=o,this.setIndex=u,this.render=h,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=v}function UM(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,c,u){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=u*(a/3);break;case i.LINES:t.lines+=u*(a/2);break;case i.LINE_STRIP:t.lines+=u*(a-1);break;case i.LINE_LOOP:t.lines+=u*a;break;case i.POINTS:t.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function FM(i,e,t){const r=new WeakMap,o=new qt;function a(c,u,h){const f=c.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=p!==void 0?p.length:0;let g=r.get(u);if(g===void 0||g.count!==v){let T=function(){k.dispose(),r.delete(u),u.removeEventListener("dispose",T)};var y=T;g!==void 0&&g.texture.dispose();const M=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,x=u.morphAttributes.position||[],b=u.morphAttributes.normal||[],C=u.morphAttributes.color||[];let w=0;M===!0&&(w=1),E===!0&&(w=2),S===!0&&(w=3);let G=u.attributes.position.count*w,I=1;G>e.maxTextureSize&&(I=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const N=new Float32Array(G*I*4*v),k=new B0(N,G,I,v);k.type=Pi,k.needsUpdate=!0;const R=w*4;for(let U=0;U<v;U++){const Y=x[U],j=b[U],ne=C[U],he=G*I*4*U;for(let ae=0;ae<Y.count;ae++){const de=ae*R;M===!0&&(o.fromBufferAttribute(Y,ae),N[he+de+0]=o.x,N[he+de+1]=o.y,N[he+de+2]=o.z,N[he+de+3]=0),E===!0&&(o.fromBufferAttribute(j,ae),N[he+de+4]=o.x,N[he+de+5]=o.y,N[he+de+6]=o.z,N[he+de+7]=0),S===!0&&(o.fromBufferAttribute(ne,ae),N[he+de+8]=o.x,N[he+de+9]=o.y,N[he+de+10]=o.z,N[he+de+11]=ne.itemSize===4?o.w:1)}}g={count:v,texture:k,size:new ke(G,I)},r.set(u,g),u.addEventListener("dispose",T)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let M=0;for(let S=0;S<f.length;S++)M+=f[S];const E=u.morphTargetsRelative?1:1-M;h.getUniforms().setValue(i,"morphTargetBaseInfluence",E),h.getUniforms().setValue(i,"morphTargetInfluences",f)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:a}}function kM(i,e,t,r){let o=new WeakMap;function a(h){const f=r.render.frame,p=h.geometry,v=e.get(h,p);if(o.get(v)!==f&&(e.update(v),o.set(v,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),o.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),o.set(h,f))),h.isSkinnedMesh){const g=h.skeleton;o.get(g)!==f&&(g.update(),o.set(g,f))}return v}function c(){o=new WeakMap}function u(h){const f=h.target;f.removeEventListener("dispose",u),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:c}}class J0 extends bn{constructor(e,t,r,o,a,c,u,h,f,p=uo){if(p!==uo&&p!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&p===uo&&(r=cs),r===void 0&&p===_o&&(r=yo),super(null,o,a,c,u,h,p,r,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:jn,this.minFilter=h!==void 0?h:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Z0=new bn,Dg=new J0(1,1),Q0=new B0,ev=new Ex,tv=new Y0,Ig=[],Ng=[],Ug=new Float32Array(16),Fg=new Float32Array(9),kg=new Float32Array(4);function Co(i,e,t){const r=i[0];if(r<=0||r>0)return i;const o=e*t;let a=Ig[o];if(a===void 0&&(a=new Float32Array(o),Ig[o]=a),e!==0){r.toArray(a,0);for(let c=1,u=0;c!==e;++c)u+=t,i[c].toArray(a,u)}return a}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,r=i.length;t<r;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,r=e.length;t<r;t++)i[t]=e[t]}function Uc(i,e){let t=Ng[e];t===void 0&&(t=new Int32Array(e),Ng[e]=t);for(let r=0;r!==e;++r)t[r]=i.allocateTextureUnit();return t}function OM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function BM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function VM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function GM(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;kg.set(r),i.uniformMatrix2fv(this.addr,!1,kg),sn(t,r)}}function HM(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;Fg.set(r),i.uniformMatrix3fv(this.addr,!1,Fg),sn(t,r)}}function WM(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;Ug.set(r),i.uniformMatrix4fv(this.addr,!1,Ug),sn(t,r)}}function XM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function qM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function YM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function $M(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function KM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function JM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function ZM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function QM(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o);let a;this.type===i.SAMPLER_2D_SHADOW?(Dg.compareFunction=k0,a=Dg):a=Z0,t.setTexture2D(e||a,o)}function eE(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||ev,o)}function tE(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||tv,o)}function nE(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Q0,o)}function iE(i){switch(i){case 5126:return OM;case 35664:return zM;case 35665:return BM;case 35666:return VM;case 35674:return GM;case 35675:return HM;case 35676:return WM;case 5124:case 35670:return XM;case 35667:case 35671:return jM;case 35668:case 35672:return qM;case 35669:case 35673:return YM;case 5125:return $M;case 36294:return KM;case 36295:return JM;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return eE;case 35680:case 36300:case 36308:case 36293:return tE;case 36289:case 36303:case 36311:case 36292:return nE}}function rE(i,e){i.uniform1fv(this.addr,e)}function sE(i,e){const t=Co(e,this.size,2);i.uniform2fv(this.addr,t)}function oE(i,e){const t=Co(e,this.size,3);i.uniform3fv(this.addr,t)}function aE(i,e){const t=Co(e,this.size,4);i.uniform4fv(this.addr,t)}function lE(i,e){const t=Co(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cE(i,e){const t=Co(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uE(i,e){const t=Co(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dE(i,e){i.uniform1iv(this.addr,e)}function hE(i,e){i.uniform2iv(this.addr,e)}function fE(i,e){i.uniform3iv(this.addr,e)}function pE(i,e){i.uniform4iv(this.addr,e)}function mE(i,e){i.uniform1uiv(this.addr,e)}function gE(i,e){i.uniform2uiv(this.addr,e)}function vE(i,e){i.uniform3uiv(this.addr,e)}function yE(i,e){i.uniform4uiv(this.addr,e)}function _E(i,e,t){const r=this.cache,o=e.length,a=Uc(t,o);rn(r,a)||(i.uniform1iv(this.addr,a),sn(r,a));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||Z0,a[c])}function xE(i,e,t){const r=this.cache,o=e.length,a=Uc(t,o);rn(r,a)||(i.uniform1iv(this.addr,a),sn(r,a));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||ev,a[c])}function SE(i,e,t){const r=this.cache,o=e.length,a=Uc(t,o);rn(r,a)||(i.uniform1iv(this.addr,a),sn(r,a));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||tv,a[c])}function ME(i,e,t){const r=this.cache,o=e.length,a=Uc(t,o);rn(r,a)||(i.uniform1iv(this.addr,a),sn(r,a));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||Q0,a[c])}function EE(i){switch(i){case 5126:return rE;case 35664:return sE;case 35665:return oE;case 35666:return aE;case 35674:return lE;case 35675:return cE;case 35676:return uE;case 5124:case 35670:return dE;case 35667:case 35671:return hE;case 35668:case 35672:return fE;case 35669:case 35673:return pE;case 5125:return mE;case 36294:return gE;case 36295:return vE;case 36296:return yE;case 35678:case 36198:case 36298:case 36306:case 35682:return _E;case 35679:case 36299:case 36307:return xE;case 35680:case 36300:case 36308:case 36293:return SE;case 36289:case 36303:case 36311:case 36292:return ME}}class wE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=iE(t.type)}}class TE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=EE(t.type)}}class AE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let a=0,c=o.length;a!==c;++a){const u=o[a];u.setValue(e,t[u.id],r)}}}const $d=/(\w+)(\])?(\[|\.)?/g;function Og(i,e){i.seq.push(e),i.map[e.id]=e}function CE(i,e,t){const r=i.name,o=r.length;for($d.lastIndex=0;;){const a=$d.exec(r),c=$d.lastIndex;let u=a[1];const h=a[2]==="]",f=a[3];if(h&&(u=u|0),f===void 0||f==="["&&c+2===o){Og(t,f===void 0?new wE(u,i,e):new TE(u,i,e));break}else{let v=t.map[u];v===void 0&&(v=new AE(u),Og(t,v)),t=v}}}class wc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);CE(a,c,this)}}setValue(e,t,r,o){const a=this.map[t];a!==void 0&&a.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let a=0,c=t.length;a!==c;++a){const u=t[a],h=r[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,a=e.length;o!==a;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function zg(i,e,t){const r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}const bE=37297;let RE=0;function PE(i,e){const t=i.split(`
`),r=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let c=o;c<a;c++){const u=c+1;r.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return r.join(`
`)}const Bg=new _t;function LE(i){Ct._getMatrix(Bg,Ct.workingColorSpace,i);const e=`mat3( ${Bg.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case Nc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vg(i,e,t){const r=i.getShaderParameter(e,i.COMPILE_STATUS),o=i.getShaderInfoLog(e).trim();if(r&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const c=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+PE(i.getShaderSource(e),c)}else return o}function DE(i,e){const t=LE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function IE(i,e){let t;switch(e){case N_:t="Linear";break;case U_:t="Reinhard";break;case F_:t="Cineon";break;case k_:t="ACESFilmic";break;case z_:t="AgX";break;case B_:t="Neutral";break;case O_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const tc=new V;function NE(){Ct.getLuminanceCoefficients(tc);const i=tc.x.toFixed(4),e=tc.y.toFixed(4),t=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function FE(i){const e=[];for(const t in i){const r=i[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function kE(i,e){const t={},r=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const a=i.getActiveAttrib(e,o),c=a.name;let u=1;a.type===i.FLOAT_MAT2&&(u=2),a.type===i.FLOAT_MAT3&&(u=3),a.type===i.FLOAT_MAT4&&(u=4),t[c]={type:a.type,location:i.getAttribLocation(e,c),locationSize:u}}return t}function ma(i){return i!==""}function Gg(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const OE=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(OE,BE)}const zE=new Map;function BE(i,e){let t=xt[e];if(t===void 0){const r=zE.get(e);if(r!==void 0)t=xt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return jh(t)}const VE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wg(i){return i.replace(VE,GE)}function GE(i,e,t,r){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Xg(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function HE(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===w0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===f_?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function WE(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case go:case vo:e="ENVMAP_TYPE_CUBE";break;case Ic:e="ENVMAP_TYPE_CUBE_UV";break}return e}function XE(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vo:e="ENVMAP_MODE_REFRACTION";break}return e}function jE(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case T0:e="ENVMAP_BLENDING_MULTIPLY";break;case D_:e="ENVMAP_BLENDING_MIX";break;case I_:e="ENVMAP_BLENDING_ADD";break}return e}function qE(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function YE(i,e,t,r){const o=i.getContext(),a=t.defines;let c=t.vertexShader,u=t.fragmentShader;const h=HE(t),f=WE(t),p=XE(t),v=jE(t),g=qE(t),y=UE(t),M=FE(a),E=o.createProgram();let S,x,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ma).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ma).join(`
`),x.length>0&&(x+=`
`)):(S=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),x=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dr?"#define TONE_MAPPING":"",t.toneMapping!==Dr?xt.tonemapping_pars_fragment:"",t.toneMapping!==Dr?IE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,DE("linearToOutputTexel",t.outputColorSpace),NE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),c=jh(c),c=Gg(c,t),c=Hg(c,t),u=jh(u),u=Gg(u,t),u=Hg(u,t),c=Wg(c),u=Wg(u),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",t.glslVersion===ig?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ig?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const C=b+S+c,w=b+x+u,G=zg(o,o.VERTEX_SHADER,C),I=zg(o,o.FRAGMENT_SHADER,w);o.attachShader(E,G),o.attachShader(E,I),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function N(U){if(i.debug.checkShaderErrors){const Y=o.getProgramInfoLog(E).trim(),j=o.getShaderInfoLog(G).trim(),ne=o.getShaderInfoLog(I).trim();let he=!0,ae=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(he=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,E,G,I);else{const de=Vg(o,G,"vertex"),W=Vg(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Y+`
`+de+`
`+W)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(j===""||ne==="")&&(ae=!1);ae&&(U.diagnostics={runnable:he,programLog:Y,vertexShader:{log:j,prefix:S},fragmentShader:{log:ne,prefix:x}})}o.deleteShader(G),o.deleteShader(I),k=new wc(o,E),R=kE(o,E)}let k;this.getUniforms=function(){return k===void 0&&N(this),k};let R;this.getAttributes=function(){return R===void 0&&N(this),R};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=o.getProgramParameter(E,bE)),T},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RE++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=G,this.fragmentShader=I,this}let $E=0;class KE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),a=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new JE(e),t.set(e,r)),r}}class JE{constructor(e){this.id=$E++,this.code=e,this.usedTimes=0}}function ZE(i,e,t,r,o,a,c){const u=new G0,h=new KE,f=new Set,p=[],v=o.logarithmicDepthBuffer,g=o.vertexTextures;let y=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(R){return f.add(R),R===0?"uv":`uv${R}`}function S(R,T,U,Y,j){const ne=Y.fog,he=j.geometry,ae=R.isMeshStandardMaterial?Y.environment:null,de=(R.isMeshStandardMaterial?t:e).get(R.envMap||ae),W=de&&de.mapping===Ic?de.image.height:null,X=M[R.type];R.precision!==null&&(y=o.getMaxPrecision(R.precision),y!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",y,"instead."));const $=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,F=$!==void 0?$.length:0;let Q=0;he.morphAttributes.position!==void 0&&(Q=1),he.morphAttributes.normal!==void 0&&(Q=2),he.morphAttributes.color!==void 0&&(Q=3);let pe,ee,ce,ve;if(X){const Tt=Ai[X];pe=Tt.vertexShader,ee=Tt.fragmentShader}else pe=R.vertexShader,ee=R.fragmentShader,h.update(R),ce=h.getVertexShaderID(R),ve=h.getFragmentShaderID(R);const fe=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ie=j.isInstancedMesh===!0,He=j.isBatchedMesh===!0,ct=!!R.map,_e=!!R.matcap,Te=!!de,z=!!R.aoMap,et=!!R.lightMap,Ae=!!R.bumpMap,We=!!R.normalMap,De=!!R.displacementMap,st=!!R.emissiveMap,ze=!!R.metalnessMap,D=!!R.roughnessMap,P=R.anisotropy>0,ie=R.clearcoat>0,me=R.dispersion>0,xe=R.iridescence>0,ge=R.sheen>0,Je=R.transmission>0,Ne=P&&!!R.anisotropyMap,Xe=ie&&!!R.clearcoatMap,vt=ie&&!!R.clearcoatNormalMap,Ce=ie&&!!R.clearcoatRoughnessMap,qe=xe&&!!R.iridescenceMap,lt=xe&&!!R.iridescenceThicknessMap,ut=ge&&!!R.sheenColorMap,Ye=ge&&!!R.sheenRoughnessMap,St=!!R.specularMap,pt=!!R.specularColorMap,Lt=!!R.specularIntensityMap,K=Je&&!!R.transmissionMap,Ue=Je&&!!R.thicknessMap,ue=!!R.gradientMap,ye=!!R.alphaMap,Be=R.alphaTest>0,Oe=!!R.alphaHash,mt=!!R.extensions;let kt=Dr;R.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(kt=i.toneMapping);const Qt={shaderID:X,shaderType:R.type,shaderName:R.name,vertexShader:pe,fragmentShader:ee,defines:R.defines,customVertexShaderID:ce,customFragmentShaderID:ve,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:y,batching:He,batchingColor:He&&j._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&j.instanceColor!==null,instancingMorph:Ie&&j.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Eo,alphaToCoverage:!!R.alphaToCoverage,map:ct,matcap:_e,envMap:Te,envMapMode:Te&&de.mapping,envMapCubeUVHeight:W,aoMap:z,lightMap:et,bumpMap:Ae,normalMap:We,displacementMap:g&&De,emissiveMap:st,normalMapObjectSpace:We&&R.normalMapType===W_,normalMapTangentSpace:We&&R.normalMapType===F0,metalnessMap:ze,roughnessMap:D,anisotropy:P,anisotropyMap:Ne,clearcoat:ie,clearcoatMap:Xe,clearcoatNormalMap:vt,clearcoatRoughnessMap:Ce,dispersion:me,iridescence:xe,iridescenceMap:qe,iridescenceThicknessMap:lt,sheen:ge,sheenColorMap:ut,sheenRoughnessMap:Ye,specularMap:St,specularColorMap:pt,specularIntensityMap:Lt,transmission:Je,transmissionMap:K,thicknessMap:Ue,gradientMap:ue,opaque:R.transparent===!1&&R.blending===co&&R.alphaToCoverage===!1,alphaMap:ye,alphaTest:Be,alphaHash:Oe,combine:R.combine,mapUv:ct&&E(R.map.channel),aoMapUv:z&&E(R.aoMap.channel),lightMapUv:et&&E(R.lightMap.channel),bumpMapUv:Ae&&E(R.bumpMap.channel),normalMapUv:We&&E(R.normalMap.channel),displacementMapUv:De&&E(R.displacementMap.channel),emissiveMapUv:st&&E(R.emissiveMap.channel),metalnessMapUv:ze&&E(R.metalnessMap.channel),roughnessMapUv:D&&E(R.roughnessMap.channel),anisotropyMapUv:Ne&&E(R.anisotropyMap.channel),clearcoatMapUv:Xe&&E(R.clearcoatMap.channel),clearcoatNormalMapUv:vt&&E(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&E(R.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&E(R.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&E(R.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&E(R.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&E(R.sheenRoughnessMap.channel),specularMapUv:St&&E(R.specularMap.channel),specularColorMapUv:pt&&E(R.specularColorMap.channel),specularIntensityMapUv:Lt&&E(R.specularIntensityMap.channel),transmissionMapUv:K&&E(R.transmissionMap.channel),thicknessMapUv:Ue&&E(R.thicknessMap.channel),alphaMapUv:ye&&E(R.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(We||P),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!he.attributes.uv&&(ct||ye),fog:!!ne,useFog:R.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Se,skinning:j.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:ct&&R.map.isVideoTexture===!0&&Ct.getTransfer(R.map.colorSpace)===It,decodeVideoTextureEmissive:st&&R.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(R.emissiveMap.colorSpace)===It,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Ci,flipSided:R.side===Cn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:mt&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&R.extensions.multiDraw===!0||He)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Qt.vertexUv1s=f.has(1),Qt.vertexUv2s=f.has(2),Qt.vertexUv3s=f.has(3),f.clear(),Qt}function x(R){const T=[];if(R.shaderID?T.push(R.shaderID):(T.push(R.customVertexShaderID),T.push(R.customFragmentShaderID)),R.defines!==void 0)for(const U in R.defines)T.push(U),T.push(R.defines[U]);return R.isRawShaderMaterial===!1&&(b(T,R),C(T,R),T.push(i.outputColorSpace)),T.push(R.customProgramCacheKey),T.join()}function b(R,T){R.push(T.precision),R.push(T.outputColorSpace),R.push(T.envMapMode),R.push(T.envMapCubeUVHeight),R.push(T.mapUv),R.push(T.alphaMapUv),R.push(T.lightMapUv),R.push(T.aoMapUv),R.push(T.bumpMapUv),R.push(T.normalMapUv),R.push(T.displacementMapUv),R.push(T.emissiveMapUv),R.push(T.metalnessMapUv),R.push(T.roughnessMapUv),R.push(T.anisotropyMapUv),R.push(T.clearcoatMapUv),R.push(T.clearcoatNormalMapUv),R.push(T.clearcoatRoughnessMapUv),R.push(T.iridescenceMapUv),R.push(T.iridescenceThicknessMapUv),R.push(T.sheenColorMapUv),R.push(T.sheenRoughnessMapUv),R.push(T.specularMapUv),R.push(T.specularColorMapUv),R.push(T.specularIntensityMapUv),R.push(T.transmissionMapUv),R.push(T.thicknessMapUv),R.push(T.combine),R.push(T.fogExp2),R.push(T.sizeAttenuation),R.push(T.morphTargetsCount),R.push(T.morphAttributeCount),R.push(T.numDirLights),R.push(T.numPointLights),R.push(T.numSpotLights),R.push(T.numSpotLightMaps),R.push(T.numHemiLights),R.push(T.numRectAreaLights),R.push(T.numDirLightShadows),R.push(T.numPointLightShadows),R.push(T.numSpotLightShadows),R.push(T.numSpotLightShadowsWithMaps),R.push(T.numLightProbes),R.push(T.shadowMapType),R.push(T.toneMapping),R.push(T.numClippingPlanes),R.push(T.numClipIntersection),R.push(T.depthPacking)}function C(R,T){u.disableAll(),T.supportsVertexTextures&&u.enable(0),T.instancing&&u.enable(1),T.instancingColor&&u.enable(2),T.instancingMorph&&u.enable(3),T.matcap&&u.enable(4),T.envMap&&u.enable(5),T.normalMapObjectSpace&&u.enable(6),T.normalMapTangentSpace&&u.enable(7),T.clearcoat&&u.enable(8),T.iridescence&&u.enable(9),T.alphaTest&&u.enable(10),T.vertexColors&&u.enable(11),T.vertexAlphas&&u.enable(12),T.vertexUv1s&&u.enable(13),T.vertexUv2s&&u.enable(14),T.vertexUv3s&&u.enable(15),T.vertexTangents&&u.enable(16),T.anisotropy&&u.enable(17),T.alphaHash&&u.enable(18),T.batching&&u.enable(19),T.dispersion&&u.enable(20),T.batchingColor&&u.enable(21),R.push(u.mask),u.disableAll(),T.fog&&u.enable(0),T.useFog&&u.enable(1),T.flatShading&&u.enable(2),T.logarithmicDepthBuffer&&u.enable(3),T.reverseDepthBuffer&&u.enable(4),T.skinning&&u.enable(5),T.morphTargets&&u.enable(6),T.morphNormals&&u.enable(7),T.morphColors&&u.enable(8),T.premultipliedAlpha&&u.enable(9),T.shadowMapEnabled&&u.enable(10),T.doubleSided&&u.enable(11),T.flipSided&&u.enable(12),T.useDepthPacking&&u.enable(13),T.dithering&&u.enable(14),T.transmission&&u.enable(15),T.sheen&&u.enable(16),T.opaque&&u.enable(17),T.pointsUvs&&u.enable(18),T.decodeVideoTexture&&u.enable(19),T.decodeVideoTextureEmissive&&u.enable(20),T.alphaToCoverage&&u.enable(21),R.push(u.mask)}function w(R){const T=M[R.type];let U;if(T){const Y=Ai[T];U=Ux.clone(Y.uniforms)}else U=R.uniforms;return U}function G(R,T){let U;for(let Y=0,j=p.length;Y<j;Y++){const ne=p[Y];if(ne.cacheKey===T){U=ne,++U.usedTimes;break}}return U===void 0&&(U=new YE(i,T,R,a),p.push(U)),U}function I(R){if(--R.usedTimes===0){const T=p.indexOf(R);p[T]=p[p.length-1],p.pop(),R.destroy()}}function N(R){h.remove(R)}function k(){h.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:w,acquireProgram:G,releaseProgram:I,releaseShaderCache:N,programs:p,dispose:k}}function QE(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let u=i.get(c);return u===void 0&&(u={},i.set(c,u)),u}function r(c){i.delete(c)}function o(c,u,h){i.get(c)[u]=h}function a(){i=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:a}}function ew(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qg(){const i=[];let e=0;const t=[],r=[],o=[];function a(){e=0,t.length=0,r.length=0,o.length=0}function c(v,g,y,M,E,S){let x=i[e];return x===void 0?(x={id:v.id,object:v,geometry:g,material:y,groupOrder:M,renderOrder:v.renderOrder,z:E,group:S},i[e]=x):(x.id=v.id,x.object=v,x.geometry=g,x.material=y,x.groupOrder=M,x.renderOrder=v.renderOrder,x.z=E,x.group=S),e++,x}function u(v,g,y,M,E,S){const x=c(v,g,y,M,E,S);y.transmission>0?r.push(x):y.transparent===!0?o.push(x):t.push(x)}function h(v,g,y,M,E,S){const x=c(v,g,y,M,E,S);y.transmission>0?r.unshift(x):y.transparent===!0?o.unshift(x):t.unshift(x)}function f(v,g){t.length>1&&t.sort(v||ew),r.length>1&&r.sort(g||jg),o.length>1&&o.sort(g||jg)}function p(){for(let v=e,g=i.length;v<g;v++){const y=i[v];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:o,init:a,push:u,unshift:h,finish:p,sort:f}}function tw(){let i=new WeakMap;function e(r,o){const a=i.get(r);let c;return a===void 0?(c=new qg,i.set(r,[c])):o>=a.length?(c=new qg,a.push(c)):c=a[o],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function nw(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new gt};break;case"SpotLight":t={position:new V,direction:new V,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function iw(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let rw=0;function sw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ow(i){const e=new nw,t=iw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new V);const o=new V,a=new Nt,c=new Nt;function u(f){let p=0,v=0,g=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let y=0,M=0,E=0,S=0,x=0,b=0,C=0,w=0,G=0,I=0,N=0;f.sort(sw);for(let R=0,T=f.length;R<T;R++){const U=f[R],Y=U.color,j=U.intensity,ne=U.distance,he=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)p+=Y.r*j,v+=Y.g*j,g+=Y.b*j;else if(U.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(U.sh.coefficients[ae],j);N++}else if(U.isDirectionalLight){const ae=e.get(U);if(ae.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const de=U.shadow,W=t.get(U);W.shadowIntensity=de.intensity,W.shadowBias=de.bias,W.shadowNormalBias=de.normalBias,W.shadowRadius=de.radius,W.shadowMapSize=de.mapSize,r.directionalShadow[y]=W,r.directionalShadowMap[y]=he,r.directionalShadowMatrix[y]=U.shadow.matrix,b++}r.directional[y]=ae,y++}else if(U.isSpotLight){const ae=e.get(U);ae.position.setFromMatrixPosition(U.matrixWorld),ae.color.copy(Y).multiplyScalar(j),ae.distance=ne,ae.coneCos=Math.cos(U.angle),ae.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ae.decay=U.decay,r.spot[E]=ae;const de=U.shadow;if(U.map&&(r.spotLightMap[G]=U.map,G++,de.updateMatrices(U),U.castShadow&&I++),r.spotLightMatrix[E]=de.matrix,U.castShadow){const W=t.get(U);W.shadowIntensity=de.intensity,W.shadowBias=de.bias,W.shadowNormalBias=de.normalBias,W.shadowRadius=de.radius,W.shadowMapSize=de.mapSize,r.spotShadow[E]=W,r.spotShadowMap[E]=he,w++}E++}else if(U.isRectAreaLight){const ae=e.get(U);ae.color.copy(Y).multiplyScalar(j),ae.halfWidth.set(U.width*.5,0,0),ae.halfHeight.set(0,U.height*.5,0),r.rectArea[S]=ae,S++}else if(U.isPointLight){const ae=e.get(U);if(ae.color.copy(U.color).multiplyScalar(U.intensity),ae.distance=U.distance,ae.decay=U.decay,U.castShadow){const de=U.shadow,W=t.get(U);W.shadowIntensity=de.intensity,W.shadowBias=de.bias,W.shadowNormalBias=de.normalBias,W.shadowRadius=de.radius,W.shadowMapSize=de.mapSize,W.shadowCameraNear=de.camera.near,W.shadowCameraFar=de.camera.far,r.pointShadow[M]=W,r.pointShadowMap[M]=he,r.pointShadowMatrix[M]=U.shadow.matrix,C++}r.point[M]=ae,M++}else if(U.isHemisphereLight){const ae=e.get(U);ae.skyColor.copy(U.color).multiplyScalar(j),ae.groundColor.copy(U.groundColor).multiplyScalar(j),r.hemi[x]=ae,x++}}S>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Fe.LTC_FLOAT_1,r.rectAreaLTC2=Fe.LTC_FLOAT_2):(r.rectAreaLTC1=Fe.LTC_HALF_1,r.rectAreaLTC2=Fe.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=v,r.ambient[2]=g;const k=r.hash;(k.directionalLength!==y||k.pointLength!==M||k.spotLength!==E||k.rectAreaLength!==S||k.hemiLength!==x||k.numDirectionalShadows!==b||k.numPointShadows!==C||k.numSpotShadows!==w||k.numSpotMaps!==G||k.numLightProbes!==N)&&(r.directional.length=y,r.spot.length=E,r.rectArea.length=S,r.point.length=M,r.hemi.length=x,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=w+G-I,r.spotLightMap.length=G,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=N,k.directionalLength=y,k.pointLength=M,k.spotLength=E,k.rectAreaLength=S,k.hemiLength=x,k.numDirectionalShadows=b,k.numPointShadows=C,k.numSpotShadows=w,k.numSpotMaps=G,k.numLightProbes=N,r.version=rw++)}function h(f,p){let v=0,g=0,y=0,M=0,E=0;const S=p.matrixWorldInverse;for(let x=0,b=f.length;x<b;x++){const C=f[x];if(C.isDirectionalLight){const w=r.directional[v];w.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),v++}else if(C.isSpotLight){const w=r.spot[y];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),y++}else if(C.isRectAreaLight){const w=r.rectArea[M];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),c.identity(),a.copy(C.matrixWorld),a.premultiply(S),c.extractRotation(a),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),M++}else if(C.isPointLight){const w=r.point[g];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),g++}else if(C.isHemisphereLight){const w=r.hemi[E];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(S),E++}}}return{setup:u,setupView:h,state:r}}function Yg(i){const e=new ow(i),t=[],r=[];function o(p){f.camera=p,t.length=0,r.length=0}function a(p){t.push(p)}function c(p){r.push(p)}function u(){e.setup(t)}function h(p){e.setupView(t,p)}const f={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:c}}function aw(i){let e=new WeakMap;function t(o,a=0){const c=e.get(o);let u;return c===void 0?(u=new Yg(i),e.set(o,[u])):a>=c.length?(u=new Yg(i),c.push(u)):u=c[a],u}function r(){e=new WeakMap}return{get:t,dispose:r}}class lw extends Ao{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=G_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cw extends Ao{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const uw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dw=`uniform sampler2D shadow_pass;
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
}`;function hw(i,e,t){let r=new uf;const o=new ke,a=new ke,c=new qt,u=new lw({depthPacking:H_}),h=new cw,f={},p=t.maxTextureSize,v={[Ir]:Cn,[Cn]:Ir,[Ci]:Ci},g=new er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:uw,fragmentShader:dw}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const M=new kn;M.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Ve(M,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=w0;let x=this.type;this.render=function(I,N,k){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;const R=i.getRenderTarget(),T=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Lr),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const j=x!==Yi&&this.type===Yi,ne=x===Yi&&this.type!==Yi;for(let he=0,ae=I.length;he<ae;he++){const de=I[he],W=de.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const X=W.getFrameExtents();if(o.multiply(X),a.copy(W.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(a.x=Math.floor(p/X.x),o.x=a.x*X.x,W.mapSize.x=a.x),o.y>p&&(a.y=Math.floor(p/X.y),o.y=a.y*X.y,W.mapSize.y=a.y)),W.map===null||j===!0||ne===!0){const F=this.type!==Yi?{minFilter:jn,magFilter:jn}:{};W.map!==null&&W.map.dispose(),W.map=new us(o.x,o.y,F),W.map.texture.name=de.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const $=W.getViewportCount();for(let F=0;F<$;F++){const Q=W.getViewport(F);c.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),Y.viewport(c),W.updateMatrices(de,F),r=W.getFrustum(),w(N,k,W.camera,de,this.type)}W.isPointLightShadow!==!0&&this.type===Yi&&b(W,k),W.needsUpdate=!1}x=this.type,S.needsUpdate=!1,i.setRenderTarget(R,T,U)};function b(I,N){const k=e.update(E);g.defines.VSM_SAMPLES!==I.blurSamples&&(g.defines.VSM_SAMPLES=I.blurSamples,y.defines.VSM_SAMPLES=I.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new us(o.x,o.y)),g.uniforms.shadow_pass.value=I.map.texture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(N,null,k,g,E,null),y.uniforms.shadow_pass.value=I.mapPass.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(N,null,k,y,E,null)}function C(I,N,k,R){let T=null;const U=k.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(U!==void 0)T=U;else if(T=k.isPointLight===!0?h:u,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const Y=T.uuid,j=N.uuid;let ne=f[Y];ne===void 0&&(ne={},f[Y]=ne);let he=ne[j];he===void 0&&(he=T.clone(),ne[j]=he,N.addEventListener("dispose",G)),T=he}if(T.visible=N.visible,T.wireframe=N.wireframe,R===Yi?T.side=N.shadowSide!==null?N.shadowSide:N.side:T.side=N.shadowSide!==null?N.shadowSide:v[N.side],T.alphaMap=N.alphaMap,T.alphaTest=N.alphaTest,T.map=N.map,T.clipShadows=N.clipShadows,T.clippingPlanes=N.clippingPlanes,T.clipIntersection=N.clipIntersection,T.displacementMap=N.displacementMap,T.displacementScale=N.displacementScale,T.displacementBias=N.displacementBias,T.wireframeLinewidth=N.wireframeLinewidth,T.linewidth=N.linewidth,k.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const Y=i.properties.get(T);Y.light=k}return T}function w(I,N,k,R,T){if(I.visible===!1)return;if(I.layers.test(N.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===Yi)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,I.matrixWorld);const j=e.update(I),ne=I.material;if(Array.isArray(ne)){const he=j.groups;for(let ae=0,de=he.length;ae<de;ae++){const W=he[ae],X=ne[W.materialIndex];if(X&&X.visible){const $=C(I,X,R,T);I.onBeforeShadow(i,I,N,k,j,$,W),i.renderBufferDirect(k,null,j,$,I,W),I.onAfterShadow(i,I,N,k,j,$,W)}}}else if(ne.visible){const he=C(I,ne,R,T);I.onBeforeShadow(i,I,N,k,j,he,null),i.renderBufferDirect(k,null,j,he,I,null),I.onAfterShadow(i,I,N,k,j,he,null)}}const Y=I.children;for(let j=0,ne=Y.length;j<ne;j++)w(Y[j],N,k,R,T)}function G(I){I.target.removeEventListener("dispose",G);for(const k in f){const R=f[k],T=I.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}const fw={[ch]:uh,[dh]:ph,[hh]:mh,[mo]:fh,[uh]:ch,[ph]:dh,[mh]:hh,[fh]:mo};function pw(i,e){function t(){let K=!1;const Ue=new qt;let ue=null;const ye=new qt(0,0,0,0);return{setMask:function(Be){ue!==Be&&!K&&(i.colorMask(Be,Be,Be,Be),ue=Be)},setLocked:function(Be){K=Be},setClear:function(Be,Oe,mt,kt,Qt){Qt===!0&&(Be*=kt,Oe*=kt,mt*=kt),Ue.set(Be,Oe,mt,kt),ye.equals(Ue)===!1&&(i.clearColor(Be,Oe,mt,kt),ye.copy(Ue))},reset:function(){K=!1,ue=null,ye.set(-1,0,0,0)}}}function r(){let K=!1,Ue=!1,ue=null,ye=null,Be=null;return{setReversed:function(Oe){if(Ue!==Oe){const mt=e.get("EXT_clip_control");Ue?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT);const kt=Be;Be=null,this.setClear(kt)}Ue=Oe},getReversed:function(){return Ue},setTest:function(Oe){Oe?fe(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(Oe){ue!==Oe&&!K&&(i.depthMask(Oe),ue=Oe)},setFunc:function(Oe){if(Ue&&(Oe=fw[Oe]),ye!==Oe){switch(Oe){case ch:i.depthFunc(i.NEVER);break;case uh:i.depthFunc(i.ALWAYS);break;case dh:i.depthFunc(i.LESS);break;case mo:i.depthFunc(i.LEQUAL);break;case hh:i.depthFunc(i.EQUAL);break;case fh:i.depthFunc(i.GEQUAL);break;case ph:i.depthFunc(i.GREATER);break;case mh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Oe}},setLocked:function(Oe){K=Oe},setClear:function(Oe){Be!==Oe&&(Ue&&(Oe=1-Oe),i.clearDepth(Oe),Be=Oe)},reset:function(){K=!1,ue=null,ye=null,Be=null,Ue=!1}}}function o(){let K=!1,Ue=null,ue=null,ye=null,Be=null,Oe=null,mt=null,kt=null,Qt=null;return{setTest:function(Tt){K||(Tt?fe(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Tt){Ue!==Tt&&!K&&(i.stencilMask(Tt),Ue=Tt)},setFunc:function(Tt,Rn,Sn){(ue!==Tt||ye!==Rn||Be!==Sn)&&(i.stencilFunc(Tt,Rn,Sn),ue=Tt,ye=Rn,Be=Sn)},setOp:function(Tt,Rn,Sn){(Oe!==Tt||mt!==Rn||kt!==Sn)&&(i.stencilOp(Tt,Rn,Sn),Oe=Tt,mt=Rn,kt=Sn)},setLocked:function(Tt){K=Tt},setClear:function(Tt){Qt!==Tt&&(i.clearStencil(Tt),Qt=Tt)},reset:function(){K=!1,Ue=null,ue=null,ye=null,Be=null,Oe=null,mt=null,kt=null,Qt=null}}}const a=new t,c=new r,u=new o,h=new WeakMap,f=new WeakMap;let p={},v={},g=new WeakMap,y=[],M=null,E=!1,S=null,x=null,b=null,C=null,w=null,G=null,I=null,N=new gt(0,0,0),k=0,R=!1,T=null,U=null,Y=null,j=null,ne=null;const he=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,de=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(W)[1]),ae=de>=1):W.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),ae=de>=2);let X=null,$={};const F=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),pe=new qt().fromArray(F),ee=new qt().fromArray(Q);function ce(K,Ue,ue,ye){const Be=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(K,Oe),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<ue;mt++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Ue,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(Ue+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Oe}const ve={};ve[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),fe(i.DEPTH_TEST),c.setFunc(mo),Ae(!1),We(Jm),fe(i.CULL_FACE),z(Lr);function fe(K){p[K]!==!0&&(i.enable(K),p[K]=!0)}function Se(K){p[K]!==!1&&(i.disable(K),p[K]=!1)}function Ie(K,Ue){return v[K]!==Ue?(i.bindFramebuffer(K,Ue),v[K]=Ue,K===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=Ue),K===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=Ue),!0):!1}function He(K,Ue){let ue=y,ye=!1;if(K){ue=g.get(Ue),ue===void 0&&(ue=[],g.set(Ue,ue));const Be=K.textures;if(ue.length!==Be.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,mt=Be.length;Oe<mt;Oe++)ue[Oe]=i.COLOR_ATTACHMENT0+Oe;ue.length=Be.length,ye=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ue)}function ct(K){return M!==K?(i.useProgram(K),M=K,!0):!1}const _e={[is]:i.FUNC_ADD,[m_]:i.FUNC_SUBTRACT,[g_]:i.FUNC_REVERSE_SUBTRACT};_e[v_]=i.MIN,_e[y_]=i.MAX;const Te={[__]:i.ZERO,[x_]:i.ONE,[S_]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[C_]:i.SRC_ALPHA_SATURATE,[T_]:i.DST_COLOR,[E_]:i.DST_ALPHA,[M_]:i.ONE_MINUS_SRC_COLOR,[lh]:i.ONE_MINUS_SRC_ALPHA,[A_]:i.ONE_MINUS_DST_COLOR,[w_]:i.ONE_MINUS_DST_ALPHA,[b_]:i.CONSTANT_COLOR,[R_]:i.ONE_MINUS_CONSTANT_COLOR,[P_]:i.CONSTANT_ALPHA,[L_]:i.ONE_MINUS_CONSTANT_ALPHA};function z(K,Ue,ue,ye,Be,Oe,mt,kt,Qt,Tt){if(K===Lr){E===!0&&(Se(i.BLEND),E=!1);return}if(E===!1&&(fe(i.BLEND),E=!0),K!==p_){if(K!==S||Tt!==R){if((x!==is||w!==is)&&(i.blendEquation(i.FUNC_ADD),x=is,w=is),Tt)switch(K){case co:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zm:i.blendFunc(i.ONE,i.ONE);break;case Qm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eg:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zm:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eg:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}b=null,C=null,G=null,I=null,N.set(0,0,0),k=0,S=K,R=Tt}return}Be=Be||Ue,Oe=Oe||ue,mt=mt||ye,(Ue!==x||Be!==w)&&(i.blendEquationSeparate(_e[Ue],_e[Be]),x=Ue,w=Be),(ue!==b||ye!==C||Oe!==G||mt!==I)&&(i.blendFuncSeparate(Te[ue],Te[ye],Te[Oe],Te[mt]),b=ue,C=ye,G=Oe,I=mt),(kt.equals(N)===!1||Qt!==k)&&(i.blendColor(kt.r,kt.g,kt.b,Qt),N.copy(kt),k=Qt),S=K,R=!1}function et(K,Ue){K.side===Ci?Se(i.CULL_FACE):fe(i.CULL_FACE);let ue=K.side===Cn;Ue&&(ue=!ue),Ae(ue),K.blending===co&&K.transparent===!1?z(Lr):z(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),c.setFunc(K.depthFunc),c.setTest(K.depthTest),c.setMask(K.depthWrite),a.setMask(K.colorWrite);const ye=K.stencilWrite;u.setTest(ye),ye&&(u.setMask(K.stencilWriteMask),u.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),u.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),st(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(K){T!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),T=K)}function We(K){K!==d_?(fe(i.CULL_FACE),K!==U&&(K===Jm?i.cullFace(i.BACK):K===h_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),U=K}function De(K){K!==Y&&(ae&&i.lineWidth(K),Y=K)}function st(K,Ue,ue){K?(fe(i.POLYGON_OFFSET_FILL),(j!==Ue||ne!==ue)&&(i.polygonOffset(Ue,ue),j=Ue,ne=ue)):Se(i.POLYGON_OFFSET_FILL)}function ze(K){K?fe(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function D(K){K===void 0&&(K=i.TEXTURE0+he-1),X!==K&&(i.activeTexture(K),X=K)}function P(K,Ue,ue){ue===void 0&&(X===null?ue=i.TEXTURE0+he-1:ue=X);let ye=$[ue];ye===void 0&&(ye={type:void 0,texture:void 0},$[ue]=ye),(ye.type!==K||ye.texture!==Ue)&&(X!==ue&&(i.activeTexture(ue),X=ue),i.bindTexture(K,Ue||ve[K]),ye.type=K,ye.texture=Ue)}function ie(){const K=$[X];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function me(){try{i.compressedTexImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function xe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ge(){try{i.texSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Je(){try{i.texSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ne(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function vt(){try{i.texStorage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ce(){try{i.texStorage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function qe(){try{i.texImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function lt(){try{i.texImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ut(K){pe.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),pe.copy(K))}function Ye(K){ee.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),ee.copy(K))}function St(K,Ue){let ue=f.get(Ue);ue===void 0&&(ue=new WeakMap,f.set(Ue,ue));let ye=ue.get(K);ye===void 0&&(ye=i.getUniformBlockIndex(Ue,K.name),ue.set(K,ye))}function pt(K,Ue){const ye=f.get(Ue).get(K);h.get(Ue)!==ye&&(i.uniformBlockBinding(Ue,ye,K.__bindingPointIndex),h.set(Ue,ye))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},X=null,$={},v={},g=new WeakMap,y=[],M=null,E=!1,S=null,x=null,b=null,C=null,w=null,G=null,I=null,N=new gt(0,0,0),k=0,R=!1,T=null,U=null,Y=null,j=null,ne=null,pe.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:fe,disable:Se,bindFramebuffer:Ie,drawBuffers:He,useProgram:ct,setBlending:z,setMaterial:et,setFlipSided:Ae,setCullFace:We,setLineWidth:De,setPolygonOffset:st,setScissorTest:ze,activeTexture:D,bindTexture:P,unbindTexture:ie,compressedTexImage2D:me,compressedTexImage3D:xe,texImage2D:qe,texImage3D:lt,updateUBOMapping:St,uniformBlockBinding:pt,texStorage2D:vt,texStorage3D:Ce,texSubImage2D:ge,texSubImage3D:Je,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Xe,scissor:ut,viewport:Ye,reset:Lt}}function $g(i,e,t,r){const o=mw(r);switch(t){case P0:return i*e;case D0:return i*e;case I0:return i*e*2;case sf:return i*e/o.components*o.byteLength;case of:return i*e/o.components*o.byteLength;case N0:return i*e*2/o.components*o.byteLength;case af:return i*e*2/o.components*o.byteLength;case L0:return i*e*3/o.components*o.byteLength;case yi:return i*e*4/o.components*o.byteLength;case lf:return i*e*4/o.components*o.byteLength;case _c:case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sh:case Eh:return Math.max(i,16)*Math.max(e,8)/4;case xh:case Mh:return Math.max(i,8)*Math.max(e,8)/2;case wh:case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Vh:case Gh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case U0:case Hh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wh:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mw(i){switch(i){case Qi:case C0:return{byteLength:1,components:1};case Ma:case b0:case ba:return{byteLength:2,components:1};case nf:case rf:return{byteLength:2,components:4};case cs:case tf:case Pi:return{byteLength:4,components:1};case R0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gw(i,e,t,r,o,a,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ke,p=new WeakMap;let v;const g=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,P){return y?new OffscreenCanvas(D,P):Rc("canvas")}function E(D,P,ie){let me=1;const xe=ze(D);if((xe.width>ie||xe.height>ie)&&(me=ie/Math.max(xe.width,xe.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ge=Math.floor(me*xe.width),Je=Math.floor(me*xe.height);v===void 0&&(v=M(ge,Je));const Ne=P?M(ge,Je):v;return Ne.width=ge,Ne.height=Je,Ne.getContext("2d").drawImage(D,0,0,ge,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+ge+"x"+Je+")."),Ne}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),D;return D}function S(D){return D.generateMipmaps}function x(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(D,P,ie,me,xe=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge=P;if(P===i.RED&&(ie===i.FLOAT&&(ge=i.R32F),ie===i.HALF_FLOAT&&(ge=i.R16F),ie===i.UNSIGNED_BYTE&&(ge=i.R8)),P===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ge=i.R8UI),ie===i.UNSIGNED_SHORT&&(ge=i.R16UI),ie===i.UNSIGNED_INT&&(ge=i.R32UI),ie===i.BYTE&&(ge=i.R8I),ie===i.SHORT&&(ge=i.R16I),ie===i.INT&&(ge=i.R32I)),P===i.RG&&(ie===i.FLOAT&&(ge=i.RG32F),ie===i.HALF_FLOAT&&(ge=i.RG16F),ie===i.UNSIGNED_BYTE&&(ge=i.RG8)),P===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ge=i.RG8UI),ie===i.UNSIGNED_SHORT&&(ge=i.RG16UI),ie===i.UNSIGNED_INT&&(ge=i.RG32UI),ie===i.BYTE&&(ge=i.RG8I),ie===i.SHORT&&(ge=i.RG16I),ie===i.INT&&(ge=i.RG32I)),P===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),ie===i.UNSIGNED_INT&&(ge=i.RGB32UI),ie===i.BYTE&&(ge=i.RGB8I),ie===i.SHORT&&(ge=i.RGB16I),ie===i.INT&&(ge=i.RGB32I)),P===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),ie===i.UNSIGNED_INT&&(ge=i.RGBA32UI),ie===i.BYTE&&(ge=i.RGBA8I),ie===i.SHORT&&(ge=i.RGBA16I),ie===i.INT&&(ge=i.RGBA32I)),P===i.RGB&&ie===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),P===i.RGBA){const Je=xe?Nc:Ct.getTransfer(me);ie===i.FLOAT&&(ge=i.RGBA32F),ie===i.HALF_FLOAT&&(ge=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(ge=Je===It?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function w(D,P){let ie;return D?P===null||P===cs||P===yo?ie=i.DEPTH24_STENCIL8:P===Pi?ie=i.DEPTH32F_STENCIL8:P===Ma&&(ie=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===cs||P===yo?ie=i.DEPTH_COMPONENT24:P===Pi?ie=i.DEPTH_COMPONENT32F:P===Ma&&(ie=i.DEPTH_COMPONENT16),ie}function G(D,P){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==jn&&D.minFilter!==Ri?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function I(D){const P=D.target;P.removeEventListener("dispose",I),k(P),P.isVideoTexture&&p.delete(P)}function N(D){const P=D.target;P.removeEventListener("dispose",N),T(P)}function k(D){const P=r.get(D);if(P.__webglInit===void 0)return;const ie=D.source,me=g.get(ie);if(me){const xe=me[P.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&R(D),Object.keys(me).length===0&&g.delete(ie)}r.remove(D)}function R(D){const P=r.get(D);i.deleteTexture(P.__webglTexture);const ie=D.source,me=g.get(ie);delete me[P.__cacheKey],c.memory.textures--}function T(D){const P=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(P.__webglFramebuffer[me]))for(let xe=0;xe<P.__webglFramebuffer[me].length;xe++)i.deleteFramebuffer(P.__webglFramebuffer[me][xe]);else i.deleteFramebuffer(P.__webglFramebuffer[me]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[me])}else{if(Array.isArray(P.__webglFramebuffer))for(let me=0;me<P.__webglFramebuffer.length;me++)i.deleteFramebuffer(P.__webglFramebuffer[me]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let me=0;me<P.__webglColorRenderbuffer.length;me++)P.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[me]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const ie=D.textures;for(let me=0,xe=ie.length;me<xe;me++){const ge=r.get(ie[me]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),c.memory.textures--),r.remove(ie[me])}r.remove(D)}let U=0;function Y(){U=0}function j(){const D=U;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),U+=1,D}function ne(D){const P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function he(D,P){const ie=r.get(D);if(D.isVideoTexture&&De(D),D.isRenderTargetTexture===!1&&D.version>0&&ie.__version!==D.version){const me=D.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(ie,D,P);return}}t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+P)}function ae(D,P){const ie=r.get(D);if(D.version>0&&ie.__version!==D.version){ee(ie,D,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+P)}function de(D,P){const ie=r.get(D);if(D.version>0&&ie.__version!==D.version){ee(ie,D,P);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+P)}function W(D,P){const ie=r.get(D);if(D.version>0&&ie.__version!==D.version){ce(ie,D,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+P)}const X={[yh]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[_h]:i.MIRRORED_REPEAT},$={[jn]:i.NEAREST,[V_]:i.NEAREST_MIPMAP_NEAREST,[Ul]:i.NEAREST_MIPMAP_LINEAR,[Ri]:i.LINEAR,[Ed]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},F={[X_]:i.NEVER,[J_]:i.ALWAYS,[j_]:i.LESS,[k0]:i.LEQUAL,[q_]:i.EQUAL,[K_]:i.GEQUAL,[Y_]:i.GREATER,[$_]:i.NOTEQUAL};function Q(D,P){if(P.type===Pi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Ri||P.magFilter===Ed||P.magFilter===Ul||P.magFilter===as||P.minFilter===Ri||P.minFilter===Ed||P.minFilter===Ul||P.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,X[P.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,X[P.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,X[P.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,$[P.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,$[P.minFilter]),P.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,F[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===jn||P.minFilter!==Ul&&P.minFilter!==as||P.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||r.get(P).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),r.get(P).__currentAnisotropy=P.anisotropy}}}function pe(D,P){let ie=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",I));const me=P.source;let xe=g.get(me);xe===void 0&&(xe={},g.set(me,xe));const ge=ne(P);if(ge!==D.__cacheKey){xe[ge]===void 0&&(xe[ge]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,ie=!0),xe[ge].usedTimes++;const Je=xe[D.__cacheKey];Je!==void 0&&(xe[D.__cacheKey].usedTimes--,Je.usedTimes===0&&R(P)),D.__cacheKey=ge,D.__webglTexture=xe[ge].texture}return ie}function ee(D,P,ie){let me=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(me=i.TEXTURE_3D);const xe=pe(D,P),ge=P.source;t.bindTexture(me,D.__webglTexture,i.TEXTURE0+ie);const Je=r.get(ge);if(ge.version!==Je.__version||xe===!0){t.activeTexture(i.TEXTURE0+ie);const Ne=Ct.getPrimaries(Ct.workingColorSpace),Xe=P.colorSpace===br?null:Ct.getPrimaries(P.colorSpace),vt=P.colorSpace===br||Ne===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Ce=E(P.image,!1,o.maxTextureSize);Ce=st(P,Ce);const qe=a.convert(P.format,P.colorSpace),lt=a.convert(P.type);let ut=C(P.internalFormat,qe,lt,P.colorSpace,P.isVideoTexture);Q(me,P);let Ye;const St=P.mipmaps,pt=P.isVideoTexture!==!0,Lt=Je.__version===void 0||xe===!0,K=ge.dataReady,Ue=G(P,Ce);if(P.isDepthTexture)ut=w(P.format===_o,P.type),Lt&&(pt?t.texStorage2D(i.TEXTURE_2D,1,ut,Ce.width,Ce.height):t.texImage2D(i.TEXTURE_2D,0,ut,Ce.width,Ce.height,0,qe,lt,null));else if(P.isDataTexture)if(St.length>0){pt&&Lt&&t.texStorage2D(i.TEXTURE_2D,Ue,ut,St[0].width,St[0].height);for(let ue=0,ye=St.length;ue<ye;ue++)Ye=St[ue],pt?K&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ye.width,Ye.height,qe,lt,Ye.data):t.texImage2D(i.TEXTURE_2D,ue,ut,Ye.width,Ye.height,0,qe,lt,Ye.data);P.generateMipmaps=!1}else pt?(Lt&&t.texStorage2D(i.TEXTURE_2D,Ue,ut,Ce.width,Ce.height),K&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce.width,Ce.height,qe,lt,Ce.data)):t.texImage2D(i.TEXTURE_2D,0,ut,Ce.width,Ce.height,0,qe,lt,Ce.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){pt&&Lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ut,St[0].width,St[0].height,Ce.depth);for(let ue=0,ye=St.length;ue<ye;ue++)if(Ye=St[ue],P.format!==yi)if(qe!==null)if(pt){if(K)if(P.layerUpdates.size>0){const Be=$g(Ye.width,Ye.height,P.format,P.type);for(const Oe of P.layerUpdates){const mt=Ye.data.subarray(Oe*Be/Ye.data.BYTES_PER_ELEMENT,(Oe+1)*Be/Ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Oe,Ye.width,Ye.height,1,qe,mt)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ye.width,Ye.height,Ce.depth,qe,Ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ut,Ye.width,Ye.height,Ce.depth,0,Ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?K&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ye.width,Ye.height,Ce.depth,qe,lt,Ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ut,Ye.width,Ye.height,Ce.depth,0,qe,lt,Ye.data)}else{pt&&Lt&&t.texStorage2D(i.TEXTURE_2D,Ue,ut,St[0].width,St[0].height);for(let ue=0,ye=St.length;ue<ye;ue++)Ye=St[ue],P.format!==yi?qe!==null?pt?K&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Ye.width,Ye.height,qe,Ye.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ut,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?K&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ye.width,Ye.height,qe,lt,Ye.data):t.texImage2D(i.TEXTURE_2D,ue,ut,Ye.width,Ye.height,0,qe,lt,Ye.data)}else if(P.isDataArrayTexture)if(pt){if(Lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ut,Ce.width,Ce.height,Ce.depth),K)if(P.layerUpdates.size>0){const ue=$g(Ce.width,Ce.height,P.format,P.type);for(const ye of P.layerUpdates){const Be=Ce.data.subarray(ye*ue/Ce.data.BYTES_PER_ELEMENT,(ye+1)*ue/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,Ce.width,Ce.height,1,qe,lt,Be)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,qe,lt,Ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,Ce.width,Ce.height,Ce.depth,0,qe,lt,Ce.data);else if(P.isData3DTexture)pt?(Lt&&t.texStorage3D(i.TEXTURE_3D,Ue,ut,Ce.width,Ce.height,Ce.depth),K&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,qe,lt,Ce.data)):t.texImage3D(i.TEXTURE_3D,0,ut,Ce.width,Ce.height,Ce.depth,0,qe,lt,Ce.data);else if(P.isFramebufferTexture){if(Lt)if(pt)t.texStorage2D(i.TEXTURE_2D,Ue,ut,Ce.width,Ce.height);else{let ue=Ce.width,ye=Ce.height;for(let Be=0;Be<Ue;Be++)t.texImage2D(i.TEXTURE_2D,Be,ut,ue,ye,0,qe,lt,null),ue>>=1,ye>>=1}}else if(St.length>0){if(pt&&Lt){const ue=ze(St[0]);t.texStorage2D(i.TEXTURE_2D,Ue,ut,ue.width,ue.height)}for(let ue=0,ye=St.length;ue<ye;ue++)Ye=St[ue],pt?K&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,qe,lt,Ye):t.texImage2D(i.TEXTURE_2D,ue,ut,qe,lt,Ye);P.generateMipmaps=!1}else if(pt){if(Lt){const ue=ze(Ce);t.texStorage2D(i.TEXTURE_2D,Ue,ut,ue.width,ue.height)}K&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,qe,lt,Ce)}else t.texImage2D(i.TEXTURE_2D,0,ut,qe,lt,Ce);S(P)&&x(me),Je.__version=ge.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ce(D,P,ie){if(P.image.length!==6)return;const me=pe(D,P),xe=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ie);const ge=r.get(xe);if(xe.version!==ge.__version||me===!0){t.activeTexture(i.TEXTURE0+ie);const Je=Ct.getPrimaries(Ct.workingColorSpace),Ne=P.colorSpace===br?null:Ct.getPrimaries(P.colorSpace),Xe=P.colorSpace===br||Je===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);const vt=P.isCompressedTexture||P.image[0].isCompressedTexture,Ce=P.image[0]&&P.image[0].isDataTexture,qe=[];for(let ye=0;ye<6;ye++)!vt&&!Ce?qe[ye]=E(P.image[ye],!0,o.maxCubemapSize):qe[ye]=Ce?P.image[ye].image:P.image[ye],qe[ye]=st(P,qe[ye]);const lt=qe[0],ut=a.convert(P.format,P.colorSpace),Ye=a.convert(P.type),St=C(P.internalFormat,ut,Ye,P.colorSpace),pt=P.isVideoTexture!==!0,Lt=ge.__version===void 0||me===!0,K=xe.dataReady;let Ue=G(P,lt);Q(i.TEXTURE_CUBE_MAP,P);let ue;if(vt){pt&&Lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,St,lt.width,lt.height);for(let ye=0;ye<6;ye++){ue=qe[ye].mipmaps;for(let Be=0;Be<ue.length;Be++){const Oe=ue[Be];P.format!==yi?ut!==null?pt?K&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,0,0,Oe.width,Oe.height,ut,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,St,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,0,0,Oe.width,Oe.height,ut,Ye,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,St,Oe.width,Oe.height,0,ut,Ye,Oe.data)}}}else{if(ue=P.mipmaps,pt&&Lt){ue.length>0&&Ue++;const ye=ze(qe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,St,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ce){pt?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,qe[ye].width,qe[ye].height,ut,Ye,qe[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,St,qe[ye].width,qe[ye].height,0,ut,Ye,qe[ye].data);for(let Be=0;Be<ue.length;Be++){const mt=ue[Be].image[ye].image;pt?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,0,0,mt.width,mt.height,ut,Ye,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,St,mt.width,mt.height,0,ut,Ye,mt.data)}}else{pt?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ut,Ye,qe[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,St,ut,Ye,qe[ye]);for(let Be=0;Be<ue.length;Be++){const Oe=ue[Be];pt?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,0,0,ut,Ye,Oe.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,St,ut,Ye,Oe.image[ye])}}}S(P)&&x(i.TEXTURE_CUBE_MAP),ge.__version=xe.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ve(D,P,ie,me,xe,ge){const Je=a.convert(ie.format,ie.colorSpace),Ne=a.convert(ie.type),Xe=C(ie.internalFormat,Je,Ne,ie.colorSpace),vt=r.get(P),Ce=r.get(ie);if(Ce.__renderTarget=P,!vt.__hasExternalTextures){const qe=Math.max(1,P.width>>ge),lt=Math.max(1,P.height>>ge);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,ge,Xe,qe,lt,P.depth,0,Je,Ne,null):t.texImage2D(xe,ge,Xe,qe,lt,0,Je,Ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),We(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,xe,Ce.__webglTexture,0,Ae(P)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,xe,Ce.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(D,P,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,D),P.depthBuffer){const me=P.depthTexture,xe=me&&me.isDepthTexture?me.type:null,ge=w(P.stencilBuffer,xe),Je=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=Ae(P);We(P)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,ge,P.width,P.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,ge,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ge,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Je,i.RENDERBUFFER,D)}else{const me=P.textures;for(let xe=0;xe<me.length;xe++){const ge=me[xe],Je=a.convert(ge.format,ge.colorSpace),Ne=a.convert(ge.type),Xe=C(ge.internalFormat,Je,Ne,ge.colorSpace),vt=Ae(P);ie&&We(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,Xe,P.width,P.height):We(P)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,Xe,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Xe,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(P.depthTexture);me.__renderTarget=P,(!me.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),he(P.depthTexture,0);const xe=me.__webglTexture,ge=Ae(P);if(P.depthTexture.format===uo)We(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0);else if(P.depthTexture.format===_o)We(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Ie(D){const P=r.get(D),ie=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){const me=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),me){const xe=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,me.removeEventListener("dispose",xe)};me.addEventListener("dispose",xe),P.__depthDisposeCallback=xe}P.__boundDepthTexture=me}if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");Se(P.__webglFramebuffer,D)}else if(ie){P.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[me]),P.__webglDepthbuffer[me]===void 0)P.__webglDepthbuffer[me]=i.createRenderbuffer(),fe(P.__webglDepthbuffer[me],D,!1);else{const xe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=P.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),fe(P.__webglDepthbuffer,D,!1);else{const me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(D,P,ie){const me=r.get(D);P!==void 0&&ve(me.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&Ie(D)}function ct(D){const P=D.texture,ie=r.get(D),me=r.get(P);D.addEventListener("dispose",N);const xe=D.textures,ge=D.isWebGLCubeRenderTarget===!0,Je=xe.length>1;if(Je||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=P.version,c.memory.textures++),ge){ie.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(P.mipmaps&&P.mipmaps.length>0){ie.__webglFramebuffer[Ne]=[];for(let Xe=0;Xe<P.mipmaps.length;Xe++)ie.__webglFramebuffer[Ne][Xe]=i.createFramebuffer()}else ie.__webglFramebuffer[Ne]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Ne=0;Ne<P.mipmaps.length;Ne++)ie.__webglFramebuffer[Ne]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Je)for(let Ne=0,Xe=xe.length;Ne<Xe;Ne++){const vt=r.get(xe[Ne]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),c.memory.textures++)}if(D.samples>0&&We(D)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Ne=0;Ne<xe.length;Ne++){const Xe=xe[Ne];ie.__webglColorRenderbuffer[Ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[Ne]);const vt=a.convert(Xe.format,Xe.colorSpace),Ce=a.convert(Xe.type),qe=C(Xe.internalFormat,vt,Ce,Xe.colorSpace,D.isXRRenderTarget===!0),lt=Ae(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,qe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(ie.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Q(i.TEXTURE_CUBE_MAP,P);for(let Ne=0;Ne<6;Ne++)if(P.mipmaps&&P.mipmaps.length>0)for(let Xe=0;Xe<P.mipmaps.length;Xe++)ve(ie.__webglFramebuffer[Ne][Xe],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Xe);else ve(ie.__webglFramebuffer[Ne],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);S(P)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Ne=0,Xe=xe.length;Ne<Xe;Ne++){const vt=xe[Ne],Ce=r.get(vt);t.bindTexture(i.TEXTURE_2D,Ce.__webglTexture),Q(i.TEXTURE_2D,vt),ve(ie.__webglFramebuffer,D,vt,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,0),S(vt)&&x(i.TEXTURE_2D)}t.unbindTexture()}else{let Ne=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ne=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,me.__webglTexture),Q(Ne,P),P.mipmaps&&P.mipmaps.length>0)for(let Xe=0;Xe<P.mipmaps.length;Xe++)ve(ie.__webglFramebuffer[Xe],D,P,i.COLOR_ATTACHMENT0,Ne,Xe);else ve(ie.__webglFramebuffer,D,P,i.COLOR_ATTACHMENT0,Ne,0);S(P)&&x(Ne),t.unbindTexture()}D.depthBuffer&&Ie(D)}function _e(D){const P=D.textures;for(let ie=0,me=P.length;ie<me;ie++){const xe=P[ie];if(S(xe)){const ge=b(D),Je=r.get(xe).__webglTexture;t.bindTexture(ge,Je),x(ge),t.unbindTexture()}}}const Te=[],z=[];function et(D){if(D.samples>0){if(We(D)===!1){const P=D.textures,ie=D.width,me=D.height;let xe=i.COLOR_BUFFER_BIT;const ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=r.get(D),Ne=P.length>1;if(Ne)for(let Xe=0;Xe<P.length;Xe++)t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Xe=0;Xe<P.length;Xe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),Ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Je.__webglColorRenderbuffer[Xe]);const vt=r.get(P[Xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,ie,me,0,0,ie,me,xe,i.NEAREST),h===!0&&(Te.length=0,z.length=0,Te.push(i.COLOR_ATTACHMENT0+Xe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Te.push(ge),z.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ne)for(let Xe=0;Xe<P.length;Xe++){t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,Je.__webglColorRenderbuffer[Xe]);const vt=r.get(P[Xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,vt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const P=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Ae(D){return Math.min(o.maxSamples,D.samples)}function We(D){const P=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function De(D){const P=c.render.frame;p.get(D)!==P&&(p.set(D,P),D.update())}function st(D,P){const ie=D.colorSpace,me=D.format,xe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ie!==Eo&&ie!==br&&(Ct.getTransfer(ie)===It?(me!==yi||xe!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),P}function ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=j,this.resetTextureUnits=Y,this.setTexture2D=he,this.setTexture2DArray=ae,this.setTexture3D=de,this.setTextureCube=W,this.rebindTextures=He,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=We}function vw(i,e){function t(r,o=br){let a;const c=Ct.getTransfer(o);if(r===Qi)return i.UNSIGNED_BYTE;if(r===nf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===rf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===R0)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===C0)return i.BYTE;if(r===b0)return i.SHORT;if(r===Ma)return i.UNSIGNED_SHORT;if(r===tf)return i.INT;if(r===cs)return i.UNSIGNED_INT;if(r===Pi)return i.FLOAT;if(r===ba)return i.HALF_FLOAT;if(r===P0)return i.ALPHA;if(r===L0)return i.RGB;if(r===yi)return i.RGBA;if(r===D0)return i.LUMINANCE;if(r===I0)return i.LUMINANCE_ALPHA;if(r===uo)return i.DEPTH_COMPONENT;if(r===_o)return i.DEPTH_STENCIL;if(r===sf)return i.RED;if(r===of)return i.RED_INTEGER;if(r===N0)return i.RG;if(r===af)return i.RG_INTEGER;if(r===lf)return i.RGBA_INTEGER;if(r===_c||r===xc||r===Sc||r===Mc)if(c===It)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===_c)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===_c)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Mc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xh||r===Sh||r===Mh||r===Eh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===xh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Mh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Eh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===wh||r===Th||r===Ah)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===wh||r===Th)return c===It?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ah)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ch||r===bh||r===Rh||r===Ph||r===Lh||r===Dh||r===Ih||r===Nh||r===Uh||r===Fh||r===kh||r===Oh||r===zh||r===Bh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ch)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===bh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ph)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ih)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Uh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Oh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bh)return c===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ec||r===Vh||r===Gh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ec)return c===It?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===U0||r===Hh||r===Wh||r===Xh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ec)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Hh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===yo?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:t}}class yw extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Rr extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _w={type:"move"};class Kd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,a=null,c=null;const u=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){c=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,r),x=this._getHandJoint(f,E);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const p=f.joints["index-finger-tip"],v=f.joints["thumb-tip"],g=p.position.distanceTo(v.position),y=.02,M=.005;f.inputState.pinching&&g>y+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&g<=y-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&a!==null&&(o=a),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(_w)))}return u!==null&&(u.visible=o!==null),h!==null&&(h.visible=a!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Rr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const xw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sw=`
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

}`;class Mw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new bn,a=e.properties.get(o);a.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new er({vertexShader:xw,fragmentShader:Sw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new ds(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ew extends wo{constructor(e,t){super();const r=this;let o=null,a=1,c=null,u="local-floor",h=1,f=null,p=null,v=null,g=null,y=null,M=null;const E=new Mw,S=t.getContextAttributes();let x=null,b=null;const C=[],w=[],G=new ke;let I=null;const N=new Xn;N.viewport=new qt;const k=new Xn;k.viewport=new qt;const R=[N,k],T=new yw;let U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ce=C[ee];return ce===void 0&&(ce=new Kd,C[ee]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ee){let ce=C[ee];return ce===void 0&&(ce=new Kd,C[ee]=ce),ce.getGripSpace()},this.getHand=function(ee){let ce=C[ee];return ce===void 0&&(ce=new Kd,C[ee]=ce),ce.getHandSpace()};function j(ee){const ce=w.indexOf(ee.inputSource);if(ce===-1)return;const ve=C[ce];ve!==void 0&&(ve.update(ee.inputSource,ee.frame,f||c),ve.dispatchEvent({type:ee.type,data:ee.inputSource}))}function ne(){o.removeEventListener("select",j),o.removeEventListener("selectstart",j),o.removeEventListener("selectend",j),o.removeEventListener("squeeze",j),o.removeEventListener("squeezestart",j),o.removeEventListener("squeezeend",j),o.removeEventListener("end",ne),o.removeEventListener("inputsourceschange",he);for(let ee=0;ee<C.length;ee++){const ce=w[ee];ce!==null&&(w[ee]=null,C[ee].disconnect(ce))}U=null,Y=null,E.reset(),e.setRenderTarget(x),y=null,g=null,v=null,o=null,b=null,pe.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(G.width,G.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){a=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){u=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(ee){f=ee},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return v},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(x=e.getRenderTarget(),o.addEventListener("select",j),o.addEventListener("selectstart",j),o.addEventListener("selectend",j),o.addEventListener("squeeze",j),o.addEventListener("squeezestart",j),o.addEventListener("squeezeend",j),o.addEventListener("end",ne),o.addEventListener("inputsourceschange",he),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(G),o.renderState.layers===void 0){const ce={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};y=new XRWebGLLayer(o,t,ce),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),b=new us(y.framebufferWidth,y.framebufferHeight,{format:yi,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let ce=null,ve=null,fe=null;S.depth&&(fe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=S.stencil?_o:uo,ve=S.stencil?yo:cs);const Se={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};v=new XRWebGLBinding(o,t),g=v.createProjectionLayer(Se),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),b=new us(g.textureWidth,g.textureHeight,{format:yi,type:Qi,depthTexture:new J0(g.textureWidth,g.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(h),f=null,c=await o.requestReferenceSpace(u),pe.setContext(o),pe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function he(ee){for(let ce=0;ce<ee.removed.length;ce++){const ve=ee.removed[ce],fe=w.indexOf(ve);fe>=0&&(w[fe]=null,C[fe].disconnect(ve))}for(let ce=0;ce<ee.added.length;ce++){const ve=ee.added[ce];let fe=w.indexOf(ve);if(fe===-1){for(let Ie=0;Ie<C.length;Ie++)if(Ie>=w.length){w.push(ve),fe=Ie;break}else if(w[Ie]===null){w[Ie]=ve,fe=Ie;break}if(fe===-1)break}const Se=C[fe];Se&&Se.connect(ve)}}const ae=new V,de=new V;function W(ee,ce,ve){ae.setFromMatrixPosition(ce.matrixWorld),de.setFromMatrixPosition(ve.matrixWorld);const fe=ae.distanceTo(de),Se=ce.projectionMatrix.elements,Ie=ve.projectionMatrix.elements,He=Se[14]/(Se[10]-1),ct=Se[14]/(Se[10]+1),_e=(Se[9]+1)/Se[5],Te=(Se[9]-1)/Se[5],z=(Se[8]-1)/Se[0],et=(Ie[8]+1)/Ie[0],Ae=He*z,We=He*et,De=fe/(-z+et),st=De*-z;if(ce.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(st),ee.translateZ(De),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Se[10]===-1)ee.projectionMatrix.copy(ce.projectionMatrix),ee.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const ze=He+De,D=ct+De,P=Ae-st,ie=We+(fe-st),me=_e*ct/D*ze,xe=Te*ct/D*ze;ee.projectionMatrix.makePerspective(P,ie,me,xe,ze,D),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function X(ee,ce){ce===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ce.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let ce=ee.near,ve=ee.far;E.texture!==null&&(E.depthNear>0&&(ce=E.depthNear),E.depthFar>0&&(ve=E.depthFar)),T.near=k.near=N.near=ce,T.far=k.far=N.far=ve,(U!==T.near||Y!==T.far)&&(o.updateRenderState({depthNear:T.near,depthFar:T.far}),U=T.near,Y=T.far),N.layers.mask=ee.layers.mask|2,k.layers.mask=ee.layers.mask|4,T.layers.mask=N.layers.mask|k.layers.mask;const fe=ee.parent,Se=T.cameras;X(T,fe);for(let Ie=0;Ie<Se.length;Ie++)X(Se[Ie],fe);Se.length===2?W(T,N,k):T.projectionMatrix.copy(N.projectionMatrix),$(ee,T,fe)};function $(ee,ce,ve){ve===null?ee.matrix.copy(ce.matrixWorld):(ee.matrix.copy(ve.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ce.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ce.projectionMatrix),ee.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ea*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(g===null&&y===null))return h},this.setFoveation=function(ee){h=ee,g!==null&&(g.fixedFoveation=ee),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=ee)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(T)};let F=null;function Q(ee,ce){if(p=ce.getViewerPose(f||c),M=ce,p!==null){const ve=p.views;y!==null&&(e.setRenderTargetFramebuffer(b,y.framebuffer),e.setRenderTarget(b));let fe=!1;ve.length!==T.cameras.length&&(T.cameras.length=0,fe=!0);for(let Ie=0;Ie<ve.length;Ie++){const He=ve[Ie];let ct=null;if(y!==null)ct=y.getViewport(He);else{const Te=v.getViewSubImage(g,He);ct=Te.viewport,Ie===0&&(e.setRenderTargetTextures(b,Te.colorTexture,g.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(b))}let _e=R[Ie];_e===void 0&&(_e=new Xn,_e.layers.enable(Ie),_e.viewport=new qt,R[Ie]=_e),_e.matrix.fromArray(He.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(He.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ct.x,ct.y,ct.width,ct.height),Ie===0&&(T.matrix.copy(_e.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),fe===!0&&T.cameras.push(_e)}const Se=o.enabledFeatures;if(Se&&Se.includes("depth-sensing")){const Ie=v.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&E.init(e,Ie,o.renderState)}}for(let ve=0;ve<C.length;ve++){const fe=w[ve],Se=C[ve];fe!==null&&Se!==void 0&&Se.update(fe,ce,f||c)}F&&F(ee,ce),ce.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ce}),M=null}const pe=new $0;pe.setAnimationLoop(Q),this.setAnimationLoop=function(ee){F=ee},this.dispose=function(){}}}const es=new _i,ww=new Nt;function Tw(i,e){function t(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function r(S,x){x.color.getRGB(S.fogColor.value,j0(i)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function o(S,x,b,C,w){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(S,x):x.isMeshToonMaterial?(a(S,x),v(S,x)):x.isMeshPhongMaterial?(a(S,x),p(S,x)):x.isMeshStandardMaterial?(a(S,x),g(S,x),x.isMeshPhysicalMaterial&&y(S,x,w)):x.isMeshMatcapMaterial?(a(S,x),M(S,x)):x.isMeshDepthMaterial?a(S,x):x.isMeshDistanceMaterial?(a(S,x),E(S,x)):x.isMeshNormalMaterial?a(S,x):x.isLineBasicMaterial?(c(S,x),x.isLineDashedMaterial&&u(S,x)):x.isPointsMaterial?h(S,x,b,C):x.isSpriteMaterial?f(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,t(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,t(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===Cn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,t(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===Cn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,t(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,t(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const b=e.get(x),C=b.envMap,w=b.envMapRotation;C&&(S.envMap.value=C,es.copy(w),es.x*=-1,es.y*=-1,es.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),S.envMapRotation.value.setFromMatrix4(ww.makeRotationFromEuler(es)),S.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,S.aoMapTransform))}function c(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,t(x.map,S.mapTransform))}function u(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function h(S,x,b,C){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*b,S.scale.value=C*.5,x.map&&(S.map.value=x.map,t(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function f(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,t(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function p(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function v(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function g(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function y(S,x,b){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Cn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=b.texture,S.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,x){x.matcap&&(S.matcap.value=x.matcap)}function E(S,x){const b=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(b.matrixWorld),S.nearDistance.value=b.shadow.camera.near,S.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Aw(i,e,t,r){let o={},a={},c=[];const u=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(b,C){const w=C.program;r.uniformBlockBinding(b,w)}function f(b,C){let w=o[b.id];w===void 0&&(M(b),w=p(b),o[b.id]=w,b.addEventListener("dispose",S));const G=C.program;r.updateUBOMapping(b,G);const I=e.render.frame;a[b.id]!==I&&(g(b),a[b.id]=I)}function p(b){const C=v();b.__bindingPointIndex=C;const w=i.createBuffer(),G=b.__size,I=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,G,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,w),w}function v(){for(let b=0;b<u;b++)if(c.indexOf(b)===-1)return c.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(b){const C=o[b.id],w=b.uniforms,G=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let I=0,N=w.length;I<N;I++){const k=Array.isArray(w[I])?w[I]:[w[I]];for(let R=0,T=k.length;R<T;R++){const U=k[R];if(y(U,I,R,G)===!0){const Y=U.__offset,j=Array.isArray(U.value)?U.value:[U.value];let ne=0;for(let he=0;he<j.length;he++){const ae=j[he],de=E(ae);typeof ae=="number"||typeof ae=="boolean"?(U.__data[0]=ae,i.bufferSubData(i.UNIFORM_BUFFER,Y+ne,U.__data)):ae.isMatrix3?(U.__data[0]=ae.elements[0],U.__data[1]=ae.elements[1],U.__data[2]=ae.elements[2],U.__data[3]=0,U.__data[4]=ae.elements[3],U.__data[5]=ae.elements[4],U.__data[6]=ae.elements[5],U.__data[7]=0,U.__data[8]=ae.elements[6],U.__data[9]=ae.elements[7],U.__data[10]=ae.elements[8],U.__data[11]=0):(ae.toArray(U.__data,ne),ne+=de.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function y(b,C,w,G){const I=b.value,N=C+"_"+w;if(G[N]===void 0)return typeof I=="number"||typeof I=="boolean"?G[N]=I:G[N]=I.clone(),!0;{const k=G[N];if(typeof I=="number"||typeof I=="boolean"){if(k!==I)return G[N]=I,!0}else if(k.equals(I)===!1)return k.copy(I),!0}return!1}function M(b){const C=b.uniforms;let w=0;const G=16;for(let N=0,k=C.length;N<k;N++){const R=Array.isArray(C[N])?C[N]:[C[N]];for(let T=0,U=R.length;T<U;T++){const Y=R[T],j=Array.isArray(Y.value)?Y.value:[Y.value];for(let ne=0,he=j.length;ne<he;ne++){const ae=j[ne],de=E(ae),W=w%G,X=W%de.boundary,$=W+X;w+=X,$!==0&&G-$<de.storage&&(w+=G-$),Y.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=w,w+=de.storage}}}const I=w%G;return I>0&&(w+=G-I),b.__size=w,b.__cache={},this}function E(b){const C={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(C.boundary=4,C.storage=4):b.isVector2?(C.boundary=8,C.storage=8):b.isVector3||b.isColor?(C.boundary=16,C.storage=12):b.isVector4?(C.boundary=16,C.storage=16):b.isMatrix3?(C.boundary=48,C.storage=48):b.isMatrix4?(C.boundary=64,C.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),C}function S(b){const C=b.target;C.removeEventListener("dispose",S);const w=c.indexOf(C.__bindingPointIndex);c.splice(w,1),i.deleteBuffer(o[C.id]),delete o[C.id],delete a[C.id]}function x(){for(const b in o)i.deleteBuffer(o[b]);c=[],o={},a={}}return{bind:h,update:f,dispose:x}}class nv{constructor(e={}){const{canvas:t=mx(),context:r=null,depth:o=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=c;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,x=null;const b=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ni,this.toneMapping=Dr,this.toneMappingExposure=1;const w=this;let G=!1,I=0,N=0,k=null,R=-1,T=null;const U=new qt,Y=new qt;let j=null;const ne=new gt(0);let he=0,ae=t.width,de=t.height,W=1,X=null,$=null;const F=new qt(0,0,ae,de),Q=new qt(0,0,ae,de);let pe=!1;const ee=new uf;let ce=!1,ve=!1;const fe=new Nt,Se=new Nt,Ie=new V,He=new qt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function Te(){return k===null?W:1}let z=r;function et(L,J){return t.getContext(L,J)}try{const L={alpha:!0,depth:o,stencil:a,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ef}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),z===null){const J="webgl2";if(z=et(J,L),z===null)throw et(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ae,We,De,st,ze,D,P,ie,me,xe,ge,Je,Ne,Xe,vt,Ce,qe,lt,ut,Ye,St,pt,Lt,K;function Ue(){Ae=new DM(z),Ae.init(),pt=new vw(z,Ae),We=new AM(z,Ae,e,pt),De=new pw(z,Ae),We.reverseDepthBuffer&&g&&De.buffers.depth.setReversed(!0),st=new UM(z),ze=new QE,D=new gw(z,Ae,De,ze,We,pt,st),P=new bM(w),ie=new LM(w),me=new Gx(z),Lt=new wM(z,me),xe=new IM(z,me,st,Lt),ge=new kM(z,xe,me,st),ut=new FM(z,We,D),Ce=new CM(ze),Je=new ZE(w,P,ie,Ae,We,Lt,Ce),Ne=new Tw(w,ze),Xe=new tw,vt=new aw(Ae),lt=new EM(w,P,ie,De,ge,y,h),qe=new hw(w,ge,We),K=new Aw(z,st,We,De),Ye=new TM(z,Ae,st),St=new NM(z,Ae,st),st.programs=Je.programs,w.capabilities=We,w.extensions=Ae,w.properties=ze,w.renderLists=Xe,w.shadowMap=qe,w.state=De,w.info=st}Ue();const ue=new Ew(w,z);this.xr=ue,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const L=Ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(L){L!==void 0&&(W=L,this.setSize(ae,de,!1))},this.getSize=function(L){return L.set(ae,de)},this.setSize=function(L,J,oe=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=L,de=J,t.width=Math.floor(L*W),t.height=Math.floor(J*W),oe===!0&&(t.style.width=L+"px",t.style.height=J+"px"),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(ae*W,de*W).floor()},this.setDrawingBufferSize=function(L,J,oe){ae=L,de=J,W=oe,t.width=Math.floor(L*oe),t.height=Math.floor(J*oe),this.setViewport(0,0,L,J)},this.getCurrentViewport=function(L){return L.copy(U)},this.getViewport=function(L){return L.copy(F)},this.setViewport=function(L,J,oe,le){L.isVector4?F.set(L.x,L.y,L.z,L.w):F.set(L,J,oe,le),De.viewport(U.copy(F).multiplyScalar(W).round())},this.getScissor=function(L){return L.copy(Q)},this.setScissor=function(L,J,oe,le){L.isVector4?Q.set(L.x,L.y,L.z,L.w):Q.set(L,J,oe,le),De.scissor(Y.copy(Q).multiplyScalar(W).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(L){De.setScissorTest(pe=L)},this.setOpaqueSort=function(L){X=L},this.setTransparentSort=function(L){$=L},this.getClearColor=function(L){return L.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(L=!0,J=!0,oe=!0){let le=0;if(L){let Z=!1;if(k!==null){const Le=k.texture.format;Z=Le===lf||Le===af||Le===of}if(Z){const Le=k.texture.type,Re=Le===Qi||Le===cs||Le===Ma||Le===yo||Le===nf||Le===rf,tt=lt.getClearColor(),Ze=lt.getClearAlpha(),dt=tt.r,ft=tt.g,nt=tt.b;Re?(M[0]=dt,M[1]=ft,M[2]=nt,M[3]=Ze,z.clearBufferuiv(z.COLOR,0,M)):(E[0]=dt,E[1]=ft,E[2]=nt,E[3]=Ze,z.clearBufferiv(z.COLOR,0,E))}else le|=z.COLOR_BUFFER_BIT}J&&(le|=z.DEPTH_BUFFER_BIT),oe&&(le|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Xe.dispose(),vt.dispose(),ze.dispose(),P.dispose(),ie.dispose(),ge.dispose(),Lt.dispose(),K.dispose(),Je.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",gs),ue.removeEventListener("sessionend",tr),Di.stop()};function ye(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const L=st.autoReset,J=qe.enabled,oe=qe.autoUpdate,le=qe.needsUpdate,Z=qe.type;Ue(),st.autoReset=L,qe.enabled=J,qe.autoUpdate=oe,qe.needsUpdate=le,qe.type=Z}function Oe(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function mt(L){const J=L.target;J.removeEventListener("dispose",mt),kt(J)}function kt(L){Qt(L),ze.remove(L)}function Qt(L){const J=ze.get(L).programs;J!==void 0&&(J.forEach(function(oe){Je.releaseProgram(oe)}),L.isShaderMaterial&&Je.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,oe,le,Z,Le){J===null&&(J=ct);const Re=Z.isMesh&&Z.matrixWorld.determinant()<0,tt=La(L,J,oe,le,Z);De.setMaterial(le,Re);let Ze=oe.index,dt=1;if(le.wireframe===!0){if(Ze=xe.getWireframeAttribute(oe),Ze===void 0)return;dt=2}const ft=oe.drawRange,nt=oe.attributes.position;let wt=ft.start*dt,Pt=(ft.start+ft.count)*dt;Le!==null&&(wt=Math.max(wt,Le.start*dt),Pt=Math.min(Pt,(Le.start+Le.count)*dt)),Ze!==null?(wt=Math.max(wt,0),Pt=Math.min(Pt,Ze.count)):nt!=null&&(wt=Math.max(wt,0),Pt=Math.min(Pt,nt.count));const Et=Pt-wt;if(Et<0||Et===1/0)return;Lt.setup(Z,le,tt,oe,Ze);let fn,yt=Ye;if(Ze!==null&&(fn=me.get(Ze),yt=St,yt.setIndex(fn)),Z.isMesh)le.wireframe===!0?(De.setLineWidth(le.wireframeLinewidth*Te()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(Z.isLine){let rt=le.linewidth;rt===void 0&&(rt=1),De.setLineWidth(rt*Te()),Z.isLineSegments?yt.setMode(z.LINES):Z.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else Z.isPoints?yt.setMode(z.POINTS):Z.isSprite&&yt.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)yt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))yt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const rt=Z._multiDrawStarts,ri=Z._multiDrawCounts,bt=Z._multiDrawCount,pn=Ze?me.get(Ze).bytesPerElement:1,si=ze.get(le).currentProgram.getUniforms();for(let en=0;en<bt;en++)si.setValue(z,"_gl_DrawID",en),yt.render(rt[en]/pn,ri[en])}else if(Z.isInstancedMesh)yt.renderInstances(wt,Et,Z.count);else if(oe.isInstancedBufferGeometry){const rt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ri=Math.min(oe.instanceCount,rt);yt.renderInstances(wt,Et,ri)}else yt.render(wt,Et)};function Tt(L,J,oe){L.transparent===!0&&L.side===Ci&&L.forceSinglePass===!1?(L.side=Cn,L.needsUpdate=!0,vs(L,J,oe),L.side=Ir,L.needsUpdate=!0,vs(L,J,oe),L.side=Ci):vs(L,J,oe)}this.compile=function(L,J,oe=null){oe===null&&(oe=L),x=vt.get(oe),x.init(J),C.push(x),oe.traverseVisible(function(Z){Z.isLight&&Z.layers.test(J.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),L!==oe&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(J.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),x.setupLights();const le=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Le=Z.material;if(Le)if(Array.isArray(Le))for(let Re=0;Re<Le.length;Re++){const tt=Le[Re];Tt(tt,oe,Z),le.add(tt)}else Tt(Le,oe,Z),le.add(Le)}),C.pop(),x=null,le},this.compileAsync=function(L,J,oe=null){const le=this.compile(L,J,oe);return new Promise(Z=>{function Le(){if(le.forEach(function(Re){ze.get(Re).currentProgram.isReady()&&le.delete(Re)}),le.size===0){Z(L);return}setTimeout(Le,10)}Ae.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Rn=null;function Sn(L){Rn&&Rn(L)}function gs(){Di.stop()}function tr(){Di.start()}const Di=new $0;Di.setAnimationLoop(Sn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(L){Rn=L,ue.setAnimationLoop(L),L===null?Di.stop():Di.start()},ue.addEventListener("sessionstart",gs),ue.addEventListener("sessionend",tr),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(J),J=ue.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,J,k),x=vt.get(L,C.length),x.init(J),C.push(x),Se.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ee.setFromProjectionMatrix(Se),ve=this.localClippingEnabled,ce=Ce.init(this.clippingPlanes,ve),S=Xe.get(L,b.length),S.init(),b.push(S),ue.enabled===!0&&ue.isPresenting===!0){const Le=w.xr.getDepthSensingMesh();Le!==null&&Ii(Le,J,-1/0,w.sortObjects)}Ii(L,J,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(X,$),_e=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,_e&&lt.addToRenderList(S,L),this.info.render.frame++,ce===!0&&Ce.beginShadows();const oe=x.state.shadowsArray;qe.render(oe,L,J),ce===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=S.opaque,Z=S.transmissive;if(x.setupLights(),J.isArrayCamera){const Le=J.cameras;if(Z.length>0)for(let Re=0,tt=Le.length;Re<tt;Re++){const Ze=Le[Re];Fr(le,Z,L,Ze)}_e&&lt.render(L);for(let Re=0,tt=Le.length;Re<tt;Re++){const Ze=Le[Re];Ur(S,L,Ze,Ze.viewport)}}else Z.length>0&&Fr(le,Z,L,J),_e&&lt.render(L),Ur(S,L,J);k!==null&&(D.updateMultisampleRenderTarget(k),D.updateRenderTargetMipmap(k)),L.isScene===!0&&L.onAfterRender(w,L,J),Lt.resetDefaultState(),R=-1,T=null,C.pop(),C.length>0?(x=C[C.length-1],ce===!0&&Ce.setGlobalState(w.clippingPlanes,x.state.camera)):x=null,b.pop(),b.length>0?S=b[b.length-1]:S=null};function Ii(L,J,oe,le){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)oe=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)x.pushLight(L),L.castShadow&&x.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ee.intersectsSprite(L)){le&&He.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Se);const Re=ge.update(L),tt=L.material;tt.visible&&S.push(L,Re,tt,oe,He.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ee.intersectsObject(L))){const Re=ge.update(L),tt=L.material;if(le&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),He.copy(L.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),He.copy(Re.boundingSphere.center)),He.applyMatrix4(L.matrixWorld).applyMatrix4(Se)),Array.isArray(tt)){const Ze=Re.groups;for(let dt=0,ft=Ze.length;dt<ft;dt++){const nt=Ze[dt],wt=tt[nt.materialIndex];wt&&wt.visible&&S.push(L,Re,wt,oe,He.z,nt)}}else tt.visible&&S.push(L,Re,tt,oe,He.z,null)}}const Le=L.children;for(let Re=0,tt=Le.length;Re<tt;Re++)Ii(Le[Re],J,oe,le)}function Ur(L,J,oe,le){const Z=L.opaque,Le=L.transmissive,Re=L.transparent;x.setupLightsView(oe),ce===!0&&Ce.setGlobalState(w.clippingPlanes,oe),le&&De.viewport(U.copy(le)),Z.length>0&&nr(Z,J,oe),Le.length>0&&nr(Le,J,oe),Re.length>0&&nr(Re,J,oe),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Fr(L,J,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[le.id]===void 0&&(x.state.transmissionRenderTarget[le.id]=new us(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?ba:Qi,minFilter:as,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const Le=x.state.transmissionRenderTarget[le.id],Re=le.viewport||U;Le.setSize(Re.z,Re.w);const tt=w.getRenderTarget();w.setRenderTarget(Le),w.getClearColor(ne),he=w.getClearAlpha(),he<1&&w.setClearColor(16777215,.5),w.clear(),_e&&lt.render(oe);const Ze=w.toneMapping;w.toneMapping=Dr;const dt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),x.setupLightsView(le),ce===!0&&Ce.setGlobalState(w.clippingPlanes,le),nr(L,oe,le),D.updateMultisampleRenderTarget(Le),D.updateRenderTargetMipmap(Le),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let nt=0,wt=J.length;nt<wt;nt++){const Pt=J[nt],Et=Pt.object,fn=Pt.geometry,yt=Pt.material,rt=Pt.group;if(yt.side===Ci&&Et.layers.test(le.layers)){const ri=yt.side;yt.side=Cn,yt.needsUpdate=!0,Ra(Et,oe,le,fn,yt,rt),yt.side=ri,yt.needsUpdate=!0,ft=!0}}ft===!0&&(D.updateMultisampleRenderTarget(Le),D.updateRenderTargetMipmap(Le))}w.setRenderTarget(tt),w.setClearColor(ne,he),dt!==void 0&&(le.viewport=dt),w.toneMapping=Ze}function nr(L,J,oe){const le=J.isScene===!0?J.overrideMaterial:null;for(let Z=0,Le=L.length;Z<Le;Z++){const Re=L[Z],tt=Re.object,Ze=Re.geometry,dt=le===null?Re.material:le,ft=Re.group;tt.layers.test(oe.layers)&&Ra(tt,J,oe,Ze,dt,ft)}}function Ra(L,J,oe,le,Z,Le){L.onBeforeRender(w,J,oe,le,Z,Le),L.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(w,J,oe,le,L,Le),Z.transparent===!0&&Z.side===Ci&&Z.forceSinglePass===!1?(Z.side=Cn,Z.needsUpdate=!0,w.renderBufferDirect(oe,J,le,Z,L,Le),Z.side=Ir,Z.needsUpdate=!0,w.renderBufferDirect(oe,J,le,Z,L,Le),Z.side=Ci):w.renderBufferDirect(oe,J,le,Z,L,Le),L.onAfterRender(w,J,oe,le,Z,Le)}function vs(L,J,oe){J.isScene!==!0&&(J=ct);const le=ze.get(L),Z=x.state.lights,Le=x.state.shadowsArray,Re=Z.state.version,tt=Je.getParameters(L,Z.state,Le,J,oe),Ze=Je.getProgramCacheKey(tt);let dt=le.programs;le.environment=L.isMeshStandardMaterial?J.environment:null,le.fog=J.fog,le.envMap=(L.isMeshStandardMaterial?ie:P).get(L.envMap||le.environment),le.envMapRotation=le.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,dt===void 0&&(L.addEventListener("dispose",mt),dt=new Map,le.programs=dt);let ft=dt.get(Ze);if(ft!==void 0){if(le.currentProgram===ft&&le.lightsStateVersion===Re)return xi(L,tt),ft}else tt.uniforms=Je.getUniforms(L),L.onBeforeCompile(tt,w),ft=Je.acquireProgram(tt,Ze),dt.set(Ze,ft),le.uniforms=tt.uniforms;const nt=le.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(nt.clippingPlanes=Ce.uniform),xi(L,tt),le.needsLights=Bc(L),le.lightsStateVersion=Re,le.needsLights&&(nt.ambientLightColor.value=Z.state.ambient,nt.lightProbe.value=Z.state.probe,nt.directionalLights.value=Z.state.directional,nt.directionalLightShadows.value=Z.state.directionalShadow,nt.spotLights.value=Z.state.spot,nt.spotLightShadows.value=Z.state.spotShadow,nt.rectAreaLights.value=Z.state.rectArea,nt.ltc_1.value=Z.state.rectAreaLTC1,nt.ltc_2.value=Z.state.rectAreaLTC2,nt.pointLights.value=Z.state.point,nt.pointLightShadows.value=Z.state.pointShadow,nt.hemisphereLights.value=Z.state.hemi,nt.directionalShadowMap.value=Z.state.directionalShadowMap,nt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,nt.spotShadowMap.value=Z.state.spotShadowMap,nt.spotLightMatrix.value=Z.state.spotLightMatrix,nt.spotLightMap.value=Z.state.spotLightMap,nt.pointShadowMap.value=Z.state.pointShadowMap,nt.pointShadowMatrix.value=Z.state.pointShadowMatrix),le.currentProgram=ft,le.uniformsList=null,ft}function Pa(L){if(L.uniformsList===null){const J=L.currentProgram.getUniforms();L.uniformsList=wc.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function xi(L,J){const oe=ze.get(L);oe.outputColorSpace=J.outputColorSpace,oe.batching=J.batching,oe.batchingColor=J.batchingColor,oe.instancing=J.instancing,oe.instancingColor=J.instancingColor,oe.instancingMorph=J.instancingMorph,oe.skinning=J.skinning,oe.morphTargets=J.morphTargets,oe.morphNormals=J.morphNormals,oe.morphColors=J.morphColors,oe.morphTargetsCount=J.morphTargetsCount,oe.numClippingPlanes=J.numClippingPlanes,oe.numIntersection=J.numClipIntersection,oe.vertexAlphas=J.vertexAlphas,oe.vertexTangents=J.vertexTangents,oe.toneMapping=J.toneMapping}function La(L,J,oe,le,Z){J.isScene!==!0&&(J=ct),D.resetTextureUnits();const Le=J.fog,Re=le.isMeshStandardMaterial?J.environment:null,tt=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Eo,Ze=(le.isMeshStandardMaterial?ie:P).get(le.envMap||Re),dt=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ft=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),nt=!!oe.morphAttributes.position,wt=!!oe.morphAttributes.normal,Pt=!!oe.morphAttributes.color;let Et=Dr;le.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Et=w.toneMapping);const fn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,yt=fn!==void 0?fn.length:0,rt=ze.get(le),ri=x.state.lights;if(ce===!0&&(ve===!0||L!==T)){const Mn=L===T&&le.id===R;Ce.setState(le,L,Mn)}let bt=!1;le.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==ri.state.version||rt.outputColorSpace!==tt||Z.isBatchedMesh&&rt.batching===!1||!Z.isBatchedMesh&&rt.batching===!0||Z.isBatchedMesh&&rt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&rt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&rt.instancing===!1||!Z.isInstancedMesh&&rt.instancing===!0||Z.isSkinnedMesh&&rt.skinning===!1||!Z.isSkinnedMesh&&rt.skinning===!0||Z.isInstancedMesh&&rt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&rt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&rt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&rt.instancingMorph===!1&&Z.morphTexture!==null||rt.envMap!==Ze||le.fog===!0&&rt.fog!==Le||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Ce.numPlanes||rt.numIntersection!==Ce.numIntersection)||rt.vertexAlphas!==dt||rt.vertexTangents!==ft||rt.morphTargets!==nt||rt.morphNormals!==wt||rt.morphColors!==Pt||rt.toneMapping!==Et||rt.morphTargetsCount!==yt)&&(bt=!0):(bt=!0,rt.__version=le.version);let pn=rt.currentProgram;bt===!0&&(pn=vs(le,J,Z));let si=!1,en=!1,Si=!1;const Ut=pn.getUniforms(),qn=rt.uniforms;if(De.useProgram(pn.program)&&(si=!0,en=!0,Si=!0),le.id!==R&&(R=le.id,en=!0),si||T!==L){De.buffers.depth.getReversed()?(fe.copy(L.projectionMatrix),vx(fe),yx(fe),Ut.setValue(z,"projectionMatrix",fe)):Ut.setValue(z,"projectionMatrix",L.projectionMatrix),Ut.setValue(z,"viewMatrix",L.matrixWorldInverse);const Yn=Ut.map.cameraPosition;Yn!==void 0&&Yn.setValue(z,Ie.setFromMatrixPosition(L.matrixWorld)),We.logarithmicDepthBuffer&&Ut.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Ut.setValue(z,"isOrthographic",L.isOrthographicCamera===!0),T!==L&&(T=L,en=!0,Si=!0)}if(Z.isSkinnedMesh){Ut.setOptional(z,Z,"bindMatrix"),Ut.setOptional(z,Z,"bindMatrixInverse");const Mn=Z.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ut.setValue(z,"boneTexture",Mn.boneTexture,D))}Z.isBatchedMesh&&(Ut.setOptional(z,Z,"batchingTexture"),Ut.setValue(z,"batchingTexture",Z._matricesTexture,D),Ut.setOptional(z,Z,"batchingIdTexture"),Ut.setValue(z,"batchingIdTexture",Z._indirectTexture,D),Ut.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ut.setValue(z,"batchingColorTexture",Z._colorsTexture,D));const Ni=oe.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&ut.update(Z,oe,pn),(en||rt.receiveShadow!==Z.receiveShadow)&&(rt.receiveShadow=Z.receiveShadow,Ut.setValue(z,"receiveShadow",Z.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(qn.envMap.value=Ze,qn.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&J.environment!==null&&(qn.envMapIntensity.value=J.environmentIntensity),en&&(Ut.setValue(z,"toneMappingExposure",w.toneMappingExposure),rt.needsLights&&Da(qn,Si),Le&&le.fog===!0&&Ne.refreshFogUniforms(qn,Le),Ne.refreshMaterialUniforms(qn,le,W,de,x.state.transmissionRenderTarget[L.id]),wc.upload(z,Pa(rt),qn,D)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(wc.upload(z,Pa(rt),qn,D),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Ut.setValue(z,"center",Z.center),Ut.setValue(z,"modelViewMatrix",Z.modelViewMatrix),Ut.setValue(z,"normalMatrix",Z.normalMatrix),Ut.setValue(z,"modelMatrix",Z.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const Mn=le.uniformsGroups;for(let Yn=0,Pn=Mn.length;Yn<Pn;Yn++){const Ia=Mn[Yn];K.update(Ia,pn),K.bind(Ia,pn)}}return pn}function Da(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function Bc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(L,J,oe){ze.get(L.texture).__webglTexture=J,ze.get(L.depthTexture).__webglTexture=oe;const le=ze.get(L);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=oe===void 0,le.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,J){const oe=ze.get(L);oe.__webglFramebuffer=J,oe.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(L,J=0,oe=0){k=L,I=J,N=oe;let le=!0,Z=null,Le=!1,Re=!1;if(L){const Ze=ze.get(L);if(Ze.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(z.FRAMEBUFFER,null),le=!1;else if(Ze.__webglFramebuffer===void 0)D.setupRenderTarget(L);else if(Ze.__hasExternalTextures)D.rebindTextures(L,ze.get(L.texture).__webglTexture,ze.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const nt=L.depthTexture;if(Ze.__boundDepthTexture!==nt){if(nt!==null&&ze.has(nt)&&(L.width!==nt.image.width||L.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(L)}}const dt=L.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Re=!0);const ft=ze.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ft[J])?Z=ft[J][oe]:Z=ft[J],Le=!0):L.samples>0&&D.useMultisampledRTT(L)===!1?Z=ze.get(L).__webglMultisampledFramebuffer:Array.isArray(ft)?Z=ft[oe]:Z=ft,U.copy(L.viewport),Y.copy(L.scissor),j=L.scissorTest}else U.copy(F).multiplyScalar(W).floor(),Y.copy(Q).multiplyScalar(W).floor(),j=pe;if(De.bindFramebuffer(z.FRAMEBUFFER,Z)&&le&&De.drawBuffers(L,Z),De.viewport(U),De.scissor(Y),De.setScissorTest(j),Le){const Ze=ze.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ze.__webglTexture,oe)}else if(Re){const Ze=ze.get(L.texture),dt=J||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ze.__webglTexture,oe||0,dt)}R=-1},this.readRenderTargetPixels=function(L,J,oe,le,Z,Le,Re){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(tt=tt[Re]),tt){De.bindFramebuffer(z.FRAMEBUFFER,tt);try{const Ze=L.texture,dt=Ze.format,ft=Ze.type;if(!We.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-le&&oe>=0&&oe<=L.height-Z&&z.readPixels(J,oe,le,Z,pt.convert(dt),pt.convert(ft),Le)}finally{const Ze=k!==null?ze.get(k).__webglFramebuffer:null;De.bindFramebuffer(z.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,J,oe,le,Z,Le,Re){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(tt=tt[Re]),tt){const Ze=L.texture,dt=Ze.format,ft=Ze.type;if(!We.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=L.width-le&&oe>=0&&oe<=L.height-Z){De.bindFramebuffer(z.FRAMEBUFFER,tt);const nt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.bufferData(z.PIXEL_PACK_BUFFER,Le.byteLength,z.STREAM_READ),z.readPixels(J,oe,le,Z,pt.convert(dt),pt.convert(ft),0);const wt=k!==null?ze.get(k).__webglFramebuffer:null;De.bindFramebuffer(z.FRAMEBUFFER,wt);const Pt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await gx(z,Pt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Le),z.deleteBuffer(nt),z.deleteSync(Pt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,J=null,oe=0){L.isTexture!==!0&&(pa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,L=arguments[1]);const le=Math.pow(2,-oe),Z=Math.floor(L.image.width*le),Le=Math.floor(L.image.height*le),Re=J!==null?J.x:0,tt=J!==null?J.y:0;D.setTexture2D(L,0),z.copyTexSubImage2D(z.TEXTURE_2D,oe,0,0,Re,tt,Z,Le),De.unbindTexture()},this.copyTextureToTexture=function(L,J,oe=null,le=null,Z=0){L.isTexture!==!0&&(pa("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,L=arguments[1],J=arguments[2],Z=arguments[3]||0,oe=null);let Le,Re,tt,Ze,dt,ft,nt,wt,Pt;const Et=L.isCompressedTexture?L.mipmaps[Z]:L.image;oe!==null?(Le=oe.max.x-oe.min.x,Re=oe.max.y-oe.min.y,tt=oe.isBox3?oe.max.z-oe.min.z:1,Ze=oe.min.x,dt=oe.min.y,ft=oe.isBox3?oe.min.z:0):(Le=Et.width,Re=Et.height,tt=Et.depth||1,Ze=0,dt=0,ft=0),le!==null?(nt=le.x,wt=le.y,Pt=le.z):(nt=0,wt=0,Pt=0);const fn=pt.convert(J.format),yt=pt.convert(J.type);let rt;J.isData3DTexture?(D.setTexture3D(J,0),rt=z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(D.setTexture2DArray(J,0),rt=z.TEXTURE_2D_ARRAY):(D.setTexture2D(J,0),rt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,J.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,J.unpackAlignment);const ri=z.getParameter(z.UNPACK_ROW_LENGTH),bt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),pn=z.getParameter(z.UNPACK_SKIP_PIXELS),si=z.getParameter(z.UNPACK_SKIP_ROWS),en=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Et.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Et.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,dt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ft);const Si=L.isDataArrayTexture||L.isData3DTexture,Ut=J.isDataArrayTexture||J.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const qn=ze.get(L),Ni=ze.get(J),Mn=ze.get(qn.__renderTarget),Yn=ze.get(Ni.__renderTarget);De.bindFramebuffer(z.READ_FRAMEBUFFER,Mn.__webglFramebuffer),De.bindFramebuffer(z.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let Pn=0;Pn<tt;Pn++)Si&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(L).__webglTexture,Z,ft+Pn),L.isDepthTexture?(Ut&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(J).__webglTexture,Z,Pt+Pn),z.blitFramebuffer(Ze,dt,Le,Re,nt,wt,Le,Re,z.DEPTH_BUFFER_BIT,z.NEAREST)):Ut?z.copyTexSubImage3D(rt,Z,nt,wt,Pt+Pn,Ze,dt,Le,Re):z.copyTexSubImage2D(rt,Z,nt,wt,Pt+Pn,Ze,dt,Le,Re);De.bindFramebuffer(z.READ_FRAMEBUFFER,null),De.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ut?L.isDataTexture||L.isData3DTexture?z.texSubImage3D(rt,Z,nt,wt,Pt,Le,Re,tt,fn,yt,Et.data):J.isCompressedArrayTexture?z.compressedTexSubImage3D(rt,Z,nt,wt,Pt,Le,Re,tt,fn,Et.data):z.texSubImage3D(rt,Z,nt,wt,Pt,Le,Re,tt,fn,yt,Et):L.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Z,nt,wt,Le,Re,fn,yt,Et.data):L.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Z,nt,wt,Et.width,Et.height,fn,Et.data):z.texSubImage2D(z.TEXTURE_2D,Z,nt,wt,Le,Re,fn,yt,Et);z.pixelStorei(z.UNPACK_ROW_LENGTH,ri),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,bt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,pn),z.pixelStorei(z.UNPACK_SKIP_ROWS,si),z.pixelStorei(z.UNPACK_SKIP_IMAGES,en),Z===0&&J.generateMipmaps&&z.generateMipmap(rt),De.unbindTexture()},this.copyTextureToTexture3D=function(L,J,oe=null,le=null,Z=0){return L.isTexture!==!0&&(pa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,le=arguments[1]||null,L=arguments[2],J=arguments[3],Z=arguments[4]||0),pa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,J,oe,le,Z)},this.initRenderTarget=function(L){ze.get(L).__webglFramebuffer===void 0&&D.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?D.setTextureCube(L,0):L.isData3DTexture?D.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?D.setTexture2DArray(L,0):D.setTexture2D(L,0),De.unbindTexture()},this.resetState=function(){I=0,N=0,k=null,De.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}class hf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(e),this.density=t}clone(){return new hf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class iv extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cw extends bn{constructor(e=null,t=1,r=1,o,a,c,u,h,f=jn,p=jn,v,g){super(null,c,u,h,f,p,o,a,v,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kg extends ii{constructor(e,t,r,o=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const eo=new Nt,Jg=new Nt,nc=[],Zg=new ms,bw=new Nt,ua=new Ve,da=new To;class rv extends Ve{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kg(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<r;o++)this.setMatrixAt(o,bw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,eo),Zg.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(Zg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new To),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,eo),da.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,o=this.morphTexture.source.data.data,a=r.length+1,c=e*a+1;for(let u=0;u<r.length;u++)r[u]=o[c+u]}raycast(e,t){const r=this.matrixWorld,o=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(r),e.ray.intersectsSphere(da)!==!1))for(let a=0;a<o;a++){this.getMatrixAt(a,eo),Jg.multiplyMatrices(r,eo),ua.matrixWorld=Jg,ua.raycast(e,nc);for(let c=0,u=nc.length;c<u;c++){const h=nc[c];h.instanceId=a,h.object=this,t.push(h)}nc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const r=t.morphTargetInfluences,o=r.length+1;this.morphTexture===null&&(this.morphTexture=new Cw(new Float32Array(o*this.count),o,this.count,sf,Pi));const a=this.morphTexture.source.data.data;let c=0;for(let f=0;f<r.length;f++)c+=r[f];const u=this.geometry.morphTargetsRelative?1:1-c,h=o*e;a[h]=u,a.set(r,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class sv extends Ao{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pc=new V,Lc=new V,Qg=new Nt,ha=new V0,ic=new To,Jd=new V,e0=new V;class Rw extends Zt{constructor(e=new kn,t=new sv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,a=t.count;o<a;o++)Pc.fromBufferAttribute(t,o-1),Lc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Pc.distanceTo(Lc);e.setAttribute("lineDistance",new Bt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,a=e.params.Line.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ic.copy(r.boundingSphere),ic.applyMatrix4(o),ic.radius+=a,e.ray.intersectsSphere(ic)===!1)return;Qg.copy(o).invert(),ha.copy(e.ray).applyMatrix4(Qg);const u=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,f=this.isLineSegments?2:1,p=r.index,g=r.attributes.position;if(p!==null){const y=Math.max(0,c.start),M=Math.min(p.count,c.start+c.count);for(let E=y,S=M-1;E<S;E+=f){const x=p.getX(E),b=p.getX(E+1),C=rc(this,e,ha,h,x,b);C&&t.push(C)}if(this.isLineLoop){const E=p.getX(M-1),S=p.getX(y),x=rc(this,e,ha,h,E,S);x&&t.push(x)}}else{const y=Math.max(0,c.start),M=Math.min(g.count,c.start+c.count);for(let E=y,S=M-1;E<S;E+=f){const x=rc(this,e,ha,h,E,E+1);x&&t.push(x)}if(this.isLineLoop){const E=rc(this,e,ha,h,M-1,y);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){const u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function rc(i,e,t,r,o,a){const c=i.geometry.attributes.position;if(Pc.fromBufferAttribute(c,o),Lc.fromBufferAttribute(c,a),t.distanceSqToSegment(Pc,Lc,Jd,e0)>r)return;Jd.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Jd);if(!(h<e.near||h>e.far))return{distance:h,point:e0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const t0=new V,n0=new V;class Pw extends Rw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,a=t.count;o<a;o+=2)t0.fromBufferAttribute(t,o),n0.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+t0.distanceTo(n0);e.setAttribute("lineDistance",new Bt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Li{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),a=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),a+=r.distanceTo(o),t.push(a),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const a=r.length;let c;t?c=t:c=e*r[a-1];let u=0,h=a-1,f;for(;u<=h;)if(o=Math.floor(u+(h-u)/2),f=r[o]-c,f<0)u=o+1;else if(f>0)h=o-1;else{h=o;break}if(o=h,r[o]===c)return o/(a-1);const p=r[o],g=r[o+1]-p,y=(c-p)/g;return(o+y)/(a-1)}getTangent(e,t){let o=e-1e-4,a=e+1e-4;o<0&&(o=0),a>1&&(a=1);const c=this.getPoint(o),u=this.getPoint(a),h=t||(c.isVector2?new ke:new V);return h.copy(u).sub(c).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new V,o=[],a=[],c=[],u=new V,h=new Nt;for(let y=0;y<=e;y++){const M=y/e;o[y]=this.getTangentAt(M,new V)}a[0]=new V,c[0]=new V;let f=Number.MAX_VALUE;const p=Math.abs(o[0].x),v=Math.abs(o[0].y),g=Math.abs(o[0].z);p<=f&&(f=p,r.set(1,0,0)),v<=f&&(f=v,r.set(0,1,0)),g<=f&&r.set(0,0,1),u.crossVectors(o[0],r).normalize(),a[0].crossVectors(o[0],u),c[0].crossVectors(o[0],a[0]);for(let y=1;y<=e;y++){if(a[y]=a[y-1].clone(),c[y]=c[y-1].clone(),u.crossVectors(o[y-1],o[y]),u.length()>Number.EPSILON){u.normalize();const M=Math.acos(hn(o[y-1].dot(o[y]),-1,1));a[y].applyMatrix4(h.makeRotationAxis(u,M))}c[y].crossVectors(o[y],a[y])}if(t===!0){let y=Math.acos(hn(a[0].dot(a[e]),-1,1));y/=e,o[0].dot(u.crossVectors(a[0],a[e]))>0&&(y=-y);for(let M=1;M<=e;M++)a[M].applyMatrix4(h.makeRotationAxis(o[M],y*M)),c[M].crossVectors(o[M],a[M])}return{tangents:o,normals:a,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ff extends Li{constructor(e=0,t=0,r=1,o=1,a=0,c=Math.PI*2,u=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=c,this.aClockwise=u,this.aRotation=h}getPoint(e,t=new ke){const r=t,o=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const c=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=o;for(;a>o;)a-=o;a<Number.EPSILON&&(c?a=0:a=o),this.aClockwise===!0&&!c&&(a===o?a=-o:a=a-o);const u=this.aStartAngle+e*a;let h=this.aX+this.xRadius*Math.cos(u),f=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){const p=Math.cos(this.aRotation),v=Math.sin(this.aRotation),g=h-this.aX,y=f-this.aY;h=g*p-y*v+this.aX,f=g*v+y*p+this.aY}return r.set(h,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Lw extends ff{constructor(e,t,r,o,a,c){super(e,t,r,r,o,a,c),this.isArcCurve=!0,this.type="ArcCurve"}}function pf(){let i=0,e=0,t=0,r=0;function o(a,c,u,h){i=a,e=u,t=-3*a+3*c-2*u-h,r=2*a-2*c+u+h}return{initCatmullRom:function(a,c,u,h,f){o(c,u,f*(u-a),f*(h-c))},initNonuniformCatmullRom:function(a,c,u,h,f,p,v){let g=(c-a)/f-(u-a)/(f+p)+(u-c)/p,y=(u-c)/p-(h-c)/(p+v)+(h-u)/v;g*=p,y*=p,o(c,u,g,y)},calc:function(a){const c=a*a,u=c*a;return i+e*a+t*c+r*u}}}const sc=new V,Zd=new pf,Qd=new pf,eh=new pf;class Dw extends Li{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new V){const r=t,o=this.points,a=o.length,c=(a-(this.closed?0:1))*e;let u=Math.floor(c),h=c-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/a)+1)*a:h===0&&u===a-1&&(u=a-2,h=1);let f,p;this.closed||u>0?f=o[(u-1)%a]:(sc.subVectors(o[0],o[1]).add(o[0]),f=sc);const v=o[u%a],g=o[(u+1)%a];if(this.closed||u+2<a?p=o[(u+2)%a]:(sc.subVectors(o[a-1],o[a-2]).add(o[a-1]),p=sc),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(f.distanceToSquared(v),y),E=Math.pow(v.distanceToSquared(g),y),S=Math.pow(g.distanceToSquared(p),y);E<1e-4&&(E=1),M<1e-4&&(M=E),S<1e-4&&(S=E),Zd.initNonuniformCatmullRom(f.x,v.x,g.x,p.x,M,E,S),Qd.initNonuniformCatmullRom(f.y,v.y,g.y,p.y,M,E,S),eh.initNonuniformCatmullRom(f.z,v.z,g.z,p.z,M,E,S)}else this.curveType==="catmullrom"&&(Zd.initCatmullRom(f.x,v.x,g.x,p.x,this.tension),Qd.initCatmullRom(f.y,v.y,g.y,p.y,this.tension),eh.initCatmullRom(f.z,v.z,g.z,p.z,this.tension));return r.set(Zd.calc(h),Qd.calc(h),eh.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new V().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function i0(i,e,t,r,o){const a=(r-e)*.5,c=(o-t)*.5,u=i*i,h=i*u;return(2*t-2*r+a+c)*h+(-3*t+3*r-2*a-c)*u+a*i+t}function Iw(i,e){const t=1-i;return t*t*e}function Nw(i,e){return 2*(1-i)*i*e}function Uw(i,e){return i*i*e}function _a(i,e,t,r){return Iw(i,e)+Nw(i,t)+Uw(i,r)}function Fw(i,e){const t=1-i;return t*t*t*e}function kw(i,e){const t=1-i;return 3*t*t*i*e}function Ow(i,e){return 3*(1-i)*i*i*e}function zw(i,e){return i*i*i*e}function xa(i,e,t,r,o){return Fw(i,e)+kw(i,t)+Ow(i,r)+zw(i,o)}class ov extends Li{constructor(e=new ke,t=new ke,r=new ke,o=new ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new ke){const r=t,o=this.v0,a=this.v1,c=this.v2,u=this.v3;return r.set(xa(e,o.x,a.x,c.x,u.x),xa(e,o.y,a.y,c.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bw extends Li{constructor(e=new V,t=new V,r=new V,o=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new V){const r=t,o=this.v0,a=this.v1,c=this.v2,u=this.v3;return r.set(xa(e,o.x,a.x,c.x,u.x),xa(e,o.y,a.y,c.y,u.y),xa(e,o.z,a.z,c.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class av extends Li{constructor(e=new ke,t=new ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ke){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vw extends Li{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lv extends Li{constructor(e=new ke,t=new ke,r=new ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new ke){const r=t,o=this.v0,a=this.v1,c=this.v2;return r.set(_a(e,o.x,a.x,c.x),_a(e,o.y,a.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gw extends Li{constructor(e=new V,t=new V,r=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new V){const r=t,o=this.v0,a=this.v1,c=this.v2;return r.set(_a(e,o.x,a.x,c.x),_a(e,o.y,a.y,c.y),_a(e,o.z,a.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cv extends Li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ke){const r=t,o=this.points,a=(o.length-1)*e,c=Math.floor(a),u=a-c,h=o[c===0?c:c-1],f=o[c],p=o[c>o.length-2?o.length-1:c+1],v=o[c>o.length-3?o.length-1:c+2];return r.set(i0(u,h.x,f.x,p.x,v.x),i0(u,h.y,f.y,p.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new ke().fromArray(o))}return this}}var qh=Object.freeze({__proto__:null,ArcCurve:Lw,CatmullRomCurve3:Dw,CubicBezierCurve:ov,CubicBezierCurve3:Bw,EllipseCurve:ff,LineCurve:av,LineCurve3:Vw,QuadraticBezierCurve:lv,QuadraticBezierCurve3:Gw,SplineCurve:cv});class Hw extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qh[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let a=0;for(;a<o.length;){if(o[a]>=r){const c=o[a]-r,u=this.curves[a],h=u.getLength(),f=h===0?0:1-c/h;return u.getPointAt(f,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,a=this.curves;o<a.length;o++){const c=a[o],u=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,h=c.getPoints(u);for(let f=0;f<h.length;f++){const p=h[f];r&&r.equals(p)||(t.push(p),r=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new qh[o.type]().fromJSON(o))}return this}}class r0 extends Hw{constructor(e){super(),this.type="Path",this.currentPoint=new ke,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new av(this.currentPoint.clone(),new ke(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const a=new lv(this.currentPoint.clone(),new ke(e,t),new ke(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,a,c){const u=new ov(this.currentPoint.clone(),new ke(e,t),new ke(r,o),new ke(a,c));return this.curves.push(u),this.currentPoint.set(a,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new cv(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,a,c){const u=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+u,t+h,r,o,a,c),this}absarc(e,t,r,o,a,c){return this.absellipse(e,t,r,r,o,a,c),this}ellipse(e,t,r,o,a,c,u,h){const f=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+f,t+p,r,o,a,c,u,h),this}absellipse(e,t,r,o,a,c,u,h){const f=new ff(e,t,r,o,a,c,u,h);if(this.curves.length>0){const v=f.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(f);const p=f.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class hs extends kn{constructor(e=1,t=1,r=1,o=32,a=1,c=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:a,openEnded:c,thetaStart:u,thetaLength:h};const f=this;o=Math.floor(o),a=Math.floor(a);const p=[],v=[],g=[],y=[];let M=0;const E=[],S=r/2;let x=0;b(),c===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(p),this.setAttribute("position",new Bt(v,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(y,2));function b(){const w=new V,G=new V;let I=0;const N=(t-e)/r;for(let k=0;k<=a;k++){const R=[],T=k/a,U=T*(t-e)+e;for(let Y=0;Y<=o;Y++){const j=Y/o,ne=j*h+u,he=Math.sin(ne),ae=Math.cos(ne);G.x=U*he,G.y=-T*r+S,G.z=U*ae,v.push(G.x,G.y,G.z),w.set(he,N,ae).normalize(),g.push(w.x,w.y,w.z),y.push(j,1-T),R.push(M++)}E.push(R)}for(let k=0;k<o;k++)for(let R=0;R<a;R++){const T=E[R][k],U=E[R+1][k],Y=E[R+1][k+1],j=E[R][k+1];(e>0||R!==0)&&(p.push(T,U,j),I+=3),(t>0||R!==a-1)&&(p.push(U,Y,j),I+=3)}f.addGroup(x,I,0),x+=I}function C(w){const G=M,I=new ke,N=new V;let k=0;const R=w===!0?e:t,T=w===!0?1:-1;for(let Y=1;Y<=o;Y++)v.push(0,S*T,0),g.push(0,T,0),y.push(.5,.5),M++;const U=M;for(let Y=0;Y<=o;Y++){const ne=Y/o*h+u,he=Math.cos(ne),ae=Math.sin(ne);N.x=R*ae,N.y=S*T,N.z=R*he,v.push(N.x,N.y,N.z),g.push(0,T,0),I.x=he*.5+.5,I.y=ae*.5*T+.5,y.push(I.x,I.y),M++}for(let Y=0;Y<o;Y++){const j=G+Y,ne=U+Y;w===!0?p.push(ne,ne+1,j):p.push(ne+1,ne,j),k+=3}f.addGroup(x,k,w===!0?1:2),x+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fo extends hs{constructor(e=1,t=1,r=32,o=1,a=!1,c=0,u=Math.PI*2){super(0,e,t,r,o,a,c,u),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:u}}static fromJSON(e){return new fo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fc extends kn{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const a=[],c=[];u(o),f(r),p(),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(a.slice(),3)),this.setAttribute("uv",new Bt(c,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function u(b){const C=new V,w=new V,G=new V;for(let I=0;I<t.length;I+=3)y(t[I+0],C),y(t[I+1],w),y(t[I+2],G),h(C,w,G,b)}function h(b,C,w,G){const I=G+1,N=[];for(let k=0;k<=I;k++){N[k]=[];const R=b.clone().lerp(w,k/I),T=C.clone().lerp(w,k/I),U=I-k;for(let Y=0;Y<=U;Y++)Y===0&&k===I?N[k][Y]=R:N[k][Y]=R.clone().lerp(T,Y/U)}for(let k=0;k<I;k++)for(let R=0;R<2*(I-k)-1;R++){const T=Math.floor(R/2);R%2===0?(g(N[k][T+1]),g(N[k+1][T]),g(N[k][T])):(g(N[k][T+1]),g(N[k+1][T+1]),g(N[k+1][T]))}}function f(b){const C=new V;for(let w=0;w<a.length;w+=3)C.x=a[w+0],C.y=a[w+1],C.z=a[w+2],C.normalize().multiplyScalar(b),a[w+0]=C.x,a[w+1]=C.y,a[w+2]=C.z}function p(){const b=new V;for(let C=0;C<a.length;C+=3){b.x=a[C+0],b.y=a[C+1],b.z=a[C+2];const w=S(b)/2/Math.PI+.5,G=x(b)/Math.PI+.5;c.push(w,1-G)}M(),v()}function v(){for(let b=0;b<c.length;b+=6){const C=c[b+0],w=c[b+2],G=c[b+4],I=Math.max(C,w,G),N=Math.min(C,w,G);I>.9&&N<.1&&(C<.2&&(c[b+0]+=1),w<.2&&(c[b+2]+=1),G<.2&&(c[b+4]+=1))}}function g(b){a.push(b.x,b.y,b.z)}function y(b,C){const w=b*3;C.x=e[w+0],C.y=e[w+1],C.z=e[w+2]}function M(){const b=new V,C=new V,w=new V,G=new V,I=new ke,N=new ke,k=new ke;for(let R=0,T=0;R<a.length;R+=9,T+=6){b.set(a[R+0],a[R+1],a[R+2]),C.set(a[R+3],a[R+4],a[R+5]),w.set(a[R+6],a[R+7],a[R+8]),I.set(c[T+0],c[T+1]),N.set(c[T+2],c[T+3]),k.set(c[T+4],c[T+5]),G.copy(b).add(C).add(w).divideScalar(3);const U=S(G);E(I,T+0,b,U),E(N,T+2,C,U),E(k,T+4,w,U)}}function E(b,C,w,G){G<0&&b.x===1&&(c[C]=b.x-1),w.x===0&&w.z===0&&(c[C]=G/2/Math.PI+.5)}function S(b){return Math.atan2(b.z,-b.x)}function x(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fc(e.vertices,e.indices,e.radius,e.details)}}class mf extends Fc{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=1/r,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-r,0,-o,r,0,o,-r,0,o,r,-o,-r,0,-o,r,0,o,-r,0,o,r,0,-r,0,-o,r,0,-o,-r,0,o,r,0,o],c=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,c,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mf(e.radius,e.detail)}}class gf extends r0{constructor(e){super(e),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new r0().fromJSON(o))}return this}}const Ww={triangulate:function(i,e,t=2){const r=e&&e.length,o=r?e[0]*t:i.length;let a=uv(i,0,o,t,!0);const c=[];if(!a||a.next===a.prev)return c;let u,h,f,p,v,g,y;if(r&&(a=$w(i,e,a,t)),i.length>80*t){u=f=i[0],h=p=i[1];for(let M=t;M<o;M+=t)v=i[M],g=i[M+1],v<u&&(u=v),g<h&&(h=g),v>f&&(f=v),g>p&&(p=g);y=Math.max(f-u,p-h),y=y!==0?32767/y:0}return wa(a,c,t,u,h,y,0),c}};function uv(i,e,t,r,o){let a,c;if(o===oT(i,e,t,r)>0)for(a=e;a<t;a+=r)c=s0(a,i[a],i[a+1],c);else for(a=t-r;a>=e;a-=r)c=s0(a,i[a],i[a+1],c);return c&&kc(c,c.next)&&(Aa(c),c=c.next),c}function fs(i,e){if(!i)return i;e||(e=i);let t=i,r;do if(r=!1,!t.steiner&&(kc(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function wa(i,e,t,r,o,a,c){if(!i)return;!c&&a&&eT(i,r,o,a);let u=i,h,f;for(;i.prev!==i.next;){if(h=i.prev,f=i.next,a?jw(i,r,o,a):Xw(i)){e.push(h.i/t|0),e.push(i.i/t|0),e.push(f.i/t|0),Aa(i),i=f.next,u=f.next;continue}if(i=f,i===u){c?c===1?(i=qw(fs(i),e,t),wa(i,e,t,r,o,a,2)):c===2&&Yw(i,e,t,r,o,a):wa(fs(i),e,t,r,o,a,1);break}}}function Xw(i){const e=i.prev,t=i,r=i.next;if(Xt(e,t,r)>=0)return!1;const o=e.x,a=t.x,c=r.x,u=e.y,h=t.y,f=r.y,p=o<a?o<c?o:c:a<c?a:c,v=u<h?u<f?u:f:h<f?h:f,g=o>a?o>c?o:c:a>c?a:c,y=u>h?u>f?u:f:h>f?h:f;let M=r.next;for(;M!==e;){if(M.x>=p&&M.x<=g&&M.y>=v&&M.y<=y&&lo(o,u,a,h,c,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function jw(i,e,t,r){const o=i.prev,a=i,c=i.next;if(Xt(o,a,c)>=0)return!1;const u=o.x,h=a.x,f=c.x,p=o.y,v=a.y,g=c.y,y=u<h?u<f?u:f:h<f?h:f,M=p<v?p<g?p:g:v<g?v:g,E=u>h?u>f?u:f:h>f?h:f,S=p>v?p>g?p:g:v>g?v:g,x=Yh(y,M,e,t,r),b=Yh(E,S,e,t,r);let C=i.prevZ,w=i.nextZ;for(;C&&C.z>=x&&w&&w.z<=b;){if(C.x>=y&&C.x<=E&&C.y>=M&&C.y<=S&&C!==o&&C!==c&&lo(u,p,h,v,f,g,C.x,C.y)&&Xt(C.prev,C,C.next)>=0||(C=C.prevZ,w.x>=y&&w.x<=E&&w.y>=M&&w.y<=S&&w!==o&&w!==c&&lo(u,p,h,v,f,g,w.x,w.y)&&Xt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;C&&C.z>=x;){if(C.x>=y&&C.x<=E&&C.y>=M&&C.y<=S&&C!==o&&C!==c&&lo(u,p,h,v,f,g,C.x,C.y)&&Xt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;w&&w.z<=b;){if(w.x>=y&&w.x<=E&&w.y>=M&&w.y<=S&&w!==o&&w!==c&&lo(u,p,h,v,f,g,w.x,w.y)&&Xt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function qw(i,e,t){let r=i;do{const o=r.prev,a=r.next.next;!kc(o,a)&&dv(o,r,r.next,a)&&Ta(o,a)&&Ta(a,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(a.i/t|0),Aa(r),Aa(r.next),r=i=a),r=r.next}while(r!==i);return fs(r)}function Yw(i,e,t,r,o,a){let c=i;do{let u=c.next.next;for(;u!==c.prev;){if(c.i!==u.i&&iT(c,u)){let h=hv(c,u);c=fs(c,c.next),h=fs(h,h.next),wa(c,e,t,r,o,a,0),wa(h,e,t,r,o,a,0);return}u=u.next}c=c.next}while(c!==i)}function $w(i,e,t,r){const o=[];let a,c,u,h,f;for(a=0,c=e.length;a<c;a++)u=e[a]*r,h=a<c-1?e[a+1]*r:i.length,f=uv(i,u,h,r,!1),f===f.next&&(f.steiner=!0),o.push(nT(f));for(o.sort(Kw),a=0;a<o.length;a++)t=Jw(o[a],t);return t}function Kw(i,e){return i.x-e.x}function Jw(i,e){const t=Zw(i,e);if(!t)return e;const r=hv(t,i);return fs(r,r.next),fs(t,t.next)}function Zw(i,e){let t=e,r=-1/0,o;const a=i.x,c=i.y;do{if(c<=t.y&&c>=t.next.y&&t.next.y!==t.y){const g=t.x+(c-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=a&&g>r&&(r=g,o=t.x<t.next.x?t:t.next,g===a))return o}t=t.next}while(t!==e);if(!o)return null;const u=o,h=o.x,f=o.y;let p=1/0,v;t=o;do a>=t.x&&t.x>=h&&a!==t.x&&lo(c<f?a:r,c,h,f,c<f?r:a,c,t.x,t.y)&&(v=Math.abs(c-t.y)/(a-t.x),Ta(t,i)&&(v<p||v===p&&(t.x>o.x||t.x===o.x&&Qw(o,t)))&&(o=t,p=v)),t=t.next;while(t!==u);return o}function Qw(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function eT(i,e,t,r){let o=i;do o.z===0&&(o.z=Yh(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,tT(o)}function tT(i){let e,t,r,o,a,c,u,h,f=1;do{for(t=i,i=null,a=null,c=0;t;){for(c++,r=t,u=0,e=0;e<f&&(u++,r=r.nextZ,!!r);e++);for(h=f;u>0||h>0&&r;)u!==0&&(h===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,u--):(o=r,r=r.nextZ,h--),a?a.nextZ=o:i=o,o.prevZ=a,a=o;t=r}a.nextZ=null,f*=2}while(c>1);return i}function Yh(i,e,t,r,o){return i=(i-t)*o|0,e=(e-r)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function nT(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lo(i,e,t,r,o,a,c,u){return(o-c)*(e-u)>=(i-c)*(a-u)&&(i-c)*(r-u)>=(t-c)*(e-u)&&(t-c)*(a-u)>=(o-c)*(r-u)}function iT(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rT(i,e)&&(Ta(i,e)&&Ta(e,i)&&sT(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||kc(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function kc(i,e){return i.x===e.x&&i.y===e.y}function dv(i,e,t,r){const o=ac(Xt(i,e,t)),a=ac(Xt(i,e,r)),c=ac(Xt(t,r,i)),u=ac(Xt(t,r,e));return!!(o!==a&&c!==u||o===0&&oc(i,t,e)||a===0&&oc(i,r,e)||c===0&&oc(t,i,r)||u===0&&oc(t,e,r))}function oc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ac(i){return i>0?1:i<0?-1:0}function rT(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ta(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function sT(i,e){let t=i,r=!1;const o=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&o<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==i);return r}function hv(i,e){const t=new $h(i.i,i.x,i.y),r=new $h(e.i,e.x,e.y),o=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=o,o.prev=t,r.next=t,t.prev=r,a.next=r,r.prev=a,r}function s0(i,e,t,r){const o=new $h(i,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function Aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $h(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function oT(i,e,t,r){let o=0;for(let a=e,c=t-r;a<t;a+=r)o+=(i[c]-i[a])*(i[a+1]+i[c+1]),c=a;return o}class Sa{static area(e){const t=e.length;let r=0;for(let o=t-1,a=0;a<t;o=a++)r+=e[o].x*e[a].y-e[a].x*e[o].y;return r*.5}static isClockWise(e){return Sa.area(e)<0}static triangulateShape(e,t){const r=[],o=[],a=[];o0(e),a0(r,e);let c=e.length;t.forEach(o0);for(let h=0;h<t.length;h++)o.push(c),c+=t[h].length,a0(r,t[h]);const u=Ww.triangulate(r,o);for(let h=0;h<u.length;h+=3)a.push(u.slice(h,h+3));return a}}function o0(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function a0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Oc extends kn{constructor(e=new gf([new ke(.5,.5),new ke(-.5,.5),new ke(-.5,-.5),new ke(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const r=this,o=[],a=[];for(let u=0,h=e.length;u<h;u++){const f=e[u];c(f)}this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.computeVertexNormals();function c(u){const h=[],f=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1;let g=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:y-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3;const x=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:aT;let C,w=!1,G,I,N,k;x&&(C=x.getSpacedPoints(p),w=!0,g=!1,G=x.computeFrenetFrames(p,!1),I=new V,N=new V,k=new V),g||(S=0,y=0,M=0,E=0);const R=u.extractPoints(f);let T=R.shape;const U=R.holes;if(!Sa.isClockWise(T)){T=T.reverse();for(let _e=0,Te=U.length;_e<Te;_e++){const z=U[_e];Sa.isClockWise(z)&&(U[_e]=z.reverse())}}const j=Sa.triangulateShape(T,U),ne=T;for(let _e=0,Te=U.length;_e<Te;_e++){const z=U[_e];T=T.concat(z)}function he(_e,Te,z){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(Te,z)}const ae=T.length,de=j.length;function W(_e,Te,z){let et,Ae,We;const De=_e.x-Te.x,st=_e.y-Te.y,ze=z.x-_e.x,D=z.y-_e.y,P=De*De+st*st,ie=De*D-st*ze;if(Math.abs(ie)>Number.EPSILON){const me=Math.sqrt(P),xe=Math.sqrt(ze*ze+D*D),ge=Te.x-st/me,Je=Te.y+De/me,Ne=z.x-D/xe,Xe=z.y+ze/xe,vt=((Ne-ge)*D-(Xe-Je)*ze)/(De*D-st*ze);et=ge+De*vt-_e.x,Ae=Je+st*vt-_e.y;const Ce=et*et+Ae*Ae;if(Ce<=2)return new ke(et,Ae);We=Math.sqrt(Ce/2)}else{let me=!1;De>Number.EPSILON?ze>Number.EPSILON&&(me=!0):De<-Number.EPSILON?ze<-Number.EPSILON&&(me=!0):Math.sign(st)===Math.sign(D)&&(me=!0),me?(et=-st,Ae=De,We=Math.sqrt(P)):(et=De,Ae=st,We=Math.sqrt(P/2))}return new ke(et/We,Ae/We)}const X=[];for(let _e=0,Te=ne.length,z=Te-1,et=_e+1;_e<Te;_e++,z++,et++)z===Te&&(z=0),et===Te&&(et=0),X[_e]=W(ne[_e],ne[z],ne[et]);const $=[];let F,Q=X.concat();for(let _e=0,Te=U.length;_e<Te;_e++){const z=U[_e];F=[];for(let et=0,Ae=z.length,We=Ae-1,De=et+1;et<Ae;et++,We++,De++)We===Ae&&(We=0),De===Ae&&(De=0),F[et]=W(z[et],z[We],z[De]);$.push(F),Q=Q.concat(F)}for(let _e=0;_e<S;_e++){const Te=_e/S,z=y*Math.cos(Te*Math.PI/2),et=M*Math.sin(Te*Math.PI/2)+E;for(let Ae=0,We=ne.length;Ae<We;Ae++){const De=he(ne[Ae],X[Ae],et);fe(De.x,De.y,-z)}for(let Ae=0,We=U.length;Ae<We;Ae++){const De=U[Ae];F=$[Ae];for(let st=0,ze=De.length;st<ze;st++){const D=he(De[st],F[st],et);fe(D.x,D.y,-z)}}}const pe=M+E;for(let _e=0;_e<ae;_e++){const Te=g?he(T[_e],Q[_e],pe):T[_e];w?(N.copy(G.normals[0]).multiplyScalar(Te.x),I.copy(G.binormals[0]).multiplyScalar(Te.y),k.copy(C[0]).add(N).add(I),fe(k.x,k.y,k.z)):fe(Te.x,Te.y,0)}for(let _e=1;_e<=p;_e++)for(let Te=0;Te<ae;Te++){const z=g?he(T[Te],Q[Te],pe):T[Te];w?(N.copy(G.normals[_e]).multiplyScalar(z.x),I.copy(G.binormals[_e]).multiplyScalar(z.y),k.copy(C[_e]).add(N).add(I),fe(k.x,k.y,k.z)):fe(z.x,z.y,v/p*_e)}for(let _e=S-1;_e>=0;_e--){const Te=_e/S,z=y*Math.cos(Te*Math.PI/2),et=M*Math.sin(Te*Math.PI/2)+E;for(let Ae=0,We=ne.length;Ae<We;Ae++){const De=he(ne[Ae],X[Ae],et);fe(De.x,De.y,v+z)}for(let Ae=0,We=U.length;Ae<We;Ae++){const De=U[Ae];F=$[Ae];for(let st=0,ze=De.length;st<ze;st++){const D=he(De[st],F[st],et);w?fe(D.x,D.y+C[p-1].y,C[p-1].x+z):fe(D.x,D.y,v+z)}}}ee(),ce();function ee(){const _e=o.length/3;if(g){let Te=0,z=ae*Te;for(let et=0;et<de;et++){const Ae=j[et];Se(Ae[2]+z,Ae[1]+z,Ae[0]+z)}Te=p+S*2,z=ae*Te;for(let et=0;et<de;et++){const Ae=j[et];Se(Ae[0]+z,Ae[1]+z,Ae[2]+z)}}else{for(let Te=0;Te<de;Te++){const z=j[Te];Se(z[2],z[1],z[0])}for(let Te=0;Te<de;Te++){const z=j[Te];Se(z[0]+ae*p,z[1]+ae*p,z[2]+ae*p)}}r.addGroup(_e,o.length/3-_e,0)}function ce(){const _e=o.length/3;let Te=0;ve(ne,Te),Te+=ne.length;for(let z=0,et=U.length;z<et;z++){const Ae=U[z];ve(Ae,Te),Te+=Ae.length}r.addGroup(_e,o.length/3-_e,1)}function ve(_e,Te){let z=_e.length;for(;--z>=0;){const et=z;let Ae=z-1;Ae<0&&(Ae=_e.length-1);for(let We=0,De=p+S*2;We<De;We++){const st=ae*We,ze=ae*(We+1),D=Te+et+st,P=Te+Ae+st,ie=Te+Ae+ze,me=Te+et+ze;Ie(D,P,ie,me)}}}function fe(_e,Te,z){h.push(_e),h.push(Te),h.push(z)}function Se(_e,Te,z){He(_e),He(Te),He(z);const et=o.length/3,Ae=b.generateTopUV(r,o,et-3,et-2,et-1);ct(Ae[0]),ct(Ae[1]),ct(Ae[2])}function Ie(_e,Te,z,et){He(_e),He(Te),He(et),He(Te),He(z),He(et);const Ae=o.length/3,We=b.generateSideWallUV(r,o,Ae-6,Ae-3,Ae-2,Ae-1);ct(We[0]),ct(We[1]),ct(We[3]),ct(We[1]),ct(We[2]),ct(We[3])}function He(_e){o.push(h[_e*3+0]),o.push(h[_e*3+1]),o.push(h[_e*3+2])}function ct(_e){a.push(_e.x),a.push(_e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return lT(t,r,e)}static fromJSON(e,t){const r=[];for(let a=0,c=e.shapes.length;a<c;a++){const u=t[e.shapes[a]];r.push(u)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new qh[o.type]().fromJSON(o)),new Oc(r,e.options)}}const aT={generateTopUV:function(i,e,t,r,o){const a=e[t*3],c=e[t*3+1],u=e[r*3],h=e[r*3+1],f=e[o*3],p=e[o*3+1];return[new ke(a,c),new ke(u,h),new ke(f,p)]},generateSideWallUV:function(i,e,t,r,o,a){const c=e[t*3],u=e[t*3+1],h=e[t*3+2],f=e[r*3],p=e[r*3+1],v=e[r*3+2],g=e[o*3],y=e[o*3+1],M=e[o*3+2],E=e[a*3],S=e[a*3+1],x=e[a*3+2];return Math.abs(u-p)<Math.abs(c-f)?[new ke(c,1-h),new ke(f,1-v),new ke(g,1-M),new ke(E,1-x)]:[new ke(u,1-h),new ke(p,1-v),new ke(y,1-M),new ke(S,1-x)]}};function lT(i,e,t){if(t.shapes=[],Array.isArray(i))for(let r=0,o=i.length;r<o;r++){const a=i[r];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class vf extends Fc{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vf(e.radius,e.detail)}}class zc extends kn{constructor(e=1,t=32,r=16,o=0,a=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:a,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(c+u,Math.PI);let f=0;const p=[],v=new V,g=new V,y=[],M=[],E=[],S=[];for(let x=0;x<=r;x++){const b=[],C=x/r;let w=0;x===0&&c===0?w=.5/t:x===r&&h===Math.PI&&(w=-.5/t);for(let G=0;G<=t;G++){const I=G/t;v.x=-e*Math.cos(o+I*a)*Math.sin(c+C*u),v.y=e*Math.cos(c+C*u),v.z=e*Math.sin(o+I*a)*Math.sin(c+C*u),M.push(v.x,v.y,v.z),g.copy(v).normalize(),E.push(g.x,g.y,g.z),S.push(I+w,1-C),b.push(f++)}p.push(b)}for(let x=0;x<r;x++)for(let b=0;b<t;b++){const C=p[x][b+1],w=p[x][b],G=p[x+1][b],I=p[x+1][b+1];(x!==0||c>0)&&y.push(C,w,I),(x!==r-1||h<Math.PI)&&y.push(w,G,I)}this.setIndex(y),this.setAttribute("position",new Bt(M,3)),this.setAttribute("normal",new Bt(E,3)),this.setAttribute("uv",new Bt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yf extends kn{constructor(e=1,t=.4,r=12,o=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:a},r=Math.floor(r),o=Math.floor(o);const c=[],u=[],h=[],f=[],p=new V,v=new V,g=new V;for(let y=0;y<=r;y++)for(let M=0;M<=o;M++){const E=M/o*a,S=y/r*Math.PI*2;v.x=(e+t*Math.cos(S))*Math.cos(E),v.y=(e+t*Math.cos(S))*Math.sin(E),v.z=t*Math.sin(S),u.push(v.x,v.y,v.z),p.x=e*Math.cos(E),p.y=e*Math.sin(E),g.subVectors(v,p).normalize(),h.push(g.x,g.y,g.z),f.push(M/o),f.push(y/r)}for(let y=1;y<=r;y++)for(let M=1;M<=o;M++){const E=(o+1)*y+M-1,S=(o+1)*(y-1)+M-1,x=(o+1)*(y-1)+M,b=(o+1)*y+M;c.push(E,S,b),c.push(S,x,b)}this.setIndex(c),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class bi extends Ao{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=F0,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fv extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class pv extends fv{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const th=new Nt,l0=new V,c0=new V;class cT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uf,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;l0.setFromMatrixPosition(e.matrixWorld),t.position.copy(l0),c0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(c0),t.updateMatrixWorld(),th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class uT extends cT{constructor(){super(new K0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kh extends fv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new uT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class dT extends Pw{constructor(e=10,t=10,r=4473924,o=8947848){r=new gt(r),o=new gt(o);const a=t/2,c=e/t,u=e/2,h=[],f=[];for(let g=0,y=0,M=-u;g<=t;g++,M+=c){h.push(-u,0,M,u,0,M),h.push(M,0,-u,M,0,u);const E=g===a?r:o;E.toArray(f,y),y+=3,E.toArray(f,y),y+=3,E.toArray(f,y),y+=3,E.toArray(f,y),y+=3}const p=new kn;p.setAttribute("position",new Bt(h,3)),p.setAttribute("color",new Bt(f,3));const v=new sv({vertexColors:!0,toneMapped:!1});super(p,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ef}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ef);const po=[{id:"f15ex",name:"F-15C / EX",koreanName:"이글 II",codeName:"Eagle",faction:"US",role:"고고도 에너지 제공기",description:"쌍발 대형 제공기. 최고 속도, 상승력(추중비), 에너지 보존율이 최상급이며 압도적인 미사일 탑재량으로 고속 붐앤줌에 특화되어 있습니다.",silhouetteTraits:["각형 쌍발 측면 공기흡입구","대형 후퇴 사다리꼴 주익 & 트윈 수직미익(0°)","강력한 쌍발 노즐 & 대형 버블 캐노피"],stats:{maxSpeed:312,cruiseSpeed:215,stallSpeed:72,thrustAccel:64,abMultiplier:1.56,pitchRate:1.46,rollRate:2.38,yawRate:.72,highAoaBonus:1.08,energyRetention:.94,rcs:1,lockConeDeg:20,missileCapacity:10,cannonAmmo:940,maxHp:120,flares:16},ratings:{speed:98,twr:96,instantTurn:72,sustainedTurn:80,energy:97,stealth:28,payload:98},palette:{bodyColor:7306378,accentColor:4542814,bellyColor:9280166,canopyColor:4114175,flameColor:16747051}},{id:"f16c",name:"F-16C",koreanName:"파이팅 팰컨",codeName:"Fighting Falcon",faction:"US",role:"경량 근접 도그파이터",description:"단발 경량 멀티롤 전투기. 가속 반응과 롤 속도가 경쾌하며 고G 지속 선회율이 뛰어나 근접 선회전에서 막강한 저력을 발휘합니다.",silhouetteTraits:["동체 하부 턱형(Chin) 단발 공기흡입구","날개끝 미사일 레일을 갖춘 크롭트 델타익","단일 수직미익 & 시야가 탁 트인 원피스 버블 캐노피"],stats:{maxSpeed:268,cruiseSpeed:190,stallSpeed:64,thrustAccel:58,abMultiplier:1.5,pitchRate:1.72,rollRate:3.25,yawRate:.85,highAoaBonus:1.18,energyRetention:.85,rcs:.82,lockConeDeg:22,missileCapacity:6,cannonAmmo:510,maxHp:95,flares:14},ratings:{speed:78,twr:86,instantTurn:84,sustainedTurn:94,energy:78,stealth:42,payload:68},palette:{bodyColor:8293012,accentColor:5068642,bellyColor:10661301,canopyColor:16041038,flameColor:16751158}},{id:"f22a",name:"F-22A",koreanName:"랩터",codeName:"Raptor",faction:"US",role:"5세대 스텔스 제공기",description:"최상위 스텔스 성능으로 적의 레이더 락온 거리를 대폭 축소하며, 2D 추력편향(TVC) 기반의 초고받음각 기동성과 초음속 순항을 겸비했습니다.",silhouetteTraits:["예리한 차인(Chine) 라인의 다이아몬드 스텔스 기수","클립드 다이아몬드 주익 & 외측 경사 트윈 수직미익","직사각형 2D 추력편향 쌍발 노즐 & 금빛 스텔스 캐노피"],stats:{maxSpeed:298,cruiseSpeed:238,stallSpeed:56,thrustAccel:62,abMultiplier:1.48,pitchRate:1.82,rollRate:2.88,yawRate:.94,highAoaBonus:1.38,energyRetention:.91,rcs:.24,lockConeDeg:25,missileCapacity:8,cannonAmmo:480,maxHp:112,flares:16},ratings:{speed:93,twr:95,instantTurn:93,sustainedTurn:90,energy:91,stealth:98,payload:82},palette:{bodyColor:6055536,accentColor:3883851,bellyColor:7568775,canopyColor:15907401,flameColor:7330047}},{id:"f35a",name:"F-35A",koreanName:"라이트닝 II",codeName:"Lightning II",faction:"US",role:"5세대 스텔스 멀티롤",description:"우수한 스텔스 피탐지 억제력에 더해 차세대 헬멧 시현기(HMD) 조준 보정으로 매우 넓은 전방위 오프보어사이트 락온 각도를 제공합니다.",silhouetteTraits:["두툼한 스텔스 단발 동체 & DSI 측면 흡입구","사다리꼴 주익 & 외측 경사 트윈 수직미익","톱니형 단일 스텔스 배기 노즐 & 다크 그레이 도장"],stats:{maxSpeed:256,cruiseSpeed:192,stallSpeed:62,thrustAccel:54,abMultiplier:1.45,pitchRate:1.54,rollRate:2.55,yawRate:.82,highAoaBonus:1.2,energyRetention:.84,rcs:.3,lockConeDeg:38,missileCapacity:6,cannonAmmo:360,maxHp:108,flares:16},ratings:{speed:74,twr:80,instantTurn:78,sustainedTurn:79,energy:79,stealth:92,payload:76},palette:{bodyColor:4936540,accentColor:3094077,bellyColor:6055021,canopyColor:14133327,flameColor:16755268}},{id:"su35s",name:"Su-27 / Su-35S",koreanName:"플랭커 E",codeName:"Flanker",faction:"RU",role:"고받음각 초기동 제공기",description:"대형 트윈 엔진 기동성 특화기. 코브라 스타일의 순간 고받음각 선회와 극저속 실속 영역에서의 기수 제어력이 독보적입니다.",silhouetteTraits:["길게 뻗은 하향 기수 & 대형 LERX 스트레이크","넓게 벌어진 쌍발 엔진 나셀 & 중앙 테일 스팅","수직형 트윈 미익 & 플랭커 블루 위장 도색"],stats:{maxSpeed:292,cruiseSpeed:205,stallSpeed:48,thrustAccel:60,abMultiplier:1.52,pitchRate:1.85,rollRate:2.68,yawRate:.98,highAoaBonus:1.48,energyRetention:.83,rcs:.95,lockConeDeg:24,missileCapacity:10,cannonAmmo:600,maxHp:118,flares:16},ratings:{speed:90,twr:91,instantTurn:96,sustainedTurn:83,energy:80,stealth:30,payload:96},palette:{bodyColor:6456222,accentColor:3889266,bellyColor:9152445,canopyColor:7657727,flameColor:6212095}},{id:"su57",name:"Su-57",koreanName:"펠론",codeName:"Felon",faction:"RU",role:"5세대 초고받음각 스텔스기",description:"가동식 LEVCON 카나드와 3D 추력편향을 결합해 극단적인 순간 선회율을 발휘하며, 스텔스 기체 설계로 근·중거리 기습 교전에 강합니다.",silhouetteTraits:["광폭 평면 블렌디드 동체 & 가동식 LERX 카나드","대형 다이아몬드 후퇴익 & 넓게 젖혀진 소형 트윈 미익","넓게 이격된 쌍발 3D 추력편향 노즐 & 디지털 스텔스"],stats:{maxSpeed:295,cruiseSpeed:222,stallSpeed:50,thrustAccel:61,abMultiplier:1.5,pitchRate:1.96,rollRate:2.98,yawRate:1.05,highAoaBonus:1.54,energyRetention:.86,rcs:.42,lockConeDeg:28,missileCapacity:8,cannonAmmo:540,maxHp:114,flares:16},ratings:{speed:91,twr:93,instantTurn:99,sustainedTurn:88,energy:85,stealth:80,payload:86},palette:{bodyColor:6713981,accentColor:3753298,bellyColor:8168122,canopyColor:14467446,flameColor:7002111}}],Tc=Object.fromEntries(po.map(i=>[i.id,i])),hT=[{id:"v_formation",name:"V자 편대",description:"편대장 기준 좌우 대칭 V자 배치"},{id:"echelon",name:"사선 편대",description:"한쪽 방향으로 비스듬히 이어지는 계단식 배치"},{id:"line_abreast",name:"횡대 대형",description:"좌우로 넓게 펼쳐진 일렬 돌격 배치"},{id:"split_strike",name:"2개 분대 분할",description:"선봉 타격 분대 + 고고도 엄호 분대 2그룹"}],u0=[{id:"adaptive",name:"자동 (적응형)",description:"기체 수에 맞춰 4기/2기 요소로 자동 분산"},{id:"v_intercept",name:"V자 요격 대형",description:"아군 방향을 향한 역V자 대칭 요격 진형"},{id:"line_charge",name:"횡대 일제 돌격",description:"넓은 전선으로 동시 압박하는 일렬 돌격 진형"},{id:"multi_wave",name:"다중 웨이브·고도",description:"전방 요격대 + 고고도 후방 매복대 분할 진형"}];function mv(i,e){const t=Math.max(1,Math.min(12,Math.round(i))),r=4500,o=[];if(e==="v_formation"){for(let h=0;h<t;h++)if(h===0)o.push({index:h,x:0,yOff:0,z:r,headingRad:0,groupLabel:"LEAD"});else{const f=Math.ceil(h/2),p=h%2===1?1:-1;o.push({index:h,x:p*f*190,yOff:f*18,z:r+f*165,headingRad:0,groupLabel:p>0?"R-WING":"L-WING"})}return o}if(e==="echelon"){const h=(t-1)*.35;for(let f=0;f<t;f++)o.push({index:f,x:(f-h)*175,yOff:f*16,z:r+f*145,headingRad:0,groupLabel:f===0?"LEAD":`ECH-${f+1}`});return o}if(e==="line_abreast"){const h=(t-1)*.5;for(let f=0;f<t;f++)o.push({index:f,x:(f-h)*240,yOff:f%3*16,z:r+f%2*65,headingRad:0,groupLabel:f===0?"LEAD":"LINE"});return o}const a=Math.ceil(t/2),c=t-a;for(let h=0;h<a;h++)if(h===0)o.push({index:h,x:0,yOff:0,z:r-360,headingRad:0,groupLabel:"선봉"});else{const f=Math.ceil(h/2),p=h%2===1?1:-1;o.push({index:h,x:p*f*210,yOff:f*15,z:r-360+f*160,headingRad:0,groupLabel:"선봉"})}const u=(c-1)*.5;for(let h=0;h<c;h++){const f=a+h,p=h-u;o.push({index:f,x:p*250,yOff:290+Math.abs(p)*18,z:r+620+Math.abs(p)*110,headingRad:0,groupLabel:"엄호"})}return o}function d0(i){return i<=1?[{dx:0,dy:0,dz:0}]:i===2?[{dx:-135,dy:0,dz:0},{dx:135,dy:24,dz:-115}]:i===3?[{dx:0,dy:0,dz:0},{dx:-185,dy:20,dz:-150},{dx:185,dy:28,dz:-150}]:[{dx:-140,dy:0,dz:140},{dx:140,dy:18,dz:140},{dx:-360,dy:34,dz:-90},{dx:360,dy:42,dz:-90}]}function h0(i,e){const t=Math.floor(i/e),r=i%e,o=[];for(let a=0;a<e;a++)o.push(t+(a<r?1:0));return o}function gv(i,e){const t=Math.max(1,Math.min(12,Math.round(i))),r=-4500,o=Math.PI,a=[];if(e==="v_intercept"){for(let p=0;p<t;p++)if(p===0)a.push({index:p,x:0,yOff:120,z:r+320,headingRad:o,groupLabel:"V-LEAD"});else{const v=Math.ceil(p/2),g=p%2===1?-1:1;a.push({index:p,x:g*v*240,yOff:120+v*22,z:r+320-v*200,headingRad:o,groupLabel:"V-WING"})}return a}if(e==="line_charge"){const p=(t-1)*.5;for(let v=0;v<t;v++)a.push({index:v,x:(v-p)*270,yOff:140+v%2*38,z:r-v%2*165,headingRad:o,groupLabel:"LINE"});return a}if(e==="multi_wave"){const p=Math.ceil(t/2),v=t-p,g=(y,M,E,S,x)=>{if(y<=0)return;const b=Math.max(1,Math.ceil(y/4)),C=h0(y,b),w=b===1?0:1850;let G=x;for(let I=0;I<b;I++){const N=b===1?0:(I/(b-1)-.5)*2*w,k=d0(C[I]);for(const R of k)a.push({index:G++,x:N+R.dx,yOff:E+R.dy,z:M+R.dz,headingRad:o,groupLabel:S})}};return g(p,-3750,75,"선봉대",0),g(v,-5450,420,"매복대",p),a}const c=t<=4?1:t<=8?2:3,u=h0(t,c),h=c===1?[{x:0,y:150,z:r,hdg:o}]:c===2?[{x:-1850,y:140,z:-4250,hdg:o-.14},{x:1850,y:180,z:-4250,hdg:o+.14}]:[{x:-2650,y:120,z:-3850,hdg:o-.22},{x:0,y:310,z:-5150,hdg:o},{x:2650,y:150,z:-3850,hdg:o+.22}];let f=0;for(let p=0;p<c;p++){const v=h[p],g=d0(u[p]);for(const y of g)a.push({index:f++,x:v.x+y.dx,yOff:v.y+y.dy,z:v.z+y.dz,headingRad:v.hdg,groupLabel:`FLT-${p+1}`})}return a}const vv=[{id:"grand_canyon",name:"Grand Canyon",koreanName:"그랜드 캐니언",subtitle:"붉은 사암 협곡 & 메사 지형",description:"구불구불 이어진 거대한 붉은 사암 협곡과 계단식 메사 절벽, 협곡 바닥의 강줄기가 펼쳐진 전장입니다.",maskingTip:"지형 차폐 팁: 협곡 벽면 아래로 초저공 침투하면 적 레이더 락온과 추격 미사일을 절벽 뒤로 따돌릴 수 있습니다.",skyTopColor:"#1d4d82",skyHorizonColor:"#e8a472",fogColor:14261102,fogDensity:14e-5,sunColor:16770232,sunIntensity:2.1,ambientSkyColor:16765606,ambientGroundColor:7221791,waterLevel:18,waterColor:2846584,waterOpacity:.85,spawnAltitude:460,cloudAltitude:1150},{id:"swiss_alps",name:"Swiss Alps",koreanName:"알프스 설산",subtitle:"만년설 봉우리 & 빙하 계곡",description:"날카로운 만년설 산맥과 깊은 빙하 계곡, 맑은 고산 호수와 구름층이 어우러진 고지대 산악 전장입니다.",maskingTip:"지형 차폐 팁: 능선 너머 빙하 계곡으로 급강하해 산봉우리를 방패 삼아 락온을 끊고 역습하세요.",skyTopColor:"#113a6e",skyHorizonColor:"#b7d7f0",fogColor:12047594,fogDensity:15e-5,sunColor:16774628,sunIntensity:2.2,ambientSkyColor:12115199,ambientGroundColor:4544619,waterLevel:72,waterColor:2516352,waterOpacity:.86,spawnAltitude:690,cloudAltitude:1080},{id:"pacific_atoll",name:"Pacific Atoll",koreanName:"남중국해 / 태평양 환초 군도",subtitle:"에메랄드 산호초 & 해상 바위섬",description:"에메랄드빛 산호초 라군과 가파른 화산 암초 봉우리가 점점이 떠 있는 광활한 해상 공중전 구역입니다.",maskingTip:"지형 차폐 팁: 탁 트인 고고도에선 장거리 붐앤줌이 유리하지만, 피탐 시에는 암초 첨탑 뒤로 해면 초저공 회피가 가능합니다.",skyTopColor:"#0e589c",skyHorizonColor:"#9ce2f2",fogColor:9426666,fogDensity:11e-5,sunColor:16774876,sunIntensity:2.15,ambientSkyColor:10084607,ambientGroundColor:1659758,waterLevel:0,waterColor:748424,waterOpacity:.88,spawnAltitude:420,cloudAltitude:980}],_f=Object.fromEntries(vv.map(i=>[i.id,i]));function Wn(i,e=.16){const t=new gf;t.moveTo(i[0][0],i[0][1]);for(let o=1;o<i.length;o++)t.lineTo(i[o][0],i[o][1]);t.closePath();const r=new Oc(t,{depth:e,bevelEnabled:!1});return r.rotateX(Math.PI/2),r.translate(0,e*.5,0),r}function to(i,e=.12){const t=new gf;t.moveTo(i[0][0],i[0][1]);for(let o=1;o<i.length;o++)t.lineTo(i[o][0],i[o][1]);t.closePath();const r=new Oc(t,{depth:e,bevelEnabled:!1});return r.rotateY(-Math.PI/2),r.translate(e*.5,0,0),r}function yv(i){const e=new Rr,t=new Rr;e.add(t);const r=new bi({color:i.palette.bodyColor,roughness:.45,metalness:.35,flatShading:!0}),o=new bi({color:i.palette.accentColor,roughness:.5,metalness:.4,flatShading:!0}),a=new bi({color:i.palette.bellyColor,roughness:.5,metalness:.25,flatShading:!0}),c=new bi({color:i.palette.canopyColor,roughness:.15,metalness:.75,emissive:i.palette.canopyColor,emissiveIntensity:.14}),u=new bi({color:1909547,roughness:.4,metalness:.75}),h=new Ji({color:i.palette.flameColor,transparent:!0,opacity:.88}),f=[];let p=6.2,v=1.6;const g=(b,C,w,G=.46,I=!1)=>{const N=I?new Jt(G*1.9,G*1.15,1.1):new hs(G*.85,G,1,10);I||N.rotateX(Math.PI/2);const k=new Ve(N,u);k.position.set(b,C,w),t.add(k);const R=new fo(G*.78,3.6,8);R.rotateX(Math.PI/2),R.translate(0,0,1.8);const T=new Ve(R,h);T.position.set(b,C,w+.45),t.add(T),f.push(T)},y=i.id==="su35s"?4.8:i.id==="f16c"?3.8:4.2,M=new fo(i.id==="f22a"||i.id==="su57"?.95:.82,y,i.id==="f22a"||i.id==="su57"?4:10);(i.id==="f22a"||i.id==="su57")&&(M.rotateY(Math.PI/4),M.scale(1.28,.65,1)),M.rotateX(-Math.PI/2);const E=new Ve(M,o);E.position.set(0,-.05,-4.6-y*.35),t.add(E);const S=new zc(.68,12,8);S.scale(.88,.72,2.5);const x=new Ve(S,c);if(x.position.set(0,.65,-2.7),t.add(x),i.id==="f15ex"){p=6.5,v=1.9;const b=new Ve(new Jt(2.1,.95,8.6),r);b.position.set(0,0,-.2),t.add(b);for(const T of[-1,1]){const U=new Ve(new Jt(.9,.88,6.2),a);U.position.set(T*1.15,-.08,-.2),t.add(U)}const C=Wn([[1.2,-2.2],[p,1.3],[p,2.7],[1.2,3]]),w=new Ve(C,r),G=new Ve(C,r);G.scale.x=-1,t.add(w,G);const I=Wn([[1.1,3.2],[3.3,4.3],[3.3,5.2],[1.1,4.9]],.12),N=new Ve(I,o),k=new Ve(I,o);k.scale.x=-1,t.add(N,k);const R=to([[0,0],[-2.1,0],[-.7,2.25],[.4,2.25]]);for(const T of[-1,1]){const U=new Ve(R,o);U.position.set(T*1.28,.4,4.5),t.add(U)}g(-.72,0,4.4,.44),g(.72,0,4.4,.44)}else if(i.id==="f16c"){p=5.1,v=1.5;const b=new hs(.75,.85,8.2,10);b.rotateX(Math.PI/2),b.scale(1.15,.78,1);const C=new Ve(b,r);C.position.set(0,0,-.2),t.add(C);const w=new Ve(new Jt(.92,.56,2.4),a);w.position.set(0,-.58,-2.5),t.add(w);const G=Wn([[.7,-1.7],[p,1.1],[p,2.2],[.7,2.7]]),I=new Ve(G,r),N=new Ve(G,r);N.scale.x=-1,t.add(I,N);for(const j of[-1,1]){const ne=new Ve(new Jt(.14,.14,1.8),o);ne.position.set(j*(p+.05),.05,1.5),t.add(ne)}const k=Wn([[.6,2.9],[2.65,3.9],[2.65,4.65],[.6,4.35]],.11),R=new Ve(k,o),T=new Ve(k,o);T.scale.x=-1,t.add(R,T);const U=to([[0,0],[-2.1,0],[-.5,2.55],[.5,2.55]]),Y=new Ve(U,o);Y.position.set(0,.42,4.1),t.add(Y),g(0,0,4.1,.5)}else if(i.id==="f22a"){p=6.7,v=1.65;const b=new Ve(new Jt(2.55,.88,8.7),r);b.position.set(0,0,-.2),t.add(b);const C=Wn([[1.2,-2.3],[p,1.15],[p-.35,2.45],[1.2,3.1]]),w=new Ve(C,r),G=new Ve(C,r);G.scale.x=-1,t.add(w,G);const I=Wn([[1.15,3.2],[3.85,4.35],[3.5,5.25],[1.15,4.85]],.12),N=new Ve(I,o),k=new Ve(I,o);k.scale.x=-1,t.add(N,k);const R=to([[0,0],[-2.2,0],[-.75,2.15],[.35,2.15]]);for(const T of[-1,1]){const U=new Ve(R,o);U.position.set(T*1.15,.35,4.5),U.rotation.z=-T*.48,t.add(U)}g(-.7,0,4.4,.44,!0),g(.7,0,4.4,.44,!0)}else if(i.id==="f35a"){p=5.4,v=1.5;const b=new Ve(new Jt(1.75,.96,8),r);b.position.set(0,0,-.2),t.add(b);for(const T of[-1,1]){const U=new Ve(new Jt(.45,.72,3.8),o);U.position.set(T*.98,-.05,-1.6),t.add(U)}const C=Wn([[.9,-1.85],[p,.95],[p,2.25],[.9,2.75]]),w=new Ve(C,r),G=new Ve(C,r);G.scale.x=-1,t.add(w,G);const I=Wn([[.85,2.95],[3.15,4],[3,4.8],[.85,4.5]],.12),N=new Ve(I,o),k=new Ve(I,o);k.scale.x=-1,t.add(N,k);const R=to([[0,0],[-1.9,0],[-.55,2.05],[.35,2.05]]);for(const T of[-1,1]){const U=new Ve(R,o);U.position.set(T*.88,.35,4.2),U.rotation.z=-T*.42,t.add(U)}g(0,0,4.1,.56)}else if(i.id==="su35s"){p=7.1,v=2;const b=new Ve(new Jt(1.45,.85,9.2),r);b.position.set(0,.05,-.1),t.add(b);const C=new Ve(new fo(.32,2.6,8),o);C.rotation.x=Math.PI/2,C.position.set(0,0,5.2),t.add(C);for(const U of[-1,1]){const Y=new Ve(new Jt(.95,.82,5.8),a);Y.position.set(U*1.18,-.15,1.4),t.add(Y)}const w=Wn([[.75,-3.5],[1.45,-1.8],[p,1.5],[p,2.75],[1.55,3]]),G=new Ve(w,r),I=new Ve(w,r);I.scale.x=-1,t.add(G,I);const N=Wn([[1.45,3.3],[4.1,4.55],[4.1,5.4],[1.45,5.05]],.12),k=new Ve(N,o),R=new Ve(N,o);R.scale.x=-1,t.add(k,R);const T=to([[0,0],[-2.1,0],[-.65,2.45],[.3,2.45]]);for(const U of[-1,1]){const Y=new Ve(T,o);Y.position.set(U*1.4,.35,4.65),t.add(Y)}g(-1.18,-.1,4.65,.45),g(1.18,-.1,4.65,.45)}else{p=6.9,v=1.8;const b=new Ve(new Jt(2.85,.78,8.8),r);b.position.set(0,0,-.15),t.add(b);for(const j of[-1,1]){const ne=new Ve(new Jt(.95,.74,5.2),a);ne.position.set(j*1.25,-.12,1.6),t.add(ne)}const C=Wn([[.85,-3.7],[2.15,-2.5],[2.15,-1.75],[.85,-1.75]],.1),w=new Ve(C,o),G=new Ve(C,o);G.scale.x=-1,t.add(w,G);const I=Wn([[1.25,-2.1],[p,1.25],[p-.35,2.55],[1.35,3.15]]),N=new Ve(I,r),k=new Ve(I,r);k.scale.x=-1,t.add(N,k);const R=Wn([[1.45,3.3],[4.15,4.4],[3.8,5.3],[1.45,4.95]],.11),T=new Ve(R,o),U=new Ve(R,o);U.scale.x=-1,t.add(T,U);const Y=to([[0,0],[-1.85,0],[-.6,1.85],[.35,1.85]]);for(const j of[-1,1]){const ne=new Ve(Y,o);ne.position.set(j*1.42,.32,4.5),ne.rotation.z=-j*.58,t.add(ne)}g(-1.25,-.08,4.55,.45),g(1.25,-.08,4.55,.45)}return{root:e,airframe:t,afterburnerFlames:f,wingtipOffsets:[new V(-p,.05,v),new V(p,.05,v)],tailOffset:new V(0,-.1,5)}}function fT(i){const e=new Rr,t=new bi({color:1448738,roughness:.75,metalness:.4}),r=new Ve(new Jt(1.18,.24,.65),t);r.position.set(0,-.34,-.68),e.add(r);for(const u of[-1,1]){const h=new Ve(new Jt(.11,.14,1.6),t);h.position.set(u*.56,-.22,-.2),e.add(h);const f=new Ve(new hs(.028,.032,.92,6),t);f.position.set(u*.43,.14,-.58),f.rotation.z=u*.34,f.rotation.x=.55,e.add(f)}const o=new Ve(new yf(.46,.028,6,16,Math.PI),t);o.position.set(0,.18,-.45),o.rotation.x=-.3,e.add(o);const a=new Ve(new fo(.28,1.3,6),new bi({color:i.palette.accentColor,roughness:.55,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.set(0,-.44,-1.65),e.add(a);const c=new Ve(new ds(.42,.32),new Ji({color:4125340,transparent:!0,opacity:.08,side:Ci,depthWrite:!1}));return c.position.set(0,-.02,-.55),c.rotation.x=-.32,e.add(c),e}const pT=[{key:"speed",label:"최고 속도"},{key:"twr",label:"추중비/상승력"},{key:"instantTurn",label:"순간 선회율"},{key:"sustainedTurn",label:"지속 선회율"},{key:"energy",label:"에너지 보존"},{key:"stealth",label:"스텔스성"},{key:"payload",label:"무장 탑재량"}],mT=({config:i,onChange:e,onLaunch:t})=>{var v;const r=Wt.useRef(null),[o,a]=Wt.useState("ALL"),c=Tc[i.playerAircraft];Wt.useEffect(()=>{const g=r.current;if(!g)return;const y=new nv({canvas:g,antialias:!0,alpha:!0});y.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));const M=g.clientWidth||360,E=g.clientHeight||220;y.setSize(M,E,!1);const S=new iv,x=new Xn(40,M/E,.1,100);x.position.set(11.5,5.8,13.5),x.lookAt(0,0,0);const b=new pv(11196671,1713716,1.2),C=new Kh(16773341,2);C.position.set(10,14,8);const w=new Kh(4573439,.9);w.position.set(-10,4,-10),S.add(b,C,w);const G=new dT(22,16,4125340,1651016);G.position.y=-2.1,S.add(G);const I=yv(c);for(const T of I.afterburnerFlames)T.scale.set(.7,.7,.35);S.add(I.root);let N=0;const k=T=>{N=requestAnimationFrame(k),I.root.rotation.y=T*55e-5,I.root.position.y=Math.sin(T*.0018)*.15,y.render(S,x)};N=requestAnimationFrame(k);const R=()=>{if(!g)return;const T=g.clientWidth||360,U=g.clientHeight||220;x.aspect=T/U,x.updateProjectionMatrix(),y.setSize(T,U,!1)};return window.addEventListener("resize",R),()=>{cancelAnimationFrame(N),window.removeEventListener("resize",R),y.dispose()}},[c]);const u=po.filter(g=>o==="ALL"||g.faction===o),h=mv(i.allyCount,i.allyFormation),f=gv(i.enemyCount,i.enemyFormation),p=g=>{const y={...i,...g};y.allyCount=Math.max(1,Math.min(12,y.allyCount)),y.enemyCount=Math.max(1,Math.min(12,y.enemyCount)),y.playerSlot=Math.max(1,Math.min(y.allyCount,y.playerSlot)),e(y)};return B.jsx("div",{className:"briefing-scroll",children:B.jsxs("div",{style:{maxWidth:1220,margin:"0 auto",padding:"20px 16px 36px",display:"flex",flexDirection:"column",gap:18},children:[B.jsxs("header",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:12,borderBottom:"1px solid rgba(76, 215, 255, 0.22)",paddingBottom:14},children:[B.jsxs("div",{children:[B.jsx("div",{className:"hud-font",style:{fontSize:12,color:"#3ef29c",letterSpacing:2},children:"WINDOWS PC AIR COMBAT SIMULATOR"}),B.jsx("h1",{style:{margin:"4px 0 0",fontSize:26,fontWeight:800},children:"SKY DOMINANCE 3D — 편대 공중전"})]}),B.jsx("button",{type:"button",onClick:t,style:{background:"linear-gradient(135deg, #21d489 0%, #129cb8 100%)",color:"#03121a",border:"none",borderRadius:10,padding:"13px 28px",fontSize:16,fontWeight:800,cursor:"pointer",boxShadow:"0 6px 24px rgba(33, 212, 137, 0.32)"},children:"출격 개시 (LAUNCH SORTIE)"})]}),B.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",gap:16},children:[B.jsxs("section",{style:{background:"rgba(9, 18, 30, 0.85)",border:"1px solid rgba(76, 215, 255, 0.2)",borderRadius:12,padding:16,display:"flex",flexDirection:"column",gap:14},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[B.jsx("h2",{style:{margin:0,fontSize:17},children:"1. 플레이어 기체 선택"}),B.jsx("div",{style:{display:"flex",gap:6},children:["ALL","US","RU"].map(g=>B.jsx("button",{type:"button",onClick:()=>a(g),style:{padding:"4px 10px",borderRadius:6,border:"1px solid rgba(76, 215, 255, 0.3)",background:o===g?"rgba(76, 215, 255, 0.22)":"transparent",color:o===g?"#4cd7ff":"#8aa2b8",fontSize:12,fontWeight:700,cursor:"pointer"},children:g==="ALL"?"전체":g==="US"?"미국 F":"러시아 Su"},g))})]}),B.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(150px, 1fr))",gap:8},children:u.map(g=>{const y=i.playerAircraft===g.id;return B.jsxs("button",{type:"button",onClick:()=>p({playerAircraft:g.id}),style:{textAlign:"left",padding:"10px 11px",borderRadius:8,border:y?"1.5px solid #3ef29c":"1px solid rgba(138, 162, 184, 0.2)",background:y?"rgba(62, 242, 156, 0.12)":"rgba(13, 24, 38, 0.72)",color:"#e6f2f8",cursor:"pointer"},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4},children:[B.jsx("span",{className:"hud-font",style:{fontSize:10,padding:"1px 6px",borderRadius:4,background:g.faction==="US"?"rgba(76, 215, 255, 0.2)":"rgba(255, 95, 109, 0.2)",color:g.faction==="US"?"#4cd7ff":"#ff7a85"},children:g.faction}),B.jsxs("span",{className:"hud-font",style:{fontSize:10,color:"#8aa2b8"},children:["RCS ",g.stats.rcs.toFixed(2)]})]}),B.jsx("div",{style:{fontWeight:700,fontSize:14},children:g.name}),B.jsx("div",{style:{fontSize:11,color:"#8aa2b8"},children:g.role})]},g.id)})}),B.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:12,background:"rgba(4, 10, 18, 0.75)",borderRadius:10,padding:12,border:"1px solid rgba(76, 215, 255, 0.14)"},children:[B.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[B.jsx("canvas",{ref:r,style:{width:"100%",height:190,borderRadius:8,background:"radial-gradient(circle at 50% 45%, rgba(28, 66, 104, 0.45), rgba(4, 9, 16, 0.95))"}}),B.jsx("div",{style:{fontSize:12,color:"#b4c7d9",lineHeight:1.45},children:c.description}),B.jsx("ul",{style:{margin:"2px 0 0",paddingLeft:16,fontSize:11,color:"#3ef29c",lineHeight:1.5},children:c.silhouetteTraits.map(g=>B.jsx("li",{children:g},g))})]}),B.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[B.jsxs("div",{style:{fontWeight:700,fontSize:15},children:[c.name," (",c.codeName,")"]}),pT.map(g=>{const y=c.ratings[g.key];return B.jsxs("div",{children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:2},children:[B.jsx("span",{style:{color:"#9cb3c9"},children:g.label}),B.jsx("span",{className:"hud-font",style:{color:"#e6f2f8"},children:y})]}),B.jsx("div",{style:{height:6,borderRadius:3,background:"rgba(255,255,255,0.08)",overflow:"hidden"},children:B.jsx("div",{style:{width:`${y}%`,height:"100%",background:y>=90?"#3ef29c":y>=75?"#4cd7ff":"#ffb84d"}})})]},g.key)}),B.jsxs("div",{className:"hud-font",style:{marginTop:4,fontSize:11,color:"#8aa2b8",display:"flex",flexWrap:"wrap",gap:"4px 12px"},children:[B.jsxs("span",{children:["미사일: ",c.stats.missileCapacity,"발"]}),B.jsxs("span",{children:["기관포: ",c.stats.cannonAmmo,"발"]}),B.jsxs("span",{children:["락온 각도: ±",c.stats.lockConeDeg,"°"]})]})]})]})]}),B.jsxs("section",{style:{display:"flex",flexDirection:"column",gap:14},children:[B.jsxs("div",{style:{background:"rgba(9, 18, 30, 0.85)",border:"1px solid rgba(76, 215, 255, 0.2)",borderRadius:12,padding:16,display:"flex",flexDirection:"column",gap:10},children:[B.jsx("h2",{style:{margin:0,fontSize:17},children:"2. 3D 전장 맵 선택 (지형 차폐 지원)"}),B.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:vv.map(g=>{const y=i.mapId===g.id;return B.jsxs("button",{type:"button",onClick:()=>p({mapId:g.id}),style:{textAlign:"left",padding:"11px 13px",borderRadius:9,border:y?"1.5px solid #4cd7ff":"1px solid rgba(138, 162, 184, 0.2)",background:y?"rgba(76, 215, 255, 0.12)":"rgba(13, 24, 38, 0.72)",color:"#e6f2f8",cursor:"pointer"},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[B.jsxs("strong",{style:{fontSize:14},children:[g.koreanName," (",g.name,")"]}),B.jsx("span",{style:{fontSize:11,color:"#4cd7ff"},children:g.subtitle})]}),B.jsx("div",{style:{fontSize:12,color:"#a8bdd1",marginTop:4},children:g.description}),B.jsx("div",{style:{fontSize:11,color:"#3ef29c",marginTop:4},children:g.maskingTip})]},g.id)})})]}),B.jsxs("div",{style:{background:"rgba(9, 18, 30, 0.85)",border:"1px solid rgba(76, 215, 255, 0.2)",borderRadius:12,padding:16,display:"flex",flexDirection:"column",gap:12},children:[B.jsx("h2",{style:{margin:0,fontSize:17},children:"3. 편대 구성 & 교전 설정"}),B.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:12},children:[B.jsxs("div",{style:{background:"rgba(6, 16, 28, 0.72)",border:"1px solid rgba(76, 215, 255, 0.2)",borderRadius:10,padding:11,display:"flex",flexDirection:"column",gap:8},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[B.jsxs("span",{style:{fontSize:12.5,fontWeight:700,color:"#4cd7ff"},children:["아군 편대 (",i.allyCount,"기)"]}),B.jsxs("div",{style:{display:"flex",gap:4},children:[B.jsx("button",{type:"button","aria-label":"아군 기체 수 감소",onClick:()=>p({allyCount:i.allyCount-1}),style:lc,children:"-"}),B.jsx("button",{type:"button","aria-label":"아군 기체 수 증가",onClick:()=>p({allyCount:i.allyCount+1}),style:lc,children:"+"})]})]}),B.jsx("input",{type:"range","aria-label":"아군 기체 수",min:1,max:12,value:i.allyCount,onChange:g=>p({allyCount:Number(g.target.value)})}),B.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:3,fontSize:11.5},children:[B.jsx("span",{style:{color:"#9cb3c9"},children:"아군 윙맨 기종"}),B.jsx("select",{value:i.wingmanAircraft,onChange:g=>p({wingmanAircraft:g.target.value}),style:f0,children:po.map(g=>B.jsxs("option",{value:g.id,children:[g.name," (",g.faction,")"]},g.id))})]}),B.jsx("div",{style:{fontSize:11.5,color:"#9cb3c9"},children:"아군 초기 대형"}),B.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5},children:hT.map(g=>{const y=i.allyFormation===g.id;return B.jsx("button",{type:"button",title:g.description,onClick:()=>p({allyFormation:g.id}),style:{padding:"5px 6px",borderRadius:6,border:y?"1.5px solid #3ef29c":"1px solid rgba(138, 162, 184, 0.22)",background:y?"rgba(62, 242, 156, 0.16)":"rgba(13, 24, 38, 0.72)",color:y?"#3ef29c":"#b4c7d9",fontSize:11,fontWeight:700,cursor:"pointer"},children:g.name},g.id)})}),B.jsxs("div",{style:{fontSize:11.5,color:"#9cb3c9"},children:["플레이어 슬롯 (",i.playerSlot,"번기 · ",i.playerSlot===1?"편대장":"윙맨",")"]}),B.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:4},children:Array.from({length:i.allyCount},(g,y)=>{const M=y+1,E=i.playerSlot===M;return B.jsx("button",{type:"button",onClick:()=>p({playerSlot:M}),className:"hud-font",style:{padding:"3px 7px",borderRadius:5,border:E?"1.5px solid #3ef29c":"1px solid rgba(138, 162, 184, 0.22)",background:E?"rgba(62, 242, 156, 0.22)":"rgba(13, 24, 38, 0.72)",color:E?"#3ef29c":"#9cb3c9",fontSize:10.5,fontWeight:700,cursor:"pointer"},children:M===1?"1(리더)":`${M}`},M)})}),B.jsx("svg",{viewBox:"-1700 3900 3400 1750",style:{width:"100%",height:82,background:"rgba(4, 10, 18, 0.85)",borderRadius:6,border:"1px solid rgba(76, 215, 255, 0.15)"},children:h.map(g=>{const y=g.index===i.playerSlot-1;return B.jsxs("g",{children:[B.jsx("circle",{cx:g.x,cy:g.z,r:y?82:56,fill:y?"#3ef29c":"#4cd7ff",opacity:y?1:.78}),B.jsx("text",{x:g.x,y:g.z-92,fill:y?"#3ef29c":"#9cb3c9",fontSize:"125",textAnchor:"middle",fontWeight:"700",children:y?`P(${g.index+1})`:`${g.index+1}`})]},g.index)})})]}),B.jsxs("div",{style:{background:"rgba(6, 16, 28, 0.72)",border:"1px solid rgba(255, 95, 109, 0.22)",borderRadius:10,padding:11,display:"flex",flexDirection:"column",gap:8},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[B.jsxs("span",{style:{fontSize:12.5,fontWeight:700,color:"#ff6d7a"},children:["적군 편대 (",i.enemyCount,"기)"]}),B.jsxs("div",{style:{display:"flex",gap:4},children:[B.jsx("button",{type:"button","aria-label":"적군 기체 수 감소",onClick:()=>p({enemyCount:i.enemyCount-1}),style:lc,children:"-"}),B.jsx("button",{type:"button","aria-label":"적군 기체 수 증가",onClick:()=>p({enemyCount:i.enemyCount+1}),style:lc,children:"+"})]})]}),B.jsx("input",{type:"range","aria-label":"적군 기체 수",min:1,max:12,value:i.enemyCount,onChange:g=>p({enemyCount:Number(g.target.value)})}),B.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:3,fontSize:11.5},children:[B.jsx("span",{style:{color:"#9cb3c9"},children:"적 편대 기종"}),B.jsxs("select",{value:i.enemyAircraft,onChange:g=>p({enemyAircraft:g.target.value}),style:f0,children:[B.jsx("option",{value:"mixed",children:"혼합 편대 (Mixed Squadron)"}),po.map(g=>B.jsxs("option",{value:g.id,children:[g.name," (",g.faction,")"]},g.id))]})]}),B.jsx("div",{style:{fontSize:11.5,color:"#9cb3c9"},children:"적군 대형 프리셋"}),B.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5},children:u0.map(g=>{const y=i.enemyFormation===g.id;return B.jsx("button",{type:"button",title:g.description,onClick:()=>p({enemyFormation:g.id}),style:{padding:"5px 6px",borderRadius:6,border:y?"1.5px solid #ff6d7a":"1px solid rgba(138, 162, 184, 0.22)",background:y?"rgba(255, 95, 109, 0.18)":"rgba(13, 24, 38, 0.72)",color:y?"#ff8590":"#b4c7d9",fontSize:11,fontWeight:700,cursor:"pointer"},children:g.name},g.id)})}),B.jsx("div",{style:{fontSize:10.5,color:"#8aa2b8"},children:(v=u0.find(g=>g.id===i.enemyFormation))==null?void 0:v.description}),B.jsx("svg",{viewBox:"-3500 -6000 7000 2800",style:{width:"100%",height:82,marginTop:"auto",background:"rgba(4, 10, 18, 0.85)",borderRadius:6,border:"1px solid rgba(255, 95, 109, 0.15)"},children:f.map(g=>B.jsx("circle",{cx:g.x,cy:g.z,r:120,fill:"#ff5f6d",opacity:.85},g.index))})]})]}),B.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[B.jsx("span",{style:{fontSize:12,color:"#9cb3c9",marginRight:4},children:"난이도:"}),["rookie","veteran","ace"].map(g=>B.jsx("button",{type:"button",onClick:()=>p({difficulty:g}),style:{padding:"6px 14px",borderRadius:7,border:i.difficulty===g?"1.5px solid #ffb84d":"1px solid rgba(138, 162, 184, 0.25)",background:i.difficulty===g?"rgba(255, 184, 77, 0.16)":"rgba(13, 24, 38, 0.72)",color:i.difficulty===g?"#ffb84d":"#b4c7d9",fontSize:12,fontWeight:700,cursor:"pointer"},children:g==="rookie"?"초급 (Rookie)":g==="veteran"?"베테랑 (Veteran)":"에이스 (Ace)"},g))]}),B.jsxs("div",{style:{borderTop:"1px solid rgba(138, 162, 184, 0.16)",paddingTop:10,display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(175px, 1fr))",gap:10,fontSize:12},children:[B.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4},children:[B.jsxs("span",{style:{color:"#9cb3c9"},children:["마우스 감도: ",Math.round(i.mouseSensitivity*100),"%"]}),B.jsx("input",{type:"range",min:.4,max:2,step:.1,value:i.mouseSensitivity,onChange:g=>p({mouseSensitivity:Number(g.target.value)})})]}),B.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4},children:[B.jsxs("span",{style:{color:"#9cb3c9"},children:["키보드 반응 둔감도 (Smoothness): ",Math.round(i.keyboardSmoothness*100),"%"]}),B.jsx("input",{type:"range",min:0,max:1,step:.1,value:i.keyboardSmoothness,onChange:g=>p({keyboardSmoothness:Number(g.target.value)})})]}),B.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4},children:[B.jsxs("span",{style:{color:"#9cb3c9"},children:["G-포스 시야 효과 강도: ",Math.round(i.gEffectIntensity*100),"%"]}),B.jsx("input",{type:"range",min:0,max:1,step:.1,value:i.gEffectIntensity,onChange:g=>p({gEffectIntensity:Number(g.target.value)})})]}),B.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[B.jsx("input",{type:"checkbox",checked:i.invertPitch,onChange:g=>p({invertPitch:g.target.checked})}),B.jsx("span",{children:"피치 조작 반전 (W: 기수 올림)"})]}),B.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[B.jsx("input",{type:"checkbox",checked:i.autoLevelAssist,onChange:g=>p({autoLevelAssist:g.target.checked})}),B.jsx("span",{children:"자동 수평 어시스트 (롤 자동 복귀)"})]}),B.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[B.jsx("input",{type:"checkbox",checked:i.soundEnabled,onChange:g=>p({soundEnabled:g.target.checked})}),B.jsx("span",{children:"엔진·무장 사운드 활성화"})]})]})]}),B.jsx("div",{style:{background:"rgba(9, 18, 30, 0.72)",border:"1px solid rgba(76, 215, 255, 0.15)",borderRadius:12,padding:"12px 14px",fontSize:11.5,color:"#9cb3c9",lineHeight:1.6},children:B.jsxs("div",{children:[B.jsx("strong",{style:{color:"#4cd7ff"},children:"PC 조작 (표준 마우스+키보드):"})," 마우스 이동(비행 지시 링 조준) · 좌클릭 홀드/J(기관포) · 우클릭/K(미사일) · 마우스 휠(스로틀·AB) · W/S(기수 올림/내림) · A/D(롤) · Q/E(요 미세 보정) · Shift/Ctrl(AB/감속) · Space(플레어) · C(시점) · 1/2/3(윙맨)"]})})]})]})]})})},f0={background:"#0d1826",color:"#e6f2f8",border:"1px solid rgba(76, 215, 255, 0.25)",borderRadius:6,padding:"7px 8px",fontSize:12},lc={background:"rgba(13, 24, 38, 0.9)",color:"#e6f2f8",border:"1px solid rgba(76, 215, 255, 0.35)",borderRadius:5,width:24,height:22,fontSize:13,fontWeight:800,cursor:"pointer",lineHeight:"18px",padding:0},gT={cover:"[1] 편대 엄호",engage:"[2] 자유 교전",attack_target:"[3] 표적 집중"},vT=({telemetry:i,config:e,onUpdateConfig:t,onToggleCamera:r,onWingmanOrder:o,onOpenPause:a})=>{const[c,u]=Wt.useState(!1);if(!i)return null;const h=Math.max(0,i.playerHp/i.playerMaxHp*100);return B.jsxs("div",{style:{position:"absolute",inset:0,pointerEvents:"none",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"12px 18px"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10},children:[B.jsxs("div",{style:{background:"rgba(6, 15, 25, 0.72)",border:"1px solid rgba(76, 215, 255, 0.25)",borderRadius:8,padding:"7px 12px",display:"flex",flexDirection:"column",gap:4,minWidth:190},children:[B.jsxs("div",{className:"hud-font",style:{display:"flex",justifyContent:"space-between",fontSize:12,gap:10},children:[B.jsxs("span",{style:{color:"#4cd7ff"},children:["아군 ",i.alliesAlive,"/",i.alliesTotal]}),B.jsxs("span",{style:{color:"#ff5f6d"},children:["적군 ",i.enemiesAlive,"/",i.enemiesTotal]}),B.jsxs("span",{style:{color:"#3ef29c"},children:["격추 ",i.kills]})]}),B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[B.jsx("span",{className:"hud-font",style:{fontSize:10,color:"#9cb3c9"},children:"기체"}),B.jsx("div",{style:{flex:1,height:6,borderRadius:3,background:"rgba(255,255,255,0.1)",overflow:"hidden"},children:B.jsx("div",{style:{width:`${h}%`,height:"100%",background:h>55?"#3ef29c":h>25?"#ffb84d":"#ff4f5e"}})}),B.jsx("span",{className:"hud-font",style:{fontSize:10},children:i.playerHp})]})]}),B.jsxs("div",{style:{position:"relative",display:"flex",alignItems:"center",gap:6,pointerEvents:"auto"},children:[B.jsxs("button",{type:"button",onClick:r,className:"hud-font",style:{background:"rgba(6, 15, 25, 0.75)",border:"1px solid rgba(62, 242, 156, 0.35)",color:"#3ef29c",borderRadius:7,padding:"6px 11px",fontSize:11,fontWeight:700,cursor:"pointer"},children:[i.cameraMode==="cockpit"?"1P COCKPIT":"3P CHASE"," [C]"]}),B.jsx("button",{type:"button",onClick:()=>u(f=>!f),className:"hud-font",style:{background:c?"rgba(76, 215, 255, 0.22)":"rgba(6, 15, 25, 0.75)",border:"1px solid rgba(76, 215, 255, 0.4)",color:"#4cd7ff",borderRadius:7,padding:"6px 11px",fontSize:11,fontWeight:700,cursor:"pointer"},children:"조작 튜닝"}),B.jsx("button",{type:"button",onClick:a,style:{background:"rgba(6, 15, 25, 0.75)",border:"1px solid rgba(138, 162, 184, 0.35)",color:"#e6f2f8",borderRadius:7,padding:"6px 11px",fontSize:12,fontWeight:700,cursor:"pointer"},children:"⚙ 메뉴"}),c&&B.jsxs("div",{onMouseDown:f=>f.stopPropagation(),style:{position:"absolute",top:"calc(100% + 8px)",right:0,width:245,background:"rgba(7, 16, 28, 0.94)",border:"1px solid rgba(76, 215, 255, 0.4)",borderRadius:10,padding:"10px 12px",display:"flex",flexDirection:"column",gap:9,fontSize:11.5,zIndex:25,boxShadow:"0 8px 28px rgba(0,0,0,0.55)"},children:[B.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:3},children:[B.jsxs("span",{style:{color:"#9cb3c9"},children:["마우스 감도: ",Math.round(e.mouseSensitivity*100),"%"]}),B.jsx("input",{type:"range",min:.4,max:2,step:.1,value:e.mouseSensitivity,onChange:f=>t({mouseSensitivity:Number(f.target.value)})})]}),B.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:3},children:[B.jsxs("span",{style:{color:"#9cb3c9"},children:["키보드 둔감도: ",Math.round(e.keyboardSmoothness*100),"%"]}),B.jsx("input",{type:"range",min:0,max:1,step:.1,value:e.keyboardSmoothness,onChange:f=>t({keyboardSmoothness:Number(f.target.value)})})]}),B.jsxs("label",{style:{display:"flex",alignItems:"center",gap:7,cursor:"pointer"},children:[B.jsx("input",{type:"checkbox",checked:e.invertPitch,onChange:f=>t({invertPitch:f.target.checked})}),B.jsx("span",{children:"피치 반전 (W: 기수 올림)"})]}),B.jsxs("label",{style:{display:"flex",alignItems:"center",gap:7,cursor:"pointer"},children:[B.jsx("input",{type:"checkbox",checked:e.autoLevelAssist,onChange:f=>t({autoLevelAssist:f.target.checked})}),B.jsx("span",{children:"자동 수평 어시스트 (롤 자동 복귀)"})]})]})]})]}),B.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:6,marginTop:-35},children:[i.destroyedBanner&&B.jsxs("div",{className:"hud-font",style:{background:"rgba(20, 6, 10, 0.88)",border:"1.5px solid #ff4757",boxShadow:"0 0 22px rgba(255, 71, 87, 0.45)",color:"#fff",padding:"7px 22px",borderRadius:8,textAlign:"center",opacity:Math.min(1,i.destroyedBanner.remainingSec/.4)},children:[B.jsx("div",{style:{fontSize:20,fontWeight:900,letterSpacing:3,color:"#ff4757"},children:"DESTROYED"}),B.jsxs("div",{style:{fontSize:11,color:"#ffd6da",marginTop:2},children:[i.destroyedBanner.targetName," · ",i.destroyedBanner.weapon]})]}),i.missileWarning&&B.jsx("div",{className:"hud-font animate-hud-blink",style:{background:"rgba(220, 28, 46, 0.85)",color:"#fff",padding:"4px 14px",borderRadius:6,fontSize:13,fontWeight:800,letterSpacing:1},children:"MISSILE INBOUND! — FLARE [SPACE]"}),i.lowAltStealth&&B.jsx("div",{className:"hud-font",style:{background:"rgba(8, 36, 48, 0.85)",border:"1px solid #3ef29c",color:"#3ef29c",padding:"3px 12px",borderRadius:6,fontSize:11.5,fontWeight:800},children:"LOW ALT — RADAR LOCK IMMUNE (저공 락온 회피)"}),i.pullUp&&B.jsxs("div",{className:"hud-font animate-hud-blink",style:{background:"rgba(255, 140, 20, 0.88)",color:"#111",padding:"3px 12px",borderRadius:6,fontSize:13,fontWeight:800},children:["PULL UP! 저고도 주의 (AGL ",i.aglFt," FT)"]}),i.stalled&&B.jsx("div",{className:"hud-font animate-hud-blink",style:{background:"rgba(255, 79, 94, 0.82)",color:"#fff",padding:"3px 12px",borderRadius:6,fontSize:12,fontWeight:800},children:"STALL WARNING — 가속 필요"}),i.outOfBounds&&B.jsx("div",{className:"hud-font",style:{background:"rgba(255, 184, 77, 0.85)",color:"#0b141e",padding:"3px 12px",borderRadius:6,fontSize:12,fontWeight:800},children:"전장 구역 이탈 경고 — 기수를 중앙으로 돌리십시오"}),(i.blackout>.35||i.redout>.35)&&B.jsx("div",{className:"hud-font",style:{color:i.redout>.35?"#ff5f6d":"#ffd166",fontSize:12,fontWeight:800,textShadow:"0 1px 4px #000"},children:i.redout>.35?`NEG-G REDOUT (${i.gForce}G)`:i.blackout>.65?`G-LOC CRITICAL (${i.gForce}G)`:`HIGH-G GREYOUT (${i.gForce}G)`})]}),i.killFeed.length>0&&B.jsx("div",{className:"hud-font",style:{position:"absolute",top:56,right:162,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4,pointerEvents:"none",zIndex:15},children:i.killFeed.slice(-4).map(f=>{const p=Math.min(1,f.remainingSec/1),v=f.killerTeam==="ally"?f.killerLabel==="PLAYER"?"#3ef29c":"#4cd7ff":f.killerTeam==="enemy"?"#ff6b7a":"#ffb84d";return B.jsxs("div",{style:{opacity:p,background:"rgba(5, 12, 22, 0.72)",borderRight:`2.5px solid ${v}`,borderRadius:5,padding:"3px 8px",fontSize:11,color:"#e6f2f8",whiteSpace:"nowrap"},children:[B.jsx("span",{style:{color:v,fontWeight:800},children:f.killerLabel}),B.jsx("span",{style:{color:"#8aa2b8",margin:"0 5px"},children:"➔"}),B.jsx("span",{style:{fontWeight:700},children:f.victimName}),B.jsxs("span",{style:{color:"#9cb3c9",marginLeft:5,fontSize:10},children:["(",f.weapon,")"]})]},f.id)})}),B.jsxs("div",{style:{display:"flex",alignItems:"flex-end",justifyContent:"space-between",gap:10},children:[B.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,maxWidth:310},children:[B.jsx("div",{style:{display:"flex",flexDirection:"column",gap:3,background:"rgba(5, 12, 20, 0.56)",borderRadius:8,padding:"6px 9px",borderLeft:"2px solid rgba(76, 215, 255, 0.45)"},children:i.radioLog.slice(-3).map(f=>B.jsxs("div",{style:{fontSize:11.5,lineHeight:1.35,color:f.tone==="warning"?"#ff7a85":f.tone==="kill"?"#3ef29c":f.tone==="order"?"#ffc252":"#cce4f6"},children:[B.jsxs("strong",{className:"hud-font",children:["[",f.sender,"]"]})," ",f.text]},f.id))}),B.jsxs("div",{style:{background:"rgba(6, 15, 25, 0.72)",border:"1px solid rgba(76, 215, 255, 0.2)",borderRadius:8,padding:"7px 10px",display:"flex",flexDirection:"column",gap:5},children:[B.jsx("div",{style:{display:"flex",gap:4,pointerEvents:"auto",flexWrap:"wrap"},children:["cover","engage","attack_target"].map(f=>{const p=i.wingmanOrder===f;return B.jsx("button",{type:"button",onClick:()=>o(f),className:"hud-font",style:{fontSize:10,padding:"3px 6px",borderRadius:5,border:p?"1px solid #3ef29c":"1px solid rgba(138, 162, 184, 0.25)",background:p?"rgba(62, 242, 156, 0.2)":"rgba(13, 24, 38, 0.7)",color:p?"#3ef29c":"#9cb3c9",cursor:"pointer"},children:gT[f]},f)})}),B.jsx("div",{style:{display:"grid",gridTemplateColumns:i.wingmen.length>4?"repeat(2, minmax(126px, 1fr))":"1fr",gap:"3px 10px",maxHeight:116,overflow:"hidden"},children:i.wingmen.map(f=>B.jsxs("div",{className:"hud-font",style:{display:"flex",alignItems:"center",gap:5,fontSize:10,opacity:f.alive?1:.45},children:[B.jsx("span",{style:{color:"#4cd7ff",minWidth:54},children:f.callsign}),B.jsx("div",{style:{width:36,height:4,background:"rgba(255,255,255,0.12)",borderRadius:2,overflow:"hidden"},children:B.jsx("div",{style:{width:`${f.hp/f.maxHp*100}%`,height:"100%",background:"#4cd7ff"}})}),B.jsx("span",{style:{color:"#b4c7d9",whiteSpace:"nowrap"},children:f.stateLabel})]},f.id))})]})]}),B.jsxs("div",{className:"hud-font",style:{background:"rgba(6, 15, 25, 0.74)",border:"1px solid rgba(62, 242, 156, 0.24)",borderRadius:8,padding:"8px 12px",minWidth:210,display:"flex",flexDirection:"column",gap:5,fontSize:12},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[B.jsx("span",{style:{color:"#9cb3c9"},children:"스로틀"}),B.jsxs("span",{style:{color:i.abOverheated?"#ff5f6d":i.afterburner?"#ff8a2b":"#3ef29c",fontWeight:700},children:[Math.round(i.throttle*100),"%"," ",i.abOverheated?`AB 재충전 ${i.abFuel}%`:i.afterburner?`AB ${i.abFuel}%`:`(${i.abFuel}%)`]})]}),B.jsx("div",{style:{height:5,borderRadius:3,background:"rgba(255,255,255,0.1)",overflow:"hidden"},children:B.jsx("div",{style:{width:`${i.abFuel}%`,height:"100%",background:i.abOverheated?"#ff5f6d":i.afterburner?"#ff8a2b":"#4cd7ff"}})}),B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginTop:2},children:[B.jsx("span",{style:{color:"#9cb3c9"},children:"기관포 [J]"}),B.jsx("span",{children:i.cannonAmmo})]}),B.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[B.jsx("span",{style:{color:"#9cb3c9"},children:"미사일 [K]"}),B.jsxs("span",{style:{color:i.targetLocked?"#ff5f6d":"#e6f2f8"},children:[i.missiles," / ",i.maxMissiles]})]}),i.missileRechargeProgress>0&&B.jsx("div",{style:{height:3,borderRadius:2,background:"rgba(255,255,255,0.1)",overflow:"hidden"},children:B.jsx("div",{style:{width:`${Math.round(i.missileRechargeProgress*100)}%`,height:"100%",background:"#4cd7ff"}})}),B.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[B.jsx("span",{style:{color:"#9cb3c9"},children:"플레어 [Space]"}),B.jsxs("span",{style:{color:"#ffb84d"},children:[i.flares," / ",i.maxFlares]})]}),i.flareRechargeProgress>0&&B.jsx("div",{style:{height:3,borderRadius:2,background:"rgba(255,255,255,0.1)",overflow:"hidden"},children:B.jsx("div",{style:{width:`${Math.round(i.flareRechargeProgress*100)}%`,height:"100%",background:"#ffb84d"}})}),i.lockedTargetName&&B.jsxs("div",{style:{marginTop:2,paddingTop:4,borderTop:"1px solid rgba(255,255,255,0.1)",fontSize:10.5,color:i.targetMasked?"#ffb84d":i.targetLocked?"#ff5f6d":"#4cd7ff"},children:["TGT: ",i.lockedTargetName," (",i.lockedTargetDist,"m)",i.targetMasked?" · 차폐됨":i.targetLocked?" · 락온!":""]})]})]})]})},fa=.065,no=new V;class yT{constructor(e,t,r,o=1,a=.6,c=!1){be(this,"keys",new Set);be(this,"mouseGun",!1);be(this,"keyThrottle",.72);be(this,"wheelAfterburner",!1);be(this,"invertPitch",!0);be(this,"mouseSensitivity",1);be(this,"keyboardSmoothness",.6);be(this,"autoLevelAssist",!1);be(this,"paused",!1);be(this,"mouseAimActive",!1);be(this,"mouseClientX",window.innerWidth*.5);be(this,"mouseClientY",window.innerHeight*.5);be(this,"mouseNormX",0);be(this,"mouseNormY",0);be(this,"overrideBlend",0);be(this,"handleKeyDown",e=>{if(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),e.repeat){this.keys.add(e.code);return}switch(this.keys.add(e.code),e.code){case"KeyC":this.callbacks.onToggleCamera();break;case"Digit1":this.callbacks.onWingmanOrder("cover");break;case"Digit2":this.callbacks.onWingmanOrder("engage");break;case"Digit3":this.callbacks.onWingmanOrder("attack_target");break;case"KeyK":this.callbacks.onFireMissile();break;case"Space":this.callbacks.onDeployFlare();break;case"KeyT":case"Tab":this.callbacks.onCycleTarget();break;case"Escape":case"KeyP":this.callbacks.onTogglePause();break}});be(this,"handleKeyUp",e=>{this.keys.delete(e.code)});be(this,"handleMouseMove",e=>{if(this.paused)return;this.mouseAimActive=!0,this.mouseClientX=e.clientX,this.mouseClientY=e.clientY;const t=window.innerWidth*.5,r=window.innerHeight*.5,o=Math.max(140,Math.min(window.innerWidth,window.innerHeight)*.42),a=(e.clientX-t)/o,c=(e.clientY-r)/o,u=Math.hypot(a,c);u>1?(this.mouseNormX=a/u,this.mouseNormY=c/u):(this.mouseNormX=a,this.mouseNormY=c)});be(this,"handleWheel",e=>{this.paused||(e.preventDefault(),e.deltaY<0?this.keyThrottle>=.98?this.wheelAfterburner=!0:this.keyThrottle=Math.min(1,this.keyThrottle+.08):e.deltaY>0&&(this.wheelAfterburner?this.wheelAfterburner=!1:this.keyThrottle=Math.max(.05,this.keyThrottle-.08)))});be(this,"handleMouseDown",e=>{e.button===0?this.mouseGun=!0:e.button===2&&(e.preventDefault(),this.callbacks.onFireMissile())});be(this,"handleMouseUp",e=>{e.button===0&&(this.mouseGun=!1)});be(this,"handleContextMenu",e=>{e.preventDefault()});this.targetElement=e,this.callbacks=t,this.invertPitch=r,this.mouseSensitivity=o,this.keyboardSmoothness=a,this.autoLevelAssist=c,window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mousemove",this.handleMouseMove),this.targetElement.addEventListener("wheel",this.handleWheel,{passive:!1}),this.targetElement.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),this.targetElement.addEventListener("contextmenu",this.handleContextMenu)}setInvertPitch(e){this.invertPitch=e}setMouseSensitivity(e){this.mouseSensitivity=$e.clamp(e,.35,2.2)}setKeyboardSmoothness(e){this.keyboardSmoothness=$e.clamp(e,0,1)}setAutoLevelAssist(e){this.autoLevelAssist=e}setPaused(e){this.paused=e,e&&(this.mouseGun=!1)}resetMouseCenter(){this.mouseClientX=window.innerWidth*.5,this.mouseClientY=window.innerHeight*.5,this.mouseNormX=0,this.mouseNormY=0}isGunPressed(){return this.keys.has("KeyJ")||this.mouseGun}getMouseAimVisualState(){const e=Math.max(140,Math.min(window.innerWidth,window.innerHeight)*.42),t=Math.hypot(this.mouseNormX,this.mouseNormY);return{active:this.mouseAimActive,screenX:this.mouseClientX,screenY:this.mouseClientY,normX:this.mouseNormX,normY:this.mouseNormY,inDeadzone:t<=fa,keyboardOverride:this.overrideBlend>.15,deadzonePx:e*fa}}sampleFlightControls(e,t){const r=this.keys.has("KeyW")||this.keys.has("ArrowUp"),o=this.keys.has("KeyS")||this.keys.has("ArrowDown"),a=this.keys.has("KeyA")||this.keys.has("ArrowLeft"),c=this.keys.has("KeyD")||this.keys.has("ArrowRight"),u=this.keys.has("KeyQ"),h=this.keys.has("KeyE"),f=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),p=this.keys.has("ControlLeft")||this.keys.has("ControlRight");let v=0;r&&(v-=1),o&&(v+=1),this.invertPitch&&(v=-v);let g=0;a&&(g-=1),c&&(g+=1);let y=0;u&&(y-=1),h&&(y+=1),f&&(this.keyThrottle=Math.min(1,Math.max(this.keyThrottle,.85)+e*1.8)),p&&(this.wheelAfterburner=!1,this.keyThrottle=Math.max(.05,this.keyThrottle-e*.65));const M=this.keyThrottle,E=r||o||a||c;E?this.overrideBlend=Math.min(1,this.overrideBlend+e*12):this.overrideBlend=Math.max(0,this.overrideBlend-e*3.6);let S=0,x=0,b=0;if(this.mouseAimActive){const I=Math.hypot(this.mouseNormX,this.mouseNormY);let N=0,k=0;if(I>fa){const Y=(I-fa)/(1-fa),j=Math.min(1,Math.pow(Y,1.85)*this.mouseSensitivity);N=this.mouseNormX/I*j,k=this.mouseNormY/I*j}const R=-k,T=N;if(Math.hypot(T,R)<.02)this.autoLevelAssist&&t&&(no.set(1,0,0).applyQuaternion(t),x=$e.clamp(no.y*.55,-.45,.45));else if(Math.abs(T)<.24)S=$e.clamp(R*.95,-1,1),x=$e.clamp(T*.9,-.5,.5),b=$e.clamp(T*.85,-.6,.6);else{x=$e.clamp(T*1.35,-1,1);let Y=1;if(t){no.set(1,0,0).applyQuaternion(t);const j=T>0?-1:1;Y=$e.clamp(.45+.55*(no.y*j),.25,1)}S=$e.clamp(R+Math.abs(T)*.42*Y,-1,1),b=$e.clamp(T*.25,-.35,.35)}}else this.autoLevelAssist&&t&&(no.set(1,0,0).applyQuaternion(t),x=$e.clamp(no.y*.55,-.45,.45));const C=$e.lerp(S,v,this.overrideBlend),w=$e.lerp(x,g,this.overrideBlend),G=$e.clamp(y!==0?y:b*(1-this.overrideBlend),-1,1);return{pitch:$e.clamp(C,-1,1),roll:$e.clamp(w,-1,1),yaw:G,throttle:M,afterburner:f||this.wheelAfterburner&&M>=.95,airbrake:p,keyboardSmoothness:this.keyboardSmoothness,isDigitalInput:E||u||h}}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mousemove",this.handleMouseMove),this.targetElement.removeEventListener("wheel",this.handleWheel),this.targetElement.removeEventListener("mousedown",this.handleMouseDown),window.removeEventListener("mouseup",this.handleMouseUp),this.targetElement.removeEventListener("contextmenu",this.handleContextMenu)}}const Pr=16e3,Dc=Pr/2,_T=7200,xT=36,$i=120,ss=$i+1;function So(i,e,t){const r=Math.max(0,Math.min(1,(t-i)/(e-i)));return r*r*(3-2*r)}function mi(i,e){const t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function _v(i,e){const t=Math.floor(i),r=Math.floor(e),o=i-t,a=e-r,c=o*o*(3-2*o),u=a*a*(3-2*a),h=mi(t,r),f=mi(t+1,r),p=mi(t,r+1),v=mi(t+1,r+1);return h+(f-h)*c+(p-h)*u+(h-f-p+v)*c*u}function ls(i,e,t=4){let r=0,o=.5,a=1;for(let c=0;c<t;c++)r+=o*(_v(i*a,e*a)*2-1),a*=2.04,o*=.48;return r}function Ca(i,e,t=4){let r=0,o=.55,a=1;for(let c=0;c<t;c++){const u=1-Math.abs(_v(i*a,e*a)*2-1);r+=o*u*u,a*=2.08,o*=.46}return r}function ST(i,e){const t=Math.sin(e*85e-5)*760+Math.sin(e*.0021)*310,r=Math.abs(i-t),o=Math.cos(i*.0011)*620+250,a=Math.abs(e-o),c=So(140,560,r),u=So(110,440,a),h=Math.min(c,Math.max(u,.06)),p=315+ls(i*65e-5,e*65e-5,4)*95,v=Math.floor(p/36)*36+p%36*.45,g=Ca(i*45e-5+3.1,e*45e-5-1.7,3),y=g>.62?(g-.62)*290*c:0,M=10+ls(i*.004,e*.004,2)*5,E=ls(i*.0032,e*.0032,3)*28*h;return M+(v+y-M)*h+E}function MT(i,e){const t=Ca(i*52e-5+1.4,e*52e-5+2.7,4),r=Ca(i*.00125-4.2,e*.00125+.8,3),o=Math.sin(e*7e-4)*900-Math.cos(e*.0015)*320,a=So(180,920,Math.abs(i-o)),c=Math.sin(i*65e-5)*850+400,u=So(170,780,Math.abs(e-c)),h=Math.min(a,Math.max(u,.12)),f=95+t*510+r*155,p=58+ls(i*.0022,e*.0022,2)*14;return p+(f-p)*(.14+.86*h)}const p0=[{cx:0,cz:0,radius:560,peakHeight:195,isRing:!0},{cx:-1550,cz:-1150,radius:480,peakHeight:230,isRing:!1},{cx:1680,cz:-1450,radius:520,peakHeight:205,isRing:!0},{cx:-1400,cz:1550,radius:460,peakHeight:245,isRing:!1},{cx:1520,cz:1380,radius:540,peakHeight:185,isRing:!0},{cx:-2900,cz:150,radius:440,peakHeight:210,isRing:!1},{cx:2850,cz:-200,radius:470,peakHeight:220,isRing:!1},{cx:150,cz:-2750,radius:500,peakHeight:195,isRing:!0},{cx:-220,cz:2700,radius:480,peakHeight:215,isRing:!1}];function ET(i,e){let t=-28+ls(i*.001,e*.001,2)*10;for(let r=0;r<p0.length;r++){const o=p0[r],a=i-o.cx,c=e-o.cz,u=Math.sqrt(a*a+c*c);if(u>o.radius*1.45)continue;const h=ls(i*.0028+r*7.3,e*.0028-r*4.1,3);if(o.isRing){const f=Math.abs(u-o.radius*.62),p=1-So(45,o.radius*.42,f),v=Ca(i*.0025+r,e*.0025,3),g=-18+p*(o.peakHeight*(.48+v*.72)+h*38);g>t&&(t=g)}else{const f=1-So(30,o.radius,u),p=Ca(i*.0028+r*3.1,e*.0028,3),v=-20+f*(o.peakHeight*(.55+p*.68)+h*32);v>t&&(t=v)}}return t}function wT(i,e,t){return t==="grand_canyon"?ST(i,e):t==="swiss_alps"?MT(i,e):ET(i,e)}const m0=new Map;function xv(i){const e=m0.get(i);if(e)return e;const t=new Float32Array(ss*ss),r=Pr/$i;for(let o=0;o<ss;o++){const a=-Dc+o*r;for(let c=0;c<ss;c++){const u=-Dc+c*r;t[o*ss+c]=wT(u,a,i)}}return m0.set(i,t),t}function vi(i,e,t){const r=xv(t),o=Math.max(0,Math.min($i,(i+Dc)/Pr*$i)),a=Math.max(0,Math.min($i,(e+Dc)/Pr*$i)),c=Math.min($i-1,Math.floor(o)),u=Math.min($i-1,Math.floor(a)),h=o-c,f=a-u,p=u*ss,v=(u+1)*ss,g=r[p+c],y=r[p+c+1],M=r[v+c],E=r[v+c+1],S=g+(y-g)*h,x=M+(E-M)*h;return S+(x-S)*f}function Jh(i,e,t){return Math.max(vi(i,e,t),_f[t].waterLevel)}function Ac(i,e){return i.y-Jh(i.x,i.z,e)<=xT}function Zh(i,e,t){const r=e.x-i.x,o=e.y-i.y,a=e.z-i.z,c=Math.sqrt(r*r+o*o+a*a);if(c<40)return!0;const u=Math.max(6,Math.min(20,Math.ceil(c/160)));for(let h=1;h<u;h++){const f=h/u,p=i.x+r*f,v=i.y+o*f,g=i.z+a*f,y=vi(p,g,t);if(v<y+4.5)return!1}return!0}function TT(i,e,t,r,o){const a=(ls(i*.006,t*.006,2)+1)*.5;if(r==="grand_canyon"){if(e<24)o.setRGB(.42,.25,.16);else if(e<140){const c=Math.sin(e*.16)*.06;o.setRGB(.68+c,.31+c*.5,.19)}else if(e<275){const c=Math.sin(e*.22)*.07;o.setRGB(.79+c,.42+c*.6,.25)}else o.setRGB(.84-a*.08,.52-a*.07,.33);return}if(r==="swiss_alps"){e<120?o.setRGB(.16+a*.06,.29+a*.08,.18):e<290?o.setRGB(.32+a*.08,.35+a*.08,.39+a*.07):e<395?o.setRGB(.58+a*.08,.61+a*.08,.66+a*.08):o.setRGB(.92+a*.05,.95+a*.04,.99);return}e<-2?o.setRGB(.05,.38,.48):e<8?o.setRGB(.84,.78,.56):e<68?o.setRGB(.16+a*.08,.44+a*.12,.2+a*.05):o.setRGB(.34+a*.07,.36+a*.06,.38+a*.05)}function AT(i,e){const t=_f[i],r=new Rr,o=new zc(12500,20,14),a=new er({side:Cn,depthWrite:!1,uniforms:{topColor:{value:new gt(t.skyTopColor)},bottomColor:{value:new gt(t.skyHorizonColor)}},vertexShader:`
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPosition;
      void main() {
        float h = normalize(vWorldPosition).y;
        float t = pow(max(h, 0.0), 0.58);
        gl_FragColor = vec4(mix(bottomColor, topColor, t), 1.0);
      }
    `}),c=new Ve(o,a);r.add(c),e.fog=new hf(t.fogColor,t.fogDensity*.65),e.background=new gt(t.skyHorizonColor);const u=new pv(t.ambientSkyColor,t.ambientGroundColor,.95);r.add(u);const h=new Kh(t.sunColor,t.sunIntensity);h.position.set(1600,2200,-1200),r.add(h),xv(i);const f=$i,p=new ds(Pr,Pr,f,f);p.rotateX(-Math.PI/2);const v=p.attributes.position,g=new Float32Array(v.count*3),y=new gt;for(let k=0;k<v.count;k++){const R=v.getX(k),T=v.getZ(k),U=vi(R,T,i);v.setY(k,U),TT(R,U,T,i,y),g[k*3]=y.r,g[k*3+1]=y.g,g[k*3+2]=y.b}p.setAttribute("color",new ii(g,3)),p.computeVertexNormals();const M=new bi({vertexColors:!0,flatShading:!0,roughness:.9,metalness:.04}),E=new Ve(p,M);r.add(E);const S=new ds(Pr,Pr,1,1);S.rotateX(-Math.PI/2);const x=new bi({color:t.waterColor,roughness:.22,metalness:.45,transparent:!0,opacity:t.waterOpacity}),b=new Ve(S,x);b.position.y=t.waterLevel,r.add(b);const C=new mf(1,0),w=new bi({color:16054527,roughness:.95,metalness:0,transparent:!0,opacity:.72,flatShading:!0}),G=72,I=new rv(C,w,G),N=new Zt;for(let k=0;k<G;k++){const R=(mi(k*3.1,1.7)-.5)*13e3,T=(mi(k*5.7,9.2)-.5)*13e3,U=t.cloudAltitude+(mi(k*2.3,4.4)-.5)*320,Y=120+mi(k,12)*190,j=28+mi(k,19)*36,ne=95+mi(k,27)*150;N.position.set(R,U,T),N.scale.set(Y,j,ne),N.rotation.y=mi(k,31)*Math.PI*2,N.updateMatrix(),I.setMatrixAt(k,N.matrix)}return I.instanceMatrix.needsUpdate=!0,r.add(I),e.add(r),{group:r,dispose:()=>{e.remove(r),o.dispose(),a.dispose(),p.dispose(),M.dispose(),S.dispose(),x.dispose(),C.dispose(),w.dispose()}}}const ga=new V,cc=new V,g0=new Nr,nh=new V,ih=new V,uc=new V,Mo=new V,v0=new V;function Cc(i,e,t,r){const{pos:o,quat:a,speed:c}=i.physics;ga.copy(e).sub(o);const u=ga.length();if(u<1)return{pitch:0,roll:0,yaw:0,throttle:.75,afterburner:!1,airbrake:!1};ga.divideScalar(u),g0.copy(a).invert(),cc.copy(ga).applyQuaternion(g0);const h=-cc.z,f=cc.x,p=cc.y,v=Math.atan2(f,Math.max(.18,p));let g=$e.clamp(v*1.45*r,-1,1);Math.abs(f)<.14&&p>.1&&(Mo.set(1,0,0).applyQuaternion(a),g=$e.clamp(Mo.y*1.8,-.6,.6));let y=$e.clamp((p*2.1+(h<0?.85:0))*r,-1,1);p<-.22&&Math.abs(f)<.5&&(g=f>=0?1:-1,y=.35);const M=$e.clamp(f*.75,-.8,.8),E=t-c,S=$e.clamp(.68+E*.008,.25,1),x=E>35&&u>900,b=E<-45;return{pitch:y,roll:g,yaw:M,throttle:S,afterburner:x,airbrake:b}}function CT(i,e){const{pos:t,vel:r,quat:o}=i.physics,a=Math.max(80,i.physics.speed),c=t.clone().addScaledVector(r.clone().normalize(),a*1.3),u=t.clone().addScaledVector(r.clone().normalize(),a*2.6),h=vi(t.x,t.z,e),f=vi(c.x,c.z,e),p=vi(u.x,u.z,e),v=h+95,g=f+115,y=p+130;if(t.y<v||c.y<g||u.y<y||t.length()>7100){const M=new V(t.x*.55,Math.max(h+380,t.y+260),t.z*.55);Mo.set(1,0,0).applyQuaternion(o);const E=Cc(i,M,i.spec.stats.cruiseSpeed,1.15);return E.roll=$e.clamp(Mo.y*2.5,-1,1),E.pitch=Math.max(E.pitch,.75),E.afterburner=!0,E}return null}function bT(i,e,t,r,o,a,c,u,h){const f=c==="rookie"?.68:c==="veteran"?.9:1.08;if(i.team==="enemy"&&(i.aimErrorTimer-=h,i.aimErrorTimer<=0)){i.aimErrorTimer=.75+Math.random()*.65;const b=c==="rookie"?60:c==="veteran"?40:25;i.aimErrorOffset.set((Math.random()-.5)*2*b,(Math.random()-.5)*1.4*b,(Math.random()-.5)*2*b)}const p=CT(i,u),v=e.filter(b=>b.alive&&b.team!==i.team);let g=null,y=!1;if(i.team==="ally"&&!i.isPlayer){if(r==="attack_target"&&o&&(g=v.find(b=>b.id===o)??null),r==="cover"){let b=null,C=1750;for(const w of v){const G=w.physics.pos.distanceTo(t.physics.pos);G<C&&(C=G,b=w)}b?(g=b,i.stateLabel="엄호 교전"):(y=!0,i.stateLabel="편대 집결")}else if(!g&&v.length>0){let b=1/0;for(const C of v){const w=C.physics.pos.distanceTo(i.physics.pos);w<b&&(b=w,g=C)}i.stateLabel=r==="attack_target"?"표적 집중":"자유 교전"}}else{let b=1/0;for(const C of v){const w=C.physics.pos.distanceTo(i.physics.pos);w<b&&(b=w,g=C)}i.stateLabel="교전 중"}i.targetId=(g==null?void 0:g.id)??null;let M,E=!1,S=!1,x=!1;if(a!==null&&a<480&&i.flares>0&&i.flareCooldown<=0){const b=i.team==="ally"?.65:c==="rookie"?.35:c==="veteran"?.62:.88;Math.random()<b&&(x=!0)}if(p)M=p,i.stateLabel="지형 회피";else if(y&&t.alive){Mo.set(1,0,0).applyQuaternion(t.physics.quat),v0.set(0,1,0).applyQuaternion(t.physics.quat),uc.set(0,0,-1).applyQuaternion(t.physics.quat);const b=i.formationIndex%2===0?1:-1,C=Math.floor(i.formationIndex/2)+1;nh.copy(t.physics.pos).addScaledVector(Mo,b*110*C).addScaledVector(uc,-95*C).addScaledVector(v0,14*C);const w=nh.distanceTo(i.physics.pos),G=$e.clamp(t.physics.speed+(w-40)*.45,i.spec.stats.stallSpeed+25,i.spec.stats.maxSpeed);M=Cc(i,nh,G,.95)}else if(g){const b=g.physics.pos.distanceTo(i.physics.pos),C=$e.clamp(b/620,.1,1.4)*f;if(ih.copy(g.physics.pos).addScaledVector(g.physics.vel,C),i.team==="enemy"){const U=1+b*75e-5;ih.addScaledVector(i.aimErrorOffset,U)}const w=b>1400?i.spec.stats.maxSpeed*.95:b<420?i.spec.stats.cruiseSpeed*.78:i.spec.stats.cruiseSpeed;M=Cc(i,ih,w,i.team==="ally"?1:f);const G=Zh(i.physics.pos,g.physics.pos,u);uc.set(0,0,-1).applyQuaternion(i.physics.quat);const I=ga.copy(g.physics.pos).sub(i.physics.pos).normalize(),N=$e.radToDeg(Math.acos($e.clamp(uc.dot(I),-1,1))),k=2300*g.spec.stats.rcs,R=i.team==="enemy"?340:180,T=Ac(g.physics.pos,u);if(G&&!T&&b>R&&b<k&&N<i.spec.stats.lockConeDeg&&i.missiles>0&&i.missileCooldown<=0){const U=i.team==="ally"?.045:.009*f;Math.random()<U&&(S=!0)}if(i.team==="enemy"){const U=c==="rookie"?460:c==="veteran"?520:560,Y=c==="ace"?9:7.5,j=G&&b<U&&N<Y&&i.cannonAmmo>0;i.cannonBurstRemaining>0?(i.cannonBurstRemaining-=h,j&&i.cannonCooldown<=0&&(E=!0),i.cannonBurstRemaining<=0&&(i.cannonBurstRemaining=0,i.cannonBurstCooldown=1+Math.random()*1)):i.cannonBurstCooldown>0?i.cannonBurstCooldown=Math.max(0,i.cannonBurstCooldown-h):j&&(i.cannonBurstRemaining=.4+Math.random()*.4,i.cannonCooldown<=0&&(E=!0))}else G&&b<760&&N<10&&i.cannonAmmo>0&&i.cannonCooldown<=0&&(E=!0)}else{const b=new V(Math.cos(i.formationIndex*2.1)*2600,560+i.formationIndex%3*110,Math.sin(i.formationIndex*2.1)*2600);M=Cc(i,b,i.spec.stats.cruiseSpeed*.85,.8),i.stateLabel="초계 비행"}return a!==null&&a<340&&!p&&(M.roll=i.formationIndex%2===0?1:-1,M.pitch=.95,M.afterburner=!0),{controls:M,fireCannon:E,fireMissile:S,deployFlare:x}}class RT{constructor(){be(this,"ctx",null);be(this,"masterGain",null);be(this,"engineGain",null);be(this,"engineFilter",null);be(this,"enabled",!0);be(this,"lastWarnBeep",0);be(this,"lastLockBeep",0)}setEnabled(e){this.enabled=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?.36:0,this.ctx.currentTime,.05)}unlock(){if(this.enabled){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.36:0,this.masterGain.connect(this.ctx.destination),this.setupJetNoise()}this.ctx.state==="suspended"&&this.ctx.resume()}}setupJetNoise(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.sampleRate*2,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),r=t.getChannelData(0);for(let a=0;a<e;a++)r[a]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=t,o.loop=!0,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=240,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=.08,o.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.masterGain),o.start()}updateEngine(e,t,r){if(!this.ctx||!this.engineGain||!this.engineFilter)return;if(!this.enabled||r){this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.06);return}const o=180+e*320+(t?280:0),a=.06+e*.1+(t?.09:0);this.engineFilter.frequency.setTargetAtTime(o,this.ctx.currentTime,.08),this.engineGain.gain.setTargetAtTime(a,this.ctx.currentTime,.08)}playCannon(){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(52,e+.06),r.gain.setValueAtTime(.18,e),r.gain.exponentialRampToValueAtTime(.001,e+.065),t.connect(r),r.connect(this.masterGain),t.start(e),t.stop(e+.07)}playMissileLaunch(){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(480,e),t.frequency.exponentialRampToValueAtTime(120,e+.45),r.gain.setValueAtTime(.28,e),r.gain.exponentialRampToValueAtTime(.001,e+.46),t.connect(r),r.connect(this.masterGain),t.start(e),t.stop(e+.48)}playFlare(){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(920,e),t.frequency.exponentialRampToValueAtTime(240,e+.12),r.gain.setValueAtTime(.14,e),r.gain.exponentialRampToValueAtTime(.001,e+.13),t.connect(r),r.connect(this.masterGain),t.start(e),t.stop(e+.14)}playExplosion(){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(115,e),t.frequency.exponentialRampToValueAtTime(28,e+.65),r.gain.setValueAtTime(.45,e),r.gain.exponentialRampToValueAtTime(.001,e+.68),t.connect(r),r.connect(this.masterGain),t.start(e),t.stop(e+.7)}playLockTone(e){if(!this.enabled||!this.ctx||!this.masterGain)return;const t=performance.now(),r=e?190:420;if(t-this.lastLockBeep<r)return;this.lastLockBeep=t;const o=this.ctx.currentTime,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e?1320:740,o),c.gain.setValueAtTime(e?.09:.04,o),c.gain.exponentialRampToValueAtTime(.001,o+.07),a.connect(c),c.connect(this.masterGain),a.start(o),a.stop(o+.075)}playRwrWarning(){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=performance.now();if(e-this.lastWarnBeep<360)return;this.lastWarnBeep=e;const t=this.ctx.currentTime,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="square",r.frequency.setValueAtTime(1580,t),o.gain.setValueAtTime(.08,t),o.gain.exponentialRampToValueAtTime(.001,t+.09),r.connect(o),o.connect(this.masterGain),r.start(t),r.stop(t+.1)}playHitMarker(e){if(!this.enabled||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,r=this.ctx.createOscillator(),o=this.ctx.createGain();if(r.type=e?"triangle":"sine",r.frequency.setValueAtTime(e?1480:1950,t),r.frequency.exponentialRampToValueAtTime(e?760:1220,t+.045),o.gain.setValueAtTime(e?.24:.16,t),o.gain.exponentialRampToValueAtTime(.001,t+.05),r.connect(o),o.connect(this.masterGain),r.start(t),r.stop(t+.055),e){const a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(780,t),a.frequency.exponentialRampToValueAtTime(340,t+.06),c.gain.setValueAtTime(.11,t),c.gain.exponentialRampToValueAtTime(.001,t+.065),a.connect(c),c.connect(this.masterGain),a.start(t),a.stop(t+.07)}}playKillConfirm(){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(140,e),t.frequency.exponentialRampToValueAtTime(38,e+.45),r.gain.setValueAtTime(.32,e),r.gain.exponentialRampToValueAtTime(.001,e+.46),t.connect(r),r.connect(this.masterGain),t.start(e),t.stop(e+.48),[880,1320].forEach((a,c)=>{if(!this.ctx||!this.masterGain)return;const u=e+c*.085,h=this.ctx.createOscillator(),f=this.ctx.createGain();h.type="triangle",h.frequency.setValueAtTime(a,u),f.gain.setValueAtTime(.18,u),f.gain.exponentialRampToValueAtTime(.001,u+.14),h.connect(f),f.connect(this.masterGain),h.start(u),h.stop(u+.15)})}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null,this.masterGain=null,this.engineGain=null,this.engineFilter=null)}}const dc=16.5,PT=new V(0,-1,0),rh=new V(0,0,-1),y0=new V(0,1,0),LT=new V(1,0,0),io=new V,hc=new V,DT=new V,_0=new V,x0=new V,fc=new Nr,pc=new _i;function sh(i,e,t,r,o){const c=Math.abs(e)<.04||Math.sign(e)!==Math.sign(i)?r:t,u=1-Math.exp(-c*o),h=i+(e-i)*u;return Math.abs(h)<.002&&Math.abs(e)<.002?0:h}function S0(i,e,t,r,o){const a=Math.min(Math.max(r,.001),.05);i.prevVel.copy(i.vel);const c=$e.clamp(e.throttle,0,1);!i.abOverheated&&e.afterburner&&i.abFuel>0?(i.afterburner=!0,i.throttle+=(1-i.throttle)*Math.min(1,a*14),i.abFuel=Math.max(0,i.abFuel-a*14),i.abRegenDelay=.6,i.abFuel<=0&&(i.abOverheated=!0,i.afterburner=!1)):(i.throttle+=(c-i.throttle)*Math.min(1,a*4.5),i.afterburner=!1,i.abOverheated?(i.abFuel=Math.min(100,i.abFuel+a*12),i.abFuel>=30&&(i.abOverheated=!1)):i.abRegenDelay>0?i.abRegenDelay=Math.max(0,i.abRegenDelay-a):i.abFuel=Math.min(100,i.abFuel+a*10)),io.copy(rh).applyQuaternion(i.quat).normalize(),hc.copy(y0).applyQuaternion(i.quat).normalize(),DT.copy(LT).applyQuaternion(i.quat).normalize();const u=$e.clamp(e.keyboardSmoothness??.6,0,1),h=!!(o&&e.isDigitalInput),f=h?$e.lerp(6.8,2.3,u):11,p=h?$e.lerp(7.5,3.2,u):11.5,v=h?$e.lerp(7.8,2.6,u):12,g=h?$e.lerp(8.5,3.6,u):12.5,y=h?$e.lerp(5.2,2,u):9.5,M=h?$e.lerp(6.5,3,u):10.5;i.elevator=sh(i.elevator,$e.clamp(e.pitch,-1,1),f,p,a),i.aileron=sh(i.aileron,$e.clamp(e.roll,-1,1),v,g,a),i.rudder=sh(i.rudder,$e.clamp(e.yaw,-1,1),y,M,a);const E=i.speed/t.stats.cruiseSpeed;let S,x;if(E<.85){const Se=$e.clamp((E-.25)/.6,0,1),Ie=.42*t.stats.highAoaBonus;S=$e.lerp(Ie,1.04,Se),x=$e.lerp(.54,.98,Se)}else if(E<=1.15)S=1.08,x=1.05;else{const Se=Math.max(1.25,t.stats.maxSpeed/t.stats.cruiseSpeed),Ie=$e.clamp((E-1.15)/(Se-1.15),0,1);S=$e.lerp(1.08,.66,Ie),x=$e.lerp(1.05,.72,Ie)}const b=o?$e.clamp(1-Math.max(0,i.blackout-.55)*1.15,.35,1):1,C=i.speed<t.stats.stallSpeed?.52:1,w=i.elevator*t.stats.pitchRate*S*b*C,G=-i.aileron*t.stats.rollRate*x*b,I=-i.rudder*t.stats.yawRate*$e.clamp(x,.6,1.05)*b,N=Math.abs(e.pitch)<.04?9.5:h?$e.lerp(9,4.4,u):11,k=Math.abs(e.roll)<.04?10.5:h?$e.lerp(10,5,u):12,R=Math.abs(e.yaw)<.04?9.5:h?$e.lerp(8.5,4.2,u):10;if(i.angVelPitch+=(w-i.angVelPitch)*(1-Math.exp(-N*a)),i.angVelRoll+=(G-i.angVelRoll)*(1-Math.exp(-k*a)),i.angVelYaw+=(I-i.angVelYaw)*(1-Math.exp(-R*a)),pc.set(i.angVelPitch*a,i.angVelYaw*a,i.angVelRoll*a,"YXZ"),fc.setFromEuler(pc),i.quat.multiply(fc).normalize(),io.copy(rh).applyQuaternion(i.quat).normalize(),hc.copy(y0).applyQuaternion(i.quat).normalize(),i.stalled=i.speed<t.stats.stallSpeed,i.stalled){const Se=-.35*(1-i.speed/Math.max(1,t.stats.stallSpeed))*a;pc.set(Se,0,0,"YXZ"),fc.setFromEuler(pc),i.quat.multiply(fc).normalize(),io.copy(rh).applyQuaternion(i.quat).normalize()}const T=t.stats.thrustAccel*(.18+.82*i.throttle)*(i.afterburner?t.stats.abMultiplier:1),U=t.stats.cruiseSpeed*1.04,Y=t.stats.maxSpeed,j=i.afterburner?Y:U,ae=t.stats.thrustAccel*(i.afterburner?t.stats.abMultiplier:1)/(j*j)*i.speed*i.speed,de=Math.abs(i.elevator)+Math.abs(i.rudder)*.4,W=Math.max(0,Math.abs(i.gForce)-1.2),X=(W*W*.72+de*14)*(1.14-t.stats.energyRetention),$=e.airbrake?28+i.speed*.22:0,F=dc*-io.y,Q=T-ae-X-$+F;i.speed=$e.clamp(i.speed+Q*a,24,t.stats.maxSpeed*1.15);const pe=_0.copy(io).multiplyScalar(i.speed);i.stalled&&(pe.y-=(t.stats.stallSpeed-i.speed)*.45);const ee=$e.clamp(6.8*a,.08,.85);if(i.vel.lerp(pe,ee),i.pos.addScaledVector(i.vel,a),i.pos.y>2600&&(i.pos.y=2600,i.vel.y>0&&(i.vel.y=0)),i.vel.lengthSq()>1){const Se=_0.copy(i.vel).normalize(),Ie=$e.clamp(io.dot(Se),-1,1);i.aoaDeg=$e.radToDeg(Math.acos(Ie))}else i.aoaDeg=0;x0.copy(i.vel).sub(i.prevVel).divideScalar(a).addScaledVector(PT,-dc);const ce=x0.dot(hc)/dc,ve=i.speed*i.angVelPitch/dc+hc.y,fe=$e.clamp(ce*.55+ve*.45,-5.5,11.5);if(i.gForce+=(fe-i.gForce)*Math.min(1,a*10),o&&Math.abs(i.gForce)>i.maxGPulled&&(i.maxGPulled=Math.abs(i.gForce)),i.gForce>4.6){const Se=(i.gForce-4.6)/4.2;i.posGLoad=Math.min(1,i.posGLoad+Se*a*.68)}else{const Se=i.gForce<3?.55:.25;i.posGLoad=Math.max(0,i.posGLoad-Se*a)}if(i.gForce<-1.7){const Se=(-1.7-i.gForce)/2.2;i.negGLoad=Math.min(1,i.negGLoad+Se*a*.95)}else i.negGLoad=Math.max(0,i.negGLoad-.75*a);i.greyout=$e.clamp((i.posGLoad-.12)/.52,0,1),i.blackout=$e.clamp((i.posGLoad-.58)/.42,0,1),i.redout=$e.clamp(i.negGLoad,0,1)}const mc=420;class IT{constructor(e){be(this,"instanced");be(this,"geometry");be(this,"material");be(this,"slots",[]);be(this,"cursor",0);be(this,"dummy",new Zt);be(this,"tmpColor",new gt);be(this,"zeroMatrix",new Nt().makeScale(0,0,0));this.scene=e,this.geometry=new vf(1,0),this.material=new Ji({color:16777215,transparent:!0,opacity:.85}),this.instanced=new rv(this.geometry,this.material,mc),this.instanced.instanceMatrix.setUsage(Z_),this.instanced.frustumCulled=!1;const t=new gt(1,1,1);for(let r=0;r<mc;r++)this.slots.push({active:!1,age:0,maxAge:1,pos:new V,vel:new V,startScale:1,endScale:.1,color:new gt(1,1,1),kind:"smoke"}),this.instanced.setMatrixAt(r,this.zeroMatrix),this.instanced.setColorAt(r,t);this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0),this.scene.add(this.instanced)}spawn(e,t,r,o,a,c,u){const h=this.slots[this.cursor];this.cursor=(this.cursor+1)%mc,h.active=!0,h.age=0,h.maxAge=o,h.pos.copy(t),h.vel.copy(r),h.startScale=a,h.endScale=c,h.color.setHex(u),h.kind=e}emitMissileSmoke(e){const t=new V((Math.random()-.5)*4,(Math.random()-.5)*4,(Math.random()-.5)*4);this.spawn("smoke",e,t,1.35,1.2,4.5,14213094)}emitVapor(e,t){const r=t.clone().multiplyScalar(.05);this.spawn("vapor",e,r,.55,.55,1.4,15923455)}emitFlares(e,t,r,o){for(let a=0;a<4;a++){const c=a%2===0?-1:1,u=t.clone().multiplyScalar(.35).addScaledVector(r,c*(22+Math.random()*14)).addScaledVector(o,-(14+Math.random()*12));this.spawn("flare",e,u,1.8,1.4,.3,16755243);const h=t.clone().multiplyScalar(.25).addScaledVector(r,-c*(16+Math.random()*14)).addScaledVector(o,(Math.random()-.5)*18);this.spawn("chaff",e,h,1.5,.65,.25,13167615)}}emitExplosion(e,t=!0){const r=t?28:10,o=t?95:42;for(let a=0;a<r;a++){const c=new V(Math.random()-.5,Math.random()-.4,Math.random()-.5).normalize().multiplyScalar((.3+Math.random()*.9)*o),u=a<r*.65,h=u?Math.random()>.4?16742178:16765517:3883080;this.spawn(u?"fire":"debris",e,c,t?.9+Math.random()*.9:.45+Math.random()*.3,t?u?4.2:1.6:1.8,t?u?13.5:.4:.2,h)}}update(e){let t=!1;for(let r=0;r<mc;r++){const o=this.slots[r];if(!o.active)continue;if(t=!0,o.age+=e,o.age>=o.maxAge){o.active=!1,this.instanced.setMatrixAt(r,this.zeroMatrix);continue}const a=o.age/o.maxAge;o.kind==="flare"||o.kind==="debris"?o.vel.y-=18*e:o.kind==="smoke"&&o.vel.multiplyScalar(1-1.5*e),o.pos.addScaledVector(o.vel,e);const c=o.startScale+(o.endScale-o.startScale)*a;this.dummy.position.copy(o.pos),this.dummy.scale.setScalar(Math.max(.05,c)),this.dummy.rotation.set(o.age*2.1,o.age*1.4,0),this.dummy.updateMatrix(),this.instanced.setMatrixAt(r,this.dummy.matrix);const u=o.kind==="flare"?Math.max(.2,1-a*.7):Math.max(.08,1-a*.88);this.tmpColor.copy(o.color).multiplyScalar(u),this.instanced.setColorAt(r,this.tmpColor)}t&&(this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0))}dispose(){this.scene.remove(this.instanced),this.geometry.dispose(),this.material.dispose()}}const gc=new V,ro=new V,so=new V,M0=new V,E0=new V;function vc(i,e,t,r){gc.copy(i).project(e);const o=gc.z<1,a=(gc.x*.5+.5)*t,c=(-gc.y*.5+.5)*r;return{x:a,y:c,inFront:o}}function NT(i,e,t,r){i.clearRect(0,0,e,t);const{player:o,camera:a,cameraMode:c}=r;if(!o.alive)return;const u=e*.5,h=t*.5,f="#46ff9f",p="#56d8ff",v="#ff5464",g="#ffc252";ro.set(0,0,-1).applyQuaternion(o.physics.quat),so.set(1,0,0).applyQuaternion(o.physics.quat);const y=Math.asin($e.clamp(ro.y,-1,1)),M=$e.radToDeg(y),E=Math.atan2(so.y,Math.sqrt(so.x*so.x+so.z*so.z));let S=$e.radToDeg(Math.atan2(ro.x,-ro.z));S<0&&(S+=360),i.save(),i.strokeStyle=f,i.fillStyle=f,i.lineWidth=1.6,i.font='600 12px "JetBrains Mono", Consolas, monospace';const x=e<720,b=c==="cockpit"?5.2:3.8;i.save(),i.beginPath();const C=x?150:210,w=x?130:175;i.rect(u-C,h-w,C*2,w*2),i.clip(),i.translate(u,h),i.rotate(E);const G=c==="cockpit"?10:15;for(let X=-60;X<=60;X+=G){const $=(M-X)*b;if(!(Math.abs($)>w+20)){if(i.beginPath(),X===0)i.globalAlpha=c==="cockpit"?.85:.45,i.moveTo(-125,$),i.lineTo(-32,$),i.moveTo(32,$),i.lineTo(125,$);else{i.globalAlpha=c==="cockpit"?.68:.3,X<0&&i.setLineDash([5,4]);const F=c==="cockpit"?58:42;i.moveTo(-F,$),i.lineTo(-22,$),i.lineTo(-22,$+(X>0?7:-7)),i.moveTo(F,$),i.lineTo(22,$),i.lineTo(22,$+(X>0?7:-7)),i.stroke(),i.setLineDash([]),c==="cockpit"&&(i.font="600 10px monospace",i.fillText(`${X}`,-F-24,$+4),i.fillText(`${X}`,F+6,$+4));continue}i.stroke()}}if(i.restore(),i.globalAlpha=.94,i.beginPath(),i.moveTo(u-15,h),i.lineTo(u-5,h),i.lineTo(u,h+5),i.lineTo(u+5,h),i.lineTo(u+15,h),i.stroke(),i.beginPath(),i.arc(u,h,2,0,Math.PI*2),i.fill(),r.mouseAim.active){const{screenX:X,screenY:$,inDeadzone:F,keyboardOverride:Q,deadzonePx:pe}=r.mouseAim,ee=Q?g:p;i.save(),i.strokeStyle=f,i.globalAlpha=.22,i.setLineDash([4,4]),i.beginPath(),i.arc(u,h,pe,0,Math.PI*2),i.stroke(),i.restore(),F||(i.save(),i.strokeStyle=ee,i.globalAlpha=Q?.35:.55,i.setLineDash([5,5]),i.beginPath(),i.moveTo(u,h),i.lineTo(X,$),i.stroke(),i.restore()),i.save(),i.strokeStyle=ee,i.fillStyle=ee,i.lineWidth=1.8,i.globalAlpha=Q?.72:.95,i.beginPath(),i.arc(X,$,16,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(X-22,$),i.lineTo(X-16,$),i.moveTo(X+16,$),i.lineTo(X+22,$),i.moveTo(X,$-22),i.lineTo(X,$-16),i.moveTo(X,$+16),i.lineTo(X,$+22),i.stroke(),i.beginPath(),i.arc(X,$,2.2,0,Math.PI*2),i.fill(),Q&&(i.font="700 10px monospace",i.fillText("KEY OVERRIDE",X-36,$-25)),i.restore()}if(o.physics.vel.lengthSq()>4){M0.copy(o.physics.pos).addScaledVector(o.physics.vel,12);const X=vc(M0,a,e,t);X.inFront&&(i.strokeStyle=f,i.beginPath(),i.arc(X.x,X.y,8,0,Math.PI*2),i.moveTo(X.x-16,X.y),i.lineTo(X.x-8,X.y),i.moveTo(X.x+8,X.y),i.lineTo(X.x+16,X.y),i.moveTo(X.x,X.y-8),i.lineTo(X.x,X.y-14),i.stroke())}const I=$e.degToRad(o.spec.stats.lockConeDeg),N=$e.degToRad(a.fov),k=Math.tan(I)/Math.tan(N*.5)*(t*.5);i.save(),i.strokeStyle=r.targetLocked?v:f,i.globalAlpha=r.targetLocked?.45:.22,i.setLineDash([6,8]),i.beginPath(),i.arc(u,h,Math.min(k,Math.min(e,t)*.44),0,Math.PI*2),i.stroke(),i.restore();const R=x?115:195;i.fillStyle="rgba(6, 18, 16, 0.35)",i.strokeStyle=f,i.globalAlpha=.85,i.fillRect(u-R-66,h-16,62,28),i.strokeRect(u-R-66,h-16,62,28),i.fillStyle=f,i.font="700 13px monospace",i.fillText(`${Math.round(r.speedKts)}`,u-R-58,h+3),i.font="600 10px monospace",i.fillText("KTS",u-R-26,h+3);const T=o.physics.gForce>=0?"+":"";i.fillStyle=o.physics.gForce>6.5||o.physics.gForce<-1.8?v:f,i.font="700 12px monospace",i.fillText(`G ${T}${o.physics.gForce.toFixed(1)}`,u-R-64,h+34),i.fillStyle=f,i.font="600 10px monospace",i.fillText(`AOA ${o.physics.aoaDeg.toFixed(0)}°`,u-R-64,h+50),i.fillStyle="rgba(6, 18, 16, 0.35)",i.fillRect(u+R+4,h-16,68,28),i.strokeRect(u+R+4,h-16,68,28),i.fillStyle=f,i.font="700 13px monospace",i.fillText(`${Math.round(r.altFt)}`,u+R+10,h+3),i.font="600 10px monospace",i.fillText("FT",u+R+53,h+3),i.fillStyle=r.aglFt<320?g:f,i.fillText(`AGL ${Math.max(0,Math.round(r.aglFt))}`,u+R+8,h+34);const U=x?52:66;i.fillStyle="rgba(6, 18, 16, 0.45)",i.fillRect(u-32,U,64,22),i.strokeRect(u-32,U,64,22),i.fillStyle=f,i.font="700 12px monospace",i.textAlign="center",i.fillText(`HDG ${Math.round(S).toString().padStart(3,"0")}`,u,U+15),i.textAlign="left";for(const X of r.agents){if(!X.alive||X.isPlayer)continue;const $=X.team==="enemy",F=X.id===r.selectedTargetId,Q=X.physics.pos.distanceTo(o.physics.pos),pe=vc(X.physics.pos,a,e,t);if(pe.inFront&&pe.x>=24&&pe.x<=e-24&&pe.y>=24&&pe.y<=t-24){const ce=$?F&&r.targetLocked?v:F?g:"#ff6d7a":p;if(i.strokeStyle=ce,i.fillStyle=ce,$){const ve=F?15:10;if(i.lineWidth=F?2.2:1.4,i.strokeRect(pe.x-ve,pe.y-ve,ve*2,ve*2),F&&(r.targetAcquiring&&!r.targetLocked&&(i.beginPath(),i.arc(pe.x,pe.y,ve+8,-Math.PI/2,-Math.PI/2+Math.PI*2*r.lockProgress),i.stroke()),r.targetLocked&&(i.beginPath(),i.moveTo(pe.x,pe.y-23),i.lineTo(pe.x+23,pe.y),i.lineTo(pe.x,pe.y+23),i.lineTo(pe.x-23,pe.y),i.closePath(),i.stroke()),Q<1150)){const He=Q/950;E0.copy(X.physics.pos).addScaledVector(X.physics.vel,He);const ct=vc(E0,a,e,t);ct.inFront&&(i.strokeStyle="#ffec6e",i.lineWidth=1.6,i.beginPath(),i.arc(ct.x,ct.y,10,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(pe.x,pe.y),i.lineTo(ct.x,ct.y),i.globalAlpha=.45,i.stroke(),i.globalAlpha=.9)}const fe=r.enemyHpBarTimers.get(X.id)??0;if(fe>0){const Ie=Math.min(1,fe/.45),He=Math.max(0,X.hp/X.maxHp),ct=44,_e=5,Te=pe.x-ct*.5,z=pe.y+ve+6;i.save(),i.globalAlpha=Ie,i.fillStyle="rgba(5, 10, 16, 0.82)",i.fillRect(Te-1,z-1,ct+2,_e+2),i.fillStyle=He>.5?"#3ef29c":He>.3?"#ffb84d":"#ff3b4e",i.fillRect(Te,z,ct*He,_e),i.strokeStyle="rgba(255,255,255,0.4)",i.lineWidth=1,i.strokeRect(Te-1,z-1,ct+2,_e+2),i.restore()}i.font="600 10px monospace",i.fillText(`${X.spec.name} ${Math.round(Q)}m`,pe.x-24,pe.y-ve-6);const Se=fe>0?ve+24:ve+16;F&&r.targetMasked?(i.fillStyle=g,i.fillText("TERRAIN MASKED",pe.x-36,pe.y+Se)):F&&r.targetLocked&&(i.fillStyle=v,i.fillText("LOCKED",pe.x-18,pe.y+Se))}else i.lineWidth=1.5,i.beginPath(),i.arc(pe.x,pe.y,9,0,Math.PI*2),i.stroke(),i.font="600 10px monospace",i.fillText(`${X.callsign} ${Math.round(Q)}m`,pe.x-24,pe.y-13)}else if($&&(F||Q<11e3)){const ce=(pe.inFront?pe.x:e-pe.x)-u,ve=(pe.inFront?pe.y:t-pe.y)-h,fe=Math.atan2(ve,ce),Se=Math.min(e,t)*.39,Ie=u+Math.cos(fe)*Se,He=h+Math.sin(fe)*Se;i.save(),i.translate(Ie,He),i.rotate(fe),i.fillStyle=F?g:"#ff6d7a",i.beginPath(),i.moveTo(10,0),i.lineTo(-6,-6),i.lineTo(-3,0),i.lineTo(-6,6),i.closePath(),i.fill(),i.restore()}}for(const X of r.floatingDamages){const $=vc(X.worldPos,a,e,t);if(!$.inFront)continue;const F=Math.min(1,X.age/X.maxAge),Q=1-F*F,pe=$.y-16-F*42;i.save(),i.globalAlpha=Q,i.font=X.critical?'900 16px "JetBrains Mono", Consolas, monospace':'800 13px "JetBrains Mono", Consolas, monospace',i.textAlign="center";const ee=`-${X.damage}`;i.lineWidth=3,i.strokeStyle="rgba(0, 0, 0, 0.85)",i.strokeText(ee,$.x,pe),i.fillStyle=X.critical?"#ff3b4e":"#fff394",i.fillText(ee,$.x,pe),i.restore()}if(r.hitMarker.timer>0){const X=Math.min(1,r.hitMarker.timer/(r.hitMarker.maxTimer*.55)),$=r.hitMarker.critical,F=$?7:6,Q=$?21:16;i.save(),i.globalAlpha=X,i.strokeStyle=$?"#ff334b":"#fff5b0",i.lineWidth=$?2.8:2.1,i.beginPath(),i.moveTo(u-Q,h-Q),i.lineTo(u-F,h-F),i.moveTo(u+F,h-F),i.lineTo(u+Q,h-Q),i.moveTo(u-Q,h+Q),i.lineTo(u-F,h+F),i.moveTo(u+F,h+F),i.lineTo(u+Q,h+Q),i.stroke(),i.restore()}if(r.hitNotice.timer>0){const X=Math.min(1,r.hitNotice.timer/.2);i.save(),i.globalAlpha=X,i.font='800 12px "JetBrains Mono", Consolas, monospace',i.textAlign="center",i.fillStyle=r.hitNotice.critical?"#ff4757":"#fff5b0",i.strokeStyle="rgba(0,0,0,0.85)",i.lineWidth=3;const $=r.hitNotice.critical?"HIT · CRIT":"HIT";i.strokeText($,u,h+34),i.fillText($,u,h+34),i.restore()}const Y=x?46:62,j=e-Y-(x?14:24),ne=Y+(x?54:62),he=7200;i.save(),i.fillStyle="rgba(4, 16, 22, 0.72)",i.strokeStyle="rgba(70, 255, 159, 0.65)",i.lineWidth=1.5,i.beginPath(),i.arc(j,ne,Y,0,Math.PI*2),i.fill(),i.stroke(),i.strokeStyle="rgba(70, 255, 159, 0.22)",i.beginPath(),i.arc(j,ne,Y*.5,0,Math.PI*2),i.moveTo(j,ne),i.lineTo(j-Y*.55,ne-Y*.83),i.moveTo(j,ne),i.lineTo(j+Y*.55,ne-Y*.83),i.stroke(),i.strokeStyle="rgba(70, 255, 159, 0.45)",i.beginPath(),i.moveTo(j,ne),i.lineTo(j+Math.cos(r.radarSweepAngle)*Y,ne+Math.sin(r.radarSweepAngle)*Y),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.moveTo(j,ne-5),i.lineTo(j+4,ne+4),i.lineTo(j-4,ne+4),i.closePath(),i.fill();const ae=Math.atan2(ro.x,-ro.z),de=Math.cos(-ae),W=Math.sin(-ae);for(const X of r.agents){if(!X.alive||X.isPlayer)continue;const $=X.physics.pos.x-o.physics.pos.x,F=X.physics.pos.z-o.physics.pos.z,Q=$*de-F*W,pe=$*W+F*de,ee=Y/he;let ce=Q*ee,ve=pe*ee;const fe=Math.hypot(ce,ve);fe>Y-4&&(ce=ce/fe*(Y-4),ve=ve/fe*(Y-4)),i.fillStyle=X.team==="ally"?p:X.id===r.selectedTargetId?"#ffeb55":v,i.beginPath(),i.arc(j+ce,ne+ve,X.id===r.selectedTargetId?4:3,0,Math.PI*2),i.fill()}for(const X of r.missiles){if(!X.active||X.shooterTeam==="ally")continue;const $=X.pos.x-o.physics.pos.x,F=X.pos.z-o.physics.pos.z,Q=$*de-F*W,pe=$*W+F*de,ee=Y/he,ce=Q*ee,ve=pe*ee;Math.hypot(ce,ve)<=Y-2&&(i.fillStyle="#ff3344",i.fillRect(j+ce-2,ne+ve-2,4,4))}i.restore(),i.restore()}const UT=["VIPER-1","VIPER-2","VIPER-3","VIPER-4","VIPER-5","VIPER-6","VIPER-7","VIPER-8","VIPER-9","VIPER-10","VIPER-11","VIPER-12"],FT=["BANDIT-1","BANDIT-2","BANDIT-3","BANDIT-4","BANDIT-5","BANDIT-6","BANDIT-7","BANDIT-8","BANDIT-9","BANDIT-10","BANDIT-11","BANDIT-12"];class kT{constructor(e,t,r,o,a){be(this,"renderer");be(this,"scene");be(this,"camera");be(this,"terrainBundle");be(this,"effects");be(this,"audio");be(this,"input");be(this,"jets",[]);be(this,"playerJet");be(this,"cockpitGroup");be(this,"missiles",[]);be(this,"bullets",[]);be(this,"missileGeo");be(this,"missileMatAlly");be(this,"missileMatEnemy");be(this,"bulletGeo");be(this,"bulletMatAlly");be(this,"bulletMatEnemy");be(this,"cameraMode","chase");be(this,"wingmanOrder","engage");be(this,"selectedTargetId",null);be(this,"lockProgress",0);be(this,"targetLocked",!1);be(this,"targetMasked",!1);be(this,"kills",0);be(this,"matchStatus","playing");be(this,"deathReason",null);be(this,"paused",!1);be(this,"elapsedTime",0);be(this,"radarSweepAngle",0);be(this,"radioLog",[]);be(this,"radioCounter",1);be(this,"missileCounter",1);be(this,"missileRechargeSec",12);be(this,"flareRechargeSec",6.5);be(this,"missileRechargeTimer",0);be(this,"flareRechargeTimer",0);be(this,"hitMarkerTimer",0);be(this,"hitMarkerCritical",!1);be(this,"hitNoticeTimer",0);be(this,"hitNoticeCritical",!1);be(this,"enemyHpBarTimers",new Map);be(this,"floatingDamages",[]);be(this,"killFeed",[]);be(this,"killFeedCounter",1);be(this,"destroyedBanner",null);be(this,"camSmoothPos",new V);be(this,"camSmoothLook",new V);be(this,"headLagOffset",new V);be(this,"rafId",0);be(this,"lastTime",0);be(this,"lastHudPush",0);be(this,"hudCtx",null);be(this,"disposed",!1);be(this,"handleResize",()=>{const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),this.hudCanvas.width=e,this.hudCanvas.height=t,this.hudCanvas.style.width=`${e}px`,this.hudCanvas.style.height=`${t}px`});be(this,"loop",e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min((e-this.lastTime)/1e3,.05);if(this.lastTime=e,this.paused||this.stepSimulation(t),this.updateCamera(t),this.renderer.render(this.scene,this.camera),this.hudCtx){const r=this.playerJet.agent.physics,o=Jh(r.pos.x,r.pos.z,this.config.mapId);NT(this.hudCtx,window.innerWidth,window.innerHeight,{player:this.playerJet.agent,agents:this.jets.map(a=>a.agent),missiles:this.missiles,camera:this.camera,cameraMode:this.cameraMode,selectedTargetId:this.selectedTargetId,targetLocked:this.targetLocked,targetAcquiring:this.lockProgress>.05,lockProgress:this.lockProgress,targetMasked:this.targetMasked,speedKts:r.speed*2.15,altFt:r.pos.y*16,aglFt:Math.max(0,(r.pos.y-o)*16),radarSweepAngle:this.radarSweepAngle,mouseAim:this.input.getMouseAimVisualState(),hitMarker:{timer:this.hitMarkerTimer,maxTimer:.16,critical:this.hitMarkerCritical},hitNotice:{timer:this.hitNoticeTimer,maxTimer:.48,critical:this.hitNoticeCritical},enemyHpBarTimers:this.enemyHpBarTimers,floatingDamages:this.floatingDamages})}e-this.lastHudPush>100&&(this.lastHudPush=e,this.pushTelemetryNow())});this.hudCanvas=t,this.config=r,this.onTelemetry=o,this.onTogglePauseRequest=a,this.renderer=new nv({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.hudCtx=this.hudCanvas.getContext("2d"),this.scene=new iv,this.camera=new Xn(66,window.innerWidth/window.innerHeight,.4,22e3),this.terrainBundle=AT(r.mapId,this.scene),this.effects=new IT(this.scene),this.audio=new RT,this.audio.setEnabled(r.soundEnabled),this.missileGeo=new hs(.22,.22,3.2,6),this.missileGeo.rotateX(Math.PI/2),this.missileMatAlly=new Ji({color:9304063}),this.missileMatEnemy=new Ji({color:16739194}),this.bulletGeo=new Jt(.18,.18,4.5),this.bulletMatAlly=new Ji({color:16771189}),this.bulletMatEnemy=new Ji({color:16747602});const c=Tc[r.playerAircraft];this.cockpitGroup=fT(c),this.cockpitGroup.visible=!1,this.scene.add(this.cockpitGroup),this.input=new yT(e,{onToggleCamera:()=>this.toggleCamera(),onWingmanOrder:u=>this.setWingmanOrder(u),onFireMissile:()=>this.firePlayerMissile(),onDeployFlare:()=>this.deployPlayerFlare(),onCycleTarget:()=>this.cycleTarget(),onTogglePause:()=>this.onTogglePauseRequest()},r.invertPitch,r.mouseSensitivity,r.keyboardSmoothness,r.autoLevelAssist),this.spawnSquadrons(),this.setupInitialCamera(),this.pushRadio("AWACS","전 구역 레이더 가동. 교전을 허가한다.","info"),this.config.allyCount>1&&(Math.max(0,Math.min(this.config.allyCount-1,this.config.playerSlot-1))===0?this.pushRadio("VIPER-2","편대기 합류 완료. 명령을 대기 중이다.","info"):this.pushRadio("VIPER-1",`${this.playerJet.agent.callsign}, 대형 합류 확인. 교전 구역으로 진입한다.`,"info")),window.addEventListener("resize",this.handleResize),this.handleResize(),this.lastTime=performance.now(),this.loop(this.lastTime)}spawnSquadrons(){const t=_f[this.config.mapId].spawnAltitude,r=(h,f,p,v,g,y,M,E)=>{const S=Tc[g],x=yv(S),b=vi(y.x,y.z,this.config.mapId);y.y=Math.max(y.y,b+190);const C=new Nr().setFromAxisAngle(new V(0,1,0),M),w=new V(0,0,-1).applyQuaternion(C),G=S.stats.cruiseSpeed*.92,I=w.multiplyScalar(G);return x.root.position.copy(y),x.root.quaternion.copy(C),this.scene.add(x.root),{agent:{id:h,callsign:f,team:p,isPlayer:v,spec:S,physics:{pos:y.clone(),quat:C,vel:I.clone(),prevVel:I.clone(),speed:G,throttle:.72,afterburner:!1,abFuel:100,abOverheated:!1,abRegenDelay:0,gForce:1,maxGPulled:1,posGLoad:0,negGLoad:0,greyout:0,blackout:0,redout:0,stalled:!1,aoaDeg:0,elevator:0,aileron:0,rudder:0,angVelPitch:0,angVelRoll:0,angVelYaw:0},hp:S.stats.maxHp,maxHp:S.stats.maxHp,alive:!0,missiles:S.stats.missileCapacity,flares:S.stats.flares,cannonAmmo:S.stats.cannonAmmo,missileCooldown:p==="enemy"?4.5+E*1.3:0,cannonCooldown:0,flareCooldown:0,targetId:null,stateLabel:v?"편대장":"편대 비행",formationIndex:E,cannonBurstRemaining:0,cannonBurstCooldown:p==="enemy"?1.5:0,aimErrorOffset:new V,aimErrorTimer:0},visuals:x}},o=mv(this.config.allyCount,this.config.allyFormation),a=Math.max(0,Math.min(o.length-1,this.config.playerSlot-1));for(let h=0;h<o.length;h++){const f=o[h],p=h===a,v=UT[h]??`VIPER-${h+1}`,g=new V(f.x,t+f.yOff,f.z),y=r(p?"player":`ally_${h+1}`,v,"ally",p,p?this.config.playerAircraft:this.config.wingmanAircraft,g,f.headingRad,h);p?(y.agent.stateLabel=h===0?"편대장":`윙맨 #${h+1}`,this.playerJet=y):y.agent.stateLabel=h===0?"AI 편대장":"자유 교전",this.jets.push(y)}const c=this.config.enemyAircraft==="mixed"?po.filter(h=>h.faction==="RU").concat(po.slice(0,2)):[Tc[this.config.enemyAircraft]],u=gv(this.config.enemyCount,this.config.enemyFormation);for(let h=0;h<u.length;h++){const f=c[h%c.length],p=u[h],v=new V(p.x,t+p.yOff,p.z);this.jets.push(r(`enemy_${h+1}`,FT[h]??`BANDIT-${h+1}`,"enemy",!1,f.id,v,p.headingRad,h))}this.cycleTarget()}setupInitialCamera(){const e=this.playerJet.agent.physics,t=new V(0,5.5,22).applyQuaternion(e.quat);this.camSmoothPos.copy(e.pos).add(t);const r=new V(0,1.5,-24).applyQuaternion(e.quat);this.camSmoothLook.copy(e.pos).add(r),this.camera.position.copy(this.camSmoothPos),this.camera.lookAt(this.camSmoothLook)}unlockAudio(){this.audio.unlock()}updateConfig(e){this.config={...this.config,...e},e.invertPitch!==void 0&&this.input.setInvertPitch(e.invertPitch),e.mouseSensitivity!==void 0&&this.input.setMouseSensitivity(e.mouseSensitivity),e.keyboardSmoothness!==void 0&&this.input.setKeyboardSmoothness(e.keyboardSmoothness),e.autoLevelAssist!==void 0&&this.input.setAutoLevelAssist(e.autoLevelAssist),e.soundEnabled!==void 0&&this.audio.setEnabled(e.soundEnabled)}setPaused(e){this.paused=e,this.input.setPaused(e),e?this.audio.updateEngine(0,!1,!0):this.input.resetMouseCenter()}toggleCamera(){this.cameraMode=this.cameraMode==="chase"?"cockpit":"chase",this.playerJet.visuals.root.visible=this.cameraMode==="chase",this.cockpitGroup.visible=this.cameraMode==="cockpit",this.pushTelemetryNow()}setWingmanOrder(e){this.wingmanOrder=e;const t=e==="cover"?"편대 집결 및 엄호 태세 전환!":e==="engage"?"전 편대기 자유 교전 개시!":"내 현재 표적에 화력 집중하라!";this.pushRadio("VIPER-1",t,"order");const r=this.jets.find(o=>o.agent.alive&&o.agent.team==="ally"&&!o.agent.isPlayer);if(r){const o=e==="cover"?"라저, 편대장 주변을 엄호한다.":e==="engage"?"라저, 폭스 투 준비! 자유 교전 들어간다.":"라저, 지정된 표적을 집중 추격한다.";this.pushRadio(r.agent.callsign,o,"info")}this.pushTelemetryNow()}cycleTarget(){const e=this.jets.filter(o=>o.agent.alive&&o.agent.team==="enemy");if(e.length===0){this.selectedTargetId=null;return}e.sort((o,a)=>o.agent.physics.pos.distanceToSquared(this.playerJet.agent.physics.pos)-a.agent.physics.pos.distanceToSquared(this.playerJet.agent.physics.pos));const t=e.findIndex(o=>o.agent.id===this.selectedTargetId),r=e[(t+1)%e.length];this.selectedTargetId=r.agent.id,this.lockProgress=0,this.targetLocked=!1}firePlayerMissile(){if(this.paused||this.matchStatus!=="playing")return;this.audio.unlock();const e=this.playerJet.agent;if(!e.alive||e.missiles<=0||e.missileCooldown>0||!this.selectedTargetId)return;const t=this.jets.find(r=>r.agent.id===this.selectedTargetId&&r.agent.alive);t&&(this.spawnMissile(this.playerJet,t),this.audio.playMissileLaunch(),this.targetLocked||this.pushRadio("VIPER-1","비유도 탄도 발사! (락온 미완)","warning"))}deployPlayerFlare(){if(this.paused||this.matchStatus!=="playing")return;this.audio.unlock();const e=this.playerJet.agent;!e.alive||e.flares<=0||e.flareCooldown>0||(this.triggerFlare(this.playerJet),this.audio.playFlare())}triggerFlare(e){const t=e.agent;t.flares-=1,t.flareCooldown=1.6;const r=new V(1,0,0).applyQuaternion(t.physics.quat),o=new V(0,1,0).applyQuaternion(t.physics.quat),a=e.visuals.tailOffset.clone().applyQuaternion(t.physics.quat).add(t.physics.pos);this.effects.emitFlares(a,t.physics.vel,r,o);for(const c of this.missiles)!c.active||c.targetId!==t.id||c.spoofed||c.pos.distanceTo(t.physics.pos)<620&&Math.random()<.84&&(c.spoofed=!0,c.vel.addScaledVector(r,(Math.random()>.5?1:-1)*160),c.vel.y-=95)}spawnMissile(e,t){const r=e.agent;r.missiles-=1,r.team==="enemy"?r.missileCooldown=this.config.difficulty==="rookie"?11.5:this.config.difficulty==="veteran"?8.5:6.5:r.missileCooldown=1.45;const o=new V(0,0,-1).applyQuaternion(r.physics.quat),a=new V(0,-1.6,0).applyQuaternion(r.physics.quat),c=r.physics.pos.clone().addScaledVector(o,5).add(a),u=new Ve(this.missileGeo,r.team==="ally"?this.missileMatAlly:this.missileMatEnemy);u.position.copy(c),u.quaternion.copy(r.physics.quat),this.scene.add(u);const h=r.team==="enemy"?135:260;this.missiles.push({id:this.missileCounter++,mesh:u,pos:c,vel:o.multiplyScalar(r.physics.speed+h),targetId:t.agent.id,shooterId:r.id,shooterTeam:r.team,age:0,maxAge:9.5,smokeTimer:0,spoofed:!1,active:!0})}fireCannonBurst(e){const t=e.agent;if(t.cannonAmmo<=0||t.cannonCooldown>0)return;t.cannonAmmo-=1,t.cannonCooldown=t.team==="enemy"?.095:.065;const r=new V(0,0,-1).applyQuaternion(t.physics.quat);let o=.016;if(t.team==="enemy"){const f=this.config.difficulty==="rookie"?.062:this.config.difficulty==="veteran"?.048:.036,p=Math.max(0,Math.abs(t.physics.gForce)-1.5)*.012+(Math.abs(t.physics.angVelRoll)+Math.abs(t.physics.angVelPitch))*.026;o=f+p}const a=new V((Math.random()-.5)*o,(Math.random()-.5)*o,(Math.random()-.5)*o),c=r.clone().add(a).normalize(),u=t.physics.pos.clone().addScaledVector(r,6.2),h=new Ve(this.bulletGeo,t.team==="ally"?this.bulletMatAlly:this.bulletMatEnemy);h.position.copy(u),h.quaternion.setFromUnitVectors(new V(0,0,-1),c),this.scene.add(h),this.bullets.push({mesh:h,pos:u,vel:c.multiplyScalar(950).addScaledVector(t.physics.vel,.35),shooterId:t.id,shooterTeam:t.team,age:0,active:!0}),t.isPlayer&&this.audio.playCannon()}pushRadio(e,t,r){this.radioLog.push({id:this.radioCounter++,sender:e,text:t,tone:r,timestamp:this.elapsedTime}),this.radioLog.length>5&&this.radioLog.shift()}registerPlayerHit(e,t,r,o){const a=r||e.agent.hp<=e.agent.maxHp*.3;this.hitMarkerTimer=.16,this.hitMarkerCritical=a,this.hitNoticeTimer=.48,this.hitNoticeCritical=a,this.enemyHpBarTimers.set(e.agent.id,2.8),this.floatingDamages.push({worldPos:o.clone(),damage:t,critical:a,age:0,maxAge:1}),this.floatingDamages.length>24&&this.floatingDamages.shift(),this.audio.playHitMarker(a)}destroyJet(e,t,r,o="CRASH"){var f;if(!e.agent.alive)return;e.agent.alive=!1,e.agent.hp=0,e.agent.stateLabel="격추됨",e.visuals.root.visible=!1,this.effects.emitExplosion(e.agent.physics.pos,!0),this.audio.playExplosion();const a=(f=this.jets.find(p=>p.agent.id===r))==null?void 0:f.agent,c=r==="player"?"PLAYER":a?a.callsign:"TERRAIN",u=r==="player"||(a==null?void 0:a.team)==="ally"?"ally":(a==null?void 0:a.team)==="enemy"?"enemy":"neutral";for(this.killFeed.push({id:this.killFeedCounter++,killerLabel:c,killerTeam:u,victimName:`${e.agent.callsign} (${e.agent.spec.name})`,weapon:o,remainingSec:5});this.killFeed.length>4;)this.killFeed.shift();r==="player"&&e.agent.team==="enemy"?(this.kills+=1,this.destroyedBanner={targetName:`${e.agent.callsign} · ${e.agent.spec.name}`,weapon:o,remainingSec:1.75},this.audio.playKillConfirm(),this.pushRadio("VIPER-1",`${e.agent.callsign} 스플래시! 적기 격추 확인!`,"kill")):e.agent.team==="enemy"?this.pushRadio((a==null?void 0:a.callsign)??"AWACS",`${e.agent.callsign} 격추! (${t})`,"kill"):e.agent.isPlayer?(this.deathReason=t,this.matchStatus="defeat",this.pushRadio("AWACS",`VIPER-1 손실! 임무 실패 (${t})`,"warning")):this.pushRadio("AWACS",`아군 ${e.agent.callsign} 피격 추락!`,"warning"),this.selectedTargetId===e.agent.id&&(this.selectedTargetId=null,this.cycleTarget()),this.jets.filter(p=>p.agent.alive&&p.agent.team==="enemy").length===0&&this.matchStatus==="playing"&&(this.matchStatus="victory",this.pushRadio("AWACS","전 적기 소탕 완료! 제공권 장악을 축하한다!","kill")),this.pushTelemetryNow()}stepSimulation(e){this.matchStatus==="playing"&&(this.elapsedTime+=e),this.radarSweepAngle=(this.radarSweepAngle+e*2.6)%(Math.PI*2),this.hitMarkerTimer=Math.max(0,this.hitMarkerTimer-e),this.hitNoticeTimer=Math.max(0,this.hitNoticeTimer-e);for(const[r,o]of this.enemyHpBarTimers.entries()){const a=o-e;a<=0?this.enemyHpBarTimers.delete(r):this.enemyHpBarTimers.set(r,a)}for(let r=this.floatingDamages.length-1;r>=0;r--)this.floatingDamages[r].age+=e,this.floatingDamages[r].age>=this.floatingDamages[r].maxAge&&this.floatingDamages.splice(r,1);for(let r=this.killFeed.length-1;r>=0;r--)this.killFeed[r].remainingSec-=e,this.killFeed[r].remainingSec<=0&&this.killFeed.splice(r,1);this.destroyedBanner&&(this.destroyedBanner.remainingSec-=e,this.destroyedBanner.remainingSec<=0&&(this.destroyedBanner=null));const t=this.jets.map(r=>r.agent);for(const r of this.jets){const o=r.agent;if(!o.alive)continue;o.missileCooldown=Math.max(0,o.missileCooldown-e),o.cannonCooldown=Math.max(0,o.cannonCooldown-e),o.flareCooldown=Math.max(0,o.flareCooldown-e);let a=null;for(const h of this.missiles){if(!h.active||h.targetId!==o.id||h.spoofed)continue;const f=h.pos.distanceTo(o.physics.pos);(a===null||f<a)&&(a=f)}if(o.isPlayer){o.missiles<o.spec.stats.missileCapacity?(this.missileRechargeTimer+=e,this.missileRechargeTimer>=this.missileRechargeSec&&(this.missileRechargeTimer-=this.missileRechargeSec,o.missiles+=1)):this.missileRechargeTimer=0,o.flares<o.spec.stats.flares?(this.flareRechargeTimer+=e,this.flareRechargeTimer>=this.flareRechargeSec&&(this.flareRechargeTimer-=this.flareRechargeSec,o.flares+=1)):this.flareRechargeTimer=0;const h=this.input.sampleFlightControls(e,o.physics.quat);S0(o.physics,h,o.spec,e,!0),this.input.isGunPressed()&&this.fireCannonBurst(r);const f=Math.hypot(o.physics.pos.x,o.physics.pos.z);if(f>7750){const p=7750/f;o.physics.pos.x*=p,o.physics.pos.z*=p}this.audio.updateEngine(o.physics.throttle,o.physics.afterburner,!1),a!==null&&a<1800&&this.audio.playRwrWarning()}else{const h=bT(o,t,this.playerJet.agent,this.wingmanOrder,this.selectedTargetId,a,this.config.difficulty,this.config.mapId,e);if(S0(o.physics,h.controls,o.spec,e,!1),h.fireCannon&&this.fireCannonBurst(r),h.fireMissile&&o.targetId){const f=this.jets.find(p=>p.agent.id===o.targetId&&p.agent.alive);f&&(this.spawnMissile(r,f),o.team==="ally"&&this.pushRadio(o.callsign,`폭스 쓰리! ${f.agent.callsign}에 미사일 발사!`,"info"))}h.deployFlare&&this.triggerFlare(r)}r.visuals.root.position.copy(o.physics.pos),r.visuals.root.quaternion.copy(o.physics.quat);const c=o.physics.afterburner?1.15+Math.random()*.45:.22+o.physics.throttle*.42;for(const h of r.visuals.afterburnerFlames)h.scale.set(o.physics.afterburner?1.1:.72,o.physics.afterburner?1.1:.72,c);if(Math.abs(o.physics.gForce)>3.6&&Math.random()<.75)for(const h of r.visuals.wingtipOffsets){const f=h.clone().applyQuaternion(o.physics.quat).add(o.physics.pos);this.effects.emitVapor(f,o.physics.vel)}const u=vi(o.physics.pos.x,o.physics.pos.z,this.config.mapId);o.physics.pos.y<=u+4.5&&this.destroyJet(r,"지형 충돌 추락",void 0,"CRASH")}this.updatePlayerLockOn(e);for(let r=this.missiles.length-1;r>=0;r--){const o=this.missiles[r];if(!o.active){this.missiles.splice(r,1);continue}o.age+=e,o.smokeTimer+=e,o.smokeTimer>=.045&&(o.smokeTimer=0,this.effects.emitMissileSmoke(o.pos));const a=this.jets.find(u=>u.agent.id===o.targetId&&u.agent.alive);if(a&&!o.spoofed&&o.age>.18){const u=Zh(o.pos,a.agent.physics.pos,this.config.mapId),h=Ac(a.agent.physics.pos,this.config.mapId);if(u&&!h){const f=a.agent.physics.pos.clone().sub(o.pos);if(f.length()<22){a.agent.hp-=58,this.effects.emitExplosion(o.pos,!1),this.audio.playExplosion(),o.shooterId==="player"&&a.agent.team==="enemy"&&this.registerPlayerHit(a,58,!0,o.pos),a.agent.hp<=0?this.destroyJet(a,"미사일 피격",o.shooterId,"MISSILE"):a.agent.isPlayer&&this.pushRadio("AWACS","VIPER-1 미사일 파편 피격! 회피 기동하라!","warning"),this.removeMissile(o);continue}const v=f.normalize(),g=o.shooterTeam==="enemy",y=g?415:540,M=g?1.45:2.75,E=Math.min(y,o.vel.length()+(g?95:140)*e),S=o.vel.clone().normalize(),x=S.angleTo(v);if(g&&o.age>1&&x>$e.degToRad(58))o.spoofed=!0;else if(x>1e-4){const b=Math.min(x,M*e),C=new V().crossVectors(S,v);C.lengthSq()>1e-8&&(C.normalize(),S.applyAxisAngle(C,b).normalize())}o.vel.copy(S).multiplyScalar(E)}}o.pos.addScaledVector(o.vel,e),o.mesh.position.copy(o.pos),o.vel.lengthSq()>1&&o.mesh.quaternion.setFromUnitVectors(new V(0,0,-1),o.vel.clone().normalize());const c=vi(o.pos.x,o.pos.z,this.config.mapId);(o.pos.y<=c+2||o.age>=o.maxAge)&&(o.pos.y<=c+2&&this.effects.emitExplosion(o.pos,!1),this.removeMissile(o))}for(let r=this.bullets.length-1;r>=0;r--){const o=this.bullets[r];if(!o.active){this.bullets.splice(r,1);continue}o.age+=e,o.pos.addScaledVector(o.vel,e),o.mesh.position.copy(o.pos);let a=!1;for(const u of this.jets)if(!(!u.agent.alive||u.agent.team===o.shooterTeam)&&u.agent.physics.pos.distanceToSquared(o.pos)<256){u.agent.hp-=12,this.effects.emitExplosion(o.pos,!1),o.shooterId==="player"&&u.agent.team==="enemy"&&this.registerPlayerHit(u,12,!1,o.pos),u.agent.hp<=0&&this.destroyJet(u,"기관포 피격",o.shooterId,"GUN"),a=!0;break}const c=vi(o.pos.x,o.pos.z,this.config.mapId);(a||o.age>1.85||o.pos.y<=c)&&(o.active=!1,this.scene.remove(o.mesh))}this.effects.update(e)}removeMissile(e){e.active=!1,this.scene.remove(e.mesh)}updatePlayerLockOn(e){this.targetMasked=!1;const t=this.playerJet.agent;if(!t.alive||!this.selectedTargetId){this.lockProgress=0,this.targetLocked=!1;return}const r=this.jets.find(v=>v.agent.id===this.selectedTargetId&&v.agent.alive);if(!r){this.lockProgress=0,this.targetLocked=!1;return}const o=r.agent.physics.pos.distanceTo(t.physics.pos),a=2500*r.agent.spec.stats.rcs,c=new V(0,0,-1).applyQuaternion(t.physics.quat),u=r.agent.physics.pos.clone().sub(t.physics.pos).normalize(),h=$e.radToDeg(Math.acos($e.clamp(c.dot(u),-1,1))),f=Zh(t.physics.pos,r.agent.physics.pos,this.config.mapId),p=Ac(r.agent.physics.pos,this.config.mapId);if(!f||p){this.targetMasked=!0,this.lockProgress=Math.max(0,this.lockProgress-e*2.2),this.targetLocked=!1;return}o<=a&&h<=t.spec.stats.lockConeDeg?(this.lockProgress=Math.min(1,this.lockProgress+e*1.15),this.targetLocked=this.lockProgress>=.99,this.audio.playLockTone(this.targetLocked)):(this.lockProgress=Math.max(0,this.lockProgress-e*.9),this.targetLocked=!1)}updateCamera(e){const t=this.playerJet.agent.physics,r=this.cameraMode==="cockpit"?72:t.afterburner?77:64+t.speed/this.playerJet.agent.spec.stats.maxSpeed*6;if(Math.abs(this.camera.fov-r)>.05&&(this.camera.fov+=(r-this.camera.fov)*Math.min(1,e*6),this.camera.updateProjectionMatrix()),this.cameraMode==="cockpit"&&this.playerJet.agent.alive){const o=$e.clamp(-t.gForce*.012,-.09,.06);this.headLagOffset.y+=(o-this.headLagOffset.y)*Math.min(1,e*8);const c=new V(0,.88+this.headLagOffset.y,-2.55).applyQuaternion(t.quat).add(t.pos);this.camera.position.copy(c),this.camera.quaternion.copy(t.quat),this.cockpitGroup.position.copy(c),this.cockpitGroup.quaternion.copy(t.quat)}else{const o=new V(0,4.8,19.5).applyQuaternion(t.quat),a=new V(0,1.4,-26).applyQuaternion(t.quat),c=t.pos.clone().add(o),u=t.pos.clone().add(a),h=vi(c.x,c.z,this.config.mapId);c.y<h+6&&(c.y=h+6);const f=Math.min(1,e*11);this.camSmoothPos.lerp(c,f),this.camSmoothLook.lerp(u,Math.min(1,e*14)),this.camera.position.copy(this.camSmoothPos),this.camera.up.set(0,1,0).applyQuaternion(t.quat).lerp(new V(0,1,0),.35).normalize(),this.camera.lookAt(this.camSmoothLook)}}pushTelemetryNow(){const e=this.playerJet.agent,t=Jh(e.physics.pos.x,e.physics.pos.z,this.config.mapId),r=Math.max(0,(e.physics.pos.y-t)*16),o=Ac(e.physics.pos,this.config.mapId),a=Math.hypot(e.physics.pos.x,e.physics.pos.z);let c=!1;for(const y of this.missiles)if(y.active&&y.targetId===e.id&&!y.spoofed){c=!0;break}const u=this.jets.find(y=>y.agent.id===this.selectedTargetId&&y.agent.alive),h=u?Math.round(u.agent.physics.pos.distanceTo(e.physics.pos)):null,f=this.jets.filter(y=>y.agent.team==="ally"),p=this.jets.filter(y=>y.agent.team==="enemy"),v=f.filter(y=>!y.agent.isPlayer).map(y=>({id:y.agent.id,callsign:y.agent.callsign,aircraftName:y.agent.spec.name,hp:Math.max(0,Math.round(y.agent.hp)),maxHp:y.agent.maxHp,alive:y.agent.alive,stateLabel:y.agent.stateLabel})),g=Math.round(e.physics.speed*2.15);this.onTelemetry({playerHp:Math.max(0,Math.round(e.hp)),playerMaxHp:e.maxHp,cannonAmmo:e.cannonAmmo,maxCannonAmmo:e.spec.stats.cannonAmmo,missiles:e.missiles,maxMissiles:e.spec.stats.missileCapacity,flares:e.flares,maxFlares:e.spec.stats.flares,throttle:e.physics.throttle,afterburner:e.physics.afterburner,abFuel:Math.round(e.physics.abFuel),abOverheated:e.physics.abOverheated,missileRechargeProgress:e.missiles<e.spec.stats.missileCapacity?Math.min(1,this.missileRechargeTimer/this.missileRechargeSec):0,flareRechargeProgress:e.flares<e.spec.stats.flares?Math.min(1,this.flareRechargeTimer/this.flareRechargeSec):0,speedKts:g,mach:Number((g/661).toFixed(2)),altFt:Math.round(e.physics.pos.y*16),aglFt:Math.round(r),gForce:Number(e.physics.gForce.toFixed(1)),maxGPulled:Number(e.physics.maxGPulled.toFixed(1)),greyout:e.physics.greyout,blackout:e.physics.blackout,redout:e.physics.redout,stalled:e.physics.stalled,pullUp:r<260&&e.physics.vel.y<-12,lowAltStealth:o,outOfBounds:a>_T,missileWarning:c,targetLocked:this.targetLocked,targetAcquiring:this.lockProgress>.05&&!this.targetLocked,lockProgress:this.lockProgress,targetMasked:this.targetMasked,lockedTargetName:u?`${u.agent.callsign} (${u.agent.spec.name})`:null,lockedTargetDist:h,cameraMode:this.cameraMode,wingmanOrder:this.wingmanOrder,alliesAlive:f.filter(y=>y.agent.alive).length,alliesTotal:f.length,enemiesAlive:p.filter(y=>y.agent.alive).length,enemiesTotal:p.length,kills:this.kills,wingmen:v,radioLog:[...this.radioLog],killFeed:this.killFeed.map(y=>({...y})),destroyedBanner:this.destroyedBanner?{...this.destroyedBanner}:null,elapsedTime:this.elapsedTime,matchStatus:this.matchStatus,deathReason:this.deathReason,mouseAimActive:this.input.getMouseAimVisualState().active,keyboardOverride:this.input.getMouseAimVisualState().keyboardOverride})}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.input.dispose(),this.audio.dispose(),this.effects.dispose(),this.terrainBundle.dispose(),this.missileGeo.dispose(),this.missileMatAlly.dispose(),this.missileMatEnemy.dispose(),this.bulletGeo.dispose(),this.bulletMatAlly.dispose(),this.bulletMatEnemy.dispose(),this.renderer.dispose()}}const OT=({config:i,paused:e,onEngineReady:t,onTelemetry:r,onTogglePauseRequest:o,telemetry:a})=>{const c=Wt.useRef(null),u=Wt.useRef(null),h=Wt.useRef(null);Wt.useEffect(()=>{const y=c.current,M=u.current;if(!y||!M)return;const E=new kT(y,M,i,r,o);return h.current=E,t(E),()=>{E.dispose(),h.current=null}},[]),Wt.useEffect(()=>{var y;(y=h.current)==null||y.updateConfig(i)},[i]),Wt.useEffect(()=>{var y;(y=h.current)==null||y.setPaused(e)},[e]);const f=i.gEffectIntensity,p=((a==null?void 0:a.greyout)??0)*f,v=((a==null?void 0:a.blackout)??0)*f,g=((a==null?void 0:a.redout)??0)*f;return B.jsxs(B.Fragment,{children:[B.jsx("canvas",{ref:c,onPointerDown:()=>{var y;return(y=h.current)==null?void 0:y.unlockAudio()},style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",touchAction:"none"}}),B.jsx("canvas",{ref:u,style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}}),p>.01&&B.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none",background:`radial-gradient(circle at center, rgba(110, 118, 126, ${p*.16}) ${Math.max(15,58-p*38)}%, rgba(36, 40, 46, ${p*.8}) 100%)`}}),v>.01&&B.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none",background:`radial-gradient(circle at center, rgba(0,0,0,${v*.65}) ${Math.max(5,42-v*36)}%, rgba(0,0,0,${Math.min(.96,v*1.05)}) 100%)`}}),g>.01&&B.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none",background:`radial-gradient(circle at center, rgba(180, 12, 24, 0) ${Math.max(22,64-g*34)}%, rgba(205, 16, 28, ${Math.min(.85,g*.88)}) 100%)`}})]})},zT=({paused:i,telemetry:e,config:t,onUpdateConfig:r,onResume:o,onRestart:a,onReturnHangar:c})=>{const u=e!==null&&e.matchStatus!=="playing";if(!i&&!u)return null;const h=(e==null?void 0:e.matchStatus)==="victory";return B.jsx("div",{style:{position:"absolute",inset:0,background:"rgba(4, 9, 16, 0.78)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:30},children:B.jsxs("div",{style:{width:"100%",maxWidth:430,background:"#0b1624",border:`1.5px solid ${u?h?"#3ef29c":"#ff4f5e":"rgba(76, 215, 255, 0.4)"}`,borderRadius:14,padding:22,display:"flex",flexDirection:"column",gap:14,boxShadow:"0 16px 48px rgba(0,0,0,0.65)"},children:[B.jsxs("div",{style:{textAlign:"center"},children:[B.jsx("div",{className:"hud-font",style:{fontSize:12,letterSpacing:1.8,color:u?h?"#3ef29c":"#ff5f6d":"#4cd7ff"},children:u?"MISSION DEBRIEFING":"FLIGHT PAUSED & OPTIONS"}),B.jsx("h2",{style:{margin:"6px 0 0",fontSize:22},children:u?h?"제공권 장악 성공 (VICTORY)":"임무 실패 (MISSION FAILED)":"일시정지 및 비행 옵션"}),u&&(e==null?void 0:e.deathReason)&&B.jsxs("div",{style:{fontSize:13,color:"#ff8590",marginTop:4},children:["원인: ",e.deathReason]})]}),e&&B.jsxs("div",{className:"hud-font",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,background:"rgba(4, 10, 18, 0.7)",borderRadius:9,padding:12,fontSize:12},children:[B.jsxs("div",{children:["격추 수: ",e.kills,"기"]}),B.jsxs("div",{children:["생존 아군: ",e.alliesAlive,"/",e.alliesTotal]}),B.jsxs("div",{children:["비행 시간: ",Math.round(e.elapsedTime),"초"]}),B.jsxs("div",{children:["최대 G-포스: ",e.maxGPulled,"G"]})]}),B.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10,fontSize:13,borderTop:"1px solid rgba(138, 162, 184, 0.16)",paddingTop:10},children:[B.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4},children:[B.jsxs("span",{style:{color:"#9cb3c9"},children:["마우스 감도: ",Math.round(t.mouseSensitivity*100),"%"]}),B.jsx("input",{type:"range",min:.4,max:2,step:.1,value:t.mouseSensitivity,onChange:f=>r({mouseSensitivity:Number(f.target.value)})})]}),B.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4},children:[B.jsxs("span",{style:{color:"#9cb3c9"},children:["키보드 반응 둔감도 (Smoothness): ",Math.round(t.keyboardSmoothness*100),"%"]}),B.jsx("input",{type:"range",min:0,max:1,step:.1,value:t.keyboardSmoothness,onChange:f=>r({keyboardSmoothness:Number(f.target.value)})})]}),B.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4},children:[B.jsxs("span",{style:{color:"#9cb3c9"},children:["G-포스 시야 효과 강도: ",Math.round(t.gEffectIntensity*100),"%"]}),B.jsx("input",{type:"range",min:0,max:1,step:.1,value:t.gEffectIntensity,onChange:f=>r({gEffectIntensity:Number(f.target.value)})})]}),B.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[B.jsx("input",{type:"checkbox",checked:t.invertPitch,onChange:f=>r({invertPitch:f.target.checked})}),B.jsx("span",{children:"피치 조작 반전 (W: 기수 올림)"})]}),B.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[B.jsx("input",{type:"checkbox",checked:t.autoLevelAssist,onChange:f=>r({autoLevelAssist:f.target.checked})}),B.jsx("span",{children:"자동 수평 어시스트 (롤 자동 복귀)"})]}),B.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[B.jsx("input",{type:"checkbox",checked:t.soundEnabled,onChange:f=>r({soundEnabled:f.target.checked})}),B.jsx("span",{children:"사운드 활성화"})]})]}),B.jsxs("div",{style:{display:"flex",gap:8,marginTop:4},children:[!u&&B.jsx("button",{type:"button",onClick:o,style:{...oh,background:"#3ef29c",color:"#04141d"},children:"비행 재개"}),B.jsx("button",{type:"button",onClick:a,style:{...oh,background:"#4cd7ff",color:"#04141d"},children:"재출격"}),B.jsx("button",{type:"button",onClick:c,style:{...oh,background:"rgba(138, 162, 184, 0.2)",color:"#e6f2f8"},children:"격납고로"})]})]})})},oh={flex:1,border:"none",borderRadius:8,padding:"10px 12px",fontWeight:800,fontSize:13,cursor:"pointer"},Sv="sky_dominance_sortie_config_v3",BT=["sky_dominance_sortie_config_v2","sky_dominance_sortie_config_v1"],yc={playerAircraft:"f22a",wingmanAircraft:"f16c",allyCount:6,playerSlot:1,allyFormation:"v_formation",enemyAircraft:"mixed",enemyCount:6,enemyFormation:"adaptive",difficulty:"veteran",mapId:"grand_canyon",gEffectIntensity:1,invertPitch:!0,pitchV3Default:!0,autoLevelAssist:!1,mouseSensitivity:1,keyboardSmoothness:.6,soundEnabled:!0};function VT(){try{const i=localStorage.getItem(Sv);if(i){const e=JSON.parse(i),t={...yc,...e,invertPitch:e.pitchV3Default?!!e.invertPitch:!0,pitchV3Default:!0};return t.allyCount=Math.max(1,Math.min(12,Math.round(t.allyCount||6))),t.enemyCount=Math.max(1,Math.min(12,Math.round(t.enemyCount||6))),t.playerSlot=Math.max(1,Math.min(t.allyCount,Math.round(t.playerSlot||1))),t}for(const e of BT){const t=localStorage.getItem(e);if(t){const r=JSON.parse(t),o={...yc,...r,invertPitch:!0,pitchV3Default:!0};return o.allyCount=Math.max(1,Math.min(12,Math.round(o.allyCount||6))),o.enemyCount=Math.max(1,Math.min(12,Math.round(o.enemyCount||6))),o.playerSlot=Math.max(1,Math.min(o.allyCount,Math.round(o.playerSlot||1))),o}}return yc}catch{return yc}}function GT(){const[i,e]=Wt.useState("briefing"),[t,r]=Wt.useState(1),[o,a]=Wt.useState(VT),[c,u]=Wt.useState(null),[h,f]=Wt.useState(null),[p,v]=Wt.useState(!1);Wt.useEffect(()=>{if(!o.pitchV3Default){a(x=>({...x,invertPitch:!0,pitchV3Default:!0}));return}try{localStorage.setItem(Sv,JSON.stringify(o))}catch{}},[o]);const g=Wt.useCallback(()=>{f(null),v(!1),r(x=>x+1),e("sortie")},[]),y=Wt.useCallback(()=>{f(null),v(!1),r(x=>x+1)},[]),M=Wt.useCallback(()=>{v(!1),u(null),f(null),e("briefing")},[]),E=Wt.useCallback(()=>{v(x=>!x)},[]),S=Wt.useCallback(x=>{a(b=>({...b,...x}))},[]);return i==="briefing"?B.jsx(mT,{config:o,onChange:a,onLaunch:g}):B.jsxs("div",{className:"game-viewport",children:[B.jsx(OT,{config:o,paused:p,onEngineReady:u,onTelemetry:f,onTogglePauseRequest:E,telemetry:h},t),B.jsx(vT,{telemetry:h,config:o,onUpdateConfig:S,onToggleCamera:()=>c==null?void 0:c.toggleCamera(),onWingmanOrder:x=>c==null?void 0:c.setWingmanOrder(x),onOpenPause:()=>v(!0)}),B.jsx(zT,{paused:p,telemetry:h,config:o,onUpdateConfig:S,onResume:()=>v(!1),onRestart:y,onReturnHangar:M})]})}u_.createRoot(document.getElementById("root")).render(B.jsx(Wt.StrictMode,{children:B.jsx(GT,{})}));
