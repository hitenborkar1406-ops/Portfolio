(()=>{var L_=Object.create;var M0=Object.defineProperty;var N_=Object.getOwnPropertyDescriptor;var F_=Object.getOwnPropertyNames;var U_=Object.getPrototypeOf,O_=Object.prototype.hasOwnProperty;var b0=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var B_=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of F_(e))!O_.call(r,i)&&i!==t&&M0(r,i,{get:()=>e[i],enumerable:!(n=N_(e,i))||n.enumerable});return r};var wc=(r,e,t)=>(t=r!=null?L_(U_(r)):{},B_(e||!r||!r.__esModule?M0(t,"default",{value:r,enumerable:!0}):t,r));var Tc=b0((PE,S0)=>{S0.exports=window.portfolioRuntime.react});var T0=b0((IE,w0)=>{w0.exports=window.portfolioRuntime["react-dom/client"]});var b_=wc(Tc()),S_=wc(T0());var Zt=wc(Tc());function os(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function N0(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var $i={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},sl={duration:.5,overwrite:!1,delay:0},Cf,gi,An,_r=1e8,pn=1/_r,Mf=Math.PI*2,z_=Mf/4,k_=0,F0=Math.sqrt,H_=Math.cos,V_=Math.sin,ti=function(e){return typeof e=="string"},On=function(e){return typeof e=="function"},ls=function(e){return typeof e=="number"},Oc=function(e){return typeof e>"u"},Yr=function(e){return typeof e=="object"},Ki=function(e){return e!==!1},Pf=function(){return typeof window<"u"},Ec=function(e){return On(e)||ti(e)},U0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Si=Array.isArray,G_=/random\([^)]+\)/g,W_=/,\s*/g,E0=/(?:-?\.?\d|\.)+/gi,If=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,co=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,pf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Df=/[+-]=-?[.\d]+/,X_=/[^,'"\[\]\s]+/gi,q_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Dn,Xr,bf,Lf,sr={},Pc={},O0,B0=function(e){return(Pc=Jo(e,sr))&&wi},Bc=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ol=function(e,t){return!t&&console.warn(e)},z0=function(e,t){return e&&(sr[e]=t)&&Pc&&(Pc[e]=t)||sr},al=function(){return 0},Y_={suppressEvents:!0,isStart:!0,kill:!1},Ac={suppressEvents:!0,kill:!1},Z_={suppressEvents:!0},Nf={},Ls=[],Sf={},k0,Zi={},mf={},A0=30,Rc=[],Ff="",Uf=function(e){var t=e[0],n,i;if(Yr(t)||On(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Rc.length;i--&&!Rc[i].targetTest(t););n=Rc[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new kf(e[i],n)))||e.splice(i,1);return e},Ns=function(e){return e._gsap||Uf(xr(e))[0]._gsap},Of=function(e,t,n){return(n=e[t])&&On(n)?e[t]():Oc(n)&&e.getAttribute&&e.getAttribute(t)||n},Ni=function(e,t){return(e=e.split(",")).forEach(t)||e},Bn=function(e){return Math.round(e*1e5)/1e5||0},In=function(e){return Math.round(e*1e7)/1e7||0},uo=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},J_=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Ic=function(){var e=Ls.length,t=Ls.slice(0),n,i;for(Sf={},Ls.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Bf=function(e){return!!(e._initted||e._startAt||e.add)},H0=function(e,t,n,i){Ls.length&&!gi&&Ic(),e.render(t,n,i||!!(gi&&t<0&&Bf(e))),Ls.length&&!gi&&Ic()},V0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(X_).length<2?t:ti(e)?e.trim():e},G0=function(e){return e},or=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},K_=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Jo=function(e,t){for(var n in t)e[n]=t[n];return e},R0=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Yr(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Dc=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},nl=function(e){var t=e.parent||Dn,n=e.keyframes?K_(Si(e.keyframes)):or;if(Ki(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},$_=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},W0=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},zc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Fs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},oo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Q_=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},wf=function(e,t,n,i){return e._startAt&&(gi?e._startAt.revert(Ac):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},j_=function r(e){return!e||e._ts&&r(e.parent)},C0=function(e){return e._repeat?Ko(e._tTime,e=e.duration()+e._rDelay)*e:0},Ko=function(e,t){var n=Math.floor(e=In(e/t));return e&&n===e?n-1:n},Lc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},kc=function(e){return e._end=In(e._start+(e._tDur/Math.abs(e._ts||e._rts||pn)||0))},Hc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=In(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),kc(e),n._dirty||oo(n,e)),e},X0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Lc(e.rawTime(),t),(!t._dur||hl(0,t.totalDuration(),n)-t._tTime>pn)&&t.render(n,!0)),oo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-pn}},qr=function(e,t,n,i){return t.parent&&Fs(t),t._start=In((ls(n)?n:!n&&Nc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Dn?vr(e,n,t):e._time)+t._delay),t._end=In(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),W0(e,t,"_first","_last",e._sort?"_start":0),Nc(t)||(e._recent=t),i||X0(e,t),e._ts<0&&Hc(e,e._tTime),e},q0=function(e,t){return(sr.ScrollTrigger||Bc("scrollTrigger",t))&&sr.ScrollTrigger.create(t,e)},Y0=function(e,t,n,i,s){if(Gf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!gi&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&k0!==Ji.frame)return Ls.push(e),e._lazy=[s,i],1},ex=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Nc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},tx=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&ex(e)&&!(!e._initted&&Nc(e))||(e._ts<0||e._dp._ts<0)&&!Nc(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=hl(0,e._tDur,t),u=Ko(l,a),e._yoyo&&u&1&&(o=1-o),u!==Ko(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||gi||i||e._zTime===pn||!t&&e._zTime){if(!e._initted&&Y0(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?pn:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&wf(e,t,n,!0),e._onUpdate&&!n&&rr(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&rr(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Fs(e,1),!n&&!gi&&(rr(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},nx=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},$o=function(e,t,n,i){var s=e._repeat,o=In(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:In(o*(s+1)+e._rDelay*s):o,a>0&&!i&&Hc(e,e._tTime=e._tDur*a),e.parent&&kc(e),n||oo(e.parent,e),e},P0=function(e){return e instanceof bi?oo(e):$o(e,e._dur)},ix={_start:0,endTime:al,totalDuration:al},vr=function r(e,t,n){var i=e.labels,s=e._recent||ix,o=e.duration()>=_r?s.endTime(!1):e._dur,a,l,c;return ti(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Si(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},il=function(e,t,n){var i=ls(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ki(l.vars.inherit)&&l.parent;o.immediateRender=Ki(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Wn(t[0],o,t[s+1])},Us=function(e,t){return e||e===0?t(e):t},hl=function(e,t,n){return n<e?e:n>t?t:n},vi=function(e,t){return!ti(e)||!(t=q_.exec(e))?"":t[1]},rx=function(e,t,n){return Us(n,function(i){return hl(e,t,i)})},Tf=[].slice,Z0=function(e,t){return e&&Yr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Yr(e[0]))&&!e.nodeType&&e!==Xr},sx=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return ti(i)&&!t||Z0(i,1)?(s=n).push.apply(s,xr(i)):n.push(i)})||n},xr=function(e,t,n){return An&&!t&&An.selector?An.selector(e):ti(e)&&!n&&(bf||!Qo())?Tf.call((t||Lf).querySelectorAll(e),0):Si(e)?sx(e,n):Z0(e)?Tf.call(e,0):e?[e]:[]},Ef=function(e){return e=xr(e)[0]||ol("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return xr(t,n.querySelectorAll?n:n===e?ol("Invalid scope")||Lf.createElement("div"):e)}},J0=function(e){return e.sort(function(){return .5-Math.random()})},K0=function(e){if(On(e))return e;var t=Yr(e)?e:{each:e},n=ao(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return ti(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(f,d,v){var p=(v||t).length,g=o[p],m,y,P,M,E,R,_,b,U;if(!g){if(U=t.grid==="auto"?0:(t.grid||[1,_r])[1],!U){for(_=-_r;_<(_=v[U++].getBoundingClientRect().left)&&U<p;);U<p&&U--}for(g=o[p]=[],m=l?Math.min(U,p)*u-.5:i%U,y=U===_r?0:l?p*h/U-.5:i/U|0,_=0,b=_r,R=0;R<p;R++)P=R%U-m,M=y-(R/U|0),g[R]=E=c?Math.abs(c==="y"?M:P):F0(P*P+M*M),E>_&&(_=E),E<b&&(b=E);i==="random"&&J0(g),g.max=_-b,g.min=b,g.v=p=(parseFloat(t.amount)||parseFloat(t.each)*(U>p?p-1:c?c==="y"?p/U:U:Math.max(U,p/U))||0)*(i==="edges"?-1:1),g.b=p<0?s-p:s,g.u=vi(t.amount||t.each)||0,n=n&&p<0?_x(n):n}return p=(g[f]-g.min)/g.max||0,In(g.b+(n?n(p):p)*g.v)+g.u}},Af=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=In(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ls(n)?0:vi(n))}},$0=function(e,t){var n=Si(e),i,s;return!n&&Yr(e)&&(i=n=e.radius||_r,e.values?(e=xr(e.values),(s=!ls(e[0]))&&(i*=i)):e=Af(e.increment)),Us(t,n?On(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=_r,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-a,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-a),f<c&&(c=f,u=h);return u=!i||c<=i?e[u]:o,s||u===o||ls(o)?u:u+vi(o)}:Af(e))},Q0=function(e,t,n,i){return Us(Si(e)?!t:n===!0?!!(n=0):!i,function(){return Si(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},ox=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},ax=function(e,t){return function(n){return e(parseFloat(n))+(t||vi(n))}},lx=function(e,t,n){return em(e,t,0,1,n)},j0=function(e,t,n){return Us(n,function(i){return e[~~t(i)]})},cx=function r(e,t,n){var i=t-e;return Si(e)?j0(e,r(0,e.length),t):Us(n,function(s){return(i+(s-e)%i)%i+e})},ux=function r(e,t,n){var i=t-e,s=i*2;return Si(e)?j0(e,r(0,e.length-1),t):Us(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},jo=function(e){return e.replace(G_,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(W_);return Q0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},em=function(e,t,n,i,s){var o=t-e,a=i-n;return Us(s,function(l){return n+((l-e)/o*a||0)})},hx=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=ti(e),a={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Si(e)&&!Si(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(v){v*=h;var p=Math.min(f,~~v);return u[p](v-p)},n=t}else i||(e=Jo(Si(e)?[]:{},e));if(!u){for(l in t)Hf.call(a,e,l,"get",t[l]);s=function(v){return qf(v,a)||(o?e.p:e)}}}return Us(n,s)},I0=function(e,t,n){var i=e.labels,s=_r,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},rr=function(e,t,n){var i=e.vars,s=i[t],o=An,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Ls.length&&Ic(),a&&(An=a),u=l?s.apply(c,l):s.call(c),An=o,u},el=function(e){return Fs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!gi),e.progress()<1&&rr(e,"onInterrupt"),e},Zo,tm=[],nm=function(e){if(e)if(e=!e.name&&e.default||e,Pf()||e.headless){var t=e.name,n=On(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:al,render:qf,add:Hf,kill:Rx,modifier:Ax,rawVars:0},o={targetTest:0,get:0,getSetter:Vc,aliases:{},register:0};if(Qo(),e!==i){if(Zi[t])return;or(i,or(Dc(e,s),o)),Jo(i.prototype,Jo(s,Dc(e,o))),Zi[i.prop=t]=i,e.targetTest&&(Rc.push(i),Nf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}z0(t,i),e.register&&e.register(wi,i,Fi)}else tm.push(e)},mn=255,tl={aqua:[0,mn,mn],lime:[0,mn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,mn],navy:[0,0,128],white:[mn,mn,mn],olive:[128,128,0],yellow:[mn,mn,0],orange:[mn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[mn,0,0],pink:[mn,192,203],cyan:[0,mn,mn],transparent:[mn,mn,mn,0]},gf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*mn+.5|0},im=function(e,t,n){var i=e?ls(e)?[e>>16,e>>8&mn,e&mn]:0:tl.black,s,o,a,l,c,u,h,f,d,v;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),tl[e])i=tl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&mn,i&mn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&mn,e&mn]}else if(e.substr(0,3)==="hsl"){if(i=v=e.match(E0),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=gf(l+1/3,s,o),i[1]=gf(l,s,o),i[2]=gf(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(If),n&&i.length<4&&(i[3]=1),i}else i=e.match(E0)||tl.transparent;i=i.map(Number)}return t&&!v&&(s=i[0]/mn,o=i[1]/mn,a=i[2]/mn,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},rm=function(e){var t=[],n=[],i=-1;return e.split(as).forEach(function(s){var o=s.match(co)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},D0=function(e,t,n){var i="",s=(e+i).match(as),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=im(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=rm(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(as,"1").split(co),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(as),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},as=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in tl)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),fx=/hsl[a]?\(/,zf=function(e){var t=e.join(" "),n;if(as.lastIndex=0,as.test(t))return n=fx.test(t),e[1]=D0(e[1],n),e[0]=D0(e[0],n,rm(e[1])),!0},ll,Ji=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,f,d,v=function p(g){var m=r()-i,y=g===!0,P,M,E,R;if((m>e||m<0)&&(n+=m-t),i+=m,E=i-n,P=E-o,(P>0||y)&&(R=++h.frame,f=E-h.time*1e3,h.time=E=E/1e3,o+=P+(P>=s?0:s-P),M=1),y||(l=c(p)),M)for(d=0;d<a.length;d++)a[d](E,f,R,g)};return h={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(g){return f/(1e3/(g||60))},wake:function(){O0&&(!bf&&Pf()&&(Xr=bf=window,Lf=Xr.document||{},sr.gsap=wi,(Xr.gsapVersions||(Xr.gsapVersions=[])).push(wi.version),B0(Pc||Xr.GreenSockGlobals||!Xr.gsap&&Xr||{}),tm.forEach(nm)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(g){return setTimeout(g,o-h.time*1e3+1|0)},ll=1,v(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ll=0,c=al},lagSmoothing:function(g,m){e=g||1/0,t=Math.min(m||33,e)},fps:function(g){s=1e3/(g||240),o=h.time*1e3+s},add:function(g,m,y){var P=m?function(M,E,R,_){g(M,E,R,_),h.remove(P)}:g;return h.remove(g),a[y?"unshift":"push"](P),Qo(),P},remove:function(g,m){~(m=a.indexOf(g))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},h})(),Qo=function(){return!ll&&Ji.wake()},Wt={},dx=/^[\d.\-M][\d.\-,\s]/,px=/["']/g,mx=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(px,"").trim():+c,i=l.substr(a+1).trim();return t},gx=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},vx=function(e){var t=(e+"").split("("),n=Wt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[mx(t[1])]:gx(e).split(",").map(V0)):Wt._CE&&dx.test(e)?Wt._CE("",e):n},_x=function(e){return function(t){return 1-e(1-t)}},ao=function(e,t){return e&&(On(e)?e:Wt[e]||vx(e))||t},ho=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Ni(e,function(a){Wt[a]=sr[a]=s,Wt[o=a.toLowerCase()]=n;for(var l in s)Wt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Wt[a+"."+l]=s[l]}),s},sm=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},vf=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Mf*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*V_((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:sm(a);return s=Mf/s,l.config=function(c,u){return r(e,c,u)},l},_f=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:sm(n);return i.config=function(s){return r(e,s)},i};Ni("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;ho(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Wt.Linear.easeNone=Wt.none=Wt.Linear.easeIn;ho("Elastic",vf("in"),vf("out"),vf());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};ho("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);ho("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});ho("Circ",function(r){return-(F0(1-r*r)-1)});ho("Sine",function(r){return r===1?1:-H_(r*z_)+1});ho("Back",_f("in"),_f("out"),_f());Wt.SteppedEase=Wt.steps=sr.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-pn;return function(a){return((i*hl(0,o,a)|0)+s)*n}}};sl.ease=Wt["quad.out"];Ni("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Ff+=r+","+r+"Params,"});var kf=function(e,t){this.id=k_++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Of,this.set=t?t.getSetter:Vc},cl=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,$o(this,+t.duration,1,1),this.data=t.data,An&&(this._ctx=An,An.data.push(this)),ll||Ji.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,$o(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Qo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Hc(this,n),!s._dp||s.parent||X0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&qr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===pn||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),H0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+C0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+C0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Ko(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-pn?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Lc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-pn?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(hl(-Math.abs(this._delay),a,s),i!==!1),kc(this),Q_(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Qo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==pn,o;if(s)for(this._tTime-=pn,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+pn){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=In(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&qr(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Ki(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Lc(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Z_);var i=gi;return gi=n,Bf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),gi=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,P0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,P0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(vr(this,n),Ki(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ki(i)),this._dur||(this._zTime=-pn),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-pn:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-pn,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-pn)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=On(n)?n:G0,l=function(){var u=i.then;i.then=null,s&&s(),On(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){el(this)},r})();or(cl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-pn,_prom:0,_ps:!1,_rts:1});var bi=(function(r){N0(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Ki(n.sortChildren),Dn&&qr(n.parent||Dn,os(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&q0(os(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return il(0,arguments,this),this},t.from=function(i,s,o){return il(1,arguments,this),this},t.fromTo=function(i,s,o,a){return il(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,nl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Wn(i,s,vr(this,o),1),this},t.call=function(i,s,o){return qr(this,Wn.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Wn(i,o,vr(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,nl(o).immediateRender=Ki(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,nl(a).immediateRender=Ki(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:In(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,v,p,g,m,y,P,M,E,R,_;if(this!==Dn&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,M=this._start,P=this._ts,m=!P,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(R=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,o);if(f=In(u%g),u===l?(p=this._repeat,f=c):(E=In(u/g),p=~~E,p&&p===E&&(f=c,p--),f>c&&(f=c)),E=Ko(this._tTime,g),!a&&this._tTime&&E!==p&&this._tTime-E*g-this._dur<=0&&(E=p),R&&p&1&&(f=c-f,_=1),p!==E&&!this._lock){var b=R&&E&1,U=b===(R&&p&1);if(p<E&&(b=!b),a=b?0:u%c?c:u,this._lock=1,this.render(a||(_?0:In(p*g)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&rr(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,E=p),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,U&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=nx(this,In(a),In(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!!P,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!E&&(rr(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(v=d._next,(d._act||f>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!m){y=0,v&&(u+=this._zTime=-pn);break}}d=v}else{d=this._last;for(var x=i<0?i:f;d;){if(v=d._prev,(d._act||x<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(x-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(x-d._start)*d._ts,s,o||gi&&Bf(d)),f!==this._time||!this._ts&&!m){y=0,v&&(u+=this._zTime=x?-pn:pn);break}}d=v}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-pn)._zTime=f>=a?1:-1,this._ts))return this._start=M,kc(this),this.render(i,s,o);this._onUpdate&&!s&&rr(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(M===this._start||Math.abs(P)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Fs(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(rr(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(ls(s)||(s=vr(this,s,i)),!(i instanceof cl)){if(Si(i))return i.forEach(function(a){return o.add(a,s)}),this;if(ti(i))return this.addLabel(i,s);if(On(i))i=Wn.delayedCall(0,i);else return this}return this!==i?qr(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-_r);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Wn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return ti(i)?this.removeLabel(i):On(i)?this.killTweensOf(i):(i.parent===this&&zc(this,i),i===this._recent&&(this._recent=this._last),oo(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=In(Ji.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=vr(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=Wn.delayedCall(0,s||al,o);return a.data="isPause",this._hasPause=1,qr(this,a,vr(this,i))},t.removePause=function(i){var s=this._first;for(i=vr(this,i);s;)s._start===i&&s.data==="isPause"&&Fs(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Ds!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=xr(i),l=this._first,c=ls(s),u;l;)l instanceof Wn?J_(l._targets,a)&&(c?(!Ds||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=vr(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,v=Wn.to(o,or({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||pn,onStart:function(){if(o.pause(),!d){var g=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());v._dur!==g&&$o(v,g,0,1).render(v._time,!0,!0),d=1}u&&u.apply(v,h||[])}},s));return f?v.render(0):v},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,or({startAt:{time:vr(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),I0(this,vr(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),I0(this,vr(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+pn)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=In(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return oo(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),oo(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=_r,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,qr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=In(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;$o(o,o===Dn&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Dn._ts&&(H0(Dn,Lc(i,Dn)),k0=Ji.frame),Ji.frame>=A0){A0+=$i.autoSleep||120;var s=Dn._first;if((!s||!s._ts)&&$i.autoSleep&&Ji._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Ji.sleep()}}},e})(cl);or(bi.prototype,{_lock:0,_hasPause:0,_forcing:0});var xx=function(e,t,n,i,s,o,a){var l=new Fi(this._pt,e,t,0,1,Xf,null,s),c=0,u=0,h,f,d,v,p,g,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=jo(i)),o&&(y=[n,i],o(y,e,t),n=y[0],i=y[1]),f=n.match(pf)||[];h=pf.exec(i);)v=h[0],p=i.substring(c,h.index),d?d=(d+1)%5:p.substr(-5)==="rgba("&&(d=1),v!==f[u++]&&(g=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:p||u===1?p:",",s:g,c:v.charAt(1)==="="?uo(g,v)-g:parseFloat(v)-g,m:d&&d<4?Math.round:0},c=pf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Df.test(i)||m)&&(l.e=0),this._pt=l,l},Hf=function(e,t,n,i,s,o,a,l,c,u){On(i)&&(i=i(s||0,e,o));var h=e[t],f=n!=="get"?n:On(h)?c?e[t.indexOf("set")||!On(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=On(h)?c?wx:am:Wf,v;if(ti(i)&&(~i.indexOf("random(")&&(i=jo(i)),i.charAt(1)==="="&&(v=uo(f,i)+(vi(f)||0),(v||v===0)&&(i=v))),!u||f!==i||Rf)return!isNaN(f*i)&&i!==""?(v=new Fi(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?Ex:lm,0,d),c&&(v.fp=c),a&&v.modifier(a,this,e),this._pt=v):(!h&&!(t in e)&&Bc(t,i),xx.call(this,e,t,f,i,d,l||$i.stringFilter,c))},yx=function(e,t,n,i,s){if(On(e)&&(e=rl(e,s,t,n,i)),!Yr(e)||e.style&&e.nodeType||Si(e)||U0(e))return ti(e)?rl(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=rl(e[a],s,t,n,i);return o},Vf=function(e,t,n,i,s,o){var a,l,c,u;if(Zi[e]&&(a=new Zi[e]).init(s,a.rawVars?t[e]:yx(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Fi(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==Zo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Ds,Rf,Gf=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,v=e._dur,p=e._startAt,g=e._targets,m=e.parent,y=m&&m.data==="nested"?m.vars.targets:g,P=e._overwrite==="auto"&&!Cf,M=e.timeline,E=i.easeReverse||h,R,_,b,U,x,A,T,D,S,F,B,O,X;if(M&&(!f||!s)&&(s="none"),e._ease=ao(s,sl.ease),e._rEase=E&&(ao(E)||e._ease),e._from=!M&&!!i.runBackwards,e._from&&(e.ratio=1),!M||f&&!i.stagger){if(D=g[0]?Ns(g[0]).harness:0,O=D&&i[D.prop],R=Dc(i,Nf),p&&(p._zTime<0&&p.progress(1),t<0&&u&&a&&!d?p.render(-1,!0):p.revert(u&&v?Ac:Y_),p._lazy=0),o){if(Fs(e._startAt=Wn.set(g,or({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!p&&Ki(l),startAt:null,delay:0,onUpdate:c&&function(){return rr(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gi||!a&&!d)&&e._startAt.revert(Ac),a&&v&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&v&&!p){if(t&&(a=!1),b=or({overwrite:!1,data:"isFromStart",lazy:a&&!p&&Ki(l),immediateRender:a,stagger:0,parent:m},R),O&&(b[D.prop]=O),Fs(e._startAt=Wn.set(g,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gi?e._startAt.revert(Ac):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,pn,pn);else if(!t)return}for(e._pt=e._ptCache=0,l=v&&Ki(l)||l&&!v,_=0;_<g.length;_++){if(x=g[_],T=x._gsap||Uf(g)[_]._gsap,e._ptLookup[_]=F={},Sf[T.id]&&Ls.length&&Ic(),B=y===g?_:y.indexOf(x),D&&(S=new D).init(x,O||R,e,B,y)!==!1&&(e._pt=U=new Fi(e._pt,x,S.name,0,1,S.render,S,0,S.priority),S._props.forEach(function(W){F[W]=U}),S.priority&&(A=1)),!D||O)for(b in R)Zi[b]&&(S=Vf(b,R,e,B,x,y))?S.priority&&(A=1):F[b]=U=Hf.call(e,x,b,"get",R[b],B,y,0,i.stringFilter);e._op&&e._op[_]&&e.kill(x,e._op[_]),P&&e._pt&&(Ds=e,Dn.killTweensOf(x,F,e.globalTime(t)),X=!e.parent,Ds=0),e._pt&&l&&(Sf[T.id]=1)}A&&Yf(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!X,f&&t<=0&&M.render(_r,!0,!0)},Mx=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Rf=1,e.vars[t]="+=0",Gf(e,a),Rf=0,l?ol(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Bn(n)+vi(h.e)),h.b&&(h.b=u.s+vi(h.b))},bx=function(e,t){var n=e[0]?Ns(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=Jo({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},Sx=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Si(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},rl=function(e,t,n,i,s){return On(e)?e.call(t,n,i,s):ti(e)&&~e.indexOf("random(")?jo(e):e},Fc=Ff+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",om={};Ni(Fc+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return om[r]=1});Fc=Fc.split(",");var Wn=(function(r){N0(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:nl(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,v=l.keyframes,p=l.defaults,g=l.scrollTrigger,m=i.parent||Dn,y=(Si(n)||U0(n)?ls(n[0]):"length"in i)?[n]:xr(n),P,M,E,R,_,b,U,x;if(a._targets=y.length?Uf(y):ol("GSAP target "+n+" not found. https://gsap.com",!$i.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,v||f||Ec(c)||Ec(u)){i=a.vars;var A=i.easeReverse||i.yoyoEase;if(P=a.timeline=new bi({data:"nested",defaults:p||{},targets:m&&m.data==="nested"?m.vars.targets:y}),P.kill(),P.parent=P._dp=os(a),P._start=0,f||Ec(c)||Ec(u)){if(R=y.length,U=f&&K0(f),Yr(f))for(_ in f)~Fc.indexOf(_)&&(x||(x={}),x[_]=f[_]);for(M=0;M<R;M++)E=Dc(i,om),E.stagger=0,A&&(E.easeReverse=A),x&&Jo(E,x),b=y[M],E.duration=+rl(c,os(a),M,b,y),E.delay=(+rl(u,os(a),M,b,y)||0)-a._delay,!f&&R===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),P.to(b,E,U?U(M,b,y):0),P._ease=Wt.none;P.duration()?c=u=0:a.timeline=0}else if(v){nl(or(P.vars.defaults,{ease:"none"})),P._ease=ao(v.ease||i.ease||"none");var T=0,D,S,F;if(Si(v))v.forEach(function(B){return P.to(y,B,">")}),P.duration();else{E={};for(_ in v)_==="ease"||_==="easeEach"||Sx(_,v[_],E,v.easeEach);for(_ in E)for(D=E[_].sort(function(B,O){return B.t-O.t}),T=0,M=0;M<D.length;M++)S=D[M],F={ease:S.e,duration:(S.t-(M?D[M-1].t:0))/100*c},F[_]=S.v,P.to(y,F,T),T+=F.duration;P.duration()<c&&P.to({},{duration:c-P.duration()})}}c||a.duration(c=P.duration())}else a.timeline=0;return d===!0&&!Cf&&(Ds=os(a),Dn.killTweensOf(y),Ds=0),qr(m,os(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!v&&a._start===In(m._time)&&Ki(h)&&j_(os(a))&&m.data!=="nested")&&(a._tTime=-pn,a.render(Math.max(0,-u)||0)),g&&q0(os(a),g),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-pn&&!u?l:i<pn?0:i,f,d,v,p,g,m,y,P;if(!c)tx(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,P=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(p*100+i,s,o);if(f=In(h%p),h===l?(v=this._repeat,f=c):(g=In(h/p),v=~~g,v&&v===g?(f=c,v--):f>c&&(f=c)),m=this._yoyo&&v&1,m&&(f=c-f),g=Ko(this._tTime,p),f===a&&!o&&this._initted&&v===g)return this._tTime=h,this;v!==g&&this.vars.repeatRefresh&&!m&&!this._lock&&f!==p&&this._initted&&(this._lock=o=1,this.render(In(p*v),!0).invalidate()._lock=0)}if(!this._initted){if(Y0(this,u?i:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&v!==g))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var M=f<a;if(M!==this._inv){var E=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(M?-1:1)/E:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!g&&(rr(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;P&&P.render(i<0?i:P._dur*P._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&wf(this,i,s,o),rr(this,"onUpdate")),this._repeat&&v!==g&&this.vars.onRepeat&&!s&&this.parent&&rr(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&wf(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Fs(this,1),!s&&!(u&&!a)&&(h||a||m)&&(rr(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){ll||Ji.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Gf(this,c),u=this._ease(c/this._dur),Mx(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Hc(this,0),this.parent||W0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?el(this):this.scrollTrigger&&this.scrollTrigger.kill(!!gi),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Ds&&Ds.vars.overwrite!==!0)._first||el(this),this.parent&&o!==this.timeline.totalDuration()&&$o(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?xr(i):a,c=this._ptLookup,u=this._pt,h,f,d,v,p,g,m;if((!s||s==="all")&&$_(a,l))return s==="all"&&(this._pt=0),el(this);for(h=this._op=this._op||[],s!=="all"&&(ti(s)&&(p={},Ni(s,function(y){return p[y]=1}),s=p),s=bx(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],s==="all"?(h[m]=s,v=f,d={}):(d=h[m]=h[m]||{},v=s);for(p in v)g=f&&f[p],g&&((!("kill"in g.d)||g.d.kill(p)===!0)&&zc(this,g,"_pt"),delete f[p]),d!=="all"&&(d[p]=1)}return this._initted&&!this._pt&&u&&el(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return il(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return il(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Dn.killTweensOf(i,s,o)},e})(cl);or(Wn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ni("staggerTo,staggerFrom,staggerFromTo",function(r){Wn[r]=function(){var e=new bi,t=Tf.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Wf=function(e,t,n){return e[t]=n},am=function(e,t,n){return e[t](n)},wx=function(e,t,n,i){return e[t](i.fp,n)},Tx=function(e,t,n){return e.setAttribute(t,n)},Vc=function(e,t){return On(e[t])?am:Oc(e[t])&&e.setAttribute?Tx:Wf},lm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Ex=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Xf=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},qf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Ax=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},Rx=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?zc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Cx=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Yf=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Fi=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||lm,this.d=l||this,this.set=c||Wf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Cx,this.m=n,this.mt=s,this.tween=i},r})();Ni(Ff+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Nf[r]=1});sr.TweenMax=sr.TweenLite=Wn;sr.TimelineLite=sr.TimelineMax=bi;Dn=new bi({sortChildren:!1,defaults:sl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});$i.stringFilter=zf;var lo=[],Cc={},Px=[],L0=0,Ix=0,xf=function(e){return(Cc[e]||Px).map(function(t){return t()})},ul=function(){var e=Date.now(),t=[];e-L0>2&&(xf("matchMediaInit"),lo.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Xr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),xf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),L0=e,xf("matchMedia"))},cm=(function(){function r(t,n){this.selector=n&&Ef(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Ix++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){On(n)&&(s=i,i=n,n=On);var o=this,a=function(){var c=An,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=Ef(s)),An=o,h=i.apply(o,arguments),On(h)&&o._r.push(h),An=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===On?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=An;An=null,n(this),An=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Wn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof bi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Wn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=lo.length;o--;)lo[o].id===this.id&&lo.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ul):a.removeEventListener("change",ul)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),Dx=(function(){function r(t){this.contexts=[],this.scope=t,An&&An.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Yr(n)||(n={matches:n});var o=new cm(0,s||this.scope),a=o.conditions={},l,c,u;An&&!o.selector&&(o.selector=An.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Xr.matchMedia(n[c]),l&&(lo.indexOf(o)<0&&lo.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(ul):l.addEventListener("change",ul),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Uc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return nm(i)})},timeline:function(e){return new bi(e)},getTweensOf:function(e,t){return Dn.getTweensOf(e,t)},getProperty:function(e,t,n,i){ti(e)&&(e=xr(e)[0]);var s=Ns(e||{}).get,o=n?G0:V0;return n==="native"&&(n=""),e&&(t?o((Zi[t]&&Zi[t].get||s)(e,t,n,i)):function(a,l,c){return o((Zi[a]&&Zi[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=xr(e),e.length>1){var i=e.map(function(u){return wi.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=Zi[t],a=Ns(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;Zo._pt=0,h.init(e,n?u+n:u,Zo,0,[e]),h.render(1,h),Zo._pt&&qf(1,Zo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=wi.to(e,or((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Dn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ao(e.ease,sl.ease)),R0(sl,e||{})},config:function(e){return R0($i,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Zi[a]&&!sr[a]&&ol(t+" effect requires "+a+" plugin.")}),mf[t]=function(a,l,c){return n(xr(a),or(l||{},s),c)},o&&(bi.prototype[t]=function(a,l,c){return this.add(mf[t](a,Yr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Wt[e]=ao(t)},parseEase:function(e,t){return arguments.length?ao(e,t):Wt},getById:function(e){return Dn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new bi(e),i,s;for(n.smoothChildTiming=Ki(e.smoothChildTiming),Dn.remove(n),n._dp=0,n._time=n._tTime=Dn._time,i=Dn._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Wn&&i.vars.onComplete===i._targets[0]))&&qr(n,i,i._start-i._delay),i=s;return qr(Dn,n,0),n},context:function(e,t){return e?new cm(e,t):An},matchMedia:function(e){return new Dx(e)},matchMediaRefresh:function(){return lo.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||ul()},addEventListener:function(e,t){var n=Cc[e]||(Cc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Cc[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:cx,wrapYoyo:ux,distribute:K0,random:Q0,snap:$0,normalize:lx,getUnit:vi,clamp:rx,splitColor:im,toArray:xr,selector:Ef,mapRange:em,pipe:ox,unitize:ax,interpolate:hx,shuffle:J0},install:B0,effects:mf,ticker:Ji,updateRoot:bi.updateRoot,plugins:Zi,globalTimeline:Dn,core:{PropTween:Fi,globals:z0,Tween:Wn,Timeline:bi,Animation:cl,getCache:Ns,_removeLinkedListItem:zc,reverting:function(){return gi},context:function(e){return e&&An&&(An.data.push(e),e._ctx=An),An},suppressOverwrites:function(e){return Cf=e}}};Ni("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Uc[r]=Wn[r]});Ji.add(bi.updateRoot);Zo=Uc.to({},{duration:0});var Lx=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Nx=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Lx(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},yf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(ti(s)&&(l={},Ni(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}Nx(a,s)}}}},wi=Uc.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)gi?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},yf("roundProps",Af),yf("modifiers"),yf("snap",$0))||Uc;Wn.version=bi.version=wi.version="3.15.1";O0=1;Pf()&&Qo();var Fx=Wt.Power0,Ux=Wt.Power1,Ox=Wt.Power2,Bx=Wt.Power3,zx=Wt.Power4,kx=Wt.Linear,Hx=Wt.Quad,Vx=Wt.Cubic,Gx=Wt.Quart,Wx=Wt.Quint,Xx=Wt.Strong,qx=Wt.Elastic,Yx=Wt.Back,Zx=Wt.SteppedEase,Jx=Wt.Bounce,Kx=Wt.Sine,$x=Wt.Expo,Qx=Wt.Circ;var um,Os,ta,jf,go,jx,hm,ed,ey=function(){return typeof window<"u"},us={},mo=180/Math.PI,na=Math.PI/180,ea=Math.atan2,fm=1e8,td=/([A-Z])/g,ty=/(left|right|width|margin|padding|x)/i,ny=/[\s,\(]\S/,Zr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Jf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},iy=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ry=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},sy=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},oy=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},ym=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Mm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},ay=function(e,t,n){return e.style[t]=n},ly=function(e,t,n){return e.style.setProperty(t,n)},cy=function(e,t,n){return e._gsap[t]=n},uy=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},hy=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},fy=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Ln="transform",Qi=Ln+"Origin",dy=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in us&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Zr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=cs(i,a)}):this.tfm[e]=o.x?o[e]:cs(i,e),e===Qi&&(this.tfm.zOrigin=o.zOrigin);else return Zr.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Ln)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Qi,t,"")),e=Ln}(s||t)&&this.props.push(e,t,s[e])},bm=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},py=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(td,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=ed(),(!s||!s.isStart)&&!n[Ln]&&(bm(n),i.zOrigin&&n[Qi]&&(n[Qi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Sm=function(e,t){var n={target:e,props:[],revert:py,save:dy};return e._gsap||wi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},wm,Kf=function(e,t){var n=Os.createElementNS?Os.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Os.createElement(e);return n&&n.style?n:Os.createElement(e)},ar=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(td,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,ia(t)||t,1)||""},dm="O,Moz,ms,Ms,Webkit".split(","),ia=function(e,t,n){var i=t||go,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(dm[o]+e in s););return o<0?null:(o===3?"ms":o>=0?dm[o]:"")+e},$f=function(){ey()&&window.document&&(um=window,Os=um.document,ta=Os.documentElement,go=Kf("div")||{style:{}},jx=Kf("div"),Ln=ia(Ln),Qi=Ln+"Origin",go.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",wm=!!ia("perspective"),ed=wi.core.reverting,jf=1)},pm=function(e){var t=e.ownerSVGElement,n=Kf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),ta.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),ta.removeChild(n),s},mm=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Tm=function(e){var t,n;try{t=e.getBBox()}catch{t=pm(e),n=1}return t&&(t.width||t.height)||n||(t=pm(e)),t&&!t.width&&!t.x&&!t.y?{x:+mm(e,["x","cx","x1"])||0,y:+mm(e,["y","cy","y1"])||0,width:0,height:0}:t},Em=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Tm(e))},zs=function(e,t){if(t){var n=e.style,i;t in us&&t!==Qi&&(t=Ln),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(td,"-$1").toLowerCase())):n.removeAttribute(t)}},Bs=function(e,t,n,i,s,o){var a=new Fi(e._pt,t,n,0,1,o?Mm:ym);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},gm={deg:1,rad:1,turn:1},my={grid:1,flex:1},ks=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=go.style,l=ty.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",v,p,g,m;if(i===o||!s||gm[i]||gm[o])return s;if(o!=="px"&&!f&&(s=r(e,t,n,"px")),m=e.getCTM&&Em(e),(d||o==="%")&&(us[t]||~t.indexOf("adius")))return v=m?e.getBBox()[l?"width":"height"]:e[u],Bn(d?s/v*h:s/100*v);if(a[l?"width":"height"]=h+(f?o:i),p=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(p=(e.ownerSVGElement||{}).parentNode),(!p||p===Os||!p.appendChild)&&(p=Os.body),g=p._gsap,g&&d&&g.width&&l&&g.time===Ji.time&&!g.uncache)return Bn(s/g.width*h);if(d&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=h+i,v=e[u],y?e.style[t]=y:zs(e,t)}else(d||o==="%")&&!my[ar(p,"display")]&&(a.position=ar(e,"position")),p===e&&(a.position="static"),p.appendChild(go),v=go[u],p.removeChild(go),a.position="absolute";return l&&d&&(g=Ns(p),g.time=Ji.time,g.width=p[u]),Bn(f?v*s/h:v&&s?h/v*s:0)},cs=function(e,t,n,i){var s;return jf||$f(),t in Zr&&t!=="transform"&&(t=Zr[t],~t.indexOf(",")&&(t=t.split(",")[0])),us[t]&&t!=="transform"?(s=pl(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Wc(ar(e,Qi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Gc[t]&&Gc[t](e,t,n)||ar(e,t)||Of(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ks(e,t,s,n)+n:s},gy=function(e,t,n,i){if(!n||n==="none"){var s=ia(t,e,1),o=s&&ar(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=ar(e,"borderTopColor"))}var a=new Fi(this._pt,e.style,t,0,1,Xf),l=0,c=0,u,h,f,d,v,p,g,m,y,P,M,E;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ar(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(p=e.style[t],e.style[t]=i,i=ar(e,t)||i,p?e.style[t]=p:zs(e,t)),u=[n,i],zf(u),n=u[0],i=u[1],f=n.match(co)||[],E=i.match(co)||[],E.length){for(;h=co.exec(i);)g=h[0],y=i.substring(l,h.index),v?v=(v+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(v=1),g!==(p=f[c++]||"")&&(d=parseFloat(p)||0,M=p.substr((d+"").length),g.charAt(1)==="="&&(g=uo(d,g)+M),m=parseFloat(g),P=g.substr((m+"").length),l=co.lastIndex-P.length,P||(P=P||$i.units[t]||M,l===i.length&&(i+=P,a.e+=P)),M!==P&&(d=ks(e,t,p,P)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:d,c:m-d,m:v&&v<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?Mm:ym;return Df.test(i)&&(a.e=0),this._pt=a,a},vm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},vy=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=vm[n]||n,t[1]=vm[i]||i,t.join(" ")},_y=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],us[a]&&(l=1,a=a==="transformOrigin"?Qi:Ln),zs(n,a);l&&(zs(n,Ln),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",pl(n,1),o.uncache=1,bm(i)))}},Gc={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Fi(e._pt,t,n,0,0,_y);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},dl=[1,0,0,1,0,0],Am={},Rm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},_m=function(e){var t=ar(e,Ln);return Rm(t)?dl:t.substr(7).match(If).map(Bn)},nd=function(e,t){var n=e._gsap||Ns(e),i=e.style,s=_m(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?dl:s):(s===dl&&!e.offsetParent&&e!==ta&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,ta.appendChild(e)),s=_m(e),l?i.display=l:zs(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):ta.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Qf=function(e,t,n,i,s,o){var a=e._gsap,l=s||nd(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],v=l[1],p=l[2],g=l[3],m=l[4],y=l[5],P=t.split(" "),M=parseFloat(P[0])||0,E=parseFloat(P[1])||0,R,_,b,U;n?l!==dl&&(_=d*g-v*p)&&(b=M*(g/_)+E*(-p/_)+(p*y-g*m)/_,U=M*(-v/_)+E*(d/_)-(d*y-v*m)/_,M=b,E=U):(R=Tm(e),M=R.x+(~P[0].indexOf("%")?M/100*R.width:M),E=R.y+(~(P[1]||P[0]).indexOf("%")?E/100*R.height:E)),i||i!==!1&&a.smooth?(m=M-c,y=E-u,a.xOffset=h+(m*d+y*p)-m,a.yOffset=f+(m*v+y*g)-y):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=E,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Qi]="0px 0px",o&&(Bs(o,a,"xOrigin",c,M),Bs(o,a,"yOrigin",u,E),Bs(o,a,"xOffset",h,a.xOffset),Bs(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",M+" "+E)},pl=function(e,t){var n=e._gsap||new kf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=ar(e,Qi)||"0",u,h,f,d,v,p,g,m,y,P,M,E,R,_,b,U,x,A,T,D,S,F,B,O,X,W,N,ae,Le,Ze,ee,ye;return u=h=f=p=g=m=y=P=M=0,d=v=1,n.svg=!!(e.getCTM&&Em(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ln]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ln]!=="none"?l[Ln]:"")),i.scale=i.rotate=i.translate="none"),_=nd(e,n.svg),n.svg&&(n.uncache?(X=e.getBBox(),c=n.xOrigin-X.x+"px "+(n.yOrigin-X.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),Qf(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,_)),E=n.xOrigin||0,R=n.yOrigin||0,_!==dl&&(A=_[0],T=_[1],D=_[2],S=_[3],u=F=_[4],h=B=_[5],_.length===6?(d=Math.sqrt(A*A+T*T),v=Math.sqrt(S*S+D*D),p=A||T?ea(T,A)*mo:0,y=D||S?ea(D,S)*mo+p:0,y&&(v*=Math.abs(Math.cos(y*na))),n.svg&&(u-=E-(E*A+R*D),h-=R-(E*T+R*S))):(ye=_[6],Ze=_[7],N=_[8],ae=_[9],Le=_[10],ee=_[11],u=_[12],h=_[13],f=_[14],b=ea(ye,Le),g=b*mo,b&&(U=Math.cos(-b),x=Math.sin(-b),O=F*U+N*x,X=B*U+ae*x,W=ye*U+Le*x,N=F*-x+N*U,ae=B*-x+ae*U,Le=ye*-x+Le*U,ee=Ze*-x+ee*U,F=O,B=X,ye=W),b=ea(-D,Le),m=b*mo,b&&(U=Math.cos(-b),x=Math.sin(-b),O=A*U-N*x,X=T*U-ae*x,W=D*U-Le*x,ee=S*x+ee*U,A=O,T=X,D=W),b=ea(T,A),p=b*mo,b&&(U=Math.cos(b),x=Math.sin(b),O=A*U+T*x,X=F*U+B*x,T=T*U-A*x,B=B*U-F*x,A=O,F=X),g&&Math.abs(g)+Math.abs(p)>359.9&&(g=p=0,m=180-m),d=Bn(Math.sqrt(A*A+T*T+D*D)),v=Bn(Math.sqrt(B*B+ye*ye)),b=ea(F,B),y=Math.abs(b)>2e-4?b*mo:0,M=ee?1/(ee<0?-ee:ee):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Rm(ar(e,Ln)),O&&e.setAttribute("transform",O))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(d*=-1,y+=p<=0?180:-180,p+=p<=0?180:-180):(v*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Bn(d),n.scaleY=Bn(v),n.rotation=Bn(p)+a,n.rotationX=Bn(g)+a,n.rotationY=Bn(m)+a,n.skewX=y+a,n.skewY=P+a,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Qi]=Wc(c)),n.xOffset=n.yOffset=0,n.force3D=$i.force3D,n.renderTransform=n.svg?yy:wm?Cm:xy,n.uncache=0,n},Wc=function(e){return(e=e.split(" "))[0]+" "+e[1]},Zf=function(e,t,n){var i=vi(t);return Bn(parseFloat(t)+parseFloat(ks(e,"x",n+"px",i)))+i},xy=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Cm(e,t)},fo="0deg",fl="0px",po=") ",Cm=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,v=n.scaleX,p=n.scaleY,g=n.transformPerspective,m=n.force3D,y=n.target,P=n.zOrigin,M="",E=m==="auto"&&e&&e!==1||m===!0;if(P&&(h!==fo||u!==fo)){var R=parseFloat(u)*na,_=Math.sin(R),b=Math.cos(R),U;R=parseFloat(h)*na,U=Math.cos(R),o=Zf(y,o,_*U*-P),a=Zf(y,a,-Math.sin(R)*-P),l=Zf(y,l,b*U*-P+P)}g!==fl&&(M+="perspective("+g+po),(i||s)&&(M+="translate("+i+"%, "+s+"%) "),(E||o!==fl||a!==fl||l!==fl)&&(M+=l!==fl||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+po),c!==fo&&(M+="rotate("+c+po),u!==fo&&(M+="rotateY("+u+po),h!==fo&&(M+="rotateX("+h+po),(f!==fo||d!==fo)&&(M+="skew("+f+", "+d+po),(v!==1||p!==1)&&(M+="scale("+v+", "+p+po),y.style[Ln]=M||"translate(0, 0)"},yy=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,v=n.xOrigin,p=n.yOrigin,g=n.xOffset,m=n.yOffset,y=n.forceCSS,P=parseFloat(o),M=parseFloat(a),E,R,_,b,U;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=na,c*=na,E=Math.cos(l)*h,R=Math.sin(l)*h,_=Math.sin(l-c)*-f,b=Math.cos(l-c)*f,c&&(u*=na,U=Math.tan(c-u),U=Math.sqrt(1+U*U),_*=U,b*=U,u&&(U=Math.tan(u),U=Math.sqrt(1+U*U),E*=U,R*=U)),E=Bn(E),R=Bn(R),_=Bn(_),b=Bn(b)):(E=h,b=f,R=_=0),(P&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(P=ks(d,"x",o,"px"),M=ks(d,"y",a,"px")),(v||p||g||m)&&(P=Bn(P+v-(v*E+p*_)+g),M=Bn(M+p-(v*R+p*b)+m)),(i||s)&&(U=d.getBBox(),P=Bn(P+i/100*U.width),M=Bn(M+s/100*U.height)),U="matrix("+E+","+R+","+_+","+b+","+P+","+M+")",d.setAttribute("transform",U),y&&(d.style[Ln]=U)},My=function(e,t,n,i,s){var o=360,a=ti(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?mo:1),c=l-i,u=i+c+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*fm)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*fm)%o-~~(c/o)*o)),e._pt=f=new Fi(e._pt,t,n,i,c,iy),f.e=u,f.u="deg",e._props.push(n),f},xm=function(e,t){for(var n in t)e[n]=t[n];return e},by=function(e,t,n){var i=xm({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,f,d,v;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ln]=t,a=pl(n,1),zs(n,Ln),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ln],o[Ln]=t,a=pl(n,1),o[Ln]=c);for(l in us)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=vi(c),v=vi(u),h=d!==v?ks(n,l,c,v):parseFloat(c),f=parseFloat(u),e._pt=new Fi(e._pt,a,l,h,f-h,Jf),e._pt.u=v||0,e._props.push(l));xm(a,i)};Ni("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});Gc[e>1?"border"+r:r]=function(a,l,c,u,h){var f,d;if(arguments.length<4)return f=o.map(function(v){return cs(a,v,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(v,p){return d[v]=f[p]=f[p]||f[(p-1)/2|0]}),a.init(l,d,h)}});var id={name:"css",register:$f,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,f,d,v,p,g,m,y,P,M,E,R,_,b,U;jf||$f(),this.styles=this.styles||Sm(e),b=this.styles.props,this.tween=n;for(p in t)if(p!=="autoRound"&&(u=t[p],!(Zi[p]&&Vf(p,t,n,i,e,s)))){if(d=typeof u,v=Gc[p],d==="function"&&(u=u.call(n,i,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=jo(u)),v)v(this,e,p,u,n)&&(_=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(p)+"").trim(),u+="",as.lastIndex=0,as.test(c)||(g=vi(c),m=vi(u),m?g!==m&&(c=ks(e,p,c,m)+m):g&&(u+=g)),this.add(a,"setProperty",c,u,i,s,0,0,p),o.push(p),b.push(p,0,a[p]);else if(d!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(n,i,e,s):l[p],ti(c)&&~c.indexOf("random(")&&(c=jo(c)),vi(c+"")||c==="auto"||(c+=$i.units[p]||vi(cs(e,p))||""),(c+"").charAt(1)==="="&&(c=cs(e,p))):c=cs(e,p),f=parseFloat(c),y=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),h=parseFloat(u),p in Zr&&(p==="autoAlpha"&&(f===1&&cs(e,"visibility")==="hidden"&&h&&(f=0),b.push("visibility",0,a.visibility),Bs(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),p!=="scale"&&p!=="transform"&&(p=Zr[p],~p.indexOf(",")&&(p=p.split(",")[0]))),P=p in us,P){if(this.styles.save(p),U=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=ar(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var x=e.style.perspective;e.style.perspective=u,u=ar(e,"perspective"),x?e.style.perspective=x:zs(e,"perspective")}h=parseFloat(u)}if(M||(E=e._gsap,E.renderTransform&&!t.parseTransform||pl(e,t.parseTransform),R=t.smoothOrigin!==!1&&E.smooth,M=this._pt=new Fi(this._pt,a,Ln,0,1,E.renderTransform,E,0,-1),M.dep=1),p==="scale")this._pt=new Fi(this._pt,E,"scaleY",E.scaleY,(y?uo(E.scaleY,y+h):h)-E.scaleY||0,Jf),this._pt.u=0,o.push("scaleY",p),p+="X";else if(p==="transformOrigin"){b.push(Qi,0,a[Qi]),u=vy(u),E.svg?Qf(e,u,0,R,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&Bs(this,E,"zOrigin",E.zOrigin,m),Bs(this,a,p,Wc(c),Wc(u)));continue}else if(p==="svgOrigin"){Qf(e,u,1,R,0,this);continue}else if(p in Am){My(this,E,p,f,y?uo(f,y+u):u);continue}else if(p==="smoothOrigin"){Bs(this,E,"smooth",E.smooth,u);continue}else if(p==="force3D"){E[p]=u;continue}else if(p==="transform"){by(this,u,e);continue}}else p in a||(p=ia(p)||p);if(P||(h||h===0)&&(f||f===0)&&!ny.test(u)&&p in a)g=(c+"").substr((f+"").length),h||(h=0),m=vi(u)||(p in $i.units?$i.units[p]:g),g!==m&&(f=ks(e,p,c,m)),this._pt=new Fi(this._pt,P?E:a,p,f,(y?uo(f,y+h):h)-f,!P&&(m==="px"||p==="zIndex")&&t.autoRound!==!1?oy:Jf),this._pt.u=m||0,P&&U!==u?(this._pt.b=c,this._pt.e=U,this._pt.r=sy):g!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=ry);else if(p in a)gy.call(this,e,p,c,y?y+u:u);else if(p in e)this.add(e,p,c||e[p],y?y+u:u,i,s);else if(p!=="parseTransform"){Bc(p,u);continue}P||(p in a?b.push(p,0,a[p]):typeof e[p]=="function"?b.push(p,2,e[p]()):b.push(p,1,c||e[p])),o.push(p)}}_&&Yf(this)},render:function(e,t){if(t.tween._time||!ed())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:cs,aliases:Zr,getSetter:function(e,t,n){var i=Zr[t];return i&&i.indexOf(",")<0&&(t=i),t in us&&t!==Qi&&(e._gsap.x||cs(e,"x"))?n&&hm===n?t==="scale"?uy:cy:(hm=n||{})&&(t==="scale"?hy:fy):e.style&&!Oc(e.style[t])?ay:~t.indexOf("-")?ly:Vc(e,t)},core:{_removeProperty:zs,_getMatrix:nd}};wi.utils.checkPrefix=ia;wi.core.getStyleSaver=Sm;(function(r,e,t,n){var i=Ni(r+","+e+","+t,function(s){us[s]=1});Ni(e,function(s){$i.units[s]="deg",Am[s]=1}),Zr[i[13]]=r+","+e,Ni(n,function(s){var o=s.split(":");Zr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ni("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){$i.units[r]="px"});wi.registerPlugin(id);var rd=wi.registerPlugin(id)||wi,zE=rd.core.Tween;function Pm(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function Sy(r,e,t){return e&&Pm(r.prototype,e),t&&Pm(r,t),r}var _i,Yc,wy,ji,Hs,Vs,sa,Dm,vo,oa,Lm,hs,Lr,Nm,Fm=function(){return _i||typeof window<"u"&&(_i=window.gsap)&&_i.registerPlugin&&_i},Um=1,ra=[],Lt=[],Nr=[],gl=Date.now,sd=function(e,t){return t},Ty=function(){var e=oa.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,Lt),i.push.apply(i,Nr),Lt=n,Nr=i,sd=function(o,a){return t[o](a)}},ds=function(e,t){return~Nr.indexOf(e)&&Nr[Nr.indexOf(e)+1][t]},vl=function(e){return!!~Lm.indexOf(e)},Oi=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Ui=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Xc="scrollLeft",qc="scrollTop",od=function(){return hs&&hs.isPressed||Lt.cache++},Zc=function(e,t){var n=function i(s){if(s||s===0){Um&&ji.history.scrollRestoration!=="manual"&&(ji.history.scrollRestoration="manual");var o=hs&&hs.isPressed;s=i.v=Math.round(s)||(hs&&hs.iOS?1:0),e(s),i.cacheID=Lt.cache,o&&sd("ss",s)}else(t||Lt.cache!==i.cacheID||sd("ref"))&&(i.cacheID=Lt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Ti={s:Xc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Zc(function(r){return arguments.length?ji.scrollTo(r,Zn.sc()):ji.pageXOffset||Hs[Xc]||Vs[Xc]||sa[Xc]||0})},Zn={s:qc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Ti,sc:Zc(function(r){return arguments.length?ji.scrollTo(Ti.sc(),r):ji.pageYOffset||Hs[qc]||Vs[qc]||sa[qc]||0})},Bi=function(e,t){return(t&&t._ctx&&t._ctx.selector||_i.utils.toArray)(e)[0]||(typeof e=="string"&&_i.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Ey=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},fs=function(e,t){var n=t.s,i=t.sc;vl(e)&&(e=Hs.scrollingElement||Vs);var s=Lt.indexOf(e),o=i===Zn.sc?1:2;!~s&&(s=Lt.push(e)-1),Lt[s+o]||Oi(e,"scroll",od);var a=Lt[s+o],l=a||(Lt[s+o]=Zc(ds(e,n),!0)||(vl(e)?i:Zc(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=_i.getProperty(e,"scrollBehavior")==="smooth"),l},Jc=function(e,t,n){var i=e,s=e,o=gl(),a=o,l=t||50,c=Math.max(500,l*3),u=function(v,p){var g=gl();p||g-o>l?(s=i,i=v,a=o,o=g):n?i+=v:i=s+(v-s)/(g-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},f=function(v){var p=a,g=s,m=gl();return(v||v===0)&&v!==i&&u(v),o===a||m-a>c?0:(i+(n?g:-g))/((n?m:o)-p)*1e3};return{update:u,reset:h,getVelocity:f}},ml=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Im=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Om=function(){oa=_i.core.globals().ScrollTrigger,oa&&oa.core&&Ty()},Bm=function(e){return _i=e||Fm(),!Yc&&_i&&typeof document<"u"&&document.body&&(ji=window,Hs=document,Vs=Hs.documentElement,sa=Hs.body,Lm=[ji,Hs,Vs,sa],wy=_i.utils.clamp,Nm=_i.core.context||function(){},vo="onpointerenter"in sa?"pointer":"mouse",Dm=zn.isTouch=ji.matchMedia&&ji.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ji||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Lr=zn.eventTypes=("ontouchstart"in Vs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Vs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Um=0},500),Yc=1),oa||Om(),Yc};Ti.op=Zn;Lt.cache=0;var zn=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Yc||Bm(_i)||console.warn("Please gsap.registerPlugin(Observer)"),oa||Om();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,f=n.onStopDelay,d=n.ignore,v=n.wheelSpeed,p=n.event,g=n.onDragStart,m=n.onDragEnd,y=n.onDrag,P=n.onPress,M=n.onRelease,E=n.onRight,R=n.onLeft,_=n.onUp,b=n.onDown,U=n.onChangeX,x=n.onChangeY,A=n.onChange,T=n.onToggleX,D=n.onToggleY,S=n.onHover,F=n.onHoverEnd,B=n.onMove,O=n.ignoreCheck,X=n.isNormalizer,W=n.onGestureStart,N=n.onGestureEnd,ae=n.onWheel,Le=n.onEnable,Ze=n.onDisable,ee=n.onClick,ye=n.scrollSpeed,be=n.capture,Me=n.allowClicks,we=n.lockAxis,Ne=n.onLockAxis;this.target=a=Bi(a)||Vs,this.vars=n,d&&(d=_i.utils.toArray(d)),i=i||1e-9,s=s||0,v=v||1,ye=ye||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ji.getComputedStyle(sa).lineHeight)||22);var kt,Ve,lt,Oe,$e,Et,dt,j=this,vt=0,et=0,Jt=n.passive||!u&&n.passive!==!1,It=fs(a,Ti),gn=fs(a,Zn),Rn=It(),G=gn(),Xt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Lr[0]==="pointerdown",ft=vl(a),Je=a.ownerDocument||Hs,Ce=[0,0,0],zt=[0,0,0],tt=0,ut=function(){return tt=gl()},L=function(ue,de){return(j.event=ue)&&d&&Ey(ue.target,d)||de&&Xt&&ue.pointerType!=="touch"||O&&O(ue,de)},w=function(){j._vx.reset(),j._vy.reset(),Ve.pause(),h&&h(j)},Z=function(){var ue=j.deltaX=Im(Ce),de=j.deltaY=Im(zt),fe=Math.abs(ue)>=i,Be=Math.abs(de)>=i;A&&(fe||Be)&&A(j,ue,de,Ce,zt),fe&&(E&&j.deltaX>0&&E(j),R&&j.deltaX<0&&R(j),U&&U(j),T&&j.deltaX<0!=vt<0&&T(j),vt=j.deltaX,Ce[0]=Ce[1]=Ce[2]=0),Be&&(b&&j.deltaY>0&&b(j),_&&j.deltaY<0&&_(j),x&&x(j),D&&j.deltaY<0!=et<0&&D(j),et=j.deltaY,zt[0]=zt[1]=zt[2]=0),(Oe||lt)&&(B&&B(j),lt&&(g&&lt===1&&g(j),y&&y(j),lt=0),Oe=!1),Et&&!(Et=!1)&&Ne&&Ne(j),$e&&(ae(j),$e=!1),kt=0},Ae=function(ue,de,fe){Ce[fe]+=ue,zt[fe]+=de,j._vx.update(ue),j._vy.update(de),c?kt||(kt=requestAnimationFrame(Z)):Z()},pe=function(ue,de){we&&!dt&&(j.axis=dt=Math.abs(ue)>Math.abs(de)?"x":"y",Et=!0),dt!=="y"&&(Ce[2]+=ue,j._vx.update(ue,!0)),dt!=="x"&&(zt[2]+=de,j._vy.update(de,!0)),c?kt||(kt=requestAnimationFrame(Z)):Z()},De=function(ue){if(!L(ue,1)){ue=ml(ue,u);var de=ue.clientX,fe=ue.clientY,Be=de-j.x,he=fe-j.y,We=j.isDragging;j.x=de,j.y=fe,(We||(Be||he)&&(Math.abs(j.startX-de)>=s||Math.abs(j.startY-fe)>=s))&&(lt||(lt=We?2:1),We||(j.isDragging=!0),pe(Be,he))}},Ue=j.onPress=function(Te){L(Te,1)||Te&&Te.button||(j.axis=dt=null,Ve.pause(),j.isPressed=!0,Te=ml(Te),vt=et=0,j.startX=j.x=Te.clientX,j.startY=j.y=Te.clientY,j._vx.reset(),j._vy.reset(),Oi(X?a:Je,Lr[1],De,Jt,!0),j.deltaX=j.deltaY=0,P&&P(j))},J=j.onRelease=function(Te){if(!L(Te,1)){Ui(X?a:Je,Lr[1],De,!0);var ue=!isNaN(j.y-j.startY),de=j.isDragging,fe=de&&(Math.abs(j.x-j.startX)>3||Math.abs(j.y-j.startY)>3),Be=ml(Te);!fe&&ue&&(j._vx.reset(),j._vy.reset(),u&&Me&&_i.delayedCall(.08,function(){if(gl()-tt>300&&!Te.defaultPrevented){if(Te.target.click)Te.target.click();else if(Je.createEvent){var he=Je.createEvent("MouseEvents");he.initMouseEvent("click",!0,!0,ji,1,Be.screenX,Be.screenY,Be.clientX,Be.clientY,!1,!1,!1,!1,0,null),Te.target.dispatchEvent(he)}}})),j.isDragging=j.isGesturing=j.isPressed=!1,h&&de&&!X&&Ve.restart(!0),lt&&Z(),m&&de&&m(j),M&&M(j,fe)}},ce=function(ue){return ue.touches&&ue.touches.length>1&&(j.isGesturing=!0)&&W(ue,j.isDragging)},me=function(){return(j.isGesturing=!1)||N(j)},z=function(ue){if(!L(ue)){var de=It(),fe=gn();Ae((de-Rn)*ye,(fe-G)*ye,1),Rn=de,G=fe,h&&Ve.restart(!0)}},le=function(ue){if(!L(ue)){ue=ml(ue,u),ae&&($e=!0);var de=(ue.deltaMode===1?l:ue.deltaMode===2?ji.innerHeight:1)*v;Ae(ue.deltaX*de,ue.deltaY*de,0),h&&!X&&Ve.restart(!0)}},oe=function(ue){if(!L(ue)){var de=ue.clientX,fe=ue.clientY,Be=de-j.x,he=fe-j.y;j.x=de,j.y=fe,Oe=!0,h&&Ve.restart(!0),(Be||he)&&pe(Be,he)}},Pe=function(ue){j.event=ue,S(j)},Re=function(ue){j.event=ue,F(j)},Fe=function(ue){return L(ue)||ml(ue,u)&&ee(j)};Ve=j._dc=_i.delayedCall(f||.25,w).pause(),j.deltaX=j.deltaY=0,j._vx=Jc(0,50,!0),j._vy=Jc(0,50,!0),j.scrollX=It,j.scrollY=gn,j.isDragging=j.isGesturing=j.isPressed=!1,Nm(this),j.enable=function(Te){return j.isEnabled||(Oi(ft?Je:a,"scroll",od),o.indexOf("scroll")>=0&&Oi(ft?Je:a,"scroll",z,Jt,be),o.indexOf("wheel")>=0&&Oi(a,"wheel",le,Jt,be),(o.indexOf("touch")>=0&&Dm||o.indexOf("pointer")>=0)&&(Oi(a,Lr[0],Ue,Jt,be),Oi(Je,Lr[2],J),Oi(Je,Lr[3],J),Me&&Oi(a,"click",ut,!0,!0),ee&&Oi(a,"click",Fe),W&&Oi(Je,"gesturestart",ce),N&&Oi(Je,"gestureend",me),S&&Oi(a,vo+"enter",Pe),F&&Oi(a,vo+"leave",Re),B&&Oi(a,vo+"move",oe)),j.isEnabled=!0,j.isDragging=j.isGesturing=j.isPressed=Oe=lt=!1,j._vx.reset(),j._vy.reset(),Rn=It(),G=gn(),Te&&Te.type&&Ue(Te),Le&&Le(j)),j},j.disable=function(){j.isEnabled&&(ra.filter(function(Te){return Te!==j&&vl(Te.target)}).length||Ui(ft?Je:a,"scroll",od),j.isPressed&&(j._vx.reset(),j._vy.reset(),Ui(X?a:Je,Lr[1],De,!0)),Ui(ft?Je:a,"scroll",z,be),Ui(a,"wheel",le,be),Ui(a,Lr[0],Ue,be),Ui(Je,Lr[2],J),Ui(Je,Lr[3],J),Ui(a,"click",ut,!0),Ui(a,"click",Fe),Ui(Je,"gesturestart",ce),Ui(Je,"gestureend",me),Ui(a,vo+"enter",Pe),Ui(a,vo+"leave",Re),Ui(a,vo+"move",oe),j.isEnabled=j.isPressed=j.isDragging=!1,Ze&&Ze(j))},j.kill=j.revert=function(){j.disable();var Te=ra.indexOf(j);Te>=0&&ra.splice(Te,1),hs===j&&(hs=0)},ra.push(j),X&&vl(a)&&(hs=j),j.enable(p)},Sy(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();zn.version="3.15.1";zn.create=function(r){return new zn(r)};zn.register=Bm;zn.getAll=function(){return ra.slice()};zn.getById=function(r){return ra.filter(function(e){return e.vars.id===r})[0]};Fm()&&_i.registerPlugin(zn);var rt,ua,Ot,hn,ur,cn,yd,hu,Pl,wl,xl,Kc,Ei,pu,dd,ki,zm,km,ha,ng,ad,ig,zi,pd,rg,sg,Gs,md,Md,fa,bd,Ws,gd,ld,$c=1,Ai=Date.now,cd=Ai(),br=0,yl=0,Hm=function(e,t,n){var i=cr(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Vm=function(e,t){return t&&(!cr(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Ay=function r(){return yl&&requestAnimationFrame(r)},Gm=function(){return pu=1},Wm=function(){return pu=0},Jr=function(e){return e},Ml=function(e){return Math.round(e*1e5)/1e5||0},og=function(){return typeof window<"u"},ag=function(){return rt||og()&&(rt=window.gsap)&&rt.registerPlugin&&rt},So=function(e){return!!~yd.indexOf(e)},lg=function(e){return(e==="Height"?bd:Ot["inner"+e])||ur["client"+e]||cn["client"+e]},cg=function(e){return ds(e,"getBoundingClientRect")||(So(e)?function(){return uu.width=Ot.innerWidth,uu.height=bd,uu}:function(){return ps(e)})},Ry=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=ds(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?lg(s):e["client"+s])||0}},Cy=function(e,t){return!t||~Nr.indexOf(e)?cg(e):function(){return uu}},Kr=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=ds(e,n))?o()-cg(e)()[s]:So(e)?(ur[n]||cn[n])-lg(i):e[n]-e["offset"+i])},Qc=function(e,t){for(var n=0;n<ha.length;n+=3)(!t||~t.indexOf(ha[n+1]))&&e(ha[n],ha[n+1],ha[n+2])},cr=function(e){return typeof e=="string"},Ri=function(e){return typeof e=="function"},bl=function(e){return typeof e=="number"},_o=function(e){return typeof e=="object"},_l=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},aa=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},la=Math.abs,ug="left",hg="top",Sd="right",wd="bottom",yo="width",Mo="height",Tl="Right",El="Left",Al="Top",Rl="Bottom",Jn="padding",yr="margin",pa="Width",Td="Height",ni="px",Mr=function(e){return Ot.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Py=function(e){var t=Mr(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Xm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},ps=function(e,t){var n=t&&Mr(e)[dd]!=="matrix(1, 0, 0, 1, 0, 0)"&&rt.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},fu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},fg=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},Iy=function(e){return function(t){return rt.utils.snap(fg(e),t)}},Ed=function(e){var t=rt.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},Dy=function(e){return function(t,n){return Ed(fg(e))(t,n.direction)}},jc=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},li=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},ai=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},eu=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},qm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},tu={toggleActions:"play",anticipatePin:0},du={top:0,left:0,center:.5,bottom:1,right:1},ou=function(e,t){if(cr(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in du?du[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},nu=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,v=hn.createElement("div"),p=So(n)||ds(n,"pinType")==="fixed",g=e.indexOf("scroller")!==-1,m=p?cn:n.tagName==="IFRAME"?n.contentDocument.body:n,y=e.indexOf("start")!==-1,P=y?c:u,M="border-color:"+P+";font-size:"+h+";color:"+P+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((g||l)&&p?"fixed;":"absolute;"),(g||l||!p)&&(M+=(i===Zn?Sd:wd)+":"+(o+parseFloat(f))+"px;"),a&&(M+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),v._isStart=y,v.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),v.style.cssText=M,v.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(v,m.children[0]):m.appendChild(v),v._offset=v["offset"+i.op.d2],au(v,0,i,y),v},au=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+pa]=1,s["border"+a+pa]=0,s[n.p]=t+"px",rt.set(e,s)},Ut=[],vd={},Il,Ym=function(){return Ai()-br>34&&(Il||(Il=requestAnimationFrame(ms)))},ca=function(){(!zi||!zi.isPressed||zi.startX>cn.clientWidth)&&(Lt.cache++,zi?Il||(Il=requestAnimationFrame(ms)):ms(),br||To("scrollStart"),br=Ai())},ud=function(){sg=Ot.innerWidth,rg=Ot.innerHeight},Sl=function(e){Lt.cache++,(e===!0||!Ei&&!ig&&!hn.fullscreenElement&&!hn.webkitFullscreenElement&&(!pd||sg!==Ot.innerWidth||Math.abs(Ot.innerHeight-rg)>Ot.innerHeight*.25))&&hu.restart(!0)},wo={},Ly=[],dg=function r(){return ai(Bt,"scrollEnd",r)||xo(!0)},To=function(e){return wo[e]&&wo[e].map(function(t){return t()})||Ly},lr=[],pg=function(e){for(var t=0;t<lr.length;t+=5)(!e||lr[t+4]&&lr[t+4].query===e)&&(lr[t].style.cssText=lr[t+1],lr[t].getBBox&&lr[t].setAttribute("transform",lr[t+2]||""),lr[t+3].uncache=1)},mg=function(){Lt.cache++,Lt.forEach(function(e){return Ri(e)&&(e.rec=e())})},Ad=function(e,t){var n;for(ki=0;ki<Ut.length;ki++)n=Ut[ki],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Ws=!0,t&&pg(t),t||To("revert")},gg=function(e,t){Lt.cache++,(t||!Hi)&&Lt.forEach(function(n){return Ri(n)&&n.cacheID++&&(n.rec=0)}),cr(e)&&(Md=e,Ot.history.scrollRestoration!==e&&(Ot.history.scrollRestoration=e))},Hi,bo=0,Zm,Ny=function(){if(Zm!==bo){var e=Zm=bo;requestAnimationFrame(function(){return e===bo&&xo(!0)})}},vg=function(){cn.appendChild(fa),bd=!zi&&fa.offsetHeight||Ot.innerHeight,cn.removeChild(fa)},Jm=function(e){return Pl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},xo=function(e,t){if(ur=hn.documentElement,cn=hn.body,yd=[Ot,hn,ur,cn],br&&!e&&!Ws){li(Bt,"scrollEnd",dg);return}vg(),Hi=Bt.isRefreshing=!0,Ws||mg();var n=To("refreshInit");ng&&Bt.sort(),t||Ad(),Lt.forEach(function(i){Ri(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),Ut.slice(0).forEach(function(i){return i.refresh()}),Ws=!1,Ut.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),gd=1,Jm(!0),Ut.forEach(function(i){var s=Kr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Jm(!1),gd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Lt.forEach(function(i){Ri(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),gg(Md,1),hu.pause(),bo++,Hi=2,ms(2),Ut.forEach(function(i){return Ri(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Hi=Bt.isRefreshing=!1,To("refresh")},_d=0,lu=1,Cl,ms=function(e){if(e===2||!Hi&&!Ws){Bt.isUpdating=!0,Cl&&Cl.update(0);var t=Ut.length,n=Ai(),i=n-cd>=50,s=t&&Ut[0].scroll();if(lu=_d>s?-1:1,Hi||(_d=s),i&&(br&&!pu&&n-br>200&&(br=0,To("scrollEnd")),xl=cd,cd=n),lu<0){for(ki=t;ki-- >0;)Ut[ki]&&Ut[ki].update(0,i);lu=1}else for(ki=0;ki<t;ki++)Ut[ki]&&Ut[ki].update(0,i);Bt.isUpdating=!1}Il=0},xd=[ug,hg,wd,Sd,yr+Rl,yr+Tl,yr+Al,yr+El,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],cu=xd.concat([yo,Mo,"boxSizing","max"+pa,"max"+Td,"position",yr,Jn,Jn+Al,Jn+Tl,Jn+Rl,Jn+El]),Fy=function(e,t,n){da(n);var i=e._gsap;if(i.spacerIsNative)da(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},hd=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=xd.length,o=t.style,a=e.style,l;s--;)l=xd[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[wd]=a[Sd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[yo]=fu(e,Ti)+ni,o[Mo]=fu(e,Zn)+ni,o[Jn]=a[yr]=a[hg]=a[ug]="0",da(i),a[yo]=a["max"+pa]=n[yo],a[Mo]=a["max"+Td]=n[Mo],a[Jn]=n[Jn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Uy=/([A-Z])/g,da=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||rt.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Uy,"-$1").toLowerCase())}},iu=function(e){for(var t=cu.length,n=e.style,i=[],s=0;s<t;s++)i.push(cu[s],n[cu[s]]);return i.t=e,i},Oy=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},uu={left:0,top:0},Km=function(e,t,n,i,s,o,a,l,c,u,h,f,d,v){Ri(e)&&(e=e(l)),cr(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?ou("0"+e.substr(3),n):0));var p=d?d.time():0,g,m,y;if(d&&d.seek(0),isNaN(e)||(e=+e),bl(e))d&&(e=rt.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&au(a,n,i,!0);else{Ri(t)&&(t=t(l));var P=(e||"0").split(" "),M,E,R,_;y=Bi(t,l)||cn,M=ps(y)||{},(!M||!M.left&&!M.top)&&Mr(y).display==="none"&&(_=y.style.display,y.style.display="block",M=ps(y),_?y.style.display=_:y.style.removeProperty("display")),E=ou(P[0],M[i.d]),R=ou(P[1]||"0",n),e=M[i.p]-c[i.p]-u+E+s-R,a&&au(a,R,i,n-R<20||a._isStart&&R>20),n-=n-R}if(v&&(l[v]=e||-.001,e<0&&(e=0)),o){var b=e+n,U=o._isStart;g="scroll"+i.d2,au(o,b,i,U&&b>20||!U&&(h?Math.max(cn[g],ur[g]):o.parentNode[g])<=b+1),h&&(c=ps(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+ni))}return d&&y&&(g=ps(y),d.seek(f),m=ps(y),d._caScrollDist=g[i.p]-m[i.p],e=e/d._caScrollDist*f),d&&d.seek(p),d?e:Math.round(e)},By=/(webkit|moz|length|cssText|inset)/i,$m=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===cn){e._stOrig=s.cssText,a=Mr(e);for(o in a)!+o&&!By.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;rt.core.getCache(e).uncache=1,t.appendChild(e)}},_g=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},ru=function(e,t,n){var i={};i[t.p]="+="+n,rt.set(e,i)},Qm=function(e,t){var n=fs(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,h){var f=o.tween,d=l.onComplete,v={};c=c||n();var p=_g(n,c,function(){f.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=v,v[i]=function(){return p(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){Lt.cache++,o.tween&&ms()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=rt.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},li(e,"wheel",n.wheelHandler),Bt.isTouch&&li(e,"touchmove",n.wheelHandler),s},Bt=(function(){function r(t,n){ua||r.register(rt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),md(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!yl){this.update=this.refresh=this.kill=Jr;return}n=Xm(cr(n)||bl(n)||n.nodeType?{trigger:n}:n,tu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,v=s.pinSpacing,p=s.invalidateOnRefresh,g=s.anticipatePin,m=s.onScrubComplete,y=s.onSnapComplete,P=s.once,M=s.snap,E=s.pinReparent,R=s.pinSpacer,_=s.containerAnimation,b=s.fastScrollEnd,U=s.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Ti:Zn,A=!h&&h!==0,T=Bi(n.scroller||Ot),D=rt.core.getCache(T),S=So(T),F=("pinType"in n?n.pinType:ds(T,"pinType")||S&&"fixed")==="fixed",B=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=A&&n.toggleActions.split(" "),X="markers"in n?n.markers:tu.markers,W=S?0:parseFloat(Mr(T)["border"+x.p2+pa])||0,N=this,ae=n.onRefreshInit&&function(){return n.onRefreshInit(N)},Le=Ry(T,S,x),Ze=Cy(T,S),ee=0,ye=0,be=0,Me=fs(T,x),we,Ne,kt,Ve,lt,Oe,$e,Et,dt,j,vt,et,Jt,It,gn,Rn,G,Xt,ft,Je,Ce,zt,tt,ut,L,w,Z,Ae,pe,De,Ue,J,ce,me,z,le,oe,Pe,Re;if(N._startClamp=N._endClamp=!1,N._dir=x,g*=45,N.scroller=T,N.scroll=_?_.time.bind(_):Me,Ve=Me(),Ws&&Me.rec==null&&(Me.rec=Ve),N.vars=n,i=i||n.animation,"refreshPriority"in n&&(ng=1,n.refreshPriority===-9999&&(Cl=N)),D.tweenScroll=D.tweenScroll||{top:Qm(T,Zn),left:Qm(T,Ti)},N.tweenTo=we=D.tweenScroll[x.p],N.scrubDuration=function(fe){ce=bl(fe)&&fe,ce?J?J.duration(fe):J=rt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ce,paused:!0,onComplete:function(){return m&&m(N)}}):(J&&J.progress(1).kill(),J=0)},i&&(i.vars.lazy=!1,i._initted&&!N.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),N.animation=i.pause(),i.scrollTrigger=N,N.scrubDuration(h),De=0,l||(l=i.vars.id)),M&&((!_o(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in cn.style&&rt.set(S?[cn,ur]:T,{scrollBehavior:"auto"}),Lt.forEach(function(fe){return Ri(fe)&&fe.target===(S?hn.scrollingElement||ur:T)&&(fe.smooth=!1)}),kt=Ri(M.snapTo)?M.snapTo:M.snapTo==="labels"?Iy(i):M.snapTo==="labelsDirectional"?Dy(i):M.directional!==!1?function(fe,Be){return Ed(M.snapTo)(fe,Ai()-ye<500?0:Be.direction)}:rt.utils.snap(M.snapTo),me=M.duration||{min:.1,max:2},me=_o(me)?wl(me.min,me.max):wl(me,me),z=rt.delayedCall(M.delay||ce/2||.1,function(){var fe=Me(),Be=Ai()-ye<500,he=we.tween;if((Be||Math.abs(N.getVelocity())<10)&&!he&&!pu&&ee!==fe){var We=(fe-Oe)/It,St=i&&!A?i.totalProgress():We,pt=Be?0:(St-Ue)/(Ai()-xl)*1e3||0,fn=rt.utils.clamp(-We,1-We,la(pt/2)*pt/.185),Tn=We+(M.inertia===!1?0:fn),dn,wt,Ct=M,ot=Ct.onStart,an=Ct.onInterrupt,oi=Ct.onComplete;if(dn=kt(Tn,N),bl(dn)||(dn=Tn),wt=Math.max(0,Math.round(Oe+dn*It)),fe<=$e&&fe>=Oe&&wt!==fe){if(he&&!he._initted&&he.data<=la(wt-fe))return;M.inertia===!1&&(fn=dn-We),we(wt,{duration:me(la(Math.max(la(Tn-St),la(dn-St))*.185/pt/.05||0)),ease:M.ease||"power3",data:la(wt-fe),onInterrupt:function(){return z.restart(!0)&&an&&aa(N,an)},onComplete:function(){N.update(),ee=Me(),i&&!A&&(J?J.resetTo("totalProgress",dn,i._tTime/i._tDur):i.progress(dn)),De=Ue=i&&!A?i.totalProgress():N.progress,y&&y(N),oi&&aa(N,oi)}},fe,fn*It,wt-fe-fn*It),ot&&aa(N,ot,we.tween)}}else N.isActive&&ee!==fe&&z.restart(!0)}).pause()),l&&(vd[l]=N),f=N.trigger=Bi(f||d!==!0&&d),Re=f&&f._gsap&&f._gsap.stRevert,Re&&(Re=Re(N)),d=d===!0?f:Bi(d),cr(a)&&(a={targets:f,className:a}),d&&(v===!1||v===yr||(v=!v&&d.parentNode&&d.parentNode.style&&Mr(d.parentNode).display==="flex"?!1:Jn),N.pin=d,Ne=rt.core.getCache(d),Ne.spacer?gn=Ne.pinState:(R&&(R=Bi(R),R&&!R.nodeType&&(R=R.current||R.nativeElement),Ne.spacerIsNative=!!R,R&&(Ne.spacerState=iu(R))),Ne.spacer=Xt=R||hn.createElement("div"),Xt.classList.add("pin-spacer"),l&&Xt.classList.add("pin-spacer-"+l),Ne.pinState=gn=iu(d)),n.force3D!==!1&&rt.set(d,{force3D:!0}),N.spacer=Xt=Ne.spacer,pe=Mr(d),ut=pe[v+x.os2],Je=rt.getProperty(d),Ce=rt.quickSetter(d,x.a,ni),hd(d,Xt,pe),G=iu(d)),X){et=_o(X)?Xm(X,qm):qm,j=nu("scroller-start",l,T,x,et,0),vt=nu("scroller-end",l,T,x,et,0,j),ft=j["offset"+x.op.d2];var Fe=Bi(ds(T,"content")||T);Et=this.markerStart=nu("start",l,Fe,x,et,ft,0,_),dt=this.markerEnd=nu("end",l,Fe,x,et,ft,0,_),_&&(Pe=rt.quickSetter([Et,dt],x.a,ni)),!F&&!(Nr.length&&ds(T,"fixedMarkers")===!0)&&(Py(S?cn:T),rt.set([j,vt],{force3D:!0}),w=rt.quickSetter(j,x.a,ni),Ae=rt.quickSetter(vt,x.a,ni))}if(_){var Te=_.vars.onUpdate,ue=_.vars.onUpdateParams;_.eventCallback("onUpdate",function(){N.update(0,0,1),Te&&Te.apply(_,ue||[])})}if(N.previous=function(){return Ut[Ut.indexOf(N)-1]},N.next=function(){return Ut[Ut.indexOf(N)+1]},N.revert=function(fe,Be){if(!Be)return N.kill(!0);var he=fe!==!1||!N.enabled,We=Ei;he!==N.isReverted&&(he&&(le=Math.max(Me(),N.scroll.rec||0),be=N.progress,oe=i&&i.progress()),Et&&[Et,dt,j,vt].forEach(function(St){return St.style.display=he?"none":"block"}),he&&(Ei=N,N.update(he)),d&&(!E||!N.isActive)&&(he?Fy(d,Xt,gn):hd(d,Xt,Mr(d),L)),he||N.update(he),Ei=We,N.isReverted=he)},N.refresh=function(fe,Be,he,We){if(!((Ei||!N.enabled)&&!Be)){if(d&&fe&&br){li(r,"scrollEnd",dg);return}!Hi&&ae&&ae(N),Ei=N,we.tween&&!he&&(we.tween.kill(),we.tween=0),J&&J.pause(),p&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(Y){return Y.vars.immediateRender&&Y.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),N.isReverted||N.revert(!0,!0),N._subPinOffset=!1;var St=Le(),pt=Ze(),fn=_?_.duration():Kr(T,x),Tn=It<=.01||!It,dn=0,wt=We||0,Ct=_o(he)?he.end:n.end,ot=n.endTrigger||f,an=_o(he)?he.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),oi=N.pinnedContainer=n.pinnedContainer&&Bi(n.pinnedContainer,N),xi=f&&Math.max(0,Ut.indexOf(N))||0,_n=xi,En,Nn,yi,Ar,Cn,xn,Qn,ie,ze,Gr,C,k,K;for(X&&_o(he)&&(k=rt.getProperty(j,x.p),K=rt.getProperty(vt,x.p));_n-- >0;)xn=Ut[_n],xn.end||xn.refresh(0,1)||(Ei=N),Qn=xn.pin,Qn&&(Qn===f||Qn===d||Qn===oi)&&!xn.isReverted&&(Gr||(Gr=[]),Gr.unshift(xn),xn.revert(!0,!0)),xn!==Ut[_n]&&(xi--,_n--);for(Ri(an)&&(an=an(N)),an=Hm(an,"start",N),Oe=Km(an,f,St,x,Me(),Et,j,N,pt,W,F,fn,_,N._startClamp&&"_startClamp")||(d?-.001:0),Ri(Ct)&&(Ct=Ct(N)),cr(Ct)&&!Ct.indexOf("+=")&&(~Ct.indexOf(" ")?Ct=(cr(an)?an.split(" ")[0]:"")+Ct:(dn=ou(Ct.substr(2),St),Ct=cr(an)?an:(_?rt.utils.mapRange(0,_.duration(),_.scrollTrigger.start,_.scrollTrigger.end,Oe):Oe)+dn,ot=f)),Ct=Hm(Ct,"end",N),$e=Math.max(Oe,Km(Ct||(ot?"100% 0":fn),ot,St,x,Me()+dn,dt,vt,N,pt,W,F,fn,_,N._endClamp&&"_endClamp"))||-.001,dn=0,_n=xi;_n--;)xn=Ut[_n]||{},Qn=xn.pin,Qn&&xn.start-xn._pinPush<=Oe&&!_&&xn.end>0&&(En=xn.end-(N._startClamp?Math.max(0,xn.start):xn.start),(Qn===f&&xn.start-xn._pinPush<Oe||Qn===oi)&&isNaN(an)&&(dn+=En*(1-xn.progress)),Qn===d&&(wt+=En));if(Oe+=dn,$e+=dn,N._startClamp&&(N._startClamp+=dn),N._endClamp&&!Hi&&(N._endClamp=$e||-.001,$e=Math.min($e,Kr(T,x))),It=$e-Oe||(Oe-=.01)&&.001,Tn&&(be=rt.utils.clamp(0,1,rt.utils.normalize(Oe,$e,le))),N._pinPush=wt,Et&&dn&&(En={},En[x.a]="+="+dn,oi&&(En[x.p]="-="+Me()),rt.set([Et,dt],En)),d&&!(gd&&N.end>=Kr(T,x)))En=Mr(d),Ar=x===Zn,yi=Me(),zt=parseFloat(Je(x.a))+wt,!fn&&$e>1&&(C=(S?hn.scrollingElement||ur:T).style,C={style:C,value:C["overflow"+x.a.toUpperCase()]},S&&Mr(cn)["overflow"+x.a.toUpperCase()]!=="scroll"&&(C.style["overflow"+x.a.toUpperCase()]="scroll")),hd(d,Xt,En),G=iu(d),Nn=ps(d,!0),ie=F&&fs(T,Ar?Ti:Zn)(),v?(L=[v+x.os2,It+wt+ni],L.t=Xt,_n=v===Jn?fu(d,x)+It+wt:0,_n&&(L.push(x.d,_n+ni),Xt.style.flexBasis!=="auto"&&(Xt.style.flexBasis=_n+ni)),da(L),oi&&Ut.forEach(function(Y){Y.pin===oi&&Y.vars.pinSpacing!==!1&&(Y._subPinOffset=!0)}),F&&Me(le)):(_n=fu(d,x),_n&&Xt.style.flexBasis!=="auto"&&(Xt.style.flexBasis=_n+ni)),F&&(Cn={top:Nn.top+(Ar?yi-Oe:ie)+ni,left:Nn.left+(Ar?ie:yi-Oe)+ni,boxSizing:"border-box",position:"fixed"},Cn[yo]=Cn["max"+pa]=Math.ceil(Nn.width)+ni,Cn[Mo]=Cn["max"+Td]=Math.ceil(Nn.height)+ni,Cn[yr]=Cn[yr+Al]=Cn[yr+Tl]=Cn[yr+Rl]=Cn[yr+El]="0",Cn[Jn]=En[Jn],Cn[Jn+Al]=En[Jn+Al],Cn[Jn+Tl]=En[Jn+Tl],Cn[Jn+Rl]=En[Jn+Rl],Cn[Jn+El]=En[Jn+El],Rn=Oy(gn,Cn,E),Hi&&Me(0)),i?(ze=i._initted,ad(1),i.render(i.duration(),!0,!0),tt=Je(x.a)-zt+It+wt,Z=Math.abs(It-tt)>1,F&&Z&&Rn.splice(Rn.length-2,2),i.render(0,!0,!0),ze||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),ad(0)):tt=It,C&&(C.value?C.style["overflow"+x.a.toUpperCase()]=C.value:C.style.removeProperty("overflow-"+x.a));else if(f&&Me()&&!_)for(Nn=f.parentNode;Nn&&Nn!==cn;)Nn._pinOffset&&(Oe-=Nn._pinOffset,$e-=Nn._pinOffset),Nn=Nn.parentNode;Gr&&Gr.forEach(function(Y){return Y.revert(!1,!0)}),N.start=Oe,N.end=$e,Ve=lt=Hi?le:Me(),!_&&!Hi&&!Ws&&(Ve<le&&Me(le),N.scroll.rec=0),N.revert(!1,!0),ye=Ai(),z&&(ee=-1,z.restart(!0)),Ei=0,i&&A&&(i._initted||oe)&&i.progress()!==oe&&i.progress(oe||0,!0).render(i.time(),!0,!0),(Tn||be!==N.progress||_||p||i&&!i._initted)&&(i&&!A&&(i._initted||be||i.vars.immediateRender!==!1)&&i.totalProgress(_&&Oe<-.001&&!be?rt.utils.normalize(Oe,$e,0):be,!0),N.progress=Tn||(Ve-Oe)/It===be?0:be),d&&v&&(Xt._pinOffset=Math.round(N.progress*tt)),J&&J.invalidate(),isNaN(k)||(k-=rt.getProperty(j,x.p),K-=rt.getProperty(vt,x.p),ru(j,x,k),ru(Et,x,k-(We||0)),ru(vt,x,K),ru(dt,x,K-(We||0))),Tn&&!Hi&&N.update(),u&&!Hi&&!Jt&&(Jt=!0,u(N),Jt=!1)}},N.getVelocity=function(){return(Me()-lt)/(Ai()-xl)*1e3||0},N.endAnimation=function(){_l(N.callbackAnimation),i&&(J?J.progress(1):i.paused()?A||_l(i,N.direction<0,1):_l(i,i.reversed()))},N.labelToScroll=function(fe){return i&&i.labels&&(Oe||N.refresh()||Oe)+i.labels[fe]/i.duration()*It||0},N.getTrailing=function(fe){var Be=Ut.indexOf(N),he=N.direction>0?Ut.slice(0,Be).reverse():Ut.slice(Be+1);return(cr(fe)?he.filter(function(We){return We.vars.preventOverlaps===fe}):he).filter(function(We){return N.direction>0?We.end<=Oe:We.start>=$e})},N.update=function(fe,Be,he){if(!(_&&!he&&!fe)){var We=Hi===!0?le:N.scroll(),St=fe?0:(We-Oe)/It,pt=St<0?0:St>1?1:St||0,fn=N.progress,Tn,dn,wt,Ct,ot,an,oi,xi;if(Be&&(lt=Ve,Ve=_?Me():We,M&&(Ue=De,De=i&&!A?i.totalProgress():pt)),g&&d&&!Ei&&!$c&&br&&(!pt&&Oe<We+(We-lt)/(Ai()-xl)*g?pt=1e-4:pt===1&&$e>We+(We-lt)/(Ai()-xl)*g&&(pt=.9999)),pt!==fn&&N.enabled){if(Tn=N.isActive=!!pt&&pt<1,dn=!!fn&&fn<1,an=Tn!==dn,ot=an||!!pt!=!!fn,N.direction=pt>fn?1:-1,N.progress=pt,ot&&!Ei&&(wt=pt&&!fn?0:pt===1?1:fn===1?2:3,A&&(Ct=!an&&O[wt+1]!=="none"&&O[wt+1]||O[wt],xi=i&&(Ct==="complete"||Ct==="reset"||Ct in i))),U&&(an||xi)&&(xi||h||!i)&&(Ri(U)?U(N):N.getTrailing(U).forEach(function(yi){return yi.endAnimation()})),A||(J&&!Ei&&!$c?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo("totalProgress",pt,i._tTime/i._tDur):(J.vars.totalProgress=pt,J.invalidate().restart())):i&&i.totalProgress(pt,!!(Ei&&(ye||fe)))),d){if(fe&&v&&(Xt.style[v+x.os2]=ut),!F)Ce(Ml(zt+tt*pt));else if(ot){if(oi=!fe&&pt>fn&&$e+1>We&&We+1>=Kr(T,x),E)if(!fe&&(Tn||oi)){var _n=ps(d,!0),En=We-Oe;$m(d,cn,_n.top+(x===Zn?En:0)+ni,_n.left+(x===Zn?0:En)+ni)}else $m(d,Xt);da(Tn||oi?Rn:G),Z&&pt<1&&Tn||Ce(zt+(pt===1&&!oi?tt:0))}}M&&!we.tween&&!Ei&&!$c&&z.restart(!0),a&&(an||P&&pt&&(pt<1||!ld))&&Pl(a.targets).forEach(function(yi){return yi.classList[Tn||P?"add":"remove"](a.className)}),o&&!A&&!fe&&o(N),ot&&!Ei?(A&&(xi&&(Ct==="complete"?i.pause().totalProgress(1):Ct==="reset"?i.restart(!0).pause():Ct==="restart"?i.restart(!0):i[Ct]()),o&&o(N)),(an||!ld)&&(c&&an&&aa(N,c),B[wt]&&aa(N,B[wt]),P&&(pt===1?N.kill(!1,1):B[wt]=0),an||(wt=pt===1?1:3,B[wt]&&aa(N,B[wt]))),b&&!Tn&&Math.abs(N.getVelocity())>(bl(b)?b:2500)&&(_l(N.callbackAnimation),J?J.progress(1):_l(i,Ct==="reverse"?1:!pt,1))):A&&o&&!Ei&&o(N)}if(Ae){var Nn=_?We/_.duration()*(_._caScrollDist||0):We;w(Nn+(j._isFlipped?1:0)),Ae(Nn)}Pe&&Pe(-We/_.duration()*(_._caScrollDist||0))}},N.enable=function(fe,Be){N.enabled||(N.enabled=!0,li(T,"resize",Sl),S||li(T,"scroll",ca),ae&&li(r,"refreshInit",ae),fe!==!1&&(N.progress=be=0,Ve=lt=ee=Me()),Be!==!1&&N.refresh())},N.getTween=function(fe){return fe&&we?we.tween:J},N.setPositions=function(fe,Be,he,We){if(_){var St=_.scrollTrigger,pt=_.duration(),fn=St.end-St.start;fe=St.start+fn*fe/pt,Be=St.start+fn*Be/pt}N.refresh(!1,!1,{start:Vm(fe,he&&!!N._startClamp),end:Vm(Be,he&&!!N._endClamp)},We),N.update()},N.adjustPinSpacing=function(fe){if(L&&fe){var Be=L.indexOf(x.d)+1;L[Be]=parseFloat(L[Be])+fe+ni,L[1]=parseFloat(L[1])+fe+ni,da(L)}},N.disable=function(fe,Be){if(fe!==!1&&N.revert(!0,!0),N.enabled&&(N.enabled=N.isActive=!1,Be||J&&J.pause(),le=0,Ne&&(Ne.uncache=1),ae&&ai(r,"refreshInit",ae),z&&(z.pause(),we.tween&&we.tween.kill()&&(we.tween=0)),!S)){for(var he=Ut.length;he--;)if(Ut[he].scroller===T&&Ut[he]!==N)return;ai(T,"resize",Sl),S||ai(T,"scroll",ca)}},N.kill=function(fe,Be){N.disable(fe,Be),J&&!Be&&J.kill(),l&&delete vd[l];var he=Ut.indexOf(N);he>=0&&Ut.splice(he,1),he===ki&&lu>0&&ki--,he=0,Ut.forEach(function(We){return We.scroller===N.scroller&&(he=1)}),he||Hi||Ws||(N.scroll.rec=0),i&&(i.scrollTrigger=null,fe&&i.revert({kill:!1}),Be||i.kill()),Et&&[Et,dt,j,vt].forEach(function(We){return We.parentNode&&We.parentNode.removeChild(We)}),Cl===N&&(Cl=0),d&&(Ne&&(Ne.uncache=1),he=0,Ut.forEach(function(We){return We.pin===d&&he++}),he||(Ne.spacer=0)),n.onKill&&n.onKill(N)},Ut.push(N),N.enable(!1,!1),Re&&Re(N),i&&i.add&&!It){var de=N.update;N.update=function(){N.update=de,Lt.cache++,Oe||$e||N.refresh()},rt.delayedCall(.01,N.update),It=.01,Oe=$e=0}else N.refresh();d&&Ny()},r.register=function(n){return ua||(rt=n||ag(),og()&&window.document&&r.enable(),ua=yl),ua},r.defaults=function(n){if(n)for(var i in n)tu[i]=n[i];return tu},r.disable=function(n,i){yl=0,Ut.forEach(function(o){return o[i?"kill":"disable"](n)}),ai(Ot,"wheel",ca),ai(hn,"scroll",ca),clearInterval(Kc),ai(hn,"touchcancel",Jr),ai(cn,"touchstart",Jr),jc(ai,hn,"pointerdown,touchstart,mousedown",Gm),jc(ai,hn,"pointerup,touchend,mouseup",Wm),hu.kill(),Qc(ai);for(var s=0;s<Lt.length;s+=3)eu(ai,Lt[s],Lt[s+1]),eu(ai,Lt[s],Lt[s+2])},r.enable=function(){if(Ot=window,hn=document,ur=hn.documentElement,cn=hn.body,rt){if(Pl=rt.utils.toArray,wl=rt.utils.clamp,md=rt.core.context||Jr,ad=rt.core.suppressOverwrites||Jr,Md=Ot.history.scrollRestoration||"auto",_d=Ot.pageYOffset||0,rt.core.globals("ScrollTrigger",r),cn){yl=1,fa=document.createElement("div"),fa.style.height="100vh",fa.style.position="absolute",vg(),Ay(),zn.register(rt),r.isTouch=zn.isTouch,Gs=zn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),pd=zn.isTouch===1,li(Ot,"wheel",ca),yd=[Ot,hn,ur,cn],rt.matchMedia?(r.matchMedia=function(u){var h=rt.matchMedia(),f;for(f in u)h.add(f,u[f]);return h},rt.addEventListener("matchMediaInit",function(){mg(),Ad()}),rt.addEventListener("matchMediaRevert",function(){return pg()}),rt.addEventListener("matchMedia",function(){xo(0,1),To("matchMedia")}),rt.matchMedia().add("(orientation: portrait)",function(){return ud(),ud})):console.warn("Requires GSAP 3.11.0 or later"),ud(),li(hn,"scroll",ca);var n=cn.hasAttribute("style"),i=cn.style,s=i.borderTopStyle,o=rt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=ps(cn),Zn.m=Math.round(a.top+Zn.sc())||0,Ti.m=Math.round(a.left+Ti.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(cn.setAttribute("style",""),cn.removeAttribute("style")),Kc=setInterval(Ym,250),rt.delayedCall(.5,function(){return $c=0}),li(hn,"touchcancel",Jr),li(cn,"touchstart",Jr),jc(li,hn,"pointerdown,touchstart,mousedown",Gm),jc(li,hn,"pointerup,touchend,mouseup",Wm),dd=rt.utils.checkPrefix("transform"),cu.push(dd),ua=Ai(),hu=rt.delayedCall(.2,xo).pause(),ha=[hn,"visibilitychange",function(){var u=Ot.innerWidth,h=Ot.innerHeight;hn.hidden?(zm=u,km=h):(zm!==u||km!==h)&&Sl()},hn,"DOMContentLoaded",xo,Ot,"load",xo,Ot,"resize",Sl],Qc(li),Ut.forEach(function(u){return u.enable(0,1)}),l=0;l<Lt.length;l+=3)eu(ai,Lt[l],Lt[l+1]),eu(ai,Lt[l],Lt[l+2])}else if(hn){var c=function u(){r.enable(),hn.removeEventListener("DOMContentLoaded",u)};hn.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(ld=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Kc)||(Kc=i)&&setInterval(Ym,i),"ignoreMobileResize"in n&&(pd=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Qc(ai)||Qc(li,n.autoRefreshEvents||"none"),ig=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Bi(n),o=Lt.indexOf(s),a=So(s);~o&&Lt.splice(o,a?6:2),i&&(a?Nr.unshift(Ot,i,cn,i,ur,i):Nr.unshift(s,i))},r.clearMatchMedia=function(n){Ut.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(cr(n)?Bi(n):n).getBoundingClientRect(),a=o[s?yo:Mo]*i||0;return s?o.right-a>0&&o.left+a<Ot.innerWidth:o.bottom-a>0&&o.top+a<Ot.innerHeight},r.positionInViewport=function(n,i,s){cr(n)&&(n=Bi(n));var o=n.getBoundingClientRect(),a=o[s?yo:Mo],l=i==null?a/2:i in du?du[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/Ot.innerWidth:(o.top+l)/Ot.innerHeight},r.killAll=function(n){if(Ut.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=wo.killAll||[];wo={},i.forEach(function(s){return s()})}},r})();Bt.version="3.15.1";Bt.saveStyles=function(r){return r?Pl(r).forEach(function(e){if(e&&e.style){var t=lr.indexOf(e);t>=0&&lr.splice(t,5),lr.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),rt.core.getCache(e),md())}}):lr};Bt.revert=function(r,e){return Ad(!r,e)};Bt.create=function(r,e){return new Bt(r,e)};Bt.refresh=function(r){return r?Sl(!0):(ua||Bt.register())&&xo(!0)};Bt.update=function(r){return++Lt.cache&&ms(r===!0?2:0)};Bt.clearScrollMemory=gg;Bt.maxScroll=function(r,e){return Kr(r,e?Ti:Zn)};Bt.getScrollFunc=function(r,e){return fs(Bi(r),e?Ti:Zn)};Bt.getById=function(r){return vd[r]};Bt.getAll=function(){return Ut.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Bt.isScrolling=function(){return!!br};Bt.snapDirectional=Ed;Bt.addEventListener=function(r,e){var t=wo[r]||(wo[r]=[]);~t.indexOf(e)||t.push(e)};Bt.removeEventListener=function(r,e){var t=wo[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Bt.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],f=[],d=rt.delayedCall(i,function(){u(h,f),h=[],f=[]}).pause();return function(v){h.length||d.restart(!0),h.push(v.trigger),f.push(v),s<=h.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Ri(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Ri(s)&&(s=s(),li(Bt,"refresh",function(){return s=e.batchMax()})),Pl(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(Bt.create(c))}),t};var jm=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},fd=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(zn.isTouch?" pinch-zoom":""):"none",e===ur&&r(cn,t)},su={auto:1,scroll:1},zy=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||rt.core.getCache(s),a=Ai(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==cn&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(su[(l=Mr(s)).overflowY]||su[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!So(s)&&(su[(l=Mr(s)).overflowY]||su[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},xg=function(e,t,n,i){return zn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&zy,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&li(hn,zn.eventTypes[0],tg,!1,!0)},onDisable:function(){return ai(hn,zn.eventTypes[0],tg,!0)}})},ky=/(input|label|select|textarea)/i,eg,tg=function(e){var t=ky.test(e.target.tagName);(t||eg)&&(e._gsapAllow=!0,eg=t)},Hy=function(e){_o(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Bi(e.target)||ur,u=rt.core.globals().ScrollSmoother,h=u&&u.get(),f=Gs&&(e.content&&Bi(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=fs(c,Zn),v=fs(c,Ti),p=1,g=(zn.isTouch&&Ot.visualViewport?Ot.visualViewport.scale*Ot.visualViewport.width:Ot.outerWidth)/Ot.innerWidth,m=0,y=Ri(i)?function(){return i(a)}:function(){return i||2.8},P,M,E=xg(c,e.type,!0,s),R=function(){return M=!1},_=Jr,b=Jr,U=function(){l=Kr(c,Zn),b=wl(Gs?1:0,l),n&&(_=wl(0,Kr(c,Ti))),P=bo},x=function(){f._gsap.y=Ml(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},A=function(){if(M){requestAnimationFrame(R);var X=Ml(a.deltaY/2),W=b(d.v-X);if(f&&W!==d.v+d.offset){d.offset=W-d.v;var N=Ml((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+N+", 0, 1)",f._gsap.y=N+"px",d.cacheID=Lt.cache,ms()}return!0}d.offset&&x(),M=!0},T,D,S,F,B=function(){U(),T.isActive()&&T.vars.scrollY>l&&(d()>l?T.progress(1)&&d(l):T.resetTo("scrollY",l))};return f&&rt.set(f,{y:"+=0"}),e.ignoreCheck=function(O){return Gs&&O.type==="touchmove"&&A(O)||p>1.05&&O.type!=="touchstart"||a.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){M=!1;var O=p;p=Ml((Ot.visualViewport&&Ot.visualViewport.scale||1)/g),T.pause(),O!==p&&fd(c,p>1.01?!0:n?!1:"x"),D=v(),S=d(),U(),P=bo},e.onRelease=e.onGestureStart=function(O,X){if(d.offset&&x(),!X)F.restart(!0);else{Lt.cache++;var W=y(),N,ae;n&&(N=v(),ae=N+W*.05*-O.velocityX/.227,W*=jm(v,N,ae,Kr(c,Ti)),T.vars.scrollX=_(ae)),N=d(),ae=N+W*.05*-O.velocityY/.227,W*=jm(d,N,ae,Kr(c,Zn)),T.vars.scrollY=b(ae),T.invalidate().duration(W).play(.01),(Gs&&T.vars.scrollY>=l||N>=l-1)&&rt.to({},{onUpdate:B,duration:W})}o&&o(O)},e.onWheel=function(){T._ts&&T.pause(),Ai()-m>1e3&&(P=0,m=Ai())},e.onChange=function(O,X,W,N,ae){if(bo!==P&&U(),X&&n&&v(_(N[2]===X?D+(O.startX-O.x):v()+X-N[1])),W){d.offset&&x();var Le=ae[2]===W,Ze=Le?S+O.startY-O.y:d()+W-ae[1],ee=b(Ze);Le&&Ze!==ee&&(S+=ee-Ze),d(ee)}(W||X)&&ms()},e.onEnable=function(){fd(c,n?!1:"x"),Bt.addEventListener("refresh",B),li(Ot,"resize",B),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=v.smooth=!1),E.enable()},e.onDisable=function(){fd(c,!0),ai(Ot,"resize",B),Bt.removeEventListener("refresh",B),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new zn(e),a.iOS=Gs,Gs&&!d()&&d(1),Gs&&rt.ticker.add(Jr),F=a._dc,T=rt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:_g(d,d(),function(){return T.pause()})},onUpdate:ms,onComplete:F.vars.onComplete}),a};Bt.sort=function(r){if(Ri(r))return Ut.sort(r);var e=Ot.pageYOffset||0;return Bt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+Ot.innerHeight}),Ut.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Bt.observe=function(r){return new zn(r)};Bt.normalizeScroll=function(r){if(typeof r>"u")return zi;if(r===!0&&zi)return zi.enable();if(r===!1){zi&&zi.kill(),zi=r;return}var e=r instanceof zn?r:Hy(r);return zi&&zi.target===e.target&&zi.kill(),So(e.target)&&(zi=e),e};Bt.core={_getVelocityProp:Jc,_inputObserver:xg,_scrollers:Lt,_proxies:Nr,bridge:{ss:function(){br||To("scrollStart"),br=Ai()},ref:function(){return Ei}}};ag()&&rt.registerPlugin(Bt);var Vr=wc(Tc());var Gg=0,np=1,Wg=2;var nc=1,Xg=2,Oa=3,no=0,qi=1,Hn=2,Oo=0,Ba=1,io=2,ip=3,rp=4,za=5;var Bo=100,qg=101,Yg=102,Zg=103,Jg=104,Kg=200,ka=201,$g=202,Qg=203,sp=204,zo=205,jg=206,ev=207,tv=208,nv=209,iv=210,rv=211,sv=212,ov=213,av=214,Ou=0,Bu=1,zu=2,Ca=3,ku=4,Hu=5,Vu=6,Gu=7,op=0,lv=1,cv=2,ts=0,ap=1,lp=2,cp=3,up=4,hp=5,fp=6,dp=7;var pp=300,ko=301,Ha=302,fh=303,dh=304,Pa=1e3,Wi=1001,Wu=1002,ui=1003,uv=1004;var ic=1005;var Xn=1006,ph=1007;var pr=1008;var Yi=1009,mp=1010,gp=1011,Va=1012,mh=1013,mr=1014,kr=1015,pi=1016,gh=1017,vh=1018,Ho=1020,vp=35902,_p=35899,xp=1021,yp=1022,er=1023,Ss=1026,Ts=1027,rc=1028,_h=1029,ro=1030,xh=1031;var yh=1033,sc=33776,oc=33777,ac=33778,lc=33779,Mh=35840,bh=35841,Sh=35842,wh=35843,Th=36196,Eh=37492,Ah=37496,Rh=37488,Ch=37489,cc=37490,Ph=37491,Ih=37808,Dh=37809,Lh=37810,Nh=37811,Fh=37812,Uh=37813,Oh=37814,Bh=37815,zh=37816,kh=37817,Hh=37818,Vh=37819,Gh=37820,Wh=37821,Xh=36492,qh=36494,Yh=36495,Zh=36283,Jh=36284,uc=36285,Kh=36286;var Ol=2300,Xu=2301,Fu=2302,Jd=2303,Kd=2400,$d=2401,Qd=2402;var hv=3200;var Mp=0,fv=1,Es="",Vi="srgb",Po="srgb-linear",Bl="linear",un="srgb";var Uu=7680;var dv=519,pv=512,mv=513,gv=514,bp=515,vv=516,_v=517,Sp=518,wp=519,xv=35044,Ga=35048;var Tp="300 es",wr=2e3,zl=2001;function Vy(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Gy(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function kl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function yv(){let r=kl("canvas");return r.style.display="block",r}var yg={},Ia=null;function Ep(...r){let e="THREE."+r.shift();Ia?Ia("log",e,...r):console.log(e,...r)}function Mv(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function mt(...r){r=Mv(r);let e="THREE."+r.shift();if(Ia)Ia("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function xt(...r){r=Mv(r);let e="THREE."+r.shift();if(Ia)Ia("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Ul(...r){let e=r.join(" ");e in yg||(yg[e]=!0,mt(...r))}function bv(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Sv={[Ou]:Ou,[zu]:Vu,[ku]:ku,[Ca]:Hu,[Bu]:Bu,[Vu]:zu,[Gu]:Gu,[Hu]:Ca},jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rd=Math.PI/180,qu=180/Math.PI;function hc(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ci[r&255]+Ci[r>>8&255]+Ci[r>>16&255]+Ci[r>>24&255]+"-"+Ci[e&255]+Ci[e>>8&255]+"-"+Ci[e>>16&15|64]+Ci[e>>24&255]+"-"+Ci[t&63|128]+Ci[t>>8&255]+"-"+Ci[t>>16&255]+Ci[t>>24&255]+Ci[n&255]+Ci[n>>8&255]+Ci[n>>16&255]+Ci[n>>24&255]).toLowerCase()}function Ht(r,e,t){return Math.max(e,Math.min(t,r))}function Wy(r,e){return(r%e+e)%e}function Cd(r,e,t){return(1-t)*r+t*e}function wv(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ap(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xy(r,e){if(e.constructor===Float32Array)return r;let t=Ap(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function qy(r,e){if(e.constructor===Float32Array)return r;let t=Ap(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var ct=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tr=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[o+0],d=s[o+1],v=s[o+2],p=s[o+3];if(h!==p||l!==f||c!==d||u!==v){let g=l*f+c*d+u*v+h*p;g<0&&(f=-f,d=-d,v=-v,p=-p,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),P=Math.sin(y);m=Math.sin(m*y)/P,a=Math.sin(a*y)/P,l=l*m+f*a,c=c*m+d*a,u=u*m+v*a,h=h*m+p*a}else{l=l*m+f*a,c=c*m+d*a,u=u*m+v*a,h=h*m+p*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],v=s[o+3];return e[t]=a*v+u*h+l*d-c*f,e[t+1]=l*v+u*f+c*h-a*d,e[t+2]=c*v+u*d+a*f-l*h,e[t+3]=u*v-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),d=l(i/2),v=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"YXZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"ZXY":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"ZYX":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"YZX":this._x=f*u*h+c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h-f*d*v;break;case"XZY":this._x=f*u*h-c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h+f*d*v;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},re=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this.z=Ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this.z=Ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pd.copy(this).projectOnVector(e),this.sub(Pd)}reflect(e){return this.sub(Pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pd=new re,Mg=new Tr,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],v=n[8],p=i[0],g=i[3],m=i[6],y=i[1],P=i[4],M=i[7],E=i[2],R=i[5],_=i[8];return s[0]=o*p+a*y+l*E,s[3]=o*g+a*P+l*R,s[6]=o*m+a*M+l*_,s[1]=c*p+u*y+h*E,s[4]=c*g+u*P+h*R,s[7]=c*m+u*M+h*_,s[2]=f*p+d*y+v*E,s[5]=f*g+d*P+v*R,s[8]=f*m+d*M+v*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,v=t*h+n*f+i*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/v;return e[0]=h*p,e[1]=(i*c-u*n)*p,e[2]=(a*n-i*o)*p,e[3]=f*p,e[4]=(u*t-i*l)*p,e[5]=(i*s-a*t)*p,e[6]=d*p,e[7]=(n*l-c*t)*p,e[8]=(o*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ul("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Id.makeScale(e,t)),this}rotate(e){return Ul("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Id.makeRotation(-e)),this}translate(e,t){return Ul("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Id.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Id=new Mt,bg=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sg=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yy(){let r={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===un&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===un&&(i.r=Ra(i.r),i.g=Ra(i.g),i.b=Ra(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Es?Bl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Po]:{primaries:e,whitePoint:n,transfer:Bl,toXYZ:bg,fromXYZ:Sg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vi},outputColorSpaceConfig:{drawingBufferColorSpace:Vi}},[Vi]:{primaries:e,whitePoint:n,transfer:un,toXYZ:bg,fromXYZ:Sg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vi}}}),r}var Vt=Yy();function bs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ra(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ma,Yu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ma===void 0&&(ma=kl("canvas")),ma.width=e.width,ma.height=e.height;let i=ma.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ma}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=bs(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bs(t[n]/255)*255):t[n]=bs(t[n]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zy=0,Da=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=hc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Dd(i[o].image)):s.push(Dd(i[o]))}else s=Dd(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Dd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Yu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var Jy=0,Ld=new re,Xi=class r extends jr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Wi,i=Wi,s=Xn,o=pr,a=er,l=Yi,c=r.DEFAULT_ANISOTROPY,u=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=hc(),this.name="",this.source=new Da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ld).x}get height(){return this.source.getSize(Ld).y}get depth(){return this.source.getSize(Ld).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pa:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Wu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pa:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Wu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xi.DEFAULT_IMAGE=null;Xi.DEFAULT_MAPPING=pp;Xi.DEFAULT_ANISOTROPY=1;var bn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],v=l[9],p=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-p)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+p)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,M=(d+1)/2,E=(m+1)/2,R=(u+f)/4,_=(h+p)/4,b=(v+g)/4;return P>M&&P>E?P<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(P),i=R/n,s=_/n):M>E?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=R/i,s=b/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=_/s,i=b/s),this.set(n,i,s,t),this}let y=Math.sqrt((g-v)*(g-v)+(h-p)*(h-p)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-v)/y,this.y=(h-p)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this.z=Ht(this.z,e.z,t.z),this.w=Ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this.z=Ht(this.z,e,t),this.w=Ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zu=class extends jr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bn(0,0,e,t),this.scissorTest=!1,this.viewport=new bn(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Xi({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Da(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Zu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hl=class extends Xi{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ui,this.minFilter=ui,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ju=class extends Xi{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ui,this.minFilter=ui,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rn=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,l,c,u,h,f,d,v,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,f,d,v,p,g)}set(e,t,n,i,s,o,a,l,c,u,h,f,d,v,p,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=v,m[11]=p,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ga.setFromMatrixColumn(e,0).length(),s=1/ga.setFromMatrixColumn(e,1).length(),o=1/ga.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,v=a*u,p=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+v*c,t[5]=f-p*c,t[9]=-a*l,t[2]=p-f*c,t[6]=v+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,v=c*u,p=c*h;t[0]=f+p*a,t[4]=v*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-v,t[6]=p+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,v=c*u,p=c*h;t[0]=f-p*a,t[4]=-o*h,t[8]=v+d*a,t[1]=d+v*a,t[5]=o*u,t[9]=p-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,v=a*u,p=a*h;t[0]=l*u,t[4]=v*c-d,t[8]=f*c+p,t[1]=l*h,t[5]=p*c+f,t[9]=d*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,v=a*l,p=a*c;t[0]=l*u,t[4]=p-f*h,t[8]=v*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+v,t[10]=f-p*h}else if(e.order==="XZY"){let f=o*l,d=o*c,v=a*l,p=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+p,t[5]=o*u,t[9]=d*h-v,t[2]=v*h-d,t[6]=a*u,t[10]=p*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ky,e,$y)}lookAt(e,t,n){let i=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),Xs.crossVectors(n,hr),Xs.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),Xs.crossVectors(n,hr)),Xs.normalize(),mu.crossVectors(hr,Xs),i[0]=Xs.x,i[4]=mu.x,i[8]=hr.x,i[1]=Xs.y,i[5]=mu.y,i[9]=hr.y,i[2]=Xs.z,i[6]=mu.z,i[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],v=n[2],p=n[6],g=n[10],m=n[14],y=n[3],P=n[7],M=n[11],E=n[15],R=i[0],_=i[4],b=i[8],U=i[12],x=i[1],A=i[5],T=i[9],D=i[13],S=i[2],F=i[6],B=i[10],O=i[14],X=i[3],W=i[7],N=i[11],ae=i[15];return s[0]=o*R+a*x+l*S+c*X,s[4]=o*_+a*A+l*F+c*W,s[8]=o*b+a*T+l*B+c*N,s[12]=o*U+a*D+l*O+c*ae,s[1]=u*R+h*x+f*S+d*X,s[5]=u*_+h*A+f*F+d*W,s[9]=u*b+h*T+f*B+d*N,s[13]=u*U+h*D+f*O+d*ae,s[2]=v*R+p*x+g*S+m*X,s[6]=v*_+p*A+g*F+m*W,s[10]=v*b+p*T+g*B+m*N,s[14]=v*U+p*D+g*O+m*ae,s[3]=y*R+P*x+M*S+E*X,s[7]=y*_+P*A+M*F+E*W,s[11]=y*b+P*T+M*B+E*N,s[15]=y*U+P*D+M*O+E*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],v=e[3],p=e[7],g=e[11],m=e[15],y=l*d-c*f,P=a*d-c*h,M=a*f-l*h,E=o*d-c*u,R=o*f-l*u,_=o*h-a*u;return t*(p*y-g*P+m*M)-n*(v*y-g*E+m*R)+i*(v*P-p*E+m*_)-s*(v*M-p*R+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],v=e[12],p=e[13],g=e[14],m=e[15],y=t*a-n*o,P=t*l-i*o,M=t*c-s*o,E=n*l-i*a,R=n*c-s*a,_=i*c-s*l,b=u*p-h*v,U=u*g-f*v,x=u*m-d*v,A=h*g-f*p,T=h*m-d*p,D=f*m-d*g,S=y*D-P*T+M*A+E*x-R*U+_*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/S;return e[0]=(a*D-l*T+c*A)*F,e[1]=(i*T-n*D-s*A)*F,e[2]=(p*_-g*R+m*E)*F,e[3]=(f*R-h*_-d*E)*F,e[4]=(l*x-o*D-c*U)*F,e[5]=(t*D-i*x+s*U)*F,e[6]=(g*M-v*_-m*P)*F,e[7]=(u*_-f*M+d*P)*F,e[8]=(o*T-a*x+c*b)*F,e[9]=(n*x-t*T-s*b)*F,e[10]=(v*R-p*M+m*y)*F,e[11]=(h*M-u*R-d*y)*F,e[12]=(a*U-o*A-l*b)*F,e[13]=(t*A-n*U+i*b)*F,e[14]=(p*P-v*E-g*y)*F,e[15]=(u*E-h*P+f*y)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,v=s*h,p=o*u,g=o*h,m=a*h,y=l*c,P=l*u,M=l*h,E=n.x,R=n.y,_=n.z;return i[0]=(1-(p+m))*E,i[1]=(d+M)*E,i[2]=(v-P)*E,i[3]=0,i[4]=(d-M)*R,i[5]=(1-(f+m))*R,i[6]=(g+y)*R,i[7]=0,i[8]=(v+P)*_,i[9]=(g-y)*_,i[10]=(1-(f+p))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=ga.set(i[0],i[1],i[2]).length(),a=ga.set(i[4],i[5],i[6]).length(),l=ga.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Fr.copy(this);let c=1/o,u=1/a,h=1/l;return Fr.elements[0]*=c,Fr.elements[1]*=c,Fr.elements[2]*=c,Fr.elements[4]*=u,Fr.elements[5]*=u,Fr.elements[6]*=u,Fr.elements[8]*=h,Fr.elements[9]*=h,Fr.elements[10]*=h,t.setFromRotationMatrix(Fr),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=wr,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),v,p;if(l)v=s/(o-s),p=o*s/(o-s);else if(a===wr)v=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===zl)v=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=wr,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),v,p;if(l)v=1/(o-s),p=o/(o-s);else if(a===wr)v=-2/(o-s),p=-(o+s)/(o-s);else if(a===zl)v=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ga=new re,Fr=new rn,Ky=new re(0,0,0),$y=new re(1,1,1),Xs=new re,mu=new re,hr=new re,wg=new rn,Tg=new Tr,$s=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tg.setFromEuler(this),this.setFromQuaternion(Tg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$s.DEFAULT_ORDER="XYZ";var La=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qy=0,Eg=new re,va=new Tr,gs=new rn,gu=new re,Dl=new re,jy=new re,e1=new Tr,Ag=new re(1,0,0),Rg=new re(0,1,0),Cg=new re(0,0,1),Pg={type:"added"},t1={type:"removed"},_a={type:"childadded",child:null},Nd={type:"childremoved",child:null},Er=class r extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=hc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new re,t=new $s,n=new Tr,i=new re(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rn},normalMatrix:{value:new Mt}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.multiply(va),this}rotateOnWorldAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.premultiply(va),this}rotateX(e){return this.rotateOnAxis(Ag,e)}rotateY(e){return this.rotateOnAxis(Rg,e)}rotateZ(e){return this.rotateOnAxis(Cg,e)}translateOnAxis(e,t){return Eg.copy(e).applyQuaternion(this.quaternion),this.position.add(Eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ag,e)}translateY(e){return this.translateOnAxis(Rg,e)}translateZ(e){return this.translateOnAxis(Cg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gu.copy(e):gu.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Dl,gu,this.up):gs.lookAt(gu,Dl,this.up),this.quaternion.setFromRotationMatrix(gs),i&&(gs.extractRotation(i.matrixWorld),va.setFromRotationMatrix(gs),this.quaternion.premultiply(va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pg),_a.child=e,this.dispatchEvent(_a),_a.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t1),Nd.child=e,this.dispatchEvent(Nd),Nd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pg),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dl,e,jy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dl,e1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Er.DEFAULT_UP=new re(0,1,0);Er.DEFAULT_MATRIX_AUTO_UPDATE=!0;Er.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qr=class extends Er{constructor(){super(),this.isGroup=!0,this.type="Group"}},n1={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let p of e.hand.values()){let g=t.getJointPose(p,n),m=this._getHandJoint(c,p);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},vu={h:0,s:0,l:0};function Fd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Qt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Vt.workingColorSpace){if(e=Wy(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Fd(o,s,e+1/3),this.g=Fd(o,s,e),this.b=Fd(o,s,e-1/3)}return Vt.colorSpaceToWorking(this,i),this}setStyle(e,t=Vi){function n(s){s!==void 0&&parseFloat(s)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vi){let n=Tv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}copyLinearToSRGB(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vi){return Vt.workingToColorSpace(Pi.copy(this),e),Math.round(Ht(Pi.r*255,0,255))*65536+Math.round(Ht(Pi.g*255,0,255))*256+Math.round(Ht(Pi.b*255,0,255))}getHexString(e=Vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(Pi.copy(this),t);let n=Pi.r,i=Pi.g,s=Pi.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(Pi.copy(this),t),e.r=Pi.r,e.g=Pi.g,e.b=Pi.b,e}getStyle(e=Vi){Vt.workingToColorSpace(Pi.copy(this),e);let t=Pi.r,n=Pi.g,i=Pi.b;return e!==Vi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qs),this.setHSL(qs.h+e,qs.s+t,qs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qs),e.getHSL(vu);let n=Cd(qs.h,vu.h,t),i=Cd(qs.s,vu.s,t),s=Cd(qs.l,vu.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pi=new Qt;Qt.NAMES=Tv;var Io=class extends Er{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $s,this.environmentIntensity=1,this.environmentRotation=new $s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ur=new re,vs=new re,Ud=new re,_s=new re,xa=new re,ya=new re,Ig=new re,Od=new re,Bd=new re,zd=new re,kd=new bn,Hd=new bn,Vd=new bn,Ks=class r{constructor(e=new re,t=new re,n=new re){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ur.subVectors(e,t),i.cross(Ur);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ur.subVectors(i,t),vs.subVectors(n,t),Ud.subVectors(e,t);let o=Ur.dot(Ur),a=Ur.dot(vs),l=Ur.dot(Ud),c=vs.dot(vs),u=vs.dot(Ud),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,v=(o*u-a*l)*f;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_s.x),l.addScaledVector(o,_s.y),l.addScaledVector(a,_s.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return kd.setScalar(0),Hd.setScalar(0),Vd.setScalar(0),kd.fromBufferAttribute(e,t),Hd.fromBufferAttribute(e,n),Vd.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(kd,s.x),o.addScaledVector(Hd,s.y),o.addScaledVector(Vd,s.z),o}static isFrontFacing(e,t,n,i){return Ur.subVectors(n,t),vs.subVectors(e,t),Ur.cross(vs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ur.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Ur.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;xa.subVectors(i,n),ya.subVectors(s,n),Od.subVectors(e,n);let l=xa.dot(Od),c=ya.dot(Od);if(l<=0&&c<=0)return t.copy(n);Bd.subVectors(e,i);let u=xa.dot(Bd),h=ya.dot(Bd);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(xa,o);zd.subVectors(e,s);let d=xa.dot(zd),v=ya.dot(zd);if(v>=0&&d<=v)return t.copy(s);let p=d*c-l*v;if(p<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(ya,a);let g=u*v-d*h;if(g<=0&&h-u>=0&&d-v>=0)return Ig.subVectors(s,i),a=(h-u)/(h-u+(d-v)),t.copy(i).addScaledVector(Ig,a);let m=1/(g+p+f);return o=p*m,a=f*m,t.copy(n).addScaledVector(xa,o).addScaledVector(ya,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},es=class{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Or.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Or.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Or.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Or):Or.fromBufferAttribute(s,o),Or.applyMatrix4(e.matrixWorld),this.expandByPoint(Or);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_u.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_u.copy(n.boundingBox)),_u.applyMatrix4(e.matrixWorld),this.union(_u)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Or),Or.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ll),xu.subVectors(this.max,Ll),Ma.subVectors(e.a,Ll),ba.subVectors(e.b,Ll),Sa.subVectors(e.c,Ll),Ys.subVectors(ba,Ma),Zs.subVectors(Sa,ba),Eo.subVectors(Ma,Sa);let t=[0,-Ys.z,Ys.y,0,-Zs.z,Zs.y,0,-Eo.z,Eo.y,Ys.z,0,-Ys.x,Zs.z,0,-Zs.x,Eo.z,0,-Eo.x,-Ys.y,Ys.x,0,-Zs.y,Zs.x,0,-Eo.y,Eo.x,0];return!Gd(t,Ma,ba,Sa,xu)||(t=[1,0,0,0,1,0,0,0,1],!Gd(t,Ma,ba,Sa,xu))?!1:(yu.crossVectors(Ys,Zs),t=[yu.x,yu.y,yu.z],Gd(t,Ma,ba,Sa,xu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xs=[new re,new re,new re,new re,new re,new re,new re,new re],Or=new re,_u=new es,Ma=new re,ba=new re,Sa=new re,Ys=new re,Zs=new re,Eo=new re,Ll=new re,xu=new re,yu=new re,Ao=new re;function Gd(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ao.fromArray(r,s);let a=i.x*Math.abs(Ao.x)+i.y*Math.abs(Ao.y)+i.z*Math.abs(Ao.z),l=e.dot(Ao),c=t.dot(Ao),u=n.dot(Ao);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ms=i1();function i1(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function r1(r){Math.abs(r)>65504&&mt("DataUtils.toHalfFloat(): Value out of range."),r=Ht(r,-65504,65504),Ms.floatView[0]=r;let e=Ms.uint32View[0],t=e>>23&511;return Ms.baseTable[t]+((e&8388607)>>Ms.shiftTable[t])}function s1(r){let e=r>>10;return Ms.uint32View[0]=Ms.mantissaTable[Ms.offsetTable[e]+(r&1023)]+Ms.exponentTable[e],Ms.floatView[0]}var Vl=class{static toHalfFloat(e){return r1(e)}static fromHalfFloat(e){return s1(e)}},Kn=new re,Mu=new ct,o1=0,ii=class extends jr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xv,this.updateRanges=[],this.gpuType=kr,this.version=0,this._normalizationScale=e!==void 0?Ap(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mu.fromBufferAttribute(this,t),Mu.applyMatrix3(e),this.setXY(t,Mu.x,Mu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xy(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qy(e,this.array)}};var Gl=class extends ii{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wl=class extends ii{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vn=class extends ii{constructor(e,t,n){super(new Float32Array(e),t,n)}},a1=new es,Nl=new re,Wd=new re,Fa=class{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):a1.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nl.subVectors(e,this.center);let t=Nl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Nl,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nl.copy(e.center).add(Wd)),this.expandByPoint(Nl.copy(e.center).sub(Wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},l1=0,Sr=new rn,Xd=new Er,wa=new re,fr=new es,Fl=new es,ci=new re,$n=class r extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=hc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vy(e)?Wl:Gl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sr.makeRotationFromQuaternion(e),this.applyMatrix4(Sr),this}rotateX(e){return Sr.makeRotationX(e),this.applyMatrix4(Sr),this}rotateY(e){return Sr.makeRotationY(e),this.applyMatrix4(Sr),this}rotateZ(e){return Sr.makeRotationZ(e),this.applyMatrix4(Sr),this}translate(e,t,n){return Sr.makeTranslation(e,t,n),this.applyMatrix4(Sr),this}scale(e,t,n){return Sr.makeScale(e,t,n),this.applyMatrix4(Sr),this}lookAt(e){return Xd.lookAt(e),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];fr.setFromBufferAttribute(s),this.morphTargetsRelative?(ci.addVectors(this.boundingBox.min,fr.min),this.boundingBox.expandByPoint(ci),ci.addVectors(this.boundingBox.max,fr.max),this.boundingBox.expandByPoint(ci)):(this.boundingBox.expandByPoint(fr.min),this.boundingBox.expandByPoint(fr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){let n=this.boundingSphere.center;if(fr.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Fl.setFromBufferAttribute(a),this.morphTargetsRelative?(ci.addVectors(fr.min,Fl.min),fr.expandByPoint(ci),ci.addVectors(fr.max,Fl.max),fr.expandByPoint(ci)):(fr.expandByPoint(Fl.min),fr.expandByPoint(Fl.max))}fr.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)ci.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ci));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ci.fromBufferAttribute(a,c),l&&(wa.fromBufferAttribute(e,c),ci.add(wa)),i=Math.max(i,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ii(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new re,l[U]=new re;let u=new re,h=new re,f=new re,d=new ct,v=new ct,p=new ct,g=new re,m=new re;function y(U,x,A){c[U]=c[x]=c[A]=1,u.fromBufferAttribute(n,U),h.fromBufferAttribute(n,x),f.fromBufferAttribute(n,A),d.fromBufferAttribute(s,U),v.fromBufferAttribute(s,x),p.fromBufferAttribute(s,A),h.sub(u),f.sub(u),v.sub(d),p.sub(d);let T=1/(v.x*p.y-p.x*v.y);isFinite(T)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-v.y).multiplyScalar(T),m.copy(f).multiplyScalar(v.x).addScaledVector(h,-p.x).multiplyScalar(T),a[U].add(g),a[x].add(g),a[A].add(g),l[U].add(m),l[x].add(m),l[A].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let U=0,x=P.length;U<x;++U){let A=P[U],T=A.start,D=A.count;for(let S=T,F=T+D;S<F;S+=3)y(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let M=new re,E=new re,R=new re,_=new re;function b(U){R.fromBufferAttribute(i,U),_.copy(R);let x=a[U];M.copy(x),M.sub(R.multiplyScalar(R.dot(x))).normalize(),E.crossVectors(_,x);let T=E.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,T)}for(let U=0,x=n.count;U<x;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ii(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new re,s=new re,o=new re,a=new re,l=new re,c=new re,u=new re,h=new re;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),p=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,v),s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ci.fromBufferAttribute(e,t),ci.normalize(),e.setXYZ(t,ci.x,ci.y,ci.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,v=0;for(let p=0,g=l.length;p<g;p++){a.isInterleavedBufferAttribute?d=l[p]*a.data.stride+a.offset:d=l[p]*u;for(let m=0;m<u;m++)f[v++]=c[d++]}return new ii(f,u,h)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qd=new re,c1=new re,u1=new Mt,Br=class{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=qd.subVectors(n,t).cross(c1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(qd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u1.getNormalMatrix(e),i=this.coplanarPoint(qd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},h1=0,Do=class extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=hc(),this.name="",this.type="Material",this.blending=Ba,this.side=no,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sp,this.blendDst=zo,this.blendEquation=Bo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uu,this.stencilZFail=Uu,this.stencilZPass=Uu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Br().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ys=new re,Yd=new re,bu=new re,Su=new re,Xl=class{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yd.copy(e).add(t).multiplyScalar(.5),bu.copy(t).sub(e).normalize(),Su.copy(this.origin).sub(Yd);let s=e.distanceTo(t)*.5,o=-this.direction.dot(bu),a=Su.dot(this.direction),l=-Su.dot(bu),c=Su.lengthSq(),u=Math.abs(1-o*o),h,f,d,v;if(u>0)if(h=o*l-a,f=o*a-l,v=s*u,h>=0)if(f>=-v)if(f<=v){let p=1/u;h*=p,f*=p,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Yd).addScaledVector(bu,f),d}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),i=ys.dot(ys)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,v=t.x-o.x,p=t.y-o.y,g=t.z-o.z,m=n.x-o.x,y=n.y-o.y,P=n.z-o.z,M=Math.abs(l),E=Math.abs(c),R=Math.abs(u),_,b,U,x,A,T,D,S,F,B,O,X;if(M>=E&&M>=R?(U=l,T=h,F=v,X=m,l>=0?(_=c,b=u,x=f,A=d,D=p,S=g,B=y,O=P):(_=u,b=c,x=d,A=f,D=g,S=p,B=P,O=y)):E>=R?(U=c,T=f,F=p,X=y,c>=0?(_=u,b=l,x=d,A=h,D=g,S=v,B=P,O=m):(_=l,b=u,x=h,A=d,D=v,S=g,B=m,O=P)):(U=u,T=d,F=g,X=P,u>=0?(_=l,b=c,x=h,A=f,D=v,S=p,B=m,O=y):(_=c,b=l,x=f,A=h,D=p,S=v,B=y,O=m)),U===0)return null;let W=_/U,N=b/U,ae=1/U,Le=x-W*T,Ze=A-N*T,ee=D-W*F,ye=S-N*F,be=B-W*X,Me=O-N*X,we=be*ye-Me*ee,Ne=Le*Me-Ze*be,kt=ee*Ze-ye*Le;if(i){if(we<0||Ne<0||kt<0)return null}else if((we<0||Ne<0||kt<0)&&(we>0||Ne>0||kt>0))return null;let Ve=we+Ne+kt;if(Ve===0)return null;let lt=ae*(we*T+Ne*F+kt*X);return(Ve>0?lt<0:lt>0)?null:this.at(lt/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ku=class extends Do{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $s,this.combine=op,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dg=new rn,Ro=new Xl,wu=new Fa,Lg=new re,Tu=new re,Eu=new re,Au=new re,Zd=new re,Ru=new re,Ng=new re,Cu=new re,on=class extends Er{constructor(e=new $n,t=new Ku){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ru.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Zd.fromBufferAttribute(h,e),o?Ru.addScaledVector(Zd,u):Ru.addScaledVector(Zd.sub(t),u))}t.add(Ru)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wu.copy(n.boundingSphere),wu.applyMatrix4(s),Ro.copy(e.ray).recast(e.near),!(wu.containsPoint(Ro.origin)===!1&&(Ro.intersectSphere(wu,Lg)===null||Ro.origin.distanceToSquared(Lg)>(e.far-e.near)**2))&&(Dg.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(Dg),!(n.boundingBox!==null&&Ro.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ro)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,p=f.length;v<p;v++){let g=f[v],m=o[g.materialIndex],y=Math.max(g.start,d.start),P=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,E=P;M<E;M+=3){let R=a.getX(M),_=a.getX(M+1),b=a.getX(M+2);i=Pu(this,m,e,n,c,u,h,R,_,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let v=Math.max(0,d.start),p=Math.min(a.count,d.start+d.count);for(let g=v,m=p;g<m;g+=3){let y=a.getX(g),P=a.getX(g+1),M=a.getX(g+2);i=Pu(this,o,e,n,c,u,h,y,P,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,p=f.length;v<p;v++){let g=f[v],m=o[g.materialIndex],y=Math.max(g.start,d.start),P=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,E=P;M<E;M+=3){let R=M,_=M+1,b=M+2;i=Pu(this,m,e,n,c,u,h,R,_,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let v=Math.max(0,d.start),p=Math.min(l.count,d.start+d.count);for(let g=v,m=p;g<m;g+=3){let y=g,P=g+1,M=g+2;i=Pu(this,o,e,n,c,u,h,y,P,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function f1(r,e,t,n,i,s,o,a){let l;if(e.side===qi?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===no,a),l===null)return null;Cu.copy(a),Cu.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Cu);return c<t.near||c>t.far?null:{distance:c,point:Cu.clone(),object:r}}function Pu(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Tu),r.getVertexPosition(l,Eu),r.getVertexPosition(c,Au);let u=f1(r,e,t,n,Tu,Eu,Au,Ng);if(u){let h=new re;Ks.getBarycoord(Ng,Tu,Eu,Au,h),i&&(u.uv=Ks.getInterpolatedAttribute(i,a,l,c,h,new ct)),s&&(u.uv1=Ks.getInterpolatedAttribute(s,a,l,c,h,new ct)),o&&(u.normal=Ks.getInterpolatedAttribute(o,a,l,c,h,new re),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new re,materialIndex:0};Ks.getNormal(Tu,Eu,Au,f.normal),u.face=f,u.barycoord=h}return u}var Lo=class extends Xi{constructor(e=null,t=1,n=1,i,s,o,a,l,c=ui,u=ui,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ql=class extends ii{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Co=new Fa,d1=new ct(.5,.5),Iu=new re,No=class{constructor(e=new Br,t=new Br,n=new Br,i=new Br,s=new Br,o=new Br){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wr,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],v=s[8],p=s[9],g=s[10],m=s[11],y=s[12],P=s[13],M=s[14],E=s[15];if(i[0].setComponents(c-o,d-u,m-v,E-y).normalize(),i[1].setComponents(c+o,d+u,m+v,E+y).normalize(),i[2].setComponents(c+a,d+h,m+p,E+P).normalize(),i[3].setComponents(c-a,d-h,m-p,E-P).normalize(),n)i[4].setComponents(l,f,g,M).normalize(),i[5].setComponents(c-l,d-f,m-g,E-M).normalize();else if(i[4].setComponents(c-l,d-f,m-g,E-M).normalize(),t===wr)i[5].setComponents(c+l,d+f,m+g,E+M).normalize();else if(t===zl)i[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Co.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Co.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Co)}intersectsSprite(e){Co.center.set(0,0,0);let t=d1.distanceTo(e.center);return Co.radius=.7071067811865476+t,Co.applyMatrix4(e.matrixWorld),this.intersectsSphere(Co)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Iu.x=i.normal.x>0?e.max.x:e.min.x,Iu.y=i.normal.y>0?e.max.y:e.min.y,Iu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Iu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fg=new rn,$u=class r{constructor(){this.coordinateSystem=wr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Fg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new No),n[i].setFromProjectionMatrix(Fg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new No),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Yl=class extends Xi{constructor(e=[],t=ko,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zl=class extends Xi{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zr=class extends Xi{constructor(e,t,n=mr,i,s,o,a=ui,l=ui,c,u=Ss,h=1){if(u!==Ss&&u!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jl=class extends zr{constructor(e,t=mr,n=ko,i,s,o=ui,a=ui,l,c=Ss){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kl=class extends Xi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class r extends $n{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,o,s,0),v("z","y","x",1,-1,n,t,-e,o,s,1),v("x","z","y",1,1,e,n,t,i,o,2),v("x","z","y",1,-1,e,n,-t,i,o,3),v("x","y","z",1,-1,e,t,n,i,s,4),v("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new vn(c,3)),this.setAttribute("normal",new vn(u,3)),this.setAttribute("uv",new vn(h,2));function v(p,g,m,y,P,M,E,R,_,b,U){let x=M/_,A=E/b,T=M/2,D=E/2,S=R/2,F=_+1,B=b+1,O=0,X=0,W=new re;for(let N=0;N<B;N++){let ae=N*A-D;for(let Le=0;Le<F;Le++){let Ze=Le*x-T;W[p]=Ze*y,W[g]=ae*P,W[m]=S,c.push(W.x,W.y,W.z),W[p]=0,W[g]=0,W[m]=R>0?1:-1,u.push(W.x,W.y,W.z),h.push(Le/_),h.push(1-N/b),O+=1}}for(let N=0;N<b;N++)for(let ae=0;ae<_;ae++){let Le=f+ae+F*N,Ze=f+ae+F*(N+1),ee=f+(ae+1)+F*(N+1),ye=f+(ae+1)+F*N;l.push(Le,Ze,ye),l.push(Ze,ee,ye),X+=6}a.addGroup(d,X,U),d+=X,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fi=class r extends $n{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],f=[],d=[],v=0,p=[],g=n/2,m=0;y(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new vn(h,3)),this.setAttribute("normal",new vn(f,3)),this.setAttribute("uv",new vn(d,2));function y(){let M=new re,E=new re,R=0,_=(t-e)/n;for(let b=0;b<=s;b++){let U=[],x=b/s,A=x*(t-e)+e;for(let T=0;T<=i;T++){let D=T/i,S=D*l+a,F=Math.sin(S),B=Math.cos(S);E.x=A*F,E.y=-x*n+g,E.z=A*B,h.push(E.x,E.y,E.z),M.set(F,_,B).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-x),U.push(v++)}p.push(U)}for(let b=0;b<i;b++)for(let U=0;U<s;U++){let x=p[U][b],A=p[U+1][b],T=p[U+1][b+1],D=p[U][b+1];(e>0||U!==0)&&(u.push(x,A,D),R+=3),(t>0||U!==s-1)&&(u.push(A,T,D),R+=3)}c.addGroup(m,R,0),m+=R}function P(M){let E=v,R=new ct,_=new re,b=0,U=M===!0?e:t,x=M===!0?1:-1;for(let T=1;T<=i;T++)h.push(0,g*x,0),f.push(0,x,0),d.push(.5,.5),v++;let A=v;for(let T=0;T<=i;T++){let S=T/i*l+a,F=Math.cos(S),B=Math.sin(S);_.x=U*B,_.y=g*x,_.z=U*F,h.push(_.x,_.y,_.z),f.push(0,x,0),R.x=F*.5+.5,R.y=B*.5*x+.5,d.push(R.x,R.y),v++}for(let T=0;T<i;T++){let D=E+T,S=A+T;M===!0?u.push(S,S+1,D):u.push(S+1,S,D),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $l=class r extends $n{constructor(e=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ht(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new re,f=new ct,d=new re,v=new re,p=new re,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:p.normalize(),l.push(p.x,p.y,p.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.x+=p.x,d.y+=p.y,d.z+=p.z,d.normalize(),l.push(d.x,d.y,d.z),p.copy(v)}for(let y=0;y<=t;y++){let P=n+y*u*i,M=Math.sin(P),E=Math.cos(P);for(let R=0;R<=e.length-1;R++){h.x=e[R].x*M,h.y=e[R].y,h.z=e[R].x*E,o.push(h.x,h.y,h.z),f.x=y/t,f.y=R/(e.length-1),a.push(f.x,f.y);let _=l[3*R+0]*M,b=l[3*R+1],U=l[3*R+0]*E;c.push(_,b,U)}}for(let y=0;y<t;y++)for(let P=0;P<e.length-1;P++){let M=P+y*e.length,E=M,R=M+e.length,_=M+e.length+1,b=M+1;s.push(E,R,b),s.push(_,b,R)}this.setIndex(s),this.setAttribute("position",new vn(o,3)),this.setAttribute("uv",new vn(a,2)),this.setAttribute("normal",new vn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var Fo=class r extends $n{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],v=[],p=[],g=[];for(let m=0;m<u;m++){let y=m*f-o;for(let P=0;P<c;P++){let M=P*h-s;v.push(M,-y,0),p.push(0,0,1),g.push(P/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let P=y+c*m,M=y+c*(m+1),E=y+1+c*(m+1),R=y+1+c*m;d.push(P,M,R),d.push(M,E,R)}this.setIndex(d),this.setAttribute("position",new vn(v,3)),this.setAttribute("normal",new vn(p,3)),this.setAttribute("uv",new vn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Uo=class r extends $n{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new re,f=new re,d=[],v=[],p=[],g=[];for(let m=0;m<=n;m++){let y=[],P=m/n,M=o+P*a,E=e*Math.cos(M),R=Math.sqrt(e*e-E*E),_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let U=b/t,x=i+U*s;h.x=-R*Math.cos(x),h.y=E,h.z=R*Math.sin(x),v.push(h.x,h.y,h.z),f.copy(h).normalize(),p.push(f.x,f.y,f.z),g.push(U+_,1-P),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let P=u[m][y+1],M=u[m][y],E=u[m+1][y],R=u[m+1][y+1];(m!==0||o>0)&&d.push(P,M,R),(m!==n-1||l<Math.PI)&&d.push(M,E,R)}this.setIndex(d),this.setAttribute("position",new vn(v,3)),this.setAttribute("normal",new vn(p,3)),this.setAttribute("uv",new vn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ql=class r extends $n{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],f=new re,d=new re,v=new re;for(let p=0;p<=n;p++){let g=o+p/n*a;for(let m=0;m<=i;m++){let y=m/i*s;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),v.subVectors(d,f).normalize(),u.push(v.x,v.y,v.z),h.push(m/i),h.push(p/n)}}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let m=(i+1)*p+g-1,y=(i+1)*(p-1)+g-1,P=(i+1)*(p-1)+g,M=(i+1)*p+g;l.push(m,y,M),l.push(y,P,M)}this.setIndex(l),this.setAttribute("position",new vn(c,3)),this.setAttribute("normal",new vn(u,3)),this.setAttribute("uv",new vn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Vo(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Ug(i))i.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ug(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ii(r){let e={};for(let t=0;t<r.length;t++){let n=Vo(r[t]);for(let i in n)e[i]=n[i]}return e}function Ug(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function p1(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Rp(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var Ev={clone:Vo,merge:Ii},m1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends Do{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m1,this.fragmentShader=g1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vo(e.uniforms),this.uniformsGroups=p1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new re().fromArray(i.value);break;case"v4":this.uniforms[n].value=new bn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new rn().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qu=class extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ju=class extends Do{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eh=class extends Do{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ta(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Du(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Qs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},th=class extends Qs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kd,endingEnd:Kd}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $d:s=e,a=2*t-n;break;case Qd:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $d:o=e,l=2*n-t;break;case Qd:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(i-t),p=v*v,g=p*v,m=-f*g+2*f*p-f*v,y=(1+f)*g+(-1.5-2*f)*p+(-.5+f)*v+1,P=(-1-d)*g+(1.5+d)*p+.5*v,M=d*g-d*p;for(let E=0;E!==a;++E)s[E]=m*o[u+E]+y*o[c+E]+P*o[l+E]+M*o[h+E];return s}},nh=class extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},ih=class extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rh=class extends Qs{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let v=(n-t)/(i-t),p=1-v;for(let g=0;g!==a;++g)s[g]=o[c+g]*p+o[l+g]*v;return s}let f=a*2,d=e-1;for(let v=0;v!==a;++v){let p=o[c+v],g=o[l+v],m=d*f+v*2,y=h[m],P=h[m+1],M=e*f+v*2,E=u[M],R=u[M+1],_=_1(n,t,y,E,i);s[v]=Av(_,p,P,R,g)}return s}};function Av(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function v1(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function _1(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=Av(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=v1(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var dr=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ta(t,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ta(e.times,Array),values:Ta(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Du(e.settings)&&(n.settings={inTangents:Ta(e.settings.inTangents,Array),outTangents:Ta(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ol:t=this.InterpolantFactoryMethodDiscrete;break;case Xu:t=this.InterpolantFactoryMethodLinear;break;case Fu:t=this.InterpolantFactoryMethodSmooth;break;case Jd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ol;case this.InterpolantFactoryMethodLinear:return Xu;case this.InterpolantFactoryMethodSmooth:return Fu;case this.InterpolantFactoryMethodBezier:return Jd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Du(this.settings)&&(Og(this.settings.inTangents,e),Og(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Du(this.settings)&&(Bg(this.settings.inTangents,e),Bg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){xt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){xt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Gy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){xt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fu,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let v=0;v!==n;++v){let p=t[h+v];if(p!==t[f+v]||p!==t[d+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Du(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Og(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Bg(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}dr.prototype.ValueTypeName="";dr.prototype.TimeBufferType=Float32Array;dr.prototype.ValueBufferType=Float32Array;dr.prototype.DefaultInterpolation=Xu;var js=class extends dr{constructor(e,t,n){super(e,t,n)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Ol;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends dr{constructor(e,t,n,i){super(e,t,n,i)}};sh.prototype.ValueTypeName="color";var oh=class extends dr{constructor(e,t,n,i){super(e,t,n,i)}};oh.prototype.ValueTypeName="number";var ah=class extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Tr.slerpFlat(s,0,o,c-a,o,c,l);return s}},jl=class extends dr{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}};jl.prototype.ValueTypeName="quaternion";jl.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends dr{constructor(e,t,n){super(e,t,n)}};eo.prototype.ValueTypeName="string";eo.prototype.ValueBufferType=Array;eo.prototype.DefaultInterpolation=Ol;eo.prototype.InterpolantFactoryMethodLinear=void 0;eo.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends dr{constructor(e,t,n,i){super(e,t,n,i)}};lh.prototype.ValueTypeName="vector";var ch=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],v=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rv=new ch,uh=class{constructor(e){this.manager=e!==void 0?e:Rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lu=new re,Nu=new Tr,$r=new re,ec=class extends Er{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=wr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lu,Nu,$r),$r.x===1&&$r.y===1&&$r.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Nu,$r.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Lu,Nu,$r),$r.x===1&&$r.y===1&&$r.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Nu,$r.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Js=new re,zg=new ct,kg=new ct,Gi=class extends ec{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qu*2*Math.atan(Math.tan(Rd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Js.x,Js.y).multiplyScalar(-e/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-e/Js.z)}getViewSize(e,t){return this.getViewBounds(e,zg,kg),t.subVectors(kg,zg)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rd*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var to=class extends ec{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ws=class extends $n{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ea=-90,Aa=1,Ua=class extends Er{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Gi(Ea,Aa,e,t);i.layers=this.layers,this.add(i);let s=new Gi(Ea,Aa,e,t);s.layers=this.layers,this.add(s);let o=new Gi(Ea,Aa,e,t);o.layers=this.layers,this.add(o);let a=new Gi(Ea,Aa,e,t);a.layers=this.layers,this.add(a);let l=new Gi(Ea,Aa,e,t);l.layers=this.layers,this.add(l);let c=new Gi(Ea,Aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===wr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=p,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},hh=class extends Gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cp="\\[\\]\\.:\\/",x1=new RegExp("["+Cp+"]","g"),Pp="[^"+Cp+"]",y1="[^"+Cp.replace("\\.","")+"]",M1=/((?:WC+[\/:])*)/.source.replace("WC",Pp),b1=/(WCOD+)?/.source.replace("WCOD",y1),S1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pp),w1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pp),T1=new RegExp("^"+M1+b1+S1+w1+"$"),E1=["material","materials","bones","map"],jd=class{constructor(e,t,n){let i=n||Mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mn=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x1,"")}static parseTrackName(e){let t=T1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);E1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mn.Composite=jd;Mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mn.prototype.GetterByBindingType=[Mn.prototype._getValue_direct,Mn.prototype._getValue_array,Mn.prototype._getValue_arrayElement,Mn.prototype._getValue_toArray];Mn.prototype.SetterByBindingTypeAndVersioning=[[Mn.prototype._setValue_direct,Mn.prototype._setValue_direct_setNeedsUpdate,Mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_array,Mn.prototype._setValue_array_setNeedsUpdate,Mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_arrayElement,Mn.prototype._setValue_arrayElement_setNeedsUpdate,Mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_fromArray,Mn.prototype._setValue_fromArray_setNeedsUpdate,Mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WE=new Float32Array(1);var Hg=new rn,tc=class{constructor(e,t,n=0,i=1/0){this.ray=new Xl(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new La,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):xt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hg),this}intersectObject(e,t=!0,n=[]){return ep(e,this,n,t),n.sort(Vg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)ep(e[i],this,n,t);return n.sort(Vg),n}};function Vg(r,e){return r.distance-e.distance}function ep(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)ep(s[o],e,t,!0)}}var tp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function Ip(r,e,t,n){let i=A1(n);switch(t){case xp:return r*e;case rc:return r*e/i.components*i.byteLength;case _h:return r*e/i.components*i.byteLength;case ro:return r*e*2/i.components*i.byteLength;case xh:return r*e*2/i.components*i.byteLength;case yp:return r*e*3/i.components*i.byteLength;case er:return r*e*4/i.components*i.byteLength;case yh:return r*e*4/i.components*i.byteLength;case sc:case oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ac:case lc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case bh:case wh:return Math.max(r,16)*Math.max(e,8)/4;case Mh:case Sh:return Math.max(r,8)*Math.max(e,8)/2;case Th:case Eh:case Rh:case Ch:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ah:case cc:case Ph:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case zh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case kh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Xh:case qh:case Yh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Zh:case Jh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case uc:case Kh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A1(r){switch(r){case Yi:case mp:return{byteLength:1,components:1};case Va:case gp:case pi:return{byteLength:2,components:1};case gh:case vh:return{byteLength:2,components:4};case mr:case mh:case kr:return{byteLength:4,components:1};case vp:case _p:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Kv(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function C1(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<h.length;d++){let v=h[f],p=h[d];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,h[f]=p)}h.length=f+1;for(let d=0,v=h.length;d<v;d++){let p=h[d];r.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,D1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U1=`#ifdef USE_AOMAP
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
#endif`,O1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B1=`#ifdef USE_BATCHING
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
#endif`,z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G1=`#ifdef USE_IRIDESCENCE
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
#endif`,W1=`#ifdef USE_BUMPMAP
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,eM=`vec3 transformedNormal = objectNormal;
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
#endif`,tM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sM="gl_FragColor = linearToOutputTexel( gl_FragColor );",oM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif`,lM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gM=`#ifdef USE_GRADIENTMAP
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
}`,vM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_M=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yM=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,MM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,EM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,AM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,RM=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,CM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,PM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,DM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,UM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zM=`#if defined( USE_POINTS_UV )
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
#endif`,kM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,WM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XM=`#ifdef USE_MORPHTARGETS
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
#endif`,qM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ZM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$M=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,QM=`#ifdef USE_NORMALMAP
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
#endif`,jM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tb=`#ifdef USE_CLEARCOATMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ab=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ub=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,fb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,db=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
#endif`,yb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sb=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wb=`#ifdef USE_TRANSMISSION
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pb=`uniform sampler2D t2D;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Db=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`,Nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`#include <common>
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
}`,Ub=`#if DEPTH_PACKING == 3200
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
}`,Ob=`#define DISTANCE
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
}`,Bb=`#define DISTANCE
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
void main() {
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hb=`uniform float scale;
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
}`,Gb=`#include <common>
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
}`,Wb=`uniform vec3 diffuse;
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
}`,Xb=`#define LAMBERT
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
}`,Yb=`#define MATCAP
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
}`,Zb=`#define MATCAP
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
}`,Jb=`#define NORMAL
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
}`,Kb=`#define NORMAL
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
}`,$b=`#define PHONG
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
}`,Qb=`#define PHONG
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
}`,jb=`#define STANDARD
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
}`,eS=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,tS=`#define TOON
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
}`,nS=`#define TOON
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
}`,iS=`uniform float size;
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
}`,rS=`uniform vec3 diffuse;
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
}`,sS=`#include <common>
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
}`,oS=`uniform vec3 color;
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
}`,aS=`uniform float rotation;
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
}`,lS=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:P1,alphahash_pars_fragment:I1,alphamap_fragment:D1,alphamap_pars_fragment:L1,alphatest_fragment:N1,alphatest_pars_fragment:F1,aomap_fragment:U1,aomap_pars_fragment:O1,batching_pars_vertex:B1,batching_vertex:z1,begin_vertex:k1,beginnormal_vertex:H1,bsdfs:V1,iridescence_fragment:G1,bumpmap_pars_fragment:W1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:Y1,clipping_planes_vertex:Z1,color_fragment:J1,color_pars_fragment:K1,color_pars_vertex:$1,color_vertex:Q1,common:j1,defaultnormal_vertex:eM,displacementmap_pars_vertex:tM,displacementmap_vertex:nM,emissivemap_fragment:iM,emissivemap_pars_fragment:rM,colorspace_fragment:sM,colorspace_pars_fragment:oM,envmap_fragment:aM,envmap_common_pars_fragment:lM,envmap_pars_fragment:cM,envmap_pars_vertex:uM,envmap_physical_pars_fragment:MM,envmap_vertex:hM,fog_vertex:fM,fog_pars_vertex:dM,fog_fragment:pM,fog_pars_fragment:mM,gradientmap_pars_fragment:gM,lightmap_pars_fragment:vM,lights_lambert_fragment:_M,lights_lambert_pars_fragment:xM,lights_pars_begin:yM,lights_toon_fragment:bM,lights_toon_pars_fragment:SM,lights_phong_fragment:wM,lights_phong_pars_fragment:TM,lights_physical_fragment:EM,lights_physical_pars_fragment:AM,lights_fragment_begin:RM,lights_fragment_maps:CM,lights_fragment_end:PM,lightprobes_pars_fragment:IM,logdepthbuf_fragment:DM,logdepthbuf_pars_fragment:LM,logdepthbuf_pars_vertex:NM,logdepthbuf_vertex:FM,map_fragment:UM,map_pars_fragment:OM,map_particle_fragment:BM,map_particle_pars_fragment:zM,metalnessmap_fragment:kM,metalnessmap_pars_fragment:HM,morphinstance_vertex:VM,morphcolor_vertex:GM,morphnormal_vertex:WM,morphtarget_pars_vertex:XM,morphtarget_vertex:qM,normal_fragment_begin:YM,normal_fragment_maps:ZM,normal_pars_fragment:JM,normal_pars_vertex:KM,normal_vertex:$M,normalmap_pars_fragment:QM,clearcoat_normal_fragment_begin:jM,clearcoat_normal_fragment_maps:eb,clearcoat_pars_fragment:tb,iridescence_pars_fragment:nb,opaque_fragment:ib,packing:rb,premultiplied_alpha_fragment:sb,project_vertex:ob,dithering_fragment:ab,dithering_pars_fragment:lb,roughnessmap_fragment:cb,roughnessmap_pars_fragment:ub,shadowmap_pars_fragment:hb,shadowmap_pars_vertex:fb,shadowmap_vertex:db,shadowmask_pars_fragment:pb,skinbase_vertex:mb,skinning_pars_vertex:gb,skinning_vertex:vb,skinnormal_vertex:_b,specularmap_fragment:xb,specularmap_pars_fragment:yb,tonemapping_fragment:Mb,tonemapping_pars_fragment:bb,transmission_fragment:Sb,transmission_pars_fragment:wb,uv_pars_fragment:Tb,uv_pars_vertex:Eb,uv_vertex:Ab,worldpos_vertex:Rb,background_vert:Cb,background_frag:Pb,backgroundCube_vert:Ib,backgroundCube_frag:Db,cube_vert:Lb,cube_frag:Nb,depth_vert:Fb,depth_frag:Ub,distance_vert:Ob,distance_frag:Bb,equirect_vert:zb,equirect_frag:kb,linedashed_vert:Hb,linedashed_frag:Vb,meshbasic_vert:Gb,meshbasic_frag:Wb,meshlambert_vert:Xb,meshlambert_frag:qb,meshmatcap_vert:Yb,meshmatcap_frag:Zb,meshnormal_vert:Jb,meshnormal_frag:Kb,meshphong_vert:$b,meshphong_frag:Qb,meshphysical_vert:jb,meshphysical_frag:eS,meshtoon_vert:tS,meshtoon_frag:nS,points_vert:iS,points_frag:rS,shadow_vert:sS,shadow_frag:oS,sprite_vert:aS,sprite_frag:lS},qe={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},is={basic:{uniforms:Ii([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Ii([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Ii([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Ii([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Ii([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Ii([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Ii([qe.points,qe.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Ii([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Ii([qe.common,qe.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Ii([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Ii([qe.sprite,qe.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:Ii([qe.common,qe.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:Ii([qe.lights,qe.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};is.physical={uniforms:Ii([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var $h={r:0,b:0,g:0},cS=new rn,$v=new Mt;$v.set(-1,0,0,0,1,0,0,0,1);function uS(r,e,t,n,i,s){let o=new Qt(0),a=i===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let P=y.isScene===!0?y.background:null;if(P&&P.isTexture){let M=y.backgroundBlurriness>0;P=e.get(P,M)}return P}function v(y){let P=!1,M=d(y);M===null?g(o,a):M&&M.isColor&&(g(M,1),P=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,P){let M=d(P);M&&M.isCubeTexture?(c===void 0&&(c=new on(new hi(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Vo(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cS.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($v),c.material.toneMapped=Vt.getTransfer(M.colorSpace)!==un,(u!==M||h!==M.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new on(new Fo(2,2),new di({name:"BackgroundMaterial",uniforms:Vo(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:no,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(M.colorSpace)!==un,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,P){y.getRGB($h,Rp(r)),t.buffers.color.setClear($h.r,$h.g,$h.b,P,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,P=1){o.set(y),a=P,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:v,addToRenderList:p,dispose:m}}function hS(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(A,T,D,S,F){let B=!1,O=h(A,S,D,T);s!==O&&(s=O,c(s.object)),B=d(A,S,D,F),B&&v(A,S,D,F),F!==null&&e.update(F,r.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(A,T,D,S),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return r.createVertexArray()}function c(A){return r.bindVertexArray(A)}function u(A){return r.deleteVertexArray(A)}function h(A,T,D,S){let F=S.wireframe===!0,B=n[T.id];B===void 0&&(B={},n[T.id]=B);let O=A.isInstancedMesh===!0?A.id:0,X=B[O];X===void 0&&(X={},B[O]=X);let W=X[D.id];W===void 0&&(W={},X[D.id]=W);let N=W[F];return N===void 0&&(N=f(l()),W[F]=N),N}function f(A){let T=[],D=[],S=[];for(let F=0;F<t;F++)T[F]=0,D[F]=0,S[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:S,object:A,attributes:{},index:null}}function d(A,T,D,S){let F=s.attributes,B=T.attributes,O=0,X=D.getAttributes();for(let W in X)if(X[W].location>=0){let ae=F[W],Le=B[W];if(Le===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(Le=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(Le=A.instanceColor)),ae===void 0||ae.attribute!==Le||Le&&ae.data!==Le.data)return!0;O++}return s.attributesNum!==O||s.index!==S}function v(A,T,D,S){let F={},B=T.attributes,O=0,X=D.getAttributes();for(let W in X)if(X[W].location>=0){let ae=B[W];ae===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor));let Le={};Le.attribute=ae,ae&&ae.data&&(Le.data=ae.data),F[W]=Le,O++}s.attributes=F,s.attributesNum=O,s.index=S}function p(){let A=s.newAttributes;for(let T=0,D=A.length;T<D;T++)A[T]=0}function g(A){m(A,0)}function m(A,T){let D=s.newAttributes,S=s.enabledAttributes,F=s.attributeDivisors;D[A]=1,S[A]===0&&(r.enableVertexAttribArray(A),S[A]=1),F[A]!==T&&(r.vertexAttribDivisor(A,T),F[A]=T)}function y(){let A=s.newAttributes,T=s.enabledAttributes;for(let D=0,S=T.length;D<S;D++)T[D]!==A[D]&&(r.disableVertexAttribArray(D),T[D]=0)}function P(A,T,D,S,F,B,O){O===!0?r.vertexAttribIPointer(A,T,D,F,B):r.vertexAttribPointer(A,T,D,S,F,B)}function M(A,T,D,S){p();let F=S.attributes,B=D.getAttributes(),O=T.defaultAttributeValues;for(let X in B){let W=B[X];if(W.location>=0){let N=F[X];if(N===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(N=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(N=A.instanceColor)),N!==void 0){let ae=N.normalized,Le=N.itemSize,Ze=e.get(N);if(Ze===void 0)continue;let ee=Ze.buffer,ye=Ze.type,be=Ze.bytesPerElement,Me=ye===r.INT||ye===r.UNSIGNED_INT||N.gpuType===mh;if(N.isInterleavedBufferAttribute){let we=N.data,Ne=we.isInterleavedBuffer===!0?we.stride:we.itemSize,kt=N.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve,we.meshPerAttribute);A.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)g(W.location+Ve);r.bindBuffer(r.ARRAY_BUFFER,ee);for(let Ve=0;Ve<W.locationSize;Ve++)P(W.location+Ve,Le/W.locationSize,ye,ae,Ne*be,(kt+Le/W.locationSize*Ve)*be,Me)}else{if(N.isInstancedBufferAttribute){for(let we=0;we<W.locationSize;we++)m(W.location+we,N.meshPerAttribute);A.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let we=0;we<W.locationSize;we++)g(W.location+we);r.bindBuffer(r.ARRAY_BUFFER,ee);for(let we=0;we<W.locationSize;we++)P(W.location+we,Le/W.locationSize,ye,ae,Le*be,Le/W.locationSize*we*be,Me)}}else if(O!==void 0){let ae=O[X];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(W.location,ae);break;case 3:r.vertexAttrib3fv(W.location,ae);break;case 4:r.vertexAttrib4fv(W.location,ae);break;default:r.vertexAttrib1fv(W.location,ae)}}}}y()}function E(){U();for(let A in n){let T=n[A];for(let D in T){let S=T[D];for(let F in S){let B=S[F];for(let O in B)u(B[O].object),delete B[O];delete S[F]}}delete n[A]}}function R(A){if(n[A.id]===void 0)return;let T=n[A.id];for(let D in T){let S=T[D];for(let F in S){let B=S[F];for(let O in B)u(B[O].object),delete B[O];delete S[F]}}delete n[A.id]}function _(A){for(let T in n){let D=n[T];for(let S in D){let F=D[S];if(F[A.id]===void 0)continue;let B=F[A.id];for(let O in B)u(B[O].object),delete B[O];delete F[A.id]}}}function b(A){for(let T in n){let D=n[T],S=A.isInstancedMesh===!0?A.id:0,F=D[S];if(F!==void 0){for(let B in F){let O=F[B];for(let X in O)u(O[X].object),delete O[X];delete F[B]}delete D[S],Object.keys(D).length===0&&delete n[T]}}}function U(){x(),o=!0,s!==i&&(s=i,c(s.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:U,resetDefaultState:x,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:p,enableAttribute:g,disableUnusedAttributes:y}}function fS(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function dS(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==er&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Yi&&_!==kr&&!b&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(mt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),P=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),R=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:v,maxTextureSize:p,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:P,maxFragmentUniforms:M,maxSamples:E,samples:R}}function pS(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Br,a=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let v=h.clippingPlanes,p=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!i||v===null||v.length===0||s&&!g)s?u(null):c();else{let y=s?0:n,P=y*4,M=m.clippingState||null;l.value=M,M=u(v,f,P,d);for(let E=0;E!==P;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,v){let p=h!==null?h.length:0,g=null;if(p!==0){if(g=l.value,v!==!0||g===null){let m=d+p*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let P=0,M=d;P!==p;++P,M+=4)o.copy(h[P]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,g}}var pc=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hi(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:Vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qi,blending:Oo});s.uniforms.tEquirect.value=t;let o=new on(i,s),a=t.minFilter;return t.minFilter===pr&&(t.minFilter=Xn),new Ua(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Cv=256,mS=3,gS=20,Qv=256,jv=16,vS=3,_S=new re,xS=new Qt,jh=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ua(1,10,null),this._boxMesh=new on(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=_S}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,p=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(e.background=l.getClearColor(xS));let g=new Ua(n,i,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=v,e.background=p,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cv,wv(e))}_fromTexture(e,t){e.mapping===ko||e.mapping===Ha?this._setSize(e.image.length===0?Cv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pv(e,!1,!1),n=Math.log2(e)-mS;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ko||e.mapping===Ha?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Iv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yS(),this._integrationMaterial=MS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/jv);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-vS)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Qv*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bS());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function Pv(r,e,t){return new pc(r,{minFilter:pr,generateMipmaps:e,type:pi,colorSpace:Po,depthBuffer:t})}function mc(r,e,t){return new di({name:r,uniforms:e,vertexShader:Nt.cube_vert,fragmentShader:t,side:qi,blending:Oo,depthTest:!1,depthWrite:!1})}function yS(){return mc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function MS(){return mc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bS(){return mc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Iv(){return mc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Dv(){return mc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function SS(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===fh||d===dh)if(e.has(f)){let v=e.get(f).texture;return a(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let p=new pc(v.height);return p.fromEquirectangularTexture(r,f),e.set(f,p),f.addEventListener("dispose",c),a(p.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,v=d===fh||d===dh,p=d===ko||d===Ha;if(v||p){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new jh(r)),g=v?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return v&&y&&y.height>0||p&&y&&l(y)?(n===null&&(n=new jh(r)),g=v?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===fh?f.mapping=ko:d===dh&&(f.mapping=Ha),f}function l(f){let d=0,v=6;for(let p=0;p<v;p++)f[p]!==void 0&&d++;return d===v}function c(f){let d=f.target;d.removeEventListener("dispose",c);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function wS(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ul("WebGLRenderer: "+n+" extension not supported."),i}}}function TS(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(v=>delete i[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",a),delete i[v.id],o.unregister(v);let p=s.get(v);p&&(e.remove(p),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,p){return i[p.id]!==void 0||(p.addEventListener("dispose",a),i[p.id]=new WeakRef(p),o.register(p,p.id,p),t.memory.geometries++),p}function u(v){let p=v.attributes;for(let g in p)e.update(p[g],r.ARRAY_BUFFER)}function h(v){let p=v.index,g=v.attributes.position,m=0;if(g===void 0)return;let y=p!==null?p.array.length:g.array.length/3-1,P=g.count>=65535?Wl:Gl,M=new P(Math.ceil(y/3)*6,1),E=M.array;if(p!==null){let _=p.array;m=p.version;for(let b=0,U=0;b<y;b+=3){let x=_[b+0],A=_[b+1],T=_[b+2];E[U++]=x,E[U++]=A,E[U++]=A,E[U++]=T,E[U++]=T,E[U++]=x}}else{m=g.version;for(let _=0,b=0;_<y;_+=3){let U=_+0,x=_+1,A=_+2;E[b++]=U,E[b++]=x,E[b++]=x,E[b++]=A,E[b++]=A,E[b++]=U}}M.version=m;let R=s.get(v);R&&e.remove(R),s.set(v,M)}function f(v){let p=s.get(v);if(p){let g=v.index;g!==null&&p.version<g.version&&h(v)}else h(v);return s.get(v)}function d(){for(let v in i){let p=i[v].deref();p!==void 0&&l(p)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function ES(r,e,t){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){r.drawElements(n,f,s,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(r.drawElementsInstanced(n,f,s,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,d);let p=0;for(let g=0;g<d;g++)p+=f[g];t.update(p,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function AS(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function RS(r,e,t){let n=new WeakMap,i=new bn;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let U=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],P=0;d===!0&&(P=1),v===!0&&(P=2),p===!0&&(P=3);let M=a.attributes.position.count*P,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*E*4*h),_=new Hl(R,M,E,h);_.type=kr,_.needsUpdate=!0;let b=P*4;for(let x=0;x<h;x++){let A=g[x],T=m[x],D=y[x],S=M*E*4*x;for(let F=0;F<A.count;F++){let B=F*b;d===!0&&(i.fromBufferAttribute(A,F),R[S+B+0]=i.x,R[S+B+1]=i.y,R[S+B+2]=i.z,R[S+B+3]=0),v===!0&&(i.fromBufferAttribute(T,F),R[S+B+4]=i.x,R[S+B+5]=i.y,R[S+B+6]=i.z,R[S+B+7]=0),p===!0&&(i.fromBufferAttribute(D,F),R[S+B+8]=i.x,R[S+B+9]=i.y,R[S+B+10]=i.z,R[S+B+11]=D.itemSize===4?i.w:1)}}f={count:h,texture:_,size:new ct(M,E)},n.set(a,f),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let p=0;p<c.length;p++)d+=c[p];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function CS(r,e,t,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var PS={[ap]:"LINEAR_TONE_MAPPING",[lp]:"REINHARD_TONE_MAPPING",[cp]:"CINEON_TONE_MAPPING",[up]:"ACES_FILMIC_TONE_MAPPING",[fp]:"AGX_TONE_MAPPING",[dp]:"NEUTRAL_TONE_MAPPING",[hp]:"CUSTOM_TONE_MAPPING"};function IS(r,e,t,n,i,s){let o=new kn(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new $n;u.setAttribute("position",new vn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vn([0,2,0,0,2,0],2));let h=new Qu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new on(u,h),d=new to(-1,1,1,-1,0,1),v=null,p=null,g=!1,m,y=null,P=[],M=!1;this.setSize=function(E,R){o.setSize(E,R),a!==null&&a.setSize(E,R),l!==null&&l.setSize(E,R);for(let _=0;_<P.length;_++){let b=P[_];b.setSize&&b.setSize(E,R)}},this.setEffects=function(E){P=E,M=P.length>0&&P[0].isRenderPass===!0;let R=o.width,_=o.height;P.length>0&&a===null&&(a=new kn(R,_,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new kn(R,_,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&P.some(U=>U.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new zr(R,_),s===!0&&(c.format=Ts,c.type=Ho)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let U=0;U<P.length;U++){let x=P[U];x.setSize&&x.setSize(R,_),b&&x.needsDepthTexture===!0&&x.setDepthTexture&&x.setDepthTexture(c)}},this.begin=function(E,R){if(g||E.toneMapping===ts&&P.length===0)return!1;if(y=R,R!==null){let _=R.width,b=R.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return M===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=ts,!0},this.hasRenderPass=function(){return M},this.end=function(E,R){E.toneMapping=m,g=!0;let _=o,b=a;for(let U=0;U<P.length;U++){let x=P[U];x.enabled!==!1&&(x.render(E,b,_,R),x.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(v!==E.outputColorSpace||p!==E.toneMapping){v=E.outputColorSpace,p=E.toneMapping,h.defines={},Vt.getTransfer(v)===un&&(h.defines.SRGB_TRANSFER="");let U=PS[p];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(y),E.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var e_=new Xi,t_=new zr(1,1),n_=new Jl(1),i_=new Hl,r_=new Ju,s_=new Yl,Lv=[],Nv=[],Fv=new Float32Array(16),Uv=new Float32Array(9),Ov=new Float32Array(4);function Xa(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Lv[i];if(s===void 0&&(s=new Float32Array(i),Lv[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function ri(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function si(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function tf(r,e){let t=Nv[e];t===void 0&&(t=new Int32Array(e),Nv[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function DS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function LS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;r.uniform2fv(this.addr,e),si(t,e)}}function NS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ri(t,e))return;r.uniform3fv(this.addr,e),si(t,e)}}function FS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;r.uniform4fv(this.addr,e),si(t,e)}}function US(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ri(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),si(t,e)}else{if(ri(t,n))return;Ov.set(n),r.uniformMatrix2fv(this.addr,!1,Ov),si(t,n)}}function OS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ri(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),si(t,e)}else{if(ri(t,n))return;Uv.set(n),r.uniformMatrix3fv(this.addr,!1,Uv),si(t,n)}}function BS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ri(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),si(t,e)}else{if(ri(t,n))return;Fv.set(n),r.uniformMatrix4fv(this.addr,!1,Fv),si(t,n)}}function zS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function kS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;r.uniform2iv(this.addr,e),si(t,e)}}function HS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ri(t,e))return;r.uniform3iv(this.addr,e),si(t,e)}}function VS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;r.uniform4iv(this.addr,e),si(t,e)}}function GS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function WS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;r.uniform2uiv(this.addr,e),si(t,e)}}function XS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ri(t,e))return;r.uniform3uiv(this.addr,e),si(t,e)}}function qS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;r.uniform4uiv(this.addr,e),si(t,e)}}function nf(r){return r.version===0&&(r.compareFunction=wp,r.needsUpdate=!0),r}function YS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=nf(t_):s=e_,t.setTexture2D(e||s,i)}function ZS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||r_,i)}function JS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=nf(n_):s=s_,t.setTextureCube(e||s,i)}function KS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||i_,i)}function $S(r){switch(r){case 5126:return DS;case 35664:return LS;case 35665:return NS;case 35666:return FS;case 35674:return US;case 35675:return OS;case 35676:return BS;case 5124:case 35670:return zS;case 35667:case 35671:return kS;case 35668:case 35672:return HS;case 35669:case 35673:return VS;case 5125:return GS;case 36294:return WS;case 36295:return XS;case 36296:return qS;case 35678:case 36198:case 36298:case 36306:case 35682:return YS;case 35679:case 36299:case 36307:return ZS;case 35680:case 36300:case 36308:case 36293:return JS;case 36289:case 36303:case 36311:case 36292:return KS}}function QS(r,e){r.uniform1fv(this.addr,e)}function jS(r,e){let t=Xa(e,this.size,2);r.uniform2fv(this.addr,t)}function ew(r,e){let t=Xa(e,this.size,3);r.uniform3fv(this.addr,t)}function tw(r,e){let t=Xa(e,this.size,4);r.uniform4fv(this.addr,t)}function nw(r,e){let t=Xa(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function iw(r,e){let t=Xa(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function rw(r,e){let t=Xa(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function sw(r,e){r.uniform1iv(this.addr,e)}function ow(r,e){r.uniform2iv(this.addr,e)}function aw(r,e){r.uniform3iv(this.addr,e)}function lw(r,e){r.uniform4iv(this.addr,e)}function cw(r,e){r.uniform1uiv(this.addr,e)}function uw(r,e){r.uniform2uiv(this.addr,e)}function hw(r,e){r.uniform3uiv(this.addr,e)}function fw(r,e){r.uniform4uiv(this.addr,e)}function dw(r,e,t){let n=this.cache,i=e.length,s=tf(t,i);ri(n,s)||(r.uniform1iv(this.addr,s),si(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=nf(t_):o=e_;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function pw(r,e,t){let n=this.cache,i=e.length,s=tf(t,i);ri(n,s)||(r.uniform1iv(this.addr,s),si(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||r_,s[o])}function mw(r,e,t){let n=this.cache,i=e.length,s=tf(t,i);ri(n,s)||(r.uniform1iv(this.addr,s),si(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=nf(n_):o=s_;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function gw(r,e,t){let n=this.cache,i=e.length,s=tf(t,i);ri(n,s)||(r.uniform1iv(this.addr,s),si(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||i_,s[o])}function vw(r){switch(r){case 5126:return QS;case 35664:return jS;case 35665:return ew;case 35666:return tw;case 35674:return nw;case 35675:return iw;case 35676:return rw;case 5124:case 35670:return sw;case 35667:case 35671:return ow;case 35668:case 35672:return aw;case 35669:case 35673:return lw;case 5125:return cw;case 36294:return uw;case 36295:return hw;case 36296:return fw;case 35678:case 36198:case 36298:case 36306:case 35682:return dw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return mw;case 36289:case 36303:case 36311:case 36292:return gw}}var Np=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$S(t.type)}},Fp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vw(t.type)}},Up=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Dp=/(\w+)(\])?(\[|\.)?/g;function Bv(r,e){r.seq.push(e),r.map[e.id]=e}function _w(r,e,t){let n=r.name,i=n.length;for(Dp.lastIndex=0;;){let s=Dp.exec(n),o=Dp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Bv(t,c===void 0?new Np(a,r,e):new Fp(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new Up(a),Bv(t,h)),t=h}}}var Wa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);_w(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function zv(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var xw=37297,yw=0;function Mw(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kv=new Mt;function bw(r){Vt._getMatrix(kv,Vt.workingColorSpace,r);let e=`mat3( ${kv.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(r)){case Bl:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Hv(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Mw(r.getShaderSource(e),a)}else return s}function Sw(r,e){let t=bw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ww={[ap]:"Linear",[lp]:"Reinhard",[cp]:"Cineon",[up]:"ACESFilmic",[fp]:"AgX",[dp]:"Neutral",[hp]:"Custom"};function Tw(r,e){let t=ww[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new re;function Ew(){Vt.getLuminanceCoefficients(Qh);let r=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Aw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function Rw(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cw(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function dc(r){return r!==""}function Vv(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Op(r){return r.replace(Pw,Iw)}function Iw(r,e){let t=Nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Op(t)}var Dw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wv(r){return r.replace(Dw,Lw)}function Lw(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Xv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Nw={[nc]:"SHADOWMAP_TYPE_PCF",[Oa]:"SHADOWMAP_TYPE_VSM"};function Fw(r){return Nw[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uw={[Ha]:"ENVMAP_MODE_REFRACTION"};function Ow(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Uw[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bw={[op]:"ENVMAP_BLENDING_MULTIPLY",[lv]:"ENVMAP_BLENDING_MIX",[cv]:"ENVMAP_BLENDING_ADD"};function zw(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Bw[r.combine]||"ENVMAP_BLENDING_NONE"}function kw(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Fw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ow(t),h=zw(t),f=Aw(t),d=Rw(s),v=i.createProgram(),p,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(dc).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(dc).join(`
`),g.length>0&&(g+=`
`)):(p=[Xv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),g=[Xv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?Nt.tonemapping_pars_fragment:"",t.toneMapping!==ts?Tw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,Sw("linearToOutputTexel",t.outputColorSpace),Ew(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dc).join(`
`)),o=Op(o),o=Vv(o,t),o=Gv(o,t),a=Op(a),a=Vv(a,t),a=Gv(a,t),o=Wv(o),a=Wv(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Tp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+p+o,P=m+g+a,M=zv(i,i.VERTEX_SHADER,y),E=zv(i,i.FRAGMENT_SHADER,P);i.attachShader(v,M),i.attachShader(v,E),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(x){if(r.debug.checkShaderErrors){let A=i.getProgramInfoLog(v)||"",T=i.getShaderInfoLog(M)||"",D=i.getShaderInfoLog(E)||"",S=A.trim(),F=T.trim(),B=D.trim(),O=!0,X=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,M,E);else{let W=Hv(i,M,"vertex"),N=Hv(i,E,"fragment");xt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+S+`
`+W+`
`+N)}else S!==""?mt("WebGLProgram: Program Info Log:",S):(F===""||B==="")&&(X=!1);X&&(x.diagnostics={runnable:O,programLog:S,vertexShader:{log:F,prefix:p},fragmentShader:{log:B,prefix:g}})}i.deleteShader(M),i.deleteShader(E),_=new Wa(i,v),b=Cw(i,v)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(v,xw)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yw++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=E,this}var Hw=0,Bp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zp(e),t.set(e,n)),n}},zp=class{constructor(e){this.id=Hw++,this.code=e,this.usedTimes=0}};function Vw(r){return r===ro||r===cc||r===uc}function Gw(r,e,t,n,i,s){let o=new La,a=new Bp,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,b,U,x,A,T){let D=x.fog,S=A.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?x.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||F,B),X=f[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&mt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let N=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,ae=N!==void 0?N.length:0,Le=0;S.morphAttributes.position!==void 0&&(Le=1),S.morphAttributes.normal!==void 0&&(Le=2),S.morphAttributes.color!==void 0&&(Le=3);let Ze,ee,ye,be;if(X){let he=is[X];Ze=he.vertexShader,ee=he.fragmentShader}else{Ze=_.vertexShader,ee=_.fragmentShader;let he=a.getVertexShaderStage(_),We=a.getFragmentShaderStage(_);a.update(_,he,We),ye=he.id,be=We.id}let Me=r.getRenderTarget(),we=r.state.buffers.depth.getReversed(),Ne=A.isInstancedMesh===!0,kt=A.isBatchedMesh===!0,Ve=!!_.map,lt=!!_.matcap,Oe=!!O,$e=Oe&&O.isPMREMTexture===!0,Et=!!_.aoMap,dt=!!_.lightMap,j=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,et=!!_.displacementMap,Jt=!!_.emissiveMap,It=!!_.metalnessMap,gn=!!_.roughnessMap,Rn=_.anisotropy>0,G=_.clearcoat>0,Xt=_.diffuseRoughness>0,ft=_.dispersion>0,Je=_.retroreflectivity>0,Ce=_.iridescence>0,zt=_.sheen>0,tt=_.transmission>0,ut=Rn&&!!_.anisotropyMap,L=G&&!!_.clearcoatMap,w=G&&!!_.clearcoatNormalMap,Z=G&&!!_.clearcoatRoughnessMap,Ae=Xt&&!!_.diffuseRoughnessMap,pe=Ce&&!!_.iridescenceMap,De=Ce&&!!_.iridescenceThicknessMap,Ue=zt&&!!_.sheenColorMap,J=zt&&!!_.sheenRoughnessMap,ce=!!_.specularMap,me=!!_.specularColorMap,z=!!_.specularIntensityMap,le=tt&&!!_.transmissionMap,oe=tt&&!!_.thicknessMap,Pe=!!_.gradientMap,Re=!!_.alphaMap,Fe=_.alphaTest>0,Te=!!_.alphaHash,ue=!!_.extensions,de=ts;_.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(de=r.toneMapping);let fe=$e?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Be={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Ze,fragmentShader:ee,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:be,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:kt,batchingColor:kt&&A._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&A.instanceColor!==null,instancingMorph:Ne&&A.morphTexture!==null,outputColorSpace:Me===null?r.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:lt,envMap:Oe,envMapMode:Oe&&O.mapping,envMapPMREM:$e,envMapMaxLod:$e?fe.length-1:null,envMapSize:$e?fe[0].width:null,aoMap:Et,lightMap:dt,bumpMap:j,normalMap:vt,displacementMap:et,emissiveMap:Jt,normalMapObjectSpace:vt&&_.normalMapType===fv,normalMapTangentSpace:vt&&_.normalMapType===Mp,packedNormalMap:vt&&_.normalMapType===Mp&&Vw(_.normalMap.format),metalnessMap:It,roughnessMap:gn,anisotropy:Rn,anisotropyMap:ut,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:Xt,diffuseRoughnessMap:Ae,dispersion:ft,retroreflection:Je,iridescence:Ce,iridescenceMap:pe,iridescenceThicknessMap:De,sheen:zt,sheenColorMap:Ue,sheenRoughnessMap:J,specularMap:ce,specularColorMap:me,specularIntensityMap:z,transmission:tt,transmissionMap:le,thicknessMap:oe,gradientMap:Pe,opaque:_.transparent===!1&&_.blending===Ba&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:Fe,alphaHash:Te,combine:_.combine,mapUv:Ve&&d(_.map.channel),aoMapUv:Et&&d(_.aoMap.channel),lightMapUv:dt&&d(_.lightMap.channel),bumpMapUv:j&&d(_.bumpMap.channel),normalMapUv:vt&&d(_.normalMap.channel),displacementMapUv:et&&d(_.displacementMap.channel),emissiveMapUv:Jt&&d(_.emissiveMap.channel),metalnessMapUv:It&&d(_.metalnessMap.channel),roughnessMapUv:gn&&d(_.roughnessMap.channel),anisotropyMapUv:ut&&d(_.anisotropyMap.channel),clearcoatMapUv:L&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:De&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(_.sheenRoughnessMap.channel),specularMapUv:ce&&d(_.specularMap.channel),specularColorMapUv:me&&d(_.specularColorMap.channel),specularIntensityMapUv:z&&d(_.specularIntensityMap.channel),transmissionMapUv:le&&d(_.transmissionMap.channel),thicknessMapUv:oe&&d(_.thicknessMap.channel),alphaMapUv:Re&&d(_.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(vt||Rn),vertexNormals:!!S.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!S.attributes.uv&&(Ve||Re),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||S.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Le,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:T.filter(he=>he.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&U.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&Vt.getTransfer(_.map.colorSpace)===un,decodeVideoTextureEmissive:Jt&&_.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(_.emissiveMap.colorSpace)===un,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Hn,flipSided:_.side===qi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function p(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)b.push(U),b.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(r.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let b=f[_.type],U;if(b){let x=is[b];U=Ev.clone(x.uniforms)}else U=_.uniforms;return U}function P(_,b){let U=u.get(b);return U!==void 0?++U.usedTimes:(U=new kw(r,b,_,i),c.push(U),u.set(b,U)),U}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function R(){a.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:R}}function Ww(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Xw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function qv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Yv(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,v,p,g,m){let y=r[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:v,materialVariant:o(f),groupOrder:p,renderOrder:f.renderOrder,z:g,group:m},r[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=v,y.materialVariant=o(f),y.groupOrder=p,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function l(f,d,v,p,g,m,y){y.reversedDepth===!0&&(g=-g);let P=a(f,d,v,p,g,m);v.transmission>0?n.push(P):v.transparent===!0?i.push(P):t.push(P)}function c(f,d,v,p,g,m){let y=a(f,d,v,p,g,m);v.transmission>0?n.unshift(y):v.transparent===!0?i.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||Xw),n.length>1&&n.sort(d||qv),i.length>1&&i.sort(d||qv)}function h(){for(let f=e,d=r.length;f<d;f++){let v=r[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:h,sort:u}}function qw(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Yv,r.set(n,[o])):i>=s.length?(o=new Yv,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Yw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new re,color:new Qt};break;case"SpotLight":t={position:new re,direction:new re,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":t={color:new Qt,position:new re,halfWidth:new re,halfHeight:new re};break}return r[e.id]=t,t}}}function Zw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Jw=0;function Kw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function $w(r){let e=new Yw,t=Zw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new re);let i=new re,s=new rn,o=new rn;function a(c){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,v=0,p=0,g=0,m=0,y=0,P=0,M=0,E=0,R=0,_=0,b=0,U=0,x=0;c.sort(Kw);for(let T=0,D=c.length;T<D;T++){let S=c[T],F=S.color,B=S.intensity,O=S.distance,X=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===ro?X=S.shadow.map.texture:X=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)u+=F.r*B,h+=F.g*B,f+=F.b*B;else if(S.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(S.sh.coefficients[W],B);x++}else if(S.isSunLight){let W=e.get(S);if(W.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let N=S.shadow,ae=t.get(S);ae.shadowIntensity=N.intensity,ae.shadowBias=N.bias,ae.shadowNormalBias=N.normalBias,ae.shadowRadius=N.radius,ae.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[v]=ae,n.sunShadowMap[v]=X;let Le=N.getViewportCount();for(let Ze=0;Ze<Le;Ze++)n.sunShadowMatrix[p+Ze]=N.getMatrix(Ze),n.sunShadowCascade[p+Ze]=N._cascadeData[Ze];p+=Le,v++}n.sun[d]=W,d++}else if(S.isDirectionalLight){let W=e.get(S);if(W.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let N=S.shadow,ae=t.get(S);ae.shadowIntensity=N.intensity,ae.shadowBias=N.bias,ae.shadowNormalBias=N.normalBias,ae.shadowRadius=N.radius,ae.shadowMapSize=N.mapSize,n.directionalShadow[g]=ae,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=S.shadow.matrix,E++}n.directional[g]=W,g++}else if(S.isSpotLight){let W=e.get(S);W.position.setFromMatrixPosition(S.matrixWorld),W.color.copy(F).multiplyScalar(B),W.distance=O,W.coneCos=Math.cos(S.angle),W.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),W.decay=S.decay,n.spot[y]=W;let N=S.shadow;if(S.map&&(n.spotLightMap[b]=S.map,b++,N.updateMatrices(S),S.castShadow&&U++),n.spotLightMatrix[y]=N.matrix,S.castShadow){let ae=t.get(S);ae.shadowIntensity=N.intensity,ae.shadowBias=N.bias,ae.shadowNormalBias=N.normalBias,ae.shadowRadius=N.radius,ae.shadowMapSize=N.mapSize,n.spotShadow[y]=ae,n.spotShadowMap[y]=X,_++}y++}else if(S.isRectAreaLight){let W=e.get(S);W.color.copy(F).multiplyScalar(B),W.halfWidth.set(S.width*.5,0,0),W.halfHeight.set(0,S.height*.5,0),n.rectArea[P]=W,P++}else if(S.isPointLight){let W=e.get(S);if(W.color.copy(S.color).multiplyScalar(S.intensity),W.distance=S.distance,W.decay=S.decay,S.castShadow){let N=S.shadow,ae=t.get(S);ae.shadowIntensity=N.intensity,ae.shadowBias=N.bias,ae.shadowNormalBias=N.normalBias,ae.shadowRadius=N.radius,ae.shadowMapSize=N.mapSize,ae.shadowCameraNear=N.camera.near,ae.shadowCameraFar=N.camera.far,n.pointShadow[m]=ae,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=S.shadow.matrix,R++}n.point[m]=W,m++}else if(S.isHemisphereLight){let W=e.get(S);W.skyColor.copy(S.color).multiplyScalar(B),W.groundColor.copy(S.groundColor).multiplyScalar(B),n.hemi[M]=W,M++}}P>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==P||A.hemiLength!==M||A.numSunShadows!==v||A.numDirectionalShadows!==E||A.numPointShadows!==R||A.numSpotShadows!==_||A.numSpotMaps!==b||A.numLightProbes!==x)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=P,n.point.length=m,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=x,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=y,A.rectAreaLength=P,A.hemiLength=M,A.numSunShadows=v,A.numDirectionalShadows=E,A.numPointShadows=R,A.numSpotShadows=_,A.numSpotMaps=b,A.numLightProbes=x,n.version=Jw++)}function l(c,u){let h=0,f=0,d=0,v=0,p=0,g=0,m=u.matrixWorldInverse;for(let y=0,P=c.length;y<P;y++){let M=c[y];if(M.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),f++}else if(M.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),v++}else if(M.isRectAreaLight){let E=n.rectArea[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Zv(r){let e=new $w(r),t=[],n=[],i=[];function s(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Qw(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new Zv(r),e.set(i,[a])):s>=o.length?(a=new Zv(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eT=`uniform sampler2D shadow_pass;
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
}`,tT=[new re(1,0,0),new re(-1,0,0),new re(0,1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1)],nT=[new re(0,-1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1),new re(0,-1,0),new re(0,-1,0)],Jv=new rn,fc=new re,Lp=new re;function iT(r,e,t){let n=new No,i=new ct,s=new ct,o=new bn,a=new ju,l=new eh,c={},u=t.maxTextureSize,h={[no]:qi,[qi]:no,[Hn]:Hn},f=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:jw,fragmentShader:eT}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new $n;v.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new on(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let m=this.type;this.render=function(R,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===Xg&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nc);let U=r.getRenderTarget(),x=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),T=r.state;T.setBlending(Oo),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let D=m!==this.type;D&&_.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(F=>F.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,F=R.length;S<F;S++){let B=R[S],O=B.shadow;if(O===void 0){mt("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let X=O.getFrameExtents();i.multiply(X),s.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/X.x),i.x=s.x*X.x,O.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/X.y),i.y=s.y*X.y,O.mapSize.y=s.y));let W=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Oa){if(B.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new kn(i.x,i.y,{format:ro,type:pi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new zr(i.x,i.y,kr),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=Ss,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ui,O.map.depthTexture.magFilter=ui}else B.isPointLight?(O.map=new pc(i.x),O.map.depthTexture=new Jl(i.x,mr)):(O.map=new kn(i.x,i.y),O.map.depthTexture=new zr(i.x,i.y,mr)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=Ss,this.type===nc?(O.map.depthTexture.compareFunction=W?Sp:bp,O.map.depthTexture.minFilter=Xn,O.map.depthTexture.magFilter=Xn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ui,O.map.depthTexture.magFilter=ui);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let N=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,b);let ae=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let Le=0;Le<N;Le++){let Ze=O.getCamera(Le);if(B.isPointLight){let ee=O.camera,ye=O.matrix,be=B.distance||ee.far;be!==ee.far&&(ee.far=be,ee.updateProjectionMatrix()),fc.setFromMatrixPosition(B.matrixWorld),ee.position.copy(fc),Lp.copy(ee.position),Lp.add(tT[Le]),ee.up.copy(nT[Le]),ee.lookAt(Lp),ee.updateMatrixWorld(),ye.makeTranslation(-fc.x,-fc.y,-fc.z),Jv.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Jv,ee.coordinateSystem,ee.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,Le),r.clear();else{Le===0&&(r.setRenderTarget(O.map),r.clear());let ee=O.getViewport(Le);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),T.viewport(o)}n=O.getFrustum(Le),M(_,b,Ze,B,ae,this.type)}O.isPointLightShadow!==!0&&this.type===Oa&&y(O,b),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(U,x,A)};function y(R,_){let b=e.update(p);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new kn(i.x,i.y,{format:ro,type:pi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(_,null,b,f,p,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(_,null,b,d,p,null)}function P(R,_,b,U){let x=null,A=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)x=A;else if(x=b.isPointLight===!0?l:a,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let T=x.uuid,D=_.uuid,S=c[T];S===void 0&&(S={},c[T]=S);let F=S[D];F===void 0&&(F=x.clone(),S[D]=F,_.addEventListener("dispose",E)),x=F}if(x.visible=_.visible,x.wireframe=_.wireframe,U===Oa?x.side=_.shadowSide!==null?_.shadowSide:_.side:x.side=_.shadowSide!==null?_.shadowSide:h[_.side],x.alphaMap=_.alphaMap,x.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,x.map=_.map,x.clipShadows=_.clipShadows,x.clippingPlanes=_.clippingPlanes,x.clipIntersection=_.clipIntersection,x.displacementMap=_.displacementMap,x.displacementScale=_.displacementScale,x.displacementBias=_.displacementBias,x.wireframeLinewidth=_.wireframeLinewidth,x.linewidth=_.linewidth,b.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let T=r.properties.get(x);T.light=b}return x}function M(R,_,b,U,x,A){if(R.visible===!1)return;if(R.layers.test(x)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&A===Oa)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);let S=e.update(R),F=R.material;if(Array.isArray(F)){let B=S.groups;for(let O=0,X=B.length;O<X;O++){let W=B[O],N=F[W.materialIndex];if(N&&N.visible){let ae=P(R,N,U,A);R.onBeforeShadow(r,R,_,b,S,ae,W),r.renderBufferDirect(b,null,S,ae,R,W),R.onAfterShadow(r,R,_,b,S,ae,W)}}}else if(F.visible){let B=P(R,F,U,A);R.onBeforeShadow(r,R,_,b,S,B,null),r.renderBufferDirect(b,null,S,B,R,null),R.onAfterShadow(r,R,_,b,S,B,null)}}let D=R.children;for(let S=0,F=D.length;S<F;S++)M(D[S],_,b,U,x,A)}function E(R){R.target.removeEventListener("dispose",E);for(let b in c){let U=c[b],x=R.target.uuid;x in U&&(U[x].dispose(),delete U[x])}}}function rT(r,e){function t(){let z=!1,le=new bn,oe=null,Pe=new bn(0,0,0,0);return{setMask:function(Re){oe!==Re&&!z&&(r.colorMask(Re,Re,Re,Re),oe=Re)},setLocked:function(Re){z=Re},setClear:function(Re,Fe,Te,ue,de){de===!0&&(Re*=ue,Fe*=ue,Te*=ue),le.set(Re,Fe,Te,ue),Pe.equals(le)===!1&&(r.clearColor(Re,Fe,Te,ue),Pe.copy(le))},reset:function(){z=!1,oe=null,Pe.set(-1,0,0,0)}}}function n(){let z=!1,le=!1,oe=null,Pe=null,Re=null;return{setReversed:function(Fe){if(le!==Fe){let Te=e.get("EXT_clip_control");Fe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),le=Fe;let ue=Re;Re=null,this.setClear(ue)}},getReversed:function(){return le},setTest:function(Fe){Fe?we(r.DEPTH_TEST):Ne(r.DEPTH_TEST)},setMask:function(Fe){oe!==Fe&&!z&&(r.depthMask(Fe),oe=Fe)},setFunc:function(Fe){if(le&&(Fe=Sv[Fe]),Pe!==Fe){switch(Fe){case Ou:r.depthFunc(r.NEVER);break;case Bu:r.depthFunc(r.ALWAYS);break;case zu:r.depthFunc(r.LESS);break;case Ca:r.depthFunc(r.LEQUAL);break;case ku:r.depthFunc(r.EQUAL);break;case Hu:r.depthFunc(r.GEQUAL);break;case Vu:r.depthFunc(r.GREATER);break;case Gu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Pe=Fe}},setLocked:function(Fe){z=Fe},setClear:function(Fe){Re!==Fe&&(Re=Fe,le&&(Fe=1-Fe),r.clearDepth(Fe))},reset:function(){z=!1,oe=null,Pe=null,Re=null,le=!1}}}function i(){let z=!1,le=null,oe=null,Pe=null,Re=null,Fe=null,Te=null,ue=null,de=null;return{setTest:function(fe){z||(fe?we(r.STENCIL_TEST):Ne(r.STENCIL_TEST))},setMask:function(fe){le!==fe&&!z&&(r.stencilMask(fe),le=fe)},setFunc:function(fe,Be,he){(oe!==fe||Pe!==Be||Re!==he)&&(r.stencilFunc(fe,Be,he),oe=fe,Pe=Be,Re=he)},setOp:function(fe,Be,he){(Fe!==fe||Te!==Be||ue!==he)&&(r.stencilOp(fe,Be,he),Fe=fe,Te=Be,ue=he)},setLocked:function(fe){z=fe},setClear:function(fe){de!==fe&&(r.clearStencil(fe),de=fe)},reset:function(){z=!1,le=null,oe=null,Pe=null,Re=null,Fe=null,Te=null,ue=null,de=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,v=[],p=null,g=!1,m=null,y=null,P=null,M=null,E=null,R=null,_=null,b=new Qt(0,0,0),U=0,x=!1,A=null,T=null,D=null,S=null,F=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=X>=2);let N=null,ae={},Le=r.getParameter(r.SCISSOR_BOX),Ze=r.getParameter(r.VIEWPORT),ee=new bn().fromArray(Le),ye=new bn().fromArray(Ze);function be(z,le,oe,Pe){let Re=new Uint8Array(4),Fe=r.createTexture();r.bindTexture(z,Fe),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Te=0;Te<oe;Te++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(le,0,r.RGBA,1,1,Pe,0,r.RGBA,r.UNSIGNED_BYTE,Re):r.texImage2D(le+Te,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Re);return Fe}let Me={};Me[r.TEXTURE_2D]=be(r.TEXTURE_2D,r.TEXTURE_2D,1),Me[r.TEXTURE_CUBE_MAP]=be(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[r.TEXTURE_2D_ARRAY]=be(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Me[r.TEXTURE_3D]=be(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(r.DEPTH_TEST),o.setFunc(Ca),j(!1),vt(np),we(r.CULL_FACE),Et(Oo);function we(z){u[z]!==!0&&(r.enable(z),u[z]=!0)}function Ne(z){u[z]!==!1&&(r.disable(z),u[z]=!1)}function kt(z,le){return f[z]!==le?(r.bindFramebuffer(z,le),f[z]=le,z===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=le),z===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=le),!0):!1}function Ve(z,le){let oe=v,Pe=!1;if(z){oe=d.get(le),oe===void 0&&(oe=[],d.set(le,oe));let Re=z.textures;if(oe.length!==Re.length||oe[0]!==r.COLOR_ATTACHMENT0){for(let Fe=0,Te=Re.length;Fe<Te;Fe++)oe[Fe]=r.COLOR_ATTACHMENT0+Fe;oe.length=Re.length,Pe=!0}}else oe[0]!==r.BACK&&(oe[0]=r.BACK,Pe=!0);Pe&&r.drawBuffers(oe)}function lt(z){return p!==z?(r.useProgram(z),p=z,!0):!1}let Oe={[Bo]:r.FUNC_ADD,[qg]:r.FUNC_SUBTRACT,[Yg]:r.FUNC_REVERSE_SUBTRACT};Oe[Zg]=r.MIN,Oe[Jg]=r.MAX;let $e={[Kg]:r.ZERO,[ka]:r.ONE,[$g]:r.SRC_COLOR,[sp]:r.SRC_ALPHA,[iv]:r.SRC_ALPHA_SATURATE,[tv]:r.DST_COLOR,[jg]:r.DST_ALPHA,[Qg]:r.ONE_MINUS_SRC_COLOR,[zo]:r.ONE_MINUS_SRC_ALPHA,[nv]:r.ONE_MINUS_DST_COLOR,[ev]:r.ONE_MINUS_DST_ALPHA,[rv]:r.CONSTANT_COLOR,[sv]:r.ONE_MINUS_CONSTANT_COLOR,[ov]:r.CONSTANT_ALPHA,[av]:r.ONE_MINUS_CONSTANT_ALPHA};function Et(z,le,oe,Pe,Re,Fe,Te,ue,de,fe){if(z===Oo){g===!0&&(Ne(r.BLEND),g=!1);return}if(g===!1&&(we(r.BLEND),g=!0),z!==za){if(z!==m||fe!==x){if((y!==Bo||E!==Bo)&&(r.blendEquation(r.FUNC_ADD),y=Bo,E=Bo),fe)switch(z){case Ba:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case io:r.blendFunc(r.ONE,r.ONE);break;case ip:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case rp:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:xt("WebGLState: Invalid blending: ",z);break}else switch(z){case Ba:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case io:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ip:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rp:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",z);break}P=null,M=null,R=null,_=null,b.set(0,0,0),U=0,m=z,x=fe}return}Re=Re||le,Fe=Fe||oe,Te=Te||Pe,(le!==y||Re!==E)&&(r.blendEquationSeparate(Oe[le],Oe[Re]),y=le,E=Re),(oe!==P||Pe!==M||Fe!==R||Te!==_)&&(r.blendFuncSeparate($e[oe],$e[Pe],$e[Fe],$e[Te]),P=oe,M=Pe,R=Fe,_=Te),(ue.equals(b)===!1||de!==U)&&(r.blendColor(ue.r,ue.g,ue.b,de),b.copy(ue),U=de),m=z,x=!1}function dt(z,le){z.side===Hn?Ne(r.CULL_FACE):we(r.CULL_FACE);let oe=z.side===qi;le&&(oe=!oe),j(oe),z.blending===Ba&&z.transparent===!1?Et(Oo):Et(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let Pe=z.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Jt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?we(r.SAMPLE_ALPHA_TO_COVERAGE):Ne(r.SAMPLE_ALPHA_TO_COVERAGE)}function j(z){A!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),A=z)}function vt(z){z!==Gg?(we(r.CULL_FACE),z!==T&&(z===np?r.cullFace(r.BACK):z===Wg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ne(r.CULL_FACE),T=z}function et(z){z!==D&&(O&&r.lineWidth(z),D=z)}function Jt(z,le,oe){z?(we(r.POLYGON_OFFSET_FILL),(S!==le||F!==oe)&&(S=le,F=oe,o.getReversed()&&(le=-le,oe=-oe),r.polygonOffset(le,oe))):Ne(r.POLYGON_OFFSET_FILL)}function It(z){z?we(r.SCISSOR_TEST):Ne(r.SCISSOR_TEST)}function gn(z){z===void 0&&(z=r.TEXTURE0+B-1),N!==z&&(r.activeTexture(z),N=z)}function Rn(z,le,oe){oe===void 0&&(N===null?oe=r.TEXTURE0+B-1:oe=N);let Pe=ae[oe];Pe===void 0&&(Pe={type:void 0,texture:void 0},ae[oe]=Pe),(Pe.type!==z||Pe.texture!==le)&&(N!==oe&&(r.activeTexture(oe),N=oe),r.bindTexture(z,le||Me[z]),Pe.type=z,Pe.texture=le)}function G(){let z=ae[N];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Xt(){try{r.compressedTexImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function ft(){try{r.compressedTexImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function Je(){try{r.texSubImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function Ce(){try{r.texSubImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function zt(){try{r.compressedTexSubImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function tt(){try{r.compressedTexSubImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function ut(){try{r.texStorage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function L(){try{r.texStorage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function w(){try{r.texImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function Z(){try{r.texImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function Ae(z){return h[z]!==void 0?h[z]:r.getParameter(z)}function pe(z,le){h[z]!==le&&(r.pixelStorei(z,le),h[z]=le)}function De(z){ee.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),ee.copy(z))}function Ue(z){ye.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),ye.copy(z))}function J(z,le){let oe=c.get(le);oe===void 0&&(oe=new WeakMap,c.set(le,oe));let Pe=oe.get(z);Pe===void 0&&(Pe=r.getUniformBlockIndex(le,z.name),r.uniformBlockBinding(le,Pe,Pe),oe.set(z,Pe))}function ce(z,le,oe){let Re=c.get(le).get(z);l[Re]!==oe&&(r.bindBufferBase(r.UNIFORM_BUFFER,Re,oe),l[Re]=oe)}function me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},N=null,ae={},f={},l={},d=new WeakMap,v=[],p=null,g=!1,m=null,y=null,P=null,M=null,E=null,R=null,_=null,b=new Qt(0,0,0),U=0,x=!1,A=null,T=null,D=null,S=null,F=null,ee.set(0,0,r.canvas.width,r.canvas.height),ye.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:we,disable:Ne,bindFramebuffer:kt,drawBuffers:Ve,useProgram:lt,setBlending:Et,setMaterial:dt,setFlipSided:j,setCullFace:vt,setLineWidth:et,setPolygonOffset:Jt,setScissorTest:It,activeTexture:gn,bindTexture:Rn,unbindTexture:G,compressedTexImage2D:Xt,compressedTexImage3D:ft,texImage2D:w,texImage3D:Z,pixelStorei:pe,getParameter:Ae,updateUBOMapping:J,uniformBlockBinding:ce,texStorage2D:ut,texStorage3D:L,texSubImage2D:Je,texSubImage3D:Ce,compressedTexSubImage2D:zt,compressedTexSubImage3D:tt,scissor:De,viewport:Ue,reset:me}}function sT(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap,h=new Set,f,d=new WeakMap,v=new Set,p=new FinalizationRegistry(L=>v.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return g?new OffscreenCanvas(L,w):kl("canvas")}function y(L,w,Z){let Ae=1,pe=ut(L);if((pe.width>Z||pe.height>Z)&&(Ae=Z/Math.max(pe.width,pe.height)),Ae<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let De=Math.floor(Ae*pe.width),Ue=Math.floor(Ae*pe.height);f===void 0&&(f=m(De,Ue));let J=w?m(De,Ue):f;return J.width=De,J.height=Ue,J.getContext("2d").drawImage(L,0,0,De,Ue),mt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+De+"x"+Ue+")."),J}else return"data"in L&&mt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),L;return L}function P(L){return L.generateMipmaps}function M(L){r.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function R(L,w,Z,Ae,pe,De=!1){if(L!==null){if(r[L]!==void 0)return r[L];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ue;Ae&&(Ue=e.get("EXT_texture_norm16"),Ue||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===r.RED&&(Z===r.FLOAT&&(J=r.R32F),Z===r.HALF_FLOAT&&(J=r.R16F),Z===r.UNSIGNED_BYTE&&(J=r.R8),Z===r.UNSIGNED_SHORT&&Ue&&(J=Ue.R16_EXT),Z===r.SHORT&&Ue&&(J=Ue.R16_SNORM_EXT)),w===r.RED_INTEGER&&(Z===r.UNSIGNED_BYTE&&(J=r.R8UI),Z===r.UNSIGNED_SHORT&&(J=r.R16UI),Z===r.UNSIGNED_INT&&(J=r.R32UI),Z===r.BYTE&&(J=r.R8I),Z===r.SHORT&&(J=r.R16I),Z===r.INT&&(J=r.R32I)),w===r.RG&&(Z===r.FLOAT&&(J=r.RG32F),Z===r.HALF_FLOAT&&(J=r.RG16F),Z===r.UNSIGNED_BYTE&&(J=r.RG8),Z===r.UNSIGNED_SHORT&&Ue&&(J=Ue.RG16_EXT),Z===r.SHORT&&Ue&&(J=Ue.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(Z===r.UNSIGNED_BYTE&&(J=r.RG8UI),Z===r.UNSIGNED_SHORT&&(J=r.RG16UI),Z===r.UNSIGNED_INT&&(J=r.RG32UI),Z===r.BYTE&&(J=r.RG8I),Z===r.SHORT&&(J=r.RG16I),Z===r.INT&&(J=r.RG32I)),w===r.RGB_INTEGER&&(Z===r.UNSIGNED_BYTE&&(J=r.RGB8UI),Z===r.UNSIGNED_SHORT&&(J=r.RGB16UI),Z===r.UNSIGNED_INT&&(J=r.RGB32UI),Z===r.BYTE&&(J=r.RGB8I),Z===r.SHORT&&(J=r.RGB16I),Z===r.INT&&(J=r.RGB32I)),w===r.RGBA_INTEGER&&(Z===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),Z===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),Z===r.UNSIGNED_INT&&(J=r.RGBA32UI),Z===r.BYTE&&(J=r.RGBA8I),Z===r.SHORT&&(J=r.RGBA16I),Z===r.INT&&(J=r.RGBA32I)),w===r.RGB&&(Z===r.UNSIGNED_SHORT&&Ue&&(J=Ue.RGB16_EXT),Z===r.SHORT&&Ue&&(J=Ue.RGB16_SNORM_EXT),Z===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),Z===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),w===r.RGBA){let ce=De?Bl:Vt.getTransfer(pe);Z===r.FLOAT&&(J=r.RGBA32F),Z===r.HALF_FLOAT&&(J=r.RGBA16F),Z===r.UNSIGNED_BYTE&&(J=ce===un?r.SRGB8_ALPHA8:r.RGBA8),Z===r.UNSIGNED_SHORT&&Ue&&(J=Ue.RGBA16_EXT),Z===r.SHORT&&Ue&&(J=Ue.RGBA16_SNORM_EXT),Z===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),Z===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(L,w){let Z;return L?w===null||w===mr||w===Ho?Z=r.DEPTH24_STENCIL8:w===kr?Z=r.DEPTH32F_STENCIL8:w===Va&&(Z=r.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===mr||w===Ho?Z=r.DEPTH_COMPONENT24:w===kr?Z=r.DEPTH_COMPONENT32F:w===Va&&(Z=r.DEPTH_COMPONENT16),Z}function b(L,w){return P(L)===!0||L.isFramebufferTexture&&L.minFilter!==ui&&L.minFilter!==Xn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function U(L){let w=new WeakRef(L);n.get(L).__ref=w,v.add(w),p.register(L,w,w)}function x(L){let w=n.get(L).__ref;w!==void 0&&(v.delete(w),p.unregister(w))}function A(L){D(L.target)}function T(L){S(L.target)}function D(L){L.removeEventListener("dispose",A),x(L),B(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function S(L){L.removeEventListener("dispose",T),x(L),X(L)}function F(){for(let L of v){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?S(w):D(w))}v.clear(),h.clear()}function B(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Z=L.source,Ae=d.get(Z);if(Ae){let pe=Ae[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&O(L),Object.keys(Ae).length===0&&d.delete(Z)}n.remove(L)}function O(L){let w=n.get(L);r.deleteTexture(w.__webglTexture);let Z=L.source,Ae=d.get(Z);delete Ae[w.__cacheKey],o.memory.textures--}function X(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&D(Z),L.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(w.__webglFramebuffer[pe]))for(let De=0;De<w.__webglFramebuffer[pe].length;De++)r.deleteFramebuffer(w.__webglFramebuffer[pe][De]);else r.deleteFramebuffer(w.__webglFramebuffer[pe]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[pe])}else{if(Array.isArray(w.__webglFramebuffer))for(let pe=0;pe<w.__webglFramebuffer.length;pe++)r.deleteFramebuffer(w.__webglFramebuffer[pe]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pe=0;pe<w.__webglColorRenderbuffer.length;pe++)w.__webglColorRenderbuffer[pe]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[pe]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Ae=L.textures;for(let pe=0,De=Ae.length;pe<De;pe++){let Ue=n.get(Ae[pe]);Ue.__webglTexture&&(r.deleteTexture(Ue.__webglTexture),o.memory.textures--),n.remove(Ae[pe])}n.remove(L)}let W=0;function N(){W=0}function ae(){return W}function Le(L){W=L}function Ze(){let L=W;return L>=i.maxTextures&&mt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,L}function ee(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function ye(L,w){let Z=n.get(L);if(L.isVideoTexture&&zt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let Ae=L.image;if(Ae===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(Z,L,w);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Z.__webglTexture,r.TEXTURE0+w)}function be(L,w){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){dt(Z,L,w);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,Z.__webglTexture,r.TEXTURE0+w)}function Me(L,w){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){dt(Z,L,w);return}t.bindTexture(r.TEXTURE_3D,Z.__webglTexture,r.TEXTURE0+w)}function we(L,w){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){j(Z,L,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture,r.TEXTURE0+w)}let Ne={[Pa]:r.REPEAT,[Wi]:r.CLAMP_TO_EDGE,[Wu]:r.MIRRORED_REPEAT},kt={[ui]:r.NEAREST,[uv]:r.NEAREST_MIPMAP_NEAREST,[ic]:r.NEAREST_MIPMAP_LINEAR,[Xn]:r.LINEAR,[ph]:r.LINEAR_MIPMAP_NEAREST,[pr]:r.LINEAR_MIPMAP_LINEAR},Ve={[pv]:r.NEVER,[wp]:r.ALWAYS,[mv]:r.LESS,[bp]:r.LEQUAL,[gv]:r.EQUAL,[Sp]:r.GEQUAL,[vv]:r.GREATER,[_v]:r.NOTEQUAL};function lt(L,w){if(w.type===kr&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Xn||w.magFilter===ph||w.magFilter===ic||w.magFilter===pr||w.minFilter===Xn||w.minFilter===ph||w.minFilter===ic||w.minFilter===pr)&&mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,Ne[w.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Ne[w.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Ne[w.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,kt[w.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,kt[w.minFilter]),w.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ui||w.minFilter!==ic&&w.minFilter!==pr||w.type===kr&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Oe(L,w){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",A),U(w));let Ae=w.source,pe=d.get(Ae);pe===void 0&&(pe={},d.set(Ae,pe));let De=ee(w);if(De!==L.__cacheKey){pe[De]===void 0&&(pe[De]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),pe[De].usedTimes++;let Ue=pe[L.__cacheKey];Ue!==void 0&&(pe[L.__cacheKey].usedTimes--,Ue.usedTimes===0&&O(w)),L.__cacheKey=De,L.__webglTexture=pe[De].texture}return Z}function $e(L,w,Z){return Math.floor(Math.floor(L/Z)/w)}function Et(L,w,Z,Ae){let De=L.updateRanges;if(De.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,Z,Ae,w.data);else{De.sort((z,le)=>z.start-le.start);let Ue=0;for(let z=1;z<De.length;z++){let le=De[Ue],oe=De[z],Pe=le.start+le.count,Re=$e(oe.start,w.width,4),Fe=$e(le.start,w.width,4);oe.start<=Pe+1&&Re===Fe&&$e(oe.start+oe.count-1,w.width,4)===Re?le.count=Math.max(le.count,oe.start+oe.count-le.start):(++Ue,De[Ue]=oe)}De.length=Ue+1;let J=t.getParameter(r.UNPACK_ROW_LENGTH),ce=t.getParameter(r.UNPACK_SKIP_PIXELS),me=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let z=0,le=De.length;z<le;z++){let oe=De[z],Pe=Math.floor(oe.start/4),Re=Math.ceil(oe.count/4),Fe=Pe%w.width,Te=Math.floor(Pe/w.width),ue=Re,de=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(r.TEXTURE_2D,0,Fe,Te,ue,de,Z,Ae,w.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,J),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(r.UNPACK_SKIP_ROWS,me)}}function dt(L,w,Z){let Ae=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Ae=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Ae=r.TEXTURE_3D);let pe=Oe(L,w),De=w.source;t.bindTexture(Ae,L.__webglTexture,r.TEXTURE0+Z);let Ue=n.get(De);if(De.version!==Ue.__version||pe===!0){if(t.activeTexture(r.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let de=Vt.getPrimaries(Vt.workingColorSpace),fe=w.colorSpace===Es?null:Vt.getPrimaries(w.colorSpace),Be=w.colorSpace===Es||de===fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let ce=y(w.image,!1,i.maxTextureSize);ce=tt(w,ce);let me=s.convert(w.format,w.colorSpace),z=s.convert(w.type),le=R(w.internalFormat,me,z,w.normalized,w.colorSpace,w.isVideoTexture);lt(Ae,w);let oe,Pe=w.mipmaps,Re=w.isVideoTexture!==!0,Fe=Ue.__version===void 0||pe===!0,Te=De.dataReady,ue=b(w,ce);if(w.isDepthTexture)le=_(w.format===Ts,w.type),Fe&&(Re?t.texStorage2D(r.TEXTURE_2D,1,le,ce.width,ce.height):t.texImage2D(r.TEXTURE_2D,0,le,ce.width,ce.height,0,me,z,null));else if(w.isDataTexture)if(Pe.length>0){Re&&Fe&&t.texStorage2D(r.TEXTURE_2D,ue,le,Pe[0].width,Pe[0].height);for(let de=0,fe=Pe.length;de<fe;de++)oe=Pe[de],Re?Te&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,oe.width,oe.height,me,z,oe.data):t.texImage2D(r.TEXTURE_2D,de,le,oe.width,oe.height,0,me,z,oe.data);w.generateMipmaps=!1}else Re?(Fe&&t.texStorage2D(r.TEXTURE_2D,ue,le,ce.width,ce.height),Te&&Et(w,ce,me,z)):t.texImage2D(r.TEXTURE_2D,0,le,ce.width,ce.height,0,me,z,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Re&&Fe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,le,Pe[0].width,Pe[0].height,ce.depth);for(let de=0,fe=Pe.length;de<fe;de++)if(oe=Pe[de],w.format!==er)if(me!==null)if(Re){if(Te)if(w.layerUpdates.size>0){let Be=Ip(oe.width,oe.height,w.format,w.type);for(let he of w.layerUpdates){let We=oe.data.subarray(he*Be/oe.data.BYTES_PER_ELEMENT,(he+1)*Be/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,he,oe.width,oe.height,1,me,We)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,0,oe.width,oe.height,ce.depth,me,oe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,de,le,oe.width,oe.height,ce.depth,0,oe.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Te&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,0,oe.width,oe.height,ce.depth,me,z,oe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,de,le,oe.width,oe.height,ce.depth,0,me,z,oe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Re&&Fe&&t.texStorage2D(r.TEXTURE_2D,ue,le,Pe[0].width,Pe[0].height);for(let de=0,fe=Pe.length;de<fe;de++)oe=Pe[de],w.format!==er?me!==null?Re?Te&&t.compressedTexSubImage2D(r.TEXTURE_2D,de,0,0,oe.width,oe.height,me,oe.data):t.compressedTexImage2D(r.TEXTURE_2D,de,le,oe.width,oe.height,0,oe.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Te&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,oe.width,oe.height,me,z,oe.data):t.texImage2D(r.TEXTURE_2D,de,le,oe.width,oe.height,0,me,z,oe.data)}else if(w.isDataArrayTexture)if(Re){if(Fe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,le,ce.width,ce.height,ce.depth),Te)if(w.layerUpdates.size>0){let de=Ip(ce.width,ce.height,w.format,w.type);for(let fe of w.layerUpdates){let Be=ce.data.subarray(fe*de/ce.data.BYTES_PER_ELEMENT,(fe+1)*de/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,fe,ce.width,ce.height,1,me,z,Be)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,me,z,ce.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,le,ce.width,ce.height,ce.depth,0,me,z,ce.data);else if(w.isData3DTexture)Re?(Fe&&t.texStorage3D(r.TEXTURE_3D,ue,le,ce.width,ce.height,ce.depth),Te&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,me,z,ce.data)):t.texImage3D(r.TEXTURE_3D,0,le,ce.width,ce.height,ce.depth,0,me,z,ce.data);else if(w.isFramebufferTexture){if(Fe)if(Re)t.texStorage2D(r.TEXTURE_2D,ue,le,ce.width,ce.height);else{let de=ce.width,fe=ce.height;for(let Be=0;Be<ue;Be++)t.texImage2D(r.TEXTURE_2D,Be,le,de,fe,0,me,z,null),de>>=1,fe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){let de=r.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ce.parentNode!==de){de.appendChild(ce),h.add(w),de.onpaint=fe=>{let Be=fe.changedElements;for(let he of h)Be.includes(he.image)&&(he.needsUpdate=!0)},de.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ce);else{let Be=r.RGBA,he=r.RGBA,We=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Be,he,We,ce)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Re&&Fe){let de=ut(Pe[0]);t.texStorage2D(r.TEXTURE_2D,ue,le,de.width,de.height)}for(let de=0,fe=Pe.length;de<fe;de++)oe=Pe[de],Re?Te&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,me,z,oe):t.texImage2D(r.TEXTURE_2D,de,le,me,z,oe);w.generateMipmaps=!1}else if(Re){if(Fe){let de=ut(ce);t.texStorage2D(r.TEXTURE_2D,ue,le,de.width,de.height)}Te&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,me,z,ce)}else t.texImage2D(r.TEXTURE_2D,0,le,me,z,ce);P(w)&&w.mipmapsAutoUpdate===!0&&M(Ae),Ue.__version=De.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function j(L,w,Z){if(w.image.length!==6)return;let Ae=Oe(L,w),pe=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+Z);let De=n.get(pe);if(pe.version!==De.__version||Ae===!0){t.activeTexture(r.TEXTURE0+Z);let Ue=Vt.getPrimaries(Vt.workingColorSpace),J=w.colorSpace===Es?null:Vt.getPrimaries(w.colorSpace),ce=w.colorSpace===Es||Ue===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let me=w.isCompressedTexture||w.image[0].isCompressedTexture,z=w.image[0]&&w.image[0].isDataTexture,le=[];for(let he=0;he<6;he++)!me&&!z?le[he]=y(w.image[he],!0,i.maxCubemapSize):le[he]=z?w.image[he].image:w.image[he],le[he]=tt(w,le[he]);let oe=le[0],Pe=s.convert(w.format,w.colorSpace),Re=s.convert(w.type),Fe=R(w.internalFormat,Pe,Re,w.normalized,w.colorSpace),Te=w.isVideoTexture!==!0,ue=De.__version===void 0||Ae===!0,de=pe.dataReady,fe=b(w,oe);lt(r.TEXTURE_CUBE_MAP,w);let Be;if(w.isDepthTexture){if(Fe=_(w.format===Ts,w.type),ue)if(Te)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Fe,oe.width,oe.height);else for(let he=0;he<6;he++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Fe,oe.width,oe.height,0,Pe,Re,null)}else if(me){Te&&ue&&t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Fe,oe.width,oe.height);for(let he=0;he<6;he++){Be=le[he].mipmaps;for(let We=0;We<Be.length;We++){let St=Be[We];w.format!==er?Pe!==null?Te?de&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,0,0,St.width,St.height,Pe,St.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,Fe,St.width,St.height,0,St.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,0,0,St.width,St.height,Pe,Re,St.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,Fe,St.width,St.height,0,Pe,Re,St.data)}}}else{if(Be=w.mipmaps,Te&&ue){Be.length>0&&fe++;let he=ut(le[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Fe,he.width,he.height)}for(let he=0;he<6;he++)if(z){Te?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,le[he].width,le[he].height,Pe,Re,le[he].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Fe,le[he].width,le[he].height,0,Pe,Re,le[he].data);for(let We=0;We<Be.length;We++){let pt=Be[We].image[he].image;Te?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,0,0,pt.width,pt.height,Pe,Re,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,Fe,pt.width,pt.height,0,Pe,Re,pt.data)}}else{Te?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Pe,Re,le[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Fe,Pe,Re,le[he]);for(let We=0;We<Be.length;We++){let St=Be[We];Te?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,0,0,Pe,Re,St.image[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,Fe,Pe,Re,St.image[he])}}}P(w)&&w.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),De.__version=pe.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function vt(L,w,Z,Ae,pe,De){let Ue=s.convert(Z.format,Z.colorSpace),J=s.convert(Z.type),ce=R(Z.internalFormat,Ue,J,Z.normalized,Z.colorSpace),me=n.get(w),z=n.get(Z);if(z.__renderTarget=w,!me.__hasExternalTextures){let le=Math.max(1,w.width>>De),oe=Math.max(1,w.height>>De);pe===r.TEXTURE_3D||pe===r.TEXTURE_2D_ARRAY?t.texImage3D(pe,De,ce,le,oe,w.depth,0,Ue,J,null):t.texImage2D(pe,De,ce,le,oe,0,Ue,J,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Ce(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ae,pe,z.__webglTexture,0,Je(w)):(pe===r.TEXTURE_2D||pe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Ae,pe,z.__webglTexture,De),t.bindFramebuffer(r.FRAMEBUFFER,null)}function et(L,w,Z){if(r.bindRenderbuffer(r.RENDERBUFFER,L),w.depthBuffer){let Ae=w.depthTexture,pe=Ae&&Ae.isDepthTexture?Ae.type:null,De=_(w.stencilBuffer,pe),Ue=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Ce(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Je(w),De,w.width,w.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Je(w),De,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,De,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ue,r.RENDERBUFFER,L)}else{let Ae=w.textures;for(let pe=0;pe<Ae.length;pe++){let De=Ae[pe],Ue=s.convert(De.format,De.colorSpace),J=s.convert(De.type),ce=R(De.internalFormat,Ue,J,De.normalized,De.colorSpace);Ce(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Je(w),ce,w.width,w.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Je(w),ce,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ce,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Jt(L,w,Z){let Ae=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(w.depthTexture);pe.__renderTarget=w;let De=Ae?w.depthTexture.image[0]:w.depthTexture.image;(!pe.__webglTexture||De.width!==w.width||De.height!==w.height)&&(De.width=w.width,De.height=w.height,w.depthTexture.needsUpdate=!0),Ae?we(w.depthTexture,0):ye(w.depthTexture,0);let Ue=pe.__webglTexture,J=Je(w),ce=Ae?r.TEXTURE_CUBE_MAP_POSITIVE_X+Z:r.TEXTURE_2D,me=w.depthTexture.format===Ts?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ss)Ce(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,ce,Ue,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,me,ce,Ue,0);else if(w.depthTexture.format===Ts)Ce(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,ce,Ue,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,me,ce,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(L){let w=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let Ae=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Ae){let pe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Ae.removeEventListener("dispose",pe)};Ae.addEventListener("dispose",pe),w.__depthDisposeCallback=pe}w.__boundDepthTexture=Ae}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let Ae=0;Ae<6;Ae++)Jt(w.__webglFramebuffer[Ae],L,Ae);else L.texture.mipmaps.length>0?Jt(w.__webglFramebuffer[0],L,0):Jt(w.__webglFramebuffer,L,0);else if(Z){w.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[Ae]),w.__webglDepthbuffer[Ae]===void 0)w.__webglDepthbuffer[Ae]=r.createRenderbuffer(),et(w.__webglDepthbuffer[Ae],L,!1);else{let pe=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,De=w.__webglDepthbuffer[Ae];r.bindRenderbuffer(r.RENDERBUFFER,De),r.framebufferRenderbuffer(r.FRAMEBUFFER,pe,r.RENDERBUFFER,De)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),et(w.__webglDepthbuffer,L,!1);else{let pe=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,De=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,De),r.framebufferRenderbuffer(r.FRAMEBUFFER,pe,r.RENDERBUFFER,De)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function gn(L,w,Z){let Ae=n.get(L);w!==void 0&&vt(Ae.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Z!==void 0&&It(L)}function Rn(L){let w=L.texture,Z=n.get(L),Ae=n.get(w);L.addEventListener("dispose",T),U(L);let pe=L.textures,De=L.isWebGLCubeRenderTarget===!0,Ue=pe.length>1;if(Ue||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=r.createTexture()),Ae.__version=w.version,o.memory.textures++),De){Z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){Z.__webglFramebuffer[J]=[];for(let ce=0;ce<w.mipmaps.length;ce++)Z.__webglFramebuffer[J][ce]=r.createFramebuffer()}else Z.__webglFramebuffer[J]=r.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)Z.__webglFramebuffer[J]=r.createFramebuffer()}else Z.__webglFramebuffer=r.createFramebuffer();if(Ue)for(let J=0,ce=pe.length;J<ce;J++){let me=n.get(pe[J]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&Ce(L)===!1){Z.__webglMultisampledFramebuffer=r.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let J=0;J<pe.length;J++){let ce=pe[J];Z.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Z.__webglColorRenderbuffer[J]);let me=s.convert(ce.format,ce.colorSpace),z=s.convert(ce.type),le=R(ce.internalFormat,me,z,ce.normalized,ce.colorSpace,L.isXRRenderTarget===!0),oe=Je(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,le,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,Z.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=r.createRenderbuffer(),et(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(De){t.bindTexture(r.TEXTURE_CUBE_MAP,Ae.__webglTexture),lt(r.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let ce=0;ce<w.mipmaps.length;ce++)vt(Z.__webglFramebuffer[J][ce],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce);else vt(Z.__webglFramebuffer[J],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);P(w)?M(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let J=0,ce=pe.length;J<ce;J++){let me=pe[J],z=n.get(me),le=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(le,z.__webglTexture),lt(le,me),vt(Z.__webglFramebuffer,L,me,r.COLOR_ATTACHMENT0+J,le,0),P(me)&&M(le)}t.unbindTexture()}else{let J=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(J,Ae.__webglTexture),lt(J,w),w.mipmaps.length>0)for(let ce=0;ce<w.mipmaps.length;ce++)vt(Z.__webglFramebuffer[ce],L,w,r.COLOR_ATTACHMENT0,J,ce);else vt(Z.__webglFramebuffer,L,w,r.COLOR_ATTACHMENT0,J,0);P(w)?M(J):w.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&It(L)}function G(L){let w=L.textures;for(let Z=0,Ae=w.length;Z<Ae;Z++){let pe=w[Z];if(P(pe)&&pe.mipmapsAutoUpdate===!0){let De=E(L),Ue=n.get(pe).__webglTexture;t.bindTexture(De,Ue),M(De),t.unbindTexture()}}}let Xt=[];function ft(L){if(L.samples>0){if(Ce(L)===!1){let w=L.textures,Z=L.width,Ae=L.height,pe=r.COLOR_BUFFER_BIT,De=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ue=n.get(L),J=w.length>1;if(J)for(let me=0;me<w.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let me=0;me<w.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pe|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pe|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ue.__webglColorRenderbuffer[me]);let z=n.get(w[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,z,0)}r.blitFramebuffer(0,0,Z,Ae,0,0,Z,Ae,pe,r.NEAREST),l===!0&&(Xt.length=0,Xt.push(r.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Xt.push(De),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<w.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,Ue.__webglColorRenderbuffer[me]);let z=n.get(w[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,z,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Je(L){return Math.min(i.maxSamples,L.samples)}function Ce(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function zt(L){let w=o.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function tt(L,w){let Z=L.colorSpace,Ae=L.format,pe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Po&&Z!==Es&&(Vt.getTransfer(Z)===un?(Ae!==er||pe!==Yi)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",Z)),w}function ut(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=N,this.getTextureUnits=ae,this.setTextureUnits=Le,this.setTexture2D=ye,this.setTexture2DArray=be,this.setTexture3D=Me,this.setTextureCube=we,this.rebindTextures=gn,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ce,this.dispose=F}function oT(r,e){function t(n,i=Es){let s,o=Vt.getTransfer(i);if(n===Yi)return r.UNSIGNED_BYTE;if(n===gh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===vh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===vp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===_p)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===mp)return r.BYTE;if(n===gp)return r.SHORT;if(n===Va)return r.UNSIGNED_SHORT;if(n===mh)return r.INT;if(n===mr)return r.UNSIGNED_INT;if(n===kr)return r.FLOAT;if(n===pi)return r.HALF_FLOAT;if(n===xp)return r.ALPHA;if(n===yp)return r.RGB;if(n===er)return r.RGBA;if(n===Ss)return r.DEPTH_COMPONENT;if(n===Ts)return r.DEPTH_STENCIL;if(n===rc)return r.RED;if(n===_h)return r.RED_INTEGER;if(n===ro)return r.RG;if(n===xh)return r.RG_INTEGER;if(n===yh)return r.RGBA_INTEGER;if(n===sc||n===oc||n===ac||n===lc)if(o===un)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ac)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mh||n===bh||n===Sh||n===wh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Mh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Th||n===Eh||n===Ah||n===Rh||n===Ch||n===cc||n===Ph)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Th||n===Eh)return o===un?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ah)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rh)return s.COMPRESSED_R11_EAC;if(n===Ch)return s.COMPRESSED_SIGNED_R11_EAC;if(n===cc)return s.COMPRESSED_RG11_EAC;if(n===Ph)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ih||n===Dh||n===Lh||n===Nh||n===Fh||n===Uh||n===Oh||n===Bh||n===zh||n===kh||n===Hh||n===Vh||n===Gh||n===Wh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ih)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wh)return o===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xh||n===qh||n===Yh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Xh)return o===un?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zh||n===Jh||n===uc||n===Kh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Jh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ho?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var aT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lT=`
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

}`,kp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new di({vertexShader:aT,fragmentShader:lT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new Fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hp=class extends jr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,v=null,p=typeof XRWebGLBinding<"u",g=new kp,m={},y=t.getContextAttributes(),P=null,M=null,E=[],R=[],_=new ct,b=null,U=null,x=new Gi;x.viewport=new bn;let A=new Gi;A.viewport=new bn;let T=[x,A],D=new hh,S=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ye=E[ee];return ye===void 0&&(ye=new Na,E[ee]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(ee){let ye=E[ee];return ye===void 0&&(ye=new Na,E[ee]=ye),ye.getGripSpace()},this.getHand=function(ee){let ye=E[ee];return ye===void 0&&(ye=new Na,E[ee]=ye),ye.getHandSpace()};function B(ee){let ye=R.indexOf(ee.inputSource);if(ye===-1)return;let be=E[ye];be!==void 0&&(be.update(ee.inputSource,ee.frame,c||o),be.dispatchEvent({type:ee.type,data:ee.inputSource}))}function O(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",X);for(let ee=0;ee<E.length;ee++){let ye=R[ee];ye!==null&&(R[ee]=null,E[ee].disconnect(ye))}S=null,F=null,g.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(P),d=null,f=null,h=null,i=null,M=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),U!==null){let ee=U.camera;ee.fov=U.fov,ee.zoom=U.zoom,ee.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&p&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(P=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",O),i.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Me=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=y.stencil?Ts:Ss,Me=y.stencil?Ho:mr);let Ne={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new kn(f.textureWidth,f.textureHeight,{format:er,type:Yi,depthTexture:new zr(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new kn(d.framebufferWidth,d.framebufferHeight,{format:er,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ze.setContext(i),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(ee){for(let ye=0;ye<ee.removed.length;ye++){let be=ee.removed[ye],Me=R.indexOf(be);Me>=0&&(R[Me]=null,E[Me].disconnect(be))}for(let ye=0;ye<ee.added.length;ye++){let be=ee.added[ye],Me=R.indexOf(be);if(Me===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=R.length){R.push(be),Me=Ne;break}else if(R[Ne]===null){R[Ne]=be,Me=Ne;break}if(Me===-1)break}let we=E[Me];we&&we.connect(be)}}function W(ee,ye){ye===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ye.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let ye=ee.near,be=ee.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(be=g.depthFar)),D.near=A.near=x.near=ye,D.far=A.far=x.far=be,(S!==D.near||F!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),S=D.near,F=D.far),D.layers.mask=ee.layers.mask|6,x.layers.mask=D.layers.mask&-5,A.layers.mask=D.layers.mask&-3;let Me=ee.parent,we=D.cameras;W(D,Me);for(let Ne=0;Ne<we.length;Ne++)W(we[Ne],Me);D.projectionMatrix.copy(x.projectionMatrix),D.projectionMatrixInverse.copy(x.projectionMatrixInverse),U===null&&ee.isPerspectiveCamera&&(U={camera:ee,fov:ee.fov,zoom:ee.zoom}),N(ee,D,Me)};function N(ee,ye,be){be===null?ee.matrix.copy(ye.matrixWorld):(ee.matrix.copy(be.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ye.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ye.projectionMatrix),ee.projectionMatrixInverse.copy(ye.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=qu*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(ee){return m[ee]};let ae=null;function Le(ee,ye){if(u=ye.getViewerPose(c||o),v=ye,u!==null){let be=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Me=!1;be.length!==D.cameras.length&&(D.cameras.length=0,Me=!0);for(let Ve=0;Ve<be.length;Ve++){let lt=be[Ve],Oe=null;if(d!==null)Oe=d.getViewport(lt);else{let Et=h.getViewSubImage(f,lt);Oe=Et.viewport,Ve===0&&(e.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(M))}let $e=T[Ve];$e===void 0&&($e=new Gi,$e.layers.enable(Ve),$e.viewport=new bn,T[Ve]=$e),$e.matrix.fromArray(lt.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(lt.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ve===0&&(D.matrix.copy($e.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Me===!0&&D.cameras.push($e)}let we=i.enabledFeatures;if(we&&we.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){h=n.getBinding();let Ve=h.getDepthInformation(be[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,i.renderState)}if(we&&we.includes("camera-access")&&p){e.state.unbindTexture(),h=n.getBinding();for(let Ve=0;Ve<be.length;Ve++){let lt=be[Ve].camera;if(lt){let Oe=m[lt];Oe||(Oe=new Kl,m[lt]=Oe);let $e=h.getCameraImage(lt);Oe.sourceTexture=$e}}}}for(let be=0;be<E.length;be++){let Me=R[be],we=E[be];Me!==null&&we!==void 0&&we.update(Me,ye,c||o)}ae&&ae(ee,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),v=null}let Ze=new Kv;Ze.setAnimationLoop(Le),this.setAnimationLoop=function(ee){ae=ee},this.dispose=function(){}}},cT=new rn,o_=new Mt;o_.set(-1,0,0,0,1,0,0,0,1);function uT(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Rp(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,P,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),h(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(s(g,m),v(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),p(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,P):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),P=y.envMap,M=y.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(cT.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(o_),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,P){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=P*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function p(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hT(r,e,t,n){let i={},s={};function o(y,P){let M=P.program;n.uniformBlockBinding(y,M,i[y.id])}function a(y,P){let M=i[y.id];M===void 0&&(v(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",g));let E=P.program;n.updateUBOMapping(y,E);let R=e.render.frame;s[y.id]!==R&&(c(y),s[y.id]=R)}function l(y){let P=r.createBuffer(),M=y.__size,E=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,P),r.bufferData(r.UNIFORM_BUFFER,M,E),r.bindBuffer(r.UNIFORM_BUFFER,null),P}function c(y){let P=i[y.id],M=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,P);for(let R=0,_=M.length;R<_;R++){let b=M[R];if(Array.isArray(b))for(let U=0,x=b.length;U<x;U++)u(b[U],R,U,E);else u(b,R,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,P,M,E){if(f(y,P,M,E)===!0){let R=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let U=0;U<_.length;U++){let x=_[U],A=p(x,!0);h(x,y.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,R,y.__data)}}function h(y,P,M){typeof y=="number"||typeof y=="boolean"?P[M]=y:y.isMatrix3?(P[M]=y.elements[0],P[M+1]=y.elements[1],P[M+2]=y.elements[2],P[M+3]=0,P[M+4]=y.elements[3],P[M+5]=y.elements[4],P[M+6]=y.elements[5],P[M+7]=0,P[M+8]=y.elements[6],P[M+9]=y.elements[7],P[M+10]=y.elements[8],P[M+11]=0):ArrayBuffer.isView(y)?P.set(y.subarray(0,P.length-M),M):y.toArray(P,M)}function f(y,P,M,E){let R=y.value,_=P+"_"+M;if(Array.isArray(R)){E[_]===void 0&&(E[_]=[]);let b=E[_],U=!1;for(let x=0;x<R.length;x++)d(R[x],b,x)===!0&&(U=!0);return U}return d(R,E,_)}function d(y,P,M){if(P[M]===void 0)return typeof y=="number"||typeof y=="boolean"?P[M]=y:ArrayBuffer.isView(y)?P[M]=y.slice():P[M]=y.clone(),!0;{let E=P[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return P[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function v(y){let P=y.uniforms,M=0,E=16;for(let _=0,b=P.length;_<b;_++){let U=Array.isArray(P[_])?P[_]:[P[_]];for(let x=0,A=U.length;x<A;x++){let T=U[x],D=Array.isArray(T.value)?T.value:[T.value],S=Array.isArray(P[_])||Array.isArray(T.value),F=M;for(let O=0,X=D.length;O<X;O++){let W=D[O],N=p(W,S),ae=M%E,Le=ae%N.boundary,Ze=ae+Le;M+=Le,Ze!==0&&E-Ze<N.storage&&(M+=E-Ze),O===0&&(F=M),M+=N.storage}let B=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new B((M-F)/Float32Array.BYTES_PER_ELEMENT),T.__offset=F}}let R=M%E;return R>0&&(M+=E-R),y.__size=M,y.__cache={},this}function p(y,P){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",y),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let P=y.target;P.removeEventListener("dispose",g),r.deleteBuffer(i[P.id]),delete i[P.id],delete s[P.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);i={},s={}}return{bind:o,update:a,dispose:m}}var fT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function dT(){return ns===null&&(ns=new Lo(fT,16,16,ro,pi),ns.name="DFG_LUT",ns.minFilter=Xn,ns.magFilter=Xn,ns.wrapS=Wi,ns.wrapT=Wi,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var ef=class{constructor(e={}){let{canvas:t=yv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Yi}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let p=d,g=new Set([yh,xh,_h]),m=new Set([Yi,mr,Va,Ho,gh,vh]),y=new Uint32Array(4),P=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,R=null,_=[],b=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1,T=null,D=null,S=null,F=null;this._outputColorSpace=Vi;let B=0,O=0,X=null,W=-1,N=null,ae=new bn,Le=new bn,Ze=null,ee=new Qt(0),ye=0,be=t.width,Me=t.height,we=1,Ne=null,kt=null,Ve=new bn(0,0,be,Me),lt=new bn(0,0,be,Me),Oe=!1,$e=new No,Et=new $u,dt=!1,j=!1,vt=new rn,et=new re,Jt=new bn,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function Rn(){return X===null?we:1}let G=n;function Xt(C,k){return t.getContext(C,k)}let ft,Je,Ce,zt,tt,ut,L,w,Z,Ae,pe,De,Ue,J,ce,me,z,le,oe,Pe,Re,Fe,Te;try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",he,!1),G===null){let k="webgl2";if(G=Xt(k,C),G===null)throw Xt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(C){throw t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",he,!1),xt("WebGLRenderer: "+C.message),C}function ue(){ft=new wS(G),ft.init(),Re=new oT(G,ft),Je=new dS(G,ft,e,Re),Ce=new rT(G,ft),Je.reversedDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),D=G.createFramebuffer(),S=G.createFramebuffer(),F=G.createFramebuffer(),zt=new AS(G),tt=new Ww,ut=new sT(G,ft,Ce,tt,Je,Re,zt),L=new SS(x),w=new C1(G),Fe=new hS(G,w),Z=new TS(G,w,zt,Fe),Ae=new CS(G,Z,w,Fe,zt),le=new RS(G,Je,ut),ce=new pS(tt),pe=new Gw(x,L,ft,Je,Fe,ce),De=new uT(x,tt),Ue=new qw,J=new Qw(ft),z=new uS(x,L,Ce,Ae,v,l),me=new iT(x,Ae,Je),Te=new hT(G,zt,Je,Ce),oe=new fS(G,ft,zt),Pe=new ES(G,ft,zt),zt.programs=pe.programs,x.capabilities=Je,x.extensions=ft,x.properties=tt,x.renderLists=Ue,x.shadowMap=me,x.state=Ce,x.info=zt}p!==Yi&&(U=new IS(p,t.width,t.height,a,i,s));let de=new Hp(x,G);this.xr=de,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(C){C!==void 0&&(we=C,this.setSize(be,Me,!1))},this.getSize=function(C){return C.set(be,Me)},this.setSize=function(C,k,K=!0){if(de.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}be=C,Me=k,t.width=Math.floor(C*we),t.height=Math.floor(k*we),K===!0&&(t.style.width=C+"px",t.style.height=k+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(be*we,Me*we).floor()},this.setDrawingBufferSize=function(C,k,K){be=C,Me=k,we=K,t.width=Math.floor(C*K),t.height=Math.floor(k*K),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(p===Yi){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ae)},this.getViewport=function(C){return C.copy(Ve)},this.setViewport=function(C,k,K,Y){C.isVector4?Ve.set(C.x,C.y,C.z,C.w):Ve.set(C,k,K,Y),Ce.viewport(ae.copy(Ve).multiplyScalar(Rn()).round())},this.getScissor=function(C){return C.copy(lt)},this.setScissor=function(C,k,K,Y){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,k,K,Y),Ce.scissor(Le.copy(lt).multiplyScalar(Rn()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(C){Ce.setScissorTest(Oe=C)},this.setOpaqueSort=function(C){Ne=C},this.setTransparentSort=function(C){kt=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,K=!0){let Y=0;if(C){let te=!1;if(X!==null){let He=X.texture.format;te=g.has(He)}if(te){let He=X.texture.type,Qe=m.has(He),ke=z.getClearColor(),Ge=z.getClearAlpha(),st=ke.r,yt=ke.g,Ft=ke.b;Qe?(y[0]=st,y[1]=yt,y[2]=Ft,y[3]=Ge,G.clearBufferuiv(G.COLOR,0,y)):(P[0]=st,P[1]=yt,P[2]=Ft,P[3]=Ge,G.clearBufferiv(G.COLOR,0,P))}else Y|=G.COLOR_BUFFER_BIT}k&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),T=C},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",he,!1),z.dispose(),Ue.dispose(),J.dispose(),ut.dispose(),tt.dispose(),L.dispose(),Ae.dispose(),Z.dispose(),Fe.dispose(),Te.dispose(),pe.dispose(),de.dispose(),de.removeEventListener("sessionstart",wt),de.removeEventListener("sessionend",Ct),ot.stop()};function fe(C){C.preventDefault(),Ep("WebGLRenderer: Context Lost."),A=!0}function Be(){Ep("WebGLRenderer: Context Restored."),A=!1;let C=zt.autoReset,k=me.enabled,K=me.autoUpdate,Y=me.needsUpdate,te=me.type;ue(),zt.autoReset=C,me.enabled=k,me.autoUpdate=K,me.needsUpdate=Y,me.type=te}function he(C){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function We(C){let k=C.target;k.removeEventListener("dispose",We),St(k)}function St(C){pt(C),tt.remove(C)}function pt(C){let k=tt.get(C).programs;k!==void 0&&(k.forEach(function(K){pe.releaseProgram(K)}),C.isShaderMaterial&&pe.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,K,Y,te,He){k===null&&(k=It);let Qe=te.isMesh&&te.matrixWorld.determinantAffine()<0,ke=Qn(C,k,K,Y,te);Ce.setMaterial(Y,Qe);let Ge=K.index,st=1;if(Y.wireframe===!0){if(Ge=Z.getWireframeAttribute(K),Ge===void 0)return;st=2}let yt=K.drawRange,Ft=K.attributes.position,Ke=yt.start*st,Dt=(yt.start+yt.count)*st;He!==null&&(Ke=Math.max(Ke,He.start*st),Dt=Math.min(Dt,(He.start+He.count)*st)),Ge!==null?(Ke=Math.max(Ke,0),Dt=Math.min(Dt,Ge.count)):Ft!=null&&(Ke=Math.max(Ke,0),Dt=Math.min(Dt,Ft.count));let yn=Dt-Ke;if(yn<0||yn===1/0)return;Fe.setup(te,Y,ke,K,Ge);let jt,ln=oe;if(Ge!==null&&(jt=w.get(Ge),ln=Pe,ln.setIndex(jt)),te.isMesh)Y.wireframe===!0?(Ce.setLineWidth(Y.wireframeLinewidth*Rn()),ln.setMode(G.LINES)):ln.setMode(G.TRIANGLES);else if(te.isLine){let Fn=Y.linewidth;Fn===void 0&&(Fn=1),Ce.setLineWidth(Fn*Rn()),te.isLineSegments?ln.setMode(G.LINES):te.isLineLoop?ln.setMode(G.LINE_LOOP):ln.setMode(G.LINE_STRIP)}else te.isPoints?ln.setMode(G.POINTS):te.isSprite&&ln.setMode(G.TRIANGLES);if(te.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))ln.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Fn=te._multiDrawStarts,nt=te._multiDrawCounts,mi=te._multiDrawCount,qt=Ge?w.get(Ge).bytesPerElement:1,Rr=tt.get(Y).currentProgram.getUniforms();for(let jn=0;jn<mi;jn++)Rr.setValue(G,"_gl_DrawID",jn),ln.render(Fn[jn]/qt,nt[jn])}else if(te.isInstancedMesh)ln.renderInstances(Ke,yn,te.count);else if(K.isInstancedBufferGeometry){let Fn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,nt=Math.min(K.instanceCount,Fn);ln.renderInstances(Ke,yn,nt)}else ln.render(Ke,yn)};function fn(C,k,K,Y){T!==null&&C.isNodeMaterial&&T.setObject(Y,C),dt===!0&&ce.setState(C,K,!1),C.transparent===!0&&C.side===Hn&&C.forceSinglePass===!1?(C.side=qi,C.needsUpdate=!0,yi(C,k,Y),C.side=no,C.needsUpdate=!0,yi(C,k,Y),C.side=Hn):yi(C,k,Y)}this.compile=function(C,k,K=null){K===null&&(K=C),T!==null&&T.renderStart(C,k,K),R=J.get(K),R.init(k),b.push(R),K.traverseVisible(function(te){te.isLight&&te.layers.test(k.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),C!==K&&C.traverseVisible(function(te){te.isLight&&te.layers.test(k.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),R.setupLights(),T!==null&&T.updateLights(R.state.lightsArray),j=this.localClippingEnabled,dt=ce.init(this.clippingPlanes,j),dt===!0&&ce.setGlobalState(this.clippingPlanes,k),T!==null&&me.render(R.state.shadowsArray,K,k);let Y=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let He=te.material;if(He)if(Array.isArray(He))for(let Qe=0;Qe<He.length;Qe++){let ke=He[Qe];fn(ke,K,k,te),Y.add(ke)}else fn(He,K,k,te),Y.add(He)}),R=b.pop(),T!==null&&T.renderEnd(),Y},this.compileAsync=function(C,k,K=null){let Y=this.compile(C,k,K);return new Promise(te=>{function He(){if(Y.forEach(function(Qe){let Ge=tt.get(Qe).currentProgram;(Ge===void 0||Ge.isReady())&&Y.delete(Qe)}),Y.size===0){te(C);return}setTimeout(He,10)}ft.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Tn=null;function dn(C){Tn&&Tn(C)}function wt(){ot.stop()}function Ct(){ot.start()}let ot=new Kv;ot.setAnimationLoop(dn),typeof self<"u"&&ot.setContext(self),this.setAnimationLoop=function(C){Tn=C,de.setAnimationLoop(C),C===null?ot.stop():ot.start()},de.addEventListener("sessionstart",wt),de.addEventListener("sessionend",Ct),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;T!==null&&T.renderStart(C,k);let K=de.enabled===!0&&de.isPresenting===!0,Y=U!==null&&(X===null||K)&&U.begin(x,X);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(k),k=de.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,k,X),R=J.get(C,b.length),R.init(k),R.state.textureUnits=ut.getTextureUnits(),b.push(R),vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Et.setFromArrayCamera(k):$e.setFromProjectionMatrix(vt,wr,k.reversedDepth),j=this.localClippingEnabled,dt=ce.init(this.clippingPlanes,j),E=Ue.get(C,_.length),E.init(),_.push(E),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Qe=x.xr.getDepthSensingMesh();Qe!==null&&an(Qe,k,-1/0,x.sortObjects)}an(C,k,0,x.sortObjects),E.finish(),T!==null&&T.updateLights(R.state.lightsArray),x.sortObjects===!0&&E.sort(Ne,kt),gn=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,gn&&z.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),dt===!0&&ce.beginShadows();let te=R.state.shadowsArray;if(me.render(te,C,k),dt===!0&&ce.endShadows(),(Y&&U.hasRenderPass())===!1){let Qe=E.opaque,ke=E.transmissive;if(R.setupLights(),k.isArrayCamera){let Ge=k.cameras;if(ke.length>0)for(let st=0,yt=Ge.length;st<yt;st++){let Ft=Ge[st];xi(Qe,ke,C,Ft)}gn&&z.render(C);for(let st=0,yt=Ge.length;st<yt;st++){let Ft=Ge[st];oi(E,C,Ft,Ft.viewport)}}else ke.length>0&&xi(Qe,ke,C,k),gn&&z.render(C),oi(E,C,k)}X!==null&&O===0&&(ut.updateMultisampleRenderTarget(X),ut.updateRenderTargetMipmap(X)),Y&&U.end(x),C.isScene===!0&&C.onAfterRender(x,C,k),Fe.resetDefaultState(),W=-1,N=null,b.pop(),b.length>0?(R=b[b.length-1],ut.setTextureUnits(R.state.textureUnits),dt===!0&&ce.setGlobalState(x.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,T!==null&&T.renderEnd()};function an(C,k,K,Y){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)R.pushLight(C),C.castShadow&&R.pushShadow(C);else if(C.isSprite){let Qe=k.isArrayCamera?Et:$e;if(!C.frustumCulled||C.intersectsFrustum(Qe)){Y&&Jt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(vt);let ke=Ae.update(C),Ge=C.material;Ge.visible&&E.push(C,ke,Ge,K,Jt.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){let Qe=k.isArrayCamera?Et:$e;if(!C.frustumCulled||C.intersectsFrustum(Qe)){let ke=Ae.update(C),Ge=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Jt.copy(C.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Jt.copy(ke.boundingSphere.center)),Jt.applyMatrix4(C.matrixWorld).applyMatrix4(vt)),Array.isArray(Ge)){let st=ke.groups;for(let yt=0,Ft=st.length;yt<Ft;yt++){let Ke=st[yt],Dt=Ge[Ke.materialIndex];Dt&&Dt.visible&&E.push(C,ke,Dt,K,Jt.z,Ke,k)}}else Ge.visible&&E.push(C,ke,Ge,K,Jt.z,null,k)}}}let He=C.children;for(let Qe=0,ke=He.length;Qe<ke;Qe++)an(He[Qe],k,K,Y)}function oi(C,k,K,Y){let{opaque:te,transmissive:He,transparent:Qe}=C;R.setupLightsView(K),dt===!0&&ce.setGlobalState(x.clippingPlanes,K),Y&&Ce.viewport(ae.copy(Y)),te.length>0&&_n(te,k,K),He.length>0&&_n(He,k,K),Qe.length>0&&_n(Qe,k,K),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function xi(C,k,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Y.id]===void 0){let Ke=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Y.id]=new kn(1,1,{generateMipmaps:!0,type:Ke?pi:Yi,minFilter:pr,samples:Math.max(4,Je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let He=R.state.transmissionRenderTarget[Y.id],Qe=Y.viewport||ae;He.setSize(Qe.z*x.transmissionResolutionScale,Qe.w*x.transmissionResolutionScale);let ke=x.getRenderTarget(),Ge=x.getActiveCubeFace(),st=x.getActiveMipmapLevel();x.setRenderTarget(He),x.getClearColor(ee),ye=x.getClearAlpha(),ye<1&&x.setClearColor(16777215,.5),x.clear(),gn&&z.render(K);let yt=x.toneMapping;x.toneMapping=ts;let Ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),R.setupLightsView(Y),dt===!0&&ce.setGlobalState(x.clippingPlanes,Y),_n(C,K,Y),ut.updateMultisampleRenderTarget(He),ut.updateRenderTargetMipmap(He),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Dt=0,yn=k.length;Dt<yn;Dt++){let jt=k[Dt],{object:ln,geometry:Fn,material:nt,group:mi}=jt;if(nt.side===Hn&&ln.layers.test(Y.layers)){let qt=nt.side;nt.side=qi,nt.needsUpdate=!0,En(ln,K,Y,Fn,nt,mi),nt.side=qt,nt.needsUpdate=!0,Ke=!0}}Ke===!0&&(ut.updateMultisampleRenderTarget(He),ut.updateRenderTargetMipmap(He))}x.setRenderTarget(ke,Ge,st),x.setClearColor(ee,ye),Ft!==void 0&&(Y.viewport=Ft),x.toneMapping=yt}function _n(C,k,K){let Y=k.isScene===!0?k.overrideMaterial:null;for(let te=0,He=C.length;te<He;te++){let Qe=C[te],{object:ke,geometry:Ge,group:st}=Qe,yt=Qe.material;yt.allowOverride===!0&&Y!==null&&(yt=Y),ke.layers.test(K.layers)&&En(ke,k,K,Ge,yt,st)}}function En(C,k,K,Y,te,He){T!==null&&te.isNodeMaterial&&T.setObject(C,te),C.onBeforeRender(x,k,K,Y,te,He),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(x,k,K,Y,C,He),te.transparent===!0&&te.side===Hn&&te.forceSinglePass===!1?(te.side=qi,te.needsUpdate=!0,x.renderBufferDirect(K,k,Y,te,C,He),te.side=no,te.needsUpdate=!0,x.renderBufferDirect(K,k,Y,te,C,He),te.side=Hn):x.renderBufferDirect(K,k,Y,te,C,He),C.onAfterRender(x,k,K,Y,te,He)}function Nn(C){let k=0;for(let K of C)K.texture!==null&&k++;return k}function yi(C,k,K){k.isScene!==!0&&(k=It);let Y=tt.get(C),te=R.state.lights,He=R.state.shadowsArray,Qe=te.state.version,ke=pe.getParameters(C,te.state,He,k,K,R.state.lightProbeGridArray),Ge=pe.getProgramCacheKey(ke),st=Y.programs;Y.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let yt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Y.envMap=L.get(C.envMap||Y.environment,yt),Y.envMapRotation=Y.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,st===void 0&&(C.addEventListener("dispose",We),st=new Map,Y.programs=st,Y.programVariants=new Map);let Ft=st.get(Ge);if(Ft!==void 0){if(Y.currentProgram===Ft&&Y.lightsStateVersion===Qe)return xn(C,ke),Ft}else ke.uniforms=pe.getUniforms(C),T!==null&&C.isNodeMaterial&&T.build(C,K,ke),C.onBeforeCompile(ke,x),Ft=pe.acquireProgram(ke,Ge),st.set(Ge,Ft),Y.uniforms=ke.uniforms;let Ke=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ke.clippingPlanes=ce.uniform),xn(C,ke),Y.needsLights=ze(C),Y.lightsStateVersion=Qe,Y.needsLights&&(Ke.ambientLightColor.value=te.state.ambient,Ke.lightProbe.value=te.state.probe,Ke.sunLights.value=te.state.sun,Ke.sunLightShadows.value=te.state.sunShadow,Ke.directionalLights.value=te.state.directional,Ke.directionalLightShadows.value=te.state.directionalShadow,Ke.spotLights.value=te.state.spot,Ke.spotLightShadows.value=te.state.spotShadow,Ke.rectAreaLights.value=te.state.rectArea,Ke.ltc_1.value=te.state.rectAreaLTC1,Ke.ltc_2.value=te.state.rectAreaLTC2,Ke.pointLights.value=te.state.point,Ke.pointLightShadows.value=te.state.pointShadow,Ke.hemisphereLights.value=te.state.hemi,Ke.sunShadowMatrix.value=te.state.sunShadowMatrix,Ke.sunShadowCascade.value=te.state.sunShadowCascade,Ke.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ke.spotLightMatrix.value=te.state.spotLightMatrix,Ke.spotLightMap.value=te.state.spotLightMap,Ke.pointShadowMatrix.value=te.state.pointShadowMatrix),Y.numLightProbeGrids=Nn(R.state.lightProbeGridArray),Y.currentProgram=Ft,Y.uniformsList=null,Ft}function Ar(C,k,K,Y,te){let He=tt.get(C),Qe=He.currentProgram.id+","+Y+","+te,ke=He.programVariants.get(Qe);return ke===void 0?(ke=yi(C,k,K),He.programVariants.set(Qe,ke)):(He.currentProgram=ke,He.uniformsList=null,He.outputColorSpace=Y,He.toneMapping=te),ke}function Cn(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=Wa.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function xn(C,k){let K=tt.get(C);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Qn(C,k,K,Y,te){k.isScene!==!0&&(k=It),ut.resetTextureUnits();let He=k.fog,Qe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,ke=X===null?x.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Vt.workingColorSpace,Ge=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,st=L.get(Y.envMap||Qe,Ge),yt=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ft=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ke=!!K.morphAttributes.position,Dt=!!K.morphAttributes.normal,yn=!!K.morphAttributes.color,jt=ts;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(jt=x.toneMapping);let ln=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Fn=ln!==void 0?ln.length:0,nt=tt.get(Y),mi=R.state.lights;if(dt===!0&&(j===!0||C!==N)){let en=C===N&&Y.id===W;ce.setState(Y,C,en)}let qt=!1,Rr=!1;Y.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==mi.state.version||te.isBatchedMesh&&nt.batching===!1||!te.isBatchedMesh&&nt.batching===!0||te.isBatchedMesh&&nt.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&nt.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&nt.instancing===!1||!te.isInstancedMesh&&nt.instancing===!0||te.isSkinnedMesh&&nt.skinning===!1||!te.isSkinnedMesh&&nt.skinning===!0||te.isInstancedMesh&&nt.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&nt.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&nt.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&nt.instancingMorph===!1&&te.morphTexture!==null||nt.envMap!==st||Y.fog===!0&&nt.fog!==He||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==ce.numPlanes||nt.numIntersection!==ce.numIntersection)||nt.vertexAlphas!==yt||nt.vertexTangents!==Ft||nt.morphTargets!==Ke||nt.morphNormals!==Dt||nt.morphColors!==yn||nt.morphTargetsCount!==Fn||nt.numLightProbeGrids!==Nn(R.state.lightProbeGridArray)?qt=!0:(nt.outputColorSpace!==ke||nt.toneMapping!==jt)&&(Rr=!0):(qt=!0,nt.__version=Y.version);let jn=nt.currentProgram;(qt===!0||Rr===!0)&&(jn=Rr===!0?Ar(Y,k,te,ke,jt):yi(Y,k,te),T&&Y.isNodeMaterial&&T.onUpdateProgram(Y,jn,nt));let Xo=!1,nr=!1,Cr=!1,Gt=jn.getUniforms(),qn=nt.uniforms;if(Ce.useProgram(jn.program)&&(Xo=!0,nr=!0,Cr=!0),Y.id!==W&&(W=Y.id,nr=!0),Xo||N!==C){Ce.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Gt.setValue(G,"projectionMatrix",C.projectionMatrix),Gt.setValue(G,"viewMatrix",C.matrixWorldInverse);let Gn=Gt.map.cameraPosition;Gn!==void 0&&Gn.setValue(G,et.setFromMatrixPosition(C.matrixWorld)),Je.logarithmicDepthBuffer&&Gt.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Gt.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,nr=!0,Cr=!0)}if(nt.needsLights&&(mi.state.sunShadowMap.length>0&&Gt.setValue(G,"sunShadowMap",mi.state.sunShadowMap,ut),mi.state.directionalShadowMap.length>0&&Gt.setValue(G,"directionalShadowMap",mi.state.directionalShadowMap,ut),mi.state.spotShadowMap.length>0&&Gt.setValue(G,"spotShadowMap",mi.state.spotShadowMap,ut),mi.state.pointShadowMap.length>0&&Gt.setValue(G,"pointShadowMap",mi.state.pointShadowMap,ut)),te.isSkinnedMesh){Gt.setOptional(G,te,"bindMatrix"),Gt.setOptional(G,te,"bindMatrixInverse");let en=te.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Gt.setValue(G,"boneTexture",en.boneTexture,ut))}te.isBatchedMesh&&(Gt.setOptional(G,te,"batchingTexture"),Gt.setValue(G,"batchingTexture",te._matricesTexture,ut),Gt.setOptional(G,te,"batchingIdTexture"),Gt.setValue(G,"batchingIdTexture",te._indirectTexture,ut),Gt.setOptional(G,te,"batchingColorTexture"),te._colorsTexture!==null&&Gt.setValue(G,"batchingColorTexture",te._colorsTexture,ut));let Yn=K.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&le.update(te,K,jn),(nr||nt.receiveShadow!==te.receiveShadow)&&(nt.receiveShadow=te.receiveShadow,Gt.setValue(G,"receiveShadow",te.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(qn.envMapIntensity.value=k.environmentIntensity),qn.dfgLUT!==void 0&&(qn.dfgLUT.value=dT()),nr){if(Gt.setValue(G,"toneMappingExposure",x.toneMappingExposure),nt.needsLights&&ie(qn,Cr),He&&Y.fog===!0&&De.refreshFogUniforms(qn,He),De.refreshMaterialUniforms(qn,Y,we,Me,R.state.transmissionRenderTarget[C.id]),nt.needsLights&&nt.numLightProbeGrids>0){let en=M,Gn=0;for(let gr of R.state.lightProbeGridArray)gr.texture!==null&&(en.textures[Gn]=gr.texture,en.min[Gn]=gr.boundingBox.min,en.max[Gn]=gr.boundingBox.max,en.resolution[Gn]=gr.resolution,Gn++);for(let gr in en)en[gr].length=Gn;qn.probesSH.value=en.textures,qn.probesMin.value=en.min,qn.probesMax.value=en.max,qn.probesResolution.value=en.resolution}Wa.upload(G,Cn(nt),qn,ut)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Wa.upload(G,Cn(nt),qn,ut),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Gt.setValue(G,"center",te.center),Gt.setValue(G,"modelViewMatrix",te.modelViewMatrix),Gt.setValue(G,"normalMatrix",te.normalMatrix),Gt.setValue(G,"modelMatrix",te.matrixWorld),Y.uniformsGroups!==void 0){let en=Y.uniformsGroups;for(let Gn=0,gr=en.length;Gn<gr;Gn++){let Ka=en[Gn];Te.update(Ka,jn),Te.bind(Ka,jn)}}return jn}function ie(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function ze(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(C,k,K){let Y=tt.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),tt.get(C.texture).__webglTexture=k,tt.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let K=tt.get(C);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,K=0){X=C,B=k,O=K;let Y=null,te=!1,He=!1;if(C){let ke=tt.get(C);if(ke.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(G.FRAMEBUFFER,ke.__webglFramebuffer),ae.copy(C.viewport),Le.copy(C.scissor),Ze=C.scissorTest,Ce.viewport(ae),Ce.scissor(Le),Ce.setScissorTest(Ze),W=-1;return}else if(ke.__webglFramebuffer===void 0)ut.setupRenderTarget(C);else if(ke.__hasExternalTextures)ut.rebindTextures(C,tt.get(C.texture).__webglTexture,tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let yt=C.depthTexture;if(ke.__boundDepthTexture!==yt){if(yt!==null&&tt.has(yt)&&(C.width!==yt.image.width||C.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(C)}}let Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(He=!0);let st=tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(st[k])?Y=st[k][K]:Y=st[k],te=!0):C.samples>0&&ut.useMultisampledRTT(C)===!1?Y=tt.get(C).__webglMultisampledFramebuffer:Array.isArray(st)?Y=st[K]:Y=st,ae.copy(C.viewport),Le.copy(C.scissor),Ze=C.scissorTest}else ae.copy(Ve).multiplyScalar(we).floor(),Le.copy(lt).multiplyScalar(we).floor(),Ze=Oe;if(K!==0&&(Y=D),Ce.bindFramebuffer(G.FRAMEBUFFER,Y)&&Ce.drawBuffers(C,Y),Ce.viewport(ae),Ce.scissor(Le),Ce.setScissorTest(Ze),te){let ke=tt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,ke.__webglTexture,K)}else if(He){let ke=k;for(let Ge=0;Ge<C.textures.length;Ge++){let st=tt.get(C.textures[Ge]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ge,st.__webglTexture,K,ke)}}else if(C!==null&&K!==0){let ke=tt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ke.__webglTexture,K)}W=-1};function Gr(C){let k=tt.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=Je.textureFormatReadable(C.format),k.__typeReadable=Je.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,K,Y,te,He,Qe,ke=0){if(!(C&&C.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ge=Ge[Qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Ce.bindFramebuffer(G.FRAMEBUFFER,Ge);try{let st=C.textures[ke],yt=st.format,Ft=st.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ke);let Ke=Gr(st);if(Ke.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-Y&&K>=0&&K<=C.height-te&&G.readPixels(k,K,Y,te,Re.convert(yt),Re.convert(Ft),He)}finally{let st=X!==null?tt.get(X).__webglFramebuffer:null;Ce.bindFramebuffer(G.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(C,k,K,Y,te,He,Qe,ke=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ge=Ge[Qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(k>=0&&k<=C.width-Y&&K>=0&&K<=C.height-te){Ce.bindFramebuffer(G.FRAMEBUFFER,Ge);let st=C.textures[ke],yt=st.format,Ft=st.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ke);let Ke=Gr(st);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Dt),G.bufferData(G.PIXEL_PACK_BUFFER,He.byteLength,G.STREAM_READ),G.readPixels(k,K,Y,te,Re.convert(yt),Re.convert(Ft),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let yn=X!==null?tt.get(X).__webglFramebuffer:null;Ce.bindFramebuffer(G.FRAMEBUFFER,yn);let jt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await bv(G,jt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Dt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,He),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Dt),G.deleteSync(jt),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,K=0){let Y=Math.pow(2,-K),te=Math.floor(C.image.width*Y),He=Math.floor(C.image.height*Y),Qe=k!==null?k.x:0,ke=k!==null?k.y:0;ut.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,Qe,ke,te,He),Ce.unbindTexture()},this.copyTextureToTexture=function(C,k,K=null,Y=null,te=0,He=0){let Qe,ke,Ge,st,yt,Ft,Ke,Dt,yn,jt=C.isCompressedTexture?C.mipmaps[He]:C.image;if(K!==null)Qe=K.max.x-K.min.x,ke=K.max.y-K.min.y,Ge=K.isBox3?K.max.z-K.min.z:1,st=K.min.x,yt=K.min.y,Ft=K.isBox3?K.min.z:0;else{let Gt=Math.pow(2,-te);Qe=Math.floor(jt.width*Gt),ke=Math.floor(jt.height*Gt),C.isDataArrayTexture?Ge=jt.depth:C.isData3DTexture?Ge=Math.floor(jt.depth*Gt):Ge=1,st=0,yt=0,Ft=0}Y!==null?(Ke=Y.x,Dt=Y.y,yn=Y.z):(Ke=0,Dt=0,yn=0);let ln=Re.convert(k.format),Fn=Re.convert(k.type),nt;k.isData3DTexture?(ut.setTexture3D(k,0),nt=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ut.setTexture2DArray(k,0),nt=G.TEXTURE_2D_ARRAY):(ut.setTexture2D(k,0),nt=G.TEXTURE_2D),Ce.activeTexture(G.TEXTURE0),Ce.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),Ce.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Ce.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let mi=Ce.getParameter(G.UNPACK_ROW_LENGTH),qt=Ce.getParameter(G.UNPACK_IMAGE_HEIGHT),Rr=Ce.getParameter(G.UNPACK_SKIP_PIXELS),jn=Ce.getParameter(G.UNPACK_SKIP_ROWS),Xo=Ce.getParameter(G.UNPACK_SKIP_IMAGES);Ce.pixelStorei(G.UNPACK_ROW_LENGTH,jt.width),Ce.pixelStorei(G.UNPACK_IMAGE_HEIGHT,jt.height),Ce.pixelStorei(G.UNPACK_SKIP_PIXELS,st),Ce.pixelStorei(G.UNPACK_SKIP_ROWS,yt),Ce.pixelStorei(G.UNPACK_SKIP_IMAGES,Ft);let nr=C.isDataArrayTexture||C.isData3DTexture,Cr=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let Gt=tt.get(C),qn=tt.get(k),Yn=tt.get(Gt.__renderTarget),en=tt.get(qn.__renderTarget);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Gn=0;Gn<Ge;Gn++)nr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,tt.get(C).__webglTexture,te,Ft+Gn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,tt.get(k).__webglTexture,He,yn+Gn)),G.blitFramebuffer(st,yt,st+Qe,yt+ke,Ke,Dt,Ke+Qe,Dt+ke,G.DEPTH_BUFFER_BIT,G.NEAREST);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||tt.has(C)){let Gt=tt.get(C),qn=tt.get(k);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,S),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let Yn=0;Yn<Ge;Yn++)nr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.__webglTexture,te,Ft+Yn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Gt.__webglTexture,te),Cr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qn.__webglTexture,He,yn+Yn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,qn.__webglTexture,He),te!==0?G.blitFramebuffer(st,yt,st+Qe,yt+ke,Ke,Dt,Ke+Qe,Dt+ke,G.COLOR_BUFFER_BIT,G.NEAREST):Cr?G.copyTexSubImage3D(nt,He,Ke,Dt,yn+Yn,st,yt,Qe,ke):G.copyTexSubImage2D(nt,He,Ke,Dt,st,yt,Qe,ke);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Cr?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(nt,He,Ke,Dt,yn,Qe,ke,Ge,ln,Fn,jt.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(nt,He,Ke,Dt,yn,Qe,ke,Ge,ln,jt.data):G.texSubImage3D(nt,He,Ke,Dt,yn,Qe,ke,Ge,ln,Fn,jt):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,He,Ke,Dt,Qe,ke,ln,Fn,jt.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,He,Ke,Dt,jt.width,jt.height,ln,jt.data):G.texSubImage2D(G.TEXTURE_2D,He,Ke,Dt,Qe,ke,ln,Fn,jt);Ce.pixelStorei(G.UNPACK_ROW_LENGTH,mi),Ce.pixelStorei(G.UNPACK_IMAGE_HEIGHT,qt),Ce.pixelStorei(G.UNPACK_SKIP_PIXELS,Rr),Ce.pixelStorei(G.UNPACK_SKIP_ROWS,jn),Ce.pixelStorei(G.UNPACK_SKIP_IMAGES,Xo),He===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(nt),Ce.unbindTexture()},this.initRenderTarget=function(C){tt.get(C).__webglFramebuffer===void 0&&ut.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ut.setTextureCube(C,0):C.isData3DTexture?ut.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ut.setTexture2DArray(C,0):ut.setTexture2D(C,0),Ce.unbindTexture()},this.resetState=function(){B=0,O=0,X=null,Ce.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}};var of={tree:!0,birds:6,squirrel:!0,swallows:!0,dandelions:100,wildflowers:100,motes:!0,flowerA:"#f3c227",flowerB:"#f7f4ec",flowerC:"#9a78e2"};var mT="summer",gT={kind:"clear",rain:100,snow:100,leafFall:100},g_={height:100,density:100,bladeColor:"#405e2b",tipColor:"#5f793b",dryColor:"#7c7452",dry:8},Wo={springBlade:"#467a24",springTip:"#8fb24a",autumnBlade:"#5a5626",autumnTip:"#b58f45",winterBlade:"#7d7156",winterTip:"#cbbb95",blossom:"#a782dc",leafA:"#e0a531",leafB:"#cf5a1f",leafC:"#8f341a",snow:"#f3f6fa"},Kp={x:15.5,z:-31,size:100,turn:0,sway:5,leafTint:"#e7efdd",barkTint:"#f6f1ec"},af={show:!0,type:"van",x:.3,z:-7.4,size:100,turn:0,body:"#7fbad0",roof:"#f1eee6",carPaint:"#c4573a",carRoof:"#efece4",bikePaint:"#a8322b",bikeFrame:"#202124",lights:"auto",headColor:"#fff0d7",windowColor:"#ffd19b",power:5},vT={exposure:100,warmth:0,sunSize:100,sunGlow:100,rays:100,haze:100,stars:100,moonSize:100,meteors:100,nightSky:100},_T={x:0,y:0,angle:0,tilt:0},xT=!0,yT={brush:5,spring:5,gusts:!0,zoom:!0},MT={start:0,scroll:"wheel",sensitivity:5},bT={strength:5,direction:51.5},ST={camHeight:1.58,fov:47,camYaw:0,detail:100,pixelRatio:1.3},v_=1200,__=750,Ee=(r=0,e=0,t=0)=>new re(r,e,t),Sn=(r,e)=>new ql(r,e),Di=(r,e)=>new vn(r,e),gc={minFilter:Xn,magFilter:Xn},Vp={transparent:!0,depthWrite:!1,blending:za,blendSrc:ka,blendDst:zo},Ye=(r,e,t)=>Math.min(t,Math.max(e,r)),ge=(r,e,t)=>r+(e-r)*t,Rt=(r,e,t)=>{let n=Ye((t-r)/(e-r),0,1);return n*n*(3-2*n)},rf=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,wT=(r,e)=>typeof r=="number"&&isFinite(r)?r:e;function Hr(r){let e=r;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Rs(r,e){let t=Math.imul(r,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function TT(r,e){let t=Math.floor(r),n=Math.floor(e),i=r-t,s=e-n,o=i*i*(3-2*i),a=s*s*(3-2*s);return ge(ge(Rs(t,n),Rs(t+1,n),o),ge(Rs(t,n+1),Rs(t+1,n+1),o),a)}function As(r,e,t=4){let n=0,i=.5,s=0;for(let o=0;o<t;o++)n+=i*TT(r,e),s+=i,r*=2.03,e*=2.03,i*=.5;return n/s}var Gp=r=>r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4),a_=new Map;function Vn(r,e){let t=r||e,n=a_.get(t);if(n)return n;let i=0,s=0,o=0,a=t.trim(),l=a.match(/^rgba?\(([^)]+)\)/i);if(l){let u=l[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);i=(u[0]||0)/255,s=(u[1]||0)/255,o=(u[2]||0)/255}else if(a[0]==="#"){let u=a.slice(1);(u.length===3||u.length===4)&&(u=u.split("").map(f=>f+f).join(""));let h=parseInt(u.slice(0,6),16)||0;i=(h>>16&255)/255,s=(h>>8&255)/255,o=(h&255)/255}else if(t!==e)return Vn(e,e);let c=[Gp(i),Gp(s),Gp(o)];return a_.set(t,c),c}var sn={x:0,z:8},Ja={x:15.5,z:-31};function wn(r,e){let t=.55*Math.sin(r*.043+.6)*Math.cos(e*.037-.4);t+=.9*(As(r*.018+11,e*.018-7,3)-.5);let n=r-Ja.x,i=e-Ja.z;t+=1.6*Math.exp(-(n*n+i*i)/1352),t+=-.012*(e-sn.z)*Rt(0,60,sn.z-e);let s=Math.hypot(r-sn.x,e-sn.z),o=Rt(140,620,s),a=As(r*.0021+3,e*.0021+9,5);return t+o*(78*Math.pow(a,1.7)+4+16*As(r*.009-4,e*.009+2,3))}function ET(r,e,t){let n=.3;for(let i=0;i<260;i++){let s=.05+n*.02,o=n+s,a=r.x+e.x*o,l=r.y+e.y*o,c=r.z+e.z*o;if(l-(wn(a,c)+t)<0){let u=n,h=o;for(let f=0;f<10;f++){let d=(u+h)/2;r.y+e.y*d-(wn(r.x+e.x*d,r.z+e.z*d)+t)<0?h=d:u=d}return{x:r.x+e.x*h,y:r.y+e.y*h,z:r.z+e.z*h,t:h}}if(n=o,n>160)break}return null}var AT=[.796,1.004,1.117,.321,.317,.781,-.044,-.05,-.064,-.233,-.289,-.418,-.248,-.301,-.441,-.05,-.054,-.067,-.111,-.127,-.184,.079,.083,.101,-.021,-.003,.018],RT=[1.138,1.314,1.349,.487,.511,.777,-.508,-.522,-.458,-.146,-.177,-.219,.023,-.018,-.1,-.309,-.315,-.29,.522,.527,.422,.459,.421,.283,.245,.327,.362],CT=[.932,.826,.922,.477,.445,.696,-.621,-.432,-.332,.275,.221,.222,.088,.086,.117,-.235,-.191,-.193,.49,.294,.142,-.34,-.258,-.21,.136,.07,-.013],PT=[.63,.959,1.792,.224,.393,.91,0,0,0,0,0,0,0,0,0,0,0,0,.092,.118,.146,0,0,0,.16,.205,.252],Wp=[.507,.522,.474,.416,.394,.437,-.017,-.016,-.014,-.026,-.019,-.013,-.013,-.009,-.005,-.032,-.031,-.031,-.059,-.059,-.061,.017,.015,.014,-.12,-.121,-.126],Xp=[.638,.711,.754,.468,.485,.632,-.178,-.17,-.159,-.029,-.018,-.003,-.031,-.021,-.005,-.186,-.177,-.166,.035,.023,.004,.063,.058,.049,-.033,-.047,-.076],qa=[{sky:0,rays:.12,sunMul:1,shMul:1,exposure:1.62,cloud:.75,fog:7e-4,bloom:.01,warm:0,sat:1.03,contrast:1,lift:[0,0,.004],fogTint:[.92,.95,1],wind:.62,sunE:[3.955,3.982,3.628],sh:AT},{sky:1,rays:.24,sunMul:.8,shMul:.85,exposure:.66,cloud:.2,fog:.001,bloom:.02,warm:.06,sat:1,contrast:1.06,lift:[.01,.005,0],fogTint:[.92,.9,.84],wind:.7,sunE:[8.595,7.27,3.629],sh:RT},{sky:2,rays:.18,sunMul:1,shMul:1,exposure:.72,cloud:0,fog:55e-5,bloom:.012,warm:0,sat:1.04,contrast:1.06,lift:[.006,.004,.012],fogTint:[.5,.48,.56],wind:.45,minSun:[.55,.28,.14],sunE:[.053,.03,.01],sh:CT},{sky:3,rays:0,sunMul:1,shMul:1.25,exposure:.36,cloud:0,fog:.0011,bloom:.035,warm:-.07,sat:.78,contrast:1.08,lift:[0,.004,.014],fogTint:[.9,.95,1.05],wind:.32,moon:!0,sunE:[1.15,1.32,1.7],sh:PT}],IT=[[-62,44],[-25,17],[3,.6],[-4,-16]],DT=[[2,-40],[0,-26],[-3,-7],[-9,16]],LT=["spring","summer","autumn","winter"],l_=[1,1.3,.85,.3],c_=[[1,1,1],[1.07,.98,.88],[.86,.86,1],[.6,.7,1]],Yt=`
#define PI 3.14159265
#define RS(a,b,x) (1.0-smoothstep(b,a,x))
uniform float uTime;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSH[9];
uniform float uSkyKA; uniform float uSkyKB; uniform float uSkyMix; uniform float uSkyDimA; uniform float uGainA; uniform float uGainB;
uniform sampler2D uNoise; uniform vec2 uWindDir; uniform float uWind;
uniform sampler2D uShadow; uniform mat4 uShadowMat; uniform float uShadowStr;
uniform float uFog; uniform vec3 uFogTint; uniform float uCloud;
uniform sampler2D uSim; uniform vec4 uSimRect;
uniform sampler2D uField; uniform vec4 uFieldRect;
uniform float uNight; uniform vec3 uNightFog;
uniform vec4 uHead; uniform vec4 uHead2; uniform vec3 uHeadDir; uniform vec3 uHeadDir2; uniform vec4 uVanGlow; uniform vec4 uVanPos; uniform vec3 uHeadCol; uniform vec3 uWinCol; uniform float uTurnout;
uniform float uWxMix; uniform float uOver; uniform vec3 uOverGain;
uniform vec4 uSeason; uniform float uSnow; uniform float uWet; uniform float uRain; uniform float uSnowFall; uniform vec3 uSnowCol;
uniform sampler2D uHeight; uniform vec4 uHeightRect; uniform vec2 uTreeXZ; uniform vec3 uSkyAvg; uniform vec4 uSunDisc;
float groundAt(vec2 xz){ return textureLod(uHeight, (xz - uHeightRect.xy)/uHeightRect.zw, 0.0).r; }
// lo = 1 is the blurred sky the horizon fog is read from: coarse mips and
// soft cloud edges, so a single cloud never streaks the distant hills.
float cN(vec2 p, float lo){
float l = lo*5.0;
float n = textureLod(uNoise, p, l).r*0.56 + textureLod(uNoise, p*2.17 + 0.31, l).g*0.29;
return n + (lo > 0.5 ? 0.075 : textureLod(uNoise, p*4.63 + 0.57, 0.0).b*0.15);
}
float cov2(float a, float b, float n, float lo){ return smoothstep(a - lo*0.12, b + lo*0.12, n)*(1.0 - lo*0.55); }
// The Milky Way: a great circle falling to the right of the view, its
// bright bulge low on the right horizon, broken by dust lanes.
vec3 milky(vec3 d){
vec3 ax = normalize(vec3(0.69, 0.57, 0.43));
float t = dot(d, ax);
vec3 u = normalize(cross(ax, vec3(0.0, 1.0, 0.0)));
float a = atan(dot(d, cross(ax, u)), dot(d, u));
float n = textureLod(uNoise, vec2(a*0.7, t*2.2), 0.0).r;
float n2 = textureLod(uNoise, vec2(a*2.3, t*6.0) + 0.3, 0.0).g;
float n3 = textureLod(uNoise, vec2(a*6.0, t*14.0) + 0.6, 0.0).b;
float w = 0.15 + 0.08*n;
float band = exp(-t*t/(w*w));
float core = exp(-pow((t - 0.015)/(w*0.4), 2.0));
float lane = smoothstep(0.5, 0.72, n2)*core;
vec3 bd = normalize(vec3(0.42, 0.2, -0.88));
float bulge = exp(-dot(d - bd, d - bd)/0.18);
float g = band*(0.3 + 0.7*smoothstep(0.3, 0.72, n))*(0.6 + 0.4*n3)*(0.5 + 1.3*bulge) - lane*0.4*(0.4 + bulge);
return max(g, 0.0)*mix(vec3(0.6, 0.66, 0.9), vec3(1.0, 0.88, 0.76), core*bulge)*1.1;
}
vec3 skyK(float k, vec3 d, float lo){
float e = max(d.y, 0.0);
vec3 sd = normalize(uSunDisc.xyz + vec3(0.0, 1e-4, 0.0));
float mu = max(dot(d, sd), 0.0);
float az = max(dot(normalize(d.xz + 1e-5), normalize(sd.xz + 1e-5)), 0.0);
vec2 cp = d.xz/(e + 0.085);
vec2 dr = uWindDir*uTime*0.0016;
float hz = smoothstep(0.0, 0.035, e);
vec3 c;
if (k < 0.5) {
c = mix(vec3(0.3, 0.37, 0.52), vec3(0.035, 0.07, 0.2), pow(e, 0.4));
c += vec3(0.5, 0.48, 0.42)*pow(mu, 6.0)*0.6 + vec3(0.2, 0.2, 0.2)*pow(1.0 - e, 10.0);
vec2 p = cp*0.1 + dr*2.0 + vec2(0.31, 0.88);
float big = textureLod(uNoise, p*0.3 + 0.21, lo*3.0).g;
float n = cN(p, lo) + (big - 0.5)*0.4;
float cov = cov2(0.545, 0.585, n, lo);
float lit = 0.7;
if (lo < 0.5) {
float nu = cN(p*0.96, 0.0) + (textureLod(uNoise, p*0.96*0.3 + 0.21, 0.0).g - 0.5)*0.4;
float ns = cN(p + normalize(sd.xz + 1e-5)*0.02, 0.0);
lit = clamp(0.6 + (n - nu)*9.0 + (n - ns)*3.0, 0.0, 1.0);
}
vec3 cc = mix(vec3(0.36, 0.41, 0.52), vec3(1.85, 1.82, 1.76), lit);
cc = mix(cc, vec3(0.5, 0.55, 0.66), smoothstep(0.66, 0.8, n)*0.5);
c = mix(c, cc, cov*hz);
} else if (k < 1.5) {
c = mix(vec3(0.52, 0.57, 0.58), vec3(0.15, 0.22, 0.42), pow(e, 0.35));
c += vec3(0.3, 0.28, 0.22)*pow(mu, 3.0);
vec2 p = cp*0.035 + dr*0.7 + vec2(0.71, 0.2);
float n = cN(p, lo);
float cov = cov2(0.46, 0.7, n, lo)*smoothstep(0.08, 0.5, e);
vec3 cc = mix(vec3(0.5, 0.52, 0.52), vec3(0.95, 0.9, 0.78), clamp(0.4 + mu*0.8, 0.0, 1.0));
c = mix(c, cc, cov*0.75);
} else if (k < 2.5) {
c = mix(vec3(0.85, 0.66, 0.56), vec3(0.2, 0.19, 0.28), pow(e, 0.4));
c += vec3(2.6, 1.3, 0.45)*pow(az, 6.0)*exp(-e*10.0) + vec3(0.9, 0.6, 0.4)*pow(mu, 3.0)*0.35;
vec2 p = cp*0.11 + dr*2.0 + vec2(0.37, 0.05);
float big = textureLod(uNoise, cp*0.012 + vec2(0.62, 0.17), lo*3.0).r;
float n = cN(p, lo);
float mask = smoothstep(0.4, 0.58, big + (1.0 - az)*0.22)*smoothstep(0.03, 0.22, e);
float cov = cov2(0.42, 0.6, n, lo)*mask;
vec3 under = mix(vec3(0.42, 0.34, 0.42), vec3(1.25, 0.66, 0.52), pow(az, 3.0)*(1.0 - e));
vec3 cc = mix(vec3(0.24, 0.22, 0.28), under, smoothstep(0.45, 0.72, n));
c = mix(c, cc, cov*0.92);
} else if (k < 3.5) {
c = mix(vec3(0.3, 0.4, 0.72), vec3(0.08, 0.15, 0.38), pow(e, 0.5));
if (lo < 0.5) c += milky(d)*smoothstep(0.0, 0.2, e);
} else if (k < 4.5) {
c = mix(vec3(0.42, 0.42, 0.41), vec3(0.26, 0.27, 0.28), pow(e, 0.6));
float n = cN(cp*0.03 + dr*2.0, lo);
c *= 0.82 + 0.3*n;
} else {
c = mix(vec3(0.6, 0.63, 0.68), vec3(0.42, 0.45, 0.52), pow(e, 0.6));
float n = cN(cp*0.03 + dr*1.2, lo);
c *= 0.88 + 0.2*n;
}
return c;
}
vec3 skyMix(vec3 d, float lo){
vec3 s = vec3(0.0);
if (uOver < 0.999) {
if (uSkyMix < 0.001) s = skyK(uSkyKA, d, lo)*uSkyDimA*uGainA;
else if (uSkyMix > 0.999) s = skyK(uSkyKB, d, lo)*uGainB;
else s = mix(skyK(uSkyKA, d, lo)*uSkyDimA*uGainA, skyK(uSkyKB, d, lo)*uGainB, uSkyMix);
}
if (uOver > 0.001) s = mix(s, mix(skyK(4.0, d, lo), skyK(5.0, d, lo), uWxMix)*uOverGain, uOver);
return s;
}
vec3 skyRad(vec3 d){ return skyMix(d, 0.0); }
uniform sampler2D uFogLUT;
vec3 fogColor(vec3 dir){
float az = degrees(atan(dir.x, -dir.z));
return textureLod(uFogLUT, vec2(clamp((az + 100.0)/200.0, 0.001, 0.999), 0.5), 0.0).rgb;
}
float fogAmount(vec3 wp){
float d = length(wp - cameraPosition);
float hf = exp(-max(wp.y - 2.0, 0.0)*0.018);
return (1.0 - exp(-d*uFog))*mix(0.55, 1.0, hf);
}
vec3 shIrr(vec3 n){
float x=n.x, y=n.y, z=n.z;
vec3 r = 3.141593*0.282095*uSH[0] + 2.094395*0.488603*(uSH[1]*y + uSH[2]*z + uSH[3]*x)
+ 0.785398*(1.092548*(uSH[4]*x*y + uSH[5]*y*z + uSH[7]*x*z) + 0.315392*uSH[6]*(3.0*z*z-1.0) + 0.546274*uSH[8]*(x*x-y*y));
return max(r, vec3(0.0));
}
float gustAt(vec2 xz){
float n1 = textureLod(uNoise, xz*0.0105 - uWindDir*uTime*0.050, 0.0).r;
float n2 = textureLod(uNoise, xz*0.036 - uWindDir*uTime*0.135 + 0.37, 0.0).g;
return smoothstep(0.36, 0.80, n1*0.72 + n2*0.28);
}
float cloudAt(vec3 wp){
if (uCloud <= 0.0) return 1.0;
float n = textureLod(uNoise, wp.xz*0.0019 - uWindDir*uTime*0.0021 + vec2(0.31,0.77), 0.0).b;
return 1.0 - uCloud*smoothstep(0.56, 0.70, n)*0.6;
}
float shadowAt(vec3 wp, float bias, float spread){
vec4 sp = uShadowMat*vec4(wp,1.0);
vec3 c = sp.xyz*0.5+0.5;
if (c.x<0.0||c.x>1.0||c.y<0.0||c.y>1.0||c.z>1.0) return 1.0;
vec2 ts = spread/vec2(textureSize(uShadow,0));
float s = 0.0;
s += step(c.z-bias, texture2D(uShadow, c.xy + vec2(-1.0,-1.0)*ts).r);
s += step(c.z-bias, texture2D(uShadow, c.xy + vec2( 1.0,-1.0)*ts).r);
s += step(c.z-bias, texture2D(uShadow, c.xy + vec2(-1.0, 1.0)*ts).r);
s += step(c.z-bias, texture2D(uShadow, c.xy + vec2( 1.0, 1.0)*ts).r);
s += step(c.z-bias, texture2D(uShadow, c.xy).r)*2.0;
s += step(c.z-bias, texture2D(uShadow, c.xy + vec2( 0.0,-1.6)*ts).r);
s += step(c.z-bias, texture2D(uShadow, c.xy + vec2( 0.0, 1.6)*ts).r);
return mix(1.0, s/8.0, uShadowStr);
}
float shadow1(vec3 wp, float bias){
vec4 sp = uShadowMat*vec4(wp,1.0);
vec3 c = sp.xyz*0.5+0.5;
if (c.x<0.0||c.x>1.0||c.y<0.0||c.y>1.0||c.z>1.0) return 1.0;
return mix(1.0, step(c.z-bias, textureLod(uShadow, c.xy, 0.0).r), uShadowStr);
}
vec3 vanLights(vec3 alb, vec3 N, vec3 wp){
vec3 c = vec3(0.0);
if (uHead.w > 0.0) {
for (int i = 0; i < 2; i++) {
vec3 lp = i == 0 ? uHead.xyz : uHead2.xyz;
vec3 hd = normalize(i == 0 ? uHeadDir : uHeadDir2);
vec3 L = lp - wp; float d = length(L); L /= d;
float ca = dot(-L, hd);
float cone = smoothstep(uTurnout > 0.5 ? 0.938 : 0.9781, 0.9976, ca);
float reach = RS(15.0, 9.0, d);
c += alb*uHeadCol*cone*reach*uHead.w/(0.6 + d*d*0.06)*(0.4 + 0.6*max(dot(N, L), 0.0));
}
}
if (uVanGlow.w > 0.0) {
vec3 L = uVanGlow.xyz - wp; float d = length(L); L /= d;
c += alb*uWinCol*uVanGlow.w/(1.0 + d*d*0.9)*(0.4 + 0.6*max(dot(N, L), 0.0));
}
return c;
}
float vanShade(vec3 wp){
if (uVanPos.w <= 0.0) return 1.0;
if (uTurnout > 0.5) {
vec2 fwd = normalize(uHeadDir.xz + uHeadDir2.xz + vec2(0.0, 1e-4));
vec2 rgt = vec2(fwd.y, -fwd.x);
vec2 rel = wp.xz - uVanPos.xy;
vec2 q = abs(vec2(dot(rel, rgt), dot(rel, fwd))) - vec2(0.87, 2.18)*(uVanPos.z/2.964);
float boxd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
return 1.0 - min(0.92, uVanPos.w*1.35)*RS(0.75, -0.08, boxd);
}
float d = length((wp.xz - uVanPos.xy)*vec2(0.8, 1.25));
return 1.0 - uVanPos.w*RS(uVanPos.z, uVanPos.z*0.3, d);
}
float turnoutAt(vec2 xz){
if (uTurnout < 0.5) return 0.0;
vec2 fwd = normalize(uHeadDir.xz + uHeadDir2.xz + vec2(0.0, 1e-4));
vec2 rgt = vec2(fwd.y, -fwd.x);
vec2 rel = xz - uVanPos.xy;
float dx = dot(rel, rgt);
float dz = dot(rel, fwd);
float n = textureLod(uNoise, xz*0.13, 0.0).r - 0.5;
float ell = length(vec2(dx/2.75, (dz - 0.15)/4.02)) + n*0.2;
return 1.0 - smoothstep(0.70, 1.10, ell);
}
vec3 sunLight(vec3 alb, vec3 N, vec3 V, float sh, float rough, float trans, vec3 tcol){
vec3 L = uSunDir;
float ndl = dot(N, L);
float nl = max(ndl, 0.0);
vec3 diff = alb*(1.0/PI)*nl;
vec3 H = normalize(L+V);
float ndh = max(dot(N,H),0.0), ndv = max(dot(N,V),0.02);
float a = rough*rough, a2 = a*a, dd = ndh*ndh*(a2-1.0)+1.0;
float D = a2/(PI*dd*dd);
float k = a*0.5;
float G = ndv/(ndv*(1.0-k)+k) * nl/(nl*(1.0-k)+k+1e-4);
float F = 0.04 + 0.96*pow(1.0-max(dot(H,V),0.0), 5.0);
vec3 spec = vec3(D*G*F/(4.0*ndv));
float back = max(-ndl, 0.0);
float fwd = pow(max(dot(-V, L), 0.0), 5.0);
vec3 tr = tcol*(back*0.55 + fwd*1.5)*trans*(1.0/PI);
return uSunCol*sh*(diff + spec + tr);
}
`,sf=`
vec4 fieldAt(vec2 xz){ return textureLod(uField, (xz - uFieldRect.xy)/uFieldRect.zw, 0.0); }
vec2 windVec(vec2 xz, float rnd, out float g){
g = fieldAt(xz).r;
vec2 perp = vec2(-uWindDir.y, uWindDir.x);
float sway = sin(uTime*(1.7+rnd*0.9) + rnd*6.283 + dot(xz, vec2(0.61,0.37)));
float flick = sin(uTime*(5.3+rnd*2.0) + rnd*17.0);
return uWindDir*uWind*(0.10 + 0.78*g + 0.06*sway) + perp*uWind*(sway*(0.05+0.10*g) + flick*0.025*g);
}
vec2 touchAt(vec2 xz){
vec2 uv = (xz - uSimRect.xy)/uSimRect.zw;
if (uv.x<=0.0||uv.y<=0.0||uv.x>=1.0||uv.y>=1.0) return vec2(0.0);
return textureLod(uSim, uv, 0.0).xy;
}
void stalk(vec2 D, float H, float t, out vec3 P, out vec3 T){
float a = length(D);
vec2 dd = a > 1e-4 ? D/a : vec2(0.0, 1.0);
float tilt = a*1.12;
vec3 tip = vec3(dd.x*sin(tilt), cos(tilt), dd.y*sin(tilt))*H;
vec3 p1 = vec3(dd.x*sin(tilt*0.45), cos(tilt*0.45), dd.y*sin(tilt*0.45))*H*0.5;
P = 2.0*t*(1.0-t)*p1 + t*t*tip;
T = normalize(2.0*(1.0-t)*p1 + 2.0*t*(tip-p1) + vec3(0.0,1e-4,0.0));
}
`,Go=`
uniform mat4 uTreeM; uniform vec3 uTreeBase; uniform float uTreeH; uniform float uSway; uniform vec3 uLeafTint; uniform vec3 uBarkTint;
uniform vec3 uBlossom; uniform vec3 uAutA; uniform vec3 uAutB; uniform vec3 uAutC;
vec3 treeWind(vec3 p, float leaf){
float h = clamp((p.y - uTreeBase.y)/uTreeH, 0.0, 1.4);
float g = gustAt(uTreeBase.xz + (p.xz - uTreeBase.xz)*0.35);
vec2 wd = uWindDir; vec2 pd = vec2(-wd.y, wd.x);
float sway = (0.3 + 0.7*g)*uWind*uSway;
float t = uTime;
vec3 off = vec3(wd.x, 0.0, wd.y)*(sway*0.55 + sin(t*0.85)*0.16*sway)*h*h;
off += vec3(pd.x, 0.0, pd.y)*sin(t*0.61 + 1.3)*0.08*sway*h*h;
vec2 r2 = p.xz - uTreeBase.xz; float r = length(r2);
float bw = smoothstep(1.5, 8.0, r)*smoothstep(0.15, 0.6, h);
vec3 n3 = textureLod(uNoise, p.xz*0.045 + vec2(t*0.045, -t*0.035), 0.0).rgb - 0.5;
off += vec3(n3.x, n3.y*0.8, n3.z)*bw*sway*1.25;
off.y += sin(t*1.6 + r*0.55 + p.x*0.3)*0.09*bw*sway;
if (leaf > 0.0) {
vec3 f = vec3(sin(t*8.3 + p.x*7.1 + p.y*3.3), sin(t*9.7 + p.z*6.3 + p.x*2.0), sin(t*7.1 + p.y*5.7 + p.z*2.2));
off += f*0.032*leaf*(0.35 + g)*uWind;
}
return off;
}
`,so="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",qp=`
vec3 boxCentre(vec3 box){
vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
vec2 f2 = normalize(fwd.xz + vec2(1e-5));
return vec3(cameraPosition.x + f2.x*box.x*0.3, cameraPosition.y - 1.6, cameraPosition.z + f2.y*box.z*0.3);
}
vec2 boxXZ(vec2 r, vec3 ctr, vec3 box){ return ctr.xz + (fract(r - ctr.xz/box.xz) - 0.5)*box.xz; }
`,lf="vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);",NT=`
uniform sampler2D uPrev; uniform vec4 uRect; uniform float uDt; uniform float uTime;
uniform vec2 uB0; uniform vec2 uB1; uniform float uBrushR; uniform float uBrushOn; uniform vec2 uMoveDir; uniform float uSpeed;
uniform vec4 uRip[6]; uniform float uSpring;
varying vec2 vUv;
void main(){
vec4 s = texture2D(uPrev, vUv);
vec2 d = s.xy, v = s.zw;
vec2 p = uRect.xy + vUv*uRect.zw;
vec2 acc = -15.0*uSpring*d - 3.1*sqrt(uSpring)*v;
for (int i=0;i<6;i++){
vec4 r = uRip[i];
float age = uTime - r.z;
if (age < 0.0 || age > 5.0) continue;
vec2 q = p - r.xy; float L = length(q);
float rad = age*7.5;
float q2 = (L-rad)/1.3; float w = exp(-q2*q2);
acc += (q/max(L,1e-3))*w*r.w*70.0*exp(-age*0.75)/(1.0 + L*0.05);
}
v += acc*uDt;
d += v*uDt;
if (uBrushOn > 0.0){
vec2 ab = uB1 - uB0;
float h = clamp(dot(p-uB0, ab)/max(dot(ab,ab),1e-6), 0.0, 1.0);
vec2 q = p - (uB0 + ab*h);
float L = length(q);
float f = RS(uBrushR, uBrushR*0.2, L);
if (f > 0.0){
vec2 rd = L > 1e-3 ? q/L : uMoveDir;
vec2 T = (rd*0.95 + uMoveDir*min(uSpeed*0.18, 0.75))*(0.55 + 0.75*f);
float m = clamp(f*uDt*26.0*uBrushOn, 0.0, 1.0);
d = mix(d, T, m);
v *= 1.0 - m*0.9;
}
}
d = clamp(d, vec2(-1.6), vec2(1.6));
gl_FragColor = vec4(d, v);
}`,FT=`
uniform mat4 uInvVP; uniform float uPixAng; uniform vec4 uMet[4]; uniform vec4 uMetB[4]; uniform vec4 uMoonDisc; uniform float uSunGlow; uniform float uSunSize; uniform float uMoonSize; uniform float uStars;
varying vec2 vNdc;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
vec3 starLayer(vec3 d, float N, float prob, float bright, float sharp, float seed){
float el = asin(clamp(d.y, -1.0, 1.0)), az = atan(d.x, -d.z);
float rows = N*0.5;
float iy = floor((el/PI + 0.5)*rows);
float cel = cos(((iy + 0.5)/rows - 0.5)*PI);
float cols = max(floor(N*cel), 1.0);
float ix = floor((az/(2.0*PI) + 0.5)*cols);
vec2 cell = vec2(ix, iy) + seed;
if (h21(cell) > prob) return vec3(0.0);
vec2 j = vec2(h21(cell + 1.7), h21(cell + 5.3))*0.6 + 0.2;
float sel = ((iy + j.y)/rows - 0.5)*PI, saz = ((ix + j.x)/cols - 0.5)*2.0*PI;
vec3 sd = vec3(sin(saz)*cos(sel), sin(sel), -cos(saz)*cos(sel));
float ang = length(d - sd);
float mag = pow(h21(cell + 9.1), sharp);
float b = bright*mag + 0.12;
float tw = 0.72 + 0.28*sin(uTime*(2.5 + 6.0*h21(cell + 3.3)) + h21(cell)*60.0);
float g = exp(-pow(ang/(uPixAng*(0.75 + 0.5*mag)), 2.0));
vec3 tint = mix(vec3(0.72, 0.82, 1.0), vec3(1.0, 0.85, 0.66), h21(cell + 2.2));
return tint*b*g*tw;
}
vec3 meteors(vec3 d){
float eld = degrees(asin(clamp(d.y, -1.0, 1.0))), azd = degrees(atan(d.x, -d.z));
float pxd = degrees(uPixAng);
vec3 c = vec3(0.0);
for (int i = 0; i < 4; i++){
vec4 m = uMet[i], mb = uMetB[i];
float age = uTime - m.w;
if (age < 0.0 || age > mb.y) continue;
float life = age/mb.y;
vec2 dir = vec2(cos(m.z), sin(m.z));
vec2 head = m.xy + dir*mb.x*age;
float ce = cos(radians(eld));
vec2 p = vec2((azd - head.x)*ce, eld - head.y);
vec2 dd = normalize(vec2(dir.x*ce, dir.y));
float along = -dot(p, dd);
float across = abs(p.x*dd.y - p.y*dd.x);
float tail = mb.z*min(1.0, age*3.0);
float fade = smoothstep(0.0, 0.12, life)*(1.0 - smoothstep(0.65, 1.0, life));
float w = pxd*(1.3 - 0.6*clamp(along/max(tail, 1e-3), 0.0, 1.0));
float trail = (along > 0.0 && along < tail) ? exp(-(across*across)/(w*w))*pow(1.0 - along/tail, 1.7) : 0.0;
float headG = exp(-dot(p, p)/(pxd*pxd*3.5));
c += vec3(0.82, 0.93, 1.0)*(trail + headG*1.8)*mb.w*fade;
}
return c;
}
void main(){
vec4 p = uInvVP*vec4(vNdc, 1.0, 1.0);
vec3 d = normalize(p.xyz/p.w - cameraPosition);
vec3 c = min(skyRad(d), vec3(80.0));
if (uSunDisc.w > 0.0) {
float a = length(d - uSunDisc.xyz);
float R = 0.0085*uSunSize;
float low = RS(0.45, 0.0, uSunDisc.y);
vec3 sc = mix(vec3(1.0, 0.95, 0.86), vec3(1.0, 0.58, 0.26), low);
float mu = sqrt(max(1.0 - (a*a)/(R*R), 0.0));
float disc = RS(R, R*0.93, a)*(0.5 + 0.5*mu);
float g = uSunGlow;
vec3 glow = sc*(exp(-a/0.035)*2.6 + exp(-a/0.14)*0.4 + exp(-a/0.5)*0.06)*g;
vec2 hz2 = normalize(d.xz + 1e-5), sz2 = normalize(uSunDisc.xz + 1e-5);
glow += sc*exp(-max(d.y, 0.0)*9.0)*pow(max(dot(hz2, sz2), 0.0), 6.0)*0.6*g*(0.4 + low);
c += (sc*disc*170.0 + glow*1.25)*uSunDisc.w;
}
if (uMoonDisc.w > 0.0) {
vec3 md = uMoonDisc.xyz;
float a = length(d - md);
float R = 0.0135*uMoonSize;
if (a < R*1.05) {
vec3 rt = normalize(cross(md, vec3(0.0, 1.0, 0.0)));
vec3 up = cross(rt, md);
vec2 q = vec2(dot(d - md, rt), dot(d - md, up))/R;
float rr = dot(q, q);
vec3 n = vec3(q, sqrt(max(1.0 - rr, 0.0)));
float lit = smoothstep(-0.05, 0.14, dot(n, normalize(vec3(0.78, 0.22, 0.42))));
float m1 = textureLod(uNoise, q*0.33 + vec2(0.41, 0.17), 0.0).a;
float m2 = textureLod(uNoise, q*1.1 + vec2(0.13, 0.71), 0.0).r;
float alb = 0.58 + 0.42*RS(0.52, 0.36, m1) - 0.08*m2;
vec3 mc = vec3(1.0, 0.97, 0.9)*alb*(lit*(0.55 + 0.45*n.z) + 0.03);
c = mix(c, mc*22.0*uMoonDisc.w, RS(1.0, 0.92, rr)*smoothstep(-0.01, 0.01, md.y + 0.004));
}
c += vec3(0.72, 0.8, 1.0)*(exp(-a/0.022)*0.35 + exp(-a/0.14)*0.07)*uMoonDisc.w;
}
if (uNight > 0.001 && d.y > -0.02) {
float ext = smoothstep(-0.01, 0.16, d.y);
float mw = dot(milky(d), vec3(0.3333));
vec3 st = starLayer(d, 520.0, 0.10, 7.0, 7.0, 0.0) + starLayer(d, 1100.0, 0.07 + clamp(mw*0.15, 0.0, 0.2), 1.4, 9.0, 31.7);
float dark = RS(1.1, 0.35, dot(c, vec3(0.2126, 0.7152, 0.0722)));
c += (st*ext*dark*uStars + meteors(d)*(1.0 - uOver))*uNight;
}
float hz = RS(0.06, -0.04, d.y);
c = mix(c, fogColor(d), hz);
gl_FragColor = vec4(c, 1.0);
}`,UT=`
varying vec3 vWP; varying vec3 vN;
void main(){
vec3 V = normalize(cameraPosition - vWP);
float dist = length(vWP - cameraPosition);
float n1 = texture2D(uNoise, vWP.xz*0.0061).r;
float n2 = texture2D(uNoise, vWP.xz*0.027 + 0.3).g;
float n3 = texture2D(uNoise, vWP.xz*0.11 + 0.7).b;
vec3 alb = mix(vec3(0.050,0.078,0.020), vec3(0.090,0.105,0.032), smoothstep(0.3,0.75,n1));
alb = mix(alb, vec3(0.16,0.14,0.065), smoothstep(0.58,0.78,n2*0.6+n1*0.4)*0.55);
alb = mix(alb, alb*vec3(0.9, 1.18, 0.8), uSeason.x);
alb = mix(alb, mix(vec3(0.13,0.10,0.04), vec3(0.20,0.15,0.06), n1), uSeason.z*0.7 + uSeason.w*0.5);
alb *= 0.82 + 0.36*n3;
float under = 1.0 - smoothstep(48.0, 92.0, dist);
alb = mix(alb, vec3(0.020,0.028,0.009), under*0.9);
if (uSeason.z > 0.001) {
float near = 1.0 - smoothstep(4.0, 13.0, length(vWP.xz - uTreeXZ));
float lit = smoothstep(0.52, 0.66, n2*0.55 + n3*0.45 + near*0.35)*uSeason.z;
vec3 lc = mix(vec3(0.36, 0.16, 0.035), vec3(0.42, 0.27, 0.05), n3);
alb = mix(alb, lc*(0.6 + 0.5*n1), lit*(0.35 + 0.5*near));
}
float sn = 0.0;
vec3 N = normalize(vN);
if (uSnow > 0.001) {
float cover = clamp((uSnow - 0.15 + (n1 - 0.5)*0.55 + (n2 - 0.5)*0.25)*2.2, 0.0, 1.0);
sn = cover;
alb = mix(alb, uSnowCol*(0.93 + 0.07*n3), sn);
under *= 1.0 - sn;
N = normalize(N + vec3(n2 - 0.5, 0.0, n3 - 0.5)*0.22*sn);
}
float wet = uWet*(1.0 - sn);
float tPad = turnoutAt(vWP.xz)*(1.0 - sn);
if (tPad > 0.002) {
float gtex = texture2D(uNoise, vWP.xz*1.9).r;
float gfine = texture2D(uNoise, vWP.xz*7.3 + 0.4).g;
vec3 stone = mix(vec3(0.032,0.034,0.038), vec3(0.062,0.060,0.056), gtex*0.65 + gfine*0.35);
float verge = smoothstep(0.0, 0.35, tPad)*(1.0 - smoothstep(0.55, 0.95, tPad));
stone = mix(stone, vec3(0.088,0.075,0.050)*(0.7 + 0.6*gfine), verge*0.6);
alb = mix(alb, stone, tPad);
under = mix(under, 0.0, tPad);
}
alb *= 1.0 - 0.42*wet;
float g = gustAt(vWP.xz);
vec3 Nc = normalize(N + vec3(uWindDir.x, 0.0, uWindDir.y)*g*0.5*uWind*(1.0 - sn)*(1.0 - tPad));
float sh = shadowAt(vWP + N*0.05, 0.0015, 1.5)*cloudAt(vWP)*vanShade(vWP);
float groundRough = mix(mix(mix(0.95, 0.45, wet), 0.7, sn), 0.48, tPad);
float groundTrans = 0.7*(1.0-under)*(1.0 - sn)*(1.0 - tPad);
vec3 c = sunLight(alb, Nc, V, sh*mix(1.0, 0.35, under), groundRough, groundTrans, alb*vec3(1.8,2.0,0.8));
c += alb*(1.0/PI)*shIrr(N)*mix(1.0, 0.5, under);
c *= 1.0 + 0.22*g*uWind*(1.0-under)*(1.0 - sn)*(1.0 - tPad);
if (wet > 0.01) {
float fr = 0.04 + 0.96*pow(1.0 - max(dot(N, V), 0.0), 5.0);
c += skyRad(reflect(-V, N))*fr*wet*0.5*(1.0 - under*0.7);
}
if (sn > 0.01) {
vec2 cell = floor(vWP.xz*70.0);
float h = fract(sin(dot(cell, vec2(12.9898, 78.233)) + floor(dot(V, vec3(31.0, 17.0, 23.0))))*43758.5453);
vec3 Hs = normalize(uSunDir + V);
float gl = step(0.9965, h)*pow(max(dot(N, Hs), 0.0), 3.0)*(1.0 - smoothstep(6.0, 30.0, dist));
c += uSunCol*sh*gl*sn*6.0;
}
if (uTurnout > 0.5) {
  float vicinity = 1.0 - smoothstep(2.0,11.0,length(vWP.xz - uVanPos.xy));
  vec3 bounce = mix(vec3(0.106,0.091,0.076),vec3(0.095,0.116,0.15),uNight);
  c += bounce*vicinity*vanShade(vWP)*(0.80 + 0.4*n2);
}
c += vanLights(alb, N, vWP);
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c, 1.0);
}`,OT=`
attribute vec4 iA; attribute vec4 iB; attribute vec4 iC;
uniform float uFadeNear; uniform float uFadeFar; uniform float uPix; uniform float uStem; uniform float uGrow;
uniform float uGrassH; uniform vec3 uBlade; uniform vec3 uTip; uniform vec3 uDryC; uniform float uDry;
varying vec3 vWP; varying vec3 vN; varying vec3 vS; varying float vT; varying float vSide;
varying vec3 vAlb; varying vec3 vFogC; varying float vFogF; varying float vSh; varying float vKind;
void main(){
vec3 root = iA.xyz; float rnd = iA.w;
float kind = iC.z;
float tPad = turnoutAt(root.xz);
if (tPad > 0.55 || (uStem > 0.5 && tPad > 0.12)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
float dist = length(root - cameraPosition);
float fade = 1.0 - smoothstep(uFadeNear, uFadeFar, dist);
float Hh = iB.x*fade*uGrow*uGrassH*(1.0 - smoothstep(0.05, 0.55, tPad)*0.94);
float sd = uSnow*(0.09 + 0.07*textureLod(uNoise, root.xz*0.11, 0.0).r);
if (uSnow > 0.001 && kind < 2.5) {
float tuft = smoothstep(0.52, 0.78, textureLod(uNoise, root.xz*0.21 + 0.4, 0.0).g);
float keepP = mix(1.0, (uStem > 0.5 ? 0.25 : 0.035) + 0.42*tuft, uSnow);
float keep = step(fract(rnd*31.7), keepP);
Hh = Hh*keep > sd*1.35 ? Hh - sd : 0.0;
root.y += sd;
}
float g;
vec2 w = windVec(root.xz, rnd, g);
if (uSnow > 0.001) w *= 1.0 - 0.45*uSnow;
float stiff = kind > 1.5 ? 0.55 : clamp(Hh/0.55, 0.45, 1.5);
vec2 D = vec2(cos(iC.x), sin(iC.x))*iB.w*(1.0 + 0.35*uWet) + w*stiff + touchAt(root.xz)*(kind > 2.5 ? 0.8 : 1.0);
if (uRain > 0.001) {
float ph = uTime*2.3 + rnd*41.0;
float k = floor(ph), f = ph - k;
float h = fract(sin(k*12.9898 + rnd*78.233)*43758.5453);
float kick = step(1.0 - 0.55*uRain, h)*exp(-f*7.0)*sin(f*34.0);
float ang = h*40.0;
D += vec2(cos(ang), sin(ang))*kick*0.14*clamp(0.5/max(Hh, 0.12), 0.4, 2.0);
}
float a = length(D); if (a > 1.35) D *= 1.35/a;
float t = position.y;
vec3 P, T;
stalk(D, Hh, t, P, T);
vec3 S0 = vec3(-sin(iB.z), 0.0, cos(iB.z));
vec3 Sb = a > 1e-3 ? vec3(-D.y, 0.0, D.x)/a : S0;
if (dot(Sb, S0) < 0.0) Sb = -Sb;
vec3 S = normalize(mix(S0, Sb, clamp(a, 0.0, 1.0)*0.6));
S = normalize(S - T*dot(S, T));
float wdt;
if (uStem > 0.5) {
float head = kind > 2.5 ? 0.0 : smoothstep(0.78, 0.83, t)*pow(max(sin(PI*clamp((t-0.79)/0.21,0.0,1.0)),0.0), 0.6);
wdt = iB.y + head*0.0085;
} else {
wdt = iB.y*(1.0 - pow(t, 2.3))*(0.78 + 0.22*smoothstep(0.0, 0.18, t));
}
wdt = max(wdt, dist*uPix*0.75*(1.0 - t*0.8));
vec3 wp = root + P + S*position.x*wdt*0.5;
vec3 N = normalize(cross(S, T));
vWP = wp; vN = N; vS = S; vT = t; vSide = position.x; vKind = kind;
float tone = iC.y, ct = floor(iC.w)/100.0;
float pch = fract(iC.w);
vec3 c1 = uBlade, c2 = uTip, c0 = uBlade*vec3(0.27, 0.27, 0.33);
vec3 lush = c2*vec3(0.35, 0.62, 0.77), olive = c2*vec3(1.30, 0.87, 1.18);
vec3 alb = mix(c0, c1, smoothstep(0.0, 0.42, t));
vec3 tipc = mix(c2, mix(lush, olive, smoothstep(0.35, 0.75, pch)), 0.55);
alb = mix(alb, tipc, smoothstep(0.38, 1.0, t)*(0.55 + 0.45*ct));
alb = mix(alb, alb*vec3(1.14, 1.0, 0.78), smoothstep(0.55, 1.0, ct)*0.5);
alb *= tone*(0.85 + 0.3*pch);
bool isDry = (kind > 0.5 && kind < 1.5) ? fract(rnd*13.7) < uDry/0.08 : (kind < 0.5 && fract(rnd*7.31) < max(uDry - 0.08, 0.0)/0.92);
if (isDry) alb = mix(uDryC*vec3(0.25, 0.31, 0.29), uDryC*tone, smoothstep(0.05,0.6,t));
if (uStem > 0.5) {
vec3 stemC = mix(vec3(0.045,0.075,0.02), vec3(0.14,0.16,0.06), t);
vec3 headC = vec3(0.21, 0.175, 0.09)*tone;
vec3 straw = uDryC*vec3(0.55, 0.5, 0.42)*tone;
float ripe = uSeason.z + uSeason.w;
stemC = mix(stemC, mix(straw*0.55, straw, t), ripe);
headC = mix(mix(headC, vec3(0.09, 0.14, 0.04)*tone, uSeason.x), straw*1.15, ripe);
alb = kind > 2.5 ? mix(vec3(0.05,0.085,0.025), vec3(0.11,0.17,0.06), t) : mix(stemC, headC, smoothstep(0.78, 0.84, t));
}
vAlb = alb;
vec3 mid = root + vec3(0.0, Hh*0.6, 0.0);
vSh = shadow1(mid, 0.004)*(1.0 - uCloud*smoothstep(0.56, 0.70, fieldAt(root.xz).g)*0.6)*vanShade(root);
vFogF = fogAmount(wp);
vFogC = vFogF > 0.004 ? fogColor(normalize(wp - cameraPosition)) : vec3(0.0);
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,BT=`
uniform float uStem;
varying vec3 vWP; varying vec3 vN; varying vec3 vS; varying float vT; varying float vSide;
varying vec3 vAlb; varying vec3 vFogC; varying float vFogF; varying float vSh; varying float vKind;
void main(){
vec3 V = normalize(cameraPosition - vWP);
vec3 N = normalize(vN);
if (dot(N, V) < 0.0) N = -N;
float t = clamp(vT, 0.0, 1.0);
float side = clamp(vSide, -1.0, 1.0);
vec3 Nr = normalize(N + normalize(vS + vec3(1e-5))*side*0.5);
vec3 alb = max(vAlb, vec3(0.0));
alb *= 0.9 + 0.14*(1.0 - abs(side));
if (uStem > 0.5 && vKind < 2.5 && t > 0.79) alb *= 0.75 + 0.5*fract(sin(floor(t*95.0)*12.9898)*43758.5);
float ao = mix(mix(0.16, 0.62, uSnow), 1.0, pow(t, 0.75));
float self = mix(mix(0.22, 0.6, uSnow), 1.0, smoothstep(0.0, 0.8, t));
alb *= 1.0 - 0.32*uWet;
vec3 tcol = alb*vec3(1.85, 2.0, 0.9) + vec3(0.008, 0.012, 0.0);
vec3 Nl = normalize(Nr + vec3(0.0, 0.55, 0.0));
vec3 c = sunLight(alb, Nl, V, vSh*self, mix(0.56, 0.3, uWet), 1.0, tcol);
c += alb*(1.0/PI)*shIrr(normalize(Nr + vec3(0.0, 0.7, 0.0)))*ao;
if (uWet > 0.01) {
float fr = 0.03 + 0.97*pow(1.0 - abs(dot(Nr, V)), 5.0);
c += uSkyAvg*fr*uWet*0.22*ao;
}
if (uTurnout > 0.5) {
  float verge = 1.0 - smoothstep(3.0,11.0,length(vWP.xz - uVanPos.xy));
  c += (vec3(0.073,0.083,0.095) + 0.45*alb)*verge*ao;
}
c += vanLights(alb*mix(0.5, 1.0, t), Nl, vWP);
c = mix(c, vFogC, vFogF);
gl_FragColor = vec4(c, 1.0);
}`,zT=`
attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; attribute float iBlown; uniform float uYellow;
varying vec2 vUv; varying float vA; varying vec3 vWP; varying float vSh; varying vec3 vFogC; varying float vFogF; varying float vYel;
void main(){
vYel = step(fract(iA.w*7.77 + 0.13), uYellow);
vec3 root = iA.xyz;
if (turnoutAt(root.xz) > 0.12) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
float g; vec2 w = windVec(root.xz, iA.w, g);
vec2 D = vec2(cos(iC.x), sin(iC.x))*iB.w + w*0.55 + touchAt(root.xz)*0.8;
float a = length(D); if (a > 1.35) D *= 1.35/a;
vec3 P, T; stalk(D, iB.x, 1.0, P, T);
vec3 c = root + P + T*0.012;
float age = uTime - iBlown;
float gone = vYel > 0.5 ? 0.0 : smoothstep(0.0, 0.35, age)*(1.0 - smoothstep(24.0, 30.0, age));
float R = (vYel > 0.5 ? 0.021 : 0.026)*(1.0 - gone*0.85);
vA = 1.0 - gone;
${lf}
vec3 wp = c + (right*position.x + up*position.y)*R;
vUv = position.xy*0.5 + 0.5; vWP = c;
vSh = shadowAt(c, 0.004, 2.0)*cloudAt(c);
vFogF = fogAmount(c); vFogC = fogColor(normalize(c - cameraPosition));
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,kT=`
uniform sampler2D uPuff; uniform sampler2D uBloom; uniform vec3 uFlowerA;
varying vec2 vUv; varying float vA; varying vec3 vWP; varying float vSh; varying vec3 vFogC; varying float vFogF; varying float vYel;
void main(){
vec4 t = vYel > 0.5 ? texture2D(uBloom, vUv) : texture2D(uPuff, vUv);
float a = t.a*vA;
if (a < 0.02) discard;
vec3 V = normalize(cameraPosition - vWP);
float back = pow(max(dot(-V, uSunDir), 0.0), 3.0)*(1.0 - vYel*0.7);
vec3 alb = vYel > 0.5 ? uFlowerA*t.r*0.8 : t.rgb*0.95;
vec3 c = alb*(1.0/PI)*(shIrr(vec3(0.0,1.0,0.0))*1.5 + uSunCol*vSh*(0.85 + 2.6*back));
c = mix(c, vFogC, vFogF);
gl_FragColor = vec4(c*a, a);
}`,HT=`
attribute vec4 iA; attribute vec4 iB; attribute vec4 iC;
varying vec2 vUv; varying vec3 vWP; varying vec3 vN; varying float vSh; varying vec3 vFogC; varying float vFogF; varying float vType;
void main(){
vec3 root = iA.xyz;
if (turnoutAt(root.xz) > 0.12) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
float g; vec2 w = windVec(root.xz, iA.w, g);
vec2 D = vec2(cos(iC.x), sin(iC.x))*iB.w + w*0.5 + touchAt(root.xz)*0.85;
float a = length(D); if (a > 1.35) D *= 1.35/a;
vec3 P, T; stalk(D, iB.x, 1.0, P, T);
vec3 c = root + P + T*0.004;
float type = floor((fract(iC.w) - 0.5)*10.0 + 0.5);
vType = type;
float R = (type < 0.5 ? 0.022 : type < 1.5 ? 0.027 : type < 2.5 ? 0.017 : 0.012)*(0.85 + 0.3*fract(iA.w*9.1));
vec3 toCam = normalize(cameraPosition - c);
vec3 N = normalize(vec3(0.0, 1.0, 0.0)*0.8 + toCam*0.35 + T*0.4 + vec3(fract(iA.w*17.0) - 0.5, 0.0, fract(iA.w*29.0) - 0.5)*0.5);
vec3 rgt = normalize(cross(N, abs(N.y) > 0.99 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
vec3 up = cross(rgt, N);
float spin = iA.w*6.283;
vec2 q = vec2(position.x*cos(spin) - position.y*sin(spin), position.x*sin(spin) + position.y*cos(spin));
vec3 wp = c + (rgt*q.x + up*q.y)*R;
vec2 cell = vec2(mod(type, 2.0), floor(type/2.0));
vUv = (vec2(position.x, -position.y)*0.5 + 0.5)*0.5 + cell*0.5;
vUv.y = 1.0 - vUv.y;
vWP = c; vN = N;
vSh = shadowAt(c, 0.004, 2.0)*cloudAt(c);
vFogF = fogAmount(c); vFogC = fogColor(normalize(c - cameraPosition));
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,VT=`
uniform sampler2D uWild; uniform vec3 uFlowerA; uniform vec3 uFlowerB; uniform vec3 uFlowerC;
varying vec2 vUv; varying vec3 vWP; varying vec3 vN; varying float vSh; varying vec3 vFogC; varying float vFogF; varying float vType;
void main(){
vec4 t = texture2D(uWild, vUv);
if (t.a < 0.35) discard;
vec3 petal = vType < 0.5 ? uFlowerA : vType < 1.5 ? uFlowerB : vType < 2.5 ? uFlowerC : uFlowerC*vec3(0.62, 0.95, 1.5);
vec3 mid = vType < 0.5 ? uFlowerA*vec3(0.75, 0.8, 0.4) : vType < 2.5 ? uFlowerA : vec3(0.9);
float gm = clamp(t.g*1.6, 0.0, 1.0);
vec3 alb = mix(petal*(0.25 + 0.75*t.r), mid*(0.4 + 0.6*t.g), gm);
alb *= 1.0 - 0.25*uWet;
vec3 V = normalize(cameraPosition - vWP);
vec3 N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
float ndl = dot(N, uSunDir);
float back = pow(max(dot(-V, uSunDir), 0.0), 3.0);
vec3 c = uSunCol*vSh*alb*(1.0/PI)*(max(ndl, 0.0)*0.85 + 0.25 + back*1.2);
c += alb*(1.0/PI)*shIrr(normalize(N + vec3(0.0, 0.6, 0.0)))*0.9;
c += vanLights(alb, N, vWP);
c = mix(c, vFogC, vFogF);
gl_FragColor = vec4(c, 1.0);
}`,GT=`
attribute vec4 iR; uniform vec3 uBox; uniform float uAmt; uniform float uPixAng;
varying float vA; varying float vX; varying vec3 vCol;
void main(){
if (iR.w > uAmt) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
vec3 ctr = boxCentre(uBox);
float spd = 7.0 + 3.0*fract(iR.w*71.3);
vec2 drift = uWindDir*(0.5 + uWind*3.2);
float H = uBox.y;
float ty = fract(iR.y + uTime*spd/H);
vec3 p;
p.xz = boxXZ(iR.xz, ctr, uBox) + drift*(ty*H/spd);
p.y = ctr.y + H*0.82 - ty*H;
vec3 vel = normalize(vec3(drift.x, -spd, drift.y));
float len = spd*0.03 + 0.05;
vec3 toC = cameraPosition - p; float dist = length(toC);
vec3 side = normalize(cross(vel, toC/dist));
float wdt = max(0.0018, dist*uPixAng*0.85);
vec3 wp = p + side*position.x*wdt - vel*(position.y*0.5 + 0.5)*len;
vX = position.x;
float edge = 1.0 - smoothstep(uBox.x*0.34, uBox.x*0.5, length(p.xz - ctr.xz));
vA = edge*smoothstep(0.3, 1.5, dist)*smoothstep(0.0, 0.05, ty)*smoothstep(-0.05, 0.25, p.y - groundAt(p.xz));
vec3 V = toC/dist;
vCol = vA > 0.001 ? skyRad(normalize(vec3(-V.x, 0.4, -V.z)))*0.8 + vanLights(vec3(1.0), V, p)*3.0 : vec3(0.0);
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,WT=`
varying float vA; varying float vX; varying vec3 vCol;
void main(){
float a = vA*(1.0 - vX*vX);
if (a < 0.002) discard;
gl_FragColor = vec4(vCol*a*0.5, a*0.3);
}`,XT=`
attribute vec4 iR; uniform vec3 uBox; uniform float uAmt; uniform float uPixAng;
varying float vA; varying vec2 vQ; varying vec3 vWP; varying float vBlur;
void main(){
if (iR.w > uAmt) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
vec3 ctr = boxCentre(uBox);
float spd = 0.7 + 0.65*fract(iR.w*51.7);
float H = uBox.y;
float ty = fract(iR.y + uTime*spd/H);
float tf = ty*H/spd;
vec2 drift = uWindDir*(0.25 + uWind*1.5);
float ph = iR.w*40.0;
vec3 p;
p.xz = boxXZ(iR.xz, ctr, uBox) + drift*tf;
p.x += sin(uTime*(0.6 + iR.x) + ph)*0.3 + sin(tf*1.1 + ph*2.0)*0.25;
p.z += cos(uTime*(0.5 + iR.z) + ph)*0.3 + cos(tf*0.9 + ph)*0.2;
p.y = ctr.y + H*0.85 - ty*H;
vec3 toC = cameraPosition - p; float dist = length(toC);
${lf}
float size = 0.0055 + 0.0075*pow(fract(iR.w*13.7), 1.5);
float blur = RS(2.2, 0.5, dist);
float S = max(size*(1.0 + blur*3.5), dist*uPixAng*1.5);
vBlur = blur;
float edge = 1.0 - smoothstep(uBox.x*0.34, uBox.x*0.5, length(p.xz - ctr.xz));
vA = edge*smoothstep(0.15, 0.5, dist)*clamp(size*2.2/S, 0.2, 1.0)*smoothstep(0.0, 0.05, ty)*smoothstep(-0.02, 0.15, p.y - groundAt(p.xz));
vQ = position.xy; vWP = p;
gl_Position = projectionMatrix*viewMatrix*vec4(p + (right*position.x + up*position.y)*S, 1.0);
}`,qT=`
varying float vA; varying vec2 vQ; varying vec3 vWP; varying float vBlur;
void main(){
float d = length(vQ);
float a = vA*RS(1.0, mix(0.3, 0.0, vBlur), d)*(1.0 - 0.55*vBlur);
if (a < 0.003) discard;
vec3 V = normalize(cameraPosition - vWP);
float back = pow(max(dot(-V, uSunDir), 0.0), 4.0);
vec3 c = uSnowCol*(1.0/PI)*(shIrr(vec3(0.0, 1.0, 0.0))*1.5 + uSunCol*(0.6 + back*1.5)) + vanLights(uSnowCol, V, vWP)*1.6;
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c*a, a);
}`,YT=`
attribute vec4 iR; attribute vec4 iS;
uniform vec3 uCanopyC; uniform vec3 uCanopyR; uniform float uLeafAmt; uniform float uPetalAmt; uniform float uPetalShare; uniform vec3 uBox;
varying vec2 vUv; varying vec3 vWP; varying vec3 vN; varying vec3 vCol; varying float vA;
vec3 rot(vec3 v, vec3 k, float a){ return v*cos(a) + cross(k, v)*sin(a) + k*dot(k, v)*(1.0 - cos(a)); }
void main(){
bool petal = fract(iS.z*5.31) < uPetalShare;
if (iR.w > (petal ? uPetalAmt : uLeafAmt)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
bool tree = iS.x < 0.62;
vec3 p; float landed = 0.0, a = 1.0, t;
if (tree) {
float T = 16.0 + 12.0*iS.w;
float ph = fract(uTime/T + iR.w*13.0);
t = ph*T;
vec3 s0 = uCanopyC + (iR.xyz*2.0 - 1.0)*uCanopyR*vec3(0.8, 0.55, 0.8);
float g0 = groundAt(s0.xz);
float fallT = max(s0.y - g0, 0.5)/(petal ? 0.8 : 1.15);
float tf = min(t, fallT);
vec2 d = uWindDir*(0.25 + uWind*1.5)*tf + vec2(sin(tf*1.6 + iS.y*20.0), cos(tf*1.25 + iS.w*20.0))*0.7*min(tf, 1.5);
p = vec3(s0.x + d.x, mix(s0.y, g0, tf/fallT), s0.z + d.y);
p.y = max(p.y, groundAt(p.xz) + 0.012);
landed = step(fallT, t);
a = smoothstep(0.0, 0.02, ph)*(1.0 - smoothstep(0.8, 1.0, ph));
} else {
vec3 box = uBox;
vec3 ctr = boxCentre(box);
float spd = 0.6 + uWind*2.6;
t = uTime + iR.w*50.0;
p.xz = boxXZ(iR.xz + uWindDir*uTime*spd/box.xz, ctr, box);
float gust = fieldAt(p.xz).r;
float lift = (0.25 + 0.75*max(0.0, sin(t*0.37 + iS.y*9.0)))*(0.5 + 1.8*gust);
p.y = groundAt(p.xz) + 0.05 + lift*(0.5 + 1.5*iR.y);
float edge = 1.0 - smoothstep(box.x*0.34, box.x*0.5, length(p.xz - ctr.xz));
a = edge*smoothstep(0.4, 1.2, length(cameraPosition - p));
}
vec3 k = normalize(vec3(iS.y - 0.5, iS.z - 0.5 + 0.2, iS.w - 0.5));
float ang = t*(2.2 + 3.5*iS.y) + iS.z*6.283;
vec3 X = rot(vec3(1.0, 0.0, 0.0), k, ang), Z = rot(vec3(0.0, 0.0, 1.0), k, ang);
float yaw = iS.y*6.283;
vec3 Xl = vec3(cos(yaw), 0.0, sin(yaw)), Zl = vec3(-sin(yaw), 0.0, cos(yaw));
X = normalize(mix(X, Xl, landed)); Z = normalize(mix(Z, Zl, landed));
float size = petal ? 0.016 + 0.009*iS.w : 0.042 + 0.024*iS.w;
vec3 wp = p + (X*position.x + Z*position.y)*size;
int cell = petal ? (iS.x > 0.9 ? 3 : 2) : (iS.w > 0.55 ? 1 : 0);
vec2 c2 = vec2(float(cell - (cell/2)*2), float(cell/2));
vUv = (position.xy*0.5 + 0.5)*0.5 + vec2(c2.x, 1.0 - c2.y)*0.5;
vN = normalize(cross(X, Z));
float pick = fract(iS.w*7.3 + iR.z);
vec3 au = mix(uAutA, uAutB, smoothstep(0.25, 0.65, pick));
au = mix(au, uAutC, smoothstep(0.72, 0.96, pick));
vCol = petal ? uBlossom*(0.9 + 0.2*iS.y) : au*(0.75 + 0.35*iS.y);
vA = a;
vWP = p;
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,ZT=`
uniform sampler2D uFallTex;
varying vec2 vUv; varying vec3 vWP; varying vec3 vN; varying vec3 vCol; varying float vA;
void main(){
vec4 t = texture2D(uFallTex, vUv);
if (t.a < 0.4 || vA < 0.02) discard;
vec3 V = normalize(cameraPosition - vWP);
vec3 N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
vec3 alb = vCol*t.r*(1.0 - 0.25*uWet);
float ndl = dot(N, uSunDir);
float sh = shadowAt(vWP, 0.003, 1.5)*cloudAt(vWP);
float tr = pow(max(dot(-V, uSunDir), 0.0), 3.0);
vec3 c = uSunCol*sh*alb*(1.0/PI)*(0.35 + 0.65*abs(ndl) + tr*1.8);
c += alb*(1.0/PI)*shIrr(normalize(N*0.4 + vec3(0.0, 0.8, 0.0)))*1.1;
c += vanLights(alb, N, vWP);
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c*vA, vA);
}`,JT=`
attribute vec4 iP; varying vec2 vUv; varying float vA; varying vec3 vWP;
void main(){
${lf}
float r = iP.w*6.283;
vec2 q = vec2(position.x*cos(r*0.15) - position.y*sin(r*0.15), position.x*sin(r*0.15) + position.y*cos(r*0.15));
vec3 wp = iP.xyz + (right*q.x + up*q.y)*0.03;
vUv = position.xy*0.5+0.5; vA = clamp(iP.w, 0.0, 1.0); vWP = iP.xyz;
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,KT=`
uniform sampler2D uSeed; varying vec2 vUv; varying float vA; varying vec3 vWP;
void main(){
vec4 t = texture2D(uSeed, vUv);
float a = t.a*vA;
if (a < 0.02) discard;
vec3 V = normalize(cameraPosition - vWP);
float back = pow(max(dot(-V, uSunDir), 0.0), 3.0);
vec3 c = t.rgb*(1.0/PI)*(shIrr(vec3(0,1,0))*1.2 + uSunCol*(0.8 + 4.5*back));
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c*a, a);
}`,$T=`
attribute vec4 iA; uniform vec3 uHome; varying vec2 vUv; varying float vB; varying vec3 vWP;
void main(){
vec3 p = iA.xyz;
float t = uTime*0.12 + iA.w*40.0;
p.x += sin(t*1.3 + iA.w*9.0)*0.8 + uWindDir.x*mod(uTime*0.35 + iA.w*30.0, 30.0) - 6.0;
p.z += cos(t*1.1 + iA.w*5.0)*0.8 + uWindDir.y*mod(uTime*0.35 + iA.w*30.0, 30.0) - 6.0;
p.y += sin(t*2.0 + iA.w*3.0)*0.35;
p += uHome;
${lf}
float s = 0.006 + 0.006*fract(iA.w*13.0);
vec3 wp = p + (right*position.x + up*position.y)*s;
vec3 V = normalize(cameraPosition - p);
float ph = fract(iA.w*31.0 + uTime*0.03);
vB = pow(max(dot(-V, uSunDir), 0.0), 6.0)*smoothstep(0.0, 0.25, ph)*RS(1.0, 0.75, ph);
vUv = position.xy; vWP = p;
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,QT=`
varying vec2 vUv; varying float vB; varying vec3 vWP;
void main(){
float d = length(vUv); if (d > 1.0) discard;
float a = RS(1.0, 0.0, d);
gl_FragColor = vec4(uSunCol*vB*a*0.9*shadowAt(vWP, 0.0008, 1.5), 1.0);
}`,u_=`
varying vec3 vWP; varying vec3 vN; varying vec2 vUv;
void main(){
vec4 w = uTreeM*vec4(position, 1.0);
w.xyz += treeWind(w.xyz, 0.0);
vWP = w.xyz; vN = normalize(mat3(uTreeM)*normal); vUv = uv;
gl_Position = projectionMatrix*viewMatrix*w;
}`,jT=`
uniform vec3 uCanopyC; uniform vec3 uCanopyR;
varying vec3 vWP; varying vec3 vN; varying vec2 vUv;
float barkH(vec2 q){ return texture2D(uNoise, q*vec2(1.0, 0.16)).r*0.72 + texture2D(uNoise, q*vec2(2.0, 0.55) + 0.37).g*0.28; }
vec3 perturb(vec3 N, vec3 p, vec2 uv, vec3 tn){
vec3 dp1 = dFdx(p), dp2 = dFdy(p); vec2 du1 = dFdx(uv), du2 = dFdy(uv);
vec3 d2p = cross(dp2, N), d1p = cross(N, dp1);
vec3 T = d2p*du1.x + d1p*du2.x, B = d2p*du1.y + d1p*du2.y;
float inv = inversesqrt(max(max(dot(T,T), dot(B,B)), 1e-12));
return normalize(mat3(T*inv, B*inv, N)*tn);
}
void main(){
vec3 V = normalize(cameraPosition - vWP);
vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
vec2 q = vec2(vUv.x, vUv.y*0.35);
float h = barkH(q);
float hu = barkH(q + vec2(0.01, 0.0)), hv = barkH(q + vec2(0.0, 0.02));
vec3 tn = normalize(vec3((h - hu)*9.0, (h - hv)*5.0, 1.0));
N = perturb(N, vWP, vUv, tn);
float ridge = smoothstep(0.38, 0.66, h);
float lich = smoothstep(0.62, 0.8, texture2D(uNoise, vUv*vec2(0.5, 0.11) + 0.71).b);
vec3 alb = mix(vec3(0.028, 0.024, 0.02), vec3(0.12, 0.105, 0.088), ridge);
alb = mix(alb, vec3(0.12, 0.13, 0.09), lich*0.4)*uBarkTint;
alb *= 1.0 - 0.35*uWet;
float up = smoothstep(0.2, 0.75, normalize(vN).y + (tn.x - 0.0)*0.15);
alb = mix(alb, uSnowCol*0.9, uSnow*up*0.92);
float inside = length((vWP - uCanopyC)/uCanopyR);
float ao = mix(0.35, 1.0, smoothstep(0.2, 1.05, inside))*mix(0.55, 1.0, smoothstep(0.0, 2.5, vWP.y - uTreeBase.y));
ao = mix(ao, 1.0, uSeason.w*0.55);
float sh = shadowAt(vWP + N*0.04, 0.0009, 1.2)*cloudAt(vWP);
vec3 c = sunLight(alb, N, V, sh, 0.78, 0.0, vec3(0.0));
c += alb*(1.0/PI)*shIrr(N)*ao;
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c, 1.0);
}`,h_=`
attribute vec3 iM0; attribute vec3 iM1; attribute vec3 iM2; attribute vec3 iM3;
varying vec3 vWP; varying vec3 vN; varying vec2 vUv; varying vec2 vClu;
void main(){
vClu = vec2(fract(sin(dot(iM3, vec3(12.9898, 78.233, 37.719)))*43758.5453), fract(sin(dot(iM3, vec3(39.346, 11.135, 83.155)))*24634.6345));
vec3 lp = iM0*position.x + iM1*position.y + iM2*position.z + iM3;
vec3 ln = iM0*normal.x + iM1*normal.y + iM2*normal.z;
vec4 w = uTreeM*vec4(lp, 1.0);
w.xyz += treeWind(w.xyz, 1.0);
vWP = w.xyz; vN = normalize(mat3(uTreeM)*ln); vUv = uv;
gl_Position = projectionMatrix*viewMatrix*w;
}`,eE=`
uniform sampler2D uLeaf; uniform vec3 uCanopyC; uniform vec3 uCanopyR; uniform float uA2C;
varying vec3 vWP; varying vec3 vN; varying vec2 vUv; varying vec2 vClu;
void main(){
if (vClu.x > 1.0 - 0.18*uSeason.z - 0.985*uSeason.w) discard;
vec4 tx = texture2D(uLeaf, vUv);
float a = tx.a;
if (uA2C > 0.5) { a = clamp((a - 0.42)/max(fwidth(a), 1e-4) + 0.5, 0.0, 1.0); if (a < 0.01) discard; }
else if (a < 0.45) discard;
vec3 V = normalize(cameraPosition - vWP);
vec3 N = normalize(vN);
vec3 rel = (vWP - uCanopyC)/uCanopyR;
float inside = length(rel);
vec3 Nc = normalize(rel/uCanopyR);
if (dot(N, Nc) < 0.0) N = -N;
N = normalize(mix(N, Nc, 0.62));
vec3 alb = tx.rgb*uLeafTint;
float l = dot(tx.rgb, vec3(0.299, 0.587, 0.114));
float bloom = step(vClu.y, 0.62);
vec3 sp = mix(alb*vec3(1.06, 1.18, 0.78), uBlossom*min(0.22 + 4.2*l, 1.1), bloom*0.94);
float pick = fract(vClu.y*3.7 + vClu.x*0.31);
vec3 au = mix(uAutA, uAutB, smoothstep(0.25, 0.65, pick));
au = mix(au, uAutC, smoothstep(0.72, 0.96, pick))*min(0.16 + 5.0*l, 1.0);
au = mix(au, alb*vec3(1.15, 1.0, 0.55), step(0.9, vClu.y)*0.75);
alb = alb*uSeason.y + sp*uSeason.x + au*(uSeason.z + uSeason.w);
float turned = uSeason.z + uSeason.w + uSeason.x*bloom;
alb *= 1.0 - 0.3*uWet;
float ao = mix(0.22, 1.0, smoothstep(0.25, 1.05, inside));
ao = mix(ao, 1.0, uSeason.w*0.55);
float sh = shadowAt(vWP, 0.0016, 1.6)*cloudAt(vWP);
sh *= mix(0.45, 1.0, smoothstep(0.35, 1.0, inside));
float ndl = dot(N, uSunDir);
float wrap = max((ndl + 0.6)/1.6, 0.0);
float fwd = pow(max(dot(-V, uSunDir), 0.0), 4.0);
vec3 tcol = alb*mix(vec3(1.5, 1.85, 0.6), vec3(1.55, 1.3, 0.75), turned);
vec3 H = normalize(uSunDir + V);
float spec = pow(max(dot(N, H), 0.0), 40.0)*0.25*max(ndl, 0.0);
vec3 c = uSunCol*sh*(alb*(1.0/PI)*wrap*0.9 + tcol*(1.0/PI)*(fwd*1.5 + max(-ndl, 0.0)*0.3) + vec3(spec));
c += alb*(1.0/PI)*shIrr(normalize(N + vec3(0.0, 0.9, 0.0)))*ao;
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c, a);
}`,tE=`
attribute vec4 iP; attribute float iV; uniform vec2 uSize; varying vec2 vUv; varying vec3 vWP; varying float vView;
void main(){
vec3 base = iP.xyz;
vec2 to = normalize(cameraPosition.xz - base.xz);
vec3 rgt = vec3(-to.y, 0.0, to.x);
float s = abs(iP.w);
float squash = fract(iV);
vView = floor(iV);
vec3 wp = base + rgt*position.x*uSize.x*s*(0.75 + 0.5*squash) + vec3(0.0, position.y*uSize.y*s*(1.15 - 0.3*squash), 0.0);
vUv = vec2((iP.w < 0.0 ? -position.x : position.x)*0.5 + 0.5, position.y);
vWP = wp;
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,nE=`
uniform sampler2D uImp0; uniform sampler2D uImp1; uniform sampler2D uImp2; varying vec2 vUv; varying vec3 vWP; varying float vView;
void main(){
vec4 t = vView < 0.5 ? texture2D(uImp0, vUv) : vView < 1.5 ? texture2D(uImp1, vUv) : texture2D(uImp2, vUv);
float a = clamp((t.a - 0.5)/max(fwidth(t.a), 1e-3) + 0.5, 0.0, 1.0);
if (a < 0.02) discard;
vec3 c = t.rgb/max(t.a, 0.3)*0.7;
vec3 V = normalize(cameraPosition - vWP);
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c, a);
}`,iE=`
attribute float aPart; varying vec3 vL; varying vec3 vLN; varying vec3 vWP; varying vec3 vN; varying float vP;
void main(){ vL = position; vLN = normal; vP = aPart; vec4 w = modelMatrix*vec4(position, 1.0); vWP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`,rE=`
uniform vec3 uBody; uniform vec3 uRoof; uniform float uLights; uniform float uGlow;
varying vec3 vL; varying vec3 vLN; varying vec3 vWP; varying vec3 vN; varying float vP;
float rbox(vec2 p, vec2 a, vec2 b, float r){ vec2 c = (a + b)*0.5, h = (b - a)*0.5 - r; vec2 q = abs(p - c) - h; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
vec3 V = normalize(cameraPosition - vWP);
vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
vec3 L = vL;
vec3 alb; float rough = 0.38; float win = 0.0; float emi = 0.0;
if (vP < 0.5) {
alb = L.y > 1.16 ? uRoof : uBody;
alb *= 1.0 - 0.45*RS(0.014, 0.0, abs(L.y - 1.16));
if (abs(vLN.x) > 0.55) {
float d = rbox(vec2(L.z, L.y), vec2(1.2, 1.3), vec2(1.86, 1.8), 0.08);
d = min(d, rbox(vec2(L.z, L.y), vec2(0.18, 1.3), vec2(1.08, 1.8), 0.06));
d = min(d, rbox(vec2(L.z, L.y), vec2(-0.86, 1.3), vec2(0.06, 1.8), 0.06));
d = min(d, rbox(vec2(L.z, L.y), vec2(-1.92, 1.3), vec2(-0.98, 1.8), 0.08));
win = RS(0.0, -0.012, d);
float wa = min(length(vec2(L.z - 1.25, L.y - 0.36)), length(vec2(L.z + 1.25, L.y - 0.36)));
alb *= mix(0.05, 1.0, smoothstep(0.43, 0.45, wa));
alb *= 1.0 - 0.4*RS(0.01, 0.0, abs(L.z - 1.12))*step(0.5, L.y)*step(L.y, 1.2);
}
if (vLN.z > 0.55) {
float d = min(rbox(vec2(L.x, L.y), vec2(-0.8, 1.28), vec2(-0.03, 1.82), 0.09), rbox(vec2(L.x, L.y), vec2(0.03, 1.28), vec2(0.8, 1.82), 0.09));
win = RS(0.0, -0.012, d);
alb *= 1.0 - 0.5*RS(0.02, 0.0, abs(rbox(vec2(L.x, L.y), vec2(-0.32, 0.72), vec2(0.32, 0.86), 0.06)));
}
if (vLN.z < -0.55) win = RS(0.0, -0.012, rbox(vec2(L.x, L.y), vec2(-0.62, 1.38), vec2(0.62, 1.76), 0.1));
} else if (vP < 1.5) { alb = vec3(0.015, 0.015, 0.017); rough = 0.84; }
else if (vP < 2.5) { alb = vec3(0.76, 0.78, 0.82); rough = 0.14; }
else if (vP < 3.5) { alb = vec3(0.95, 0.97, 1.0); rough = 0.06; emi = 1.0; }
else if (vP < 4.5) { alb = vec3(0.018, 0.020, 0.025); rough = 0.26; }
else if (vP < 5.5) { alb = vec3(0.55, 0.02, 0.015); rough = 0.14; emi = 2.4; }
else if (vP < 6.5) { alb = uBody; rough = 0.18; }
else if (vP < 7.5) { alb = uRoof; rough = 0.10; }
else if (vP < 8.5) { alb = vec3(0.010, 0.013, 0.020); rough = 0.04; win = 1.0; }
else if (vP < 9.5) { alb = vec3(0.16, 0.17, 0.19); rough = 0.72; }
else if (vP < 10.5) { alb = vec3(0.86, 0.55, 0.04); rough = 0.22; }
else { alb = vec3(0.14, 0.15, 0.17); rough = 0.36; }
float sh = cloudAt(vWP);
float aoMin = uGlow < 0.5 ? 0.42 : 0.35;
float aoHi = uGlow < 0.5 ? 0.78 : 0.95;
float ao = mix(aoMin, 1.0, smoothstep(0.16, aoHi, L.y));
vec3 c = sunLight(alb, N, V, sh, rough, 0.0, vec3(0.0)) + alb*(1.0/PI)*shIrr(N)*ao;
float fr = 0.04 + 0.96*pow(1.0 - max(dot(N, V), 0.0), 5.0);
if (uTurnout > 0.5) {
// The parked coupe is backlit throughout the sunset. Approximate the sky,
// the dark tree line and the warm road in the clear coat's reflection.
vec3 R = reflect(-V, N);
vec3 sky = min(skyRad(normalize(vec3(R.x, max(R.y, 0.025), R.z))), vec3(2.8));
float horizon = 0.07 + 0.035*sin(9.0*R.x + 5.0*R.z);
float openSky = smoothstep(horizon - 0.04, horizon + 0.08, R.y);
float dusk = 1.0 - smoothstep(0.0, 0.12, uSunDir.y);
vec3 rim = mix(vec3(1.0, 0.82, 0.62), vec3(0.56, 0.74, 1.0), uNight);
vec3 ground = vec3(0.075, 0.061, 0.048)*(1.0 - 0.6*uNight);
vec3 env = mix(ground, sky + vec3(0.20,0.28,0.42), openSky);
float stripe = exp(-abs(R.y - horizon - 0.09)*14.0);
env += rim*stripe*0.9;
float edge = pow(1.0 - clamp(dot(N,V),0.0,1.0), 3.0);
float fill = 0.54 + 0.20*max(0.0, N.y) + 0.20*dusk;
if (vP > 5.5 && vP < 7.5) {
  // Candy-red base, with a darker lower door and a clear specular shoulder.
  float shoulder = smoothstep(0.50,0.87,L.y);
  c += alb*fill*(0.39 + 0.48*shoulder)*ao;
  c += alb*0.17*openSky;
  // A grazing reflection follows the shoulder and curves over each arch.
  float arch = exp(-pow(abs(abs(L.z)-1.42)*2.2, 2.0));
  float crease = 0.72 + 0.066*arch - 0.02*L.z;
  float side = smoothstep(0.69,0.83,abs(L.x))*(1.0 - smoothstep(1.75,2.12,abs(L.z)));
  c += (rim*0.14 + alb*0.24)*exp(-abs(L.y-crease)*66.0)*side;
  c += rim*0.115*side*exp(-abs(L.y-0.28)*20.0);

  c += env*(0.046 + 0.47*fr);
  c += rim*edge*0.24;
} else if (win > 0.5) {
  // Tinted glass follows the sky, independent of the paint and the lamps.
  c = vec3(0.022,0.038,0.070) + env*(0.115 + fr*0.42);
  float band = smoothstep(0.10,0.55,R.y)*(1.0-smoothstep(0.55,0.63,R.y));
  c += rim*(0.06*band + 0.085*smoothstep(0.97,1.38,L.y));
  win = 0.0;
} else if (vP > 1.5 && vP < 2.5) {
  c = c*0.5 + vec3(0.19,0.20,0.22) + env*0.34 + rim*edge*0.22;
} else if (vP > 9.5 && vP < 10.5) {
  c += alb*1.1;
} else if (vP > 10.5) {
  c += vec3(0.10,0.115,0.135) + env*0.09;
} else {
  c += env*(0.024 + fr*0.12)*ao + alb*0.20;
  c += vec3(0.050,0.055,0.065)*smoothstep(0.02,0.35,L.y);
  if (vP < 1.5) c += vec3(0.041,0.044,0.05)*smoothstep(0.0,0.34,L.y);
}
} else {
float reflAmt = vP < 0.5 ? 0.25 : (vP > 5.5 && vP < 7.5 ? 0.58 : (vP > 1.5 && vP < 3.5 ? 0.45 : 0.12));
c += fogColor(reflect(-V, N))*fr*reflAmt;
}
if (win > 0.0) {
vec3 envR = reflect(-V, N);
vec3 wEnv = uGlow < 0.5 ? min(skyRad(normalize(vec3(envR.x, max(envR.y, 0.02), envR.z))), vec3(2.5)) : fogColor(envR);
vec3 glass = vec3(0.012, 0.015, 0.020)*shIrr(vec3(0.0, 1.0, 0.0)) + wEnv*(0.08 + fr*0.72);
float glow = uLights*(0.8 + 0.2*smoothstep(1.35, 1.7, L.y));
c = mix(c, mix(glass, uWinCol*2.6, glow*uGlow), win*(uGlow < 0.5 ? 0.88 : 0.96));
}
if (emi > 1.5) c += vec3(1.0, 0.12, 0.04)*(uGlow < 0.5 ? 0.45 + uLights*2.0 : uLights*1.6);
else if (emi > 0.5) c += (uGlow < 0.5 ? vec3(0.88, 0.94, 1.0)*1.15 : vec3(0.0)) + uHeadCol*uLights*36.0;
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c, 1.0);
}`,sE=`
varying float vT; varying vec3 vWP; varying vec3 vN;
void main(){ vT = -position.y/12.0; vec4 w = modelMatrix*vec4(position, 1.0); vWP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`,oE=`
uniform float uOn; uniform vec3 uCol; varying float vT; varying vec3 vWP; varying vec3 vN;
void main(){
vec3 V = normalize(cameraPosition - vWP);
float edge = pow(abs(dot(normalize(vN), V)), 1.6);
float a = (uTurnout > 0.5 ? 0.36 : 1.0)*uOn*edge*(pow(1.0 - vT, 2.2)*0.26 + exp(-vT*14.0)*0.5)*smoothstep(0.0, 0.015, vT);
gl_FragColor = vec4(uCol*a, 1.0);
}`,aE=`
attribute vec3 color; attribute float aWing;
attribute vec3 iP; attribute vec3 iX; attribute vec3 iY; attribute vec3 iZ; attribute vec2 iF;
varying vec3 vWP; varying vec3 vN; varying vec3 vC; varying float vWingV;
void main(){
vec3 p = position; vec3 n = normal;
if (abs(aWing) > 0.0) {
float s = sign(p.x);
float ang = iF.x*s*(0.35 + 0.65*abs(aWing));
float c = cos(ang), sn = sin(ang);
p = vec3(p.x*c - p.y*sn*s*s, p.x*sn + p.y*c, p.z);
n = vec3(n.x*c - n.y*sn, n.x*sn + n.y*c, n.z);
}
p *= iF.y;
vec3 w = iP + iX*p.x + iY*p.y + iZ*p.z;
vWP = w; vN = normalize(iX*n.x + iY*n.y + iZ*n.z); vC = color; vWingV = abs(aWing);
gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.0);
}`,lE=`
uniform vec3 uTint;
varying vec3 vWP; varying vec3 vN; varying vec3 vC; varying float vWingV;
void main(){
vec3 V = normalize(cameraPosition - vWP);
vec3 N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
vec3 alb = vC*uTint;
float sh = shadowAt(vWP, 0.002, 1.2)*cloudAt(vWP);
vec3 c = sunLight(alb, N, V, sh, 0.6, 0.6*vWingV, alb*vec3(1.6, 1.4, 1.1));
c += alb*(1.0/PI)*shIrr(N);
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c, 1.0);
}`,cE=`
uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uFirst; varying vec2 vUv;
vec3 s(vec2 o){ return min(texture2D(uSrc, vUv + o*uTexel).rgb, vec3(uFirst > 0.5 ? 24.0 : 1e4)); }
float w(vec3 c){ return 1.0/(1.0 + dot(c, vec3(0.2126,0.7152,0.0722))); }
void main(){
vec3 a = s(vec2(-2,-2)), b = s(vec2(0,-2)), c = s(vec2(2,-2));
vec3 d = s(vec2(-1,-1)), e = s(vec2(1,-1));
vec3 f = s(vec2(-2,0)), g = s(vec2(0,0)), h = s(vec2(2,0));
vec3 i = s(vec2(-1,1)), j = s(vec2(1,1));
vec3 k = s(vec2(-2,2)), l = s(vec2(0,2)), m = s(vec2(2,2));
vec3 r;
if (uFirst > 0.5) {
a = max(a, 0.0); b = max(b, 0.0); c = max(c, 0.0); d = max(d, 0.0); e = max(e, 0.0); f = max(f, 0.0); g = max(g, 0.0);
h = max(h, 0.0); i = max(i, 0.0); j = max(j, 0.0); k = max(k, 0.0); l = max(l, 0.0); m = max(m, 0.0);
if (any(isnan(a+b+c+d+e+f+g+h+i+j+k+l+m))) { gl_FragColor = vec4(0.0); return; }
vec3 g0 = (d+e+i+j)*0.25, g1 = (a+b+f+g)*0.25, g2 = (b+c+g+h)*0.25, g3 = (f+g+k+l)*0.25, g4 = (g+h+l+m)*0.25;
float w0 = w(g0)*0.5, w1 = w(g1)*0.125, w2 = w(g2)*0.125, w3 = w(g3)*0.125, w4 = w(g4)*0.125;
r = (g0*w0 + g1*w1 + g2*w2 + g3*w3 + g4*w4)/(w0+w1+w2+w3+w4);
} else {
r = (d+e+i+j)*0.125 + (a+c+k+m)*0.03125 + (b+f+h+l)*0.0625 + g*0.125;
}
gl_FragColor = vec4(r, 1.0);
}`,uE=`
uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uRadius; varying vec2 vUv;
void main(){
vec2 t = uTexel*uRadius;
vec3 c = texture2D(uSrc, vUv).rgb*4.0;
c += (texture2D(uSrc, vUv+vec2(-t.x,0.)).rgb + texture2D(uSrc, vUv+vec2(t.x,0.)).rgb + texture2D(uSrc, vUv+vec2(0.,-t.y)).rgb + texture2D(uSrc, vUv+vec2(0.,t.y)).rgb)*2.0;
c += texture2D(uSrc, vUv+vec2(-t.x,-t.y)).rgb + texture2D(uSrc, vUv+vec2(t.x,-t.y)).rgb + texture2D(uSrc, vUv+vec2(-t.x,t.y)).rgb + texture2D(uSrc, vUv+vec2(t.x,t.y)).rgb;
gl_FragColor = vec4(c/16.0, 1.0);
}`,hE=`
uniform sampler2D uSrc; uniform vec3 uSun; varying vec2 vUv;
void main(){
if (uSun.z <= 0.0) { gl_FragColor = vec4(0.0); return; }
vec2 uv = vUv;
vec2 st = (uSun.xy - uv)/48.0*0.92;
vec3 acc = vec3(0.0); float w = 1.0;
for (int i = 0; i < 48; i++) {
uv += st;
vec3 s = texture2D(uSrc, uv).rgb;
float l = dot(s, vec3(0.2126, 0.7152, 0.0722));
acc += s*smoothstep(5.0, 16.0, l)*w;
w *= 0.965;
}
gl_FragColor = vec4(min(acc/48.0, vec3(6.0))*uSun.z, 1.0);
}`,fE=`
uniform sampler2D uScene; uniform sampler2D uBloom; uniform sampler2D uRays; uniform float uRayAmt; uniform float uBloomAmt; uniform float uExposure;
uniform float uSat; uniform float uWarm; uniform float uContrast; uniform float uVig; uniform float uTime; uniform vec2 uRes; uniform vec3 uLift;
varying vec2 vUv;
vec3 RRTAndODTFit(vec3 v){ vec3 a = v*(v + 0.0245786) - 0.000090537; vec3 b = v*(0.983729*v + 0.4329510) + 0.238081; return a/b; }
vec3 aces(vec3 c){
const mat3 i = mat3(0.59719,0.07600,0.02840, 0.35458,0.90834,0.13383, 0.04823,0.01566,0.83777);
const mat3 o = mat3(1.60475,-0.10208,-0.00327, -0.53108,1.10813,-0.07276, -0.07367,-0.00605,1.07602);
return clamp(o*RRTAndODTFit(i*c), 0.0, 1.0);
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
void main(){
vec3 c = texture2D(uScene, vUv).rgb;
vec3 b = texture2D(uBloom, vUv).rgb;
if (any(isnan(c))) c = vec3(0.0);
if (any(isnan(b))) b = vec3(0.0);
c = mix(c, b, uBloomAmt);
c += texture2D(uRays, vUv).rgb*uRayAmt;
c *= uExposure;
c *= vec3(1.0 + uWarm, 1.0 + uWarm*0.25, 1.0 - uWarm*0.6);
c = aces(c);
float l = dot(c, vec3(0.2126,0.7152,0.0722));
c = mix(vec3(l), c, uSat);
c = (c - 0.5)*uContrast + 0.5;
c = c + uLift*(1.0 - c);
vec2 q = vUv - 0.5; q.x *= uRes.x/uRes.y;
c *= mix(1.0, RS(1.15, 0.25, length(q)), uVig);
c = max(c, 0.0);
c = mix(12.92*c, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c));
c += (hash(vUv*uRes + fract(uTime)*91.0) - 0.5)*(1.6/255.0);
gl_FragColor = vec4(c, 1.0);
}`;function Ya(r,e){let t=document.createElement("canvas");t.width=t.height=r;let n=t.getContext("2d");n&&e(n,r);let i=new Zl(t);return i.colorSpace=Vi,i.minFilter=pr,i.generateMipmaps=!0,i}function dE(r,e){let t=Hr(77);r.translate(e/2,e/2);let n=e*.46;for(let s=0;s<520;s++){let o=t()*Math.PI*2,a=t()*2-1,l=Math.sqrt(1-a*a),c=n*l*(.88+.12*t()),u=Math.cos(o)*c,h=Math.sin(o)*c,f=a>0;r.strokeStyle=`rgba(255,255,255,${f?.32:.14})`,r.lineWidth=.7,r.beginPath(),r.moveTo(Math.cos(o)*n*.12,Math.sin(o)*n*.12),r.lineTo(u*.82,h*.82),r.stroke();for(let d=0;d<7;d++){let v=o+(d-3)*.16+(t()-.5)*.08,p=n*(.16+.05*t())*(.4+.6*l);r.strokeStyle=`rgba(255,255,255,${f?.42:.18})`,r.lineWidth=.55,r.beginPath(),r.moveTo(u*.82,h*.82),r.lineTo(u*.82+Math.cos(v)*p,h*.82+Math.sin(v)*p),r.stroke()}}let i=r.createRadialGradient(0,0,0,0,0,n*.16);i.addColorStop(0,"rgba(120,100,70,1)"),i.addColorStop(1,"rgba(150,130,100,0)"),r.fillStyle=i,r.beginPath(),r.arc(0,0,n*.16,0,Math.PI*2),r.fill()}function pE(r,e){let t=Hr(41);r.translate(e/2,e/2);let n=e*.46;for(let s=0;s<4;s++){let o=70-s*12,a=n*(1-s*.2);for(let l=0;l<o;l++){let c=l/o*Math.PI*2+t()*.08+s*.3,u=a*(.82+.18*t()),h=190+Math.floor(t()*60)-s*18;r.strokeStyle=`rgba(${h},${h},${h},0.95)`,r.lineWidth=3.2-s*.5,r.lineCap="round",r.beginPath(),r.moveTo(Math.cos(c)*a*.18,Math.sin(c)*a*.18),r.lineTo(Math.cos(c)*u,Math.sin(c)*u),r.stroke()}}let i=r.createRadialGradient(0,0,0,0,0,n*.3);i.addColorStop(0,"rgba(150,150,150,1)"),i.addColorStop(1,"rgba(210,210,210,0)"),r.fillStyle=i,r.beginPath(),r.arc(0,0,n*.3,0,Math.PI*2),r.fill()}function mE(r,e){r.translate(e/2,e*.62),r.strokeStyle="rgba(255,255,255,0.9)",r.lineWidth=1,r.beginPath(),r.moveTo(0,e*.3),r.lineTo(0,-e*.05),r.stroke(),r.fillStyle="rgba(170,140,100,1)",r.beginPath(),r.ellipse(0,e*.3,2,5,0,0,Math.PI*2),r.fill();for(let t=0;t<15;t++){let n=-Math.PI/2+(t-7)*.2;r.strokeStyle="rgba(255,255,255,0.75)",r.lineWidth=.8,r.beginPath(),r.moveTo(0,-e*.05),r.lineTo(Math.cos(n)*e*.36,-e*.05+Math.sin(n)*e*.3),r.stroke()}}function gE(r,e){let t=Hr(64),n=e/2,i=(l,c,u,h,f,d)=>{r.save(),r.translate(l,c),r.rotate(u);let v=r.createLinearGradient(0,0,h,0);v.addColorStop(0,`rgb(${Math.round(d*.55)},0,0)`),v.addColorStop(.35,`rgb(${d},0,0)`),v.addColorStop(1,`rgb(${Math.round(d*.92)},0,0)`),r.fillStyle=v,r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(h*.25,-f,h*.95,-f*.9,h,0),r.bezierCurveTo(h*.95,f*.9,h*.25,f,0,0),r.fill(),r.restore()},s=(l,c,u,h)=>{let f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,`rgb(0,${h},0)`),f.addColorStop(.8,`rgb(0,${Math.round(h*.85)},0)`),f.addColorStop(1,"rgba(0,120,0,0)"),r.fillStyle=f,r.beginPath(),r.arc(l,c,u,0,Math.PI*2),r.fill()},o=n/2,a=n/2;for(let l=0;l<5;l++)i(o,a,l/5*Math.PI*2+.3,n*.44,n*.2,235);s(o,a,n*.11,200),o=n*1.5,a=n/2;for(let l=0;l<26;l++)i(o,a,l/26*Math.PI*2+t()*.1,n*(.4+t()*.06),n*.045,230+Math.floor(t()*25));s(o,a,n*.14,255),o=n/2,a=n*1.5;for(let[l,c,u]of[[-2.2,.36,.17],[-.95,.36,.17],[-2.9,.3,.14],[-.25,.3,.14],[1.57,.42,.2]])i(o,a,l,n*c,n*u,215);s(o,a,n*.07,230),o=n*1.5,a=n*1.5;for(let l=0;l<4;l++)i(o,a,l/4*Math.PI*2+.6,n*.32,n*.18,225);s(o,a,n*.06,255)}function vE(r,e){let t=e/2;r.save(),r.translate(t/2,t/2),r.rotate(-Math.PI/4);let n=t*.42,i=t*.22,s=r.createLinearGradient(-i,0,i,0);s.addColorStop(0,"rgb(190,190,190)"),s.addColorStop(.5,"rgb(240,240,240)"),s.addColorStop(1,"rgb(175,175,175)"),r.fillStyle=s,r.beginPath(),r.moveTo(0,-n),r.bezierCurveTo(i*1.2,-n*.5,i,n*.5,0,n*.8),r.bezierCurveTo(-i,n*.5,-i*1.2,-n*.5,0,-n),r.fill(),r.strokeStyle="rgb(120,120,120)",r.lineWidth=2,r.beginPath(),r.moveTo(0,-n*.9),r.lineTo(0,n),r.stroke();for(let a=-3;a<=3;a++)a&&(r.lineWidth=1,r.beginPath(),r.moveTo(0,a*n*.2),r.lineTo(Math.sign(a)*i*.7,a*n*.2-n*.18),r.stroke(),r.beginPath(),r.moveTo(0,a*n*.2),r.lineTo(-Math.sign(a)*i*.7,a*n*.2-n*.18),r.stroke());r.restore(),r.save(),r.translate(t*1.5,t/2),r.fillStyle="rgb(225,225,225)",r.beginPath();for(let a=0;a<=60;a++){let l=a/60*Math.PI*2,c=t*.38*(.62+.38*Math.pow(Math.abs(Math.cos(l*2.5)),.6))*(l>Math.PI*.35&&l<Math.PI*.65?.4:1);r.lineTo(Math.cos(l-Math.PI/2)*c,Math.sin(l-Math.PI/2)*c)}r.fill(),r.strokeStyle="rgb(140,140,140)",r.lineWidth=1.5;for(let a of[-1.57,-.5,-2.64,.6,-3.7])r.beginPath(),r.moveTo(0,0),r.lineTo(Math.cos(a)*t*.33,Math.sin(a)*t*.33),r.stroke();r.restore(),r.save(),r.translate(t/2,t*1.5);let o=r.createLinearGradient(0,-t*.4,0,t*.4);o.addColorStop(0,"rgb(235,235,235)"),o.addColorStop(1,"rgb(170,170,170)"),r.fillStyle=o,r.beginPath(),r.moveTo(-t*.08,t*.38),r.bezierCurveTo(-t*.36,-t*.05,-t*.4,-t*.4,0,-t*.36),r.bezierCurveTo(t*.4,-t*.4,t*.36,-t*.05,t*.08,t*.38),r.closePath(),r.fill(),r.restore(),r.save(),r.translate(t*1.5,t*1.5),r.fillStyle="rgb(230,230,230)",r.beginPath(),r.ellipse(0,0,t*.26,t*.36,0,0,Math.PI*2),r.fill(),r.restore()}function _E(r,e){let t=Hr(23);r.translate(e/2,e/2);for(let n=0;n<3;n++){let i=t()*Math.PI*2;r.strokeStyle="rgb(52,44,30)",r.lineWidth=3-n*.6,r.beginPath(),r.moveTo(0,0),r.lineTo(Math.cos(i)*e*.3,Math.sin(i)*e*.3),r.stroke()}for(let n=0;n<34;n++){let i=t()*Math.PI*2,s=e*(.06+.3*Math.sqrt(t())),o=e*(.09+.06*t()),a=o*(.32+.12*t()),l=78+t()*34,c=34+t()*22,u=15+t()*15;r.save(),r.translate(Math.cos(i)*s,Math.sin(i)*s),r.rotate(i+(t()-.5)*1.4),r.fillStyle=`hsl(${l},${c}%,${u}%)`,r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(o*.3,-a,o*.75,-a*.8,o,0),r.bezierCurveTo(o*.75,a*.8,o*.3,a,0,0),r.fill(),r.strokeStyle=`hsla(${l},${c}%,${u+14}%,0.7)`,r.lineWidth=1,r.beginPath(),r.moveTo(o*.05,0),r.lineTo(o*.9,0),r.stroke(),r.restore()}}function Yp(r,e){let t=[],n=[];for(let o=0;o<r;o++){let a=o/r;e&&(a=1-Math.pow(1-a,1.7)),t.push(-1,a,0,1,a,0)}t.push(0,1,0);for(let o=0;o<r-1;o++){let a=o*2;n.push(a,a+1,a+2,a+1,a+3,a+2)}let i=(r-1)*2;n.push(i,i+1,r*2);let s=new ws;return s.setAttribute("position",Di(t,3)),s.setIndex(n),s}function Za(r){let e=new ws;return e.setAttribute("position",Di(r||[-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e}function Zp(r,e){let t=Za(),n=Hr(e),i=new Float32Array(r*4),s=new Float32Array(r*4);for(let o=0;o<r;o++)i.set([n(),n(),n(),n()],o*4),s.set([n(),n(),n(),n()],o*4);return t.setAttribute("iR",Sn(i,4)),t.setAttribute("iS",Sn(s,4)),t.instanceCount=r,t}function cf(r,e){let t=0,n=0,i=r.map(d=>{let v=d.g;return t+=v.attributes.position.count,n+=v.index?v.index.count:v.attributes.position.count,v}),s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),l=e?new Float32Array(t*3):null,c=new Uint32Array(n),u=0,h=0;i.forEach((d,v)=>{let p=d.attributes.position,g=d.attributes.normal;for(let m=0;m<p.count;m++)s[(u+m)*3]=p.getX(m),s[(u+m)*3+1]=p.getY(m),s[(u+m)*3+2]=p.getZ(m),o[(u+m)*3]=g.getX(m),o[(u+m)*3+1]=g.getY(m),o[(u+m)*3+2]=g.getZ(m),a[u+m]=e?r[v].wing||0:r[v].part,l&&l.set(r[v].color||[1,1,1],(u+m)*3);if(d.index)for(let m=0;m<d.index.count;m++)c[h+m]=d.index.getX(m)+u;else for(let m=0;m<p.count;m++)c[h+m]=u+m;h+=d.index?d.index.count:p.count,u+=p.count,d.dispose()});let f=e?new ws:new $n;return f.setAttribute("position",new ii(s,3)),f.setAttribute("normal",new ii(o,3)),f.setAttribute(e?"aWing":"aPart",new ii(a,1)),l&&f.setAttribute("color",new ii(l,3)),f.setIndex(new ii(c,1)),f}function xE(r){let e=Hr(r),t=[],n=[],i=[],s=[],o=[],a=[],l=Ee(0,1,0),c=Ee(),u=Ee(),h=Ee(),f=(g,m,y)=>{let P=m>.25?9:m>.08?6:4,M=t.length/3,E=0,R=Math.max(1,Math.round(2*Math.PI*m)),_=Ee(1,0,0);for(let b=0;b<g.length;b++){let U=g[Math.max(0,b-1)],x=g[Math.min(g.length-1,b+1)],A=c.copy(x).sub(U).normalize();u.copy(_).sub(A.clone().multiplyScalar(_.dot(A))),u.lengthSq()<1e-6&&u.set(1,0,0).cross(A),u.normalize(),_=u.clone(),h.crossVectors(A,u).normalize(),b>0&&(E+=g[b].distanceTo(g[b-1]));let T=ge(m,y,b/(g.length-1));for(let D=0;D<=P;D++){let S=D/P*Math.PI*2,F=u.x*Math.cos(S)+h.x*Math.sin(S),B=u.y*Math.cos(S)+h.y*Math.sin(S),O=u.z*Math.cos(S)+h.z*Math.sin(S);t.push(g[b].x+F*T,g[b].y+B*T,g[b].z+O*T),n.push(F,B,O),i.push(D/P*R,E)}}for(let b=0;b<g.length-1;b++)for(let U=0;U<P;U++){let x=M+b*(P+1)+U,A=x+P+1;s.push(x,A,x+1,x+1,A,A+1)}},d=(g,m,y)=>{let P=Ee(e()-.5,e()-.5,e()-.5).normalize(),M=m.clone().multiplyScalar(.6).add(P).normalize(),E=Ee().crossVectors(M,l);E.lengthSq()<1e-4&&E.set(1,0,0),E.normalize();let R=Ee().crossVectors(M,E).normalize(),_=y*(.8+.4*e());o.push(E.x*_,E.y*_,E.z*_,R.x*_,R.y*_,R.z*_,M.x*_,M.y*_,M.z*_,g.x,g.y,g.z)},v=(g,m,y,P,M)=>{let E=Math.max(2,Math.ceil(y/1.1)),R=[g.clone()],_=m.clone(),b=Ee(g.x,0,g.z);for(let D=0;D<E;D++)_.add(Ee(e()-.5,e()-.5,e()-.5).multiplyScalar(M===0?.08:.32)),_.y+=M===0?.05:M===1?.012:M>2?-.05:0,b.lengthSq()>.01&&_.addScaledVector(b.clone().normalize(),.05),_.normalize(),R.push(R[D].clone().addScaledVector(_,y/E));let U=M===0?P*.78:P*.35;if(f(R,P,U),M===0)for(let D=0;D<=E;D++){let S=D/E;a.push({x:R[D].x,y:R[D].y,z:R[D].z,r:ge(P,U,S)})}let x=D=>{let S=D*E,F=Math.min(E-1,Math.floor(S)),B=S-F;return{p:R[F].clone().lerp(R[F+1],B),d:R[F+1].clone().sub(R[F]).normalize(),r:ge(P,U,D)}};if(M>=2){let D=M===2?1.7:1.05;for(let F=y*(M===2?.5:.25);F<=y;F+=D){let B=x(Math.min(1,F/y));d(B.p,B.d,M===4?1.9:2.2),M>=3&&e()<.45&&d(B.p.clone().add(Ee(e()-.5,e()-.5,e()-.5).multiplyScalar(.9)),B.d,1.8)}let S=x(1);d(S.p,S.d,2.3)}if(M>=4)return;let A=M===0||M===1?4:3,T=e()*Math.PI*2;for(let D=0;D<A;D++){let S=M===0?.92+.08*e():.3+.7*(D+.5+(e()-.5)*.6)/A,F=x(Ye(S,0,1)),B;if(M===0){let W=T+D/A*Math.PI*2+(e()-.5)*.7,N=(46+e()*22)*(Math.PI/180);B=Ee(Math.sin(N)*Math.cos(W),Math.cos(N),Math.sin(N)*Math.sin(W))}else{let W=Ee().crossVectors(F.d,Ee(e()-.5,e()-.5,e()-.5)).normalize(),N=(28+e()*26)*(Math.PI/180);B=F.d.clone().applyAxisAngle(W,N),B.y+=.15,B.normalize()}let O=M===0?7.6+e()*2:y*(.56+.16*e()),X=M===0?P*.56:F.r*.66;v(F.p,B,O,X,M+1)}};v(Ee(0,-.3,0),Ee(.04,1,.02).normalize(),3.9,.6,0);let p=new $n;return p.setAttribute("position",Di(t,3)),p.setAttribute("normal",Di(n,3)),p.setAttribute("uv",Di(i,2)),p.setIndex(s),{bark:p,leaves:new Float32Array(o),nLeaves:o.length/12,trunk:a}}function yE(){let r=new ws,e=[-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0,0,-.5,-.5,0,-.5,.5,0,.5,.5,0,.5,-.5],t=[0,0,1,0,0,1,0,0,1,0,0,1,1,0,0,1,0,0,1,0,0,1,0,0],n=[0,0,1,0,1,1,0,1,0,0,1,0,1,1,0,1];return r.setAttribute("position",Di(e,3)),r.setAttribute("normal",Di(t,3)),r.setAttribute("uv",Di(n,2)),r.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),r}function tr(r,e,t,n,i){let s=new hi(r,e,t,Math.ceil(r*13),Math.ceil(e*13),Math.ceil(t*10)),o=s.attributes.position,a=s.attributes.normal,l=[r/2-n,e/2-n,t/2-n],c=Ee(),u=Ee(),h=Ee();for(let f=0;f<o.count;f++)c.fromBufferAttribute(o,f),u.set(Ye(c.x,-l[0],l[0]),Ye(c.y,-l[1],l[1]),Ye(c.z,-l[2],l[2])),h.copy(c).sub(u),h.lengthSq()<1e-9&&h.fromBufferAttribute(a,f),h.normalize(),c.copy(u).addScaledVector(h,n),i?.(c),o.setXYZ(f,c.x,c.y,c.z),a.setXYZ(f,h.x,h.y,h.z);return s}var $p=r=>(e,t,n=0,i=0,s=0)=>{e.translate(n,i,s),r.push({g:e,part:t})};function x_(r,e,t,n,i){for(let s of n)for(let o of i){let a=new fi(e,e,t,22);a.rotateZ(Math.PI/2),r(a,1,s,e,o);let l=new fi(e*.5,e*.5,t+.02,16);l.rotateZ(Math.PI/2),r(l,2,s,e,o)}}function ME(){let r=[],e=$p(r);e(tr(1.74,1.56,4.3,.26,t=>{t.y+=1.2,t.x*=1-.07*Rt(1.3,1.98,t.y),t.z>0&&(t.z-=.12*Rt(1.15,1.98,t.y)),t.y=Math.max(t.y,.42)}),0),x_(e,.36,.24,[-.8,.8],[-1.25,1.25]);for(let t of[-1,1])e(new hi(1.86,.13,.14),2,0,.6,t*2.19);for(let t of[-1,1]){let n=new fi(.105,.105,.06,18);n.rotateX(Math.PI/2),e(n,3,t*.58,.88,2.14),e(new hi(.08,.2,.04),5,t*.74,.86,-2.16),e(new hi(.05,.05,3.2),4,t*.66,2.06,-.2)}for(let t of[-1.6,-.6,.4,1.2])e(new hi(1.36,.04,.05),4,0,2.06,t);for(let t of[-1,1])for(let n of[-1.5,1.1])e(new hi(.04,.1,.04),4,t*.66,2,n);return cf(r,!1)}function bE(){let r=[],e=$p(r),t=(x,A,T,D,S)=>{let F=[],B=[];for(let Oe=0;Oe<=x;Oe++){let $e=Oe/x;for(let Et=0;Et<=A;Et++){let dt=T($e,Et/A);F.push(dt[0],dt[1],dt[2])}}let O=Math.min(Math.floor(x/2),x-1),X=Math.min(Math.floor(A/2),A-1),W=T(O/x,X/A),N=T((O+1)/x,X/A),ae=T(O/x,(X+1)/A),Le=N[0]-W[0],Ze=N[1]-W[1],ee=N[2]-W[2],ye=ae[0]-W[0],be=ae[1]-W[1],Me=ae[2]-W[2],we=Ze*Me-ee*be,Ne=ee*ye-Le*Me,kt=Le*be-Ze*ye,Ve=we*D[0]+Ne*D[1]+kt*D[2]<0;for(let Oe=0;Oe<x;Oe++)for(let $e=0;$e<A;$e++){let Et=Oe*(A+1)+$e,dt=Et+(A+1),j=Et+1,vt=dt+1;Ve?B.push(Et,j,dt,dt,j,vt):B.push(Et,dt,j,dt,vt,j)}let lt=new $n;lt.setAttribute("position",Di(F,3)),lt.setIndex(B),lt.computeVertexNormals(),e(lt,S)},n=(x,A)=>{if(A<=x[0][0])return x[0][1];for(let T=0;T<x.length-1;T++){let[D,S]=x[T],[F,B]=x[T+1];if(A<=F){let O=(A-D)/(F-D);return S+(B-S)*O*O*(3-2*O)}}return x[x.length-1][1]},i=x=>n([[-2.26,.955],[-1.72,.945],[-1.42,.938],[-.6,.9],[0,.885],[.68,.875],[1.42,.845],[1.86,.785],[2.1,.72],[2.26,.655]],x),s=x=>2.41-.16*Math.pow(Ye(x/.76,0,1.15),2),o=x=>-2.35+.12*Math.pow(Ye(x/.78,0,1.15),2),a=x=>{let A=.895;return x>1.72&&(A-=.115*Math.pow(Rt(1.72,2.26,x),1.3)),x<-1.78&&(A-=.1*Math.pow(Rt(-1.78,-2.26,x),1.3)),A+=.052*Math.exp(-Math.pow((x-1.42)/.44,2)),A+=.072*Math.exp(-Math.pow((x+1.42)/.52,2)),A-=.016*Math.exp(-Math.pow((x+.05)/.65,2)),A},l=x=>a(x)-.082,c=(x,A,T,D)=>{let S=i(A),F=ge(T,S,D),B=a(A),O=Math.exp(-Math.pow(A/.68,2))*Rt(1.04,.68,Math.abs(A)),X=Math.exp(-Math.pow((A-1.42)/.46,2)),W=Math.exp(-Math.pow((A+1.42)/.5,2)),N=(.05*X+.057*W)*Rt(.86,.02,D),ae=0;if(D<.76){let Le=D/.76;ae=-.052*Math.pow(1-Le,1.8)+N-.038*O*Math.sin(Math.PI*Ye((Le-.08)/.65,0,1))}else{let Le=(D-.76)/.24;ae=-.082*Math.pow(Le,1.15)+.008*Math.sin(Math.PI*Le)}return[x*(B+ae),F,A]},u=[];for(let x of[-2.26,-2.18,-2.06,-1.94,-1.86])u.push({z:x,yBot:ge(.24,.175,Rt(-2.26,-1.83,x)),arch:!1});for(let x=0;x<=24;x++){let A=x/24*Math.PI;u.push({z:-1.42-.41*Math.cos(A),yBot:.175+.56*Math.pow(Math.sin(A),.8),arch:!0})}for(let x of[-.9,-.7,-.45,-.2,.05,.3,.55,.8,.94])u.push({z:x,yBot:.17,arch:!1});for(let x=0;x<=24;x++){let A=x/24*Math.PI;u.push({z:1.42-.4*Math.cos(A),yBot:.17+.555*Math.pow(Math.sin(A),.8),arch:!0})}for(let x of[1.89,1.98,2.08,2.18,2.26])u.push({z:x,yBot:ge(.17,.165,Rt(1.82,2.26,x)),arch:!1});let h=(x,A,T,D)=>{let S=[],F=[],B=u.length-1;for(let ee=0;ee<=B;ee++){let ye=u[ee];for(let be=0;be<=D;be++){let Me=c(x,ye.z,ye.yBot,ge(A,T,be/D));S.push(Me[0],Me[1],Me[2])}}let O=Math.floor(B/2),X=c(x,u[O].z,u[O].yBot,A),W=c(x,u[O+1].z,u[O+1].yBot,A),N=c(x,u[O].z,u[O].yBot,T),Le=((W[1]-X[1])*(N[2]-X[2])-(W[2]-X[2])*(N[1]-X[1]))*x<0;for(let ee=0;ee<B;ee++)for(let ye=0;ye<D;ye++){let be=ee*(D+1)+ye,Me=be+(D+1),we=be+1,Ne=Me+1;Le?F.push(be,we,Me,Me,we,Ne):F.push(be,Me,we,Me,Ne,we)}let Ze=new $n;Ze.setAttribute("position",Di(S,3)),Ze.setIndex(F),Ze.computeVertexNormals(),e(Ze,6)};for(let x of[-1,1]){h(x,0,.42,4),h(x,.42,.76,4),h(x,.76,1,4);for(let A of[-1.42,1.42]){let T=A<0?.41:.4,D=A<0?.56:.555,S=A<0?.175:.17;t(24,2,(F,B)=>{let O=F*Math.PI,X=A-T*Math.cos(O),W=S+D*Math.pow(Math.sin(O),.8),[N]=c(x,X,W,0);return[N-x*B*.055,W-B*.008,X]},[x*.3,-1,0],6),t(16,4,(F,B)=>{let O=F*Math.PI,X=A-(T-.025)*Math.cos(O),W=S+(D-.02)*Math.pow(Math.sin(O),.8),[N]=c(x,X,W,0);return[N-x*(.04+B*.36),W,X]},[0,-1,0],4)}}t(24,20,(x,A)=>{let T=x*2-1,D=ge(.68,2.26,A),S=l(D),F=T*S,B=D+(s(Math.abs(F))-2.26)*A*(1-Math.pow(T,8)),O=i(D),X=(1-T*T)*ge(.052,.014,A),W=.037*Math.exp(-Math.pow(T/.28,2))*Math.sin(Math.PI*Ye(A*.92,0,1)),N=-.016*Math.exp(-Math.pow((Math.abs(T)-.36)/.08,2))*Math.sin(Math.PI*Ye(A,0,1)),ae=O+X+W+N;if(A>.85){let Le=Rt(.85,1,A);ae-=(.045*(1-Ye(Math.abs(T)*1.15,0,1))+.016)*Le}return[F,ae,B]},[0,1,0],6),t(24,12,(x,A)=>{let T=(x*2-1)*.71,D=ge(.168,.618-.015*Math.pow(Math.abs(x*2-1),2),A),S=s(Math.abs(T))-.045-(1-A)*.015;return[T,D,S]},[0,0,1],4),t(6,12,(x,A)=>{let T=(x*2-1)*.028,D=ge(.18,.648,A),S=s(Math.abs(T))+.006*Math.sin(Math.PI*Ye(A*.9,0,1));return[T,D,S]},[0,0,1],6),t(14,4,(x,A)=>{let T=(x*2-1)*.275,D=ge(.165,.228,A),S=s(Math.abs(T))+.005-(1-A)*.01;return[T,D,S]},[0,0,1],6);for(let x of[-1,1]){t(12,8,(T,D)=>{let S=ge(.245,.735,T),F=ge(.545,.562,T),B=ge(.39,.435,T),O=ge(B,F,D),X=s(S)+.004;return[x*S,O,X]},[x*.25,.08,1],6),t(10,10,(T,D)=>{let S=Math.sin(T*Math.PI*.5),F=a(2.26)*(1-.08*Math.pow(D,1.15)),B=x*ge(.725,F,S),O=ge(.165,ge(.64,i(2.26),T),D),X=ge(s(.725)+.004,2.26,T);return[B,O,X]},[x*.72,.05,.7],6),t(8,3,(T,D)=>{let S=ge(.25,.725,T),F=ge(.165,.208,D),B=s(S)+.004;return[x*S,F,B]},[0,0,1],6);for(let T of[.285,.345])t(6,2,(D,S)=>{let F=ge(.28,.68,D);return[x*F,T+(S-.5)*.015,s(F)-.018+(S-.5)*.012]},[0,.3,1],4);t(6,12,(T,D)=>{let S=ge(.025,.245,T),F=ge(.225,.605,D),B=s(S)-.024;return[x*S,F,B]},[0,0,1],4);for(let T=0;T<6;T++){let D=.258+T*.057;t(6,2,(S,F)=>{let B=ge(.032,.238,S);return[x*B,D+(F-.5)*.023,s(B)-.008+(1-Math.abs(F-.5)*2)*.014]},[0,.2,1],11)}t(8,2,(T,D)=>{let S=ge(.025,.25,T),F=.595+D*.018;return[x*S,F,s(S)+.005]},[0,.2,1],4),t(12,6,(T,D)=>{let S=ge(.275,.725,T),F=ge(.542,.562,T),B=ge(.605,.642,Math.pow(T,.9)),O=ge(F,B,D),X=s(S)+.006-.036*Math.pow(T,1.8);return[x*S,O,X]},[x*.35,.12,1],4),t(10,3,(T,D)=>{let S=ge(.26,.73,T),F=ge(.602,.64,Math.pow(T,.9))+D*.025,B=s(S)+.006-.032*Math.pow(T,1.8);return[x*S,F,B]},[x*.2,.35,1],6);let A=T=>s(T)+.02-.036*Math.pow((T-.275)/.45,1.8);for(let T of[.305,.502]){let D=.555+.058*(T-.305);t(12,1,(B,O)=>{let X=T+B*.181,W=D+.013*B+.039*Rt(.68,1,B)+.016*O;return[x*X,W,A(X)]},[x*.35,0,1],3);let S=T+.069,F=new Uo(.021,12,6);e(F,3,x*S,D+.036,A(S)-.009)}t(2,6,(T,D)=>{let S=.57+.11*D+.033*T;return[x*S,.2+D*.232,s(S)+.009+.012*T]},[x*.6,0,1],6)}let f=new fi(.022,.022,.008,16);f.rotateX(Math.PI*.42),e(f,4,0,.625,2.415);let d=new fi(.015,.015,.01,16);d.rotateX(Math.PI*.42),e(d,2,0,.625,2.417),e(tr(.39,.126,.025,.009),4,0,.365,2.435);let v=(x,A,T,D)=>e(new hi(T,D,.006),10,x,.365+A,2.45);for(let x of[-.078,-.023,.01])v(x,0,.014,.081);v(-.05,0,.05,.013);for(let x of[-.034,0,.034])v(.039,x,.056,.013);for(let x of[-.017,.017])v(.071,x,.014,.026);t(24,4,(x,A)=>{let T=x*2-1,D=T*.78,S=ge(.145,.166,A),F=s(Math.abs(D))+.042*(1-.35*T*T)-A*.12;return[D,S,F]},[0,1,.2],4);for(let x of[-1,1])e(tr(.016,.055,.14,.004),4,x*.78,.175,2.16);let p=.68,g=.02,m=-.82,y=-1.68,P=-2.26,M=.57,E=1.385,R=x=>{if(x>g){let T=(x-g)/(p-g);return ge(E-.04,i(p),T)+.016*Math.sin(Math.PI*T)+.032}if(x<m){let T=(m-x)/(m-y);return ge(E-.018,i(y),T)+.014*Math.sin(Math.PI*T)+.032}let A=(x-m)/(g-m);return E-.008*A+.021*Math.sin(Math.PI*A)},_=x=>x>g?ge(M,l(p)-.008,Ye((x-g)/(p-g),0,1)):x>=m?M-.015*Math.sin(Math.PI*(x-m)/(g-m)):ge(M,l(y)-.008,Math.pow(Ye((m-x)/(m-y),0,1),.85)),b=(x,A,T)=>{let D=ge(p,g,A),S=_(D),F=x*S,B=ge(i(p),E-.04,A)+(1-x*x)*ge(.052,.038,A)+.016*Math.sin(Math.PI*A);return[F,B-T,D-T*.8]};t(16,12,(x,A)=>b((x*2-1)*.9,A,.002),[0,.8,.6],8);for(let x of[-1,1])t(3,12,(A,T)=>b(x*ge(.9,1.01,A),T,0),[x*.3,.8,.6],6);t(18,16,(x,A)=>{let T=x*2-1,D=ge(g,m,A),S=_(D)-.045,F=T*S,B=.036*(1-T*T),O=.007*Math.exp(-Math.pow((Math.abs(T)-.42)/.25,2)),X=R(D)-.032+B+O;return[F,X,D]},[0,1,0],7);for(let x of[-1,1])t(3,16,(A,T)=>{let D=ge(g,m,T),S=_(D),F=x*ge(S-.05,S+.004,A),B=R(D)-.032+(1-A)*.006;return[F,B,D]},[x*.3,1,0],6);e(tr(.034,.05,.13,.011,x=>{let A=Rt(-.025,.025,x.y);x.x*=1-.55*A,x.z-=.042*A}),7,0,R(-.62)+.02,-.62);let U=(x,A,T)=>{let D=ge(m,y,A),S=_(D),F=x*S,B=ge(R(m)-.032,i(y),A)+(1-x*x)*ge(.034,.028,A)+.014*Math.sin(Math.PI*A);return[F,B-T,D+T*.6]};t(16,12,(x,A)=>U((x*2-1)*.72,A,.012),[0,.85,-.5],8);for(let x of[-1,1])t(4,12,(A,T)=>U(x*ge(.72,1,A),T,0),[x*.35,.85,-.4],6);for(let x of[-1,1]){let A=(T,D,S=0)=>{let F=ge(i(T),R(T)-.032,D),B=ge(l(T),_(T),D)+.019*Math.sin(Math.PI*D);return[x*(B+S),F,T]};for(let[T,D,S]of[[p,.56,6],[.56,-.395,8],[-.395,-.463,4],[-.463,-1.38,8],[-1.38,y,6]]){let F=(O,X)=>{let W=ge(T,D,O);return A(W,X,S===8?-.002:0)},B=Math.ceil((T-D)*30);t(B,8,F,[x,.3,0],S)}for(let[T,D]of[[p,g],[g,m],[m,y]])for(let[S,F,B]of[[0,.044,4],[.86,.9,4],[.9,1,6]])t(20,2,(O,X)=>A(ge(T,D,O),ge(S,F,X),.004),[x,.3,0],B)}e(tr(1.26,.11,.48,.05),4,0,.826,.33);for(let x of[-1,1])e(tr(.42,.48,.18,.07),9,x*.31,.98,-.38),e(tr(.24,.18,.12,.05),9,x*.31,1.21,-.42);t(16,8,(x,A)=>{let T=x*2-1,D=ge(y,P,A),S=T*l(D),F=ge(y,o(Math.abs(S))+.04,A),B=i(D)+.025*(1-T*T)+.022*Math.pow(Rt(.65,1,A),1.4);return[S,B,F]},[0,1,-.1],6),t(14,4,(x,A)=>{let T=x*2-1,D=T*.65,S=.98+A*.026*(1-.2*T*T),F=o(Math.abs(D))+.04-A*.055;return[D,S,F]},[0,.7,-.7],4),t(24,10,(x,A)=>{let T=x*2-1,D=T*.75,S=.06*Math.pow(1-A,1.4)+.02*(1-A),F=o(Math.abs(D))+S,B=ge(.28,i(P)+.02*(1-T*T),A);return[D,B,F]},[0,0,-1],6);for(let x of[-1,1])t(10,10,(A,T)=>{let D=x*ge(.735,a(P)*(1-.07*T),Math.sin(A*Math.PI*.5)),S=.055*Math.pow(1-T,1.4)*(1-A),F=ge(o(.735),P+.02,A)+S,B=ge(.24,i(P),T);return[D,B,F]},[x*.72,0,-.7],6),t(12,4,(A,T)=>{let D=ge(.36,.77,A),S=ge(.835,.88,A)+(T-.5)*ge(.028,.052,A),F=o(D)-.008+.045*Math.pow(A,2);return[x*D,S,F]},[x*.25,.05,-1],5);t(14,4,(x,A)=>{let D=(x*2-1)*.68,S=ge(.19,.34,A),F=o(Math.abs(D))+.03-A*.03;return[D,S,F]},[0,-.2,-1],4);for(let x of[-.52,-.18,.18,.52])e(new hi(.018,.12,.12),4,x,.25,-2.31);for(let x of[-1,1])for(let A of[-.065,.065]){let T=new fi(.042,.042,.09,16);T.rotateX(Math.PI/2),e(T,2,x*.36+A,.25,-2.35);let D=new fi(.033,.033,.095,14);D.rotateX(Math.PI/2),e(D,4,x*.36+A,.25,-2.355)}for(let x of[-1,1]){let A=new Uo(1,14,8);A.scale(.12,.054,.072),A.rotateZ(x*.13),e(A,7,x*.953,.995,.43);let T=tr(.17,.04,.065,.014);T.rotateZ(x*.32),e(T,4,x*.838,.95,.435);let D=(S,F,B)=>{let[O,X]=c(x,S,.17,F);return[O+x*B,X,S]};for(let[S,F]of[[-.56,-.15],[.69,-.055]])t(1,20,(B,O)=>D(S+F*O+.011*B,.067+O*.93,.004),[x,0,0],4);t(12,1,(S,F)=>D(ge(-.57,.69,S),.066+.014*F,.006),[x,0,0],4),t(6,8,(S,F)=>D(.775+S*.165+.03*F,.52+.22*F+.16*(1-S)*(1-F),.006),[x,0,0],4),t(8,2,(S,F)=>D(.785+S*.15,.7+.021*F,.01),[x,0,0],11),t(10,3,(S,F)=>D(-.58+S*.185,.786+F*.05,.009),[x,0,0],4),t(10,4,(S,F)=>D(-.58+S*.185,.81+F*.028,.015+.01*Math.sin(Math.PI*S)),[x,0,0],6),e(tr(.055,.024,1.98,.008),4,x*.875,.168,0)}e(new hi(1.52,.18,4.1),4,0,.3,0);for(let x of[-1,1])for(let[A,T]of[[1.42,!1],[-1.42,!0]]){let D=x*(T?.826:.812),S=T?.345:.335,F=S*.755,B=T?.265:.24,O=S,X=B*.5,W=[new ct(F-.005,-X*.88),new ct(S-.022,-X),new ct(S,-X*.8),new ct(S,X*.8),new ct(S-.022,X),new ct(F-.005,X*.88)],N=new $l(W,48);N.rotateZ(-x*Math.PI/2),e(N,1,D,O,A);let ae=new fi(F,F,B*.82,28,1,!0);ae.rotateZ(Math.PI/2),e(ae,4,D,O,A);let Le=new fi(F*.96,F*.96,.02,24);Le.rotateZ(Math.PI/2),e(Le,4,D-x*(X*.42),O,A);let Ze=new fi(F*.79,F*.79,.02,32);Ze.rotateZ(Math.PI/2),e(Ze,11,D+x*(X*.22),O,A);let ee=tr(.045,.155,.08,.014);ee.rotateX(-.45),e(ee,10,D+x*(X*.43),O+F*.18,A-F*.62);let ye=new Ql(F-.007,.009,6,44);ye.rotateY(Math.PI/2),e(ye,2,D+x*X*.86,O,A);for(let[be,Me,we]of[[.062,.69,11],[.036,.75,2],[.026,.81,4]]){let Ne=new fi(be,be,.02,20);Ne.rotateZ(Math.PI/2),e(Ne,we,D+x*X*Me,O,A)}for(let be=0;be<5;be++){let Me=be*Math.PI*.4+.18;for(let we of[-1,1])t(8,4,(Ne,kt)=>{let Ve=ge(.046,F-.01,Ne),lt=Me+we*(.06+.235*Rt(.1,1,Ne))+(kt-.5)*ge(.032,.014,Ne)/Ve,Oe=X*ge(.69,.87,Ne)+.012*Math.sin(Math.PI*kt);return[D+x*Oe,O+Ve*Math.cos(lt),A+Ve*Math.sin(lt)]},[x,0,0],2)}}return cf(r,!1)}function SE(){let r=[],e=$p(r),t=(s,o,a,l)=>{let c=Ee(s[0],s[1],s[2]),u=Ee(o[0],o[1],o[2]).sub(c),h=new fi(a,a,u.length(),10);h.applyQuaternion(new Tr().setFromUnitVectors(Ee(0,1,0),u.clone().normalize())),e(h,l,c.x+u.x/2,c.y+u.y/2,c.z+u.z/2)};x_(e,.32,.11,[0],[-.7,.72]);for(let s of[-.06,.06])t([s,.32,.72],[s,1,.5],.025,2);t([0,.32,-.7],[0,.84,-.22],.03,7),t([0,.42,.05],[0,.96,.46],.035,7),t([0,.42,.05],[0,.32,-.7],.03,7),e(new hi(.26,.26,.38),4,0,.47,.02),e(tr(.34,.24,.56,.1),6,0,.9,.18),e(tr(.28,.1,.62,.045),9,0,.87,-.37),e(tr(.18,.06,.5,.028),6,0,.68,-.72),e(tr(.16,.05,.4,.024),6,0,.68,.74),t([-.36,1.04,.5],[.36,1.04,.5],.018,4);let n=new fi(.085,.085,.08,18);n.rotateX(Math.PI/2),e(n,3,0,.92,.62),e(new hi(.12,.06,.04),5,0,.74,-.98),t([.16,.36,.1],[.16,.44,-.78],.04,2);let i=cf(r,!1);return i.rotateZ(.12),i}function f_(){let r=[],e=[],t=[],n=[],i=[],s=(h,f,d,v)=>{let p=r.length/3;h.forEach(g=>{r.push(...g.p),e.push(...g.n),t.push(...d),n.push(v&&g.w||0)}),f.forEach(g=>i.push(p+g[0],p+g[1],p+g[2]))},o=(h,f)=>Array.from({length:6},(d,v)=>{let p=v/6*Math.PI*2;return{p:[Math.cos(p)*f,Math.sin(p)*f*.85,h],n:[Math.cos(p),Math.sin(p),0]}}),a=[[-.16,.012],[-.08,.04],[.02,.05],[.1,.038],[.15,.028],[.19,.012]],l=[],c=[];a.forEach(([h,f])=>l.push(...o(h,f)));for(let h=0;h<a.length-1;h++)for(let f=0;f<6;f++){let d=h*6+f,v=h*6+(f+1)%6;c.push([d,d+6,v],[v,d+6,v+6])}s(l,c,[.05,.05,.055],!1),s([{p:[0,.005,-.15],n:[0,1,0]},{p:[-.05,0,-.27],n:[0,1,0]},{p:[0,.003,-.22],n:[0,1,0]},{p:[.05,0,-.27],n:[0,1,0]}],[[0,1,2],[0,2,3]],[.04,.04,.045],!1);for(let h of[-1,1])s([{p:[h*.03,.01,.06],n:[0,1,0],w:.1},{p:[h*.03,.01,-.06],n:[0,1,0],w:.1},{p:[h*.2,0,.03],n:[0,1,0],w:.55},{p:[h*.2,0,-.08],n:[0,1,0],w:.55},{p:[h*.38,-.01,-.06],n:[0,1,0],w:1}],[[0,2,1],[1,2,3],[2,4,3]],[.055,.055,.06],!0);let u=new ws;return u.setAttribute("position",Di(r,3)),u.setAttribute("normal",Di(e,3)),u.setAttribute("color",Di(t,3)),u.setAttribute("aWing",Di(n,1)),u.setIndex(i),u}function wE(){let r=[],e=(s,o,a,l,c,u,h,f=10)=>{let d=new Uo(1,f,Math.max(6,f-2));d.scale(s,o,a),d.translate(l,c,u),d.deleteAttribute("uv"),r.push({g:d,part:0,color:h,wing:0})},t=[.3,.12,.05],n=[.55,.45,.35],i=[.08,.05,.03];e(.045,.04,.09,0,.04,0,t),e(.035,.032,.04,0,.055,.095,t),e(.012,.016,.01,-.02,.085,.09,i,6),e(.012,.016,.01,.02,.085,.09,i,6),e(.03,.022,.06,0,.025,.01,n);for(let s=0;s<7;s++){let o=s/6,a=-.4-o*2.4,l=.11;e(.032+.012*Math.sin(o*3),.03,.04,0,.05+Math.sin(-a)*l*.9*o+.02,-.09-Math.cos(a)*l*o*.6-.02,t,8)}for(let[s,o]of[[-.035,.05],[.035,.05],[-.04,-.05],[.04,-.05]])e(.012,.012,.03,s,.008,o,t,6);return cf(r,!0)}function d_(r,e){let t=r.length-1,n=Ye(e,0,.99999)*t,i=Math.floor(n),s=n-i,o=f=>r[Ye(f,0,t)],a=o(i-1),l=o(i),c=o(i+1),u=o(i+2),h=(f,d,v,p)=>.5*(2*d+(-f+v)*s+(2*f-5*d+4*v-p)*s*s+(-f+3*d-3*v+p)*s*s*s);return Ee(h(a.x,l.x,c.x,u.x),h(a.y,l.y,c.y,u.y),h(a.z,l.z,c.z,u.z))}function p_(r,e){let t=Math.min(r.length-2,Math.max(0,Math.floor(e))),n=Ye(e-t,0,1),i=o=>r[Ye(o,0,r.length-1)],s=(o,a,l,c,u)=>.5*(2*a+(-o+l)*u+(2*o-5*a+4*l-c)*u*u+(-o+3*a-3*l+c)*u*u*u);return[s(i(t-1)[0],i(t)[0],i(t+1)[0],i(t+2)[0],n),s(i(t-1)[1],i(t)[1],i(t+1)[1],i(t+2)[1],n)]}var Jp=r=>r[0]*.2126+r[1]*.7152+r[2]*.0722,m_=(r,e)=>{let t=r*Math.PI/180,n=e*Math.PI/180;return Ee(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n))};function TE(r,e,t,n){let i;try{i=new ef({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:"low-power",preserveDrawingBuffer:!1})}catch{return}if(!i.capabilities.isWebGL2){i.dispose();return}i.autoClear=!1,i.outputColorSpace=Po;let s=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),o=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,a=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=t.current,c={dpr:1,msaa:4,grass:1},u=Ye(l.adv.detail,30,100)/100;c.grass=(o?.6:1)*u;let h={treeX:l.tree.x,treeZ:l.tree.z,treeScale:l.tree.size/100,treeTurn:l.tree.turn,vanX:l.vehicle.x,vanZ:l.vehicle.z,vanScale:l.vehicle.size/100,vanTurn:l.vehicle.turn,tree:l.meadow.tree,van:l.vehicle.show,vtype:l.vehicle.type},f=new Gi(47,1,.04,3e3),d=(()=>{let H=new Uint8Array(262144),q=(Q,ne,V,Se)=>{let se=Math.floor(Q),xe=Math.floor(ne),Ie=Q-se,_e=ne-xe,Xe=Ie*Ie*(3-2*Ie),at=_e*_e*(3-2*_e),ve=(je,gt)=>Rs((je%V+V)%V+Se*977,(gt%V+V)%V+Se*131);return ge(ge(ve(se,xe),ve(se+1,xe),Xe),ge(ve(se,xe+1),ve(se+1,xe+1),Xe),at)};for(let Q=0;Q<4;Q++)for(let ne=0;ne<256;ne++)for(let V=0;V<256;V++){let Se=0,se=.5,xe=0,Ie=4;for(let _e=0;_e<5;_e++)Se+=se*q(V/256*Ie,ne/256*Ie,Ie,Q+_e*7),xe+=se,Ie*=2,se*=.5;H[(ne*256+V)*4+Q]=Math.round(Se/xe*255)}let $=new Lo(H,256,256,er);return $.wrapS=$.wrapT=Pa,$.minFilter=pr,$.magFilter=Xn,$.generateMipmaps=!0,$.needsUpdate=!0,$})(),v=(I=0,H=0,q=0,$=0)=>new bn(I,H,q,$),p={uTime:{value:0},uSunDir:{value:Ee(0,.2,-1).normalize()},uSunCol:{value:Ee(1,1,1)},uSH:{value:Array.from({length:9},()=>Ee())},uSkyKA:{value:0},uSkyKB:{value:0},uSkyMix:{value:0},uSkyDimA:{value:1},uGainA:{value:1},uGainB:{value:1},uSunSize:{value:3},uMoonSize:{value:1},uStars:{value:1},uNoise:{value:d},uWindDir:{value:new ct(.62,.78).normalize()},uWind:{value:0},uShadow:{value:null},uShadowMat:{value:new rn},uShadowStr:{value:1},uFog:{value:.004},uFogTint:{value:Ee(1,1,1)},uCloud:{value:0},uSim:{value:null},uSimRect:{value:v(-22,-40,44,54)},uNight:{value:0},uPixAng:{value:.001},uHeadCol:{value:Ee(1,.87,.68)},uWinCol:{value:Ee(1,.62,.32)},uHead:{value:v()},uHead2:{value:v()},uHeadDir2:{value:Ee(-.75,-.1,.66)},uHeadDir:{value:Ee(-.75,-.1,.66)},uVanGlow:{value:v()},uVanPos:{value:v(0,0,2.4,0)},uTurnout:{value:0},uSunGlow:{value:1},uRayAmt:{value:0},uSunUV:{value:Ee(.5,.5,0)},uSunDisc:{value:v(0,.1,-1,0)},uMoonDisc:{value:v(0,-1,0,0)},uNightFog:{value:Ee(.42,.58,.92)},uMet:{value:Array.from({length:4},()=>v(0,0,0,-99))},uMetB:{value:Array.from({length:4},()=>v(30,1,10,0))},uField:{value:null},uFieldRect:{value:v(-96,-106,192,122)},uWxMix:{value:0},uOver:{value:0},uOverGain:{value:Ee(1,1,1)},uSeason:{value:v(0,1,0,0)},uSnow:{value:0},uWet:{value:0},uRain:{value:0},uSnowFall:{value:0},uFogLUT:{value:null},uSnowCol:{value:Ee(.9,.92,.95)},uTreeXZ:{value:new ct(15.5,-31)},uSkyAvg:{value:Ee(.3,.3,.3)},uHeight:{value:null},uHeightRect:{value:v(-96,-106,192,122)},uGrow:{value:1},uYellow:{value:0},uFlowerA:{value:Ee(.9,.55,.02)},uFlowerB:{value:Ee(.93,.9,.84)},uFlowerC:{value:Ee(.33,.19,.76)},uGrassH:{value:1},uBlade:{value:Ee()},uTip:{value:Ee()},uDryC:{value:Ee()},uDry:{value:.08}},g=[d],m=I=>(g.push(I),I);{let I=p.uHeightRect.value,H=384,q=244,$=new Uint16Array(H*q);for(let ne=0;ne<q;ne++)for(let V=0;V<H;V++)$[ne*H+V]=Vl.toHalfFloat(wn(I.x+(V+.5)/H*I.z,I.y+(ne+.5)/q*I.w));let Q=m(new Lo($,H,q,rc,pi));Q.minFilter=Q.magFilter=Xn,Q.wrapS=Q.wrapT=Wi,Q.needsUpdate=!0,p.uHeight.value=Q}let y=(I,H,q={},$={})=>m(new di({uniforms:Object.assign({},p,q),vertexShader:I,fragmentShader:H,...$})),P=1,M=1,E={type:pi,format:er,depthBuffer:!1,...gc},R=null,_=[],b=new kn(4,4,E),U=()=>{R?.dispose(),R=new kn(P,M,{type:pi,depthBuffer:!0,samples:c.msaa,...gc}),_.forEach(q=>q.dispose()),b.setSize(Math.max(1,P>>2),Math.max(1,M>>2)),_.length=0;let I=P,H=M;for(let q=0;q<6;q++)I=Math.max(1,I>>1),H=Math.max(1,H>>1),_.push(new kn(I,H,E))},x=new to(-1,1,1,-1,0,1),A=m(new $n);A.setAttribute("position",Di([-1,-1,0,3,-1,0,-1,3,0],3)),A.setAttribute("uv",Di([0,0,2,0,0,2],2));let T=new on(A);T.frustumCulled=!1;let D=new Io;D.add(T);let S=(I,H)=>{T.material=I,i.setRenderTarget(H),i.render(D,x)},F=448,B=548,O=[0,1].map(()=>m(new kn(F,B,{type:s?pi:Yi,depthBuffer:!1,...gc}))),X=0,W=m(new di({uniforms:{uPrev:{value:null},uRect:p.uSimRect,uDt:{value:1/60},uTime:p.uTime,uB0:{value:new ct},uB1:{value:new ct},uBrushR:{value:.62},uBrushOn:{value:0},uMoveDir:{value:new ct(1,0)},uSpeed:{value:0},uRip:{value:Array.from({length:6},()=>v(0,0,-99,0))},uSpring:{value:1}},vertexShader:so,fragmentShader:`#define RS(a,b,x) (1.0-smoothstep(b,a,x))
`+NT})),N=m(new di({vertexShader:so,fragmentShader:"void main(){ gl_FragColor = vec4(0.0); }"})),ae=m(new kn(256,192,{depthBuffer:!1,...gc}));p.uField.value=ae.texture;let Le=y(so,Yt+"varying vec2 vUv; void main(){ vec2 xz = uFieldRect.xy + vUv*uFieldRect.zw; float n = textureLod(uNoise, xz*0.0019 - uWindDir*uTime*0.0021 + vec2(0.31,0.77), 0.0).b; gl_FragColor = vec4(gustAt(xz), n, 0.0, 1.0); }"),Ze=m(new kn(256,1,{type:pi,depthBuffer:!1,...gc,wrapS:Wi,wrapT:Wi}));p.uFogLUT.value=Ze.texture;let ee=y(so,Yt+"varying vec2 vUv; void main(){ float az = radians(vUv.x*200.0 - 100.0); vec3 h = normalize(vec3(sin(az), 0.03, -cos(az))); vec3 f = vec3(0.0); if (uOver < 0.999) { f = skyMix(h, 1.0)*uFogTint; f = mix(f, uNightFog, uNight*0.85); } if (uOver > 0.001) f = mix(f, mix(skyK(4.0, h, 1.0), skyK(5.0, h, 1.0), uWxMix)*uOverGain, uOver); gl_FragColor = vec4(f, 1.0); }",{},{depthTest:!1,depthWrite:!1}),ye=2048,be=m(new kn(ye,ye,{depthBuffer:!0}));be.depthTexture=new zr(ye,ye),be.depthTexture.type=mr,p.uShadow.value=be.depthTexture;let Me=new to(-12,12,12,-12,1,260),we=new Io,Ne=new Io,kt=y("varying vec2 vNdc; void main(){ vNdc = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }",Yt+FT,{uInvVP:{value:new rn}},{depthWrite:!1,depthTest:!1}),Ve=new on(A,kt);Ve.frustumCulled=!1,Ve.renderOrder=-10,Ne.add(Ve);{let q=new Float32Array(154413),$=new Float32Array(q.length),Q=0;for(let se=0;se<=170;se++){let xe=se===0?0:.35*Math.exp(se*(Math.log(9142.857142857143)/170));for(let Ie=0;Ie<=300;Ie++){let _e=Ie/300*Math.PI*2,Xe=sn.x+Math.sin(_e)*xe,at=sn.z-Math.cos(_e)*xe,ve=wn(Xe,at),je=Math.max(.05,xe*.01),gt=wn(Xe-je,at)-wn(Xe+je,at),_t=wn(Xe,at-je)-wn(Xe,at+je),ht=Math.hypot(gt,2*je,_t);q[Q]=Xe,q[Q+1]=ve,q[Q+2]=at,$[Q]=gt/ht,$[Q+1]=2*je/ht,$[Q+2]=_t/ht,Q+=3}}let ne=[];for(let se=0;se<170;se++)for(let xe=0;xe<300;xe++){let Ie=se*301+xe,_e=Ie+300+1;ne.push(Ie,Ie+1,_e,Ie+1,_e+1,_e)}let V=m(new $n);V.setAttribute("position",new ii(q,3)),V.setAttribute("normal",new ii($,3)),V.setIndex(ne);let Se=new on(V,y("varying vec3 vWP; varying vec3 vN; void main(){ vWP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.0); }",Yt+UT));Se.frustumCulled=!1,Ne.add(Se)}let lt=I=>y(Yt+sf+OT,Yt+BT,{uFadeNear:{value:64},uFadeFar:{value:92},uPix:{value:.001},uStem:{value:I?1:0}},{side:Hn}),Oe=(()=>{let I=Hr(1234),H=470,q=64*Math.PI/180,$=92,Q=7,ne=[],V=0,Se=3e3;for(let Tt=0;Tt<=Se;Tt++){let it=.6+Tt/Se*($-.6),bt=it<Q?1:Math.pow(Q/it,2.25);V+=bt*it,ne.push([it,V])}let se=V*(($-.6)/Se)*2*q,xe=Math.floor(se*H*c.grass),Ie=Tt=>{let it=Tt*V,bt=0,nn=ne.length-1;for(;bt<nn;){let At=bt+nn>>1;ne[At][1]<it?bt=At+1:nn=At}return ne[bt][0]},_e=()=>({A:[],B:[],C:[]}),Xe=_e(),at=_e(),ve=_e(),je=_e(),gt=(Tt,it)=>{let bt=Math.floor(Tt/.85),nn=Math.floor(it/.85),At=1e9,$t=0,ir=0,rs=0;for(let Li=-1;Li<=1;Li++)for(let Mi=-1;Mi<=1;Mi++){let Dr=bt+Li,ss=nn+Mi,Mc=(Dr+Rs(Dr,ss))*.85,bc=(ss+Rs(ss+17,Dr-5))*.85,Sc=(Mc-Tt)**2+(bc-it)**2;Sc<At&&(At=Sc,$t=Mc,ir=bc,rs=Rs(Dr*3+1,ss*7+2))}return{x:$t,z:ir,id:rs,d:Math.sqrt(At)}},_t=(Tt,it,bt,nn)=>{let At=I(),$t=gt(it,bt),ir=As(it*.06+3,bt*.06-1,3),rs=.55+.9*Rt(.25,.75,ir),Li=0,Mi=I();Mi<.075+.08*Rt(.5,.8,ir)?Li=1:Mi<.25&&(Li=2);let Dr,ss,Mc=.75+.5*$t.id;Li===1?(Dr=(.42+.45*I())*rs,ss=.0045+.002*I()):Li===2?(Dr=.11+.15*I(),ss=.0035+.0025*I()):(Dr=(.26+.36*I())*Mc*rs,ss=.0065+.006*I()),Dr*=Rt(.3,1.6,Math.hypot(it-sn.x,bt-sn.z));let bc=$t.id*6.283+(I()-.5)*1.6,Sc=Math.atan2(bt-$t.z,it-$t.x)+(I()-.5)*1.2,C_=(.08+.32*I()*I()+Math.min($t.d,.4)*.35)*(Li===1?1.5:1)*(Dr>.45?1.25:1),P_=.78+.42*I()*(.6+.4*$t.id);Tt.A.push(it,wn(it,bt)-.02,bt,At),Tt.B.push(Dr,ss*nn,bc,C_);let I_=Rs(Math.floor(it*.3),Math.floor(bt*.3))*.5+.5*$t.id,D_=As(it*.021*4+.13*4,bt*.021*4+.13*4,3);Tt.C.push(Sc,P_,Li,Math.floor(I_*99)+Math.min(.999,D_))};for(let Tt=0;Tt<xe;Tt++){let it=Ie(I()),bt=(I()*2-1)*q;_t(it<7.5?Xe:it<24?at:ve,sn.x+Math.sin(bt)*it,sn.z-Math.cos(bt)*it,it<Q?1:Math.pow(it/Q,1.15))}let ht=_e(),Pt=Math.floor(16e3*c.grass);for(let Tt=0;Tt<Pt;Tt++){let it=9*Math.sqrt(I()),bt=I()*Math.PI*2;_t(ht,Ja.x+Math.cos(bt)*it,Ja.z+Math.sin(bt)*it,2.6)}let Kt=Math.floor(9e3*c.grass);for(let Tt=0;Tt<Kt;Tt++){let it=2+Math.pow(I(),1.4)*40,bt=(I()*2-1)*q,nn=sn.x+Math.sin(bt)*it,At=sn.z-Math.cos(bt)*it,$t=As(nn*.06+3,At*.06-1,3);if(I()>.25+.75*Rt(.3,.7,$t))continue;let ir=.55+.45*I();je.A.push(nn,wn(nn,At)-.02,At,I()),je.B.push(ir,.0018*(it<12?1:it/12),I()*6.283,.1+.3*I()),je.C.push(I()*6.283,.8+.4*I(),0,50.5)}let Pn=Tt=>{let it=Tt.A.length/4,bt=new Uint32Array(it);for(let At=0;At<it;At++)bt[At]=At;for(let At=it-1;At>0;At--){let $t=Math.floor(I()*(At+1)),ir=bt[At];bt[At]=bt[$t],bt[$t]=ir}let nn={A:new Float32Array(it*4),B:new Float32Array(it*4),C:new Float32Array(it*4),n:it};for(let At=0;At<it;At++)for(let $t=0;$t<4;$t++)nn.A[At*4+$t]=Tt.A[bt[At]*4+$t],nn.B[At*4+$t]=Tt.B[bt[At]*4+$t],nn.C[At*4+$t]=Tt.C[bt[At]*4+$t];return nn},Un=(Tt,it,bt)=>{let nn=Pn(Tt),At=m(Yp(it,bt));At.setAttribute("iA",Sn(nn.A,4)),At.setAttribute("iB",Sn(nn.B,4)),At.setAttribute("iC",Sn(nn.C,4)),At.instanceCount=nn.n,At.userData.full=nn.n;let $t=new on(At,lt(bt));return $t.frustumCulled=!1,$t},ei={near:Un(Xe,6,!1),mid:Un(at,4,!1),far:Un(ve,2,!1),stems:Un(je,10,!0),patch:Un(ht,4,!1),patchRel:new Float32Array(0)},tn=ei.patch.geometry.attributes.iA.array;ei.patchRel=new Float32Array(tn.length/4*2);for(let Tt=0,it=0;Tt<tn.length;Tt+=4,it+=2)ei.patchRel[it]=tn[Tt]-Ja.x,ei.patchRel[it+1]=tn[Tt+2]-Ja.z;return ei})(),$e=[Oe.near,Oe.mid,Oe.far,Oe.stems,Oe.patch];Ne.add(Oe.far,Oe.mid,Oe.near,Oe.stems,Oe.patch);let Et=()=>{let I=Oe.patch.geometry.attributes.iA,H=I.array,q=Oe.patchRel;for(let $=0,Q=0;$<H.length;$+=4,Q+=2){let ne=h.treeX+q[Q],V=h.treeZ+q[Q+1];H[$]=ne,H[$+1]=wn(ne,V)-.02,H[$+2]=V}I.needsUpdate=!0,Oe.patch.visible=!!h.tree},dt=[],j=(()=>{let I=Hr(99),H=[];for(let _e=0;_e<28;_e++){let Xe=3.2+Math.pow(I(),1.2)*24,at=(I()*2-1)*.85;H.push({x:sn.x+Math.sin(at)*Xe,z:sn.z-Math.cos(at)*Xe,n:4+Math.floor(I()*10)})}for(let _e of H)for(let Xe=0;Xe<_e.n;Xe++){let at=_e.x+(I()-.5)*3.2,ve=_e.z+(I()-.5)*3.2;dt.push({x:at,z:ve,y:wn(at,ve)-.02,h:.42+.26*I(),r:I(),lean:.05+.15*I(),la:I()*6.283,blown:-1e9})}let q=dt.length,$=new Float32Array(q*4),Q=new Float32Array(q*4),ne=new Float32Array(q*4);dt.forEach((_e,Xe)=>{$.set([_e.x,_e.y,_e.z,_e.r],Xe*4),Q.set([_e.h,.0052,_e.r*6.28,_e.lean],Xe*4),ne.set([_e.la,1,3,50.5],Xe*4)});let V=m(Yp(9,!0));V.setAttribute("iA",Sn($,4)),V.setAttribute("iB",Sn(Q,4)),V.setAttribute("iC",Sn(ne,4)),V.instanceCount=q;let Se=new on(V,lt(!0));Se.frustumCulled=!1;let se=m(Za());se.setAttribute("iA",Sn($,4)),se.setAttribute("iB",Sn(Q,4)),se.setAttribute("iC",Sn(ne,4));let xe=Sn(new Float32Array(q).fill(-1e9),1);xe.setUsage(Ga),se.setAttribute("iBlown",xe),se.instanceCount=q;let Ie=new on(se,y(Yt+sf+zT,Yt+kT,{uPuff:{value:m(Ya(256,dE))},uBloom:{value:m(Ya(256,pE))}},Vp));return Ie.frustumCulled=!1,Ie.renderOrder=5,{stems:Se,puffs:Ie,blownAttr:xe,count:q}})();$e.push(j.stems),Ne.add(j.stems,j.puffs);let vt=900,et={n:0,p:new Float32Array(vt*3),v:new Float32Array(vt*3),age:new Float32Array(vt),life:new Float32Array(vt),spin:new Float32Array(vt)},Jt=m(Za()),It=Sn(new Float32Array(vt*4),4);It.setUsage(Ga),Jt.setAttribute("iP",It),Jt.instanceCount=0;let gn=new on(Jt,y(Yt+JT,Yt+KT,{uSeed:{value:m(Ya(64,mE))}},Vp));gn.frustumCulled=!1,gn.renderOrder=6,Ne.add(gn);let Rn=(I,H,q,$)=>{for(let Q=0;Q<$&&et.n<vt;Q++){let ne=et.n++,V=Math.random()*Math.PI*2,Se=Math.random()*2-1,se=Math.sqrt(1-Se*Se);et.p[ne*3]=I+Math.cos(V)*se*.02,et.p[ne*3+1]=H+Se*.02,et.p[ne*3+2]=q+Math.sin(V)*se*.02,et.v[ne*3]=Math.cos(V)*se*.5,et.v[ne*3+1]=.35+Math.abs(Se)*.4,et.v[ne*3+2]=Math.sin(V)*se*.5,et.age[ne]=0,et.life[ne]=9+Math.random()*9,et.spin[ne]=Math.random()}},G=(I,H)=>{let q=p.uWindDir.value,$=p.uWind.value,Q=et.n;for(let V=0;V<Q;V++){if(et.age[V]+=I,et.age[V]>et.life[V]){Q--,et.p.copyWithin(V*3,Q*3,Q*3+3),et.v.copyWithin(V*3,Q*3,Q*3+3),et.age[V]=et.age[Q],et.life[V]=et.life[Q],et.spin[V]=et.spin[Q],V--;continue}let Se=et.p[V*3],se=et.p[V*3+2],xe=As(Se*.05-q.x*H*.05,se*.05-q.y*H*.05,2),Ie=q.x*$*(.9+2.2*xe)+Math.sin(H*.7+V)*.25,_e=q.y*$*(.9+2.2*xe)+Math.cos(H*.6+V*1.3)*.25,Xe=.18+Math.sin(H*.9+V*.7)*.22-.08,at=1-Math.exp(-I*1.4);et.v[V*3]+=(Ie-et.v[V*3])*at,et.v[V*3+1]+=(Xe-et.v[V*3+1])*at,et.v[V*3+2]+=(_e-et.v[V*3+2])*at,et.p[V*3]+=et.v[V*3]*I,et.p[V*3+1]=Math.max(et.p[V*3+1]+et.v[V*3+1]*I,wn(Se,se)+.3),et.p[V*3+2]+=et.v[V*3+2]*I}et.n=Q;let ne=It.array;for(let V=0;V<Q;V++){let Se=et.age[V],se=et.life[V],xe=Rt(0,.3,Se)*(1-Rt(se-2.5,se,Se));ne[V*4]=et.p[V*3],ne[V*4+1]=et.p[V*3+1],ne[V*4+2]=et.p[V*3+2],ne[V*4+3]=xe*.999}(Q>0||Jt.instanceCount>0)&&(It.needsUpdate=!0),Jt.instanceCount=Q},Xt=(()=>{let I=m(Za()),H=Hr(5),q=new Float32Array(880);for(let Q=0;Q<220;Q++)q.set([(H()-.5)*30,H()*3.2+.15,-1-H()*28,H()],Q*4);I.setAttribute("iA",Sn(q,4)),I.instanceCount=220;let $=new on(I,y(Yt+$T,Yt+QT,{uHome:{value:Ee(sn.x,0,sn.z)}},{transparent:!0,depthWrite:!1,blending:io}));return $.frustumCulled=!1,$.renderOrder=7,$})();Ne.add(Xt);let ft=(()=>{let I=Hr(271),H=66*Math.PI/180,q=Math.floor(4200*Math.max(.5,c.grass)),$=[],Q=0;for(;$.length<q&&Q++<q*30;){let je=1.6+Math.pow(I(),1.6)*34,gt=(I()*2-1)*H,_t=sn.x+Math.sin(gt)*je,ht=sn.z-Math.cos(gt)*je;if(I()>Rt(.42,.68,As(_t*.09+7,ht*.09-3,3)))continue;let Pt=As(_t*.05-11,ht*.05+5,2),Kt=Pt<.4?0:Pt<.56?1:Pt<.64?3:2,Pn=(Kt===1?.42:Kt===0?.55:Kt===2?.3:.36)*(.75+.5*I());$.push({x:_t,z:ht,y:wn(_t,ht)-.02,h:Pn,r:I(),type:Kt,la:I()*6.283,lean:.04+.16*I()})}let ne=$.length,V=new Float32Array(ne*4),Se=new Float32Array(ne*4),se=new Float32Array(ne*4);$.forEach((je,gt)=>{V.set([je.x,je.y,je.z,je.r],gt*4),Se.set([je.h,.0014,je.r*6.28,je.lean],gt*4),se.set([je.la,1,3,50.5+je.type*.1],gt*4)});let xe=m(Yp(6,!0));xe.setAttribute("iA",Sn(V,4)),xe.setAttribute("iB",Sn(Se,4)),xe.setAttribute("iC",Sn(se,4)),xe.instanceCount=ne,xe.userData.full=ne;let Ie=new on(xe,lt(!0));Ie.frustumCulled=!1;let _e=m(Za());_e.setAttribute("iA",Sn(V,4)),_e.setAttribute("iB",Sn(Se,4)),_e.setAttribute("iC",Sn(se,4)),_e.instanceCount=ne;let Xe=new on(_e,y(Yt+sf+HT,Yt+VT,{uWild:{value:m(Ya(512,gE))}},{side:Hn}));Xe.frustumCulled=!1;let at=()=>{let je=new on(m(Zp(16e3,808)),y(Yt+qp+GT,WT,{uBox:{value:Ee(26,11,26)},uAmt:{value:0}},{side:Hn,transparent:!0,depthWrite:!1,blending:za,blendSrc:ka,blendDst:zo}));return je.frustumCulled=!1,je.renderOrder=9,je},ve=()=>{let je=new on(m(Zp(36e3,909)),y(Yt+qp+XT,Yt+qT,{uBox:{value:Ee(24,10,24)},uAmt:{value:0}},Vp));return je.frustumCulled=!1,je.renderOrder=9,je};return{wild:{stems:Ie,heads:Xe,n:ne},rain:at(),snow:ve()}})();$e.push(ft.wild.stems),Ne.add(ft.wild.stems,ft.wild.heads,ft.rain,ft.snow);let Je={uTreeM:{value:new rn},uTreeBase:{value:Ee()},uTreeH:{value:13},uCanopyC:{value:Ee()},uCanopyR:{value:Ee(8,5,8)},uSway:{value:1},uLeafTint:{value:Ee(.8,.86,.72)},uBarkTint:{value:Ee(.92,.88,.84)},uBlossom:{value:Ee(.25,.17,.69)},uAutA:{value:Ee()},uAutB:{value:Ee()},uAutC:{value:Ee()}},Ce=xE(31);m(Ce.bark),Ce.bark.computeBoundingBox();let zt=new Qr,tt=new Qr,ut=m(Ya(512,_E));ut.wrapS=ut.wrapT=Wi;let L=c.msaa>0,w=I=>Object.assign({},Je,I),Z=y(Yt+Go+u_,Yt+Go+jT,w({}),{side:Hn}),Ae=y(Yt+Go+h_,Yt+Go+eE,w({uLeaf:{value:ut},uA2C:{value:L?1:0}}),{side:Hn,alphaToCoverage:L}),pe=y(Yt+Go+u_,"void main(){ gl_FragColor = vec4(1.0); }",w({}),{side:Hn}),De=y(Yt+Go+h_,Yt+"uniform sampler2D uLeaf; varying vec3 vWP; varying vec3 vN; varying vec2 vUv; varying vec2 vClu; void main(){ if (vClu.x > 1.0 - 0.18*uSeason.z - 0.985*uSeason.w || texture2D(uLeaf, vUv).a < 0.5) discard; gl_FragColor = vec4(1.0); }",w({uLeaf:{value:ut}}),{side:Hn}),Ue=(I,H,q)=>{let $=new on(I,H);$.frustumCulled=!1,zt.add($);let Q=new on(I,q);Q.frustumCulled=!1,tt.add(Q)};Ue(Ce.bark,Z,pe);let J=m(yE());{let I=Ce.leaves,H=Ce.nLeaves,q=[0,1,2,3].map(()=>new Float32Array(H*3));for(let $=0;$<H;$++)for(let Q=0;Q<4;Q++)for(let ne=0;ne<3;ne++)q[Q][$*3+ne]=I[$*12+Q*3+ne];q.forEach(($,Q)=>J.setAttribute("iM"+Q,Sn($,3))),J.instanceCount=H}Ue(J,Ae,De),we.add(tt),Ne.add(zt);let ce={center:Ee(),radius:10,size:Ee(),base:Ee(),bb:new es},me={rts:[],cam:new to(-1,1,1,-1,1,400),mesh:null,last:-9,hw:10,hh:16};for(let I=0;I<3;I++)me.rts.push(m(new kn(384,480,{type:pi,depthBuffer:!0,generateMipmaps:!0,minFilter:pr,magFilter:Xn})));let z=(I,H)=>{for(let Q of["iP","iX","iY","iZ"]){let ne=Sn(new Float32Array(H*3),3);ne.setUsage(Ga),I.setAttribute(Q,ne)}let q=Sn(new Float32Array(H*2),2);q.setUsage(Ga),I.setAttribute("iF",q),I.instanceCount=H;let $=new on(I,y(Yt+aE,Yt+lE,{uTint:{value:Ee(1,1,1)}},{side:Hn}));return $.frustumCulled=!1,$},le=Ee(),oe=Ee(),Pe=Ee(),Re=(I,H,q,$,Q,ne,V)=>{let Se=I.geometry.attributes;Pe.copy($).normalize(),le.crossVectors(Q,Pe).normalize(),oe.crossVectors(Pe,le),Se.iP.setXYZ(H,q.x,q.y,q.z),Se.iX.setXYZ(H,le.x,le.y,le.z),Se.iY.setXYZ(H,oe.x,oe.y,oe.z),Se.iZ.setXYZ(H,Pe.x,Pe.y,Pe.z),Se.iF.setXY(H,ne,V)},Fe=I=>{for(let H of["iP","iX","iY","iZ","iF"])I.geometry.attributes[H].needsUpdate=!0},Te=28,ue={birds:[],swallows:[],perches:[],trunk:[],sq:{t:0},sqFace:0,birdMesh:z(m(f_()),Te),swMesh:z(m(f_()),6),sqMesh:z(m(wE()),1)};Ne.add(ue.birdMesh,ue.swMesh,ue.sqMesh);let de=Ee(0,1,0),fe=()=>{let I=Je.uTreeM.value,H=Je.uCanopyC.value,q=Je.uCanopyR.value;ue.perches.length=0,ue.trunk.length=0;let $=Ce.leaves;for(let V=0;V<$.length;V+=36){let Se=Ee($[V+9],$[V+10],$[V+11]).applyMatrix4(I),se=Se.clone().sub(H).divide(q);se.length()>.5&&se.y>-.35&&ue.perches.push(Se)}ue.perches.length||ue.perches.push(H.clone());let Q=Je.uTreeBase.value,ne=Ce.trunk.map(V=>({v:Ee(V.x,V.y,V.z).applyMatrix4(I),r:V.r*.72*h.treeScale}));for(let V=.125;;V+=.25){let Se=Q.y+V,se=ne.findIndex(Xe=>Xe.v.y>=Se);if(se<=0)if(se===0)se=1;else break;let xe=ne[se-1],Ie=ne[se],_e=Ye((Se-xe.v.y)/Math.max(1e-4,Ie.v.y-xe.v.y),0,1);if(ue.trunk.push({y:Se,x:ge(xe.v.x,Ie.v.x,_e),z:ge(xe.v.z,Ie.v.z,_e),r:Math.min(ge(xe.r,Ie.r,_e),.32)}),ue.trunk.length>20)break}ue.sqFace=Math.atan2(sn.z-Q.z,sn.x-Q.x),ue.birds.forEach(V=>{let Se=ue.perches[V.pi%Math.max(1,ue.perches.length)];Se&&(V.at=Se.clone(),V.p.copy(Se),V.state="perch",V.path=null)})},Be=Ee();{let I=Ce.trunk[0];Be=Ee(I.x,I.y,I.z)}let he=()=>{let I=.72*h.treeScale,H=wn(h.treeX,h.treeZ)-.25*h.treeScale,q=new rn().makeTranslation(h.treeX,H,h.treeZ).multiply(new rn().makeRotationY(-.7+h.treeTurn*Math.PI/180)).multiply(new rn().makeScale(I,I,I)).multiply(new rn().makeTranslation(-Be.x,-Be.y,-Be.z));Je.uTreeM.value.copy(q),Je.uTreeBase.value.set(h.treeX,H,h.treeZ),p.uTreeXZ.value.set(h.treeX,h.treeZ),Je.uTreeH.value=19.3*I;let $=Ce.bark.boundingBox.clone().applyMatrix4(q),Q=$.getCenter(Ee()),ne=$.getSize(Ee());Je.uCanopyC.value.set(Q.x,Q.y+ne.y*.08,Q.z),Je.uCanopyR.value.set(ne.x*.55,ne.y*.5,ne.z*.55),zt.visible=tt.visible=!!h.tree,ce={center:Q,radius:Math.max(ne.x,ne.y,ne.z)*.62,size:ne,base:Ee(h.treeX,H,h.treeZ),bb:$},fe(),Et(),me.mesh&&(me.hw=Math.max($.max.x-$.min.x,$.max.z-$.min.z)*.56,me.hh=($.max.y-H)*1.04,me.mesh.material.uniforms.uSize.value.set(me.hw,me.hh),me.last=-9)};he();{let I=ce.bb;me.hw=Math.max(I.max.x-I.min.x,I.max.z-I.min.z)*.56,me.hh=(I.max.y-ce.base.y)*1.04;let H=Hr(31),q=[],$=[];for(let V=0;V<34;V++){let Se=(H()*2-1)*(H()<.75?.85:1.35);if(Math.abs(Se-.42)<.12)continue;let se=200+Math.pow(H(),1.1)*700,xe=1+Math.floor(H()*H()*7),Ie=Se;for(let _e=0;_e<xe;_e++){Ie+=(8+H()*22)/se;let Xe=se+(H()-.5)*40,at=sn.x+Math.sin(Ie)*Xe,ve=sn.z-Math.cos(Ie)*Xe,je=.4+.75*H()*H()+.25*H();q.push(at,wn(at,ve)-.6,ve,je*(H()<.5?-1:1)),$.push(Math.floor(H()*3)+.6+.5*H())}}let Q=m(Za([-1,0,0,1,0,0,1,1,0,-1,1,0]));Q.setAttribute("iP",Sn(new Float32Array(q),4)),Q.setAttribute("iV",Sn(new Float32Array($),1)),Q.instanceCount=q.length/4;let ne=y(Yt+tE,Yt+nE,{uImp0:{value:me.rts[0].texture},uImp1:{value:me.rts[1].texture},uImp2:{value:me.rts[2].texture},uSize:{value:new ct(me.hw,me.hh)}},{alphaToCoverage:c.msaa>0,side:Hn});me.mesh=new on(Q,ne),me.mesh.frustumCulled=!1,Ne.add(me.mesh)}let We=()=>{let I=ce.base,H=me.cam,q=p.uFog.value,$=p.uCloud.value;p.uFog.value=0,p.uCloud.value=0;let Q=Ne.children.map(V=>V.visible);Ne.children.forEach(V=>V.visible=V===zt),zt.visible=!0;let ne=Math.atan2(I.x-sn.x,-(I.z-sn.z));me.rts.forEach((V,Se)=>{let se=ne+Se*2.1,xe=Ee(Math.sin(se),0,-Math.cos(se));H.left=-me.hw,H.right=me.hw,H.top=me.hh,H.bottom=0,H.position.set(I.x,I.y,I.z).addScaledVector(xe,-150),H.lookAt(I.x,I.y,I.z),H.near=100,H.far=220,H.updateProjectionMatrix(),H.updateMatrixWorld(),i.setRenderTarget(V),i.setClearColor(0,0),i.clear(!0,!0,!1),i.render(Ne,H)}),Ne.children.forEach((V,Se)=>V.visible=Q[Se]),p.uFog.value=q,p.uCloud.value=$,i.setClearColor(0,1)},St=new on(m(Zp(1500,1717)),y(Yt+sf+qp+Go+YT,Yt+ZT,Object.assign({},Je,{uFallTex:{value:m(Ya(256,vE))},uLeafAmt:{value:0},uPetalAmt:{value:0},uPetalShare:{value:0},uBox:{value:Ee(22,4,22)}}),{side:Hn,transparent:!0,depthWrite:!0,blending:za,blendSrc:ka,blendDst:zo}));St.frustumCulled=!1,St.renderOrder=6,Ne.add(St);let pt=y(Yt+iE,Yt+rE,{uBody:{value:Ee(.2,.5,.65)},uRoof:{value:Ee(.88,.86,.8)},uLights:{value:0},uGlow:{value:1}}),fn=I=>{let H=new on(m(I),pt);return H.renderOrder=4,H.visible=!1,Ne.add(H),H},Tn={van:fn(ME()),car:fn(bE()),bike:fn(SE())},dn={van:{lamps:[[-.58,.88,2.2],[.58,.88,2.2]],inside:[0,1.5,0],glow:1,beam:1,shade:1.15},car:{lamps:[[-.56,.595,2.33],[.56,.595,2.33]],inside:[0,1.06,-.38],glow:0,beam:1.05,shade:1.14},bike:{lamps:[[-.13,.91,.7],[-.09,.91,.7]],inside:[0,.9,0],glow:0,beam:.55,shade:.45}},wt=Tn.van,Ct=dn.van,ot={lights:0,target:0,manual:!1,t0:-9,front:Ee(),lamp:Ee(),lamp2:Ee(),inside:Ee(),dir1:Ee(),dir2:Ee(),toCam:Ee(0,0,1)},an=()=>{let I=12*Math.tan(12*Math.PI/180),H=m(new fi(.06,I,12,32,12,!0));H.translate(0,-6,0);let q=y(Yt+sE,Yt+oE,{uOn:{value:0},uCol:{value:Ee(1,.88,.7)}},{transparent:!0,depthWrite:!1,blending:io,side:Hn}),$=new on(H,q);return $.renderOrder=8,$.frustumCulled=!1,Ne.add($),$},oi=m(new Fo(.96,.48)),xi=y(`varying vec2 vUv;
		void main() {
			vUv = uv*2.0-1.0;
			vec4 center = modelViewMatrix*vec4(0.0,0.0,0.0,1.0);
			center.xy += position.xy;
			gl_Position = projectionMatrix*center;
		}`,`varying vec2 vUv; uniform vec3 uHeadCol; uniform float uOn;
		void main() {
			float glow = exp(-5.8*length(vUv));
			float streak = exp(-30.0*abs(vUv.y) - 3.7*abs(vUv.x));
			float fade = 1.0 - smoothstep(0.72,1.0,length(vUv));
			gl_FragColor = vec4(uHeadCol*uOn*(glow + 0.5*streak)*fade,1.0);
		}`,{uOn:{value:0}},{transparent:!0,depthWrite:!1,blending:io}),_n=[-1,1].map(()=>{let I=new on(oi,xi);return I.renderOrder=9,I.visible=!1,Ne.add(I),I}),En=[an(),an()],Nn=Ee(0,1,0),yi=()=>{let I=h.vanScale,H=h.vanX,q=h.vanZ,$=Ee(sn.x-H,0,sn.z-q).normalize();ot.toCam.copy($);let Q=Math.atan2($.x,$.z)-(34-h.vanTurn)*Math.PI/180,ne=h.vtype in dn?h.vtype:"van";for(let se of Object.values(Tn))se.visible=!1;if(wt=Tn[ne],Ct=dn[ne],pt.uniforms.uGlow.value=Ct.glow,p.uTurnout.value=ne==="car"&&h.van?1:0,ne==="car"){let se=I*Math.sin(Q),xe=I*Math.cos(Q),Ie=xe,_e=-se,Xe=wn(H+1.42*se+.84*Ie,q+1.42*xe+.84*_e),at=wn(H+1.42*se-.84*Ie,q+1.42*xe-.84*_e),ve=wn(H-1.42*se+.86*Ie,q-1.42*xe+.86*_e),je=wn(H-1.42*se-.86*Ie,q-1.42*xe-.86*_e),gt=(Xe+at)*.5,_t=(ve+je)*.5,ht=(Xe+ve)*.5,Pt=(at+je)*.5,Kt=Math.atan2(_t-gt,2.84*I),Pn=Math.atan2(ht-Pt,1.7*I);wt.position.set(H,(gt+_t)*.5-.015,q),wt.rotation.order="YXZ",wt.rotation.set(Kt,Q,Pn)}else wt.position.set(H,wn(H,q)-.04,q),wt.rotation.order="XYZ",wt.rotation.set(0,Q,0);ne==="car"?ot.front.set(0,-.23,1).normalize().applyQuaternion(wt.quaternion):ot.front.set(Math.sin(Q),-.17,Math.cos(Q)).normalize(),wt.scale.setScalar(I),wt.visible=!!h.van;let V=se=>wt.localToWorld(Ee(se[0],se[1],se[2]));wt.updateMatrixWorld(),ot.lamp.copy(V(Ct.lamps[0])),ot.lamp2.copy(V(Ct.lamps[1])),ot.inside.copy(V(Ct.inside));let Se=(ne==="car"?-3:4)*Math.PI/180;ot.dir1.copy(ot.front).applyAxisAngle(Nn,Se),ot.dir2.copy(ot.front).applyAxisAngle(Nn,-Se),p.uHeadDir.value.copy(ot.dir1),p.uHeadDir2.value.copy(ot.dir2),En.forEach((se,xe)=>{se.position.copy(xe?ot.lamp2:ot.lamp),_n[xe].position.copy(se.position).addScaledVector(ot.front,.075),se.quaternion.setFromUnitVectors(Ee(0,-1,0),(xe?ot.dir2:ot.dir1).clone().normalize())}),p.uVanPos.value.set(H,q,2.6*Math.max(.2,I*Ct.shade),p.uVanPos.value.w)};yi();let Ar=m(new di({uniforms:{uSrc:{value:null},uTexel:{value:new ct},uFirst:{value:0}},vertexShader:so,fragmentShader:cE,depthTest:!1,depthWrite:!1})),Cn=m(new di({uniforms:{uSrc:{value:null},uTexel:{value:new ct},uRadius:{value:1}},vertexShader:so,fragmentShader:uE,blending:io,depthTest:!1,depthWrite:!1,transparent:!0})),xn=m(new di({uniforms:{uSrc:{value:null},uSun:p.uSunUV},vertexShader:so,fragmentShader:hE,depthTest:!1,depthWrite:!1})),Qn=m(new di({uniforms:{uScene:{value:null},uBloom:{value:null},uRays:{value:b.texture},uRayAmt:p.uRayAmt,uBloomAmt:{value:.05},uExposure:{value:1},uSat:{value:1},uWarm:{value:0},uContrast:{value:1},uVig:{value:.2},uTime:p.uTime,uRes:{value:new ct},uLift:{value:Ee()}},vertexShader:so,fragmentShader:`#define RS(a,b,x) (1.0-smoothstep(b,a,x))
`+fE,depthTest:!1,depthWrite:!1})),ie={time:0,mode:0,modeTarget:0,intro:0,ptr:{x:.5,y:.5,on:!1,down:!1,px:0,py:0,moved:!1},look:{x:0,y:0},brush:null,brushPrev:null,brushSpeed:0,moveDir:new ct(1,0),gust:0,ripples:[],rippleIdx:0,zoom:1,zoomT:1,aim:new ct,aimT:new ct,baseFov:47,windBase:.6},ze={s:[0,1,0,0],rain:0,snow:0,cover:0,wet:0,over:0,mixS:0,cap:[0,1,0,0],capCover:0,capT:-9},Gr=Ye(l.modeProgress===void 0?l.day.start:l.modeProgress*3,0,3);ie.mode=ie.modeTarget=Gr,ie.intro=l.intro&&!a?0:1;let C=I=>{let H=qa.length-1,q=Math.floor(Ye(I,0,H)),$=Math.min(H,q+1),Q=rf(Ye(I-q,0,1)),ne=qa[q],V=qa[$],Se=t.current.sky;p.uSkyKA.value=ne.sky,p.uSkyKB.value=V.sky,p.uSkyMix.value=Q,p.uSkyDimA.value=1,V.moon&&(p.uSkyMix.value=Math.pow(Q,1.7),p.uSkyDimA.value=1-.75*Q);let[se,xe]=p_(IT,I),[Ie,_e]=p_(DT,I),Xe=m_(se,xe),at=m_(Ie,_e),ve=tn=>{let Tt=tn.moon?[0,0,0]:tn.sunE.map(it=>it*tn.sunMul);if(tn.minSun)for(let it=0;it<3;it++)Tt[it]=Math.max(Tt[it],tn.minSun[it]);return Tt},je=ve(ne),gt=ve(V),_t=Rt(-1.2,1.6,xe),ht=[0,1,2].map(tn=>ge(je[tn],gt[tn],Q)*_t),Pt=Rt(-1,6,_e)*Rt(1.9,2.7,I),Kt=[.78,.9,1.18].map(tn=>tn*2.3*Pt),Pn=Jp(Kt)>Jp(ht);p.uSunDir.value.copy(Pn?at:Xe);let Un=Pn?Kt:ht;p.uSunCol.value.set(Un[0],Un[1],Un[2]),p.uSunDisc.value.set(Xe.x,Xe.y,Xe.z,Rt(-1.5,.5,xe)*(1-Rt(2.2,2.6,I))),p.uSunGlow.value=Ye(Jp(ht)/5.5,.25,1.4)*(Se.sunGlow/100),p.uSunSize.value=3*Se.sunSize/100,p.uMoonSize.value=Se.moonSize/100,p.uStars.value=Se.stars/100,p.uGainA.value=ne.moon?Se.nightSky/100:1,p.uGainB.value=V.moon?Se.nightSky/100:1,p.uRayAmt.value=ge(ne.rays,V.rays,Q)*Rt(-.5,3,xe)*(Se.rays/100),p.uMoonDisc.value.set(at.x,at.y,at.z,Rt(1.95,2.6,I)*Rt(-2,1,_e));for(let tn=0;tn<9;tn++)p.uSH.value[tn].set(ge(ne.sh[tn*3]*ne.shMul,V.sh[tn*3]*V.shMul,Q),ge(ne.sh[tn*3+1]*ne.shMul,V.sh[tn*3+1]*V.shMul,Q),ge(ne.sh[tn*3+2]*ne.shMul,V.sh[tn*3+2]*V.shMul,Q));p.uCloud.value=ge(ne.cloud,V.cloud,Q),p.uFog.value=ge(ne.fog,V.fog,Q)*(Se.haze/100),p.uFogTint.value.set(ge(ne.fogTint[0],V.fogTint[0],Q),ge(ne.fogTint[1],V.fogTint[1],Q),ge(ne.fogTint[2],V.fogTint[2],Q));let ei=Qn.uniforms;ei.uExposure.value=ge(ne.exposure,V.exposure,Q)*(Se.exposure/100),ei.uBloomAmt.value=ge(ne.bloom,V.bloom,Q),ei.uWarm.value=ge(ne.warm,V.warm,Q)+Se.warmth/100,ei.uSat.value=ge(ne.sat,V.sat,Q),ei.uContrast.value=ge(ne.contrast,V.contrast,Q),ei.uLift.value.set(ge(ne.lift[0],V.lift[0],Q),ge(ne.lift[1],V.lift[1],Q),ge(ne.lift[2],V.lift[2],Q)),ie.windBase=ge(ne.wind,V.wind,Q),p.uShadowStr.value=Ye(((Pn?_e:xe)-.3)/3,0,1)*(Pn?.75:1),p.uNight.value=Rt(2.45,2.95,I)},k=(I,H)=>{let q=t.current,$=[0,0,0,0];$[Math.max(0,LT.indexOf(q.season))]=1;let Q=q.weather.kind==="rain"?1:0,ne=q.weather.kind==="snow"?1:0,V=H?1:1-Math.exp(-I*1.15);for(let _e=0;_e<4;_e++)ze.s[_e]+=($[_e]-ze.s[_e])*V;let Se=H?1:1-Math.exp(-I*.75);ze.rain+=(Q-ze.rain)*Se,ze.snow+=(ne-ze.snow)*Se,ze.over=Math.min(1,ze.rain+ze.snow),ze.rain+ze.snow>.001&&(ze.mixS=ze.snow/(ze.rain+ze.snow));let se=Math.max(ze.s[3],ne*.85),xe=se>ze.cover,Ie=ze.s[3]>=se-.02;ze.cover=H?se:ze.cover+(se-ze.cover)*(1-Math.exp(-I*(xe?Ie?1.1:.09:.22))),ze.wet=H?Q:ze.wet+(Q-ze.wet)*(1-Math.exp(-I*(Q>ze.wet?.45:.07)))},K=(I,H)=>I.set(H[0],H[1],H[2]),Y=()=>{let I=t.current,H=I.grass,q=I.sc,$=ne=>{let V=[0,0,0];return ne.forEach((Se,se)=>{let xe=Vn(Se,"#405e2b");for(let Ie=0;Ie<3;Ie++)V[Ie]+=xe[Ie]*ze.s[se]}),V};K(p.uBlade.value,$([q.springBlade,H.bladeColor,q.autumnBlade,q.winterBlade])),K(p.uTip.value,$([q.springTip,H.tipColor,q.autumnTip,q.winterTip]));let Q=Ye(H.dry,0,60)/100;p.uDry.value=Ye(ze.s[0]*Math.min(Q,.03)+ze.s[1]*Q+ze.s[2]*Math.max(Q,.42)+ze.s[3]*Math.max(Q,.55),0,.92),p.uSeason.value.set(ze.s[0],ze.s[1],ze.s[2],ze.s[3]),p.uSnow.value=ze.cover,p.uWet.value=ze.wet,p.uRain.value=ze.rain*Ye(I.weather.rain/100,0,2),p.uSnowFall.value=ze.snow*Ye(I.weather.snow/100,0,2),p.uOver.value=ze.over,p.uWxMix.value=ze.mixS,p.uYellow.value=ze.s[0]*.8},te=I=>{let H=Math.floor(Ye(I,0,3)),q=Math.min(3,H+1),$=Ye(I-H,0,1),Q=ge(l_[H],l_[q],$)*(1+ze.mixS*.35*Rt(1.5,3,I)),ne=[0,1,2].map(Ie=>ge(c_[H][Ie],c_[q][Ie],$)*Q);p.uOverGain.value.set(ne[0],ne[1],ne[2]);let V=ze.over,Se=Qn.uniforms;Se.uWarm.value+=.035*ze.s[2]-.03*ze.s[3],Se.uSat.value*=1+.04*ze.s[0]-.05*ze.s[3],Se.uExposure.value*=1-.12*ze.cover;let se=p.uSH.value;if(V>.001){let Ie=ze.mixS;for(let _e=0;_e<9;_e++){let Xe=se[_e];Xe.set(ge(Xe.x,ge(Wp[_e*3],Xp[_e*3],Ie)*ne[0],V),ge(Xe.y,ge(Wp[_e*3+1],Xp[_e*3+1],Ie)*ne[1],V),ge(Xe.z,ge(Wp[_e*3+2],Xp[_e*3+2],Ie)*ne[2],V))}p.uSunCol.value.multiplyScalar(1-.9*V),p.uShadowStr.value*=1-.85*V,p.uSunDisc.value.w*=1-V,p.uMoonDisc.value.w*=1-V,p.uStars.value*=1-V,p.uRayAmt.value*=1-V,p.uCloud.value*=1-V,p.uFog.value*=1+V*ge(2.8,1.7,Ie),p.uFogTint.value.lerp(Ee(1,1,1),V),Se.uSat.value*=1-.16*V,Se.uContrast.value=ge(Se.uContrast.value,.98,V),Se.uWarm.value=ge(Se.uWarm.value,-.02,V*.6),Se.uExposure.value*=1+.32*V*(1-Ie),ie.windBase*=1+V*ge(.6,-.3,Ie)}let xe=Ie=>Math.max(0,.886227*se[0].getComponent(Ie)+1.023327*se[1].getComponent(Ie))/Math.PI;if(p.uSkyAvg.value.set(xe(0),xe(1),xe(2)),ze.cover>.001){let Ie=p.uSunDir.value,_e=p.uSunCol.value,Xe=[0,1,2].map(ve=>Math.max(0,3.141593*.282095*se[0].getComponent(ve)+2.094395*.488603*se[1].getComponent(ve))+_e.getComponent(ve)*Math.max(Ie.y,0)),at=Vn(t.current.sc.snow,Wo.snow);for(let ve=0;ve<3;ve++){let je=ze.cover*(at[ve]*.85-.08)*Xe[ve]/Math.PI;se[0].setComponent(ve,se[0].getComponent(ve)+je*1.7725),se[1].setComponent(ve,se[1].getComponent(ve)-je*1.535)}}},He=()=>{let I=t.current,H=Ye(p.uRain.value*.55,0,1),q=Ye(p.uSnowFall.value*.8,0,1);ft.rain.material.uniforms.uAmt.value=H,ft.rain.visible=H>.002,ft.snow.material.uniforms.uAmt.value=q,ft.snow.visible=q>.002;let $=St.material.uniforms,Q=Ye(I.weather.leafFall/100,0,2);$.uLeafAmt.value=Ye((ze.s[2]*.7+ze.s[1]*.025+ze.s[3]*.04)*Q,0,1),$.uPetalAmt.value=Ye(ze.s[0]*.5*Q,0,1),$.uPetalShare.value=ze.s[0],St.visible=!!h.tree&&$.uLeafAmt.value+$.uPetalAmt.value>.002;let ne=(ze.s[0]+ze.s[1]+.35*ze.s[2])*(1-ze.cover),V=Math.round(Ye(I.meadow.dandelions/100,0,2)*ne*dt.length/2);j.puffs.geometry.instanceCount=V,j.stems.geometry.instanceCount=V,j.count=V;let Se=(ze.s[0]+.3*ze.s[1]+.06*ze.s[2])*(1-ze.cover)*Ye(I.meadow.wildflowers/100,0,2)*.75,se=Math.round(ft.wild.n*Ye(Se,0,1));ft.wild.stems.geometry.instanceCount=se,ft.wild.heads.geometry.instanceCount=se,ft.wild.stems.visible=ft.wild.heads.visible=se>0},Qe=Ee(),ke=I=>{let H=t.current,q=H.placement,$=H.adv,Q=ie.time,ne=wn(sn.x,sn.z),V=rf(Ye(ie.intro,0,1)),Se=Math.min(1,I*1.8);ie.look.x+=(ie.ptr.x-.5-ie.look.x)*Se,ie.look.y+=(ie.ptr.y-.5-ie.look.y)*Se;let se=ie.look.x,xe=ie.look.y;if(h.van&&h.vtype==="car"&&H.modeProgress!==void 0){let gt=Rt(.75,2.5,ie.mode),_t=1-Rt(.65,1.48,f.aspect),ht=ge(.095,-.16,gt)+.05*(1-V)+se*.07,Pt=ge(9.3,6.5,_t)+1.1*(1-V)-.3*gt,Kt=ge(.87,-.42,_t)-gt*.24,Pn=wt.position.y+ge(.98,1.76,V)-.35*gt;f.position.set(h.vanX+Math.sin(ht)*Pt,Pn,h.vanZ+Math.cos(ht)*Pt),f.lookAt(Qe.set(h.vanX+Kt*Math.cos(ht),wt.position.y+ge(1.57,1.22,gt)+.2*(1-V)-xe*.25,h.vanZ-Kt*Math.sin(ht)))}else{let gt=ne+Ye($.camHeight,.3,6),_t=ne+.18,ht=ge(_t,gt,V),Pt=sn.x+se*.35+Math.sin(Q*.21)*.04;f.position.set(Pt,ht,sn.z);let Kt=2.2+se*2.8,Pn=-36,Un=wn(Kt,Pn)+ge(7.5,2.6,V)-xe*1.6+Math.sin(Q*.17)*.06;f.lookAt(Qe.set(Kt,Un,Pn))}f.rotateY(-$.camYaw*Math.PI/180),f.rotateX(-Ye(q.tilt,-90,90)*Math.PI/180),f.rotateZ(Math.sin(Q*.13)*.002+Ye(q.angle,-180,180)*Math.PI/180),ie.zoom+=(ie.zoomT-ie.zoom)*Math.min(1,I*4),ie.aim.lerp(ie.aimT,Math.min(1,I*4));let Ie=1-1/ie.zoom,_e=ie.baseFov*Math.PI/360;f.rotateY(-ie.aim.x*Math.atan(Math.tan(_e)*f.aspect)*Ie),f.rotateX(ie.aim.y*_e*Ie);let Xe=ie.baseFov/ie.zoom,at=-Ye(q.x,-50,50)/100*Pr,ve=-Ye(q.y,-50,50)/100*Wr,je=`${at}|${ve}|${Pr}|${Wr}`;(Math.abs(f.fov-Xe)>1e-4||je!==Ge)&&(f.fov=Xe,Ge=je,at||ve?f.setViewOffset(Pr,Wr,at,ve,Pr,Wr):f.clearViewOffset(),f.updateProjectionMatrix(),st())},Ge="",st=()=>{let I=2*Math.tan(f.fov*Math.PI/360)/M;p.uPixAng.value=Math.max(I,35e-5);for(let H of $e)H.material.uniforms.uPix.value=I},yt=(I,H)=>{let q=Ye(H,1,6),$=ie.zoom,Q=ie.aim.clone();ie.zoom=1,ie.aim.set(0,0),ke(0),f.updateMatrixWorld();let ne=I.clone().project(f);ie.zoom=$,ie.aim.copy(Q);let V=1-1/q,Se=Math.atan(Math.tan(ie.baseFov*Math.PI/360)*f.aspect),se=ie.baseFov*Math.PI/360;ie.zoomT=q,ie.aimT.set(Math.atan(ne.x*Math.tan(Se))/(Se*V),Math.atan(ne.y*Math.tan(se))/(se*V))},Ft=e.getBoundingClientRect(),Ke=!0,Dt=()=>(Ke&&(Ft=e.getBoundingClientRect(),Ke=!1),Ft),yn=(I,H)=>{let q=Dt();return new ct((I-q.left)/Math.max(1,q.width)*2-1,-((H-q.top)/Math.max(1,q.height))*2+1)},jt={o:Ee(),d:Ee()},ln=(I,H,q=.28)=>{let $=yn(I,H),Q=Ee($.x,$.y,.5);return Q.unproject(f),jt.o.copy(f.position),jt.d.copy(Q).sub(f.position).normalize(),ET(jt.o,jt.d,q)},Fn=new tc,nt=(I,H)=>{if(!h.tree)return null;Fn.setFromCamera(yn(I,H),f);let q=Je.uCanopyC.value,$=Je.uCanopyR.value,Q=Fn.ray.origin,ne=Fn.ray.direction,V=Q.clone().sub(q).divide($),Se=ne.clone().divide($),se=Se.dot(Se),xe=2*V.dot(Se),Ie=V.dot(V)-.8,_e=xe*xe-4*se*Ie;if(_e>0){let je=(-xe-Math.sqrt(_e))/(2*se);if(je>0)return Q.clone().addScaledVector(ne,je)}let Xe=Je.uTreeBase.value,at=(Xe.z-Q.z)/ne.z,ve=Q.clone().addScaledVector(ne,at);return at>0&&Math.abs(ve.x-Xe.x)<1.2&&ve.y>Xe.y&&ve.y<q.y?ve:null},mi=(I,H)=>!h.van||!wt.visible?!1:(Fn.setFromCamera(yn(I,H),f),Fn.intersectObject(wt,!1).length>0),qt=I=>{let H=dt[I];ie.time-H.blown<26||(H.blown=ie.time,j.blownAttr.array[I]=ie.time,j.blownAttr.needsUpdate=!0,Rn(H.x,H.y+H.h,H.z,26+Math.floor(Math.random()*14)))},Rr=new Set,jn=(I,H)=>{let q=window.setTimeout(()=>{Rr.delete(q),I()},H);Rr.add(q)},Xo=(I,H,q)=>{ie.ripples[ie.rippleIdx%6]={x:I,z:H,t:ie.time,a:q},ie.rippleIdx++,ie.gust=Math.min(1.6,ie.gust+.9*q),dt.forEach(($,Q)=>{if(Q>=j.count)return;let ne=Math.hypot($.x-I,$.z-H);ne<9&&Math.random()<.85-ne*.06&&jn(()=>qt(Q),ne/7.5*1e3)})},nr={slot:0,next:4},Cr=(I,H,q)=>{let $=nr.slot++%4,Q=Math.random()<.5?-Math.PI*(.62+Math.random()*.22):-Math.PI*(.16+Math.random()*.22);p.uMet.value[$].set(I,H,Q,ie.time),p.uMetB.value[$].set(26+Math.random()*22,.55+Math.random()*.6,7+Math.random()*10,q??2.5+Math.random()*6)},Gt=()=>{let I=t.current.sky.meteors/100;if(p.uNight.value<.5||I<=0){nr.next=ie.time+2;return}ie.time>nr.next&&(Cr(-55+Math.random()*120,26+Math.random()*40),Math.random()<.25&&jn(()=>Cr(-40+Math.random()*100,30+Math.random()*35),300+Math.random()*700),nr.next=ie.time+(2.5+Math.random()*6.5)/I)},qn=0,Yn=()=>qn=performance.now(),en=null,Gn=I=>{en?.id===I.pointerId&&Math.hypot(I.clientX-en.x,I.clientY-en.y)>8&&(en=null),!(I.clientX===ie.ptr.px&&I.clientY===ie.ptr.py&&ie.ptr.on)&&(ie.ptr.px=I.clientX,ie.ptr.py=I.clientY,ie.ptr.on=!0,ie.ptr.moved=!0,Ke=!0,Yn())},gr=()=>{ie.ptr.on=!1},Ka=I=>{if(I.defaultPrevented)return;Ke=!0,ie.ptr.down=!0,ie.ptr.px=I.clientX,ie.ptr.py=I.clientY,ie.ptr.on=!0,Yn();let H=t.current.act;if(en=null,mi(I.clientX,I.clientY)){I.isPrimary&&I.button===0&&(en={x:I.clientX,y:I.clientY,id:I.pointerId});return}if(nt(I.clientX,I.clientY)){if(H.zoom&&ie.zoomT<1.5){let $=Je.uTreeBase.value;yt(Ee($.x,$.y+4.2*h.treeScale,$.z),3.4)}return}if(!H.gusts)return;let q=ln(I.clientX,I.clientY);if(q)w_(q.x,q.z)&&Xo(q.x,q.z,1);else if(p.uNight.value>.5){let $=jt.d;Cr(Math.atan2($.x,-$.z)*180/Math.PI-4,Math.asin(Ye($.y,-1,1))*180/Math.PI+6,9)}},w_=(I,H)=>{let q=I-sn.x,$=H-sn.z;return Math.hypot(q,$)<80&&Math.abs(Math.atan2(q,-$))<64*Math.PI/180?!0:!!h.tree&&Math.hypot(I-h.treeX,H-h.treeZ)<9},vc=I=>{ie.ptr.down=!1;let H=en;if(en=null,!H||H.id!==I.pointerId||I.type!=="pointerup"||Math.hypot(I.clientX-H.x,I.clientY-H.y)>8)return;let q=t.current.onVehicleTap;q?q():ot.manual=!ot.manual,Yn()},jp=I=>{let H=t.current.day,q=ie.modeTarget;return ie.modeTarget=Ye(ie.modeTarget+I*.0011*(H.sensitivity/5),0,qa.length-1),Yn(),ie.modeTarget!==q},e0=I=>{if(I.ctrlKey){if(!t.current.act.zoom)return;I.preventDefault();let q=ie.zoomT;ie.zoomT=Ye(ie.zoomT*Math.exp(-I.deltaY*.0016),1,6);let $=yn(I.clientX,I.clientY);ie.zoomT>q&&ie.aimT.lerp($.clone().multiplyScalar(1/Math.max(.35,1-1/ie.zoomT)).clampScalar(-1,1),.35),ie.zoomT<=1.02&&ie.aimT.set(0,0),Yn();return}if(t.current.day.scroll!=="wheel")return;let H=I.deltaMode===1?I.deltaY*16:I.deltaMode===2?I.deltaY*400:I.deltaY;jp(H)&&I.preventDefault()},$a=null,t0=I=>{$a=I.touches.length===1?I.touches[0].clientY:null},n0=I=>{if($a===null||I.touches.length!==1||t.current.day.scroll!=="wheel")return;let H=I.touches[0].clientY;jp(($a-H)*2.2),$a=H},i0=()=>{$a=null},uf=()=>{ie.zoomT=1,ie.aimT.set(0,0),Yn()},r0=I=>{I.key==="Escape"&&ie.zoomT!==1&&uf()},hf=!0,s0=()=>{hf=!0,Ke=!0};r.addEventListener("pointermove",Gn),r.addEventListener("pointerleave",gr),r.addEventListener("pointerdown",Ka),window.addEventListener("pointerup",vc),window.addEventListener("pointercancel",vc),r.addEventListener("wheel",e0,{passive:!1}),r.addEventListener("touchstart",t0,{passive:!0}),r.addEventListener("touchmove",n0,{passive:!0}),r.addEventListener("touchend",i0),r.addEventListener("dblclick",uf),window.addEventListener("keydown",r0),window.addEventListener("scroll",s0,{passive:!0,capture:!0});let Pr=0,Wr=0,o0=1,a0=()=>{Pr=Math.max(1,r.clientWidth),Wr=Math.max(1,r.clientHeight);let I=r.getBoundingClientRect();o0=Ye(I.width/Pr,1,2),Ke=!0;let H=Math.min(window.devicePixelRatio||1,Ye(t.current.adv.pixelRatio,.75,2))*o0,q=Math.min(H,Math.sqrt(3e6/(Pr*Wr)))*c.dpr;i.setPixelRatio(1),i.setSize(Math.round(Pr*q),Math.round(Wr*q),!1),e.style.width="100%",e.style.height="100%",P=Math.round(Pr*q),M=Math.round(Wr*q),f.aspect=Pr/Wr;let $=Ye(t.current.adv.fov,20,90)*Math.PI/360;ie.baseFov=Math.atan(Math.tan($)*Math.max(1,v_/__/f.aspect))*360/Math.PI,f.fov=ie.baseFov/ie.zoom,f.updateProjectionMatrix(),U(),Qn.uniforms.uRes.value.set(P,M),st(),Yn()},qo="",l0=typeof ResizeObserver<"u"?new ResizeObserver(()=>qo=""):null;l0?.observe(r);let c0=!0,u0=typeof IntersectionObserver<"u"?new IntersectionObserver(I=>c0=I.some(H=>H.isIntersecting),{rootMargin:"64px"}):null;u0?.observe(r);let Cs=[],Qa=16.7,Ir=0,Ps=-1,Yo=0,h0=!1,f0=!1,Is=null,ja=[],T_=(I,H)=>{let q=Ps<0?16.7:I-Ps;if(Ps=I,Cs.push(q),Cs.length>40&&Cs.shift(),Cs.length<40||ie.time<3)return;let $=Cs.slice().sort((V,Se)=>V-Se)[20],Q=Math.max(16.7,Qa*H),ne=$>Math.max(22,Q*1.4);if(Is){if(I-Is.at<1500)return;Is.down&&$>Is.med*.88?(Ir--,h0=!0,_c()):!Is.down&&ne&&(Ir++,f0=!0,_c()),Is=null,Cs.length=0;return}ne&&Ir<4&&!h0?(Is={at:I,med:$,down:!0},Ir++,Yo=0,_c(),Cs.length=0):!ne&&$<Q*1.15?(Yo||(Yo=I),I-Yo>8e3&&Ir>0&&!f0&&(Is={at:I,med:$,down:!1},Ir--,Yo=0,_c(),Cs.length=0)):Yo=0},_c=()=>{c.dpr=Ir>=3?.64:Ir>=1?.8:1,c.grass=(o?.6:1)*(Ir>=4?.45:Ir>=2?.65:1),qo="",d0()},d0=()=>{let I=Ye(t.current.grass.density/100,.15,1),H=o?.6:1;for(let q of[Oe.near,Oe.mid,Oe.far,Oe.stems,Oe.patch])q.geometry.instanceCount=Math.floor(q.geometry.userData.full*(c.grass/H)*I)},xc="",p0=()=>{let I=t.current,H=JSON.stringify([I.tree.x,I.tree.z,I.tree.size,I.tree.turn,I.meadow.tree,I.vehicle.x,I.vehicle.z,I.vehicle.size,I.vehicle.turn,I.vehicle.show,I.vehicle.type,I.grass.density,I.adv.fov,I.adv.pixelRatio]);K(p.uDryC.value,Vn(I.grass.dryColor,g_.dryColor)),p.uGrassH.value=Ye(I.grass.height/100,.2,3),Je.uSway.value=Ye(I.tree.sway,0,10)/5,K(Je.uLeafTint.value,Vn(I.tree.leafTint,Kp.leafTint)),K(Je.uBarkTint.value,Vn(I.tree.barkTint,Kp.barkTint)),K(Je.uBlossom.value,Vn(I.sc.blossom,Wo.blossom)),K(Je.uAutA.value,Vn(I.sc.leafA,Wo.leafA)),K(Je.uAutB.value,Vn(I.sc.leafB,Wo.leafB)),K(Je.uAutC.value,Vn(I.sc.leafC,Wo.leafC)),K(p.uSnowCol.value,Vn(I.sc.snow,Wo.snow)),K(p.uFlowerA.value,Vn(I.meadow.flowerA,of.flowerA)),K(p.uFlowerB.value,Vn(I.meadow.flowerB,of.flowerB)),K(p.uFlowerC.value,Vn(I.meadow.flowerC,of.flowerC));let q=I.vehicle.type,$=af,[Q,ne]=q==="car"?[Vn(I.vehicle.carPaint,$.carPaint),Vn(I.vehicle.carRoof,$.carRoof)]:q==="bike"?[Vn(I.vehicle.bikePaint,$.bikePaint),Vn(I.vehicle.bikeFrame,$.bikeFrame)]:[Vn(I.vehicle.body,$.body),Vn(I.vehicle.roof,$.roof)];K(pt.uniforms.uBody.value,Q),K(pt.uniforms.uRoof.value,ne);let V=wT(I.wind.direction,51.5)*Math.PI/180;if(p.uWindDir.value.set(Math.cos(V),Math.sin(V)),W.uniforms.uSpring.value=Ye(Math.pow(2,(Ye(I.act.spring,0,10)-5)/2.5),.2,4),Xt.visible=!!I.meadow.motes,H===xc)return;let Se=xc?JSON.parse(xc):null;xc=H,h.treeX=I.tree.x,h.treeZ=I.tree.z,h.treeScale=Ye(I.tree.size,20,300)/100,h.treeTurn=I.tree.turn,h.tree=I.meadow.tree,h.vanX=I.vehicle.x,h.vanZ=I.vehicle.z,h.vanScale=Ye(I.vehicle.size,20,300)/100,h.vanTurn=I.vehicle.turn,h.van=I.vehicle.show,h.vtype=I.vehicle.type;let se=(xe,Ie)=>!Se||Se.slice(xe,Ie).some((_e,Xe)=>_e!==JSON.parse(H)[xe+Xe]);se(0,5)&&he(),se(5,11)&&yi(),se(11,12)&&d0(),se(12,14)&&(qo="")},m0=new rn,E_=Ee(),g0=Ee(),A_=-1,R_=(I,H=I)=>{let q=t.current;ie.time+=I;let $=ie.time;if(p.uTime.value=$,ie.intro=Math.min(1,ie.intro+H/(h.vtype==="car"?3.8:5.2)),typeof q.modeProgress=="number")ie.modeTarget=Ye(q.modeProgress*(qa.length-1),0,qa.length-1),ie.zoomT=h.vtype==="car"?1+Rt(.25,.85,q.modeProgress)*ge(.16,.26,Rt(.65,1.48,f.aspect)):Ye(1+q.modeProgress*.45,1,1.8);else if(q.day.scroll==="page"&&hf){hf=!1;let se=Dt(),xe=Ye(-se.top/Math.max(1,se.height*.9),0,1);ie.modeTarget=Ye(Ye(q.day.start,0,3)+xe*(3-Ye(q.day.start,0,3)),0,3)}else q.day.scroll==="off"&&(ie.modeTarget=Ye(q.day.start,0,3));a&&(ie.mode=ie.modeTarget,ie.zoom=ie.zoomT);let Q=ie.modeTarget-ie.mode;if(ie.mode+=Q*Math.min(1,H*2.6),Math.abs(Q)<1e-4&&(ie.mode=ie.modeTarget),t.current.onModeChange?.(ie.mode,ie.modeTarget),k(I,!1),C(ie.mode),Y(),te(ie.mode),He(),S(ee,Ze),ie.gust*=Math.exp(-I*.55),p.uWind.value=(ie.windBase*Rt(0,1,ie.intro*1.3)*(Ye(q.wind.strength,0,10)/5)+ie.gust*.55)*(.85+.15*Math.sin($*.21)),ke(H),f.updateMatrixWorld(),ie.ptr.on&&ie.intro>.35){let se=Dt();ie.ptr.x=(ie.ptr.px-se.left)/Math.max(1,se.width),ie.ptr.y=(ie.ptr.py-se.top)/Math.max(1,se.height);let xe=ln(ie.ptr.px,ie.ptr.py);if(xe){if(ie.brush){let Ie=xe.x-ie.brush.x,_e=xe.z-ie.brush.z,Xe=Math.hypot(Ie,_e);Xe>1e-4&&ie.moveDir.set(Ie/Xe,_e/Xe),ie.brushSpeed=ge(ie.brushSpeed,Xe/Math.max(I,.001),.3),ie.brushPrev=Xe>3?null:{x:ie.brush.x,z:ie.brush.z}}ie.brush=xe;for(let Ie=0;Ie<j.count;Ie++){let _e=dt[Ie];Math.abs(_e.x-xe.x)<.7&&Math.abs(_e.z-xe.z)<.7&&Math.hypot(_e.x-xe.x,_e.z-xe.z)<.55+xe.t*.006&&!((_e.r*7.77+.13)%1<p.uYellow.value)&&qt(Ie)}}else ie.brush=null,ie.brushPrev=null}else ie.brush=null,ie.brushPrev=null;let ne=W.uniforms;ne.uDt.value=I,ne.uBrushOn.value=ie.brush?1:0,ie.brush&&(ne.uB1.value.set(ie.brush.x,ie.brush.z),ie.brushPrev?ne.uB0.value.set(ie.brushPrev.x,ie.brushPrev.z):ne.uB0.value.copy(ne.uB1.value),ne.uMoveDir.value.copy(ie.moveDir),ne.uSpeed.value=ie.brushSpeed,ne.uBrushR.value=(.72+Math.min(.6,ie.brush.t*.014))*(Ye(q.act.brush,0,10)/5)),ie.ripples.forEach((se,xe)=>se&&ne.uRip.value[xe].set(se.x,se.z,se.t,se.a)),S(Le,ae),ne.uPrev.value=O[X].texture,X^=1,S(W,O[X]),p.uSim.value=O[X].texture,G(I,$),Gt();{let se=q.vehicle.lights,xe=h.vtype==="car"?ie.mode>=1.88:p.uNight.value>.45,Ie=se==="on"||se==="auto"&&xe,_e=!!h.van&&Ie!==ot.manual;_e!==(ot.target===1)&&(ot.target=_e?1:0,ot.t0=ie.time);let Xe=ie.time-ot.t0;h.vtype==="car"?ot.lights=a?ot.target:ge(ot.lights,ot.target,1-Math.exp(-H*8)):ot.target===1?ot.lights=Xe<.07?.85:Xe<.16?.05:Xe<.22?.7:Xe<.3?.2:Math.min(1,.2+(Xe-.3)*2.2):ot.lights=Math.max(0,ot.lights-I*3);let at=ot.lights*(Ye(q.vehicle.power,0,10)/5);pt.uniforms.uLights.value=at;let ve=Vn(q.vehicle.headColor,af.headColor),je=Vn(q.vehicle.windowColor,af.windowColor);K(p.uHeadCol.value,ve),K(p.uWinCol.value,je),p.uHead.value.set(ot.lamp.x,ot.lamp.y,ot.lamp.z,at*34*Ct.beam),p.uHead2.value.set(ot.lamp2.x,ot.lamp2.y,ot.lamp2.z,at*34*Ct.beam),xi.uniforms.uOn.value=at*1.65,En.forEach((gt,_t)=>{_n[_t].visible=at>.001&&h.van&&h.vtype==="car",gt.visible=at>.001&&!!h.van,gt.material.uniforms.uOn.value=at*Ct.beam*(.35+.65*p.uNight.value)*(1+1.6*ze.over),gt.material.uniforms.uCol.value.set(ve[0],ve[1]*.97,ve[2]*.95)}),p.uVanGlow.value.set(ot.inside.x,ot.inside.y,ot.inside.z,at*1.4*Ct.glow),p.uVanPos.value.w=h.van?(.55*Rt(-1,6,Math.asin(Ye(p.uSunDir.value.y,-1,1))*180/Math.PI)+.2)*(1-.6*ze.over):0}{let se=h.tree?Ye(Math.round(Ye(q.meadow.birds,0,Te)*(1-.6*ze.s[3])),0,Te):0;for(;ue.birds.length<Te;){let ve=Math.floor(Math.random()*1e6),je=ue.perches[ve%ue.perches.length];ue.birds.push({state:"perch",pi:ve,p:je.clone(),at:je.clone(),timer:2+Math.random()*10,yaw:Math.random()*6.28,path:null,s:0,phase:Math.random()*6})}for(;ue.swallows.length<6;)ue.swallows.push({seed:Math.random()*100,prev:Ee()});ue.birdMesh.geometry.instanceCount=se,ue.swMesh.visible=!!q.meadow.swallows&&ze.s[0]+ze.s[1]+ze.s[2]>.3,ue.sqMesh.visible=!!(q.meadow.squirrel&&h.tree);let xe=Math.max(p.uNight.value,ze.over*.9),Ie=(1-Rt(1.7,2.3,ie.mode))*(1-ze.over),_e=Ee();ue.birds.forEach((ve,je)=>{if(je>=se)return;ve.timer-=I;let gt=.15;if(_e.set(Math.sin(ve.yaw),0,Math.cos(ve.yaw)),ve.state==="perch"){if(ve.p.copy(ve.at),Math.random()<I*.6&&(ve.yaw+=(Math.random()-.5)*1.6),_e.set(Math.sin(ve.yaw),0,Math.cos(ve.yaw)),gt=.1+.05*Math.sin($*3+je),ve.timer<0&&xe<.3)if(Math.random()<.45){let _t=ue.perches.filter(ht=>ht.distanceTo(ve.at)<2.2&&ht!==ve.at);if(_t.length){ve.state="hop",ve.from=ve.at.clone();let ht=_t[Math.floor(Math.random()*_t.length)];ve.pi=ue.perches.indexOf(ht),ve.at=ht.clone(),ve.s=0}ve.timer=1+Math.random()*4}else{ve.pi=Math.floor(Math.random()*ue.perches.length);let _t=ue.perches[ve.pi].clone(),ht=Je.uCanopyC.value,Pt=ve.at,Kt=Pt.clone().sub(ht).setY(0).normalize(),Pn=Ee(-Kt.z,0,Kt.x).multiplyScalar(Math.random()<.5?-1:1),Un=14+Math.random()*18,ei=Pt.clone().addScaledVector(Kt,Un*.6).addScaledVector(Pn,Un*.5).setY(Pt.y+3+Math.random()*6),tn=Pt.clone().addScaledVector(Kt,Un).addScaledVector(Pn,-Un*.3).setY(Pt.y+1+Math.random()*5),Tt=_t.clone().sub(ht).setY(0).normalize(),it=[Pt.clone(),Pt.clone().addScaledVector(Kt,2.5).setY(Pt.y+1.2),ei,tn,_t.clone().addScaledVector(Tt,3).setY(_t.y+1.5),_t.clone()],bt=0;for(let nn=1;nn<it.length;nn++)bt+=it[nn].distanceTo(it[nn-1]);ve.path={pts:it,len:bt*1.15},ve.at=_t,ve.s=0,ve.state="fly"}}else if(ve.state==="hop"&&ve.from){ve.s+=I/.35;let _t=Math.min(1,ve.s);ve.p.lerpVectors(ve.from,ve.at,_t).y+=Math.sin(_t*Math.PI)*.25,_e.copy(ve.at).sub(ve.from).setY(0).normalize(),ve.yaw=Math.atan2(_e.x,_e.z),gt=.9*Math.sin($*40),ve.s>=1&&(ve.state="perch",ve.timer=2+Math.random()*8)}else if(ve.path){ve.s+=I*(8+2*Math.sin(je))*(xe>.3?2.5:1)/ve.path.len;let _t=Math.min(1,ve.s),ht=d_(ve.path.pts,_t),Pt=d_(ve.path.pts,Math.min(1,_t+.01));_e.copy(Pt).sub(ht),_e.lengthSq()<1e-8&&_e.set(0,0,1),ve.p.copy(ht),ve.yaw=Math.atan2(_e.x,_e.z);let Kt=Rt(.2,.6,Math.sin($*.9+je*2))*(_t>.15&&_t<.8?1:0);gt=Math.sin($*13+ve.phase)*(.95-.8*Kt)+.1,_t>=1&&(ve.state="perch",ve.timer=4+Math.random()*14)}else ve.state="perch";Re(ue.birdMesh,je,ve.p,_e.normalize(),de,gt,1.6)}),se&&Fe(ue.birdMesh);let Xe=Rt(2.2,2.7,ie.mode);ue.swallows.forEach((ve,je)=>{let gt=ve.seed,_t=Xe>.5?.55:.32,ht=$*_t+gt,Pt=Ee(2+Math.sin(ht*1.3)*14+Math.sin(ht*3.1+gt)*3,0,-18+Math.cos(ht*.9+gt)*10+Math.sin(ht*2.3)*3);Pt.y=wn(Pt.x,Pt.z)+(Xe>.5?3.5:1.6)+Math.sin(ht*2.7+gt)*(Xe>.5?1.5:.8);let Kt=Pt.clone().sub(ve.prev);ve.prev.copy(Pt),Kt.lengthSq()<1e-8&&Kt.set(1,0,0);let Pn=Ie*(1-Xe),Un=Xe>.5?Math.sin($*22+gt)*1.1:Math.sin($*16+gt)*(Math.sin(ht*4)>0?.9:.15);Re(ue.swMesh,je,Pt,Kt.normalize(),de,Un,Pn>.3?Xe>.5?.8:.75:1e-4)}),Fe(ue.swMesh);let at=ue.trunk;if(at.length>3&&ue.sqMesh.visible){ue.sq.t+=I;let ve=ue.sq.t%26/26,je=Math.max(1,at.length-1.5),gt=ue.sqFace,_t=0,ht=gt-.9,Pt="climb",Kt=0;if(ve<.3){let Mi=rf(ve/.3);_t=Mi*je,ht=gt-.9+Math.sin(Mi*5)*.8}else if(ve<.42)_t=je,ht=gt-.9+Math.sin(5)*.8,Pt="look";else if(ve<.66){let Mi=rf((ve-.42)/.24);_t=(1-Mi)*je,ht=gt-.9+Math.sin(5-Mi*4)*.8,Pt="down"}else ve<.9?(ht=gt+.5,Pt="ground",Kt=Math.sin((ve-.66)/.24*Math.PI)):(ht=gt-.9,Pt="ground");let Pn=Ye(_t,0,at.length-1.001),Un=Math.floor(Pn),ei=Pn-Un,tn=at[Un],Tt=at[Math.min(at.length-1,Un+1)],it=ge(tn.x,Tt.x,ei),bt=ge(tn.z,Tt.z,ei),nn=ge(tn.r,Tt.r,ei)+.02,At=ge(tn.y,Tt.y,ei),$t=Ee(Math.cos(ht),0,Math.sin(ht)),ir=Ee(it+$t.x*nn,At,bt+$t.z*nn),rs=Ee(0,Pt==="down"?-1:1,0).addScaledVector(Ee(-$t.z,0,$t.x),.35),Li=$t.clone();if(Pt==="ground"){let Mi=Ee(Math.cos(ht),0,Math.sin(ht));ir=Ee(it+Mi.x*(nn+Kt*2.2),wn(it,bt)+.02,bt+Mi.z*(nn+Kt*2.2)),rs=Mi.clone().multiplyScalar((ve-.66)/.24<.5?1:-1),Li=de.clone()}Pt==="look"&&rs.applyAxisAngle(Li,Math.sin($*2.2)*.5),ir.addScaledVector(Li,Pt==="look"?0:Math.abs(Math.sin($*15))*.02),Re(ue.sqMesh,0,ir,rs.normalize(),Li,0,xe>.6?1e-4:1.6),Fe(ue.sqMesh)}}{let se=p.uSunDir.value,xe=ce.center;Me.position.copy(xe).addScaledVector(se,120),Me.up.set(0,1,0),Me.lookAt(xe);let Ie=ce.radius;Me.left=-Ie,Me.right=Ie,Me.top=Ie,Me.bottom=-Ie,Me.near=120-Ie*1.6,Me.far=120+Ie*1.6+140,Me.updateProjectionMatrix(),Me.updateMatrixWorld(),p.uShadowMat.value.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse)}ze.s.reduce((se,xe,Ie)=>se+Math.abs(xe-ze.cap[Ie]),0)+Math.abs(ze.cover-ze.capCover)>.02&&ie.time-ze.capT>.25&&(me.last=-9,ze.cap=ze.s.slice(),ze.capCover=ze.cover,ze.capT=ie.time),Math.abs(ie.mode-me.last)>.03&&h.tree&&(i.setRenderTarget(be),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(we,Me),We(),me.last=ie.mode),me.mesh&&(me.mesh.visible=!!h.tree),(++A_&(Ir>=3?1:0))===0&&(i.setRenderTarget(be),i.setClearColor(16777215,1),i.clear(!0,!0,!1),h.tree&&i.render(we,Me)),m0.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).invert(),kt.uniforms.uInvVP.value.copy(m0);let Se=R;i.setRenderTarget(Se),i.setClearColor(0,1),i.clear(!0,!0,!1),i.render(Ne,f);for(let se=0;se<_.length;se++){let xe=se===0?Se:_[se-1];Ar.uniforms.uSrc.value=xe.texture,Ar.uniforms.uTexel.value.set(1/xe.width,1/xe.height),Ar.uniforms.uFirst.value=se===0?1:0,S(Ar,_[se])}for(let se=_.length-1;se>0;se--)Cn.uniforms.uSrc.value=_[se].texture,Cn.uniforms.uTexel.value.set(1/_[se].width,1/_[se].height),S(Cn,_[se-1]);{let se=E_.set(p.uSunDisc.value.x,p.uSunDisc.value.y,p.uSunDisc.value.z);f.getWorldDirection(g0);let xe=f.position.clone().addScaledVector(se,1e3).project(f),Ie=g0.dot(se),_e=Math.max(Math.abs(xe.x),Math.abs(xe.y));p.uSunUV.value.set(xe.x*.5+.5,xe.y*.5+.5,Ie>.1&&p.uRayAmt.value>.001?Rt(1.8,1,_e)*p.uSunDisc.value.w:0),p.uSunUV.value.z>0?(xn.uniforms.uSrc.value=_[0].texture,S(xn,b)):(i.setRenderTarget(b),i.setClearColor(0,1),i.clear(!0,!1,!1))}Qn.uniforms.uScene.value=Se.texture,Qn.uniforms.uBloom.value=_[0].texture,S(Qn,null),e.hasAttribute("data-ready")||e.setAttribute("data-ready","")};k(0,!0),p0(),a0(),qo=`${Pr}x${Wr}`,C(ie.mode),Y(),te(ie.mode),He(),S(ee,Ze),O.forEach(I=>S(N,I)),p.uSim.value=O[0].texture,ke(.016);{let I=[ft.rain,ft.snow,St,ft.wild.stems,ft.wild.heads,...En].filter(H=>!H.visible);I.forEach(H=>H.visible=!0),i.compile(Ne,f),I.forEach(H=>H.visible=!1),i.compile(we,Me)}let yc=0,ff=-1,df=!0,v0=null,_0=I=>{if(!df)return;yc=requestAnimationFrame(_0);let H=ff<0?16.7:I-ff;if(ff=I,ja.push(H),ja.length>9&&ja.shift(),ja.length===9&&(Qa=Math.min(Qa,Math.max(4,ja.slice().sort((V,Se)=>V-Se)[4]))),!c0||document.hidden){Ps=-1;return}let q=Math.max(1,Math.floor(16.7/Math.max(4,Qa)+.1));if(Ps>=0&&I-Ps<(q-.5)*Qa)return;let $=t.current;$!==v0&&(v0=$,p0(),Yn());let Q=`${r.clientWidth}x${r.clientHeight}`;if(Q!==qo&&(qo=Q,a0()),a&&I-qn>1500)return;let ne=Ps<0?1/60:(I-Ps)/1e3;T_(I,q),R_(Math.min(ne,a?.016:.05),Math.min(ne,.25))};yc=requestAnimationFrame(_0);let x0=I=>{I.preventDefault(),df=!1,cancelAnimationFrame(yc)},y0=()=>n();return e.addEventListener("webglcontextlost",x0),e.addEventListener("webglcontextrestored",y0),()=>{df=!1,cancelAnimationFrame(yc),Rr.forEach(I=>clearTimeout(I)),l0?.disconnect(),u0?.disconnect(),r.removeEventListener("pointermove",Gn),r.removeEventListener("pointerleave",gr),r.removeEventListener("pointerdown",Ka),window.removeEventListener("pointerup",vc),window.removeEventListener("pointercancel",vc),r.removeEventListener("wheel",e0),r.removeEventListener("touchstart",t0),r.removeEventListener("touchmove",n0),r.removeEventListener("touchend",i0),r.removeEventListener("dblclick",uf),window.removeEventListener("keydown",r0),window.removeEventListener("scroll",s0,!0),e.removeEventListener("webglcontextlost",x0),e.removeEventListener("webglcontextrestored",y0),R?.dispose(),_.forEach(I=>I.dispose()),b.dispose(),be.depthTexture?.dispose(),g.forEach(I=>I.dispose()),i.dispose()}}function Qp(r){let{background:e="#0b0d10",style:t}=r,n={meadow:{...of,...r.meadow},season:r.season||mT,weather:{...gT,...r.weather},grass:{...g_,...r.grass},sc:{...Wo,...r.seasonColors},tree:{...Kp,...r.tree},vehicle:{...af,...r.vehicle},sky:{...vT,...r.sky},placement:{..._T,...r.placement},intro:r.intro??xT,act:{...yT,...r.interaction},day:{...MT,...r.day},wind:{...bT,...r.wind},adv:{...ST,...r.advanced},modeProgress:r.modeProgress,onModeChange:r.onModeChange,onVehicleTap:r.onVehicleTap},i=(0,Vr.useRef)(null),s=(0,Vr.useRef)(null),o=(0,Vr.useRef)(n);o.current=n;let[a,l]=(0,Vr.useState)(0);return(0,Vr.useEffect)(()=>{let c=i.current,u=s.current;if(!c||!u)return;let h=TE(c,u,o,()=>l(f=>f+1));return h||r.onUnavailable?.(),h},[a]),Vr.default.createElement("div",{ref:i,style:{position:"relative",width:"100%",height:"100%",aspectRatio:`${v_} / ${__}`,overflow:"hidden",background:e,touchAction:"pan-y",...t}},Vr.default.createElement("canvas",{ref:s,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}))}rd.registerPlugin(Bt);var EE=[{eyebrow:"HITEN BORKAR \xB7 PORTFOLIO",text:"A drive at dusk",sub:"Scroll through the valley as the sun sets.",from:0,to:.23,style:"quiet"},{eyebrow:"REAL-TIME GRAPHICS",text:"Built for the browser",sub:"Three.js and WebGL render the landscape as you scroll.",from:.23,to:.48,style:"hero"},{eyebrow:"LIGHTING",text:"Dusk in the valley",sub:"Tap the car to toggle its headlights.",from:.48,to:.72,style:"accent"},{eyebrow:"HITEN BORKAR",text:"Explore my work",sub:"See my software projects, hardware prototypes, and 6G research.",from:.72,to:.96,style:"quiet"}];function AE(r,e,t){if(r<e||r>=t)return 0;let n=e===0?1:.55+(r-e)/.06,i=.55+(t-r)/.06;return Math.min(1,n,i)}var RE=({children:r,onUnavailable:e})=>{let t=navigator.hardwareConcurrency<=4||(navigator.deviceMemory??1/0)<=4,[n,i]=(0,Zt.useState)(0),[s,o]=(0,Zt.useState)(null),a=n>=.5,l=s??a,c=()=>o(g=>g===null?!a:null);(0,Zt.useEffect)(()=>o(null),[a]);let u=(0,Zt.useRef)(null),h=(0,Zt.useRef)(null),f=(0,Zt.useRef)(null),d=(0,Zt.useCallback)(()=>{if(!u.current)return;let g=u.current.getBoundingClientRect(),m=window.pageYOffset+g.bottom;document.getElementById("mainContent")?.focus({preventScroll:!0}),location.hash==="#intro"&&history.replaceState(history.state,"","#mainContent"),window.scrollTo({top:m,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})},[]);(0,Zt.useEffect)(()=>{let g=u.current,m=h.current;if(!g||!m)return;let y=Bt.create({trigger:g,start:"top top",end:"bottom bottom",scrub:.5,onUpdate:P=>{let M=P.progress;if(i(M),m.inert=M>.965,f.current&&(f.current.style.transform=`scaleX(${M})`),M>.78){let E=(M-.78)/.22;m.style.opacity=String(Math.max(0,1-E)),m.style.transform=`scale(${1-E*.06}) translateY(-${E*40}px)`,m.style.pointerEvents=E>.85?"none":"auto"}else m.style.opacity="1",m.style.transform="scale(1) translateY(0)",m.style.pointerEvents="auto"}});return()=>{y.kill()}},[]);let v=Math.min(100,Math.round(n*100)),p=(1+n*2)/3;return Zt.default.createElement("div",{className:"portfolio-intro__track-wrapper",ref:u},r,Zt.default.createElement("div",{className:"portfolio-intro__pinned-stage",ref:h},Zt.default.createElement("button",{type:"button",className:"portfolio-intro__skip",onClick:d,"aria-label":"Skip to portfolio content"},"Skip intro \u2193"),Zt.default.createElement("div",{className:"portfolio-intro__canvas-wrap"},Zt.default.createElement(Qp,{season:"summer",background:"transparent",onUnavailable:e,advanced:t?{detail:55,pixelRatio:.9}:void 0,meadow:{birds:18,swallows:!0,wildflowers:135,dandelions:120,motes:!0,squirrel:!0},grass:{height:86,density:108},sky:{sunGlow:105,rays:74,haze:55,stars:135,nightSky:120,moonSize:115,meteors:130},tree:{sway:7},wind:{strength:6},vehicle:{type:"car",carPaint:"#d6221c",carRoof:"#0e1116",x:-1.35,z:-5.2,size:112,turn:-10,headColor:"#f2f7ff",power:8,lights:l?"on":"off"},onVehicleTap:c,day:{scroll:"off"},modeProgress:p,style:{position:"absolute",inset:0,width:"100%",height:"100%",aspectRatio:"unset"}}),Zt.default.createElement("div",{className:"portfolio-intro__vignette","aria-hidden":"true"})),Zt.default.createElement("div",{className:"portfolio-intro__narrative","aria-hidden":"true"},EE.map((g,m)=>{let y=AE(n,g.from,g.to);return y<.01?null:Zt.default.createElement("div",{key:m,className:`portfolio-intro__narrative-line portfolio-intro__narrative--${g.style||"quiet"}`,style:{opacity:y,transform:`translateY(${(1-y)*14}px)`}},Zt.default.createElement("span",{className:"portfolio-intro__narrative-eyebrow"},g.eyebrow),Zt.default.createElement("span",{className:"portfolio-intro__narrative-main"},g.text),g.sub&&Zt.default.createElement("span",{className:"portfolio-intro__narrative-sub"},g.sub))})),Zt.default.createElement("div",{className:"portfolio-intro__hud-minimal",style:{opacity:n>.84?Math.max(0,1-(n-.84)/.14):1}},Zt.default.createElement("div",{className:"portfolio-intro__hud-row"},Zt.default.createElement("span",{className:"portfolio-intro__hud-text"},n>=.72?"Opening portfolio":"Scroll to explore"),Zt.default.createElement("span",{className:"portfolio-intro__hud-percent"},v,"%")),Zt.default.createElement("div",{className:"portfolio-intro__track","aria-hidden":"true"},Zt.default.createElement("div",{ref:f,className:"portfolio-intro__fill"})),Zt.default.createElement("button",{type:"button",className:"portfolio-intro__lights","aria-pressed":l,onClick:c},Zt.default.createElement("svg",{"aria-hidden":"true",width:"22",height:"18",viewBox:"0 0 24 20",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round"},Zt.default.createElement("path",{d:"M12 3Q22 3 22 10T12 17Q8 10 12 3ZM2 5h5M1 10h6M2 15h5"})),"Headlights",Zt.default.createElement("span",{"aria-hidden":"true"},l?"On":"Off")))))},y_=RE;function M_(){let r=document.getElementById("portfolioIntroMount");if(r||(r=document.createElement("div"),r.id="portfolioIntroMount",document.body.prepend(r)),!r.dataset.mounted){r.dataset.mounted="true";let e=(0,S_.createRoot)(r),t=()=>{e.render(null),r.dispatchEvent(new Event("intro-unavailable"))};e.render(b_.default.createElement(y_,{onUnavailable:t}))}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",M_):M_();})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
