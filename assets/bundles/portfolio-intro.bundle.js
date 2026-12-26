(()=>{var Cv=Object.create;var v0=Object.defineProperty;var Pv=Object.getOwnPropertyDescriptor;var Iv=Object.getOwnPropertyNames;var Dv=Object.getPrototypeOf,Lv=Object.prototype.hasOwnProperty;var x0=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Nv=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Iv(e))!Lv.call(r,i)&&i!==t&&v0(r,i,{get:()=>e[i],enumerable:!(n=Pv(e,i))||n.enumerable});return r};var Sc=(r,e,t)=>(t=r!=null?Cv(Dv(r)):{},Nv(e||!r||!r.__esModule?v0(t,"default",{value:r,enumerable:!0}):t,r));var wc=x0((EE,y0)=>{y0.exports=window.portfolioRuntime.react});var b0=x0((AE,M0)=>{M0.exports=window.portfolioRuntime["react-dom/client"]});var xv=Sc(wc()),yv=Sc(b0());var rn=Sc(wc());function is(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function I0(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var Qi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},il={duration:.5,overwrite:!1,delay:0},Rf,pi,An,vr=1e8,hn=1/vr,yf=Math.PI*2,Fv=yf/4,Uv=0,D0=Math.sqrt,Ov=Math.cos,Bv=Math.sin,ei=function(e){return typeof e=="string"},Fn=function(e){return typeof e=="function"},ss=function(e){return typeof e=="number"},Uc=function(e){return typeof e>"u"},Xr=function(e){return typeof e=="object"},$i=function(e){return e!==!1},Cf=function(){return typeof window<"u"},Tc=function(e){return Fn(e)||ei(e)},L0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},yi=Array.isArray,zv=/random\([^)]+\)/g,kv=/,\s*/g,S0=/(?:-?\.?\d|\.)+/gi,Pf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ao=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,df=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,If=/[+-]=-?[.\d]+/,Hv=/[^,'"\[\]\s]+/gi,Vv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ln,Gr,Mf,Df,rr={},Cc={},N0,F0=function(e){return(Cc=Yo(e,rr))&&Mi},Oc=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},rl=function(e,t){return!t&&console.warn(e)},U0=function(e,t){return e&&(rr[e]=t)&&Cc&&(Cc[e]=t)||rr},sl=function(){return 0},Gv={suppressEvents:!0,isStart:!0,kill:!1},Ec={suppressEvents:!0,kill:!1},Wv={suppressEvents:!0},Lf={},Is=[],bf={},O0,Ji={},pf={},w0=30,Ac=[],Nf="",Ff=function(e){var t=e[0],n,i;if(Xr(t)||Fn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Ac.length;i--&&!Ac[i].targetTest(t););n=Ac[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new zf(e[i],n)))||e.splice(i,1);return e},Ds=function(e){return e._gsap||Ff(xr(e))[0]._gsap},Uf=function(e,t,n){return(n=e[t])&&Fn(n)?e[t]():Uc(n)&&e.getAttribute&&e.getAttribute(t)||n},Di=function(e,t){return(e=e.split(",")).forEach(t)||e},Un=function(e){return Math.round(e*1e5)/1e5||0},Dn=function(e){return Math.round(e*1e7)/1e7||0},lo=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Xv=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Pc=function(){var e=Is.length,t=Is.slice(0),n,i;for(bf={},Is.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Of=function(e){return!!(e._initted||e._startAt||e.add)},B0=function(e,t,n,i){Is.length&&!pi&&Pc(),e.render(t,n,i||!!(pi&&t<0&&Of(e))),Is.length&&!pi&&Pc()},z0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Hv).length<2?t:ei(e)?e.trim():e},k0=function(e){return e},sr=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},qv=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Yo=function(e,t){for(var n in t)e[n]=t[n];return e},T0=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Xr(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Ic=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},el=function(e){var t=e.parent||Ln,n=e.keyframes?qv(yi(e.keyframes)):sr;if($i(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Yv=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},H0=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Bc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Ls=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ro=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Zv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Sf=function(e,t,n,i){return e._startAt&&(pi?e._startAt.revert(Ec):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Jv=function r(e){return!e||e._ts&&r(e.parent)},E0=function(e){return e._repeat?Zo(e._tTime,e=e.duration()+e._rDelay)*e:0},Zo=function(e,t){var n=Math.floor(e=Dn(e/t));return e&&n===e?n-1:n},Dc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},zc=function(e){return e._end=Dn(e._start+(e._tDur/Math.abs(e._ts||e._rts||hn)||0))},kc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Dn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),zc(e),n._dirty||ro(n,e)),e},V0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Dc(e.rawTime(),t),(!t._dur||cl(0,t.totalDuration(),n)-t._tTime>hn)&&t.render(n,!0)),ro(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-hn}},Wr=function(e,t,n,i){return t.parent&&Ls(t),t._start=Dn((ss(n)?n:!n&&Lc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ln?_r(e,n,t):e._time)+t._delay),t._end=Dn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),H0(e,t,"_first","_last",e._sort?"_start":0),Lc(t)||(e._recent=t),i||V0(e,t),e._ts<0&&kc(e,e._tTime),e},G0=function(e,t){return(rr.ScrollTrigger||Oc("scrollTrigger",t))&&rr.ScrollTrigger.create(t,e)},W0=function(e,t,n,i,s){if(Vf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!pi&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&O0!==Ki.frame)return Is.push(e),e._lazy=[s,i],1},Kv=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Lc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},$v=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&Kv(e)&&!(!e._initted&&Lc(e))||(e._ts<0||e._dp._ts<0)&&!Lc(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=cl(0,e._tDur,t),u=Zo(l,a),e._yoyo&&u&1&&(o=1-o),u!==Zo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||pi||i||e._zTime===hn||!t&&e._zTime){if(!e._initted&&W0(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?hn:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Sf(e,t,n,!0),e._onUpdate&&!n&&ir(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ir(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Ls(e,1),!n&&!pi&&(ir(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Qv=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Jo=function(e,t,n,i){var s=e._repeat,o=Dn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Dn(o*(s+1)+e._rDelay*s):o,a>0&&!i&&kc(e,e._tTime=e._tDur*a),e.parent&&zc(e),n||ro(e.parent,e),e},A0=function(e){return e instanceof xi?ro(e):Jo(e,e._dur)},jv={_start:0,endTime:sl,totalDuration:sl},_r=function r(e,t,n){var i=e.labels,s=e._recent||jv,o=e.duration()>=vr?s.endTime(!1):e._dur,a,l,c;return ei(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(yi(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},tl=function(e,t,n){var i=ss(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=$i(l.vars.inherit)&&l.parent;o.immediateRender=$i(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Hn(t[0],o,t[s+1])},Ns=function(e,t){return e||e===0?t(e):t},cl=function(e,t,n){return n<e?e:n>t?t:n},mi=function(e,t){return!ei(e)||!(t=Vv.exec(e))?"":t[1]},ex=function(e,t,n){return Ns(n,function(i){return cl(e,t,i)})},wf=[].slice,X0=function(e,t){return e&&Xr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Xr(e[0]))&&!e.nodeType&&e!==Gr},tx=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return ei(i)&&!t||X0(i,1)?(s=n).push.apply(s,xr(i)):n.push(i)})||n},xr=function(e,t,n){return An&&!t&&An.selector?An.selector(e):ei(e)&&!n&&(Mf||!Ko())?wf.call((t||Df).querySelectorAll(e),0):yi(e)?tx(e,n):X0(e)?wf.call(e,0):e?[e]:[]},Tf=function(e){return e=xr(e)[0]||rl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return xr(t,n.querySelectorAll?n:n===e?rl("Invalid scope")||Df.createElement("div"):e)}},q0=function(e){return e.sort(function(){return .5-Math.random()})},Y0=function(e){if(Fn(e))return e;var t=Xr(e)?e:{each:e},n=so(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return ei(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(f,d,_){var p=(_||t).length,g=o[p],m,y,R,b,T,E,v,S,M;if(!g){if(M=t.grid==="auto"?0:(t.grid||[1,vr])[1],!M){for(v=-vr;v<(v=_[M++].getBoundingClientRect().left)&&M<p;);M<p&&M--}for(g=o[p]=[],m=l?Math.min(M,p)*u-.5:i%M,y=M===vr?0:l?p*h/M-.5:i/M|0,v=0,S=vr,E=0;E<p;E++)R=E%M-m,b=y-(E/M|0),g[E]=T=c?Math.abs(c==="y"?b:R):D0(R*R+b*b),T>v&&(v=T),T<S&&(S=T);i==="random"&&q0(g),g.max=v-S,g.min=S,g.v=p=(parseFloat(t.amount)||parseFloat(t.each)*(M>p?p-1:c?c==="y"?p/M:M:Math.max(M,p/M))||0)*(i==="edges"?-1:1),g.b=p<0?s-p:s,g.u=mi(t.amount||t.each)||0,n=n&&p<0?px(n):n}return p=(g[f]-g.min)/g.max||0,Dn(g.b+(n?n(p):p)*g.v)+g.u}},Ef=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Dn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ss(n)?0:mi(n))}},Z0=function(e,t){var n=yi(e),i,s;return!n&&Xr(e)&&(i=n=e.radius||vr,e.values?(e=xr(e.values),(s=!ss(e[0]))&&(i*=i)):e=Ef(e.increment)),Ns(t,n?Fn(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=vr,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-a,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-a),f<c&&(c=f,u=h);return u=!i||c<=i?e[u]:o,s||u===o||ss(o)?u:u+mi(o)}:Ef(e))},J0=function(e,t,n,i){return Ns(yi(e)?!t:n===!0?!!(n=0):!i,function(){return yi(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},nx=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},ix=function(e,t){return function(n){return e(parseFloat(n))+(t||mi(n))}},rx=function(e,t,n){return $0(e,t,0,1,n)},K0=function(e,t,n){return Ns(n,function(i){return e[~~t(i)]})},sx=function r(e,t,n){var i=t-e;return yi(e)?K0(e,r(0,e.length),t):Ns(n,function(s){return(i+(s-e)%i)%i+e})},ox=function r(e,t,n){var i=t-e,s=i*2;return yi(e)?K0(e,r(0,e.length-1),t):Ns(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},$o=function(e){return e.replace(zv,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(kv);return J0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},$0=function(e,t,n,i,s){var o=t-e,a=i-n;return Ns(s,function(l){return n+((l-e)/o*a||0)})},ax=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=ei(e),a={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(yi(e)&&!yi(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(_){_*=h;var p=Math.min(f,~~_);return u[p](_-p)},n=t}else i||(e=Yo(yi(e)?[]:{},e));if(!u){for(l in t)kf.call(a,e,l,"get",t[l]);s=function(_){return Xf(_,a)||(o?e.p:e)}}}return Ns(n,s)},R0=function(e,t,n){var i=e.labels,s=vr,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},ir=function(e,t,n){var i=e.vars,s=i[t],o=An,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Is.length&&Pc(),a&&(An=a),u=l?s.apply(c,l):s.call(c),An=o,u},Qa=function(e){return Ls(e),e.scrollTrigger&&e.scrollTrigger.kill(!!pi),e.progress()<1&&ir(e,"onInterrupt"),e},qo,Q0=[],j0=function(e){if(e)if(e=!e.name&&e.default||e,Cf()||e.headless){var t=e.name,n=Fn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:sl,render:Xf,add:kf,kill:wx,modifier:Sx,rawVars:0},o={targetTest:0,get:0,getSetter:Hc,aliases:{},register:0};if(Ko(),e!==i){if(Ji[t])return;sr(i,sr(Ic(e,s),o)),Yo(i.prototype,Yo(s,Ic(e,o))),Ji[i.prop=t]=i,e.targetTest&&(Ac.push(i),Lf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}U0(t,i),e.register&&e.register(Mi,i,Li)}else Q0.push(e)},fn=255,ja={aqua:[0,fn,fn],lime:[0,fn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,fn],navy:[0,0,128],white:[fn,fn,fn],olive:[128,128,0],yellow:[fn,fn,0],orange:[fn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[fn,0,0],pink:[fn,192,203],cyan:[0,fn,fn],transparent:[fn,fn,fn,0]},mf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*fn+.5|0},em=function(e,t,n){var i=e?ss(e)?[e>>16,e>>8&fn,e&fn]:0:ja.black,s,o,a,l,c,u,h,f,d,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ja[e])i=ja[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&fn,i&fn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&fn,e&fn]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(S0),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=mf(l+1/3,s,o),i[1]=mf(l,s,o),i[2]=mf(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Pf),n&&i.length<4&&(i[3]=1),i}else i=e.match(S0)||ja.transparent;i=i.map(Number)}return t&&!_&&(s=i[0]/fn,o=i[1]/fn,a=i[2]/fn,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},tm=function(e){var t=[],n=[],i=-1;return e.split(rs).forEach(function(s){var o=s.match(ao)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},C0=function(e,t,n){var i="",s=(e+i).match(rs),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=em(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=tm(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(rs,"1").split(ao),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(rs),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},rs=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ja)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),lx=/hsl[a]?\(/,Bf=function(e){var t=e.join(" "),n;if(rs.lastIndex=0,rs.test(t))return n=lx.test(t),e[1]=C0(e[1],n),e[0]=C0(e[0],n,tm(e[1])),!0},ol,Ki=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,f,d,_=function p(g){var m=r()-i,y=g===!0,R,b,T,E;if((m>e||m<0)&&(n+=m-t),i+=m,T=i-n,R=T-o,(R>0||y)&&(E=++h.frame,f=T-h.time*1e3,h.time=T=T/1e3,o+=R+(R>=s?0:s-R),b=1),y||(l=c(p)),b)for(d=0;d<a.length;d++)a[d](T,f,E,g)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(g){return f/(1e3/(g||60))},wake:function(){N0&&(!Mf&&Cf()&&(Gr=Mf=window,Df=Gr.document||{},rr.gsap=Mi,(Gr.gsapVersions||(Gr.gsapVersions=[])).push(Mi.version),F0(Cc||Gr.GreenSockGlobals||!Gr.gsap&&Gr||{}),Q0.forEach(j0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(g){return setTimeout(g,o-h.time*1e3+1|0)},ol=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ol=0,c=sl},lagSmoothing:function(g,m){e=g||1/0,t=Math.min(m||33,e)},fps:function(g){s=1e3/(g||240),o=h.time*1e3+s},add:function(g,m,y){var R=m?function(b,T,E,v){g(b,T,E,v),h.remove(R)}:g;return h.remove(g),a[y?"unshift":"push"](R),Ko(),R},remove:function(g,m){~(m=a.indexOf(g))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},h})(),Ko=function(){return!ol&&Ki.wake()},Gt={},cx=/^[\d.\-M][\d.\-,\s]/,ux=/["']/g,hx=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(ux,"").trim():+c,i=l.substr(a+1).trim();return t},fx=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},dx=function(e){var t=(e+"").split("("),n=Gt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[hx(t[1])]:fx(e).split(",").map(z0)):Gt._CE&&cx.test(e)?Gt._CE("",e):n},px=function(e){return function(t){return 1-e(1-t)}},so=function(e,t){return e&&(Fn(e)?e:Gt[e]||dx(e))||t},co=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Di(e,function(a){Gt[a]=rr[a]=s,Gt[o=a.toLowerCase()]=n;for(var l in s)Gt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Gt[a+"."+l]=s[l]}),s},nm=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},gf=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/yf*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*Bv((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:nm(a);return s=yf/s,l.config=function(c,u){return r(e,c,u)},l},_f=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:nm(n);return i.config=function(s){return r(e,s)},i};Di("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;co(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Gt.Linear.easeNone=Gt.none=Gt.Linear.easeIn;co("Elastic",gf("in"),gf("out"),gf());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};co("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);co("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});co("Circ",function(r){return-(D0(1-r*r)-1)});co("Sine",function(r){return r===1?1:-Ov(r*Fv)+1});co("Back",_f("in"),_f("out"),_f());Gt.SteppedEase=Gt.steps=rr.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-hn;return function(a){return((i*cl(0,o,a)|0)+s)*n}}};il.ease=Gt["quad.out"];Di("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Nf+=r+","+r+"Params,"});var zf=function(e,t){this.id=Uv++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Uf,this.set=t?t.getSetter:Hc},al=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Jo(this,+t.duration,1,1),this.data=t.data,An&&(this._ctx=An,An.data.push(this)),ol||Ki.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Jo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ko(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(kc(this,n),!s._dp||s.parent||V0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Wr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===hn||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),B0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+E0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+E0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Zo(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-hn?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Dc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-hn?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(cl(-Math.abs(this._delay),a,s),i!==!1),zc(this),Zv(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ko(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==hn,o;if(s)for(this._tTime-=hn,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+hn){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Dn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Wr(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+($i(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Dc(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Wv);var i=pi;return pi=n,Of(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),pi=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,A0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,A0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(_r(this,n),$i(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,$i(i)),this._dur||(this._zTime=-hn),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-hn:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-hn,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-hn)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Fn(n)?n:k0,l=function(){var u=i.then;i.then=null,s&&s(),Fn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Qa(this)},r})();sr(al.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-hn,_prom:0,_ps:!1,_rts:1});var xi=(function(r){I0(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=$i(n.sortChildren),Ln&&Wr(n.parent||Ln,is(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&G0(is(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return tl(0,arguments,this),this},t.from=function(i,s,o){return tl(1,arguments,this),this},t.fromTo=function(i,s,o,a){return tl(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,el(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Hn(i,s,_r(this,o),1),this},t.call=function(i,s,o){return Wr(this,Hn.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Hn(i,o,_r(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,el(o).immediateRender=$i(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,el(a).immediateRender=$i(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Dn(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,_,p,g,m,y,R,b,T,E,v;if(this!==Ln&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,b=this._start,R=this._ts,m=!R,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,o);if(f=Dn(u%g),u===l?(p=this._repeat,f=c):(T=Dn(u/g),p=~~T,p&&p===T&&(f=c,p--),f>c&&(f=c)),T=Zo(this._tTime,g),!a&&this._tTime&&T!==p&&this._tTime-T*g-this._dur<=0&&(T=p),E&&p&1&&(f=c-f,v=1),p!==T&&!this._lock){var S=E&&T&1,M=S===(E&&p&1);if(p<T&&(S=!S),a=S?0:u%c?c:u,this._lock=1,this.render(a||(v?0:Dn(p*g)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ir(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,T=p),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=S?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Qv(this,Dn(a),Dn(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!!R,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!T&&(ir(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(_=d._next,(d._act||f>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!m){y=0,_&&(u+=this._zTime=-hn);break}}d=_}else{d=this._last;for(var x=i<0?i:f;d;){if(_=d._prev,(d._act||x<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(x-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(x-d._start)*d._ts,s,o||pi&&Of(d)),f!==this._time||!this._ts&&!m){y=0,_&&(u+=this._zTime=x?-hn:hn);break}}d=_}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-hn)._zTime=f>=a?1:-1,this._ts))return this._start=b,zc(this),this.render(i,s,o);this._onUpdate&&!s&&ir(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(b===this._start||Math.abs(R)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Ls(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(ir(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(ss(s)||(s=_r(this,s,i)),!(i instanceof al)){if(yi(i))return i.forEach(function(a){return o.add(a,s)}),this;if(ei(i))return this.addLabel(i,s);if(Fn(i))i=Hn.delayedCall(0,i);else return this}return this!==i?Wr(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-vr);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Hn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return ei(i)?this.removeLabel(i):Fn(i)?this.killTweensOf(i):(i.parent===this&&Bc(this,i),i===this._recent&&(this._recent=this._last),ro(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Dn(Ki.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=_r(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=Hn.delayedCall(0,s||sl,o);return a.data="isPause",this._hasPause=1,Wr(this,a,_r(this,i))},t.removePause=function(i){var s=this._first;for(i=_r(this,i);s;)s._start===i&&s.data==="isPause"&&Ls(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Ps!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=xr(i),l=this._first,c=ss(s),u;l;)l instanceof Hn?Xv(l._targets,a)&&(c?(!Ps||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=_r(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,_=Hn.to(o,sr({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||hn,onStart:function(){if(o.pause(),!d){var g=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==g&&Jo(_,g,0,1).render(_._time,!0,!0),d=1}u&&u.apply(_,h||[])}},s));return f?_.render(0):_},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,sr({startAt:{time:_r(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),R0(this,_r(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),R0(this,_r(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+hn)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Dn(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return ro(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ro(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=vr,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Wr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=Dn(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Jo(o,o===Ln&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Ln._ts&&(B0(Ln,Dc(i,Ln)),O0=Ki.frame),Ki.frame>=w0){w0+=Qi.autoSleep||120;var s=Ln._first;if((!s||!s._ts)&&Qi.autoSleep&&Ki._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Ki.sleep()}}},e})(al);sr(xi.prototype,{_lock:0,_hasPause:0,_forcing:0});var mx=function(e,t,n,i,s,o,a){var l=new Li(this._pt,e,t,0,1,Wf,null,s),c=0,u=0,h,f,d,_,p,g,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=$o(i)),o&&(y=[n,i],o(y,e,t),n=y[0],i=y[1]),f=n.match(df)||[];h=df.exec(i);)_=h[0],p=i.substring(c,h.index),d?d=(d+1)%5:p.substr(-5)==="rgba("&&(d=1),_!==f[u++]&&(g=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:p||u===1?p:",",s:g,c:_.charAt(1)==="="?lo(g,_)-g:parseFloat(_)-g,m:d&&d<4?Math.round:0},c=df.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(If.test(i)||m)&&(l.e=0),this._pt=l,l},kf=function(e,t,n,i,s,o,a,l,c,u){Fn(i)&&(i=i(s||0,e,o));var h=e[t],f=n!=="get"?n:Fn(h)?c?e[t.indexOf("set")||!Fn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=Fn(h)?c?yx:rm:Gf,_;if(ei(i)&&(~i.indexOf("random(")&&(i=$o(i)),i.charAt(1)==="="&&(_=lo(f,i)+(mi(f)||0),(_||_===0)&&(i=_))),!u||f!==i||Af)return!isNaN(f*i)&&i!==""?(_=new Li(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?bx:sm,0,d),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&Oc(t,i),mx.call(this,e,t,f,i,d,l||Qi.stringFilter,c))},gx=function(e,t,n,i,s){if(Fn(e)&&(e=nl(e,s,t,n,i)),!Xr(e)||e.style&&e.nodeType||yi(e)||L0(e))return ei(e)?nl(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=nl(e[a],s,t,n,i);return o},Hf=function(e,t,n,i,s,o){var a,l,c,u;if(Ji[e]&&(a=new Ji[e]).init(s,a.rawVars?t[e]:gx(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Li(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==qo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Ps,Af,Vf=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,_=e._dur,p=e._startAt,g=e._targets,m=e.parent,y=m&&m.data==="nested"?m.vars.targets:g,R=e._overwrite==="auto"&&!Rf,b=e.timeline,T=i.easeReverse||h,E,v,S,M,x,I,P,F,C,U,z,B,ee;if(b&&(!f||!s)&&(s="none"),e._ease=so(s,il.ease),e._rEase=T&&(so(T)||e._ease),e._from=!b&&!!i.runBackwards,e._from&&(e.ratio=1),!b||f&&!i.stagger){if(F=g[0]?Ds(g[0]).harness:0,B=F&&i[F.prop],E=Ic(i,Lf),p&&(p._zTime<0&&p.progress(1),t<0&&u&&a&&!d?p.render(-1,!0):p.revert(u&&_?Ec:Gv),p._lazy=0),o){if(Ls(e._startAt=Hn.set(g,sr({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!p&&$i(l),startAt:null,delay:0,onUpdate:c&&function(){return ir(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(pi||!a&&!d)&&e._startAt.revert(Ec),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!p){if(t&&(a=!1),S=sr({overwrite:!1,data:"isFromStart",lazy:a&&!p&&$i(l),immediateRender:a,stagger:0,parent:m},E),B&&(S[F.prop]=B),Ls(e._startAt=Hn.set(g,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(pi?e._startAt.revert(Ec):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,hn,hn);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&$i(l)||l&&!_,v=0;v<g.length;v++){if(x=g[v],P=x._gsap||Ff(g)[v]._gsap,e._ptLookup[v]=U={},bf[P.id]&&Is.length&&Pc(),z=y===g?v:y.indexOf(x),F&&(C=new F).init(x,B||E,e,z,y)!==!1&&(e._pt=M=new Li(e._pt,x,C.name,0,1,C.render,C,0,C.priority),C._props.forEach(function(W){U[W]=M}),C.priority&&(I=1)),!F||B)for(S in E)Ji[S]&&(C=Hf(S,E,e,z,x,y))?C.priority&&(I=1):U[S]=M=kf.call(e,x,S,"get",E[S],z,y,0,i.stringFilter);e._op&&e._op[v]&&e.kill(x,e._op[v]),R&&e._pt&&(Ps=e,Ln.killTweensOf(x,U,e.globalTime(t)),ee=!e.parent,Ps=0),e._pt&&l&&(bf[P.id]=1)}I&&qf(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!ee,f&&t<=0&&b.render(vr,!0,!0)},_x=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Af=1,e.vars[t]="+=0",Vf(e,a),Af=0,l?rl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Un(n)+mi(h.e)),h.b&&(h.b=u.s+mi(h.b))},vx=function(e,t){var n=e[0]?Ds(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=Yo({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},xx=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(yi(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},nl=function(e,t,n,i,s){return Fn(e)?e.call(t,n,i,s):ei(e)&&~e.indexOf("random(")?$o(e):e},Nc=Nf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",im={};Di(Nc+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return im[r]=1});Nc=Nc.split(",");var Hn=(function(r){I0(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:el(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,_=l.keyframes,p=l.defaults,g=l.scrollTrigger,m=i.parent||Ln,y=(yi(n)||L0(n)?ss(n[0]):"length"in i)?[n]:xr(n),R,b,T,E,v,S,M,x;if(a._targets=y.length?Ff(y):rl("GSAP target "+n+" not found. https://gsap.com",!Qi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,_||f||Tc(c)||Tc(u)){i=a.vars;var I=i.easeReverse||i.yoyoEase;if(R=a.timeline=new xi({data:"nested",defaults:p||{},targets:m&&m.data==="nested"?m.vars.targets:y}),R.kill(),R.parent=R._dp=is(a),R._start=0,f||Tc(c)||Tc(u)){if(E=y.length,M=f&&Y0(f),Xr(f))for(v in f)~Nc.indexOf(v)&&(x||(x={}),x[v]=f[v]);for(b=0;b<E;b++)T=Ic(i,im),T.stagger=0,I&&(T.easeReverse=I),x&&Yo(T,x),S=y[b],T.duration=+nl(c,is(a),b,S,y),T.delay=(+nl(u,is(a),b,S,y)||0)-a._delay,!f&&E===1&&T.delay&&(a._delay=u=T.delay,a._start+=u,T.delay=0),R.to(S,T,M?M(b,S,y):0),R._ease=Gt.none;R.duration()?c=u=0:a.timeline=0}else if(_){el(sr(R.vars.defaults,{ease:"none"})),R._ease=so(_.ease||i.ease||"none");var P=0,F,C,U;if(yi(_))_.forEach(function(z){return R.to(y,z,">")}),R.duration();else{T={};for(v in _)v==="ease"||v==="easeEach"||xx(v,_[v],T,_.easeEach);for(v in T)for(F=T[v].sort(function(z,B){return z.t-B.t}),P=0,b=0;b<F.length;b++)C=F[b],U={ease:C.e,duration:(C.t-(b?F[b-1].t:0))/100*c},U[v]=C.v,R.to(y,U,P),P+=U.duration;R.duration()<c&&R.to({},{duration:c-R.duration()})}}c||a.duration(c=R.duration())}else a.timeline=0;return d===!0&&!Rf&&(Ps=is(a),Ln.killTweensOf(y),Ps=0),Wr(m,is(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!_&&a._start===Dn(m._time)&&$i(h)&&Jv(is(a))&&m.data!=="nested")&&(a._tTime=-hn,a.render(Math.max(0,-u)||0)),g&&G0(is(a),g),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-hn&&!u?l:i<hn?0:i,f,d,_,p,g,m,y,R;if(!c)$v(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,R=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(p*100+i,s,o);if(f=Dn(h%p),h===l?(_=this._repeat,f=c):(g=Dn(h/p),_=~~g,_&&_===g?(f=c,_--):f>c&&(f=c)),m=this._yoyo&&_&1,m&&(f=c-f),g=Zo(this._tTime,p),f===a&&!o&&this._initted&&_===g)return this._tTime=h,this;_!==g&&this.vars.repeatRefresh&&!m&&!this._lock&&f!==p&&this._initted&&(this._lock=o=1,this.render(Dn(p*_),!0).invalidate()._lock=0)}if(!this._initted){if(W0(this,u?i:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==g))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var b=f<a;if(b!==this._inv){var T=b?a:c-a;this._inv=b,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=T?(b?-1:1)/T:0,this._invScale=b?-this.ratio:1-this.ratio,this._invEase=b?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!g&&(ir(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;R&&R.render(i<0?i:R._dur*R._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Sf(this,i,s,o),ir(this,"onUpdate")),this._repeat&&_!==g&&this.vars.onRepeat&&!s&&this.parent&&ir(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Sf(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Ls(this,1),!s&&!(u&&!a)&&(h||a||m)&&(ir(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){ol||Ki.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Vf(this,c),u=this._ease(c/this._dur),_x(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(kc(this,0),this.parent||H0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Qa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!pi),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Ps&&Ps.vars.overwrite!==!0)._first||Qa(this),this.parent&&o!==this.timeline.totalDuration()&&Jo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?xr(i):a,c=this._ptLookup,u=this._pt,h,f,d,_,p,g,m;if((!s||s==="all")&&Yv(a,l))return s==="all"&&(this._pt=0),Qa(this);for(h=this._op=this._op||[],s!=="all"&&(ei(s)&&(p={},Di(s,function(y){return p[y]=1}),s=p),s=vx(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],s==="all"?(h[m]=s,_=f,d={}):(d=h[m]=h[m]||{},_=s);for(p in _)g=f&&f[p],g&&((!("kill"in g.d)||g.d.kill(p)===!0)&&Bc(this,g,"_pt"),delete f[p]),d!=="all"&&(d[p]=1)}return this._initted&&!this._pt&&u&&Qa(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return tl(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return tl(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Ln.killTweensOf(i,s,o)},e})(al);sr(Hn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Di("staggerTo,staggerFrom,staggerFromTo",function(r){Hn[r]=function(){var e=new xi,t=wf.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Gf=function(e,t,n){return e[t]=n},rm=function(e,t,n){return e[t](n)},yx=function(e,t,n,i){return e[t](i.fp,n)},Mx=function(e,t,n){return e.setAttribute(t,n)},Hc=function(e,t){return Fn(e[t])?rm:Uc(e[t])&&e.setAttribute?Mx:Gf},sm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},bx=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Wf=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Xf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Sx=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},wx=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Bc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Tx=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},qf=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Li=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||sm,this.d=l||this,this.set=c||Gf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Tx,this.m=n,this.mt=s,this.tween=i},r})();Di(Nf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Lf[r]=1});rr.TweenMax=rr.TweenLite=Hn;rr.TimelineLite=rr.TimelineMax=xi;Ln=new xi({sortChildren:!1,defaults:il,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Qi.stringFilter=Bf;var oo=[],Rc={},Ex=[],P0=0,Ax=0,vf=function(e){return(Rc[e]||Ex).map(function(t){return t()})},ll=function(){var e=Date.now(),t=[];e-P0>2&&(vf("matchMediaInit"),oo.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Gr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),vf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),P0=e,vf("matchMedia"))},om=(function(){function r(t,n){this.selector=n&&Tf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Ax++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Fn(n)&&(s=i,i=n,n=Fn);var o=this,a=function(){var c=An,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=Tf(s)),An=o,h=i.apply(o,arguments),Fn(h)&&o._r.push(h),An=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Fn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=An;An=null,n(this),An=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Hn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof xi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Hn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=oo.length;o--;)oo[o].id===this.id&&oo.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ll):a.removeEventListener("change",ll)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),Rx=(function(){function r(t){this.contexts=[],this.scope=t,An&&An.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Xr(n)||(n={matches:n});var o=new om(0,s||this.scope),a=o.conditions={},l,c,u;An&&!o.selector&&(o.selector=An.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Gr.matchMedia(n[c]),l&&(oo.indexOf(o)<0&&oo.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(ll):l.addEventListener("change",ll),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Fc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return j0(i)})},timeline:function(e){return new xi(e)},getTweensOf:function(e,t){return Ln.getTweensOf(e,t)},getProperty:function(e,t,n,i){ei(e)&&(e=xr(e)[0]);var s=Ds(e||{}).get,o=n?k0:z0;return n==="native"&&(n=""),e&&(t?o((Ji[t]&&Ji[t].get||s)(e,t,n,i)):function(a,l,c){return o((Ji[a]&&Ji[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=xr(e),e.length>1){var i=e.map(function(u){return Mi.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=Ji[t],a=Ds(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;qo._pt=0,h.init(e,n?u+n:u,qo,0,[e]),h.render(1,h),qo._pt&&Xf(1,qo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Mi.to(e,sr((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Ln.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=so(e.ease,il.ease)),T0(il,e||{})},config:function(e){return T0(Qi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Ji[a]&&!rr[a]&&rl(t+" effect requires "+a+" plugin.")}),pf[t]=function(a,l,c){return n(xr(a),sr(l||{},s),c)},o&&(xi.prototype[t]=function(a,l,c){return this.add(pf[t](a,Xr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Gt[e]=so(t)},parseEase:function(e,t){return arguments.length?so(e,t):Gt},getById:function(e){return Ln.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new xi(e),i,s;for(n.smoothChildTiming=$i(e.smoothChildTiming),Ln.remove(n),n._dp=0,n._time=n._tTime=Ln._time,i=Ln._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Hn&&i.vars.onComplete===i._targets[0]))&&Wr(n,i,i._start-i._delay),i=s;return Wr(Ln,n,0),n},context:function(e,t){return e?new om(e,t):An},matchMedia:function(e){return new Rx(e)},matchMediaRefresh:function(){return oo.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||ll()},addEventListener:function(e,t){var n=Rc[e]||(Rc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Rc[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:sx,wrapYoyo:ox,distribute:Y0,random:J0,snap:Z0,normalize:rx,getUnit:mi,clamp:ex,splitColor:em,toArray:xr,selector:Tf,mapRange:$0,pipe:nx,unitize:ix,interpolate:ax,shuffle:q0},install:F0,effects:pf,ticker:Ki,updateRoot:xi.updateRoot,plugins:Ji,globalTimeline:Ln,core:{PropTween:Li,globals:U0,Tween:Hn,Timeline:xi,Animation:al,getCache:Ds,_removeLinkedListItem:Bc,reverting:function(){return pi},context:function(e){return e&&An&&(An.data.push(e),e._ctx=An),An},suppressOverwrites:function(e){return Rf=e}}};Di("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Fc[r]=Hn[r]});Ki.add(xi.updateRoot);qo=Fc.to({},{duration:0});var Cx=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Px=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Cx(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},xf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(ei(s)&&(l={},Di(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}Px(a,s)}}}},Mi=Fc.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)pi?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},xf("roundProps",Ef),xf("modifiers"),xf("snap",Z0))||Fc;Hn.version=xi.version=Mi.version="3.15.1";N0=1;Cf()&&Ko();var Ix=Gt.Power0,Dx=Gt.Power1,Lx=Gt.Power2,Nx=Gt.Power3,Fx=Gt.Power4,Ux=Gt.Linear,Ox=Gt.Quad,Bx=Gt.Cubic,zx=Gt.Quart,kx=Gt.Quint,Hx=Gt.Strong,Vx=Gt.Elastic,Gx=Gt.Back,Wx=Gt.SteppedEase,Xx=Gt.Bounce,qx=Gt.Sine,Yx=Gt.Expo,Zx=Gt.Circ;var am,Fs,jo,Qf,po,Jx,lm,jf,Kx=function(){return typeof window<"u"},as={},fo=180/Math.PI,ea=Math.PI/180,Qo=Math.atan2,cm=1e8,ed=/([A-Z])/g,$x=/(left|right|width|margin|padding|x)/i,Qx=/[\s,\(]\S/,qr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Zf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},jx=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ey=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ty=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ny=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},_m=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},vm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},iy=function(e,t,n){return e.style[t]=n},ry=function(e,t,n){return e.style.setProperty(t,n)},sy=function(e,t,n){return e._gsap[t]=n},oy=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},ay=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},ly=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Nn="transform",ji=Nn+"Origin",cy=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in as&&s){if(this.tfm=this.tfm||{},e!=="transform")e=qr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=os(i,a)}):this.tfm[e]=o.x?o[e]:os(i,e),e===ji&&(this.tfm.zOrigin=o.zOrigin);else return qr.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Nn)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ji,t,"")),e=Nn}(s||t)&&this.props.push(e,t,s[e])},xm=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},uy=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(ed,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=jf(),(!s||!s.isStart)&&!n[Nn]&&(xm(n),i.zOrigin&&n[ji]&&(n[ji]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},ym=function(e,t){var n={target:e,props:[],revert:uy,save:cy};return e._gsap||Mi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Mm,Jf=function(e,t){var n=Fs.createElementNS?Fs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Fs.createElement(e);return n&&n.style?n:Fs.createElement(e)},or=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(ed,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,ta(t)||t,1)||""},um="O,Moz,ms,Ms,Webkit".split(","),ta=function(e,t,n){var i=t||po,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(um[o]+e in s););return o<0?null:(o===3?"ms":o>=0?um[o]:"")+e},Kf=function(){Kx()&&window.document&&(am=window,Fs=am.document,jo=Fs.documentElement,po=Jf("div")||{style:{}},Jx=Jf("div"),Nn=ta(Nn),ji=Nn+"Origin",po.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Mm=!!ta("perspective"),jf=Mi.core.reverting,Qf=1)},hm=function(e){var t=e.ownerSVGElement,n=Jf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),jo.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),jo.removeChild(n),s},fm=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},bm=function(e){var t,n;try{t=e.getBBox()}catch{t=hm(e),n=1}return t&&(t.width||t.height)||n||(t=hm(e)),t&&!t.width&&!t.x&&!t.y?{x:+fm(e,["x","cx","x1"])||0,y:+fm(e,["y","cy","y1"])||0,width:0,height:0}:t},Sm=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&bm(e))},Os=function(e,t){if(t){var n=e.style,i;t in as&&t!==ji&&(t=Nn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(ed,"-$1").toLowerCase())):n.removeAttribute(t)}},Us=function(e,t,n,i,s,o){var a=new Li(e._pt,t,n,0,1,o?vm:_m);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},dm={deg:1,rad:1,turn:1},hy={grid:1,flex:1},Bs=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=po.style,l=$x.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",_,p,g,m;if(i===o||!s||dm[i]||dm[o])return s;if(o!=="px"&&!f&&(s=r(e,t,n,"px")),m=e.getCTM&&Sm(e),(d||o==="%")&&(as[t]||~t.indexOf("adius")))return _=m?e.getBBox()[l?"width":"height"]:e[u],Un(d?s/_*h:s/100*_);if(a[l?"width":"height"]=h+(f?o:i),p=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(p=(e.ownerSVGElement||{}).parentNode),(!p||p===Fs||!p.appendChild)&&(p=Fs.body),g=p._gsap,g&&d&&g.width&&l&&g.time===Ki.time&&!g.uncache)return Un(s/g.width*h);if(d&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=h+i,_=e[u],y?e.style[t]=y:Os(e,t)}else(d||o==="%")&&!hy[or(p,"display")]&&(a.position=or(e,"position")),p===e&&(a.position="static"),p.appendChild(po),_=po[u],p.removeChild(po),a.position="absolute";return l&&d&&(g=Ds(p),g.time=Ki.time,g.width=p[u]),Un(f?_*s/h:_&&s?h/_*s:0)},os=function(e,t,n,i){var s;return Qf||Kf(),t in qr&&t!=="transform"&&(t=qr[t],~t.indexOf(",")&&(t=t.split(",")[0])),as[t]&&t!=="transform"?(s=fl(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Gc(or(e,ji))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Vc[t]&&Vc[t](e,t,n)||or(e,t)||Uf(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Bs(e,t,s,n)+n:s},fy=function(e,t,n,i){if(!n||n==="none"){var s=ta(t,e,1),o=s&&or(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=or(e,"borderTopColor"))}var a=new Li(this._pt,e.style,t,0,1,Wf),l=0,c=0,u,h,f,d,_,p,g,m,y,R,b,T;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=or(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(p=e.style[t],e.style[t]=i,i=or(e,t)||i,p?e.style[t]=p:Os(e,t)),u=[n,i],Bf(u),n=u[0],i=u[1],f=n.match(ao)||[],T=i.match(ao)||[],T.length){for(;h=ao.exec(i);)g=h[0],y=i.substring(l,h.index),_?_=(_+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(_=1),g!==(p=f[c++]||"")&&(d=parseFloat(p)||0,b=p.substr((d+"").length),g.charAt(1)==="="&&(g=lo(d,g)+b),m=parseFloat(g),R=g.substr((m+"").length),l=ao.lastIndex-R.length,R||(R=R||Qi.units[t]||b,l===i.length&&(i+=R,a.e+=R)),b!==R&&(d=Bs(e,t,p,R)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:d,c:m-d,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?vm:_m;return If.test(i)&&(a.e=0),this._pt=a,a},pm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},dy=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=pm[n]||n,t[1]=pm[i]||i,t.join(" ")},py=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],as[a]&&(l=1,a=a==="transformOrigin"?ji:Nn),Os(n,a);l&&(Os(n,Nn),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",fl(n,1),o.uncache=1,xm(i)))}},Vc={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Li(e._pt,t,n,0,0,py);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},hl=[1,0,0,1,0,0],wm={},Tm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},mm=function(e){var t=or(e,Nn);return Tm(t)?hl:t.substr(7).match(Pf).map(Un)},td=function(e,t){var n=e._gsap||Ds(e),i=e.style,s=mm(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?hl:s):(s===hl&&!e.offsetParent&&e!==jo&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,jo.appendChild(e)),s=mm(e),l?i.display=l:Os(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):jo.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},$f=function(e,t,n,i,s,o){var a=e._gsap,l=s||td(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],_=l[1],p=l[2],g=l[3],m=l[4],y=l[5],R=t.split(" "),b=parseFloat(R[0])||0,T=parseFloat(R[1])||0,E,v,S,M;n?l!==hl&&(v=d*g-_*p)&&(S=b*(g/v)+T*(-p/v)+(p*y-g*m)/v,M=b*(-_/v)+T*(d/v)-(d*y-_*m)/v,b=S,T=M):(E=bm(e),b=E.x+(~R[0].indexOf("%")?b/100*E.width:b),T=E.y+(~(R[1]||R[0]).indexOf("%")?T/100*E.height:T)),i||i!==!1&&a.smooth?(m=b-c,y=T-u,a.xOffset=h+(m*d+y*p)-m,a.yOffset=f+(m*_+y*g)-y):a.xOffset=a.yOffset=0,a.xOrigin=b,a.yOrigin=T,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[ji]="0px 0px",o&&(Us(o,a,"xOrigin",c,b),Us(o,a,"yOrigin",u,T),Us(o,a,"xOffset",h,a.xOffset),Us(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",b+" "+T)},fl=function(e,t){var n=e._gsap||new zf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=or(e,ji)||"0",u,h,f,d,_,p,g,m,y,R,b,T,E,v,S,M,x,I,P,F,C,U,z,B,ee,W,N,oe,Oe,qe,Q,ve;return u=h=f=p=g=m=y=R=b=0,d=_=1,n.svg=!!(e.getCTM&&Sm(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Nn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Nn]!=="none"?l[Nn]:"")),i.scale=i.rotate=i.translate="none"),v=td(e,n.svg),n.svg&&(n.uncache?(ee=e.getBBox(),c=n.xOrigin-ee.x+"px "+(n.yOrigin-ee.y)+"px",B=""):B=!t&&e.getAttribute("data-svg-origin"),$f(e,B||c,!!B||n.originIsAbsolute,n.smooth!==!1,v)),T=n.xOrigin||0,E=n.yOrigin||0,v!==hl&&(I=v[0],P=v[1],F=v[2],C=v[3],u=U=v[4],h=z=v[5],v.length===6?(d=Math.sqrt(I*I+P*P),_=Math.sqrt(C*C+F*F),p=I||P?Qo(P,I)*fo:0,y=F||C?Qo(F,C)*fo+p:0,y&&(_*=Math.abs(Math.cos(y*ea))),n.svg&&(u-=T-(T*I+E*F),h-=E-(T*P+E*C))):(ve=v[6],qe=v[7],N=v[8],oe=v[9],Oe=v[10],Q=v[11],u=v[12],h=v[13],f=v[14],S=Qo(ve,Oe),g=S*fo,S&&(M=Math.cos(-S),x=Math.sin(-S),B=U*M+N*x,ee=z*M+oe*x,W=ve*M+Oe*x,N=U*-x+N*M,oe=z*-x+oe*M,Oe=ve*-x+Oe*M,Q=qe*-x+Q*M,U=B,z=ee,ve=W),S=Qo(-F,Oe),m=S*fo,S&&(M=Math.cos(-S),x=Math.sin(-S),B=I*M-N*x,ee=P*M-oe*x,W=F*M-Oe*x,Q=C*x+Q*M,I=B,P=ee,F=W),S=Qo(P,I),p=S*fo,S&&(M=Math.cos(S),x=Math.sin(S),B=I*M+P*x,ee=U*M+z*x,P=P*M-I*x,z=z*M-U*x,I=B,U=ee),g&&Math.abs(g)+Math.abs(p)>359.9&&(g=p=0,m=180-m),d=Un(Math.sqrt(I*I+P*P+F*F)),_=Un(Math.sqrt(z*z+ve*ve)),S=Qo(U,z),y=Math.abs(S)>2e-4?S*fo:0,b=Q?1/(Q<0?-Q:Q):0),n.svg&&(B=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Tm(or(e,Nn)),B&&e.setAttribute("transform",B))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(d*=-1,y+=p<=0?180:-180,p+=p<=0?180:-180):(_*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Un(d),n.scaleY=Un(_),n.rotation=Un(p)+a,n.rotationX=Un(g)+a,n.rotationY=Un(m)+a,n.skewX=y+a,n.skewY=R+a,n.transformPerspective=b+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[ji]=Gc(c)),n.xOffset=n.yOffset=0,n.force3D=Qi.force3D,n.renderTransform=n.svg?gy:Mm?Em:my,n.uncache=0,n},Gc=function(e){return(e=e.split(" "))[0]+" "+e[1]},Yf=function(e,t,n){var i=mi(t);return Un(parseFloat(t)+parseFloat(Bs(e,"x",n+"px",i)))+i},my=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Em(e,t)},uo="0deg",ul="0px",ho=") ",Em=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,_=n.scaleX,p=n.scaleY,g=n.transformPerspective,m=n.force3D,y=n.target,R=n.zOrigin,b="",T=m==="auto"&&e&&e!==1||m===!0;if(R&&(h!==uo||u!==uo)){var E=parseFloat(u)*ea,v=Math.sin(E),S=Math.cos(E),M;E=parseFloat(h)*ea,M=Math.cos(E),o=Yf(y,o,v*M*-R),a=Yf(y,a,-Math.sin(E)*-R),l=Yf(y,l,S*M*-R+R)}g!==ul&&(b+="perspective("+g+ho),(i||s)&&(b+="translate("+i+"%, "+s+"%) "),(T||o!==ul||a!==ul||l!==ul)&&(b+=l!==ul||T?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ho),c!==uo&&(b+="rotate("+c+ho),u!==uo&&(b+="rotateY("+u+ho),h!==uo&&(b+="rotateX("+h+ho),(f!==uo||d!==uo)&&(b+="skew("+f+", "+d+ho),(_!==1||p!==1)&&(b+="scale("+_+", "+p+ho),y.style[Nn]=b||"translate(0, 0)"},gy=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,_=n.xOrigin,p=n.yOrigin,g=n.xOffset,m=n.yOffset,y=n.forceCSS,R=parseFloat(o),b=parseFloat(a),T,E,v,S,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ea,c*=ea,T=Math.cos(l)*h,E=Math.sin(l)*h,v=Math.sin(l-c)*-f,S=Math.cos(l-c)*f,c&&(u*=ea,M=Math.tan(c-u),M=Math.sqrt(1+M*M),v*=M,S*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),T*=M,E*=M)),T=Un(T),E=Un(E),v=Un(v),S=Un(S)):(T=h,S=f,E=v=0),(R&&!~(o+"").indexOf("px")||b&&!~(a+"").indexOf("px"))&&(R=Bs(d,"x",o,"px"),b=Bs(d,"y",a,"px")),(_||p||g||m)&&(R=Un(R+_-(_*T+p*v)+g),b=Un(b+p-(_*E+p*S)+m)),(i||s)&&(M=d.getBBox(),R=Un(R+i/100*M.width),b=Un(b+s/100*M.height)),M="matrix("+T+","+E+","+v+","+S+","+R+","+b+")",d.setAttribute("transform",M),y&&(d.style[Nn]=M)},_y=function(e,t,n,i,s){var o=360,a=ei(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?fo:1),c=l-i,u=i+c+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*cm)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*cm)%o-~~(c/o)*o)),e._pt=f=new Li(e._pt,t,n,i,c,jx),f.e=u,f.u="deg",e._props.push(n),f},gm=function(e,t){for(var n in t)e[n]=t[n];return e},vy=function(e,t,n){var i=gm({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,f,d,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Nn]=t,a=fl(n,1),Os(n,Nn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Nn],o[Nn]=t,a=fl(n,1),o[Nn]=c);for(l in as)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=mi(c),_=mi(u),h=d!==_?Bs(n,l,c,_):parseFloat(c),f=parseFloat(u),e._pt=new Li(e._pt,a,l,h,f-h,Zf),e._pt.u=_||0,e._props.push(l));gm(a,i)};Di("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});Vc[e>1?"border"+r:r]=function(a,l,c,u,h){var f,d;if(arguments.length<4)return f=o.map(function(_){return os(a,_,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(_,p){return d[_]=f[p]=f[p]||f[(p-1)/2|0]}),a.init(l,d,h)}});var nd={name:"css",register:Kf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,f,d,_,p,g,m,y,R,b,T,E,v,S,M;Qf||Kf(),this.styles=this.styles||ym(e),S=this.styles.props,this.tween=n;for(p in t)if(p!=="autoRound"&&(u=t[p],!(Ji[p]&&Hf(p,t,n,i,e,s)))){if(d=typeof u,_=Vc[p],d==="function"&&(u=u.call(n,i,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=$o(u)),_)_(this,e,p,u,n)&&(v=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(p)+"").trim(),u+="",rs.lastIndex=0,rs.test(c)||(g=mi(c),m=mi(u),m?g!==m&&(c=Bs(e,p,c,m)+m):g&&(u+=g)),this.add(a,"setProperty",c,u,i,s,0,0,p),o.push(p),S.push(p,0,a[p]);else if(d!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(n,i,e,s):l[p],ei(c)&&~c.indexOf("random(")&&(c=$o(c)),mi(c+"")||c==="auto"||(c+=Qi.units[p]||mi(os(e,p))||""),(c+"").charAt(1)==="="&&(c=os(e,p))):c=os(e,p),f=parseFloat(c),y=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),h=parseFloat(u),p in qr&&(p==="autoAlpha"&&(f===1&&os(e,"visibility")==="hidden"&&h&&(f=0),S.push("visibility",0,a.visibility),Us(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),p!=="scale"&&p!=="transform"&&(p=qr[p],~p.indexOf(",")&&(p=p.split(",")[0]))),R=p in as,R){if(this.styles.save(p),M=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=or(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var x=e.style.perspective;e.style.perspective=u,u=or(e,"perspective"),x?e.style.perspective=x:Os(e,"perspective")}h=parseFloat(u)}if(b||(T=e._gsap,T.renderTransform&&!t.parseTransform||fl(e,t.parseTransform),E=t.smoothOrigin!==!1&&T.smooth,b=this._pt=new Li(this._pt,a,Nn,0,1,T.renderTransform,T,0,-1),b.dep=1),p==="scale")this._pt=new Li(this._pt,T,"scaleY",T.scaleY,(y?lo(T.scaleY,y+h):h)-T.scaleY||0,Zf),this._pt.u=0,o.push("scaleY",p),p+="X";else if(p==="transformOrigin"){S.push(ji,0,a[ji]),u=dy(u),T.svg?$f(e,u,0,E,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==T.zOrigin&&Us(this,T,"zOrigin",T.zOrigin,m),Us(this,a,p,Gc(c),Gc(u)));continue}else if(p==="svgOrigin"){$f(e,u,1,E,0,this);continue}else if(p in wm){_y(this,T,p,f,y?lo(f,y+u):u);continue}else if(p==="smoothOrigin"){Us(this,T,"smooth",T.smooth,u);continue}else if(p==="force3D"){T[p]=u;continue}else if(p==="transform"){vy(this,u,e);continue}}else p in a||(p=ta(p)||p);if(R||(h||h===0)&&(f||f===0)&&!Qx.test(u)&&p in a)g=(c+"").substr((f+"").length),h||(h=0),m=mi(u)||(p in Qi.units?Qi.units[p]:g),g!==m&&(f=Bs(e,p,c,m)),this._pt=new Li(this._pt,R?T:a,p,f,(y?lo(f,y+h):h)-f,!R&&(m==="px"||p==="zIndex")&&t.autoRound!==!1?ny:Zf),this._pt.u=m||0,R&&M!==u?(this._pt.b=c,this._pt.e=M,this._pt.r=ty):g!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=ey);else if(p in a)fy.call(this,e,p,c,y?y+u:u);else if(p in e)this.add(e,p,c||e[p],y?y+u:u,i,s);else if(p!=="parseTransform"){Oc(p,u);continue}R||(p in a?S.push(p,0,a[p]):typeof e[p]=="function"?S.push(p,2,e[p]()):S.push(p,1,c||e[p])),o.push(p)}}v&&qf(this)},render:function(e,t){if(t.tween._time||!jf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:os,aliases:qr,getSetter:function(e,t,n){var i=qr[t];return i&&i.indexOf(",")<0&&(t=i),t in as&&t!==ji&&(e._gsap.x||os(e,"x"))?n&&lm===n?t==="scale"?oy:sy:(lm=n||{})&&(t==="scale"?ay:ly):e.style&&!Uc(e.style[t])?iy:~t.indexOf("-")?ry:Hc(e,t)},core:{_removeProperty:Os,_getMatrix:td}};Mi.utils.checkPrefix=ta;Mi.core.getStyleSaver=ym;(function(r,e,t,n){var i=Di(r+","+e+","+t,function(s){as[s]=1});Di(e,function(s){Qi.units[s]="deg",wm[s]=1}),qr[i[13]]=r+","+e,Di(n,function(s){var o=s.split(":");qr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Di("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Qi.units[r]="px"});Mi.registerPlugin(nd);var id=Mi.registerPlugin(nd)||Mi,FE=id.core.Tween;function Am(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function xy(r,e,t){return e&&Am(r.prototype,e),t&&Am(r,t),r}var gi,qc,yy,er,zs,ks,ia,Cm,mo,ra,Pm,ls,Ir,Im,Dm=function(){return gi||typeof window<"u"&&(gi=window.gsap)&&gi.registerPlugin&&gi},Lm=1,na=[],Dt=[],Dr=[],pl=Date.now,rd=function(e,t){return t},My=function(){var e=ra.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,Dt),i.push.apply(i,Dr),Dt=n,Dr=i,rd=function(o,a){return t[o](a)}},us=function(e,t){return~Dr.indexOf(e)&&Dr[Dr.indexOf(e)+1][t]},ml=function(e){return!!~Pm.indexOf(e)},Fi=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Ni=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Wc="scrollLeft",Xc="scrollTop",sd=function(){return ls&&ls.isPressed||Dt.cache++},Yc=function(e,t){var n=function i(s){if(s||s===0){Lm&&er.history.scrollRestoration!=="manual"&&(er.history.scrollRestoration="manual");var o=ls&&ls.isPressed;s=i.v=Math.round(s)||(ls&&ls.iOS?1:0),e(s),i.cacheID=Dt.cache,o&&rd("ss",s)}else(t||Dt.cache!==i.cacheID||rd("ref"))&&(i.cacheID=Dt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},bi={s:Wc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Yc(function(r){return arguments.length?er.scrollTo(r,Yn.sc()):er.pageXOffset||zs[Wc]||ks[Wc]||ia[Wc]||0})},Yn={s:Xc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:bi,sc:Yc(function(r){return arguments.length?er.scrollTo(bi.sc(),r):er.pageYOffset||zs[Xc]||ks[Xc]||ia[Xc]||0})},Ui=function(e,t){return(t&&t._ctx&&t._ctx.selector||gi.utils.toArray)(e)[0]||(typeof e=="string"&&gi.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},by=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},cs=function(e,t){var n=t.s,i=t.sc;ml(e)&&(e=zs.scrollingElement||ks);var s=Dt.indexOf(e),o=i===Yn.sc?1:2;!~s&&(s=Dt.push(e)-1),Dt[s+o]||Fi(e,"scroll",sd);var a=Dt[s+o],l=a||(Dt[s+o]=Yc(us(e,n),!0)||(ml(e)?i:Yc(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=gi.getProperty(e,"scrollBehavior")==="smooth"),l},Zc=function(e,t,n){var i=e,s=e,o=pl(),a=o,l=t||50,c=Math.max(500,l*3),u=function(_,p){var g=pl();p||g-o>l?(s=i,i=_,a=o,o=g):n?i+=_:i=s+(_-s)/(g-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},f=function(_){var p=a,g=s,m=pl();return(_||_===0)&&_!==i&&u(_),o===a||m-a>c?0:(i+(n?g:-g))/((n?m:o)-p)*1e3};return{update:u,reset:h,getVelocity:f}},dl=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Rm=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Nm=function(){ra=gi.core.globals().ScrollTrigger,ra&&ra.core&&My()},Fm=function(e){return gi=e||Dm(),!qc&&gi&&typeof document<"u"&&document.body&&(er=window,zs=document,ks=zs.documentElement,ia=zs.body,Pm=[er,zs,ks,ia],yy=gi.utils.clamp,Im=gi.core.context||function(){},mo="onpointerenter"in ia?"pointer":"mouse",Cm=On.isTouch=er.matchMedia&&er.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in er||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ir=On.eventTypes=("ontouchstart"in ks?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ks?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Lm=0},500),qc=1),ra||Nm(),qc};bi.op=Yn;Dt.cache=0;var On=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){qc||Fm(gi)||console.warn("Please gsap.registerPlugin(Observer)"),ra||Nm();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,f=n.onStopDelay,d=n.ignore,_=n.wheelSpeed,p=n.event,g=n.onDragStart,m=n.onDragEnd,y=n.onDrag,R=n.onPress,b=n.onRelease,T=n.onRight,E=n.onLeft,v=n.onUp,S=n.onDown,M=n.onChangeX,x=n.onChangeY,I=n.onChange,P=n.onToggleX,F=n.onToggleY,C=n.onHover,U=n.onHoverEnd,z=n.onMove,B=n.ignoreCheck,ee=n.isNormalizer,W=n.onGestureStart,N=n.onGestureEnd,oe=n.onWheel,Oe=n.onEnable,qe=n.onDisable,Q=n.onClick,ve=n.scrollSpeed,Te=n.capture,Ee=n.allowClicks,Re=n.lockAxis,ze=n.onLockAxis;this.target=a=Ui(a)||ks,this.vars=n,d&&(d=gi.utils.toArray(d)),i=i||1e-9,s=s||0,_=_||1,ve=ve||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(er.getComputedStyle(ia).lineHeight)||22);var kt,Ve,at,Be,Ze,Tt,xt,j=this,wt=0,nt=0,qt=n.passive||!u&&n.passive!==!1,It=cs(a,bi),dn=cs(a,Yn),Rn=It(),G=dn(),Wt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ir[0]==="pointerdown",ht=ml(a),Je=a.ownerDocument||zs,Pe=[0,0,0],Bt=[0,0,0],it=0,ct=function(){return it=pl()},L=function(he,pe){return(j.event=he)&&d&&by(he.target,d)||pe&&Wt&&he.pointerType!=="touch"||B&&B(he,pe)},w=function(){j._vx.reset(),j._vy.reset(),Ve.pause(),h&&h(j)},Y=function(){var he=j.deltaX=Rm(Pe),pe=j.deltaY=Rm(Bt),de=Math.abs(he)>=i,Ue=Math.abs(pe)>=i;I&&(de||Ue)&&I(j,he,pe,Pe,Bt),de&&(T&&j.deltaX>0&&T(j),E&&j.deltaX<0&&E(j),M&&M(j),P&&j.deltaX<0!=wt<0&&P(j),wt=j.deltaX,Pe[0]=Pe[1]=Pe[2]=0),Ue&&(S&&j.deltaY>0&&S(j),v&&j.deltaY<0&&v(j),x&&x(j),F&&j.deltaY<0!=nt<0&&F(j),nt=j.deltaY,Bt[0]=Bt[1]=Bt[2]=0),(Be||at)&&(z&&z(j),at&&(g&&at===1&&g(j),y&&y(j),at=0),Be=!1),Tt&&!(Tt=!1)&&ze&&ze(j),Ze&&(oe(j),Ze=!1),kt=0},we=function(he,pe,de){Pe[de]+=he,Bt[de]+=pe,j._vx.update(he),j._vy.update(pe),c?kt||(kt=requestAnimationFrame(Y)):Y()},me=function(he,pe){Re&&!xt&&(j.axis=xt=Math.abs(he)>Math.abs(pe)?"x":"y",Tt=!0),xt!=="y"&&(Pe[2]+=he,j._vx.update(he,!0)),xt!=="x"&&(Bt[2]+=pe,j._vy.update(pe,!0)),c?kt||(kt=requestAnimationFrame(Y)):Y()},Le=function(he){if(!L(he,1)){he=dl(he,u);var pe=he.clientX,de=he.clientY,Ue=pe-j.x,fe=de-j.y,We=j.isDragging;j.x=pe,j.y=de,(We||(Ue||fe)&&(Math.abs(j.startX-pe)>=s||Math.abs(j.startY-de)>=s))&&(at||(at=We?2:1),We||(j.isDragging=!0),me(Ue,fe))}},Fe=j.onPress=function(Me){L(Me,1)||Me&&Me.button||(j.axis=xt=null,Ve.pause(),j.isPressed=!0,Me=dl(Me),wt=nt=0,j.startX=j.x=Me.clientX,j.startY=j.y=Me.clientY,j._vx.reset(),j._vy.reset(),Fi(ee?a:Je,Ir[1],Le,qt,!0),j.deltaX=j.deltaY=0,R&&R(j))},J=j.onRelease=function(Me){if(!L(Me,1)){Ni(ee?a:Je,Ir[1],Le,!0);var he=!isNaN(j.y-j.startY),pe=j.isDragging,de=pe&&(Math.abs(j.x-j.startX)>3||Math.abs(j.y-j.startY)>3),Ue=dl(Me);!de&&he&&(j._vx.reset(),j._vy.reset(),u&&Ee&&gi.delayedCall(.08,function(){if(pl()-it>300&&!Me.defaultPrevented){if(Me.target.click)Me.target.click();else if(Je.createEvent){var fe=Je.createEvent("MouseEvents");fe.initMouseEvent("click",!0,!0,er,1,Ue.screenX,Ue.screenY,Ue.clientX,Ue.clientY,!1,!1,!1,!1,0,null),Me.target.dispatchEvent(fe)}}})),j.isDragging=j.isGesturing=j.isPressed=!1,h&&pe&&!ee&&Ve.restart(!0),at&&Y(),m&&pe&&m(j),b&&b(j,de)}},ue=function(he){return he.touches&&he.touches.length>1&&(j.isGesturing=!0)&&W(he,j.isDragging)},ge=function(){return(j.isGesturing=!1)||N(j)},O=function(he){if(!L(he)){var pe=It(),de=dn();we((pe-Rn)*ve,(de-G)*ve,1),Rn=pe,G=de,h&&Ve.restart(!0)}},ce=function(he){if(!L(he)){he=dl(he,u),oe&&(Ze=!0);var pe=(he.deltaMode===1?l:he.deltaMode===2?er.innerHeight:1)*_;we(he.deltaX*pe,he.deltaY*pe,0),h&&!ee&&Ve.restart(!0)}},re=function(he){if(!L(he)){var pe=he.clientX,de=he.clientY,Ue=pe-j.x,fe=de-j.y;j.x=pe,j.y=de,Be=!0,h&&Ve.restart(!0),(Ue||fe)&&me(Ue,fe)}},De=function(he){j.event=he,C(j)},Ae=function(he){j.event=he,U(j)},Ne=function(he){return L(he)||dl(he,u)&&Q(j)};Ve=j._dc=gi.delayedCall(f||.25,w).pause(),j.deltaX=j.deltaY=0,j._vx=Zc(0,50,!0),j._vy=Zc(0,50,!0),j.scrollX=It,j.scrollY=dn,j.isDragging=j.isGesturing=j.isPressed=!1,Im(this),j.enable=function(Me){return j.isEnabled||(Fi(ht?Je:a,"scroll",sd),o.indexOf("scroll")>=0&&Fi(ht?Je:a,"scroll",O,qt,Te),o.indexOf("wheel")>=0&&Fi(a,"wheel",ce,qt,Te),(o.indexOf("touch")>=0&&Cm||o.indexOf("pointer")>=0)&&(Fi(a,Ir[0],Fe,qt,Te),Fi(Je,Ir[2],J),Fi(Je,Ir[3],J),Ee&&Fi(a,"click",ct,!0,!0),Q&&Fi(a,"click",Ne),W&&Fi(Je,"gesturestart",ue),N&&Fi(Je,"gestureend",ge),C&&Fi(a,mo+"enter",De),U&&Fi(a,mo+"leave",Ae),z&&Fi(a,mo+"move",re)),j.isEnabled=!0,j.isDragging=j.isGesturing=j.isPressed=Be=at=!1,j._vx.reset(),j._vy.reset(),Rn=It(),G=dn(),Me&&Me.type&&Fe(Me),Oe&&Oe(j)),j},j.disable=function(){j.isEnabled&&(na.filter(function(Me){return Me!==j&&ml(Me.target)}).length||Ni(ht?Je:a,"scroll",sd),j.isPressed&&(j._vx.reset(),j._vy.reset(),Ni(ee?a:Je,Ir[1],Le,!0)),Ni(ht?Je:a,"scroll",O,Te),Ni(a,"wheel",ce,Te),Ni(a,Ir[0],Fe,Te),Ni(Je,Ir[2],J),Ni(Je,Ir[3],J),Ni(a,"click",ct,!0),Ni(a,"click",Ne),Ni(Je,"gesturestart",ue),Ni(Je,"gestureend",ge),Ni(a,mo+"enter",De),Ni(a,mo+"leave",Ae),Ni(a,mo+"move",re),j.isEnabled=j.isPressed=j.isDragging=!1,qe&&qe(j))},j.kill=j.revert=function(){j.disable();var Me=na.indexOf(j);Me>=0&&na.splice(Me,1),ls===j&&(ls=0)},na.push(j),ee&&ml(a)&&(ls=j),j.enable(p)},xy(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();On.version="3.15.1";On.create=function(r){return new On(r)};On.register=Fm;On.getAll=function(){return na.slice()};On.getById=function(r){return na.filter(function(e){return e.vars.id===r})[0]};Dm()&&gi.registerPlugin(On);var rt,la,Ut,on,cr,en,xd,uu,Rl,bl,_l,Jc,Si,du,fd,Bi,Um,Om,ca,jm,od,eg,Oi,dd,tg,ng,Hs,pd,yd,ua,Md,Vs,md,ad,Kc=1,wi=Date.now,ld=wi(),br=0,vl=0,Bm=function(e,t,n){var i=lr(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},zm=function(e,t){return t&&(!lr(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Sy=function r(){return vl&&requestAnimationFrame(r)},km=function(){return du=1},Hm=function(){return du=0},Yr=function(e){return e},xl=function(e){return Math.round(e*1e5)/1e5||0},ig=function(){return typeof window<"u"},rg=function(){return rt||ig()&&(rt=window.gsap)&&rt.registerPlugin&&rt},Mo=function(e){return!!~xd.indexOf(e)},sg=function(e){return(e==="Height"?Md:Ut["inner"+e])||cr["client"+e]||en["client"+e]},og=function(e){return us(e,"getBoundingClientRect")||(Mo(e)?function(){return cu.width=Ut.innerWidth,cu.height=Md,cu}:function(){return hs(e)})},wy=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=us(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?sg(s):e["client"+s])||0}},Ty=function(e,t){return!t||~Dr.indexOf(e)?og(e):function(){return cu}},Zr=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=us(e,n))?o()-og(e)()[s]:Mo(e)?(cr[n]||en[n])-sg(i):e[n]-e["offset"+i])},$c=function(e,t){for(var n=0;n<ca.length;n+=3)(!t||~t.indexOf(ca[n+1]))&&e(ca[n],ca[n+1],ca[n+2])},lr=function(e){return typeof e=="string"},Ti=function(e){return typeof e=="function"},yl=function(e){return typeof e=="number"},go=function(e){return typeof e=="object"},gl=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},sa=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},oa=Math.abs,ag="left",lg="top",bd="right",Sd="bottom",vo="width",xo="height",Sl="Right",wl="Left",Tl="Top",El="Bottom",Zn="padding",yr="margin",fa="Width",wd="Height",ti="px",Mr=function(e){return Ut.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Ey=function(e){var t=Mr(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Vm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},hs=function(e,t){var n=t&&Mr(e)[fd]!=="matrix(1, 0, 0, 1, 0, 0)"&&rt.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},hu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},cg=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},Ay=function(e){return function(t){return rt.utils.snap(cg(e),t)}},Td=function(e){var t=rt.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},Ry=function(e){return function(t,n){return Td(cg(e))(t,n.direction)}},Qc=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},ci=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},li=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},jc=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Gm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},eu={toggleActions:"play",anticipatePin:0},fu={top:0,left:0,center:.5,bottom:1,right:1},su=function(e,t){if(lr(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in fu?fu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},tu=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,_=on.createElement("div"),p=Mo(n)||us(n,"pinType")==="fixed",g=e.indexOf("scroller")!==-1,m=p?en:n.tagName==="IFRAME"?n.contentDocument.body:n,y=e.indexOf("start")!==-1,R=y?c:u,b="border-color:"+R+";font-size:"+h+";color:"+R+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return b+="position:"+((g||l)&&p?"fixed;":"absolute;"),(g||l||!p)&&(b+=(i===Yn?bd:Sd)+":"+(o+parseFloat(f))+"px;"),a&&(b+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),_._isStart=y,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=b,_.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(_,m.children[0]):m.appendChild(_),_._offset=_["offset"+i.op.d2],ou(_,0,i,y),_},ou=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+fa]=1,s["border"+a+fa]=0,s[n.p]=t+"px",rt.set(e,s)},Ft=[],gd={},Cl,Wm=function(){return wi()-br>34&&(Cl||(Cl=requestAnimationFrame(fs)))},aa=function(){(!Oi||!Oi.isPressed||Oi.startX>en.clientWidth)&&(Dt.cache++,Oi?Cl||(Cl=requestAnimationFrame(fs)):fs(),br||So("scrollStart"),br=wi())},cd=function(){ng=Ut.innerWidth,tg=Ut.innerHeight},Ml=function(e){Dt.cache++,(e===!0||!Si&&!eg&&!on.fullscreenElement&&!on.webkitFullscreenElement&&(!dd||ng!==Ut.innerWidth||Math.abs(Ut.innerHeight-tg)>Ut.innerHeight*.25))&&uu.restart(!0)},bo={},Cy=[],ug=function r(){return li(Ot,"scrollEnd",r)||_o(!0)},So=function(e){return bo[e]&&bo[e].map(function(t){return t()})||Cy},ar=[],hg=function(e){for(var t=0;t<ar.length;t+=5)(!e||ar[t+4]&&ar[t+4].query===e)&&(ar[t].style.cssText=ar[t+1],ar[t].getBBox&&ar[t].setAttribute("transform",ar[t+2]||""),ar[t+3].uncache=1)},fg=function(){Dt.cache++,Dt.forEach(function(e){return Ti(e)&&(e.rec=e())})},Ed=function(e,t){var n;for(Bi=0;Bi<Ft.length;Bi++)n=Ft[Bi],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Vs=!0,t&&hg(t),t||So("revert")},dg=function(e,t){Dt.cache++,(t||!zi)&&Dt.forEach(function(n){return Ti(n)&&n.cacheID++&&(n.rec=0)}),lr(e)&&(yd=e,Ut.history.scrollRestoration!==e&&(Ut.history.scrollRestoration=e))},zi,yo=0,Xm,Py=function(){if(Xm!==yo){var e=Xm=yo;requestAnimationFrame(function(){return e===yo&&_o(!0)})}},pg=function(){en.appendChild(ua),Md=!Oi&&ua.offsetHeight||Ut.innerHeight,en.removeChild(ua)},qm=function(e){return Rl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},_o=function(e,t){if(cr=on.documentElement,en=on.body,xd=[Ut,on,cr,en],br&&!e&&!Vs){ci(Ot,"scrollEnd",ug);return}pg(),zi=Ot.isRefreshing=!0,Vs||fg();var n=So("refreshInit");jm&&Ot.sort(),t||Ed(),Dt.forEach(function(i){Ti(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),Ft.slice(0).forEach(function(i){return i.refresh()}),Vs=!1,Ft.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),md=1,qm(!0),Ft.forEach(function(i){var s=Zr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),qm(!1),md=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Dt.forEach(function(i){Ti(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),dg(yd,1),uu.pause(),yo++,zi=2,fs(2),Ft.forEach(function(i){return Ti(i.vars.onRefresh)&&i.vars.onRefresh(i)}),zi=Ot.isRefreshing=!1,So("refresh")},_d=0,au=1,Al,fs=function(e){if(e===2||!zi&&!Vs){Ot.isUpdating=!0,Al&&Al.update(0);var t=Ft.length,n=wi(),i=n-ld>=50,s=t&&Ft[0].scroll();if(au=_d>s?-1:1,zi||(_d=s),i&&(br&&!du&&n-br>200&&(br=0,So("scrollEnd")),_l=ld,ld=n),au<0){for(Bi=t;Bi-- >0;)Ft[Bi]&&Ft[Bi].update(0,i);au=1}else for(Bi=0;Bi<t;Bi++)Ft[Bi]&&Ft[Bi].update(0,i);Ot.isUpdating=!1}Cl=0},vd=[ag,lg,Sd,bd,yr+El,yr+Sl,yr+Tl,yr+wl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],lu=vd.concat([vo,xo,"boxSizing","max"+fa,"max"+wd,"position",yr,Zn,Zn+Tl,Zn+Sl,Zn+El,Zn+wl]),Iy=function(e,t,n){ha(n);var i=e._gsap;if(i.spacerIsNative)ha(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},ud=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=vd.length,o=t.style,a=e.style,l;s--;)l=vd[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Sd]=a[bd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[vo]=hu(e,bi)+ti,o[xo]=hu(e,Yn)+ti,o[Zn]=a[yr]=a[lg]=a[ag]="0",ha(i),a[vo]=a["max"+fa]=n[vo],a[xo]=a["max"+wd]=n[xo],a[Zn]=n[Zn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Dy=/([A-Z])/g,ha=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||rt.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Dy,"-$1").toLowerCase())}},nu=function(e){for(var t=lu.length,n=e.style,i=[],s=0;s<t;s++)i.push(lu[s],n[lu[s]]);return i.t=e,i},Ly=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},cu={left:0,top:0},Ym=function(e,t,n,i,s,o,a,l,c,u,h,f,d,_){Ti(e)&&(e=e(l)),lr(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?su("0"+e.substr(3),n):0));var p=d?d.time():0,g,m,y;if(d&&d.seek(0),isNaN(e)||(e=+e),yl(e))d&&(e=rt.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&ou(a,n,i,!0);else{Ti(t)&&(t=t(l));var R=(e||"0").split(" "),b,T,E,v;y=Ui(t,l)||en,b=hs(y)||{},(!b||!b.left&&!b.top)&&Mr(y).display==="none"&&(v=y.style.display,y.style.display="block",b=hs(y),v?y.style.display=v:y.style.removeProperty("display")),T=su(R[0],b[i.d]),E=su(R[1]||"0",n),e=b[i.p]-c[i.p]-u+T+s-E,a&&ou(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(_&&(l[_]=e||-.001,e<0&&(e=0)),o){var S=e+n,M=o._isStart;g="scroll"+i.d2,ou(o,S,i,M&&S>20||!M&&(h?Math.max(en[g],cr[g]):o.parentNode[g])<=S+1),h&&(c=hs(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+ti))}return d&&y&&(g=hs(y),d.seek(f),m=hs(y),d._caScrollDist=g[i.p]-m[i.p],e=e/d._caScrollDist*f),d&&d.seek(p),d?e:Math.round(e)},Ny=/(webkit|moz|length|cssText|inset)/i,Zm=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===en){e._stOrig=s.cssText,a=Mr(e);for(o in a)!+o&&!Ny.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;rt.core.getCache(e).uncache=1,t.appendChild(e)}},mg=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},iu=function(e,t,n){var i={};i[t.p]="+="+n,rt.set(e,i)},Jm=function(e,t){var n=cs(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,h){var f=o.tween,d=l.onComplete,_={};c=c||n();var p=mg(n,c,function(){f.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=_,_[i]=function(){return p(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){Dt.cache++,o.tween&&fs()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=rt.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},ci(e,"wheel",n.wheelHandler),Ot.isTouch&&ci(e,"touchmove",n.wheelHandler),s},Ot=(function(){function r(t,n){la||r.register(rt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),pd(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!vl){this.update=this.refresh=this.kill=Yr;return}n=Vm(lr(n)||yl(n)||n.nodeType?{trigger:n}:n,eu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,_=s.pinSpacing,p=s.invalidateOnRefresh,g=s.anticipatePin,m=s.onScrubComplete,y=s.onSnapComplete,R=s.once,b=s.snap,T=s.pinReparent,E=s.pinSpacer,v=s.containerAnimation,S=s.fastScrollEnd,M=s.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?bi:Yn,I=!h&&h!==0,P=Ui(n.scroller||Ut),F=rt.core.getCache(P),C=Mo(P),U=("pinType"in n?n.pinType:us(P,"pinType")||C&&"fixed")==="fixed",z=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],B=I&&n.toggleActions.split(" "),ee="markers"in n?n.markers:eu.markers,W=C?0:parseFloat(Mr(P)["border"+x.p2+fa])||0,N=this,oe=n.onRefreshInit&&function(){return n.onRefreshInit(N)},Oe=wy(P,C,x),qe=Ty(P,C),Q=0,ve=0,Te=0,Ee=cs(P,x),Re,ze,kt,Ve,at,Be,Ze,Tt,xt,j,wt,nt,qt,It,dn,Rn,G,Wt,ht,Je,Pe,Bt,it,ct,L,w,Y,we,me,Le,Fe,J,ue,ge,O,ce,re,De,Ae;if(N._startClamp=N._endClamp=!1,N._dir=x,g*=45,N.scroller=P,N.scroll=v?v.time.bind(v):Ee,Ve=Ee(),Vs&&Ee.rec==null&&(Ee.rec=Ve),N.vars=n,i=i||n.animation,"refreshPriority"in n&&(jm=1,n.refreshPriority===-9999&&(Al=N)),F.tweenScroll=F.tweenScroll||{top:Jm(P,Yn),left:Jm(P,bi)},N.tweenTo=Re=F.tweenScroll[x.p],N.scrubDuration=function(de){ue=yl(de)&&de,ue?J?J.duration(de):J=rt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ue,paused:!0,onComplete:function(){return m&&m(N)}}):(J&&J.progress(1).kill(),J=0)},i&&(i.vars.lazy=!1,i._initted&&!N.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),N.animation=i.pause(),i.scrollTrigger=N,N.scrubDuration(h),Le=0,l||(l=i.vars.id)),b&&((!go(b)||b.push)&&(b={snapTo:b}),"scrollBehavior"in en.style&&rt.set(C?[en,cr]:P,{scrollBehavior:"auto"}),Dt.forEach(function(de){return Ti(de)&&de.target===(C?on.scrollingElement||cr:P)&&(de.smooth=!1)}),kt=Ti(b.snapTo)?b.snapTo:b.snapTo==="labels"?Ay(i):b.snapTo==="labelsDirectional"?Ry(i):b.directional!==!1?function(de,Ue){return Td(b.snapTo)(de,wi()-ve<500?0:Ue.direction)}:rt.utils.snap(b.snapTo),ge=b.duration||{min:.1,max:2},ge=go(ge)?bl(ge.min,ge.max):bl(ge,ge),O=rt.delayedCall(b.delay||ue/2||.1,function(){var de=Ee(),Ue=wi()-ve<500,fe=Re.tween;if((Ue||Math.abs(N.getVelocity())<10)&&!fe&&!du&&Q!==de){var We=(de-Be)/It,Et=i&&!I?i.totalProgress():We,ft=Ue?0:(Et-Fe)/(wi()-_l)*1e3||0,an=rt.utils.clamp(-We,1-We,oa(ft/2)*ft/.185),Tn=We+(b.inertia===!1?0:an),ln,Rt,Ct=b,ut=Ct.onStart,jt=Ct.onInterrupt,Gn=Ct.onComplete;if(ln=kt(Tn,N),yl(ln)||(ln=Tn),Rt=Math.max(0,Math.round(Be+ln*It)),de<=Ze&&de>=Be&&Rt!==de){if(fe&&!fe._initted&&fe.data<=oa(Rt-de))return;b.inertia===!1&&(an=ln-We),Re(Rt,{duration:ge(oa(Math.max(oa(Tn-Et),oa(ln-Et))*.185/ft/.05||0)),ease:b.ease||"power3",data:oa(Rt-de),onInterrupt:function(){return O.restart(!0)&&jt&&sa(N,jt)},onComplete:function(){N.update(),Q=Ee(),i&&!I&&(J?J.resetTo("totalProgress",ln,i._tTime/i._tDur):i.progress(ln)),Le=Fe=i&&!I?i.totalProgress():N.progress,y&&y(N),Gn&&sa(N,Gn)}},de,an*It,Rt-de-an*It),ut&&sa(N,ut,Re.tween)}}else N.isActive&&Q!==de&&O.restart(!0)}).pause()),l&&(gd[l]=N),f=N.trigger=Ui(f||d!==!0&&d),Ae=f&&f._gsap&&f._gsap.stRevert,Ae&&(Ae=Ae(N)),d=d===!0?f:Ui(d),lr(a)&&(a={targets:f,className:a}),d&&(_===!1||_===yr||(_=!_&&d.parentNode&&d.parentNode.style&&Mr(d.parentNode).display==="flex"?!1:Zn),N.pin=d,ze=rt.core.getCache(d),ze.spacer?dn=ze.pinState:(E&&(E=Ui(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),ze.spacerIsNative=!!E,E&&(ze.spacerState=nu(E))),ze.spacer=Wt=E||on.createElement("div"),Wt.classList.add("pin-spacer"),l&&Wt.classList.add("pin-spacer-"+l),ze.pinState=dn=nu(d)),n.force3D!==!1&&rt.set(d,{force3D:!0}),N.spacer=Wt=ze.spacer,me=Mr(d),ct=me[_+x.os2],Je=rt.getProperty(d),Pe=rt.quickSetter(d,x.a,ti),ud(d,Wt,me),G=nu(d)),ee){nt=go(ee)?Vm(ee,Gm):Gm,j=tu("scroller-start",l,P,x,nt,0),wt=tu("scroller-end",l,P,x,nt,0,j),ht=j["offset"+x.op.d2];var Ne=Ui(us(P,"content")||P);Tt=this.markerStart=tu("start",l,Ne,x,nt,ht,0,v),xt=this.markerEnd=tu("end",l,Ne,x,nt,ht,0,v),v&&(De=rt.quickSetter([Tt,xt],x.a,ti)),!U&&!(Dr.length&&us(P,"fixedMarkers")===!0)&&(Ey(C?en:P),rt.set([j,wt],{force3D:!0}),w=rt.quickSetter(j,x.a,ti),we=rt.quickSetter(wt,x.a,ti))}if(v){var Me=v.vars.onUpdate,he=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){N.update(0,0,1),Me&&Me.apply(v,he||[])})}if(N.previous=function(){return Ft[Ft.indexOf(N)-1]},N.next=function(){return Ft[Ft.indexOf(N)+1]},N.revert=function(de,Ue){if(!Ue)return N.kill(!0);var fe=de!==!1||!N.enabled,We=Si;fe!==N.isReverted&&(fe&&(ce=Math.max(Ee(),N.scroll.rec||0),Te=N.progress,re=i&&i.progress()),Tt&&[Tt,xt,j,wt].forEach(function(Et){return Et.style.display=fe?"none":"block"}),fe&&(Si=N,N.update(fe)),d&&(!T||!N.isActive)&&(fe?Iy(d,Wt,dn):ud(d,Wt,Mr(d),L)),fe||N.update(fe),Si=We,N.isReverted=fe)},N.refresh=function(de,Ue,fe,We){if(!((Si||!N.enabled)&&!Ue)){if(d&&de&&br){ci(r,"scrollEnd",ug);return}!zi&&oe&&oe(N),Si=N,Re.tween&&!fe&&(Re.tween.kill(),Re.tween=0),J&&J.pause(),p&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(q){return q.vars.immediateRender&&q.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),N.isReverted||N.revert(!0,!0),N._subPinOffset=!1;var Et=Oe(),ft=qe(),an=v?v.duration():Zr(P,x),Tn=It<=.01||!It,ln=0,Rt=We||0,Ct=go(fe)?fe.end:n.end,ut=n.endTrigger||f,jt=go(fe)?fe.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),Gn=N.pinnedContainer=n.pinnedContainer&&Ui(n.pinnedContainer,N),_i=f&&Math.max(0,Ft.indexOf(N))||0,_n=_i,vn,Cn,vi,qi,K,be,Yi,Es,io,pn,A,H,ie;for(ee&&go(fe)&&(H=rt.getProperty(j,x.p),ie=rt.getProperty(wt,x.p));_n-- >0;)be=Ft[_n],be.end||be.refresh(0,1)||(Si=N),Yi=be.pin,Yi&&(Yi===f||Yi===d||Yi===Gn)&&!be.isReverted&&(pn||(pn=[]),pn.unshift(be),be.revert(!0,!0)),be!==Ft[_n]&&(_i--,_n--);for(Ti(jt)&&(jt=jt(N)),jt=Bm(jt,"start",N),Be=Ym(jt,f,Et,x,Ee(),Tt,j,N,ft,W,U,an,v,N._startClamp&&"_startClamp")||(d?-.001:0),Ti(Ct)&&(Ct=Ct(N)),lr(Ct)&&!Ct.indexOf("+=")&&(~Ct.indexOf(" ")?Ct=(lr(jt)?jt.split(" ")[0]:"")+Ct:(ln=su(Ct.substr(2),Et),Ct=lr(jt)?jt:(v?rt.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,Be):Be)+ln,ut=f)),Ct=Bm(Ct,"end",N),Ze=Math.max(Be,Ym(Ct||(ut?"100% 0":an),ut,Et,x,Ee()+ln,xt,wt,N,ft,W,U,an,v,N._endClamp&&"_endClamp"))||-.001,ln=0,_n=_i;_n--;)be=Ft[_n]||{},Yi=be.pin,Yi&&be.start-be._pinPush<=Be&&!v&&be.end>0&&(vn=be.end-(N._startClamp?Math.max(0,be.start):be.start),(Yi===f&&be.start-be._pinPush<Be||Yi===Gn)&&isNaN(jt)&&(ln+=vn*(1-be.progress)),Yi===d&&(Rt+=vn));if(Be+=ln,Ze+=ln,N._startClamp&&(N._startClamp+=ln),N._endClamp&&!zi&&(N._endClamp=Ze||-.001,Ze=Math.min(Ze,Zr(P,x))),It=Ze-Be||(Be-=.01)&&.001,Tn&&(Te=rt.utils.clamp(0,1,rt.utils.normalize(Be,Ze,ce))),N._pinPush=Rt,Tt&&ln&&(vn={},vn[x.a]="+="+ln,Gn&&(vn[x.p]="-="+Ee()),rt.set([Tt,xt],vn)),d&&!(md&&N.end>=Zr(P,x)))vn=Mr(d),qi=x===Yn,vi=Ee(),Bt=parseFloat(Je(x.a))+Rt,!an&&Ze>1&&(A=(C?on.scrollingElement||cr:P).style,A={style:A,value:A["overflow"+x.a.toUpperCase()]},C&&Mr(en)["overflow"+x.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+x.a.toUpperCase()]="scroll")),ud(d,Wt,vn),G=nu(d),Cn=hs(d,!0),Es=U&&cs(P,qi?bi:Yn)(),_?(L=[_+x.os2,It+Rt+ti],L.t=Wt,_n=_===Zn?hu(d,x)+It+Rt:0,_n&&(L.push(x.d,_n+ti),Wt.style.flexBasis!=="auto"&&(Wt.style.flexBasis=_n+ti)),ha(L),Gn&&Ft.forEach(function(q){q.pin===Gn&&q.vars.pinSpacing!==!1&&(q._subPinOffset=!0)}),U&&Ee(ce)):(_n=hu(d,x),_n&&Wt.style.flexBasis!=="auto"&&(Wt.style.flexBasis=_n+ti)),U&&(K={top:Cn.top+(qi?vi-Be:Es)+ti,left:Cn.left+(qi?Es:vi-Be)+ti,boxSizing:"border-box",position:"fixed"},K[vo]=K["max"+fa]=Math.ceil(Cn.width)+ti,K[xo]=K["max"+wd]=Math.ceil(Cn.height)+ti,K[yr]=K[yr+Tl]=K[yr+Sl]=K[yr+El]=K[yr+wl]="0",K[Zn]=vn[Zn],K[Zn+Tl]=vn[Zn+Tl],K[Zn+Sl]=vn[Zn+Sl],K[Zn+El]=vn[Zn+El],K[Zn+wl]=vn[Zn+wl],Rn=Ly(dn,K,T),zi&&Ee(0)),i?(io=i._initted,od(1),i.render(i.duration(),!0,!0),it=Je(x.a)-Bt+It+Rt,Y=Math.abs(It-it)>1,U&&Y&&Rn.splice(Rn.length-2,2),i.render(0,!0,!0),io||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),od(0)):it=It,A&&(A.value?A.style["overflow"+x.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+x.a));else if(f&&Ee()&&!v)for(Cn=f.parentNode;Cn&&Cn!==en;)Cn._pinOffset&&(Be-=Cn._pinOffset,Ze-=Cn._pinOffset),Cn=Cn.parentNode;pn&&pn.forEach(function(q){return q.revert(!1,!0)}),N.start=Be,N.end=Ze,Ve=at=zi?ce:Ee(),!v&&!zi&&!Vs&&(Ve<ce&&Ee(ce),N.scroll.rec=0),N.revert(!1,!0),ve=wi(),O&&(Q=-1,O.restart(!0)),Si=0,i&&I&&(i._initted||re)&&i.progress()!==re&&i.progress(re||0,!0).render(i.time(),!0,!0),(Tn||Te!==N.progress||v||p||i&&!i._initted)&&(i&&!I&&(i._initted||Te||i.vars.immediateRender!==!1)&&i.totalProgress(v&&Be<-.001&&!Te?rt.utils.normalize(Be,Ze,0):Te,!0),N.progress=Tn||(Ve-Be)/It===Te?0:Te),d&&_&&(Wt._pinOffset=Math.round(N.progress*it)),J&&J.invalidate(),isNaN(H)||(H-=rt.getProperty(j,x.p),ie-=rt.getProperty(wt,x.p),iu(j,x,H),iu(Tt,x,H-(We||0)),iu(wt,x,ie),iu(xt,x,ie-(We||0))),Tn&&!zi&&N.update(),u&&!zi&&!qt&&(qt=!0,u(N),qt=!1)}},N.getVelocity=function(){return(Ee()-at)/(wi()-_l)*1e3||0},N.endAnimation=function(){gl(N.callbackAnimation),i&&(J?J.progress(1):i.paused()?I||gl(i,N.direction<0,1):gl(i,i.reversed()))},N.labelToScroll=function(de){return i&&i.labels&&(Be||N.refresh()||Be)+i.labels[de]/i.duration()*It||0},N.getTrailing=function(de){var Ue=Ft.indexOf(N),fe=N.direction>0?Ft.slice(0,Ue).reverse():Ft.slice(Ue+1);return(lr(de)?fe.filter(function(We){return We.vars.preventOverlaps===de}):fe).filter(function(We){return N.direction>0?We.end<=Be:We.start>=Ze})},N.update=function(de,Ue,fe){if(!(v&&!fe&&!de)){var We=zi===!0?ce:N.scroll(),Et=de?0:(We-Be)/It,ft=Et<0?0:Et>1?1:Et||0,an=N.progress,Tn,ln,Rt,Ct,ut,jt,Gn,_i;if(Ue&&(at=Ve,Ve=v?Ee():We,b&&(Fe=Le,Le=i&&!I?i.totalProgress():ft)),g&&d&&!Si&&!Kc&&br&&(!ft&&Be<We+(We-at)/(wi()-_l)*g?ft=1e-4:ft===1&&Ze>We+(We-at)/(wi()-_l)*g&&(ft=.9999)),ft!==an&&N.enabled){if(Tn=N.isActive=!!ft&&ft<1,ln=!!an&&an<1,jt=Tn!==ln,ut=jt||!!ft!=!!an,N.direction=ft>an?1:-1,N.progress=ft,ut&&!Si&&(Rt=ft&&!an?0:ft===1?1:an===1?2:3,I&&(Ct=!jt&&B[Rt+1]!=="none"&&B[Rt+1]||B[Rt],_i=i&&(Ct==="complete"||Ct==="reset"||Ct in i))),M&&(jt||_i)&&(_i||h||!i)&&(Ti(M)?M(N):N.getTrailing(M).forEach(function(vi){return vi.endAnimation()})),I||(J&&!Si&&!Kc?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo("totalProgress",ft,i._tTime/i._tDur):(J.vars.totalProgress=ft,J.invalidate().restart())):i&&i.totalProgress(ft,!!(Si&&(ve||de)))),d){if(de&&_&&(Wt.style[_+x.os2]=ct),!U)Pe(xl(Bt+it*ft));else if(ut){if(Gn=!de&&ft>an&&Ze+1>We&&We+1>=Zr(P,x),T)if(!de&&(Tn||Gn)){var _n=hs(d,!0),vn=We-Be;Zm(d,en,_n.top+(x===Yn?vn:0)+ti,_n.left+(x===Yn?0:vn)+ti)}else Zm(d,Wt);ha(Tn||Gn?Rn:G),Y&&ft<1&&Tn||Pe(Bt+(ft===1&&!Gn?it:0))}}b&&!Re.tween&&!Si&&!Kc&&O.restart(!0),a&&(jt||R&&ft&&(ft<1||!ad))&&Rl(a.targets).forEach(function(vi){return vi.classList[Tn||R?"add":"remove"](a.className)}),o&&!I&&!de&&o(N),ut&&!Si?(I&&(_i&&(Ct==="complete"?i.pause().totalProgress(1):Ct==="reset"?i.restart(!0).pause():Ct==="restart"?i.restart(!0):i[Ct]()),o&&o(N)),(jt||!ad)&&(c&&jt&&sa(N,c),z[Rt]&&sa(N,z[Rt]),R&&(ft===1?N.kill(!1,1):z[Rt]=0),jt||(Rt=ft===1?1:3,z[Rt]&&sa(N,z[Rt]))),S&&!Tn&&Math.abs(N.getVelocity())>(yl(S)?S:2500)&&(gl(N.callbackAnimation),J?J.progress(1):gl(i,Ct==="reverse"?1:!ft,1))):I&&o&&!Si&&o(N)}if(we){var Cn=v?We/v.duration()*(v._caScrollDist||0):We;w(Cn+(j._isFlipped?1:0)),we(Cn)}De&&De(-We/v.duration()*(v._caScrollDist||0))}},N.enable=function(de,Ue){N.enabled||(N.enabled=!0,ci(P,"resize",Ml),C||ci(P,"scroll",aa),oe&&ci(r,"refreshInit",oe),de!==!1&&(N.progress=Te=0,Ve=at=Q=Ee()),Ue!==!1&&N.refresh())},N.getTween=function(de){return de&&Re?Re.tween:J},N.setPositions=function(de,Ue,fe,We){if(v){var Et=v.scrollTrigger,ft=v.duration(),an=Et.end-Et.start;de=Et.start+an*de/ft,Ue=Et.start+an*Ue/ft}N.refresh(!1,!1,{start:zm(de,fe&&!!N._startClamp),end:zm(Ue,fe&&!!N._endClamp)},We),N.update()},N.adjustPinSpacing=function(de){if(L&&de){var Ue=L.indexOf(x.d)+1;L[Ue]=parseFloat(L[Ue])+de+ti,L[1]=parseFloat(L[1])+de+ti,ha(L)}},N.disable=function(de,Ue){if(de!==!1&&N.revert(!0,!0),N.enabled&&(N.enabled=N.isActive=!1,Ue||J&&J.pause(),ce=0,ze&&(ze.uncache=1),oe&&li(r,"refreshInit",oe),O&&(O.pause(),Re.tween&&Re.tween.kill()&&(Re.tween=0)),!C)){for(var fe=Ft.length;fe--;)if(Ft[fe].scroller===P&&Ft[fe]!==N)return;li(P,"resize",Ml),C||li(P,"scroll",aa)}},N.kill=function(de,Ue){N.disable(de,Ue),J&&!Ue&&J.kill(),l&&delete gd[l];var fe=Ft.indexOf(N);fe>=0&&Ft.splice(fe,1),fe===Bi&&au>0&&Bi--,fe=0,Ft.forEach(function(We){return We.scroller===N.scroller&&(fe=1)}),fe||zi||Vs||(N.scroll.rec=0),i&&(i.scrollTrigger=null,de&&i.revert({kill:!1}),Ue||i.kill()),Tt&&[Tt,xt,j,wt].forEach(function(We){return We.parentNode&&We.parentNode.removeChild(We)}),Al===N&&(Al=0),d&&(ze&&(ze.uncache=1),fe=0,Ft.forEach(function(We){return We.pin===d&&fe++}),fe||(ze.spacer=0)),n.onKill&&n.onKill(N)},Ft.push(N),N.enable(!1,!1),Ae&&Ae(N),i&&i.add&&!It){var pe=N.update;N.update=function(){N.update=pe,Dt.cache++,Be||Ze||N.refresh()},rt.delayedCall(.01,N.update),It=.01,Be=Ze=0}else N.refresh();d&&Py()},r.register=function(n){return la||(rt=n||rg(),ig()&&window.document&&r.enable(),la=vl),la},r.defaults=function(n){if(n)for(var i in n)eu[i]=n[i];return eu},r.disable=function(n,i){vl=0,Ft.forEach(function(o){return o[i?"kill":"disable"](n)}),li(Ut,"wheel",aa),li(on,"scroll",aa),clearInterval(Jc),li(on,"touchcancel",Yr),li(en,"touchstart",Yr),Qc(li,on,"pointerdown,touchstart,mousedown",km),Qc(li,on,"pointerup,touchend,mouseup",Hm),uu.kill(),$c(li);for(var s=0;s<Dt.length;s+=3)jc(li,Dt[s],Dt[s+1]),jc(li,Dt[s],Dt[s+2])},r.enable=function(){if(Ut=window,on=document,cr=on.documentElement,en=on.body,rt){if(Rl=rt.utils.toArray,bl=rt.utils.clamp,pd=rt.core.context||Yr,od=rt.core.suppressOverwrites||Yr,yd=Ut.history.scrollRestoration||"auto",_d=Ut.pageYOffset||0,rt.core.globals("ScrollTrigger",r),en){vl=1,ua=document.createElement("div"),ua.style.height="100vh",ua.style.position="absolute",pg(),Sy(),On.register(rt),r.isTouch=On.isTouch,Hs=On.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),dd=On.isTouch===1,ci(Ut,"wheel",aa),xd=[Ut,on,cr,en],rt.matchMedia?(r.matchMedia=function(u){var h=rt.matchMedia(),f;for(f in u)h.add(f,u[f]);return h},rt.addEventListener("matchMediaInit",function(){fg(),Ed()}),rt.addEventListener("matchMediaRevert",function(){return hg()}),rt.addEventListener("matchMedia",function(){_o(0,1),So("matchMedia")}),rt.matchMedia().add("(orientation: portrait)",function(){return cd(),cd})):console.warn("Requires GSAP 3.11.0 or later"),cd(),ci(on,"scroll",aa);var n=en.hasAttribute("style"),i=en.style,s=i.borderTopStyle,o=rt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=hs(en),Yn.m=Math.round(a.top+Yn.sc())||0,bi.m=Math.round(a.left+bi.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(en.setAttribute("style",""),en.removeAttribute("style")),Jc=setInterval(Wm,250),rt.delayedCall(.5,function(){return Kc=0}),ci(on,"touchcancel",Yr),ci(en,"touchstart",Yr),Qc(ci,on,"pointerdown,touchstart,mousedown",km),Qc(ci,on,"pointerup,touchend,mouseup",Hm),fd=rt.utils.checkPrefix("transform"),lu.push(fd),la=wi(),uu=rt.delayedCall(.2,_o).pause(),ca=[on,"visibilitychange",function(){var u=Ut.innerWidth,h=Ut.innerHeight;on.hidden?(Um=u,Om=h):(Um!==u||Om!==h)&&Ml()},on,"DOMContentLoaded",_o,Ut,"load",_o,Ut,"resize",Ml],$c(ci),Ft.forEach(function(u){return u.enable(0,1)}),l=0;l<Dt.length;l+=3)jc(li,Dt[l],Dt[l+1]),jc(li,Dt[l],Dt[l+2])}else if(on){var c=function u(){r.enable(),on.removeEventListener("DOMContentLoaded",u)};on.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(ad=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Jc)||(Jc=i)&&setInterval(Wm,i),"ignoreMobileResize"in n&&(dd=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&($c(li)||$c(ci,n.autoRefreshEvents||"none"),eg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Ui(n),o=Dt.indexOf(s),a=Mo(s);~o&&Dt.splice(o,a?6:2),i&&(a?Dr.unshift(Ut,i,en,i,cr,i):Dr.unshift(s,i))},r.clearMatchMedia=function(n){Ft.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(lr(n)?Ui(n):n).getBoundingClientRect(),a=o[s?vo:xo]*i||0;return s?o.right-a>0&&o.left+a<Ut.innerWidth:o.bottom-a>0&&o.top+a<Ut.innerHeight},r.positionInViewport=function(n,i,s){lr(n)&&(n=Ui(n));var o=n.getBoundingClientRect(),a=o[s?vo:xo],l=i==null?a/2:i in fu?fu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/Ut.innerWidth:(o.top+l)/Ut.innerHeight},r.killAll=function(n){if(Ft.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=bo.killAll||[];bo={},i.forEach(function(s){return s()})}},r})();Ot.version="3.15.1";Ot.saveStyles=function(r){return r?Rl(r).forEach(function(e){if(e&&e.style){var t=ar.indexOf(e);t>=0&&ar.splice(t,5),ar.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),rt.core.getCache(e),pd())}}):ar};Ot.revert=function(r,e){return Ed(!r,e)};Ot.create=function(r,e){return new Ot(r,e)};Ot.refresh=function(r){return r?Ml(!0):(la||Ot.register())&&_o(!0)};Ot.update=function(r){return++Dt.cache&&fs(r===!0?2:0)};Ot.clearScrollMemory=dg;Ot.maxScroll=function(r,e){return Zr(r,e?bi:Yn)};Ot.getScrollFunc=function(r,e){return cs(Ui(r),e?bi:Yn)};Ot.getById=function(r){return gd[r]};Ot.getAll=function(){return Ft.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Ot.isScrolling=function(){return!!br};Ot.snapDirectional=Td;Ot.addEventListener=function(r,e){var t=bo[r]||(bo[r]=[]);~t.indexOf(e)||t.push(e)};Ot.removeEventListener=function(r,e){var t=bo[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Ot.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],f=[],d=rt.delayedCall(i,function(){u(h,f),h=[],f=[]}).pause();return function(_){h.length||d.restart(!0),h.push(_.trigger),f.push(_),s<=h.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Ti(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Ti(s)&&(s=s(),ci(Ot,"refresh",function(){return s=e.batchMax()})),Rl(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(Ot.create(c))}),t};var Km=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},hd=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(On.isTouch?" pinch-zoom":""):"none",e===cr&&r(en,t)},ru={auto:1,scroll:1},Fy=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||rt.core.getCache(s),a=wi(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==en&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(ru[(l=Mr(s)).overflowY]||ru[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Mo(s)&&(ru[(l=Mr(s)).overflowY]||ru[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},gg=function(e,t,n,i){return On.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Fy,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&ci(on,On.eventTypes[0],Qm,!1,!0)},onDisable:function(){return li(on,On.eventTypes[0],Qm,!0)}})},Uy=/(input|label|select|textarea)/i,$m,Qm=function(e){var t=Uy.test(e.target.tagName);(t||$m)&&(e._gsapAllow=!0,$m=t)},Oy=function(e){go(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Ui(e.target)||cr,u=rt.core.globals().ScrollSmoother,h=u&&u.get(),f=Hs&&(e.content&&Ui(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=cs(c,Yn),_=cs(c,bi),p=1,g=(On.isTouch&&Ut.visualViewport?Ut.visualViewport.scale*Ut.visualViewport.width:Ut.outerWidth)/Ut.innerWidth,m=0,y=Ti(i)?function(){return i(a)}:function(){return i||2.8},R,b,T=gg(c,e.type,!0,s),E=function(){return b=!1},v=Yr,S=Yr,M=function(){l=Zr(c,Yn),S=bl(Hs?1:0,l),n&&(v=bl(0,Zr(c,bi))),R=yo},x=function(){f._gsap.y=xl(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},I=function(){if(b){requestAnimationFrame(E);var ee=xl(a.deltaY/2),W=S(d.v-ee);if(f&&W!==d.v+d.offset){d.offset=W-d.v;var N=xl((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+N+", 0, 1)",f._gsap.y=N+"px",d.cacheID=Dt.cache,fs()}return!0}d.offset&&x(),b=!0},P,F,C,U,z=function(){M(),P.isActive()&&P.vars.scrollY>l&&(d()>l?P.progress(1)&&d(l):P.resetTo("scrollY",l))};return f&&rt.set(f,{y:"+=0"}),e.ignoreCheck=function(B){return Hs&&B.type==="touchmove"&&I(B)||p>1.05&&B.type!=="touchstart"||a.isGesturing||B.touches&&B.touches.length>1},e.onPress=function(){b=!1;var B=p;p=xl((Ut.visualViewport&&Ut.visualViewport.scale||1)/g),P.pause(),B!==p&&hd(c,p>1.01?!0:n?!1:"x"),F=_(),C=d(),M(),R=yo},e.onRelease=e.onGestureStart=function(B,ee){if(d.offset&&x(),!ee)U.restart(!0);else{Dt.cache++;var W=y(),N,oe;n&&(N=_(),oe=N+W*.05*-B.velocityX/.227,W*=Km(_,N,oe,Zr(c,bi)),P.vars.scrollX=v(oe)),N=d(),oe=N+W*.05*-B.velocityY/.227,W*=Km(d,N,oe,Zr(c,Yn)),P.vars.scrollY=S(oe),P.invalidate().duration(W).play(.01),(Hs&&P.vars.scrollY>=l||N>=l-1)&&rt.to({},{onUpdate:z,duration:W})}o&&o(B)},e.onWheel=function(){P._ts&&P.pause(),wi()-m>1e3&&(R=0,m=wi())},e.onChange=function(B,ee,W,N,oe){if(yo!==R&&M(),ee&&n&&_(v(N[2]===ee?F+(B.startX-B.x):_()+ee-N[1])),W){d.offset&&x();var Oe=oe[2]===W,qe=Oe?C+B.startY-B.y:d()+W-oe[1],Q=S(qe);Oe&&qe!==Q&&(C+=Q-qe),d(Q)}(W||ee)&&fs()},e.onEnable=function(){hd(c,n?!1:"x"),Ot.addEventListener("refresh",z),ci(Ut,"resize",z),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=_.smooth=!1),T.enable()},e.onDisable=function(){hd(c,!0),li(Ut,"resize",z),Ot.removeEventListener("refresh",z),T.kill()},e.lockAxis=e.lockAxis!==!1,a=new On(e),a.iOS=Hs,Hs&&!d()&&d(1),Hs&&rt.ticker.add(Yr),U=a._dc,P=rt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:mg(d,d(),function(){return P.pause()})},onUpdate:fs,onComplete:U.vars.onComplete}),a};Ot.sort=function(r){if(Ti(r))return Ft.sort(r);var e=Ut.pageYOffset||0;return Ot.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+Ut.innerHeight}),Ft.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Ot.observe=function(r){return new On(r)};Ot.normalizeScroll=function(r){if(typeof r>"u")return Oi;if(r===!0&&Oi)return Oi.enable();if(r===!1){Oi&&Oi.kill(),Oi=r;return}var e=r instanceof On?r:Oy(r);return Oi&&Oi.target===e.target&&Oi.kill(),Mo(e.target)&&(Oi=e),e};Ot.core={_getVelocityProp:Zc,_inputObserver:gg,_scrollers:Dt,_proxies:Dr,bridge:{ss:function(){br||So("scrollStart"),br=wi()},ref:function(){return Si}}};rg()&&rt.registerPlugin(Ot);var kr=Sc(wc());var kg=0,tp=1,Hg=2;var nc=1,Vg=2,Fa=3,eo=0,Wi=1,zn=2,Lo=0,Ua=1,No=2,np=3,ip=4,Oa=5;var Fo=100,Gg=101,Wg=102,Xg=103,qg=104,Yg=200,Ba=201,Zg=202,Jg=203,rp=204,Uo=205,Kg=206,$g=207,Qg=208,jg=209,e_=210,t_=211,n_=212,i_=213,r_=214,Uu=0,Ou=1,Bu=2,Aa=3,zu=4,ku=5,Hu=6,Vu=7,sp=0,s_=1,o_=2,jr=0,op=1,ap=2,lp=3,cp=4,up=5,hp=6,fp=7;var dp=300,Oo=301,za=302,hh=303,fh=304,Ra=1e3,Vi=1001,Gu=1002,hi=1003,a_=1004;var ic=1005;var Vn=1006,dh=1007;var dr=1008;var Xi=1009,pp=1010,mp=1011,ka=1012,ph=1013,pr=1014,Br=1015,di=1016,mh=1017,gh=1018,Bo=1020,gp=35902,_p=35899,vp=1021,xp=1022,tr=1023,ys=1026,bs=1027,rc=1028,_h=1029,to=1030,vh=1031;var xh=1033,sc=33776,oc=33777,ac=33778,lc=33779,yh=35840,Mh=35841,bh=35842,Sh=35843,wh=36196,Th=37492,Eh=37496,Ah=37488,Rh=37489,cc=37490,Ch=37491,Ph=37808,Ih=37809,Dh=37810,Lh=37811,Nh=37812,Fh=37813,Uh=37814,Oh=37815,Bh=37816,zh=37817,kh=37818,Hh=37819,Vh=37820,Gh=37821,Wh=36492,Xh=36494,qh=36495,Yh=36283,Zh=36284,uc=36285,Jh=36286;var Fl=2300,Wu=2301,Nu=2302,Zd=2303,Jd=2400,Kd=2401,$d=2402;var l_=3200;var yp=0,c_=1,Ss="",ki="srgb",Ro="srgb-linear",Ul="linear",tn="srgb";var Fu=7680;var u_=519,h_=512,f_=513,d_=514,Mp=515,p_=516,m_=517,bp=518,Sp=519,g_=35044,Ha=35048;var wp="300 es",wr=2e3,Ol=2001;function By(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function zy(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Bl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function __(){let r=Bl("canvas");return r.style.display="block",r}var _g={},Ca=null;function Tp(...r){let e="THREE."+r.shift();Ca?Ca("log",e,...r):console.log(e,...r)}function v_(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function dt(...r){r=v_(r);let e="THREE."+r.shift();if(Ca)Ca("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function gt(...r){r=v_(r);let e="THREE."+r.shift();if(Ca)Ca("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Nl(...r){let e=r.join(" ");e in _g||(_g[e]=!0,dt(...r))}function x_(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var y_={[Uu]:Uu,[Bu]:Hu,[zu]:zu,[Aa]:ku,[Ou]:Ou,[Hu]:Bu,[Vu]:Vu,[ku]:Aa},$r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ad=Math.PI/180,Xu=180/Math.PI;function hc(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ei[r&255]+Ei[r>>8&255]+Ei[r>>16&255]+Ei[r>>24&255]+"-"+Ei[e&255]+Ei[e>>8&255]+"-"+Ei[e>>16&15|64]+Ei[e>>24&255]+"-"+Ei[t&63|128]+Ei[t>>8&255]+"-"+Ei[t>>16&255]+Ei[t>>24&255]+Ei[n&255]+Ei[n>>8&255]+Ei[n>>16&255]+Ei[n>>24&255]).toLowerCase()}function zt(r,e,t){return Math.max(e,Math.min(t,r))}function ky(r,e){return(r%e+e)%e}function Rd(r,e,t){return(1-t)*r+t*e}function M_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ep(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hy(r,e){if(e.constructor===Float32Array)return r;let t=Ep(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Vy(r,e){if(e.constructor===Float32Array)return r;let t=Ep(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var lt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tr=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[o+0],d=s[o+1],_=s[o+2],p=s[o+3];if(h!==p||l!==f||c!==d||u!==_){let g=l*f+c*d+u*_+h*p;g<0&&(f=-f,d=-d,_=-_,p=-p,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),R=Math.sin(y);m=Math.sin(m*y)/R,a=Math.sin(a*y)/R,l=l*m+f*a,c=c*m+d*a,u=u*m+_*a,h=h*m+p*a}else{l=l*m+f*a,c=c*m+d*a,u=u*m+_*a,h=h*m+p*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],_=s[o+3];return e[t]=a*_+u*h+l*d-c*f,e[t+1]=l*_+u*f+c*h-a*d,e[t+2]=c*_+u*d+a*f-l*h,e[t+3]=u*_-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),d=l(i/2),_=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"YZX":this._x=f*u*h+c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h-f*d*_;break;case"XZY":this._x=f*u*h-c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h+f*d*_;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ne=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cd.copy(this).projectOnVector(e),this.sub(Cd)}reflect(e){return this.sub(Cd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cd=new ne,vg=new Tr,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],p=i[0],g=i[3],m=i[6],y=i[1],R=i[4],b=i[7],T=i[2],E=i[5],v=i[8];return s[0]=o*p+a*y+l*T,s[3]=o*g+a*R+l*E,s[6]=o*m+a*b+l*v,s[1]=c*p+u*y+h*T,s[4]=c*g+u*R+h*E,s[7]=c*m+u*b+h*v,s[2]=f*p+d*y+_*T,s[5]=f*g+d*R+_*E,s[8]=f*m+d*b+_*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,_=t*h+n*f+i*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/_;return e[0]=h*p,e[1]=(i*c-u*n)*p,e[2]=(a*n-i*o)*p,e[3]=f*p,e[4]=(u*t-i*l)*p,e[5]=(i*s-a*t)*p,e[6]=d*p,e[7]=(n*l-c*t)*p,e[8]=(o*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Nl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pd.makeScale(e,t)),this}rotate(e){return Nl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pd.makeRotation(-e)),this}translate(e,t){return Nl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pd=new St,xg=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yg=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gy(){let r={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===tn&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(i.r=Ea(i.r),i.g=Ea(i.g),i.b=Ea(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ss?Ul:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ro]:{primaries:e,whitePoint:n,transfer:Ul,toXYZ:xg,fromXYZ:yg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ki},outputColorSpaceConfig:{drawingBufferColorSpace:ki}},[ki]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:xg,fromXYZ:yg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ki}}}),r}var Vt=Gy();function xs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ea(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var da,qu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{da===void 0&&(da=Bl("canvas")),da.width=e.width,da.height=e.height;let i=da.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=da}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=xs(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xs(t[n]/255)*255):t[n]=xs(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wy=0,Pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=hc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Id(i[o].image)):s.push(Id(i[o]))}else s=Id(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Id(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?qu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var Xy=0,Dd=new ne,Gi=class r extends $r{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Vi,i=Vi,s=Vn,o=dr,a=tr,l=Xi,c=r.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=hc(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dd).x}get height(){return this.source.getSize(Dd).y}get depth(){return this.source.getSize(Dd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ra:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Gu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ra:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Gu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gi.DEFAULT_IMAGE=null;Gi.DEFAULT_MAPPING=dp;Gi.DEFAULT_ANISOTROPY=1;var bn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],_=l[9],p=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-p)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+p)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,b=(d+1)/2,T=(m+1)/2,E=(u+f)/4,v=(h+p)/4,S=(_+g)/4;return R>b&&R>T?R<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(R),i=E/n,s=v/n):b>T?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=E/i,s=S/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=v/s,i=S/s),this.set(n,i,s,t),this}let y=Math.sqrt((g-_)*(g-_)+(h-p)*(h-p)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(h-p)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yu=class extends $r{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bn(0,0,e,t),this.scissorTest=!1,this.viewport=new bn(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Gi({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Pa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Yu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zl=class extends Gi{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hi,this.minFilter=hi,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zu=class extends Gi{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hi,this.minFilter=hi,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Kt=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,l,c,u,h,f,d,_,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,f,d,_,p,g)}set(e,t,n,i,s,o,a,l,c,u,h,f,d,_,p,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=_,m[11]=p,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/pa.setFromMatrixColumn(e,0).length(),s=1/pa.setFromMatrixColumn(e,1).length(),o=1/pa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,_=a*u,p=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+_*c,t[5]=f-p*c,t[9]=-a*l,t[2]=p-f*c,t[6]=_+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,_=c*u,p=c*h;t[0]=f+p*a,t[4]=_*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-_,t[6]=p+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,_=c*u,p=c*h;t[0]=f-p*a,t[4]=-o*h,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*u,t[9]=p-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,_=a*u,p=a*h;t[0]=l*u,t[4]=_*c-d,t[8]=f*c+p,t[1]=l*h,t[5]=p*c+f,t[9]=d*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,_=a*l,p=a*c;t[0]=l*u,t[4]=p-f*h,t[8]=_*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+_,t[10]=f-p*h}else if(e.order==="XZY"){let f=o*l,d=o*c,_=a*l,p=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+p,t[5]=o*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=a*u,t[10]=p*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qy,e,Yy)}lookAt(e,t,n){let i=this.elements;return ur.subVectors(e,t),ur.lengthSq()===0&&(ur.z=1),ur.normalize(),Gs.crossVectors(n,ur),Gs.lengthSq()===0&&(Math.abs(n.z)===1?ur.x+=1e-4:ur.z+=1e-4,ur.normalize(),Gs.crossVectors(n,ur)),Gs.normalize(),pu.crossVectors(ur,Gs),i[0]=Gs.x,i[4]=pu.x,i[8]=ur.x,i[1]=Gs.y,i[5]=pu.y,i[9]=ur.y,i[2]=Gs.z,i[6]=pu.z,i[10]=ur.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],p=n[6],g=n[10],m=n[14],y=n[3],R=n[7],b=n[11],T=n[15],E=i[0],v=i[4],S=i[8],M=i[12],x=i[1],I=i[5],P=i[9],F=i[13],C=i[2],U=i[6],z=i[10],B=i[14],ee=i[3],W=i[7],N=i[11],oe=i[15];return s[0]=o*E+a*x+l*C+c*ee,s[4]=o*v+a*I+l*U+c*W,s[8]=o*S+a*P+l*z+c*N,s[12]=o*M+a*F+l*B+c*oe,s[1]=u*E+h*x+f*C+d*ee,s[5]=u*v+h*I+f*U+d*W,s[9]=u*S+h*P+f*z+d*N,s[13]=u*M+h*F+f*B+d*oe,s[2]=_*E+p*x+g*C+m*ee,s[6]=_*v+p*I+g*U+m*W,s[10]=_*S+p*P+g*z+m*N,s[14]=_*M+p*F+g*B+m*oe,s[3]=y*E+R*x+b*C+T*ee,s[7]=y*v+R*I+b*U+T*W,s[11]=y*S+R*P+b*z+T*N,s[15]=y*M+R*F+b*B+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],p=e[7],g=e[11],m=e[15],y=l*d-c*f,R=a*d-c*h,b=a*f-l*h,T=o*d-c*u,E=o*f-l*u,v=o*h-a*u;return t*(p*y-g*R+m*b)-n*(_*y-g*T+m*E)+i*(_*R-p*T+m*v)-s*(_*b-p*E+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],p=e[13],g=e[14],m=e[15],y=t*a-n*o,R=t*l-i*o,b=t*c-s*o,T=n*l-i*a,E=n*c-s*a,v=i*c-s*l,S=u*p-h*_,M=u*g-f*_,x=u*m-d*_,I=h*g-f*p,P=h*m-d*p,F=f*m-d*g,C=y*F-R*P+b*I+T*x-E*M+v*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return e[0]=(a*F-l*P+c*I)*U,e[1]=(i*P-n*F-s*I)*U,e[2]=(p*v-g*E+m*T)*U,e[3]=(f*E-h*v-d*T)*U,e[4]=(l*x-o*F-c*M)*U,e[5]=(t*F-i*x+s*M)*U,e[6]=(g*b-_*v-m*R)*U,e[7]=(u*v-f*b+d*R)*U,e[8]=(o*P-a*x+c*S)*U,e[9]=(n*x-t*P-s*S)*U,e[10]=(_*E-p*b+m*y)*U,e[11]=(h*b-u*E-d*y)*U,e[12]=(a*M-o*I-l*S)*U,e[13]=(t*I-n*M+i*S)*U,e[14]=(p*R-_*T-g*y)*U,e[15]=(u*T-h*R+f*y)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,_=s*h,p=o*u,g=o*h,m=a*h,y=l*c,R=l*u,b=l*h,T=n.x,E=n.y,v=n.z;return i[0]=(1-(p+m))*T,i[1]=(d+b)*T,i[2]=(_-R)*T,i[3]=0,i[4]=(d-b)*E,i[5]=(1-(f+m))*E,i[6]=(g+y)*E,i[7]=0,i[8]=(_+R)*v,i[9]=(g-y)*v,i[10]=(1-(f+p))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=pa.set(i[0],i[1],i[2]).length(),a=pa.set(i[4],i[5],i[6]).length(),l=pa.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Lr.copy(this);let c=1/o,u=1/a,h=1/l;return Lr.elements[0]*=c,Lr.elements[1]*=c,Lr.elements[2]*=c,Lr.elements[4]*=u,Lr.elements[5]*=u,Lr.elements[6]*=u,Lr.elements[8]*=h,Lr.elements[9]*=h,Lr.elements[10]*=h,t.setFromRotationMatrix(Lr),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=wr,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),_,p;if(l)_=s/(o-s),p=o*s/(o-s);else if(a===wr)_=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Ol)_=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=wr,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),_,p;if(l)_=1/(o-s),p=o/(o-s);else if(a===wr)_=-2/(o-s),p=-(o+s)/(o-s);else if(a===Ol)_=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pa=new ne,Lr=new Kt,qy=new ne(0,0,0),Yy=new ne(1,1,1),Gs=new ne,pu=new ne,ur=new ne,Mg=new Kt,bg=new Tr,Js=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bg.setFromEuler(this),this.setFromQuaternion(bg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Js.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zy=0,Sg=new ne,ma=new Tr,ds=new Kt,mu=new ne,Pl=new ne,Jy=new ne,Ky=new Tr,wg=new ne(1,0,0),Tg=new ne(0,1,0),Eg=new ne(0,0,1),Ag={type:"added"},$y={type:"removed"},ga={type:"childadded",child:null},Ld={type:"childremoved",child:null},Er=class r extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=hc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new ne,t=new Js,n=new Tr,i=new ne(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new St}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.multiply(ma),this}rotateOnWorldAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.premultiply(ma),this}rotateX(e){return this.rotateOnAxis(wg,e)}rotateY(e){return this.rotateOnAxis(Tg,e)}rotateZ(e){return this.rotateOnAxis(Eg,e)}translateOnAxis(e,t){return Sg.copy(e).applyQuaternion(this.quaternion),this.position.add(Sg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wg,e)}translateY(e){return this.translateOnAxis(Tg,e)}translateZ(e){return this.translateOnAxis(Eg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mu.copy(e):mu.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Pl,mu,this.up):ds.lookAt(mu,Pl,this.up),this.quaternion.setFromRotationMatrix(ds),i&&(ds.extractRotation(i.matrixWorld),ma.setFromRotationMatrix(ds),this.quaternion.premultiply(ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ag),ga.child=e,this.dispatchEvent(ga),ga.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($y),Ld.child=e,this.dispatchEvent(Ld),Ld.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ag),ga.child=e,this.dispatchEvent(ga),ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pl,e,Jy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pl,Ky,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Er.DEFAULT_UP=new ne(0,1,0);Er.DEFAULT_MATRIX_AUTO_UPDATE=!0;Er.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kr=class extends Er{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qy={type:"move"},Da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let p of e.hand.values()){let g=t.getJointPose(p,n),m=this._getHandJoint(c,p);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},b_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},gu={h:0,s:0,l:0};function Nd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Zt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ki){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Vt.workingColorSpace){if(e=ky(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Nd(o,s,e+1/3),this.g=Nd(o,s,e),this.b=Nd(o,s,e-1/3)}return Vt.colorSpaceToWorking(this,i),this}setStyle(e,t=ki){function n(s){s!==void 0&&parseFloat(s)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ki){let n=b_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ki){return Vt.workingToColorSpace(Ai.copy(this),e),Math.round(zt(Ai.r*255,0,255))*65536+Math.round(zt(Ai.g*255,0,255))*256+Math.round(zt(Ai.b*255,0,255))}getHexString(e=ki){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(Ai.copy(this),t);let n=Ai.r,i=Ai.g,s=Ai.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(Ai.copy(this),t),e.r=Ai.r,e.g=Ai.g,e.b=Ai.b,e}getStyle(e=ki){Vt.workingToColorSpace(Ai.copy(this),e);let t=Ai.r,n=Ai.g,i=Ai.b;return e!==ki?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ws),this.setHSL(Ws.h+e,Ws.s+t,Ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ws),e.getHSL(gu);let n=Rd(Ws.h,gu.h,t),i=Rd(Ws.s,gu.s,t),s=Rd(Ws.l,gu.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ai=new Zt;Zt.NAMES=b_;var Co=class extends Er{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Js,this.environmentIntensity=1,this.environmentRotation=new Js,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nr=new ne,ps=new ne,Fd=new ne,ms=new ne,_a=new ne,va=new ne,Rg=new ne,Ud=new ne,Od=new ne,Bd=new ne,zd=new bn,kd=new bn,Hd=new bn,Zs=class r{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Nr.subVectors(e,t),i.cross(Nr);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Nr.subVectors(i,t),ps.subVectors(n,t),Fd.subVectors(e,t);let o=Nr.dot(Nr),a=Nr.dot(ps),l=Nr.dot(Fd),c=ps.dot(ps),u=ps.dot(Fd),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,_=(o*u-a*l)*f;return s.set(1-d-_,_,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ms.x),l.addScaledVector(o,ms.y),l.addScaledVector(a,ms.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return zd.setScalar(0),kd.setScalar(0),Hd.setScalar(0),zd.fromBufferAttribute(e,t),kd.fromBufferAttribute(e,n),Hd.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(zd,s.x),o.addScaledVector(kd,s.y),o.addScaledVector(Hd,s.z),o}static isFrontFacing(e,t,n,i){return Nr.subVectors(n,t),ps.subVectors(e,t),Nr.cross(ps).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nr.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Nr.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;_a.subVectors(i,n),va.subVectors(s,n),Ud.subVectors(e,n);let l=_a.dot(Ud),c=va.dot(Ud);if(l<=0&&c<=0)return t.copy(n);Od.subVectors(e,i);let u=_a.dot(Od),h=va.dot(Od);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(_a,o);Bd.subVectors(e,s);let d=_a.dot(Bd),_=va.dot(Bd);if(_>=0&&d<=_)return t.copy(s);let p=d*c-l*_;if(p<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(va,a);let g=u*_-d*h;if(g<=0&&h-u>=0&&d-_>=0)return Rg.subVectors(s,i),a=(h-u)/(h-u+(d-_)),t.copy(i).addScaledVector(Rg,a);let m=1/(g+p+f);return o=p*m,a=f*m,t.copy(n).addScaledVector(_a,o).addScaledVector(va,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qr=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fr):Fr.fromBufferAttribute(s,o),Fr.applyMatrix4(e.matrixWorld),this.expandByPoint(Fr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_u.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_u.copy(n.boundingBox)),_u.applyMatrix4(e.matrixWorld),this.union(_u)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fr),Fr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Il),vu.subVectors(this.max,Il),xa.subVectors(e.a,Il),ya.subVectors(e.b,Il),Ma.subVectors(e.c,Il),Xs.subVectors(ya,xa),qs.subVectors(Ma,ya),wo.subVectors(xa,Ma);let t=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-wo.z,wo.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,wo.z,0,-wo.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-wo.y,wo.x,0];return!Vd(t,xa,ya,Ma,vu)||(t=[1,0,0,0,1,0,0,0,1],!Vd(t,xa,ya,Ma,vu))?!1:(xu.crossVectors(Xs,qs),t=[xu.x,xu.y,xu.z],Vd(t,xa,ya,Ma,vu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gs=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Fr=new ne,_u=new Qr,xa=new ne,ya=new ne,Ma=new ne,Xs=new ne,qs=new ne,wo=new ne,Il=new ne,vu=new ne,xu=new ne,To=new ne;function Vd(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){To.fromArray(r,s);let a=i.x*Math.abs(To.x)+i.y*Math.abs(To.y)+i.z*Math.abs(To.z),l=e.dot(To),c=t.dot(To),u=n.dot(To);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var vs=jy();function jy(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function e1(r){Math.abs(r)>65504&&dt("DataUtils.toHalfFloat(): Value out of range."),r=zt(r,-65504,65504),vs.floatView[0]=r;let e=vs.uint32View[0],t=e>>23&511;return vs.baseTable[t]+((e&8388607)>>vs.shiftTable[t])}function t1(r){let e=r>>10;return vs.uint32View[0]=vs.mantissaTable[vs.offsetTable[e]+(r&1023)]+vs.exponentTable[e],vs.floatView[0]}var kl=class{static toHalfFloat(e){return e1(e)}static fromHalfFloat(e){return t1(e)}},Jn=new ne,yu=new lt,n1=0,ni=class extends $r{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=g_,this.updateRanges=[],this.gpuType=Br,this.version=0,this._normalizationScale=e!==void 0?Ep(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yu.fromBufferAttribute(this,t),yu.applyMatrix3(e),this.setXY(t,yu.x,yu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix3(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hy(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vy(e,this.array)}};var Hl=class extends ni{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vl=class extends ni{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gn=class extends ni{constructor(e,t,n){super(new Float32Array(e),t,n)}},i1=new Qr,Dl=new ne,Gd=new ne,La=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):i1.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dl.subVectors(e,this.center);let t=Dl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Dl,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dl.copy(e.center).add(Gd)),this.expandByPoint(Dl.copy(e.center).sub(Gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},r1=0,Sr=new Kt,Wd=new Er,ba=new ne,hr=new Qr,Ll=new Qr,ui=new ne,Kn=class r extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=hc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(By(e)?Vl:Hl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new St().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sr.makeRotationFromQuaternion(e),this.applyMatrix4(Sr),this}rotateX(e){return Sr.makeRotationX(e),this.applyMatrix4(Sr),this}rotateY(e){return Sr.makeRotationY(e),this.applyMatrix4(Sr),this}rotateZ(e){return Sr.makeRotationZ(e),this.applyMatrix4(Sr),this}translate(e,t,n){return Sr.makeTranslation(e,t,n),this.applyMatrix4(Sr),this}scale(e,t,n){return Sr.makeScale(e,t,n),this.applyMatrix4(Sr),this}lookAt(e){return Wd.lookAt(e),Wd.updateMatrix(),this.applyMatrix4(Wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];hr.setFromBufferAttribute(s),this.morphTargetsRelative?(ui.addVectors(this.boundingBox.min,hr.min),this.boundingBox.expandByPoint(ui),ui.addVectors(this.boundingBox.max,hr.max),this.boundingBox.expandByPoint(ui)):(this.boundingBox.expandByPoint(hr.min),this.boundingBox.expandByPoint(hr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new La);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(hr.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ll.setFromBufferAttribute(a),this.morphTargetsRelative?(ui.addVectors(hr.min,Ll.min),hr.expandByPoint(ui),ui.addVectors(hr.max,Ll.max),hr.expandByPoint(ui)):(hr.expandByPoint(Ll.min),hr.expandByPoint(Ll.max))}hr.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)ui.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ui));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ui.fromBufferAttribute(a,c),l&&(ba.fromBufferAttribute(e,c),ui.add(ba)),i=Math.max(i,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new ne,l[M]=new ne;let u=new ne,h=new ne,f=new ne,d=new lt,_=new lt,p=new lt,g=new ne,m=new ne;function y(M,x,I){c[M]=c[x]=c[I]=1,u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),f.fromBufferAttribute(n,I),d.fromBufferAttribute(s,M),_.fromBufferAttribute(s,x),p.fromBufferAttribute(s,I),h.sub(u),f.sub(u),_.sub(d),p.sub(d);let P=1/(_.x*p.y-p.x*_.y);isFinite(P)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-_.y).multiplyScalar(P),m.copy(f).multiplyScalar(_.x).addScaledVector(h,-p.x).multiplyScalar(P),a[M].add(g),a[x].add(g),a[I].add(g),l[M].add(m),l[x].add(m),l[I].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let M=0,x=R.length;M<x;++M){let I=R[M],P=I.start,F=I.count;for(let C=P,U=P+F;C<U;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new ne,T=new ne,E=new ne,v=new ne;function S(M){E.fromBufferAttribute(i,M),v.copy(E);let x=a[M];b.copy(x),b.sub(E.multiplyScalar(E.dot(x))).normalize(),T.crossVectors(v,x);let P=T.dot(l[M])<0?-1:1;o.setXYZW(M,b.x,b.y,b.z,P)}for(let M=0,x=n.count;M<x;++M)c[M]&&S(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new ne,s=new ne,o=new ne,a=new ne,l=new ne,c=new ne,u=new ne,h=new ne;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),p=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,_=0;for(let p=0,g=l.length;p<g;p++){a.isInterleavedBufferAttribute?d=l[p]*a.data.stride+a.offset:d=l[p]*u;for(let m=0;m<u;m++)f[_++]=c[d++]}return new ni(f,u,h)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xd=new ne,s1=new ne,o1=new St,Ur=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xd.subVectors(n,t).cross(s1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Xd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||o1.getNormalMatrix(e),i=this.coplanarPoint(Xd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},a1=0,Po=class extends $r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=hc(),this.name="",this.type="Material",this.blending=Ua,this.side=eo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rp,this.blendDst=Uo,this.blendEquation=Fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fu,this.stencilZFail=Fu,this.stencilZPass=Fu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ur().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _s=new ne,qd=new ne,Mu=new ne,bu=new ne,Gl=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){qd.copy(e).add(t).multiplyScalar(.5),Mu.copy(t).sub(e).normalize(),bu.copy(this.origin).sub(qd);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Mu),a=bu.dot(this.direction),l=-bu.dot(Mu),c=bu.lengthSq(),u=Math.abs(1-o*o),h,f,d,_;if(u>0)if(h=o*l-a,f=o*a-l,_=s*u,h>=0)if(f>=-_)if(f<=_){let p=1/u;h*=p,f*=p,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(qd).addScaledVector(Mu,f),d}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),i=_s.dot(_s)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,_=t.x-o.x,p=t.y-o.y,g=t.z-o.z,m=n.x-o.x,y=n.y-o.y,R=n.z-o.z,b=Math.abs(l),T=Math.abs(c),E=Math.abs(u),v,S,M,x,I,P,F,C,U,z,B,ee;if(b>=T&&b>=E?(M=l,P=h,U=_,ee=m,l>=0?(v=c,S=u,x=f,I=d,F=p,C=g,z=y,B=R):(v=u,S=c,x=d,I=f,F=g,C=p,z=R,B=y)):T>=E?(M=c,P=f,U=p,ee=y,c>=0?(v=u,S=l,x=d,I=h,F=g,C=_,z=R,B=m):(v=l,S=u,x=h,I=d,F=_,C=g,z=m,B=R)):(M=u,P=d,U=g,ee=R,u>=0?(v=l,S=c,x=h,I=f,F=_,C=p,z=m,B=y):(v=c,S=l,x=f,I=h,F=p,C=_,z=y,B=m)),M===0)return null;let W=v/M,N=S/M,oe=1/M,Oe=x-W*P,qe=I-N*P,Q=F-W*U,ve=C-N*U,Te=z-W*ee,Ee=B-N*ee,Re=Te*ve-Ee*Q,ze=Oe*Ee-qe*Te,kt=Q*qe-ve*Oe;if(i){if(Re<0||ze<0||kt<0)return null}else if((Re<0||ze<0||kt<0)&&(Re>0||ze>0||kt>0))return null;let Ve=Re+ze+kt;if(Ve===0)return null;let at=oe*(Re*P+ze*U+kt*ee);return(Ve>0?at<0:at>0)?null:this.at(at/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ju=class extends Po{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Js,this.combine=sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cg=new Kt,Eo=new Gl,Su=new La,Pg=new ne,wu=new ne,Tu=new ne,Eu=new ne,Yd=new ne,Au=new ne,Ig=new ne,Ru=new ne,nn=class extends Er{constructor(e=new Kn,t=new Ju){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Au.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Yd.fromBufferAttribute(h,e),o?Au.addScaledVector(Yd,u):Au.addScaledVector(Yd.sub(t),u))}t.add(Au)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Su.copy(n.boundingSphere),Su.applyMatrix4(s),Eo.copy(e.ray).recast(e.near),!(Su.containsPoint(Eo.origin)===!1&&(Eo.intersectSphere(Su,Pg)===null||Eo.origin.distanceToSquared(Pg)>(e.far-e.near)**2))&&(Cg.copy(s).invert(),Eo.copy(e.ray).applyMatrix4(Cg),!(n.boundingBox!==null&&Eo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Eo)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,p=f.length;_<p;_++){let g=f[_],m=o[g.materialIndex],y=Math.max(g.start,d.start),R=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,T=R;b<T;b+=3){let E=a.getX(b),v=a.getX(b+1),S=a.getX(b+2);i=Cu(this,m,e,n,c,u,h,E,v,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let _=Math.max(0,d.start),p=Math.min(a.count,d.start+d.count);for(let g=_,m=p;g<m;g+=3){let y=a.getX(g),R=a.getX(g+1),b=a.getX(g+2);i=Cu(this,o,e,n,c,u,h,y,R,b),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,p=f.length;_<p;_++){let g=f[_],m=o[g.materialIndex],y=Math.max(g.start,d.start),R=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,T=R;b<T;b+=3){let E=b,v=b+1,S=b+2;i=Cu(this,m,e,n,c,u,h,E,v,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let _=Math.max(0,d.start),p=Math.min(l.count,d.start+d.count);for(let g=_,m=p;g<m;g+=3){let y=g,R=g+1,b=g+2;i=Cu(this,o,e,n,c,u,h,y,R,b),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function l1(r,e,t,n,i,s,o,a){let l;if(e.side===Wi?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===eo,a),l===null)return null;Ru.copy(a),Ru.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ru);return c<t.near||c>t.far?null:{distance:c,point:Ru.clone(),object:r}}function Cu(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,wu),r.getVertexPosition(l,Tu),r.getVertexPosition(c,Eu);let u=l1(r,e,t,n,wu,Tu,Eu,Ig);if(u){let h=new ne;Zs.getBarycoord(Ig,wu,Tu,Eu,h),i&&(u.uv=Zs.getInterpolatedAttribute(i,a,l,c,h,new lt)),s&&(u.uv1=Zs.getInterpolatedAttribute(s,a,l,c,h,new lt)),o&&(u.normal=Zs.getInterpolatedAttribute(o,a,l,c,h,new ne),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new ne,materialIndex:0};Zs.getNormal(wu,Tu,Eu,f.normal),u.face=f,u.barycoord=h}return u}var Io=class extends Gi{constructor(e=null,t=1,n=1,i,s,o,a,l,c=hi,u=hi,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wl=class extends ni{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ao=new La,c1=new lt(.5,.5),Pu=new ne,Do=class{constructor(e=new Ur,t=new Ur,n=new Ur,i=new Ur,s=new Ur,o=new Ur){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wr,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],_=s[8],p=s[9],g=s[10],m=s[11],y=s[12],R=s[13],b=s[14],T=s[15];if(i[0].setComponents(c-o,d-u,m-_,T-y).normalize(),i[1].setComponents(c+o,d+u,m+_,T+y).normalize(),i[2].setComponents(c+a,d+h,m+p,T+R).normalize(),i[3].setComponents(c-a,d-h,m-p,T-R).normalize(),n)i[4].setComponents(l,f,g,b).normalize(),i[5].setComponents(c-l,d-f,m-g,T-b).normalize();else if(i[4].setComponents(c-l,d-f,m-g,T-b).normalize(),t===wr)i[5].setComponents(c+l,d+f,m+g,T+b).normalize();else if(t===Ol)i[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ao)}intersectsSprite(e){Ao.center.set(0,0,0);let t=c1.distanceTo(e.center);return Ao.radius=.7071067811865476+t,Ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ao)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Pu.x=i.normal.x>0?e.max.x:e.min.x,Pu.y=i.normal.y>0?e.max.y:e.min.y,Pu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Pu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dg=new Kt,Ku=class r{constructor(){this.coordinateSystem=wr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Dg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Do),n[i].setFromProjectionMatrix(Dg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Do),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Xl=class extends Gi{constructor(e=[],t=Oo,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ql=class extends Gi{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Or=class extends Gi{constructor(e,t,n=pr,i,s,o,a=hi,l=hi,c,u=ys,h=1){if(u!==ys&&u!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yl=class extends Or{constructor(e,t=pr,n=Oo,i,s,o=hi,a=hi,l,c=ys){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zl=class extends Gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ii=class r extends Kn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new gn(c,3)),this.setAttribute("normal",new gn(u,3)),this.setAttribute("uv",new gn(h,2));function _(p,g,m,y,R,b,T,E,v,S,M){let x=b/v,I=T/S,P=b/2,F=T/2,C=E/2,U=v+1,z=S+1,B=0,ee=0,W=new ne;for(let N=0;N<z;N++){let oe=N*I-F;for(let Oe=0;Oe<U;Oe++){let qe=Oe*x-P;W[p]=qe*y,W[g]=oe*R,W[m]=C,c.push(W.x,W.y,W.z),W[p]=0,W[g]=0,W[m]=E>0?1:-1,u.push(W.x,W.y,W.z),h.push(Oe/v),h.push(1-N/S),B+=1}}for(let N=0;N<S;N++)for(let oe=0;oe<v;oe++){let Oe=f+oe+U*N,qe=f+oe+U*(N+1),Q=f+(oe+1)+U*(N+1),ve=f+(oe+1)+U*N;l.push(Oe,qe,ve),l.push(qe,Q,ve),ee+=6}a.addGroup(d,ee,M),d+=ee,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ri=class r extends Kn{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],f=[],d=[],_=0,p=[],g=n/2,m=0;y(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new gn(h,3)),this.setAttribute("normal",new gn(f,3)),this.setAttribute("uv",new gn(d,2));function y(){let b=new ne,T=new ne,E=0,v=(t-e)/n;for(let S=0;S<=s;S++){let M=[],x=S/s,I=x*(t-e)+e;for(let P=0;P<=i;P++){let F=P/i,C=F*l+a,U=Math.sin(C),z=Math.cos(C);T.x=I*U,T.y=-x*n+g,T.z=I*z,h.push(T.x,T.y,T.z),b.set(U,v,z).normalize(),f.push(b.x,b.y,b.z),d.push(F,1-x),M.push(_++)}p.push(M)}for(let S=0;S<i;S++)for(let M=0;M<s;M++){let x=p[M][S],I=p[M+1][S],P=p[M+1][S+1],F=p[M][S+1];(e>0||M!==0)&&(u.push(x,I,F),E+=3),(t>0||M!==s-1)&&(u.push(I,P,F),E+=3)}c.addGroup(m,E,0),m+=E}function R(b){let T=_,E=new lt,v=new ne,S=0,M=b===!0?e:t,x=b===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,g*x,0),f.push(0,x,0),d.push(.5,.5),_++;let I=_;for(let P=0;P<=i;P++){let C=P/i*l+a,U=Math.cos(C),z=Math.sin(C);v.x=M*z,v.y=g*x,v.z=M*U,h.push(v.x,v.y,v.z),f.push(0,x,0),E.x=U*.5+.5,E.y=z*.5*x+.5,d.push(E.x,E.y),_++}for(let P=0;P<i;P++){let F=T+P,C=I+P;b===!0?u.push(C,C+1,F):u.push(C+1,C,F),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jl=class r extends Kn{constructor(e=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=zt(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new ne,f=new lt,d=new ne,_=new ne,p=new ne,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:p.normalize(),l.push(p.x,p.y,p.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.x+=p.x,d.y+=p.y,d.z+=p.z,d.normalize(),l.push(d.x,d.y,d.z),p.copy(_)}for(let y=0;y<=t;y++){let R=n+y*u*i,b=Math.sin(R),T=Math.cos(R);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*b,h.y=e[E].y,h.z=e[E].x*T,o.push(h.x,h.y,h.z),f.x=y/t,f.y=E/(e.length-1),a.push(f.x,f.y);let v=l[3*E+0]*b,S=l[3*E+1],M=l[3*E+0]*T;c.push(v,S,M)}}for(let y=0;y<t;y++)for(let R=0;R<e.length-1;R++){let b=R+y*e.length,T=b,E=b+e.length,v=b+e.length+1,S=b+1;s.push(T,E,S),s.push(v,S,E)}this.setIndex(s),this.setAttribute("position",new gn(o,3)),this.setAttribute("uv",new gn(a,2)),this.setAttribute("normal",new gn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var Kl=class r extends Kn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],_=[],p=[],g=[];for(let m=0;m<u;m++){let y=m*f-o;for(let R=0;R<c;R++){let b=R*h-s;_.push(b,-y,0),p.push(0,0,1),g.push(R/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let R=y+c*m,b=y+c*(m+1),T=y+1+c*(m+1),E=y+1+c*m;d.push(R,b,E),d.push(b,T,E)}this.setIndex(d),this.setAttribute("position",new gn(_,3)),this.setAttribute("normal",new gn(p,3)),this.setAttribute("uv",new gn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var $l=class r extends Kn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new ne,f=new ne,d=[],_=[],p=[],g=[];for(let m=0;m<=n;m++){let y=[],R=m/n,b=o+R*a,T=e*Math.cos(b),E=Math.sqrt(e*e-T*T),v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let M=S/t,x=i+M*s;h.x=-E*Math.cos(x),h.y=T,h.z=E*Math.sin(x),_.push(h.x,h.y,h.z),f.copy(h).normalize(),p.push(f.x,f.y,f.z),g.push(M+v,1-R),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let R=u[m][y+1],b=u[m][y],T=u[m+1][y],E=u[m+1][y+1];(m!==0||o>0)&&d.push(R,b,E),(m!==n-1||l<Math.PI)&&d.push(b,T,E)}this.setIndex(d),this.setAttribute("position",new gn(_,3)),this.setAttribute("normal",new gn(p,3)),this.setAttribute("uv",new gn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ql=class r extends Kn{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],f=new ne,d=new ne,_=new ne;for(let p=0;p<=n;p++){let g=o+p/n*a;for(let m=0;m<=i;m++){let y=m/i*s;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),_.subVectors(d,f).normalize(),u.push(_.x,_.y,_.z),h.push(m/i),h.push(p/n)}}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let m=(i+1)*p+g-1,y=(i+1)*(p-1)+g-1,R=(i+1)*(p-1)+g,b=(i+1)*p+g;l.push(m,y,b),l.push(y,R,b)}this.setIndex(l),this.setAttribute("position",new gn(c,3)),this.setAttribute("normal",new gn(u,3)),this.setAttribute("uv",new gn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function zo(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Lg(i))i.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Lg(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ri(r){let e={};for(let t=0;t<r.length;t++){let n=zo(r[t]);for(let i in n)e[i]=n[i]}return e}function Lg(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function u1(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ap(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var S_={clone:zo,merge:Ri},h1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends Po{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h1,this.fragmentShader=f1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=u1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(i.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new ne().fromArray(i.value);break;case"v4":this.uniforms[n].value=new bn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new St().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$u=class extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qu=class extends Po{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ju=class extends Po{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sa(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Iu(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Ks=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eh=class extends Ks{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jd,endingEnd:Jd}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kd:s=e,a=2*t-n;break;case $d:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kd:o=e,l=2*n-t;break;case $d:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(i-t),p=_*_,g=p*_,m=-f*g+2*f*p-f*_,y=(1+f)*g+(-1.5-2*f)*p+(-.5+f)*_+1,R=(-1-d)*g+(1.5+d)*p+.5*_,b=d*g-d*p;for(let T=0;T!==a;++T)s[T]=m*o[u+T]+y*o[c+T]+R*o[l+T]+b*o[h+T];return s}},th=class extends Ks{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},nh=class extends Ks{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ih=class extends Ks{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let _=(n-t)/(i-t),p=1-_;for(let g=0;g!==a;++g)s[g]=o[c+g]*p+o[l+g]*_;return s}let f=a*2,d=e-1;for(let _=0;_!==a;++_){let p=o[c+_],g=o[l+_],m=d*f+_*2,y=h[m],R=h[m+1],b=e*f+_*2,T=u[b],E=u[b+1],v=p1(n,t,y,T,i);s[_]=w_(v,p,R,E,g)}return s}};function w_(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function d1(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function p1(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=w_(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=d1(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var fr=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Iu(e.settings)&&(n.settings={inTangents:Sa(e.settings.inTangents,Array),outTangents:Sa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ih(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fl:t=this.InterpolantFactoryMethodDiscrete;break;case Wu:t=this.InterpolantFactoryMethodLinear;break;case Nu:t=this.InterpolantFactoryMethodSmooth;break;case Zd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fl;case this.InterpolantFactoryMethodLinear:return Wu;case this.InterpolantFactoryMethodSmooth:return Nu;case this.InterpolantFactoryMethodBezier:return Zd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Iu(this.settings)&&(Ng(this.settings.inTangents,e),Ng(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Iu(this.settings)&&(Fg(this.settings.inTangents,e),Fg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){gt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){gt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&zy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){gt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Nu,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let _=0;_!==n;++_){let p=t[h+_];if(p!==t[f+_]||p!==t[d+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Iu(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ng(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Fg(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}fr.prototype.ValueTypeName="";fr.prototype.TimeBufferType=Float32Array;fr.prototype.ValueBufferType=Float32Array;fr.prototype.DefaultInterpolation=Wu;var $s=class extends fr{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Fl;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends fr{constructor(e,t,n,i){super(e,t,n,i)}};rh.prototype.ValueTypeName="color";var sh=class extends fr{constructor(e,t,n,i){super(e,t,n,i)}};sh.prototype.ValueTypeName="number";var oh=class extends Ks{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Tr.slerpFlat(s,0,o,c-a,o,c,l);return s}},jl=class extends fr{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}};jl.prototype.ValueTypeName="quaternion";jl.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends fr{constructor(e,t,n){super(e,t,n)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Fl;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends fr{constructor(e,t,n,i){super(e,t,n,i)}};ah.prototype.ValueTypeName="vector";var lh=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],_=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},T_=new lh,ch=class{constructor(e){this.manager=e!==void 0?e:T_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ch.DEFAULT_MATERIAL_NAME="__DEFAULT";var Du=new ne,Lu=new Tr,Jr=new ne,ec=class extends Er{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=wr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Du,Lu,Jr),Jr.x===1&&Jr.y===1&&Jr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Du,Lu,Jr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Du,Lu,Jr),Jr.x===1&&Jr.y===1&&Jr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Du,Lu,Jr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ys=new ne,Ug=new lt,Og=new lt,Hi=class extends ec{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xu*2*Math.atan(Math.tan(Ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z)}getViewSize(e,t){return this.getViewBounds(e,Ug,Og),t.subVectors(Og,Ug)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ad*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var js=class extends ec{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ms=class extends Kn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var wa=-90,Ta=1,Na=class extends Er{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Hi(wa,Ta,e,t);i.layers=this.layers,this.add(i);let s=new Hi(wa,Ta,e,t);s.layers=this.layers,this.add(s);let o=new Hi(wa,Ta,e,t);o.layers=this.layers,this.add(o);let a=new Hi(wa,Ta,e,t);a.layers=this.layers,this.add(a);let l=new Hi(wa,Ta,e,t);l.layers=this.layers,this.add(l);let c=new Hi(wa,Ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===wr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ol)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=p,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},uh=class extends Hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rp="\\[\\]\\.:\\/",m1=new RegExp("["+Rp+"]","g"),Cp="[^"+Rp+"]",g1="[^"+Rp.replace("\\.","")+"]",_1=/((?:WC+[\/:])*)/.source.replace("WC",Cp),v1=/(WCOD+)?/.source.replace("WCOD",g1),x1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cp),y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cp),M1=new RegExp("^"+_1+v1+x1+y1+"$"),b1=["material","materials","bones","map"],Qd=class{constructor(e,t,n){let i=n||Mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mn=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m1,"")}static parseTrackName(e){let t=M1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);b1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mn.Composite=Qd;Mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mn.prototype.GetterByBindingType=[Mn.prototype._getValue_direct,Mn.prototype._getValue_array,Mn.prototype._getValue_arrayElement,Mn.prototype._getValue_toArray];Mn.prototype.SetterByBindingTypeAndVersioning=[[Mn.prototype._setValue_direct,Mn.prototype._setValue_direct_setNeedsUpdate,Mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_array,Mn.prototype._setValue_array_setNeedsUpdate,Mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_arrayElement,Mn.prototype._setValue_arrayElement_setNeedsUpdate,Mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_fromArray,Mn.prototype._setValue_fromArray_setNeedsUpdate,Mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kE=new Float32Array(1);var Bg=new Kt,tc=class{constructor(e,t,n=0,i=1/0){this.ray=new Gl(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bg),this}intersectObject(e,t=!0,n=[]){return jd(e,this,n,t),n.sort(zg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)jd(e[i],this,n,t);return n.sort(zg),n}};function zg(r,e){return r.distance-e.distance}function jd(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)jd(s[o],e,t,!0)}}var ep=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function Pp(r,e,t,n){let i=S1(n);switch(t){case vp:return r*e;case rc:return r*e/i.components*i.byteLength;case _h:return r*e/i.components*i.byteLength;case to:return r*e*2/i.components*i.byteLength;case vh:return r*e*2/i.components*i.byteLength;case xp:return r*e*3/i.components*i.byteLength;case tr:return r*e*4/i.components*i.byteLength;case xh:return r*e*4/i.components*i.byteLength;case sc:case oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ac:case lc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Mh:case Sh:return Math.max(r,16)*Math.max(e,8)/4;case yh:case bh:return Math.max(r,8)*Math.max(e,8)/2;case wh:case Th:case Ah:case Rh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Eh:case cc:case Ch:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case zh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case kh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Wh:case Xh:case qh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Yh:case Zh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case uc:case Jh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S1(r){switch(r){case Xi:case pp:return{byteLength:1,components:1};case ka:case mp:case di:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case pr:case ph:case Br:return{byteLength:4,components:1};case gp:case _p:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Y_(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function T1(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){let _=h[f],p=h[d];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,h[f]=p)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let p=h[d];r.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var E1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A1=`#ifdef USE_ALPHAHASH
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
#endif`,R1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D1=`#ifdef USE_AOMAP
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
#endif`,L1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N1=`#ifdef USE_BATCHING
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
#endif`,F1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z1=`#ifdef USE_IRIDESCENCE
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
#endif`,k1=`#ifdef USE_BUMPMAP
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
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,J1=`#define PI 3.141592653589793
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
} // validated`,K1=`vec3 transformedNormal = objectNormal;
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
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tM="gl_FragColor = linearToOutputTexel( gl_FragColor );",nM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iM=`#ifdef USE_ENVMAP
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
#endif`,rM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sM=`#ifdef USE_ENVMAP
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
#endif`,oM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,aM=`#ifdef USE_ENVMAP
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
#endif`,lM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fM=`#ifdef USE_GRADIENTMAP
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
}`,dM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_M=`#ifdef USE_ENVMAP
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
#endif`,vM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bM=`PhysicalMaterial material;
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
#endif`,SM=`uniform sampler2D dfgLUT;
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
}`,wM=`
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
#endif`,TM=`#if defined( RE_IndirectDiffuse )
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
#endif`,EM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,RM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,NM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,FM=`#if defined( USE_POINTS_UV )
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
#endif`,UM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zM=`#if defined( USE_MORPHCOLORS )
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
#endif`,kM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HM=`#ifdef USE_MORPHTARGETS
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
#endif`,VM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,WM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,XM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ZM=`#ifdef USE_NORMALMAP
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
#endif`,JM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,KM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$M=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ib=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ob=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ub=`float getShadowMask() {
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
}`,hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fb=`#ifdef USE_SKINNING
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
#endif`,db=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pb=`#ifdef USE_SKINNING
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
#endif`,mb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_b=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xb=`#ifdef USE_TRANSMISSION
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
#endif`,yb=`#ifdef USE_TRANSMISSION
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
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eb=`uniform sampler2D t2D;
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
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rb=`uniform float backgroundBlurriness;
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
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`#include <common>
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
}`,Db=`#if DEPTH_PACKING == 3200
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
}`,Lb=`#define DISTANCE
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
}`,Nb=`#define DISTANCE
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ub=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ob=`uniform float scale;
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
}`,Bb=`uniform vec3 diffuse;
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
}`,zb=`#include <common>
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
}`,Hb=`#define LAMBERT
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
}`,Vb=`#define LAMBERT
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
}`,Gb=`#define MATCAP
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
}`,Wb=`#define MATCAP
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
}`,Xb=`#define NORMAL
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
}`,qb=`#define NORMAL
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
}`,Yb=`#define PHONG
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
}`,Zb=`#define PHONG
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
}`,Jb=`#define STANDARD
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
}`,Kb=`#define STANDARD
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
}`,$b=`#define TOON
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
}`,Qb=`#define TOON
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
}`,jb=`uniform float size;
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
}`,eS=`uniform vec3 diffuse;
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
}`,tS=`#include <common>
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
}`,nS=`uniform vec3 color;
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
}`,iS=`uniform float rotation;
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
}`,rS=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:E1,alphahash_pars_fragment:A1,alphamap_fragment:R1,alphamap_pars_fragment:C1,alphatest_fragment:P1,alphatest_pars_fragment:I1,aomap_fragment:D1,aomap_pars_fragment:L1,batching_pars_vertex:N1,batching_vertex:F1,begin_vertex:U1,beginnormal_vertex:O1,bsdfs:B1,iridescence_fragment:z1,bumpmap_pars_fragment:k1,clipping_planes_fragment:H1,clipping_planes_pars_fragment:V1,clipping_planes_pars_vertex:G1,clipping_planes_vertex:W1,color_fragment:X1,color_pars_fragment:q1,color_pars_vertex:Y1,color_vertex:Z1,common:J1,defaultnormal_vertex:K1,displacementmap_pars_vertex:$1,displacementmap_vertex:Q1,emissivemap_fragment:j1,emissivemap_pars_fragment:eM,colorspace_fragment:tM,colorspace_pars_fragment:nM,envmap_fragment:iM,envmap_common_pars_fragment:rM,envmap_pars_fragment:sM,envmap_pars_vertex:oM,envmap_physical_pars_fragment:_M,envmap_vertex:aM,fog_vertex:lM,fog_pars_vertex:cM,fog_fragment:uM,fog_pars_fragment:hM,gradientmap_pars_fragment:fM,lightmap_pars_fragment:dM,lights_lambert_fragment:pM,lights_lambert_pars_fragment:mM,lights_pars_begin:gM,lights_toon_fragment:vM,lights_toon_pars_fragment:xM,lights_phong_fragment:yM,lights_phong_pars_fragment:MM,lights_physical_fragment:bM,lights_physical_pars_fragment:SM,lights_fragment_begin:wM,lights_fragment_maps:TM,lights_fragment_end:EM,lightprobes_pars_fragment:AM,logdepthbuf_fragment:RM,logdepthbuf_pars_fragment:CM,logdepthbuf_pars_vertex:PM,logdepthbuf_vertex:IM,map_fragment:DM,map_pars_fragment:LM,map_particle_fragment:NM,map_particle_pars_fragment:FM,metalnessmap_fragment:UM,metalnessmap_pars_fragment:OM,morphinstance_vertex:BM,morphcolor_vertex:zM,morphnormal_vertex:kM,morphtarget_pars_vertex:HM,morphtarget_vertex:VM,normal_fragment_begin:GM,normal_fragment_maps:WM,normal_pars_fragment:XM,normal_pars_vertex:qM,normal_vertex:YM,normalmap_pars_fragment:ZM,clearcoat_normal_fragment_begin:JM,clearcoat_normal_fragment_maps:KM,clearcoat_pars_fragment:$M,iridescence_pars_fragment:QM,opaque_fragment:jM,packing:eb,premultiplied_alpha_fragment:tb,project_vertex:nb,dithering_fragment:ib,dithering_pars_fragment:rb,roughnessmap_fragment:sb,roughnessmap_pars_fragment:ob,shadowmap_pars_fragment:ab,shadowmap_pars_vertex:lb,shadowmap_vertex:cb,shadowmask_pars_fragment:ub,skinbase_vertex:hb,skinning_pars_vertex:fb,skinning_vertex:db,skinnormal_vertex:pb,specularmap_fragment:mb,specularmap_pars_fragment:gb,tonemapping_fragment:_b,tonemapping_pars_fragment:vb,transmission_fragment:xb,transmission_pars_fragment:yb,uv_pars_fragment:Mb,uv_pars_vertex:bb,uv_vertex:Sb,worldpos_vertex:wb,background_vert:Tb,background_frag:Eb,backgroundCube_vert:Ab,backgroundCube_frag:Rb,cube_vert:Cb,cube_frag:Pb,depth_vert:Ib,depth_frag:Db,distance_vert:Lb,distance_frag:Nb,equirect_vert:Fb,equirect_frag:Ub,linedashed_vert:Ob,linedashed_frag:Bb,meshbasic_vert:zb,meshbasic_frag:kb,meshlambert_vert:Hb,meshlambert_frag:Vb,meshmatcap_vert:Gb,meshmatcap_frag:Wb,meshnormal_vert:Xb,meshnormal_frag:qb,meshphong_vert:Yb,meshphong_frag:Zb,meshphysical_vert:Jb,meshphysical_frag:Kb,meshtoon_vert:$b,meshtoon_frag:Qb,points_vert:jb,points_frag:eS,shadow_vert:tS,shadow_frag:nS,sprite_vert:iS,sprite_frag:rS},Xe={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},ts={basic:{uniforms:Ri([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Ri([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Ri([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Ri([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Ri([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Ri([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Ri([Xe.points,Xe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Ri([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Ri([Xe.common,Xe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Ri([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Ri([Xe.sprite,Xe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Ri([Xe.common,Xe.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Ri([Xe.lights,Xe.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};ts.physical={uniforms:Ri([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Kh={r:0,b:0,g:0},sS=new Kt,Z_=new St;Z_.set(-1,0,0,0,1,0,0,0,1);function oS(r,e,t,n,i,s){let o=new Zt(0),a=i===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let R=y.isScene===!0?y.background:null;if(R&&R.isTexture){let b=y.backgroundBlurriness>0;R=e.get(R,b)}return R}function _(y){let R=!1,b=d(y);b===null?g(o,a):b&&b.isColor&&(g(b,1),R=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,R){let b=d(R);b&&b.isCubeTexture?(c===void 0&&(c=new nn(new ii(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:zo(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sS.makeRotationFromEuler(R.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Z_),c.material.toneMapped=Vt.getTransfer(b.colorSpace)!==tn,(u!==b||h!==b.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new nn(new Kl(2,2),new fi({name:"BackgroundMaterial",uniforms:zo(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:eo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(b.colorSpace)!==tn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,R){y.getRGB(Kh,Ap(r)),t.buffers.color.setClear(Kh.r,Kh.g,Kh.b,R,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,R=1){o.set(y),a=R,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:_,addToRenderList:p,dispose:m}}function aS(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(I,P,F,C,U){let z=!1,B=h(I,C,F,P);s!==B&&(s=B,c(s.object)),z=d(I,C,F,U),z&&_(I,C,F,U),U!==null&&e.update(U,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,b(I,P,F,C),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return r.createVertexArray()}function c(I){return r.bindVertexArray(I)}function u(I){return r.deleteVertexArray(I)}function h(I,P,F,C){let U=C.wireframe===!0,z=n[P.id];z===void 0&&(z={},n[P.id]=z);let B=I.isInstancedMesh===!0?I.id:0,ee=z[B];ee===void 0&&(ee={},z[B]=ee);let W=ee[F.id];W===void 0&&(W={},ee[F.id]=W);let N=W[U];return N===void 0&&(N=f(l()),W[U]=N),N}function f(I){let P=[],F=[],C=[];for(let U=0;U<t;U++)P[U]=0,F[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:C,object:I,attributes:{},index:null}}function d(I,P,F,C){let U=s.attributes,z=P.attributes,B=0,ee=F.getAttributes();for(let W in ee)if(ee[W].location>=0){let oe=U[W],Oe=z[W];if(Oe===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Oe=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Oe=I.instanceColor)),oe===void 0||oe.attribute!==Oe||Oe&&oe.data!==Oe.data)return!0;B++}return s.attributesNum!==B||s.index!==C}function _(I,P,F,C){let U={},z=P.attributes,B=0,ee=F.getAttributes();for(let W in ee)if(ee[W].location>=0){let oe=z[W];oe===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor));let Oe={};Oe.attribute=oe,oe&&oe.data&&(Oe.data=oe.data),U[W]=Oe,B++}s.attributes=U,s.attributesNum=B,s.index=C}function p(){let I=s.newAttributes;for(let P=0,F=I.length;P<F;P++)I[P]=0}function g(I){m(I,0)}function m(I,P){let F=s.newAttributes,C=s.enabledAttributes,U=s.attributeDivisors;F[I]=1,C[I]===0&&(r.enableVertexAttribArray(I),C[I]=1),U[I]!==P&&(r.vertexAttribDivisor(I,P),U[I]=P)}function y(){let I=s.newAttributes,P=s.enabledAttributes;for(let F=0,C=P.length;F<C;F++)P[F]!==I[F]&&(r.disableVertexAttribArray(F),P[F]=0)}function R(I,P,F,C,U,z,B){B===!0?r.vertexAttribIPointer(I,P,F,U,z):r.vertexAttribPointer(I,P,F,C,U,z)}function b(I,P,F,C){p();let U=C.attributes,z=F.getAttributes(),B=P.defaultAttributeValues;for(let ee in z){let W=z[ee];if(W.location>=0){let N=U[ee];if(N===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(N=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(N=I.instanceColor)),N!==void 0){let oe=N.normalized,Oe=N.itemSize,qe=e.get(N);if(qe===void 0)continue;let Q=qe.buffer,ve=qe.type,Te=qe.bytesPerElement,Ee=ve===r.INT||ve===r.UNSIGNED_INT||N.gpuType===ph;if(N.isInterleavedBufferAttribute){let Re=N.data,ze=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,kt=N.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve,Re.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)g(W.location+Ve);r.bindBuffer(r.ARRAY_BUFFER,Q);for(let Ve=0;Ve<W.locationSize;Ve++)R(W.location+Ve,Oe/W.locationSize,ve,oe,ze*Te,(kt+Oe/W.locationSize*Ve)*Te,Ee)}else{if(N.isInstancedBufferAttribute){for(let Re=0;Re<W.locationSize;Re++)m(W.location+Re,N.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Re=0;Re<W.locationSize;Re++)g(W.location+Re);r.bindBuffer(r.ARRAY_BUFFER,Q);for(let Re=0;Re<W.locationSize;Re++)R(W.location+Re,Oe/W.locationSize,ve,oe,Oe*Te,Oe/W.locationSize*Re*Te,Ee)}}else if(B!==void 0){let oe=B[ee];if(oe!==void 0)switch(oe.length){case 2:r.vertexAttrib2fv(W.location,oe);break;case 3:r.vertexAttrib3fv(W.location,oe);break;case 4:r.vertexAttrib4fv(W.location,oe);break;default:r.vertexAttrib1fv(W.location,oe)}}}}y()}function T(){M();for(let I in n){let P=n[I];for(let F in P){let C=P[F];for(let U in C){let z=C[U];for(let B in z)u(z[B].object),delete z[B];delete C[U]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let P=n[I.id];for(let F in P){let C=P[F];for(let U in C){let z=C[U];for(let B in z)u(z[B].object),delete z[B];delete C[U]}}delete n[I.id]}function v(I){for(let P in n){let F=n[P];for(let C in F){let U=F[C];if(U[I.id]===void 0)continue;let z=U[I.id];for(let B in z)u(z[B].object),delete z[B];delete U[I.id]}}}function S(I){for(let P in n){let F=n[P],C=I.isInstancedMesh===!0?I.id:0,U=F[C];if(U!==void 0){for(let z in U){let B=U[z];for(let ee in B)u(B[ee].object),delete B[ee];delete U[z]}delete F[C],Object.keys(F).length===0&&delete n[P]}}}function M(){x(),o=!0,s!==i&&(s=i,c(s.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:M,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:p,enableAttribute:g,disableUnusedAttributes:y}}function lS(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function cS(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==tr&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Xi&&v!==Br&&!S&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(dt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),R=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:_,maxTextureSize:p,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:b,maxSamples:T,samples:E}}function uS(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Ur,a=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let _=h.clippingPlanes,p=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!i||_===null||_.length===0||s&&!g)s?u(null):c();else{let y=s?0:n,R=y*4,b=m.clippingState||null;l.value=b,b=u(_,f,R,d);for(let T=0;T!==R;++T)b[T]=t[T];m.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){let p=h!==null?h.length:0,g=null;if(p!==0){if(g=l.value,_!==!0||g===null){let m=d+p*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,b=d;R!==p;++R,b+=4)o.copy(h[R]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,g}}var pc=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Xl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ii(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wi,blending:Lo});s.uniforms.tEquirect.value=t;let o=new nn(i,s),a=t.minFilter;return t.minFilter===dr&&(t.minFilter=Vn),new Na(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},E_=256,hS=3,fS=20,J_=256,K_=16,dS=3,pS=new ne,mS=new Zt,Qh=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Na(1,10,null),this._boxMesh=new nn(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=pS}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,p=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(e.background=l.getClearColor(mS));let g=new Na(n,i,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,e.background=p,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(E_,M_(e))}_fromTexture(e,t){e.mapping===Oo||e.mapping===za?this._setSize(e.image.length===0?E_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=A_(e,!1,!1),n=Math.log2(e)-hS;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=A_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Oo||e.mapping===za?(this._cubemapMaterial===null&&(this._cubemapMaterial=C_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=R_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gS(),this._integrationMaterial=_S());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/K_);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-dS)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(J_*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vS());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function A_(r,e,t){return new pc(r,{minFilter:dr,generateMipmaps:e,type:di,colorSpace:Ro,depthBuffer:t})}function mc(r,e,t){return new fi({name:r,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:Wi,blending:Lo,depthTest:!1,depthWrite:!1})}function gS(){return mc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${J_}u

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
	`)}function _S(){return mc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:K_}},`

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
	`)}function vS(){return mc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fS}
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
	`)}function R_(){return mc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function C_(){return mc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xS(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===hh||d===fh)if(e.has(f)){let _=e.get(f).texture;return a(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let p=new pc(_.height);return p.fromEquirectangularTexture(r,f),e.set(f,p),f.addEventListener("dispose",c),a(p.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,_=d===hh||d===fh,p=d===Oo||d===za;if(_||p){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Qh(r)),g=_?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return _&&y&&y.height>0||p&&y&&l(y)?(n===null&&(n=new Qh(r)),g=_?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===hh?f.mapping=Oo:d===fh&&(f.mapping=za),f}function l(f){let d=0,_=6;for(let p=0;p<_;p++)f[p]!==void 0&&d++;return d===_}function c(f){let d=f.target;d.removeEventListener("dispose",c);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function yS(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Nl("WebGLRenderer: "+n+" extension not supported."),i}}}function MS(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(_=>delete i[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",a),delete i[_.id],o.unregister(_);let p=s.get(_);p&&(e.remove(p),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,p){return i[p.id]!==void 0||(p.addEventListener("dispose",a),i[p.id]=new WeakRef(p),o.register(p,p.id,p),t.memory.geometries++),p}function u(_){let p=_.attributes;for(let g in p)e.update(p[g],r.ARRAY_BUFFER)}function h(_){let p=_.index,g=_.attributes.position,m=0;if(g===void 0)return;let y=p!==null?p.array.length:g.array.length/3-1,R=g.count>=65535?Vl:Hl,b=new R(Math.ceil(y/3)*6,1),T=b.array;if(p!==null){let v=p.array;m=p.version;for(let S=0,M=0;S<y;S+=3){let x=v[S+0],I=v[S+1],P=v[S+2];T[M++]=x,T[M++]=I,T[M++]=I,T[M++]=P,T[M++]=P,T[M++]=x}}else{m=g.version;for(let v=0,S=0;v<y;v+=3){let M=v+0,x=v+1,I=v+2;T[S++]=M,T[S++]=x,T[S++]=x,T[S++]=I,T[S++]=I,T[S++]=M}}b.version=m;let E=s.get(_);E&&e.remove(E),s.set(_,b)}function f(_){let p=s.get(_);if(p){let g=_.index;g!==null&&p.version<g.version&&h(_)}else h(_);return s.get(_)}function d(){for(let _ in i){let p=i[_].deref();p!==void 0&&l(p)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function bS(r,e,t){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){r.drawElements(n,f,s,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(r.drawElementsInstanced(n,f,s,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,d);let p=0;for(let g=0;g<d;g++)p+=f[g];t.update(p,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function SS(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function wS(r,e,t){let n=new WeakMap,i=new bn;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],R=0;d===!0&&(R=1),_===!0&&(R=2),p===!0&&(R=3);let b=a.attributes.position.count*R,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*T*4*h),v=new zl(E,b,T,h);v.type=Br,v.needsUpdate=!0;let S=R*4;for(let x=0;x<h;x++){let I=g[x],P=m[x],F=y[x],C=b*T*4*x;for(let U=0;U<I.count;U++){let z=U*S;d===!0&&(i.fromBufferAttribute(I,U),E[C+z+0]=i.x,E[C+z+1]=i.y,E[C+z+2]=i.z,E[C+z+3]=0),_===!0&&(i.fromBufferAttribute(P,U),E[C+z+4]=i.x,E[C+z+5]=i.y,E[C+z+6]=i.z,E[C+z+7]=0),p===!0&&(i.fromBufferAttribute(F,U),E[C+z+8]=i.x,E[C+z+9]=i.y,E[C+z+10]=i.z,E[C+z+11]=F.itemSize===4?i.w:1)}}f={count:h,texture:v,size:new lt(b,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let p=0;p<c.length;p++)d+=c[p];let _=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function TS(r,e,t,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var ES={[op]:"LINEAR_TONE_MAPPING",[ap]:"REINHARD_TONE_MAPPING",[lp]:"CINEON_TONE_MAPPING",[cp]:"ACES_FILMIC_TONE_MAPPING",[hp]:"AGX_TONE_MAPPING",[fp]:"NEUTRAL_TONE_MAPPING",[up]:"CUSTOM_TONE_MAPPING"};function AS(r,e,t,n,i,s){let o=new Bn(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Kn;u.setAttribute("position",new gn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gn([0,2,0,0,2,0],2));let h=new $u({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nn(u,h),d=new js(-1,1,1,-1,0,1),_=null,p=null,g=!1,m,y=null,R=[],b=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let v=0;v<R.length;v++){let S=R[v];S.setSize&&S.setSize(T,E)}},this.setEffects=function(T){R=T,b=R.length>0&&R[0].isRenderPass===!0;let E=o.width,v=o.height;R.length>0&&a===null&&(a=new Bn(E,v,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(E,v,{type:di,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&R.some(M=>M.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Or(E,v),s===!0&&(c.format=bs,c.type=Bo)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let M=0;M<R.length;M++){let x=R[M];x.setSize&&x.setSize(E,v),S&&x.needsDepthTexture===!0&&x.setDepthTexture&&x.setDepthTexture(c)}},this.begin=function(T,E){if(g||T.toneMapping===jr&&R.length===0)return!1;if(y=E,E!==null){let v=E.width,S=E.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return b===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=jr,!0},this.hasRenderPass=function(){return b},this.end=function(T,E){T.toneMapping=m,g=!0;let v=o,S=a;for(let M=0;M<R.length;M++){let x=R[M];x.enabled!==!1&&(x.render(T,S,v,E),x.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(_!==T.outputColorSpace||p!==T.toneMapping){_=T.outputColorSpace,p=T.toneMapping,h.defines={},Vt.getTransfer(_)===tn&&(h.defines.SRGB_TRANSFER="");let M=ES[p];M&&(h.defines[M]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(y),T.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var $_=new Gi,Q_=new Or(1,1),j_=new Yl(1),ev=new zl,tv=new Zu,nv=new Xl,P_=[],I_=[],D_=new Float32Array(16),L_=new Float32Array(9),N_=new Float32Array(4);function Ga(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=P_[i];if(s===void 0&&(s=new Float32Array(i),P_[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function si(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function oi(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ef(r,e){let t=I_[e];t===void 0&&(t=new Int32Array(e),I_[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function RS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function CS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(si(t,e))return;r.uniform2fv(this.addr,e),oi(t,e)}}function PS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(si(t,e))return;r.uniform3fv(this.addr,e),oi(t,e)}}function IS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(si(t,e))return;r.uniform4fv(this.addr,e),oi(t,e)}}function DS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(si(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),oi(t,e)}else{if(si(t,n))return;N_.set(n),r.uniformMatrix2fv(this.addr,!1,N_),oi(t,n)}}function LS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(si(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),oi(t,e)}else{if(si(t,n))return;L_.set(n),r.uniformMatrix3fv(this.addr,!1,L_),oi(t,n)}}function NS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(si(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),oi(t,e)}else{if(si(t,n))return;D_.set(n),r.uniformMatrix4fv(this.addr,!1,D_),oi(t,n)}}function FS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function US(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(si(t,e))return;r.uniform2iv(this.addr,e),oi(t,e)}}function OS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(si(t,e))return;r.uniform3iv(this.addr,e),oi(t,e)}}function BS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(si(t,e))return;r.uniform4iv(this.addr,e),oi(t,e)}}function zS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function kS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(si(t,e))return;r.uniform2uiv(this.addr,e),oi(t,e)}}function HS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(si(t,e))return;r.uniform3uiv(this.addr,e),oi(t,e)}}function VS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(si(t,e))return;r.uniform4uiv(this.addr,e),oi(t,e)}}function tf(r){return r.version===0&&(r.compareFunction=Sp,r.needsUpdate=!0),r}function GS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=tf(Q_):s=$_,t.setTexture2D(e||s,i)}function WS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tv,i)}function XS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=tf(j_):s=nv,t.setTextureCube(e||s,i)}function qS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ev,i)}function YS(r){switch(r){case 5126:return RS;case 35664:return CS;case 35665:return PS;case 35666:return IS;case 35674:return DS;case 35675:return LS;case 35676:return NS;case 5124:case 35670:return FS;case 35667:case 35671:return US;case 35668:case 35672:return OS;case 35669:case 35673:return BS;case 5125:return zS;case 36294:return kS;case 36295:return HS;case 36296:return VS;case 35678:case 36198:case 36298:case 36306:case 35682:return GS;case 35679:case 36299:case 36307:return WS;case 35680:case 36300:case 36308:case 36293:return XS;case 36289:case 36303:case 36311:case 36292:return qS}}function ZS(r,e){r.uniform1fv(this.addr,e)}function JS(r,e){let t=Ga(e,this.size,2);r.uniform2fv(this.addr,t)}function KS(r,e){let t=Ga(e,this.size,3);r.uniform3fv(this.addr,t)}function $S(r,e){let t=Ga(e,this.size,4);r.uniform4fv(this.addr,t)}function QS(r,e){let t=Ga(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function jS(r,e){let t=Ga(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ew(r,e){let t=Ga(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function tw(r,e){r.uniform1iv(this.addr,e)}function nw(r,e){r.uniform2iv(this.addr,e)}function iw(r,e){r.uniform3iv(this.addr,e)}function rw(r,e){r.uniform4iv(this.addr,e)}function sw(r,e){r.uniform1uiv(this.addr,e)}function ow(r,e){r.uniform2uiv(this.addr,e)}function aw(r,e){r.uniform3uiv(this.addr,e)}function lw(r,e){r.uniform4uiv(this.addr,e)}function cw(r,e,t){let n=this.cache,i=e.length,s=ef(t,i);si(n,s)||(r.uniform1iv(this.addr,s),oi(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=tf(Q_):o=$_;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function uw(r,e,t){let n=this.cache,i=e.length,s=ef(t,i);si(n,s)||(r.uniform1iv(this.addr,s),oi(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||tv,s[o])}function hw(r,e,t){let n=this.cache,i=e.length,s=ef(t,i);si(n,s)||(r.uniform1iv(this.addr,s),oi(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=tf(j_):o=nv;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function fw(r,e,t){let n=this.cache,i=e.length,s=ef(t,i);si(n,s)||(r.uniform1iv(this.addr,s),oi(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ev,s[o])}function dw(r){switch(r){case 5126:return ZS;case 35664:return JS;case 35665:return KS;case 35666:return $S;case 35674:return QS;case 35675:return jS;case 35676:return ew;case 5124:case 35670:return tw;case 35667:case 35671:return nw;case 35668:case 35672:return iw;case 35669:case 35673:return rw;case 5125:return sw;case 36294:return ow;case 36295:return aw;case 36296:return lw;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return hw;case 36289:case 36303:case 36311:case 36292:return fw}}var Lp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=YS(t.type)}},Np=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dw(t.type)}},Fp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Ip=/(\w+)(\])?(\[|\.)?/g;function F_(r,e){r.seq.push(e),r.map[e.id]=e}function pw(r,e,t){let n=r.name,i=n.length;for(Ip.lastIndex=0;;){let s=Ip.exec(n),o=Ip.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){F_(t,c===void 0?new Lp(a,r,e):new Np(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new Fp(a),F_(t,h)),t=h}}}var Va=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);pw(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function U_(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var mw=37297,gw=0;function _w(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var O_=new St;function vw(r){Vt._getMatrix(O_,Vt.workingColorSpace,r);let e=`mat3( ${O_.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(r)){case Ul:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function B_(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+_w(r.getShaderSource(e),a)}else return s}function xw(r,e){let t=vw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yw={[op]:"Linear",[ap]:"Reinhard",[lp]:"Cineon",[cp]:"ACESFilmic",[hp]:"AgX",[fp]:"Neutral",[up]:"Custom"};function Mw(r,e){let t=yw[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $h=new ne;function bw(){Vt.getLuminanceCoefficients($h);let r=$h.x.toFixed(4),e=$h.y.toFixed(4),t=$h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function ww(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tw(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function dc(r){return r!==""}function z_(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function k_(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ew=/^[ \t]*#include +<([\w\d./]+)>/gm;function Up(r){return r.replace(Ew,Aw)}function Aw(r,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Up(t)}var Rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H_(r){return r.replace(Rw,Cw)}function Cw(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function V_(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}var Pw={[nc]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function Iw(r){return Pw[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dw={[za]:"ENVMAP_MODE_REFRACTION"};function Lw(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Dw[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nw={[sp]:"ENVMAP_BLENDING_MULTIPLY",[s_]:"ENVMAP_BLENDING_MIX",[o_]:"ENVMAP_BLENDING_ADD"};function Fw(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Nw[r.combine]||"ENVMAP_BLENDING_NONE"}function Uw(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Iw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Lw(t),h=Fw(t),f=Sw(t),d=ww(s),_=i.createProgram(),p,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(dc).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(dc).join(`
`),g.length>0&&(g+=`
`)):(p=[V_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),g=[V_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jr?"#define TONE_MAPPING":"",t.toneMapping!==jr?Lt.tonemapping_pars_fragment:"",t.toneMapping!==jr?Mw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,xw("linearToOutputTexel",t.outputColorSpace),bw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dc).join(`
`)),o=Up(o),o=z_(o,t),o=k_(o,t),a=Up(a),a=z_(a,t),a=k_(a,t),o=H_(o),a=H_(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===wp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+p+o,R=m+g+a,b=U_(i,i.VERTEX_SHADER,y),T=U_(i,i.FRAGMENT_SHADER,R);i.attachShader(_,b),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(x){if(r.debug.checkShaderErrors){let I=i.getProgramInfoLog(_)||"",P=i.getShaderInfoLog(b)||"",F=i.getShaderInfoLog(T)||"",C=I.trim(),U=P.trim(),z=F.trim(),B=!0,ee=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,b,T);else{let W=B_(i,b,"vertex"),N=B_(i,T,"fragment");gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+C+`
`+W+`
`+N)}else C!==""?dt("WebGLProgram: Program Info Log:",C):(U===""||z==="")&&(ee=!1);ee&&(x.diagnostics={runnable:B,programLog:C,vertexShader:{log:U,prefix:p},fragmentShader:{log:z,prefix:g}})}i.deleteShader(b),i.deleteShader(T),v=new Va(i,_),S=Tw(i,_)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,mw)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gw++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}var Ow=0,Op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bp(e),t.set(e,n)),n}},Bp=class{constructor(e){this.id=Ow++,this.code=e,this.usedTimes=0}};function Bw(r){return r===to||r===cc||r===uc}function zw(r,e,t,n,i,s){let o=new Ia,a=new Op,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,S,M,x,I,P){let F=x.fog,C=I.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?x.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||U,z),ee=f[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&dt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let N=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,oe=N!==void 0?N.length:0,Oe=0;C.morphAttributes.position!==void 0&&(Oe=1),C.morphAttributes.normal!==void 0&&(Oe=2),C.morphAttributes.color!==void 0&&(Oe=3);let qe,Q,ve,Te;if(ee){let fe=ts[ee];qe=fe.vertexShader,Q=fe.fragmentShader}else{qe=v.vertexShader,Q=v.fragmentShader;let fe=a.getVertexShaderStage(v),We=a.getFragmentShaderStage(v);a.update(v,fe,We),ve=fe.id,Te=We.id}let Ee=r.getRenderTarget(),Re=r.state.buffers.depth.getReversed(),ze=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,Ve=!!v.map,at=!!v.matcap,Be=!!B,Ze=Be&&B.isPMREMTexture===!0,Tt=!!v.aoMap,xt=!!v.lightMap,j=!!v.bumpMap&&v.wireframe===!1,wt=!!v.normalMap,nt=!!v.displacementMap,qt=!!v.emissiveMap,It=!!v.metalnessMap,dn=!!v.roughnessMap,Rn=v.anisotropy>0,G=v.clearcoat>0,Wt=v.diffuseRoughness>0,ht=v.dispersion>0,Je=v.retroreflectivity>0,Pe=v.iridescence>0,Bt=v.sheen>0,it=v.transmission>0,ct=Rn&&!!v.anisotropyMap,L=G&&!!v.clearcoatMap,w=G&&!!v.clearcoatNormalMap,Y=G&&!!v.clearcoatRoughnessMap,we=Wt&&!!v.diffuseRoughnessMap,me=Pe&&!!v.iridescenceMap,Le=Pe&&!!v.iridescenceThicknessMap,Fe=Bt&&!!v.sheenColorMap,J=Bt&&!!v.sheenRoughnessMap,ue=!!v.specularMap,ge=!!v.specularColorMap,O=!!v.specularIntensityMap,ce=it&&!!v.transmissionMap,re=it&&!!v.thicknessMap,De=!!v.gradientMap,Ae=!!v.alphaMap,Ne=v.alphaTest>0,Me=!!v.alphaHash,he=!!v.extensions,pe=jr;v.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(pe=r.toneMapping);let de=Ze?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ue={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:qe,fragmentShader:Q,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:Te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:ze,instancingColor:ze&&I.instanceColor!==null,instancingMorph:ze&&I.morphTexture!==null,outputColorSpace:Ee===null?r.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ve,matcap:at,envMap:Be,envMapMode:Be&&B.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?de.length-1:null,envMapSize:Ze?de[0].width:null,aoMap:Tt,lightMap:xt,bumpMap:j,normalMap:wt,displacementMap:nt,emissiveMap:qt,normalMapObjectSpace:wt&&v.normalMapType===c_,normalMapTangentSpace:wt&&v.normalMapType===yp,packedNormalMap:wt&&v.normalMapType===yp&&Bw(v.normalMap.format),metalnessMap:It,roughnessMap:dn,anisotropy:Rn,anisotropyMap:ct,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:Wt,diffuseRoughnessMap:we,dispersion:ht,retroreflection:Je,iridescence:Pe,iridescenceMap:me,iridescenceThicknessMap:Le,sheen:Bt,sheenColorMap:Fe,sheenRoughnessMap:J,specularMap:ue,specularColorMap:ge,specularIntensityMap:O,transmission:it,transmissionMap:ce,thicknessMap:re,gradientMap:De,opaque:v.transparent===!1&&v.blending===Ua&&v.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Ne,alphaHash:Me,combine:v.combine,mapUv:Ve&&d(v.map.channel),aoMapUv:Tt&&d(v.aoMap.channel),lightMapUv:xt&&d(v.lightMap.channel),bumpMapUv:j&&d(v.bumpMap.channel),normalMapUv:wt&&d(v.normalMap.channel),displacementMapUv:nt&&d(v.displacementMap.channel),emissiveMapUv:qt&&d(v.emissiveMap.channel),metalnessMapUv:It&&d(v.metalnessMap.channel),roughnessMapUv:dn&&d(v.roughnessMap.channel),anisotropyMapUv:ct&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(v.sheenRoughnessMap.channel),specularMapUv:ue&&d(v.specularMap.channel),specularColorMapUv:ge&&d(v.specularColorMap.channel),specularIntensityMapUv:O&&d(v.specularIntensityMap.channel),transmissionMapUv:ce&&d(v.transmissionMap.channel),thicknessMapUv:re&&d(v.thicknessMap.channel),alphaMapUv:Ae&&d(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(wt||Rn),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Ve||Ae),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&wt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Re,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Oe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(fe=>fe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&M.length>0,shadowMapType:r.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ve&&v.map.isVideoTexture===!0&&Vt.getTransfer(v.map.colorSpace)===tn,decodeVideoTextureEmissive:qt&&v.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(v.emissiveMap.colorSpace)===tn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===zn,flipSided:v.side===Wi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:he&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&v.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let M in v.defines)S.push(M),S.push(v.defines[M]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v),S.push(r.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let S=f[v.type],M;if(S){let x=ts[S];M=S_.clone(x.uniforms)}else M=v.uniforms;return M}function R(v,S){let M=u.get(S);return M!==void 0?++M.usedTimes:(M=new Uw(r,S,v,i),c.push(M),u.set(S,M)),M}function b(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:E}}function kw(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Hw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function G_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function W_(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,_,p,g,m){let y=r[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:_,materialVariant:o(f),groupOrder:p,renderOrder:f.renderOrder,z:g,group:m},r[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=_,y.materialVariant=o(f),y.groupOrder=p,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function l(f,d,_,p,g,m,y){y.reversedDepth===!0&&(g=-g);let R=a(f,d,_,p,g,m);_.transmission>0?n.push(R):_.transparent===!0?i.push(R):t.push(R)}function c(f,d,_,p,g,m){let y=a(f,d,_,p,g,m);_.transmission>0?n.unshift(y):_.transparent===!0?i.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||Hw),n.length>1&&n.sort(d||G_),i.length>1&&i.sort(d||G_)}function h(){for(let f=e,d=r.length;f<d;f++){let _=r[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:h,sort:u}}function Vw(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new W_,r.set(n,[o])):i>=s.length?(o=new W_,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Gw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new Zt};break;case"SpotLight":t={position:new ne,direction:new ne,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":t={color:new Zt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return r[e.id]=t,t}}}function Ww(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Xw=0;function qw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Yw(r){let e=new Gw,t=Ww(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ne);let i=new ne,s=new Kt,o=new Kt;function a(c){let u=0,h=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,_=0,p=0,g=0,m=0,y=0,R=0,b=0,T=0,E=0,v=0,S=0,M=0,x=0;c.sort(qw);for(let P=0,F=c.length;P<F;P++){let C=c[P],U=C.color,z=C.intensity,B=C.distance,ee=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===to?ee=C.shadow.map.texture:ee=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=U.r*z,h+=U.g*z,f+=U.b*z;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],z);x++}else if(C.isSunLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let N=C.shadow,oe=t.get(C);oe.shadowIntensity=N.intensity,oe.shadowBias=N.bias,oe.shadowNormalBias=N.normalBias,oe.shadowRadius=N.radius,oe.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[_]=oe,n.sunShadowMap[_]=ee;let Oe=N.getViewportCount();for(let qe=0;qe<Oe;qe++)n.sunShadowMatrix[p+qe]=N.getMatrix(qe),n.sunShadowCascade[p+qe]=N._cascadeData[qe];p+=Oe,_++}n.sun[d]=W,d++}else if(C.isDirectionalLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let N=C.shadow,oe=t.get(C);oe.shadowIntensity=N.intensity,oe.shadowBias=N.bias,oe.shadowNormalBias=N.normalBias,oe.shadowRadius=N.radius,oe.shadowMapSize=N.mapSize,n.directionalShadow[g]=oe,n.directionalShadowMap[g]=ee,n.directionalShadowMatrix[g]=C.shadow.matrix,T++}n.directional[g]=W,g++}else if(C.isSpotLight){let W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(U).multiplyScalar(z),W.distance=B,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[y]=W;let N=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,N.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[y]=N.matrix,C.castShadow){let oe=t.get(C);oe.shadowIntensity=N.intensity,oe.shadowBias=N.bias,oe.shadowNormalBias=N.normalBias,oe.shadowRadius=N.radius,oe.shadowMapSize=N.mapSize,n.spotShadow[y]=oe,n.spotShadowMap[y]=ee,v++}y++}else if(C.isRectAreaLight){let W=e.get(C);W.color.copy(U).multiplyScalar(z),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[R]=W,R++}else if(C.isPointLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let N=C.shadow,oe=t.get(C);oe.shadowIntensity=N.intensity,oe.shadowBias=N.bias,oe.shadowNormalBias=N.normalBias,oe.shadowRadius=N.radius,oe.shadowMapSize=N.mapSize,oe.shadowCameraNear=N.camera.near,oe.shadowCameraFar=N.camera.far,n.pointShadow[m]=oe,n.pointShadowMap[m]=ee,n.pointShadowMatrix[m]=C.shadow.matrix,E++}n.point[m]=W,m++}else if(C.isHemisphereLight){let W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(z),W.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[b]=W,b++}}R>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==R||I.hemiLength!==b||I.numSunShadows!==_||I.numDirectionalShadows!==T||I.numPointShadows!==E||I.numSpotShadows!==v||I.numSpotMaps!==S||I.numLightProbes!==x)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=R,n.point.length=m,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=x,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=y,I.rectAreaLength=R,I.hemiLength=b,I.numSunShadows=_,I.numDirectionalShadows=T,I.numPointShadows=E,I.numSpotShadows=v,I.numSpotMaps=S,I.numLightProbes=x,n.version=Xw++)}function l(c,u){let h=0,f=0,d=0,_=0,p=0,g=0,m=u.matrixWorldInverse;for(let y=0,R=c.length;y<R;y++){let b=c[y];if(b.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),h++}else if(b.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),f++}else if(b.isSpotLight){let T=n.spot[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),_++}else if(b.isRectAreaLight){let T=n.rectArea[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function X_(r){let e=new Yw(r),t=[],n=[],i=[];function s(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Zw(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new X_(r),e.set(i,[a])):s>=o.length?(a=new X_(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kw=`uniform sampler2D shadow_pass;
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
}`,$w=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],Qw=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],q_=new Kt,fc=new ne,Dp=new ne;function jw(r,e,t){let n=new Do,i=new lt,s=new lt,o=new bn,a=new Qu,l=new ju,c={},u=t.maxTextureSize,h={[eo]:Wi,[Wi]:eo,[zn]:zn},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Jw,fragmentShader:Kw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new Kn;_.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new nn(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let m=this.type;this.render=function(E,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Vg&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nc);let M=r.getRenderTarget(),x=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),P=r.state;P.setBlending(Lo),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=m!==this.type;F&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(U=>U.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,U=E.length;C<U;C++){let z=E[C],B=z.shadow;if(B===void 0){dt("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let ee=B.getFrameExtents();i.multiply(ee),s.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ee.x),i.x=s.x*ee.x,B.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ee.y),i.y=s.y*ee.y,B.mapSize.y=s.y));let W=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Fa){if(z.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Bn(i.x,i.y,{format:to,type:di,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new Or(i.x,i.y,Br),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=ys,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hi,B.map.depthTexture.magFilter=hi}else z.isPointLight?(B.map=new pc(i.x),B.map.depthTexture=new Yl(i.x,pr)):(B.map=new Bn(i.x,i.y),B.map.depthTexture=new Or(i.x,i.y,pr)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=ys,this.type===nc?(B.map.depthTexture.compareFunction=W?bp:Mp,B.map.depthTexture.minFilter=Vn,B.map.depthTexture.magFilter=Vn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hi,B.map.depthTexture.magFilter=hi);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let N=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,S);let oe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let Oe=0;Oe<N;Oe++){let qe=B.getCamera(Oe);if(z.isPointLight){let Q=B.camera,ve=B.matrix,Te=z.distance||Q.far;Te!==Q.far&&(Q.far=Te,Q.updateProjectionMatrix()),fc.setFromMatrixPosition(z.matrixWorld),Q.position.copy(fc),Dp.copy(Q.position),Dp.add($w[Oe]),Q.up.copy(Qw[Oe]),Q.lookAt(Dp),Q.updateMatrixWorld(),ve.makeTranslation(-fc.x,-fc.y,-fc.z),q_.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(q_,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,Oe),r.clear();else{Oe===0&&(r.setRenderTarget(B.map),r.clear());let Q=B.getViewport(Oe);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),P.viewport(o)}n=B.getFrustum(Oe),b(v,S,qe,z,oe,this.type)}B.isPointLightShadow!==!0&&this.type===Fa&&y(B,S),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(M,x,I)};function y(E,v){let S=e.update(p);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Bn(i.x,i.y,{format:to,type:di}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(v,null,S,f,p,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(v,null,S,d,p,null)}function R(E,v,S,M){let x=null,I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)x=I;else if(x=S.isPointLight===!0?l:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=x.uuid,F=v.uuid,C=c[P];C===void 0&&(C={},c[P]=C);let U=C[F];U===void 0&&(U=x.clone(),C[F]=U,v.addEventListener("dispose",T)),x=U}if(x.visible=v.visible,x.wireframe=v.wireframe,M===Fa?x.side=v.shadowSide!==null?v.shadowSide:v.side:x.side=v.shadowSide!==null?v.shadowSide:h[v.side],x.alphaMap=v.alphaMap,x.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,x.map=v.map,x.clipShadows=v.clipShadows,x.clippingPlanes=v.clippingPlanes,x.clipIntersection=v.clipIntersection,x.displacementMap=v.displacementMap,x.displacementScale=v.displacementScale,x.displacementBias=v.displacementBias,x.wireframeLinewidth=v.wireframeLinewidth,x.linewidth=v.linewidth,S.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let P=r.properties.get(x);P.light=S}return x}function b(E,v,S,M,x,I){if(E.visible===!1)return;if(E.layers.test(x)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Fa)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let C=e.update(E),U=E.material;if(Array.isArray(U)){let z=C.groups;for(let B=0,ee=z.length;B<ee;B++){let W=z[B],N=U[W.materialIndex];if(N&&N.visible){let oe=R(E,N,M,I);E.onBeforeShadow(r,E,v,S,C,oe,W),r.renderBufferDirect(S,null,C,oe,E,W),E.onAfterShadow(r,E,v,S,C,oe,W)}}}else if(U.visible){let z=R(E,U,M,I);E.onBeforeShadow(r,E,v,S,C,z,null),r.renderBufferDirect(S,null,C,z,E,null),E.onAfterShadow(r,E,v,S,C,z,null)}}let F=E.children;for(let C=0,U=F.length;C<U;C++)b(F[C],v,S,M,x,I)}function T(E){E.target.removeEventListener("dispose",T);for(let S in c){let M=c[S],x=E.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}function eT(r,e){function t(){let O=!1,ce=new bn,re=null,De=new bn(0,0,0,0);return{setMask:function(Ae){re!==Ae&&!O&&(r.colorMask(Ae,Ae,Ae,Ae),re=Ae)},setLocked:function(Ae){O=Ae},setClear:function(Ae,Ne,Me,he,pe){pe===!0&&(Ae*=he,Ne*=he,Me*=he),ce.set(Ae,Ne,Me,he),De.equals(ce)===!1&&(r.clearColor(Ae,Ne,Me,he),De.copy(ce))},reset:function(){O=!1,re=null,De.set(-1,0,0,0)}}}function n(){let O=!1,ce=!1,re=null,De=null,Ae=null;return{setReversed:function(Ne){if(ce!==Ne){let Me=e.get("EXT_clip_control");Ne?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),ce=Ne;let he=Ae;Ae=null,this.setClear(he)}},getReversed:function(){return ce},setTest:function(Ne){Ne?Re(r.DEPTH_TEST):ze(r.DEPTH_TEST)},setMask:function(Ne){re!==Ne&&!O&&(r.depthMask(Ne),re=Ne)},setFunc:function(Ne){if(ce&&(Ne=y_[Ne]),De!==Ne){switch(Ne){case Uu:r.depthFunc(r.NEVER);break;case Ou:r.depthFunc(r.ALWAYS);break;case Bu:r.depthFunc(r.LESS);break;case Aa:r.depthFunc(r.LEQUAL);break;case zu:r.depthFunc(r.EQUAL);break;case ku:r.depthFunc(r.GEQUAL);break;case Hu:r.depthFunc(r.GREATER);break;case Vu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}De=Ne}},setLocked:function(Ne){O=Ne},setClear:function(Ne){Ae!==Ne&&(Ae=Ne,ce&&(Ne=1-Ne),r.clearDepth(Ne))},reset:function(){O=!1,re=null,De=null,Ae=null,ce=!1}}}function i(){let O=!1,ce=null,re=null,De=null,Ae=null,Ne=null,Me=null,he=null,pe=null;return{setTest:function(de){O||(de?Re(r.STENCIL_TEST):ze(r.STENCIL_TEST))},setMask:function(de){ce!==de&&!O&&(r.stencilMask(de),ce=de)},setFunc:function(de,Ue,fe){(re!==de||De!==Ue||Ae!==fe)&&(r.stencilFunc(de,Ue,fe),re=de,De=Ue,Ae=fe)},setOp:function(de,Ue,fe){(Ne!==de||Me!==Ue||he!==fe)&&(r.stencilOp(de,Ue,fe),Ne=de,Me=Ue,he=fe)},setLocked:function(de){O=de},setClear:function(de){pe!==de&&(r.clearStencil(de),pe=de)},reset:function(){O=!1,ce=null,re=null,De=null,Ae=null,Ne=null,Me=null,he=null,pe=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,_=[],p=null,g=!1,m=null,y=null,R=null,b=null,T=null,E=null,v=null,S=new Zt(0,0,0),M=0,x=!1,I=null,P=null,F=null,C=null,U=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=ee>=2);let N=null,oe={},Oe=r.getParameter(r.SCISSOR_BOX),qe=r.getParameter(r.VIEWPORT),Q=new bn().fromArray(Oe),ve=new bn().fromArray(qe);function Te(O,ce,re,De){let Ae=new Uint8Array(4),Ne=r.createTexture();r.bindTexture(O,Ne),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Me=0;Me<re;Me++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(ce,0,r.RGBA,1,1,De,0,r.RGBA,r.UNSIGNED_BYTE,Ae):r.texImage2D(ce+Me,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ae);return Ne}let Ee={};Ee[r.TEXTURE_2D]=Te(r.TEXTURE_2D,r.TEXTURE_2D,1),Ee[r.TEXTURE_CUBE_MAP]=Te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[r.TEXTURE_2D_ARRAY]=Te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ee[r.TEXTURE_3D]=Te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Re(r.DEPTH_TEST),o.setFunc(Aa),j(!1),wt(tp),Re(r.CULL_FACE),Tt(Lo);function Re(O){u[O]!==!0&&(r.enable(O),u[O]=!0)}function ze(O){u[O]!==!1&&(r.disable(O),u[O]=!1)}function kt(O,ce){return f[O]!==ce?(r.bindFramebuffer(O,ce),f[O]=ce,O===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ce),O===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ve(O,ce){let re=_,De=!1;if(O){re=d.get(ce),re===void 0&&(re=[],d.set(ce,re));let Ae=O.textures;if(re.length!==Ae.length||re[0]!==r.COLOR_ATTACHMENT0){for(let Ne=0,Me=Ae.length;Ne<Me;Ne++)re[Ne]=r.COLOR_ATTACHMENT0+Ne;re.length=Ae.length,De=!0}}else re[0]!==r.BACK&&(re[0]=r.BACK,De=!0);De&&r.drawBuffers(re)}function at(O){return p!==O?(r.useProgram(O),p=O,!0):!1}let Be={[Fo]:r.FUNC_ADD,[Gg]:r.FUNC_SUBTRACT,[Wg]:r.FUNC_REVERSE_SUBTRACT};Be[Xg]=r.MIN,Be[qg]=r.MAX;let Ze={[Yg]:r.ZERO,[Ba]:r.ONE,[Zg]:r.SRC_COLOR,[rp]:r.SRC_ALPHA,[e_]:r.SRC_ALPHA_SATURATE,[Qg]:r.DST_COLOR,[Kg]:r.DST_ALPHA,[Jg]:r.ONE_MINUS_SRC_COLOR,[Uo]:r.ONE_MINUS_SRC_ALPHA,[jg]:r.ONE_MINUS_DST_COLOR,[$g]:r.ONE_MINUS_DST_ALPHA,[t_]:r.CONSTANT_COLOR,[n_]:r.ONE_MINUS_CONSTANT_COLOR,[i_]:r.CONSTANT_ALPHA,[r_]:r.ONE_MINUS_CONSTANT_ALPHA};function Tt(O,ce,re,De,Ae,Ne,Me,he,pe,de){if(O===Lo){g===!0&&(ze(r.BLEND),g=!1);return}if(g===!1&&(Re(r.BLEND),g=!0),O!==Oa){if(O!==m||de!==x){if((y!==Fo||T!==Fo)&&(r.blendEquation(r.FUNC_ADD),y=Fo,T=Fo),de)switch(O){case Ua:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case No:r.blendFunc(r.ONE,r.ONE);break;case np:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ip:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:gt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ua:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case No:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case np:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ip:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",O);break}R=null,b=null,E=null,v=null,S.set(0,0,0),M=0,m=O,x=de}return}Ae=Ae||ce,Ne=Ne||re,Me=Me||De,(ce!==y||Ae!==T)&&(r.blendEquationSeparate(Be[ce],Be[Ae]),y=ce,T=Ae),(re!==R||De!==b||Ne!==E||Me!==v)&&(r.blendFuncSeparate(Ze[re],Ze[De],Ze[Ne],Ze[Me]),R=re,b=De,E=Ne,v=Me),(he.equals(S)===!1||pe!==M)&&(r.blendColor(he.r,he.g,he.b,pe),S.copy(he),M=pe),m=O,x=!1}function xt(O,ce){O.side===zn?ze(r.CULL_FACE):Re(r.CULL_FACE);let re=O.side===Wi;ce&&(re=!re),j(re),O.blending===Ua&&O.transparent===!1?Tt(Lo):Tt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let De=O.stencilWrite;a.setTest(De),De&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),qt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Re(r.SAMPLE_ALPHA_TO_COVERAGE):ze(r.SAMPLE_ALPHA_TO_COVERAGE)}function j(O){I!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),I=O)}function wt(O){O!==kg?(Re(r.CULL_FACE),O!==P&&(O===tp?r.cullFace(r.BACK):O===Hg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ze(r.CULL_FACE),P=O}function nt(O){O!==F&&(B&&r.lineWidth(O),F=O)}function qt(O,ce,re){O?(Re(r.POLYGON_OFFSET_FILL),(C!==ce||U!==re)&&(C=ce,U=re,o.getReversed()&&(ce=-ce,re=-re),r.polygonOffset(ce,re))):ze(r.POLYGON_OFFSET_FILL)}function It(O){O?Re(r.SCISSOR_TEST):ze(r.SCISSOR_TEST)}function dn(O){O===void 0&&(O=r.TEXTURE0+z-1),N!==O&&(r.activeTexture(O),N=O)}function Rn(O,ce,re){re===void 0&&(N===null?re=r.TEXTURE0+z-1:re=N);let De=oe[re];De===void 0&&(De={type:void 0,texture:void 0},oe[re]=De),(De.type!==O||De.texture!==ce)&&(N!==re&&(r.activeTexture(re),N=re),r.bindTexture(O,ce||Ee[O]),De.type=O,De.texture=ce)}function G(){let O=oe[N];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Wt(){try{r.compressedTexImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function ht(){try{r.compressedTexImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function Je(){try{r.texSubImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function Pe(){try{r.texSubImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function Bt(){try{r.compressedTexSubImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function it(){try{r.compressedTexSubImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function ct(){try{r.texStorage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function L(){try{r.texStorage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function w(){try{r.texImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function Y(){try{r.texImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function we(O){return h[O]!==void 0?h[O]:r.getParameter(O)}function me(O,ce){h[O]!==ce&&(r.pixelStorei(O,ce),h[O]=ce)}function Le(O){Q.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Q.copy(O))}function Fe(O){ve.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),ve.copy(O))}function J(O,ce){let re=c.get(ce);re===void 0&&(re=new WeakMap,c.set(ce,re));let De=re.get(O);De===void 0&&(De=r.getUniformBlockIndex(ce,O.name),r.uniformBlockBinding(ce,De,De),re.set(O,De))}function ue(O,ce,re){let Ae=c.get(ce).get(O);l[Ae]!==re&&(r.bindBufferBase(r.UNIFORM_BUFFER,Ae,re),l[Ae]=re)}function ge(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},N=null,oe={},f={},l={},d=new WeakMap,_=[],p=null,g=!1,m=null,y=null,R=null,b=null,T=null,E=null,v=null,S=new Zt(0,0,0),M=0,x=!1,I=null,P=null,F=null,C=null,U=null,Q.set(0,0,r.canvas.width,r.canvas.height),ve.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Re,disable:ze,bindFramebuffer:kt,drawBuffers:Ve,useProgram:at,setBlending:Tt,setMaterial:xt,setFlipSided:j,setCullFace:wt,setLineWidth:nt,setPolygonOffset:qt,setScissorTest:It,activeTexture:dn,bindTexture:Rn,unbindTexture:G,compressedTexImage2D:Wt,compressedTexImage3D:ht,texImage2D:w,texImage3D:Y,pixelStorei:me,getParameter:we,updateUBOMapping:J,uniformBlockBinding:ue,texStorage2D:ct,texStorage3D:L,texSubImage2D:Je,texSubImage3D:Pe,compressedTexSubImage2D:Bt,compressedTexSubImage3D:it,scissor:Le,viewport:Fe,reset:ge}}function tT(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap,h=new Set,f,d=new WeakMap,_=new Set,p=new FinalizationRegistry(L=>_.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return g?new OffscreenCanvas(L,w):Bl("canvas")}function y(L,w,Y){let we=1,me=ct(L);if((me.width>Y||me.height>Y)&&(we=Y/Math.max(me.width,me.height)),we<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Le=Math.floor(we*me.width),Fe=Math.floor(we*me.height);f===void 0&&(f=m(Le,Fe));let J=w?m(Le,Fe):f;return J.width=Le,J.height=Fe,J.getContext("2d").drawImage(L,0,0,Le,Fe),dt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Le+"x"+Fe+")."),J}else return"data"in L&&dt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function R(L){return L.generateMipmaps}function b(L){r.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(L,w,Y,we,me,Le=!1){if(L!==null){if(r[L]!==void 0)return r[L];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Fe;we&&(Fe=e.get("EXT_texture_norm16"),Fe||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===r.RED&&(Y===r.FLOAT&&(J=r.R32F),Y===r.HALF_FLOAT&&(J=r.R16F),Y===r.UNSIGNED_BYTE&&(J=r.R8),Y===r.UNSIGNED_SHORT&&Fe&&(J=Fe.R16_EXT),Y===r.SHORT&&Fe&&(J=Fe.R16_SNORM_EXT)),w===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(J=r.R8UI),Y===r.UNSIGNED_SHORT&&(J=r.R16UI),Y===r.UNSIGNED_INT&&(J=r.R32UI),Y===r.BYTE&&(J=r.R8I),Y===r.SHORT&&(J=r.R16I),Y===r.INT&&(J=r.R32I)),w===r.RG&&(Y===r.FLOAT&&(J=r.RG32F),Y===r.HALF_FLOAT&&(J=r.RG16F),Y===r.UNSIGNED_BYTE&&(J=r.RG8),Y===r.UNSIGNED_SHORT&&Fe&&(J=Fe.RG16_EXT),Y===r.SHORT&&Fe&&(J=Fe.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(J=r.RG8UI),Y===r.UNSIGNED_SHORT&&(J=r.RG16UI),Y===r.UNSIGNED_INT&&(J=r.RG32UI),Y===r.BYTE&&(J=r.RG8I),Y===r.SHORT&&(J=r.RG16I),Y===r.INT&&(J=r.RG32I)),w===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(J=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(J=r.RGB16UI),Y===r.UNSIGNED_INT&&(J=r.RGB32UI),Y===r.BYTE&&(J=r.RGB8I),Y===r.SHORT&&(J=r.RGB16I),Y===r.INT&&(J=r.RGB32I)),w===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),Y===r.UNSIGNED_INT&&(J=r.RGBA32UI),Y===r.BYTE&&(J=r.RGBA8I),Y===r.SHORT&&(J=r.RGBA16I),Y===r.INT&&(J=r.RGBA32I)),w===r.RGB&&(Y===r.UNSIGNED_SHORT&&Fe&&(J=Fe.RGB16_EXT),Y===r.SHORT&&Fe&&(J=Fe.RGB16_SNORM_EXT),Y===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),Y===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),w===r.RGBA){let ue=Le?Ul:Vt.getTransfer(me);Y===r.FLOAT&&(J=r.RGBA32F),Y===r.HALF_FLOAT&&(J=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(J=ue===tn?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT&&Fe&&(J=Fe.RGBA16_EXT),Y===r.SHORT&&Fe&&(J=Fe.RGBA16_SNORM_EXT),Y===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(L,w){let Y;return L?w===null||w===pr||w===Bo?Y=r.DEPTH24_STENCIL8:w===Br?Y=r.DEPTH32F_STENCIL8:w===ka&&(Y=r.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===pr||w===Bo?Y=r.DEPTH_COMPONENT24:w===Br?Y=r.DEPTH_COMPONENT32F:w===ka&&(Y=r.DEPTH_COMPONENT16),Y}function S(L,w){return R(L)===!0||L.isFramebufferTexture&&L.minFilter!==hi&&L.minFilter!==Vn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function M(L){let w=new WeakRef(L);n.get(L).__ref=w,_.add(w),p.register(L,w,w)}function x(L){let w=n.get(L).__ref;w!==void 0&&(_.delete(w),p.unregister(w))}function I(L){F(L.target)}function P(L){C(L.target)}function F(L){L.removeEventListener("dispose",I),x(L),z(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function C(L){L.removeEventListener("dispose",P),x(L),ee(L)}function U(){for(let L of _){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):F(w))}_.clear(),h.clear()}function z(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Y=L.source,we=d.get(Y);if(we){let me=we[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&B(L),Object.keys(we).length===0&&d.delete(Y)}n.remove(L)}function B(L){let w=n.get(L);r.deleteTexture(w.__webglTexture);let Y=L.source,we=d.get(Y);delete we[w.__cacheKey],o.memory.textures--}function ee(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&F(Y),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let Le=0;Le<w.__webglFramebuffer[me].length;Le++)r.deleteFramebuffer(w.__webglFramebuffer[me][Le]);else r.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)r.deleteFramebuffer(w.__webglFramebuffer[me]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let we=L.textures;for(let me=0,Le=we.length;me<Le;me++){let Fe=n.get(we[me]);Fe.__webglTexture&&(r.deleteTexture(Fe.__webglTexture),o.memory.textures--),n.remove(we[me])}n.remove(L)}let W=0;function N(){W=0}function oe(){return W}function Oe(L){W=L}function qe(){let L=W;return L>=i.maxTextures&&dt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,L}function Q(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function ve(L,w){let Y=n.get(L);if(L.isVideoTexture&&Bt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let we=L.image;if(we===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Y,L,w);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+w)}function Te(L,w){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){xt(Y,L,w);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+w)}function Ee(L,w){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){xt(Y,L,w);return}t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+w)}function Re(L,w){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){j(Y,L,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+w)}let ze={[Ra]:r.REPEAT,[Vi]:r.CLAMP_TO_EDGE,[Gu]:r.MIRRORED_REPEAT},kt={[hi]:r.NEAREST,[a_]:r.NEAREST_MIPMAP_NEAREST,[ic]:r.NEAREST_MIPMAP_LINEAR,[Vn]:r.LINEAR,[dh]:r.LINEAR_MIPMAP_NEAREST,[dr]:r.LINEAR_MIPMAP_LINEAR},Ve={[h_]:r.NEVER,[Sp]:r.ALWAYS,[f_]:r.LESS,[Mp]:r.LEQUAL,[d_]:r.EQUAL,[bp]:r.GEQUAL,[p_]:r.GREATER,[m_]:r.NOTEQUAL};function at(L,w){if(w.type===Br&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Vn||w.magFilter===dh||w.magFilter===ic||w.magFilter===dr||w.minFilter===Vn||w.minFilter===dh||w.minFilter===ic||w.minFilter===dr)&&dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,ze[w.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,ze[w.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,ze[w.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,kt[w.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,kt[w.minFilter]),w.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===hi||w.minFilter!==ic&&w.minFilter!==dr||w.type===Br&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Be(L,w){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",I),M(w));let we=w.source,me=d.get(we);me===void 0&&(me={},d.set(we,me));let Le=Q(w);if(Le!==L.__cacheKey){me[Le]===void 0&&(me[Le]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),me[Le].usedTimes++;let Fe=me[L.__cacheKey];Fe!==void 0&&(me[L.__cacheKey].usedTimes--,Fe.usedTimes===0&&B(w)),L.__cacheKey=Le,L.__webglTexture=me[Le].texture}return Y}function Ze(L,w,Y){return Math.floor(Math.floor(L/Y)/w)}function Tt(L,w,Y,we){let Le=L.updateRanges;if(Le.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,Y,we,w.data);else{Le.sort((O,ce)=>O.start-ce.start);let Fe=0;for(let O=1;O<Le.length;O++){let ce=Le[Fe],re=Le[O],De=ce.start+ce.count,Ae=Ze(re.start,w.width,4),Ne=Ze(ce.start,w.width,4);re.start<=De+1&&Ae===Ne&&Ze(re.start+re.count-1,w.width,4)===Ae?ce.count=Math.max(ce.count,re.start+re.count-ce.start):(++Fe,Le[Fe]=re)}Le.length=Fe+1;let J=t.getParameter(r.UNPACK_ROW_LENGTH),ue=t.getParameter(r.UNPACK_SKIP_PIXELS),ge=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let O=0,ce=Le.length;O<ce;O++){let re=Le[O],De=Math.floor(re.start/4),Ae=Math.ceil(re.count/4),Ne=De%w.width,Me=Math.floor(De/w.width),he=Ae,pe=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(r.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(r.TEXTURE_2D,0,Ne,Me,he,pe,Y,we,w.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,J),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(r.UNPACK_SKIP_ROWS,ge)}}function xt(L,w,Y){let we=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(we=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(we=r.TEXTURE_3D);let me=Be(L,w),Le=w.source;t.bindTexture(we,L.__webglTexture,r.TEXTURE0+Y);let Fe=n.get(Le);if(Le.version!==Fe.__version||me===!0){if(t.activeTexture(r.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let pe=Vt.getPrimaries(Vt.workingColorSpace),de=w.colorSpace===Ss?null:Vt.getPrimaries(w.colorSpace),Ue=w.colorSpace===Ss||pe===de?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let ue=y(w.image,!1,i.maxTextureSize);ue=it(w,ue);let ge=s.convert(w.format,w.colorSpace),O=s.convert(w.type),ce=E(w.internalFormat,ge,O,w.normalized,w.colorSpace,w.isVideoTexture);at(we,w);let re,De=w.mipmaps,Ae=w.isVideoTexture!==!0,Ne=Fe.__version===void 0||me===!0,Me=Le.dataReady,he=S(w,ue);if(w.isDepthTexture)ce=v(w.format===bs,w.type),Ne&&(Ae?t.texStorage2D(r.TEXTURE_2D,1,ce,ue.width,ue.height):t.texImage2D(r.TEXTURE_2D,0,ce,ue.width,ue.height,0,ge,O,null));else if(w.isDataTexture)if(De.length>0){Ae&&Ne&&t.texStorage2D(r.TEXTURE_2D,he,ce,De[0].width,De[0].height);for(let pe=0,de=De.length;pe<de;pe++)re=De[pe],Ae?Me&&t.texSubImage2D(r.TEXTURE_2D,pe,0,0,re.width,re.height,ge,O,re.data):t.texImage2D(r.TEXTURE_2D,pe,ce,re.width,re.height,0,ge,O,re.data);w.generateMipmaps=!1}else Ae?(Ne&&t.texStorage2D(r.TEXTURE_2D,he,ce,ue.width,ue.height),Me&&Tt(w,ue,ge,O)):t.texImage2D(r.TEXTURE_2D,0,ce,ue.width,ue.height,0,ge,O,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ae&&Ne&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,ce,De[0].width,De[0].height,ue.depth);for(let pe=0,de=De.length;pe<de;pe++)if(re=De[pe],w.format!==tr)if(ge!==null)if(Ae){if(Me)if(w.layerUpdates.size>0){let Ue=Pp(re.width,re.height,w.format,w.type);for(let fe of w.layerUpdates){let We=re.data.subarray(fe*Ue/re.data.BYTES_PER_ELEMENT,(fe+1)*Ue/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pe,0,0,fe,re.width,re.height,1,ge,We)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,ue.depth,ge,re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,pe,ce,re.width,re.height,ue.depth,0,re.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Me&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,ue.depth,ge,O,re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,pe,ce,re.width,re.height,ue.depth,0,ge,O,re.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ae&&Ne&&t.texStorage2D(r.TEXTURE_2D,he,ce,De[0].width,De[0].height);for(let pe=0,de=De.length;pe<de;pe++)re=De[pe],w.format!==tr?ge!==null?Ae?Me&&t.compressedTexSubImage2D(r.TEXTURE_2D,pe,0,0,re.width,re.height,ge,re.data):t.compressedTexImage2D(r.TEXTURE_2D,pe,ce,re.width,re.height,0,re.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Me&&t.texSubImage2D(r.TEXTURE_2D,pe,0,0,re.width,re.height,ge,O,re.data):t.texImage2D(r.TEXTURE_2D,pe,ce,re.width,re.height,0,ge,O,re.data)}else if(w.isDataArrayTexture)if(Ae){if(Ne&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,ce,ue.width,ue.height,ue.depth),Me)if(w.layerUpdates.size>0){let pe=Pp(ue.width,ue.height,w.format,w.type);for(let de of w.layerUpdates){let Ue=ue.data.subarray(de*pe/ue.data.BYTES_PER_ELEMENT,(de+1)*pe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,de,ue.width,ue.height,1,ge,O,Ue)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ge,O,ue.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ce,ue.width,ue.height,ue.depth,0,ge,O,ue.data);else if(w.isData3DTexture)Ae?(Ne&&t.texStorage3D(r.TEXTURE_3D,he,ce,ue.width,ue.height,ue.depth),Me&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ge,O,ue.data)):t.texImage3D(r.TEXTURE_3D,0,ce,ue.width,ue.height,ue.depth,0,ge,O,ue.data);else if(w.isFramebufferTexture){if(Ne)if(Ae)t.texStorage2D(r.TEXTURE_2D,he,ce,ue.width,ue.height);else{let pe=ue.width,de=ue.height;for(let Ue=0;Ue<he;Ue++)t.texImage2D(r.TEXTURE_2D,Ue,ce,pe,de,0,ge,O,null),pe>>=1,de>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){let pe=r.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ue.parentNode!==pe){pe.appendChild(ue),h.add(w),pe.onpaint=de=>{let Ue=de.changedElements;for(let fe of h)Ue.includes(fe.image)&&(fe.needsUpdate=!0)},pe.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ue);else{let Ue=r.RGBA,fe=r.RGBA,We=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ue,fe,We,ue)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(De.length>0){if(Ae&&Ne){let pe=ct(De[0]);t.texStorage2D(r.TEXTURE_2D,he,ce,pe.width,pe.height)}for(let pe=0,de=De.length;pe<de;pe++)re=De[pe],Ae?Me&&t.texSubImage2D(r.TEXTURE_2D,pe,0,0,ge,O,re):t.texImage2D(r.TEXTURE_2D,pe,ce,ge,O,re);w.generateMipmaps=!1}else if(Ae){if(Ne){let pe=ct(ue);t.texStorage2D(r.TEXTURE_2D,he,ce,pe.width,pe.height)}Me&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ge,O,ue)}else t.texImage2D(r.TEXTURE_2D,0,ce,ge,O,ue);R(w)&&w.mipmapsAutoUpdate===!0&&b(we),Fe.__version=Le.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function j(L,w,Y){if(w.image.length!==6)return;let we=Be(L,w),me=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+Y);let Le=n.get(me);if(me.version!==Le.__version||we===!0){t.activeTexture(r.TEXTURE0+Y);let Fe=Vt.getPrimaries(Vt.workingColorSpace),J=w.colorSpace===Ss?null:Vt.getPrimaries(w.colorSpace),ue=w.colorSpace===Ss||Fe===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,O=w.image[0]&&w.image[0].isDataTexture,ce=[];for(let fe=0;fe<6;fe++)!ge&&!O?ce[fe]=y(w.image[fe],!0,i.maxCubemapSize):ce[fe]=O?w.image[fe].image:w.image[fe],ce[fe]=it(w,ce[fe]);let re=ce[0],De=s.convert(w.format,w.colorSpace),Ae=s.convert(w.type),Ne=E(w.internalFormat,De,Ae,w.normalized,w.colorSpace),Me=w.isVideoTexture!==!0,he=Le.__version===void 0||we===!0,pe=me.dataReady,de=S(w,re);at(r.TEXTURE_CUBE_MAP,w);let Ue;if(w.isDepthTexture){if(Ne=v(w.format===bs,w.type),he)if(Me)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Ne,re.width,re.height);else for(let fe=0;fe<6;fe++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ne,re.width,re.height,0,De,Ae,null)}else if(ge){Me&&he&&t.texStorage2D(r.TEXTURE_CUBE_MAP,de,Ne,re.width,re.height);for(let fe=0;fe<6;fe++){Ue=ce[fe].mipmaps;for(let We=0;We<Ue.length;We++){let Et=Ue[We];w.format!==tr?De!==null?Me?pe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We,0,0,Et.width,Et.height,De,Et.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We,Ne,Et.width,Et.height,0,Et.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?pe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We,0,0,Et.width,Et.height,De,Ae,Et.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We,Ne,Et.width,Et.height,0,De,Ae,Et.data)}}}else{if(Ue=w.mipmaps,Me&&he){Ue.length>0&&de++;let fe=ct(ce[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,de,Ne,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(O){Me?pe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ce[fe].width,ce[fe].height,De,Ae,ce[fe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ne,ce[fe].width,ce[fe].height,0,De,Ae,ce[fe].data);for(let We=0;We<Ue.length;We++){let ft=Ue[We].image[fe].image;Me?pe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We+1,0,0,ft.width,ft.height,De,Ae,ft.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We+1,Ne,ft.width,ft.height,0,De,Ae,ft.data)}}else{Me?pe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,De,Ae,ce[fe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ne,De,Ae,ce[fe]);for(let We=0;We<Ue.length;We++){let Et=Ue[We];Me?pe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We+1,0,0,De,Ae,Et.image[fe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,We+1,Ne,De,Ae,Et.image[fe])}}}R(w)&&w.mipmapsAutoUpdate===!0&&b(r.TEXTURE_CUBE_MAP),Le.__version=me.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function wt(L,w,Y,we,me,Le){let Fe=s.convert(Y.format,Y.colorSpace),J=s.convert(Y.type),ue=E(Y.internalFormat,Fe,J,Y.normalized,Y.colorSpace),ge=n.get(w),O=n.get(Y);if(O.__renderTarget=w,!ge.__hasExternalTextures){let ce=Math.max(1,w.width>>Le),re=Math.max(1,w.height>>Le);me===r.TEXTURE_3D||me===r.TEXTURE_2D_ARRAY?t.texImage3D(me,Le,ue,ce,re,w.depth,0,Fe,J,null):t.texImage2D(me,Le,ue,ce,re,0,Fe,J,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Pe(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,we,me,O.__webglTexture,0,Je(w)):(me===r.TEXTURE_2D||me>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,we,me,O.__webglTexture,Le),t.bindFramebuffer(r.FRAMEBUFFER,null)}function nt(L,w,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,L),w.depthBuffer){let we=w.depthTexture,me=we&&we.isDepthTexture?we.type:null,Le=v(w.stencilBuffer,me),Fe=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Pe(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Je(w),Le,w.width,w.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Je(w),Le,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Le,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Fe,r.RENDERBUFFER,L)}else{let we=w.textures;for(let me=0;me<we.length;me++){let Le=we[me],Fe=s.convert(Le.format,Le.colorSpace),J=s.convert(Le.type),ue=E(Le.internalFormat,Fe,J,Le.normalized,Le.colorSpace);Pe(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Je(w),ue,w.width,w.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Je(w),ue,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ue,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function qt(L,w,Y){let we=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(w.depthTexture);me.__renderTarget=w;let Le=we?w.depthTexture.image[0]:w.depthTexture.image;(!me.__webglTexture||Le.width!==w.width||Le.height!==w.height)&&(Le.width=w.width,Le.height=w.height,w.depthTexture.needsUpdate=!0),we?Re(w.depthTexture,0):ve(w.depthTexture,0);let Fe=me.__webglTexture,J=Je(w),ue=we?r.TEXTURE_CUBE_MAP_POSITIVE_X+Y:r.TEXTURE_2D,ge=w.depthTexture.format===bs?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===ys)Pe(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,ue,Fe,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ge,ue,Fe,0);else if(w.depthTexture.format===bs)Pe(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,ue,Fe,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ge,ue,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(L){let w=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let we=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),we){let me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,we.removeEventListener("dispose",me)};we.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=we}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let we=0;we<6;we++)qt(w.__webglFramebuffer[we],L,we);else L.texture.mipmaps.length>0?qt(w.__webglFramebuffer[0],L,0):qt(w.__webglFramebuffer,L,0);else if(Y){w.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[we]),w.__webglDepthbuffer[we]===void 0)w.__webglDepthbuffer[we]=r.createRenderbuffer(),nt(w.__webglDepthbuffer[we],L,!1);else{let me=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer[we];r.bindRenderbuffer(r.RENDERBUFFER,Le),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,Le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),nt(w.__webglDepthbuffer,L,!1);else{let me=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Le),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,Le)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function dn(L,w,Y){let we=n.get(L);w!==void 0&&wt(we.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&It(L)}function Rn(L){let w=L.texture,Y=n.get(L),we=n.get(w);L.addEventListener("dispose",P),M(L);let me=L.textures,Le=L.isWebGLCubeRenderTarget===!0,Fe=me.length>1;if(Fe||(we.__webglTexture===void 0&&(we.__webglTexture=r.createTexture()),we.__version=w.version,o.memory.textures++),Le){Y.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){Y.__webglFramebuffer[J]=[];for(let ue=0;ue<w.mipmaps.length;ue++)Y.__webglFramebuffer[J][ue]=r.createFramebuffer()}else Y.__webglFramebuffer[J]=r.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)Y.__webglFramebuffer[J]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Fe)for(let J=0,ue=me.length;J<ue;J++){let ge=n.get(me[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&Pe(L)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let J=0;J<me.length;J++){let ue=me[J];Y.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);let ge=s.convert(ue.format,ue.colorSpace),O=s.convert(ue.type),ce=E(ue.internalFormat,ge,O,ue.normalized,ue.colorSpace,L.isXRRenderTarget===!0),re=Je(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,re,ce,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,Y.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),nt(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Le){t.bindTexture(r.TEXTURE_CUBE_MAP,we.__webglTexture),at(r.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)wt(Y.__webglFramebuffer[J][ue],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue);else wt(Y.__webglFramebuffer[J],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);R(w)?b(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let J=0,ue=me.length;J<ue;J++){let ge=me[J],O=n.get(ge),ce=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ce,O.__webglTexture),at(ce,ge),wt(Y.__webglFramebuffer,L,ge,r.COLOR_ATTACHMENT0+J,ce,0),R(ge)&&b(ce)}t.unbindTexture()}else{let J=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(J,we.__webglTexture),at(J,w),w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)wt(Y.__webglFramebuffer[ue],L,w,r.COLOR_ATTACHMENT0,J,ue);else wt(Y.__webglFramebuffer,L,w,r.COLOR_ATTACHMENT0,J,0);R(w)?b(J):w.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&It(L)}function G(L){let w=L.textures;for(let Y=0,we=w.length;Y<we;Y++){let me=w[Y];if(R(me)&&me.mipmapsAutoUpdate===!0){let Le=T(L),Fe=n.get(me).__webglTexture;t.bindTexture(Le,Fe),b(Le),t.unbindTexture()}}}let Wt=[];function ht(L){if(L.samples>0){if(Pe(L)===!1){let w=L.textures,Y=L.width,we=L.height,me=r.COLOR_BUFFER_BIT,Le=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Fe=n.get(L),J=w.length>1;if(J)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(r.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Fe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Fe.__webglColorRenderbuffer[ge]);let O=n.get(w[ge]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,O,0)}r.blitFramebuffer(0,0,Y,we,0,0,Y,we,me,r.NEAREST),l===!0&&(Wt.length=0,Wt.push(r.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Wt.push(Le),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(r.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,Fe.__webglColorRenderbuffer[ge]);let O=n.get(w[ge]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Fe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,O,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Je(L){return Math.min(i.maxSamples,L.samples)}function Pe(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Bt(L){let w=o.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function it(L,w){let Y=L.colorSpace,we=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Ro&&Y!==Ss&&(Vt.getTransfer(Y)===tn?(we!==tr||me!==Xi)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",Y)),w}function ct(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=N,this.getTextureUnits=oe,this.setTextureUnits=Oe,this.setTexture2D=ve,this.setTexture2DArray=Te,this.setTexture3D=Ee,this.setTextureCube=Re,this.rebindTextures=dn,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Pe,this.dispose=U}function nT(r,e){function t(n,i=Ss){let s,o=Vt.getTransfer(i);if(n===Xi)return r.UNSIGNED_BYTE;if(n===mh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===gh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===gp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===_p)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===pp)return r.BYTE;if(n===mp)return r.SHORT;if(n===ka)return r.UNSIGNED_SHORT;if(n===ph)return r.INT;if(n===pr)return r.UNSIGNED_INT;if(n===Br)return r.FLOAT;if(n===di)return r.HALF_FLOAT;if(n===vp)return r.ALPHA;if(n===xp)return r.RGB;if(n===tr)return r.RGBA;if(n===ys)return r.DEPTH_COMPONENT;if(n===bs)return r.DEPTH_STENCIL;if(n===rc)return r.RED;if(n===_h)return r.RED_INTEGER;if(n===to)return r.RG;if(n===vh)return r.RG_INTEGER;if(n===xh)return r.RGBA_INTEGER;if(n===sc||n===oc||n===ac||n===lc)if(o===tn)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ac)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yh||n===Mh||n===bh||n===Sh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===yh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wh||n===Th||n===Eh||n===Ah||n===Rh||n===cc||n===Ch)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wh||n===Th)return o===tn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Eh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ah)return s.COMPRESSED_R11_EAC;if(n===Rh)return s.COMPRESSED_SIGNED_R11_EAC;if(n===cc)return s.COMPRESSED_RG11_EAC;if(n===Ch)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ph||n===Ih||n===Dh||n===Lh||n===Nh||n===Fh||n===Uh||n===Oh||n===Bh||n===zh||n===kh||n===Hh||n===Vh||n===Gh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ph)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ih)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gh)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wh||n===Xh||n===qh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Wh)return o===tn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yh||n===Zh||n===uc||n===Jh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Zh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var iT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rT=`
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

}`,zp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fi({vertexShader:iT,fragmentShader:rT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new Kl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kp=class extends $r{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,_=null,p=typeof XRWebGLBinding<"u",g=new zp,m={},y=t.getContextAttributes(),R=null,b=null,T=[],E=[],v=new lt,S=null,M=null,x=new Hi;x.viewport=new bn;let I=new Hi;I.viewport=new bn;let P=[x,I],F=new uh,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ve=T[Q];return ve===void 0&&(ve=new Da,T[Q]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Q){let ve=T[Q];return ve===void 0&&(ve=new Da,T[Q]=ve),ve.getGripSpace()},this.getHand=function(Q){let ve=T[Q];return ve===void 0&&(ve=new Da,T[Q]=ve),ve.getHandSpace()};function z(Q){let ve=E.indexOf(Q.inputSource);if(ve===-1)return;let Te=T[ve];Te!==void 0&&(Te.update(Q.inputSource,Q.frame,c||o),Te.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",ee);for(let Q=0;Q<T.length;Q++){let ve=E[Q];ve!==null&&(E[Q]=null,T[Q].disconnect(ve))}C=null,U=null,g.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(R),d=null,f=null,h=null,i=null,b=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),M!==null){let Q=M.camera;Q.fov=M.fov,Q.zoom=M.zoom,Q.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&p&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",B),i.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ee=null,Re=null;y.depth&&(Re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?bs:ys,Ee=y.stencil?Bo:pr);let ze={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ze),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Bn(f.textureWidth,f.textureHeight,{format:tr,type:Xi,depthTexture:new Or(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Bn(d.framebufferWidth,d.framebufferHeight,{format:tr,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),qe.setContext(i),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(Q){for(let ve=0;ve<Q.removed.length;ve++){let Te=Q.removed[ve],Ee=E.indexOf(Te);Ee>=0&&(E[Ee]=null,T[Ee].disconnect(Te))}for(let ve=0;ve<Q.added.length;ve++){let Te=Q.added[ve],Ee=E.indexOf(Te);if(Ee===-1){for(let ze=0;ze<T.length;ze++)if(ze>=E.length){E.push(Te),Ee=ze;break}else if(E[ze]===null){E[ze]=Te,Ee=ze;break}if(Ee===-1)break}let Re=T[Ee];Re&&Re.connect(Te)}}function W(Q,ve){ve===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ve.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ve=Q.near,Te=Q.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),F.near=I.near=x.near=ve,F.far=I.far=x.far=Te,(C!==F.near||U!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,U=F.far),F.layers.mask=Q.layers.mask|6,x.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;let Ee=Q.parent,Re=F.cameras;W(F,Ee);for(let ze=0;ze<Re.length;ze++)W(Re[ze],Ee);F.projectionMatrix.copy(x.projectionMatrix),F.projectionMatrixInverse.copy(x.projectionMatrixInverse),M===null&&Q.isPerspectiveCamera&&(M={camera:Q,fov:Q.fov,zoom:Q.zoom}),N(Q,F,Ee)};function N(Q,ve,Te){Te===null?Q.matrix.copy(ve.matrixWorld):(Q.matrix.copy(Te.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ve.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ve.projectionMatrix),Q.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Xu*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Q){return m[Q]};let oe=null;function Oe(Q,ve){if(u=ve.getViewerPose(c||o),_=ve,u!==null){let Te=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ee=!1;Te.length!==F.cameras.length&&(F.cameras.length=0,Ee=!0);for(let Ve=0;Ve<Te.length;Ve++){let at=Te[Ve],Be=null;if(d!==null)Be=d.getViewport(at);else{let Tt=h.getViewSubImage(f,at);Be=Tt.viewport,Ve===0&&(e.setRenderTargetTextures(b,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(b))}let Ze=P[Ve];Ze===void 0&&(Ze=new Hi,Ze.layers.enable(Ve),Ze.viewport=new bn,P[Ve]=Ze),Ze.matrix.fromArray(at.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(at.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(Be.x,Be.y,Be.width,Be.height),Ve===0&&(F.matrix.copy(Ze.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ee===!0&&F.cameras.push(Ze)}let Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){h=n.getBinding();let Ve=h.getDepthInformation(Te[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,i.renderState)}if(Re&&Re.includes("camera-access")&&p){e.state.unbindTexture(),h=n.getBinding();for(let Ve=0;Ve<Te.length;Ve++){let at=Te[Ve].camera;if(at){let Be=m[at];Be||(Be=new Zl,m[at]=Be);let Ze=h.getCameraImage(at);Be.sourceTexture=Ze}}}}for(let Te=0;Te<T.length;Te++){let Ee=E[Te],Re=T[Te];Ee!==null&&Re!==void 0&&Re.update(Ee,ve,c||o)}oe&&oe(Q,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),_=null}let qe=new Y_;qe.setAnimationLoop(Oe),this.setAnimationLoop=function(Q){oe=Q},this.dispose=function(){}}},sT=new Kt,iv=new St;iv.set(-1,0,0,0,1,0,0,0,1);function oT(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ap(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,R,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),h(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),_(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),p(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Wi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Wi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),R=y.envMap,b=y.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(sT.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(iv),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function p(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function aT(r,e,t,n){let i={},s={};function o(y,R){let b=R.program;n.uniformBlockBinding(y,b,i[y.id])}function a(y,R){let b=i[y.id];b===void 0&&(_(y),b=l(y),i[y.id]=b,y.addEventListener("dispose",g));let T=R.program;n.updateUBOMapping(y,T);let E=e.render.frame;s[y.id]!==E&&(c(y),s[y.id]=E)}function l(y){let R=r.createBuffer(),b=y.__size,T=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,R),r.bufferData(r.UNIFORM_BUFFER,b,T),r.bindBuffer(r.UNIFORM_BUFFER,null),R}function c(y){let R=i[y.id],b=y.uniforms,T=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,R);for(let E=0,v=b.length;E<v;E++){let S=b[E];if(Array.isArray(S))for(let M=0,x=S.length;M<x;M++)u(S[M],E,M,T);else u(S,E,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,R,b,T){if(f(y,R,b,T)===!0){let E=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let M=0;M<v.length;M++){let x=v[M],I=p(x,!0);h(x,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,y.__data)}}function h(y,R,b){typeof y=="number"||typeof y=="boolean"?R[b]=y:y.isMatrix3?(R[b]=y.elements[0],R[b+1]=y.elements[1],R[b+2]=y.elements[2],R[b+3]=0,R[b+4]=y.elements[3],R[b+5]=y.elements[4],R[b+6]=y.elements[5],R[b+7]=0,R[b+8]=y.elements[6],R[b+9]=y.elements[7],R[b+10]=y.elements[8],R[b+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-b),b):y.toArray(R,b)}function f(y,R,b,T){let E=y.value,v=R+"_"+b;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);let S=T[v],M=!1;for(let x=0;x<E.length;x++)d(E[x],S,x)===!0&&(M=!0);return M}return d(E,T,v)}function d(y,R,b){if(R[b]===void 0)return typeof y=="number"||typeof y=="boolean"?R[b]=y:ArrayBuffer.isView(y)?R[b]=y.slice():R[b]=y.clone(),!0;{let T=R[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return R[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function _(y){let R=y.uniforms,b=0,T=16;for(let v=0,S=R.length;v<S;v++){let M=Array.isArray(R[v])?R[v]:[R[v]];for(let x=0,I=M.length;x<I;x++){let P=M[x],F=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(R[v])||Array.isArray(P.value),U=b;for(let B=0,ee=F.length;B<ee;B++){let W=F[B],N=p(W,C),oe=b%T,Oe=oe%N.boundary,qe=oe+Oe;b+=Oe,qe!==0&&T-qe<N.storage&&(b+=T-qe),B===0&&(U=b),b+=N.storage}let z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new z((b-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let E=b%T;return E>0&&(b+=T-E),y.__size=b,y.__cache={},this}function p(y,R){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let R=y.target;R.removeEventListener("dispose",g),r.deleteBuffer(i[R.id]),delete i[R.id],delete s[R.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);i={},s={}}return{bind:o,update:a,dispose:m}}var lT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function cT(){return es===null&&(es=new Io(lT,16,16,to,di),es.name="DFG_LUT",es.minFilter=Vn,es.magFilter=Vn,es.wrapS=Vi,es.wrapT=Vi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var jh=class{constructor(e={}){let{canvas:t=__(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Xi}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let p=d,g=new Set([xh,vh,_h]),m=new Set([Xi,pr,ka,Bo,mh,gh]),y=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,E=null,v=[],S=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,I=!1,P=null,F=null,C=null,U=null;this._outputColorSpace=ki;let z=0,B=0,ee=null,W=-1,N=null,oe=new bn,Oe=new bn,qe=null,Q=new Zt(0),ve=0,Te=t.width,Ee=t.height,Re=1,ze=null,kt=null,Ve=new bn(0,0,Te,Ee),at=new bn(0,0,Te,Ee),Be=!1,Ze=new Do,Tt=new Ku,xt=!1,j=!1,wt=new Kt,nt=new ne,qt=new bn,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dn=!1;function Rn(){return ee===null?Re:1}let G=n;function Wt(A,H){return t.getContext(A,H)}let ht,Je,Pe,Bt,it,ct,L,w,Y,we,me,Le,Fe,J,ue,ge,O,ce,re,De,Ae,Ne,Me;try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",fe,!1),G===null){let H="webgl2";if(G=Wt(H,A),G===null)throw Wt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(A){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),gt("WebGLRenderer: "+A.message),A}function he(){ht=new yS(G),ht.init(),Ae=new nT(G,ht),Je=new cS(G,ht,e,Ae),Pe=new eT(G,ht),Je.reversedDepthBuffer&&f&&Pe.buffers.depth.setReversed(!0),F=G.createFramebuffer(),C=G.createFramebuffer(),U=G.createFramebuffer(),Bt=new SS(G),it=new kw,ct=new tT(G,ht,Pe,it,Je,Ae,Bt),L=new xS(x),w=new T1(G),Ne=new aS(G,w),Y=new MS(G,w,Bt,Ne),we=new TS(G,Y,w,Ne,Bt),ce=new wS(G,Je,ct),ue=new uS(it),me=new zw(x,L,ht,Je,Ne,ue),Le=new oT(x,it),Fe=new Vw,J=new Zw(ht),O=new oS(x,L,Pe,we,_,l),ge=new jw(x,we,Je),Me=new aT(G,Bt,Je,Pe),re=new lS(G,ht,Bt),De=new bS(G,ht,Bt),Bt.programs=me.programs,x.capabilities=Je,x.extensions=ht,x.properties=it,x.renderLists=Fe,x.shadowMap=ge,x.state=Pe,x.info=Bt}p!==Xi&&(M=new AS(p,t.width,t.height,a,i,s));let pe=new kp(x,G);this.xr=pe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(A){A!==void 0&&(Re=A,this.setSize(Te,Ee,!1))},this.getSize=function(A){return A.set(Te,Ee)},this.setSize=function(A,H,ie=!0){if(pe.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,Ee=H,t.width=Math.floor(A*Re),t.height=Math.floor(H*Re),ie===!0&&(t.style.width=A+"px",t.style.height=H+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Te*Re,Ee*Re).floor()},this.setDrawingBufferSize=function(A,H,ie){Te=A,Ee=H,Re=ie,t.width=Math.floor(A*ie),t.height=Math.floor(H*ie),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(p===Xi){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(oe)},this.getViewport=function(A){return A.copy(Ve)},this.setViewport=function(A,H,ie,q){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,H,ie,q),Pe.viewport(oe.copy(Ve).multiplyScalar(Rn()).round())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,H,ie,q){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,H,ie,q),Pe.scissor(Oe.copy(at).multiplyScalar(Rn()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(A){Pe.setScissorTest(Be=A)},this.setOpaqueSort=function(A){ze=A},this.setTransparentSort=function(A){kt=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ie=!0){let q=0;if(A){let $=!1;if(ee!==null){let ke=ee.texture.format;$=g.has(ke)}if($){let ke=ee.texture.type,Qe=m.has(ke),He=O.getClearColor(),Ge=O.getClearAlpha(),je=He.r,pt=He.g,Pt=He.b;Qe?(y[0]=je,y[1]=pt,y[2]=Pt,y[3]=Ge,G.clearBufferuiv(G.COLOR,0,y)):(R[0]=je,R[1]=pt,R[2]=Pt,R[3]=Ge,G.clearBufferiv(G.COLOR,0,R))}else q|=G.COLOR_BUFFER_BIT}H&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),O.dispose(),Fe.dispose(),J.dispose(),ct.dispose(),it.dispose(),L.dispose(),we.dispose(),Y.dispose(),Ne.dispose(),Me.dispose(),me.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Rt),pe.removeEventListener("sessionend",Ct),ut.stop()};function de(A){A.preventDefault(),Tp("WebGLRenderer: Context Lost."),I=!0}function Ue(){Tp("WebGLRenderer: Context Restored."),I=!1;let A=Bt.autoReset,H=ge.enabled,ie=ge.autoUpdate,q=ge.needsUpdate,$=ge.type;he(),Bt.autoReset=A,ge.enabled=H,ge.autoUpdate=ie,ge.needsUpdate=q,ge.type=$}function fe(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function We(A){let H=A.target;H.removeEventListener("dispose",We),Et(H)}function Et(A){ft(A),it.remove(A)}function ft(A){let H=it.get(A).programs;H!==void 0&&(H.forEach(function(ie){me.releaseProgram(ie)}),A.isShaderMaterial&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ie,q,$,ke){H===null&&(H=It);let Qe=$.isMesh&&$.matrixWorld.determinantAffine()<0,He=Yi(A,H,ie,q,$);Pe.setMaterial(q,Qe);let Ge=ie.index,je=1;if(q.wireframe===!0){if(Ge=Y.getWireframeAttribute(ie),Ge===void 0)return;je=2}let pt=ie.drawRange,Pt=ie.attributes.position,Ke=pt.start*je,Nt=(pt.start+pt.count)*je;ke!==null&&(Ke=Math.max(Ke,ke.start*je),Nt=Math.min(Nt,(ke.start+ke.count)*je)),Ge!==null?(Ke=Math.max(Ke,0),Nt=Math.min(Nt,Ge.count)):Pt!=null&&(Ke=Math.max(Ke,0),Nt=Math.min(Nt,Pt.count));let mn=Nt-Ke;if(mn<0||mn===1/0)return;Ne.setup($,q,He,ie,Ge);let cn,sn=re;if(Ge!==null&&(cn=w.get(Ge),sn=De,sn.setIndex(cn)),$.isMesh)q.wireframe===!0?(Pe.setLineWidth(q.wireframeLinewidth*Rn()),sn.setMode(G.LINES)):sn.setMode(G.TRIANGLES);else if($.isLine){let $n=q.linewidth;$n===void 0&&($n=1),Pe.setLineWidth($n*Rn()),$.isLineSegments?sn.setMode(G.LINES):$.isLineLoop?sn.setMode(G.LINE_LOOP):sn.setMode(G.LINE_STRIP)}else $.isPoints?sn.setMode(G.POINTS):$.isSprite&&sn.setMode(G.TRIANGLES);if($.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))sn.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let $n=$._multiDrawStarts,et=$._multiDrawCounts,ai=$._multiDrawCount,Yt=Ge?w.get(Ge).bytesPerElement:1,mr=it.get(q).currentProgram.getUniforms();for(let Wn=0;Wn<ai;Wn++)mr.setValue(G,"_gl_DrawID",Wn),sn.render($n[Wn]/Yt,et[Wn])}else if($.isInstancedMesh)sn.renderInstances(Ke,mn,$.count);else if(ie.isInstancedBufferGeometry){let $n=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,et=Math.min(ie.instanceCount,$n);sn.renderInstances(Ke,mn,et)}else sn.render(Ke,mn)};function an(A,H,ie,q){P!==null&&A.isNodeMaterial&&P.setObject(q,A),xt===!0&&ue.setState(A,ie,!1),A.transparent===!0&&A.side===zn&&A.forceSinglePass===!1?(A.side=Wi,A.needsUpdate=!0,vi(A,H,q),A.side=eo,A.needsUpdate=!0,vi(A,H,q),A.side=zn):vi(A,H,q)}this.compile=function(A,H,ie=null){ie===null&&(ie=A),P!==null&&P.renderStart(A,H,ie),E=J.get(ie),E.init(H),S.push(E),ie.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),A!==ie&&A.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),j=this.localClippingEnabled,xt=ue.init(this.clippingPlanes,j),xt===!0&&ue.setGlobalState(this.clippingPlanes,H),P!==null&&ge.render(E.state.shadowsArray,ie,H);let q=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ke=$.material;if(ke)if(Array.isArray(ke))for(let Qe=0;Qe<ke.length;Qe++){let He=ke[Qe];an(He,ie,H,$),q.add(He)}else an(ke,ie,H,$),q.add(ke)}),E=S.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(A,H,ie=null){let q=this.compile(A,H,ie);return new Promise($=>{function ke(){if(q.forEach(function(Qe){let Ge=it.get(Qe).currentProgram;(Ge===void 0||Ge.isReady())&&q.delete(Qe)}),q.size===0){$(A);return}setTimeout(ke,10)}ht.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Tn=null;function ln(A){Tn&&Tn(A)}function Rt(){ut.stop()}function Ct(){ut.start()}let ut=new Y_;ut.setAnimationLoop(ln),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(A){Tn=A,pe.setAnimationLoop(A),A===null?ut.stop():ut.start()},pe.addEventListener("sessionstart",Rt),pe.addEventListener("sessionend",Ct),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(A,H);let ie=pe.enabled===!0&&pe.isPresenting===!0,q=M!==null&&(ee===null||ie)&&M.begin(x,ee);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(H),H=pe.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,H,ee),E=J.get(A,S.length),E.init(H),E.state.textureUnits=ct.getTextureUnits(),S.push(E),wt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Tt.setFromArrayCamera(H):Ze.setFromProjectionMatrix(wt,wr,H.reversedDepth),j=this.localClippingEnabled,xt=ue.init(this.clippingPlanes,j),T=Fe.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Qe=x.xr.getDepthSensingMesh();Qe!==null&&jt(Qe,H,-1/0,x.sortObjects)}jt(A,H,0,x.sortObjects),T.finish(),P!==null&&P.updateLights(E.state.lightsArray),x.sortObjects===!0&&T.sort(ze,kt),dn=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,dn&&O.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),xt===!0&&ue.beginShadows();let $=E.state.shadowsArray;if(ge.render($,A,H),xt===!0&&ue.endShadows(),(q&&M.hasRenderPass())===!1){let Qe=T.opaque,He=T.transmissive;if(E.setupLights(),H.isArrayCamera){let Ge=H.cameras;if(He.length>0)for(let je=0,pt=Ge.length;je<pt;je++){let Pt=Ge[je];_i(Qe,He,A,Pt)}dn&&O.render(A);for(let je=0,pt=Ge.length;je<pt;je++){let Pt=Ge[je];Gn(T,A,Pt,Pt.viewport)}}else He.length>0&&_i(Qe,He,A,H),dn&&O.render(A),Gn(T,A,H)}ee!==null&&B===0&&(ct.updateMultisampleRenderTarget(ee),ct.updateRenderTargetMipmap(ee)),q&&M.end(x),A.isScene===!0&&A.onAfterRender(x,A,H),Ne.resetDefaultState(),W=-1,N=null,S.pop(),S.length>0?(E=S[S.length-1],ct.setTextureUnits(E.state.textureUnits),xt===!0&&ue.setGlobalState(x.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,P!==null&&P.renderEnd()};function jt(A,H,ie,q){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Qe=H.isArrayCamera?Tt:Ze;if(!A.frustumCulled||A.intersectsFrustum(Qe)){q&&qt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);let He=we.update(A),Ge=A.material;Ge.visible&&T.push(A,He,Ge,ie,qt.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let Qe=H.isArrayCamera?Tt:Ze;if(!A.frustumCulled||A.intersectsFrustum(Qe)){let He=we.update(A),Ge=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qt.copy(A.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),qt.copy(He.boundingSphere.center)),qt.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(Ge)){let je=He.groups;for(let pt=0,Pt=je.length;pt<Pt;pt++){let Ke=je[pt],Nt=Ge[Ke.materialIndex];Nt&&Nt.visible&&T.push(A,He,Nt,ie,qt.z,Ke,H)}}else Ge.visible&&T.push(A,He,Ge,ie,qt.z,null,H)}}}let ke=A.children;for(let Qe=0,He=ke.length;Qe<He;Qe++)jt(ke[Qe],H,ie,q)}function Gn(A,H,ie,q){let{opaque:$,transmissive:ke,transparent:Qe}=A;E.setupLightsView(ie),xt===!0&&ue.setGlobalState(x.clippingPlanes,ie),q&&Pe.viewport(oe.copy(q)),$.length>0&&_n($,H,ie),ke.length>0&&_n(ke,H,ie),Qe.length>0&&_n(Qe,H,ie),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function _i(A,H,ie,q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let Ke=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new Bn(1,1,{generateMipmaps:!0,type:Ke?di:Xi,minFilter:dr,samples:Math.max(4,Je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let ke=E.state.transmissionRenderTarget[q.id],Qe=q.viewport||oe;ke.setSize(Qe.z*x.transmissionResolutionScale,Qe.w*x.transmissionResolutionScale);let He=x.getRenderTarget(),Ge=x.getActiveCubeFace(),je=x.getActiveMipmapLevel();x.setRenderTarget(ke),x.getClearColor(Q),ve=x.getClearAlpha(),ve<1&&x.setClearColor(16777215,.5),x.clear(),dn&&O.render(ie);let pt=x.toneMapping;x.toneMapping=jr;let Pt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),xt===!0&&ue.setGlobalState(x.clippingPlanes,q),_n(A,ie,q),ct.updateMultisampleRenderTarget(ke),ct.updateRenderTargetMipmap(ke),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Nt=0,mn=H.length;Nt<mn;Nt++){let cn=H[Nt],{object:sn,geometry:$n,material:et,group:ai}=cn;if(et.side===zn&&sn.layers.test(q.layers)){let Yt=et.side;et.side=Wi,et.needsUpdate=!0,vn(sn,ie,q,$n,et,ai),et.side=Yt,et.needsUpdate=!0,Ke=!0}}Ke===!0&&(ct.updateMultisampleRenderTarget(ke),ct.updateRenderTargetMipmap(ke))}x.setRenderTarget(He,Ge,je),x.setClearColor(Q,ve),Pt!==void 0&&(q.viewport=Pt),x.toneMapping=pt}function _n(A,H,ie){let q=H.isScene===!0?H.overrideMaterial:null;for(let $=0,ke=A.length;$<ke;$++){let Qe=A[$],{object:He,geometry:Ge,group:je}=Qe,pt=Qe.material;pt.allowOverride===!0&&q!==null&&(pt=q),He.layers.test(ie.layers)&&vn(He,H,ie,Ge,pt,je)}}function vn(A,H,ie,q,$,ke){P!==null&&$.isNodeMaterial&&P.setObject(A,$),A.onBeforeRender(x,H,ie,q,$,ke),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(x,H,ie,q,A,ke),$.transparent===!0&&$.side===zn&&$.forceSinglePass===!1?($.side=Wi,$.needsUpdate=!0,x.renderBufferDirect(ie,H,q,$,A,ke),$.side=eo,$.needsUpdate=!0,x.renderBufferDirect(ie,H,q,$,A,ke),$.side=zn):x.renderBufferDirect(ie,H,q,$,A,ke),A.onAfterRender(x,H,ie,q,$,ke)}function Cn(A){let H=0;for(let ie of A)ie.texture!==null&&H++;return H}function vi(A,H,ie){H.isScene!==!0&&(H=It);let q=it.get(A),$=E.state.lights,ke=E.state.shadowsArray,Qe=$.state.version,He=me.getParameters(A,$.state,ke,H,ie,E.state.lightProbeGridArray),Ge=me.getProgramCacheKey(He),je=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let pt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=L.get(A.envMap||q.environment,pt),q.envMapRotation=q.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,je===void 0&&(A.addEventListener("dispose",We),je=new Map,q.programs=je,q.programVariants=new Map);let Pt=je.get(Ge);if(Pt!==void 0){if(q.currentProgram===Pt&&q.lightsStateVersion===Qe)return be(A,He),Pt}else He.uniforms=me.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,ie,He),A.onBeforeCompile(He,x),Pt=me.acquireProgram(He,Ge),je.set(Ge,Pt),q.uniforms=He.uniforms;let Ke=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=ue.uniform),be(A,He),q.needsLights=io(A),q.lightsStateVersion=Qe,q.needsLights&&(Ke.ambientLightColor.value=$.state.ambient,Ke.lightProbe.value=$.state.probe,Ke.sunLights.value=$.state.sun,Ke.sunLightShadows.value=$.state.sunShadow,Ke.directionalLights.value=$.state.directional,Ke.directionalLightShadows.value=$.state.directionalShadow,Ke.spotLights.value=$.state.spot,Ke.spotLightShadows.value=$.state.spotShadow,Ke.rectAreaLights.value=$.state.rectArea,Ke.ltc_1.value=$.state.rectAreaLTC1,Ke.ltc_2.value=$.state.rectAreaLTC2,Ke.pointLights.value=$.state.point,Ke.pointLightShadows.value=$.state.pointShadow,Ke.hemisphereLights.value=$.state.hemi,Ke.sunShadowMatrix.value=$.state.sunShadowMatrix,Ke.sunShadowCascade.value=$.state.sunShadowCascade,Ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ke.spotLightMatrix.value=$.state.spotLightMatrix,Ke.spotLightMap.value=$.state.spotLightMap,Ke.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=Cn(E.state.lightProbeGridArray),q.currentProgram=Pt,q.uniformsList=null,Pt}function qi(A,H,ie,q,$){let ke=it.get(A),Qe=ke.currentProgram.id+","+q+","+$,He=ke.programVariants.get(Qe);return He===void 0?(He=vi(A,H,ie),ke.programVariants.set(Qe,He)):(ke.currentProgram=He,ke.uniformsList=null,ke.outputColorSpace=q,ke.toneMapping=$),He}function K(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Va.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function be(A,H){let ie=it.get(A);ie.outputColorSpace=H.outputColorSpace,ie.batching=H.batching,ie.batchingColor=H.batchingColor,ie.instancing=H.instancing,ie.instancingColor=H.instancingColor,ie.instancingMorph=H.instancingMorph,ie.skinning=H.skinning,ie.morphTargets=H.morphTargets,ie.morphNormals=H.morphNormals,ie.morphColors=H.morphColors,ie.morphTargetsCount=H.morphTargetsCount,ie.numClippingPlanes=H.numClippingPlanes,ie.numIntersection=H.numClipIntersection,ie.vertexAlphas=H.vertexAlphas,ie.vertexTangents=H.vertexTangents,ie.toneMapping=H.toneMapping}function Yi(A,H,ie,q,$){H.isScene!==!0&&(H=It),ct.resetTextureUnits();let ke=H.fog,Qe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,He=ee===null?x.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Vt.workingColorSpace,Ge=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,je=L.get(q.envMap||Qe,Ge),pt=q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Pt=!!ie.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ke=!!ie.morphAttributes.position,Nt=!!ie.morphAttributes.normal,mn=!!ie.morphAttributes.color,cn=jr;q.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(cn=x.toneMapping);let sn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,$n=sn!==void 0?sn.length:0,et=it.get(q),ai=E.state.lights;if(xt===!0&&(j===!0||A!==N)){let xn=A===N&&q.id===W;ue.setState(q,A,xn)}let Yt=!1,mr=!1;q.version===et.__version?et.needsLights&&et.lightsStateVersion!==ai.state.version||$.isBatchedMesh&&et.batching===!1||!$.isBatchedMesh&&et.batching===!0||$.isBatchedMesh&&et.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&et.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&et.instancing===!1||!$.isInstancedMesh&&et.instancing===!0||$.isSkinnedMesh&&et.skinning===!1||!$.isSkinnedMesh&&et.skinning===!0||$.isInstancedMesh&&et.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&et.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&et.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&et.instancingMorph===!1&&$.morphTexture!==null||et.envMap!==je||q.fog===!0&&et.fog!==ke||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==ue.numPlanes||et.numIntersection!==ue.numIntersection)||et.vertexAlphas!==pt||et.vertexTangents!==Pt||et.morphTargets!==Ke||et.morphNormals!==Nt||et.morphColors!==mn||et.morphTargetsCount!==$n||et.numLightProbeGrids!==Cn(E.state.lightProbeGridArray)?Yt=!0:(et.outputColorSpace!==He||et.toneMapping!==cn)&&(mr=!0):(Yt=!0,et.__version=q.version);let Wn=et.currentProgram;(Yt===!0||mr===!0)&&(Wn=mr===!0?qi(q,H,$,He,cn):vi(q,H,$),P&&q.isNodeMaterial&&P.onUpdateProgram(q,Wn,et));let Vo=!1,Ar=!1,Ii=!1,Ht=Wn.getUniforms(),Xn=et.uniforms;if(Pe.useProgram(Wn.program)&&(Vo=!0,Ar=!0,Ii=!0),q.id!==W&&(W=q.id,Ar=!0),Vo||N!==A){Pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ht.setValue(G,"projectionMatrix",A.projectionMatrix),Ht.setValue(G,"viewMatrix",A.matrixWorldInverse);let Pn=Ht.map.cameraPosition;Pn!==void 0&&Pn.setValue(G,nt.setFromMatrixPosition(A.matrixWorld)),Je.logarithmicDepthBuffer&&Ht.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ht.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),N!==A&&(N=A,Ar=!0,Ii=!0)}if(et.needsLights&&(ai.state.sunShadowMap.length>0&&Ht.setValue(G,"sunShadowMap",ai.state.sunShadowMap,ct),ai.state.directionalShadowMap.length>0&&Ht.setValue(G,"directionalShadowMap",ai.state.directionalShadowMap,ct),ai.state.spotShadowMap.length>0&&Ht.setValue(G,"spotShadowMap",ai.state.spotShadowMap,ct),ai.state.pointShadowMap.length>0&&Ht.setValue(G,"pointShadowMap",ai.state.pointShadowMap,ct)),$.isSkinnedMesh){Ht.setOptional(G,$,"bindMatrix"),Ht.setOptional(G,$,"bindMatrixInverse");let xn=$.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ht.setValue(G,"boneTexture",xn.boneTexture,ct))}$.isBatchedMesh&&(Ht.setOptional(G,$,"batchingTexture"),Ht.setValue(G,"batchingTexture",$._matricesTexture,ct),Ht.setOptional(G,$,"batchingIdTexture"),Ht.setValue(G,"batchingIdTexture",$._indirectTexture,ct),Ht.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&Ht.setValue(G,"batchingColorTexture",$._colorsTexture,ct));let Zi=ie.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&ce.update($,ie,Wn),(Ar||et.receiveShadow!==$.receiveShadow)&&(et.receiveShadow=$.receiveShadow,Ht.setValue(G,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(Xn.envMapIntensity.value=H.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=cT()),Ar){if(Ht.setValue(G,"toneMappingExposure",x.toneMappingExposure),et.needsLights&&Es(Xn,Ii),ke&&q.fog===!0&&Le.refreshFogUniforms(Xn,ke),Le.refreshMaterialUniforms(Xn,q,Re,Ee,E.state.transmissionRenderTarget[A.id]),et.needsLights&&et.numLightProbeGrids>0){let xn=b,Pn=0;for(let gr of E.state.lightProbeGridArray)gr.texture!==null&&(xn.textures[Pn]=gr.texture,xn.min[Pn]=gr.boundingBox.min,xn.max[Pn]=gr.boundingBox.max,xn.resolution[Pn]=gr.resolution,Pn++);for(let gr in xn)xn[gr].length=Pn;Xn.probesSH.value=xn.textures,Xn.probesMin.value=xn.min,Xn.probesMax.value=xn.max,Xn.probesResolution.value=xn.resolution}Va.upload(G,K(et),Xn,ct)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Va.upload(G,K(et),Xn,ct),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ht.setValue(G,"center",$.center),Ht.setValue(G,"modelViewMatrix",$.modelViewMatrix),Ht.setValue(G,"normalMatrix",$.normalMatrix),Ht.setValue(G,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let xn=q.uniformsGroups;for(let Pn=0,gr=xn.length;Pn<gr;Pn++){let Za=xn[Pn];Me.update(Za,Wn),Me.bind(Za,Wn)}}return Wn}function Es(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function io(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(A,H,ie){let q=it.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),it.get(A.texture).__webglTexture=H,it.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ie,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let ie=it.get(A);ie.__webglFramebuffer=H,ie.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,ie=0){ee=A,z=H,B=ie;let q=null,$=!1,ke=!1;if(A){let He=it.get(A);if(He.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(G.FRAMEBUFFER,He.__webglFramebuffer),oe.copy(A.viewport),Oe.copy(A.scissor),qe=A.scissorTest,Pe.viewport(oe),Pe.scissor(Oe),Pe.setScissorTest(qe),W=-1;return}else if(He.__webglFramebuffer===void 0)ct.setupRenderTarget(A);else if(He.__hasExternalTextures)ct.rebindTextures(A,it.get(A.texture).__webglTexture,it.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let pt=A.depthTexture;if(He.__boundDepthTexture!==pt){if(pt!==null&&it.has(pt)&&(A.width!==pt.image.width||A.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ke=!0);let je=it.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[H])?q=je[H][ie]:q=je[H],$=!0):A.samples>0&&ct.useMultisampledRTT(A)===!1?q=it.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?q=je[ie]:q=je,oe.copy(A.viewport),Oe.copy(A.scissor),qe=A.scissorTest}else oe.copy(Ve).multiplyScalar(Re).floor(),Oe.copy(at).multiplyScalar(Re).floor(),qe=Be;if(ie!==0&&(q=F),Pe.bindFramebuffer(G.FRAMEBUFFER,q)&&Pe.drawBuffers(A,q),Pe.viewport(oe),Pe.scissor(Oe),Pe.setScissorTest(qe),$){let He=it.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,He.__webglTexture,ie)}else if(ke){let He=H;for(let Ge=0;Ge<A.textures.length;Ge++){let je=it.get(A.textures[Ge]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ge,je.__webglTexture,ie,He)}}else if(A!==null&&ie!==0){let He=it.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,He.__webglTexture,ie)}W=-1};function pn(A){let H=it.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=Je.textureFormatReadable(A.format),H.__typeReadable=Je.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,ie,q,$,ke,Qe,He=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=it.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ge=Ge[Qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Pe.bindFramebuffer(G.FRAMEBUFFER,Ge);try{let je=A.textures[He],pt=je.format,Pt=je.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+He);let Ke=pn(je);if(Ke.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-q&&ie>=0&&ie<=A.height-$&&G.readPixels(H,ie,q,$,Ae.convert(pt),Ae.convert(Pt),ke)}finally{let je=ee!==null?it.get(ee).__webglFramebuffer:null;Pe.bindFramebuffer(G.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(A,H,ie,q,$,ke,Qe,He=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=it.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ge=Ge[Qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(H>=0&&H<=A.width-q&&ie>=0&&ie<=A.height-$){Pe.bindFramebuffer(G.FRAMEBUFFER,Ge);let je=A.textures[He],pt=je.format,Pt=je.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+He);let Ke=pn(je);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Nt),G.bufferData(G.PIXEL_PACK_BUFFER,ke.byteLength,G.STREAM_READ),G.readPixels(H,ie,q,$,Ae.convert(pt),Ae.convert(Pt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let mn=ee!==null?it.get(ee).__webglFramebuffer:null;Pe.bindFramebuffer(G.FRAMEBUFFER,mn);let cn=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await x_(G,cn,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Nt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ke),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Nt),G.deleteSync(cn),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ie=0){let q=Math.pow(2,-ie),$=Math.floor(A.image.width*q),ke=Math.floor(A.image.height*q),Qe=H!==null?H.x:0,He=H!==null?H.y:0;ct.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,ie,0,0,Qe,He,$,ke),Pe.unbindTexture()},this.copyTextureToTexture=function(A,H,ie=null,q=null,$=0,ke=0){let Qe,He,Ge,je,pt,Pt,Ke,Nt,mn,cn=A.isCompressedTexture?A.mipmaps[ke]:A.image;if(ie!==null)Qe=ie.max.x-ie.min.x,He=ie.max.y-ie.min.y,Ge=ie.isBox3?ie.max.z-ie.min.z:1,je=ie.min.x,pt=ie.min.y,Pt=ie.isBox3?ie.min.z:0;else{let Ht=Math.pow(2,-$);Qe=Math.floor(cn.width*Ht),He=Math.floor(cn.height*Ht),A.isDataArrayTexture?Ge=cn.depth:A.isData3DTexture?Ge=Math.floor(cn.depth*Ht):Ge=1,je=0,pt=0,Pt=0}q!==null?(Ke=q.x,Nt=q.y,mn=q.z):(Ke=0,Nt=0,mn=0);let sn=Ae.convert(H.format),$n=Ae.convert(H.type),et;H.isData3DTexture?(ct.setTexture3D(H,0),et=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ct.setTexture2DArray(H,0),et=G.TEXTURE_2D_ARRAY):(ct.setTexture2D(H,0),et=G.TEXTURE_2D),Pe.activeTexture(G.TEXTURE0),Pe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),Pe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Pe.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let ai=Pe.getParameter(G.UNPACK_ROW_LENGTH),Yt=Pe.getParameter(G.UNPACK_IMAGE_HEIGHT),mr=Pe.getParameter(G.UNPACK_SKIP_PIXELS),Wn=Pe.getParameter(G.UNPACK_SKIP_ROWS),Vo=Pe.getParameter(G.UNPACK_SKIP_IMAGES);Pe.pixelStorei(G.UNPACK_ROW_LENGTH,cn.width),Pe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,cn.height),Pe.pixelStorei(G.UNPACK_SKIP_PIXELS,je),Pe.pixelStorei(G.UNPACK_SKIP_ROWS,pt),Pe.pixelStorei(G.UNPACK_SKIP_IMAGES,Pt);let Ar=A.isDataArrayTexture||A.isData3DTexture,Ii=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Ht=it.get(A),Xn=it.get(H),Zi=it.get(Ht.__renderTarget),xn=it.get(Xn.__renderTarget);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,Zi.__webglFramebuffer),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let Pn=0;Pn<Ge;Pn++)Ar&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,it.get(A).__webglTexture,$,Pt+Pn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,it.get(H).__webglTexture,ke,mn+Pn)),G.blitFramebuffer(je,pt,je+Qe,pt+He,Ke,Nt,Ke+Qe,Nt+He,G.DEPTH_BUFFER_BIT,G.NEAREST);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||it.has(A)){let Ht=it.get(A),Xn=it.get(H);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,C),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let Zi=0;Zi<Ge;Zi++)Ar?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.__webglTexture,$,Pt+Zi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ht.__webglTexture,$),Ii?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xn.__webglTexture,ke,mn+Zi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Xn.__webglTexture,ke),$!==0?G.blitFramebuffer(je,pt,je+Qe,pt+He,Ke,Nt,Ke+Qe,Nt+He,G.COLOR_BUFFER_BIT,G.NEAREST):Ii?G.copyTexSubImage3D(et,ke,Ke,Nt,mn+Zi,je,pt,Qe,He):G.copyTexSubImage2D(et,ke,Ke,Nt,je,pt,Qe,He);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ii?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(et,ke,Ke,Nt,mn,Qe,He,Ge,sn,$n,cn.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(et,ke,Ke,Nt,mn,Qe,He,Ge,sn,cn.data):G.texSubImage3D(et,ke,Ke,Nt,mn,Qe,He,Ge,sn,$n,cn):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ke,Ke,Nt,Qe,He,sn,$n,cn.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ke,Ke,Nt,cn.width,cn.height,sn,cn.data):G.texSubImage2D(G.TEXTURE_2D,ke,Ke,Nt,Qe,He,sn,$n,cn);Pe.pixelStorei(G.UNPACK_ROW_LENGTH,ai),Pe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Yt),Pe.pixelStorei(G.UNPACK_SKIP_PIXELS,mr),Pe.pixelStorei(G.UNPACK_SKIP_ROWS,Wn),Pe.pixelStorei(G.UNPACK_SKIP_IMAGES,Vo),ke===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(et),Pe.unbindTexture()},this.initRenderTarget=function(A){it.get(A).__webglFramebuffer===void 0&&ct.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ct.setTextureCube(A,0):A.isData3DTexture?ct.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ct.setTexture2DArray(A,0):ct.setTexture2D(A,0),Pe.unbindTexture()},this.resetState=function(){z=0,B=0,ee=null,Pe.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}};var sf={tree:!0,birds:6,squirrel:!0,swallows:!0,dandelions:100,wildflowers:100,motes:!0,flowerA:"#f3c227",flowerB:"#f7f4ec",flowerC:"#9a78e2"};var hT="summer",fT={kind:"clear",rain:100,snow:100,leafFall:100},dv={height:100,density:100,bladeColor:"#405e2b",tipColor:"#5f793b",dryColor:"#7c7452",dry:8},Ho={springBlade:"#467a24",springTip:"#8fb24a",autumnBlade:"#5a5626",autumnTip:"#b58f45",winterBlade:"#7d7156",winterTip:"#cbbb95",blossom:"#a782dc",leafA:"#e0a531",leafB:"#cf5a1f",leafC:"#8f341a",snow:"#f3f6fa"},Jp={x:15.5,z:-31,size:100,turn:0,sway:5,leafTint:"#e7efdd",barkTint:"#f6f1ec"},of={show:!0,type:"van",x:.3,z:-7.4,size:100,turn:0,body:"#7fbad0",roof:"#f1eee6",carPaint:"#c4573a",carRoof:"#efece4",bikePaint:"#a8322b",bikeFrame:"#202124",lights:"auto",headColor:"#fff0d7",windowColor:"#ffd19b",power:5},dT={exposure:100,warmth:0,sunSize:100,sunGlow:100,rays:100,haze:100,stars:100,moonSize:100,meteors:100,nightSky:100},pT={x:0,y:0,angle:0,tilt:0},mT=!0,gT={brush:5,spring:5,gusts:!0,zoom:!0},_T={start:0,scroll:"wheel",sensitivity:5},vT={strength:5,direction:51.5},xT={camHeight:1.58,fov:47,camYaw:0,detail:100,pixelRatio:1.3},pv=1200,mv=750,Se=(r=0,e=0,t=0)=>new ne(r,e,t),Sn=(r,e)=>new Wl(r,e),Pi=(r,e)=>new gn(r,e),gc={minFilter:Vn,magFilter:Vn},Hp={transparent:!0,depthWrite:!1,blending:Oa,blendSrc:Ba,blendDst:Uo},Ye=(r,e,t)=>Math.min(t,Math.max(e,r)),_e=(r,e,t)=>r+(e-r)*t,At=(r,e,t)=>{let n=Ye((t-r)/(e-r),0,1);return n*n*(3-2*n)},nf=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,yT=(r,e)=>typeof r=="number"&&isFinite(r)?r:e;function zr(r){let e=r;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ts(r,e){let t=Math.imul(r,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function MT(r,e){let t=Math.floor(r),n=Math.floor(e),i=r-t,s=e-n,o=i*i*(3-2*i),a=s*s*(3-2*s);return _e(_e(Ts(t,n),Ts(t+1,n),o),_e(Ts(t,n+1),Ts(t+1,n+1),o),a)}function ws(r,e,t=4){let n=0,i=.5,s=0;for(let o=0;o<t;o++)n+=i*MT(r,e),s+=i,r*=2.03,e*=2.03,i*=.5;return n/s}var Vp=r=>r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4),rv=new Map;function kn(r,e){let t=r||e,n=rv.get(t);if(n)return n;let i=0,s=0,o=0,a=t.trim(),l=a.match(/^rgba?\(([^)]+)\)/i);if(l){let u=l[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);i=(u[0]||0)/255,s=(u[1]||0)/255,o=(u[2]||0)/255}else if(a[0]==="#"){let u=a.slice(1);(u.length===3||u.length===4)&&(u=u.split("").map(f=>f+f).join(""));let h=parseInt(u.slice(0,6),16)||0;i=(h>>16&255)/255,s=(h>>8&255)/255,o=(h&255)/255}else if(t!==e)return kn(e,e);let c=[Vp(i),Vp(s),Vp(o)];return rv.set(t,c),c}var $t={x:0,z:8},Ya={x:15.5,z:-31};function wn(r,e){let t=.55*Math.sin(r*.043+.6)*Math.cos(e*.037-.4);t+=.9*(ws(r*.018+11,e*.018-7,3)-.5);let n=r-Ya.x,i=e-Ya.z;t+=1.6*Math.exp(-(n*n+i*i)/1352),t+=-.012*(e-$t.z)*At(0,60,$t.z-e);let s=Math.hypot(r-$t.x,e-$t.z),o=At(140,620,s),a=ws(r*.0021+3,e*.0021+9,5);return t+o*(78*Math.pow(a,1.7)+4+16*ws(r*.009-4,e*.009+2,3))}function bT(r,e,t){let n=.3;for(let i=0;i<260;i++){let s=.05+n*.02,o=n+s,a=r.x+e.x*o,l=r.y+e.y*o,c=r.z+e.z*o;if(l-(wn(a,c)+t)<0){let u=n,h=o;for(let f=0;f<10;f++){let d=(u+h)/2;r.y+e.y*d-(wn(r.x+e.x*d,r.z+e.z*d)+t)<0?h=d:u=d}return{x:r.x+e.x*h,y:r.y+e.y*h,z:r.z+e.z*h,t:h}}if(n=o,n>160)break}return null}var ST=[.796,1.004,1.117,.321,.317,.781,-.044,-.05,-.064,-.233,-.289,-.418,-.248,-.301,-.441,-.05,-.054,-.067,-.111,-.127,-.184,.079,.083,.101,-.021,-.003,.018],wT=[1.138,1.314,1.349,.487,.511,.777,-.508,-.522,-.458,-.146,-.177,-.219,.023,-.018,-.1,-.309,-.315,-.29,.522,.527,.422,.459,.421,.283,.245,.327,.362],TT=[.932,.826,.922,.477,.445,.696,-.621,-.432,-.332,.275,.221,.222,.088,.086,.117,-.235,-.191,-.193,.49,.294,.142,-.34,-.258,-.21,.136,.07,-.013],ET=[.63,.959,1.792,.224,.393,.91,0,0,0,0,0,0,0,0,0,0,0,0,.092,.118,.146,0,0,0,.16,.205,.252],Gp=[.507,.522,.474,.416,.394,.437,-.017,-.016,-.014,-.026,-.019,-.013,-.013,-.009,-.005,-.032,-.031,-.031,-.059,-.059,-.061,.017,.015,.014,-.12,-.121,-.126],Wp=[.638,.711,.754,.468,.485,.632,-.178,-.17,-.159,-.029,-.018,-.003,-.031,-.021,-.005,-.186,-.177,-.166,.035,.023,.004,.063,.058,.049,-.033,-.047,-.076],Wa=[{sky:0,rays:.12,sunMul:1,shMul:1,exposure:1.62,cloud:.75,fog:7e-4,bloom:.01,warm:0,sat:1.03,contrast:1,lift:[0,0,.004],fogTint:[.92,.95,1],wind:.62,sunE:[3.955,3.982,3.628],sh:ST},{sky:1,rays:.24,sunMul:.8,shMul:.85,exposure:.66,cloud:.2,fog:.001,bloom:.02,warm:.06,sat:1,contrast:1.06,lift:[.01,.005,0],fogTint:[.92,.9,.84],wind:.7,sunE:[8.595,7.27,3.629],sh:wT},{sky:2,rays:.18,sunMul:1,shMul:1,exposure:.72,cloud:0,fog:55e-5,bloom:.012,warm:0,sat:1.04,contrast:1.06,lift:[.006,.004,.012],fogTint:[.5,.48,.56],wind:.45,minSun:[.55,.28,.14],sunE:[.053,.03,.01],sh:TT},{sky:3,rays:0,sunMul:1,shMul:1.25,exposure:.36,cloud:0,fog:.0011,bloom:.035,warm:-.07,sat:.78,contrast:1.08,lift:[0,.004,.014],fogTint:[.9,.95,1.05],wind:.32,moon:!0,sunE:[1.15,1.32,1.7],sh:ET}],AT=[[-62,44],[-25,17],[3,.6],[-4,-16]],RT=[[2,-40],[0,-26],[-3,-7],[-9,16]],CT=["spring","summer","autumn","winter"],sv=[1,1.3,.85,.3],ov=[[1,1,1],[1.07,.98,.88],[.86,.86,1],[.6,.7,1]],Xt=`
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
float cone = smoothstep(0.9781, 0.9976, ca);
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
vec2 q = abs(vec2(dot(rel, rgt), dot(rel, fwd))) - vec2(0.86, 2.24);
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
float ell = length(vec2(dx/2.55, (dz - 0.15)/3.85)) + n*0.2;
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
`,rf=`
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
`,ko=`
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
`,no="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Xp=`
vec3 boxCentre(vec3 box){
vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
vec2 f2 = normalize(fwd.xz + vec2(1e-5));
return vec3(cameraPosition.x + f2.x*box.x*0.3, cameraPosition.y - 1.6, cameraPosition.z + f2.y*box.z*0.3);
}
vec2 boxXZ(vec2 r, vec3 ctr, vec3 box){ return ctr.xz + (fract(r - ctr.xz/box.xz) - 0.5)*box.xz; }
`,af="vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);",PT=`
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
}`,IT=`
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
}`,DT=`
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
c += vanLights(alb, N, vWP);
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c, 1.0);
}`,LT=`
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
}`,NT=`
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
c += vanLights(alb*mix(0.5, 1.0, t), Nl, vWP);
c = mix(c, vFogC, vFogF);
gl_FragColor = vec4(c, 1.0);
}`,FT=`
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
${af}
vec3 wp = c + (right*position.x + up*position.y)*R;
vUv = position.xy*0.5 + 0.5; vWP = c;
vSh = shadowAt(c, 0.004, 2.0)*cloudAt(c);
vFogF = fogAmount(c); vFogC = fogColor(normalize(c - cameraPosition));
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,UT=`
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
}`,OT=`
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
}`,BT=`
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
}`,zT=`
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
}`,kT=`
varying float vA; varying float vX; varying vec3 vCol;
void main(){
float a = vA*(1.0 - vX*vX);
if (a < 0.002) discard;
gl_FragColor = vec4(vCol*a*0.5, a*0.3);
}`,HT=`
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
${af}
float size = 0.0055 + 0.0075*pow(fract(iR.w*13.7), 1.5);
float blur = RS(2.2, 0.5, dist);
float S = max(size*(1.0 + blur*3.5), dist*uPixAng*1.5);
vBlur = blur;
float edge = 1.0 - smoothstep(uBox.x*0.34, uBox.x*0.5, length(p.xz - ctr.xz));
vA = edge*smoothstep(0.15, 0.5, dist)*clamp(size*2.2/S, 0.2, 1.0)*smoothstep(0.0, 0.05, ty)*smoothstep(-0.02, 0.15, p.y - groundAt(p.xz));
vQ = position.xy; vWP = p;
gl_Position = projectionMatrix*viewMatrix*vec4(p + (right*position.x + up*position.y)*S, 1.0);
}`,VT=`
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
}`,GT=`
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
}`,WT=`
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
}`,XT=`
attribute vec4 iP; varying vec2 vUv; varying float vA; varying vec3 vWP;
void main(){
${af}
float r = iP.w*6.283;
vec2 q = vec2(position.x*cos(r*0.15) - position.y*sin(r*0.15), position.x*sin(r*0.15) + position.y*cos(r*0.15));
vec3 wp = iP.xyz + (right*q.x + up*q.y)*0.03;
vUv = position.xy*0.5+0.5; vA = clamp(iP.w, 0.0, 1.0); vWP = iP.xyz;
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,qT=`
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
}`,YT=`
attribute vec4 iA; uniform vec3 uHome; varying vec2 vUv; varying float vB; varying vec3 vWP;
void main(){
vec3 p = iA.xyz;
float t = uTime*0.12 + iA.w*40.0;
p.x += sin(t*1.3 + iA.w*9.0)*0.8 + uWindDir.x*mod(uTime*0.35 + iA.w*30.0, 30.0) - 6.0;
p.z += cos(t*1.1 + iA.w*5.0)*0.8 + uWindDir.y*mod(uTime*0.35 + iA.w*30.0, 30.0) - 6.0;
p.y += sin(t*2.0 + iA.w*3.0)*0.35;
p += uHome;
${af}
float s = 0.006 + 0.006*fract(iA.w*13.0);
vec3 wp = p + (right*position.x + up*position.y)*s;
vec3 V = normalize(cameraPosition - p);
float ph = fract(iA.w*31.0 + uTime*0.03);
vB = pow(max(dot(-V, uSunDir), 0.0), 6.0)*smoothstep(0.0, 0.25, ph)*RS(1.0, 0.75, ph);
vUv = position.xy; vWP = p;
gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,ZT=`
varying vec2 vUv; varying float vB; varying vec3 vWP;
void main(){
float d = length(vUv); if (d > 1.0) discard;
float a = RS(1.0, 0.0, d);
gl_FragColor = vec4(uSunCol*vB*a*0.9*shadowAt(vWP, 0.0008, 1.5), 1.0);
}`,av=`
varying vec3 vWP; varying vec3 vN; varying vec2 vUv;
void main(){
vec4 w = uTreeM*vec4(position, 1.0);
w.xyz += treeWind(w.xyz, 0.0);
vWP = w.xyz; vN = normalize(mat3(uTreeM)*normal); vUv = uv;
gl_Position = projectionMatrix*viewMatrix*w;
}`,JT=`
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
}`,lv=`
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
}`,KT=`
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
}`,$T=`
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
}`,QT=`
uniform sampler2D uImp0; uniform sampler2D uImp1; uniform sampler2D uImp2; varying vec2 vUv; varying vec3 vWP; varying float vView;
void main(){
vec4 t = vView < 0.5 ? texture2D(uImp0, vUv) : vView < 1.5 ? texture2D(uImp1, vUv) : texture2D(uImp2, vUv);
float a = clamp((t.a - 0.5)/max(fwidth(t.a), 1e-3) + 0.5, 0.0, 1.0);
if (a < 0.02) discard;
vec3 c = t.rgb/max(t.a, 0.3)*0.7;
vec3 V = normalize(cameraPosition - vWP);
c = mix(c, fogColor(-V), fogAmount(vWP));
gl_FragColor = vec4(c, a);
}`,jT=`
attribute float aPart; varying vec3 vL; varying vec3 vLN; varying vec3 vWP; varying vec3 vN; varying float vP;
void main(){ vL = position; vLN = normal; vP = aPart; vec4 w = modelMatrix*vec4(position, 1.0); vWP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`,eE=`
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
if (uGlow < 0.5 && vP > 0.5) {
vec3 envR = reflect(-V, N);
vec3 skyRefl = envR.y >= -0.02 ? min(skyRad(normalize(vec3(envR.x, max(envR.y, 0.015), envR.z))), vec3(2.8)) : fogColor(envR)*0.22;
float reflAmt = (vP > 5.5 && vP < 7.5) ? 0.65 : (vP > 3.5 && vP < 4.5) ? 0.22 : (vP > 1.5 && vP < 3.5) ? 0.52 : 0.08;
c += skyRefl*fr*reflAmt;
if (vP > 5.5 && vP < 7.5) {
c += sunLight(vec3(0.0), N, V, sh, 0.055, 0.0, vec3(0.0))*0.45;
vec3 warmBounce = uFogTint*0.035*ao*max(0.25, 1.0 - max(N.y, 0.0));
c += alb*warmBounce;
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
}`,tE=`
varying float vT; varying vec3 vWP; varying vec3 vN;
void main(){ vT = -position.y/12.0; vec4 w = modelMatrix*vec4(position, 1.0); vWP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`,nE=`
uniform float uOn; uniform vec3 uCol; varying float vT; varying vec3 vWP; varying vec3 vN;
void main(){
vec3 V = normalize(cameraPosition - vWP);
float edge = pow(abs(dot(normalize(vN), V)), 1.6);
float a = uOn*edge*(pow(1.0 - vT, 2.2)*0.26 + exp(-vT*14.0)*0.5)*smoothstep(0.0, 0.015, vT);
gl_FragColor = vec4(uCol*a, 1.0);
}`,iE=`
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
}`,rE=`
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
}`,sE=`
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
}`,oE=`
uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uRadius; varying vec2 vUv;
void main(){
vec2 t = uTexel*uRadius;
vec3 c = texture2D(uSrc, vUv).rgb*4.0;
c += (texture2D(uSrc, vUv+vec2(-t.x,0.)).rgb + texture2D(uSrc, vUv+vec2(t.x,0.)).rgb + texture2D(uSrc, vUv+vec2(0.,-t.y)).rgb + texture2D(uSrc, vUv+vec2(0.,t.y)).rgb)*2.0;
c += texture2D(uSrc, vUv+vec2(-t.x,-t.y)).rgb + texture2D(uSrc, vUv+vec2(t.x,-t.y)).rgb + texture2D(uSrc, vUv+vec2(-t.x,t.y)).rgb + texture2D(uSrc, vUv+vec2(t.x,t.y)).rgb;
gl_FragColor = vec4(c/16.0, 1.0);
}`,aE=`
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
}`,lE=`
uniform sampler2D uScene; uniform sampler2D uBloom; uniform sampler2D uRays; uniform float uRayAmt; uniform float uBloomAmt; uniform float uExposure;
uniform float uSat; uniform float uWarm; uniform float uContrast; uniform float uVig; uniform float uTime; uniform vec2 uRes; uniform vec3 uLift; uniform float uFade;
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
c *= 1.0 - uFade;
gl_FragColor = vec4(c, 1.0);
}`;function Xa(r,e){let t=document.createElement("canvas");t.width=t.height=r;let n=t.getContext("2d");n&&e(n,r);let i=new ql(t);return i.colorSpace=ki,i.minFilter=dr,i.generateMipmaps=!0,i}function cE(r,e){let t=zr(77);r.translate(e/2,e/2);let n=e*.46;for(let s=0;s<520;s++){let o=t()*Math.PI*2,a=t()*2-1,l=Math.sqrt(1-a*a),c=n*l*(.88+.12*t()),u=Math.cos(o)*c,h=Math.sin(o)*c,f=a>0;r.strokeStyle=`rgba(255,255,255,${f?.32:.14})`,r.lineWidth=.7,r.beginPath(),r.moveTo(Math.cos(o)*n*.12,Math.sin(o)*n*.12),r.lineTo(u*.82,h*.82),r.stroke();for(let d=0;d<7;d++){let _=o+(d-3)*.16+(t()-.5)*.08,p=n*(.16+.05*t())*(.4+.6*l);r.strokeStyle=`rgba(255,255,255,${f?.42:.18})`,r.lineWidth=.55,r.beginPath(),r.moveTo(u*.82,h*.82),r.lineTo(u*.82+Math.cos(_)*p,h*.82+Math.sin(_)*p),r.stroke()}}let i=r.createRadialGradient(0,0,0,0,0,n*.16);i.addColorStop(0,"rgba(120,100,70,1)"),i.addColorStop(1,"rgba(150,130,100,0)"),r.fillStyle=i,r.beginPath(),r.arc(0,0,n*.16,0,Math.PI*2),r.fill()}function uE(r,e){let t=zr(41);r.translate(e/2,e/2);let n=e*.46;for(let s=0;s<4;s++){let o=70-s*12,a=n*(1-s*.2);for(let l=0;l<o;l++){let c=l/o*Math.PI*2+t()*.08+s*.3,u=a*(.82+.18*t()),h=190+Math.floor(t()*60)-s*18;r.strokeStyle=`rgba(${h},${h},${h},0.95)`,r.lineWidth=3.2-s*.5,r.lineCap="round",r.beginPath(),r.moveTo(Math.cos(c)*a*.18,Math.sin(c)*a*.18),r.lineTo(Math.cos(c)*u,Math.sin(c)*u),r.stroke()}}let i=r.createRadialGradient(0,0,0,0,0,n*.3);i.addColorStop(0,"rgba(150,150,150,1)"),i.addColorStop(1,"rgba(210,210,210,0)"),r.fillStyle=i,r.beginPath(),r.arc(0,0,n*.3,0,Math.PI*2),r.fill()}function hE(r,e){r.translate(e/2,e*.62),r.strokeStyle="rgba(255,255,255,0.9)",r.lineWidth=1,r.beginPath(),r.moveTo(0,e*.3),r.lineTo(0,-e*.05),r.stroke(),r.fillStyle="rgba(170,140,100,1)",r.beginPath(),r.ellipse(0,e*.3,2,5,0,0,Math.PI*2),r.fill();for(let t=0;t<15;t++){let n=-Math.PI/2+(t-7)*.2;r.strokeStyle="rgba(255,255,255,0.75)",r.lineWidth=.8,r.beginPath(),r.moveTo(0,-e*.05),r.lineTo(Math.cos(n)*e*.36,-e*.05+Math.sin(n)*e*.3),r.stroke()}}function fE(r,e){let t=zr(64),n=e/2,i=(l,c,u,h,f,d)=>{r.save(),r.translate(l,c),r.rotate(u);let _=r.createLinearGradient(0,0,h,0);_.addColorStop(0,`rgb(${Math.round(d*.55)},0,0)`),_.addColorStop(.35,`rgb(${d},0,0)`),_.addColorStop(1,`rgb(${Math.round(d*.92)},0,0)`),r.fillStyle=_,r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(h*.25,-f,h*.95,-f*.9,h,0),r.bezierCurveTo(h*.95,f*.9,h*.25,f,0,0),r.fill(),r.restore()},s=(l,c,u,h)=>{let f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,`rgb(0,${h},0)`),f.addColorStop(.8,`rgb(0,${Math.round(h*.85)},0)`),f.addColorStop(1,"rgba(0,120,0,0)"),r.fillStyle=f,r.beginPath(),r.arc(l,c,u,0,Math.PI*2),r.fill()},o=n/2,a=n/2;for(let l=0;l<5;l++)i(o,a,l/5*Math.PI*2+.3,n*.44,n*.2,235);s(o,a,n*.11,200),o=n*1.5,a=n/2;for(let l=0;l<26;l++)i(o,a,l/26*Math.PI*2+t()*.1,n*(.4+t()*.06),n*.045,230+Math.floor(t()*25));s(o,a,n*.14,255),o=n/2,a=n*1.5;for(let[l,c,u]of[[-2.2,.36,.17],[-.95,.36,.17],[-2.9,.3,.14],[-.25,.3,.14],[1.57,.42,.2]])i(o,a,l,n*c,n*u,215);s(o,a,n*.07,230),o=n*1.5,a=n*1.5;for(let l=0;l<4;l++)i(o,a,l/4*Math.PI*2+.6,n*.32,n*.18,225);s(o,a,n*.06,255)}function dE(r,e){let t=e/2;r.save(),r.translate(t/2,t/2),r.rotate(-Math.PI/4);let n=t*.42,i=t*.22,s=r.createLinearGradient(-i,0,i,0);s.addColorStop(0,"rgb(190,190,190)"),s.addColorStop(.5,"rgb(240,240,240)"),s.addColorStop(1,"rgb(175,175,175)"),r.fillStyle=s,r.beginPath(),r.moveTo(0,-n),r.bezierCurveTo(i*1.2,-n*.5,i,n*.5,0,n*.8),r.bezierCurveTo(-i,n*.5,-i*1.2,-n*.5,0,-n),r.fill(),r.strokeStyle="rgb(120,120,120)",r.lineWidth=2,r.beginPath(),r.moveTo(0,-n*.9),r.lineTo(0,n),r.stroke();for(let a=-3;a<=3;a++)a&&(r.lineWidth=1,r.beginPath(),r.moveTo(0,a*n*.2),r.lineTo(Math.sign(a)*i*.7,a*n*.2-n*.18),r.stroke(),r.beginPath(),r.moveTo(0,a*n*.2),r.lineTo(-Math.sign(a)*i*.7,a*n*.2-n*.18),r.stroke());r.restore(),r.save(),r.translate(t*1.5,t/2),r.fillStyle="rgb(225,225,225)",r.beginPath();for(let a=0;a<=60;a++){let l=a/60*Math.PI*2,c=t*.38*(.62+.38*Math.pow(Math.abs(Math.cos(l*2.5)),.6))*(l>Math.PI*.35&&l<Math.PI*.65?.4:1);r.lineTo(Math.cos(l-Math.PI/2)*c,Math.sin(l-Math.PI/2)*c)}r.fill(),r.strokeStyle="rgb(140,140,140)",r.lineWidth=1.5;for(let a of[-1.57,-.5,-2.64,.6,-3.7])r.beginPath(),r.moveTo(0,0),r.lineTo(Math.cos(a)*t*.33,Math.sin(a)*t*.33),r.stroke();r.restore(),r.save(),r.translate(t/2,t*1.5);let o=r.createLinearGradient(0,-t*.4,0,t*.4);o.addColorStop(0,"rgb(235,235,235)"),o.addColorStop(1,"rgb(170,170,170)"),r.fillStyle=o,r.beginPath(),r.moveTo(-t*.08,t*.38),r.bezierCurveTo(-t*.36,-t*.05,-t*.4,-t*.4,0,-t*.36),r.bezierCurveTo(t*.4,-t*.4,t*.36,-t*.05,t*.08,t*.38),r.closePath(),r.fill(),r.restore(),r.save(),r.translate(t*1.5,t*1.5),r.fillStyle="rgb(230,230,230)",r.beginPath(),r.ellipse(0,0,t*.26,t*.36,0,0,Math.PI*2),r.fill(),r.restore()}function pE(r,e){let t=zr(23);r.translate(e/2,e/2);for(let n=0;n<3;n++){let i=t()*Math.PI*2;r.strokeStyle="rgb(52,44,30)",r.lineWidth=3-n*.6,r.beginPath(),r.moveTo(0,0),r.lineTo(Math.cos(i)*e*.3,Math.sin(i)*e*.3),r.stroke()}for(let n=0;n<34;n++){let i=t()*Math.PI*2,s=e*(.06+.3*Math.sqrt(t())),o=e*(.09+.06*t()),a=o*(.32+.12*t()),l=78+t()*34,c=34+t()*22,u=15+t()*15;r.save(),r.translate(Math.cos(i)*s,Math.sin(i)*s),r.rotate(i+(t()-.5)*1.4),r.fillStyle=`hsl(${l},${c}%,${u}%)`,r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(o*.3,-a,o*.75,-a*.8,o,0),r.bezierCurveTo(o*.75,a*.8,o*.3,a,0,0),r.fill(),r.strokeStyle=`hsla(${l},${c}%,${u+14}%,0.7)`,r.lineWidth=1,r.beginPath(),r.moveTo(o*.05,0),r.lineTo(o*.9,0),r.stroke(),r.restore()}}function qp(r,e){let t=[],n=[];for(let o=0;o<r;o++){let a=o/r;e&&(a=1-Math.pow(1-a,1.7)),t.push(-1,a,0,1,a,0)}t.push(0,1,0);for(let o=0;o<r-1;o++){let a=o*2;n.push(a,a+1,a+2,a+1,a+3,a+2)}let i=(r-1)*2;n.push(i,i+1,r*2);let s=new Ms;return s.setAttribute("position",Pi(t,3)),s.setIndex(n),s}function qa(r){let e=new Ms;return e.setAttribute("position",Pi(r||[-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e}function Yp(r,e){let t=qa(),n=zr(e),i=new Float32Array(r*4),s=new Float32Array(r*4);for(let o=0;o<r;o++)i.set([n(),n(),n(),n()],o*4),s.set([n(),n(),n(),n()],o*4);return t.setAttribute("iR",Sn(i,4)),t.setAttribute("iS",Sn(s,4)),t.instanceCount=r,t}function lf(r,e){let t=0,n=0,i=r.map(d=>{let _=d.g;return t+=_.attributes.position.count,n+=_.index?_.index.count:_.attributes.position.count,_}),s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),l=e?new Float32Array(t*3):null,c=new Uint32Array(n),u=0,h=0;i.forEach((d,_)=>{let p=d.attributes.position,g=d.attributes.normal;for(let m=0;m<p.count;m++)s[(u+m)*3]=p.getX(m),s[(u+m)*3+1]=p.getY(m),s[(u+m)*3+2]=p.getZ(m),o[(u+m)*3]=g.getX(m),o[(u+m)*3+1]=g.getY(m),o[(u+m)*3+2]=g.getZ(m),a[u+m]=e?r[_].wing||0:r[_].part,l&&l.set(r[_].color||[1,1,1],(u+m)*3);if(d.index)for(let m=0;m<d.index.count;m++)c[h+m]=d.index.getX(m)+u;else for(let m=0;m<p.count;m++)c[h+m]=u+m;h+=d.index?d.index.count:p.count,u+=p.count,d.dispose()});let f=e?new Ms:new Kn;return f.setAttribute("position",new ni(s,3)),f.setAttribute("normal",new ni(o,3)),f.setAttribute(e?"aWing":"aPart",new ni(a,1)),l&&f.setAttribute("color",new ni(l,3)),f.setIndex(new ni(c,1)),f}function mE(r){let e=zr(r),t=[],n=[],i=[],s=[],o=[],a=[],l=Se(0,1,0),c=Se(),u=Se(),h=Se(),f=(g,m,y)=>{let R=m>.25?9:m>.08?6:4,b=t.length/3,T=0,E=Math.max(1,Math.round(2*Math.PI*m)),v=Se(1,0,0);for(let S=0;S<g.length;S++){let M=g[Math.max(0,S-1)],x=g[Math.min(g.length-1,S+1)],I=c.copy(x).sub(M).normalize();u.copy(v).sub(I.clone().multiplyScalar(v.dot(I))),u.lengthSq()<1e-6&&u.set(1,0,0).cross(I),u.normalize(),v=u.clone(),h.crossVectors(I,u).normalize(),S>0&&(T+=g[S].distanceTo(g[S-1]));let P=_e(m,y,S/(g.length-1));for(let F=0;F<=R;F++){let C=F/R*Math.PI*2,U=u.x*Math.cos(C)+h.x*Math.sin(C),z=u.y*Math.cos(C)+h.y*Math.sin(C),B=u.z*Math.cos(C)+h.z*Math.sin(C);t.push(g[S].x+U*P,g[S].y+z*P,g[S].z+B*P),n.push(U,z,B),i.push(F/R*E,T)}}for(let S=0;S<g.length-1;S++)for(let M=0;M<R;M++){let x=b+S*(R+1)+M,I=x+R+1;s.push(x,I,x+1,x+1,I,I+1)}},d=(g,m,y)=>{let R=Se(e()-.5,e()-.5,e()-.5).normalize(),b=m.clone().multiplyScalar(.6).add(R).normalize(),T=Se().crossVectors(b,l);T.lengthSq()<1e-4&&T.set(1,0,0),T.normalize();let E=Se().crossVectors(b,T).normalize(),v=y*(.8+.4*e());o.push(T.x*v,T.y*v,T.z*v,E.x*v,E.y*v,E.z*v,b.x*v,b.y*v,b.z*v,g.x,g.y,g.z)},_=(g,m,y,R,b)=>{let T=Math.max(2,Math.ceil(y/1.1)),E=[g.clone()],v=m.clone(),S=Se(g.x,0,g.z);for(let F=0;F<T;F++)v.add(Se(e()-.5,e()-.5,e()-.5).multiplyScalar(b===0?.08:.32)),v.y+=b===0?.05:b===1?.012:b>2?-.05:0,S.lengthSq()>.01&&v.addScaledVector(S.clone().normalize(),.05),v.normalize(),E.push(E[F].clone().addScaledVector(v,y/T));let M=b===0?R*.78:R*.35;if(f(E,R,M),b===0)for(let F=0;F<=T;F++){let C=F/T;a.push({x:E[F].x,y:E[F].y,z:E[F].z,r:_e(R,M,C)})}let x=F=>{let C=F*T,U=Math.min(T-1,Math.floor(C)),z=C-U;return{p:E[U].clone().lerp(E[U+1],z),d:E[U+1].clone().sub(E[U]).normalize(),r:_e(R,M,F)}};if(b>=2){let F=b===2?1.7:1.05;for(let U=y*(b===2?.5:.25);U<=y;U+=F){let z=x(Math.min(1,U/y));d(z.p,z.d,b===4?1.9:2.2),b>=3&&e()<.45&&d(z.p.clone().add(Se(e()-.5,e()-.5,e()-.5).multiplyScalar(.9)),z.d,1.8)}let C=x(1);d(C.p,C.d,2.3)}if(b>=4)return;let I=b===0||b===1?4:3,P=e()*Math.PI*2;for(let F=0;F<I;F++){let C=b===0?.92+.08*e():.3+.7*(F+.5+(e()-.5)*.6)/I,U=x(Ye(C,0,1)),z;if(b===0){let W=P+F/I*Math.PI*2+(e()-.5)*.7,N=(46+e()*22)*(Math.PI/180);z=Se(Math.sin(N)*Math.cos(W),Math.cos(N),Math.sin(N)*Math.sin(W))}else{let W=Se().crossVectors(U.d,Se(e()-.5,e()-.5,e()-.5)).normalize(),N=(28+e()*26)*(Math.PI/180);z=U.d.clone().applyAxisAngle(W,N),z.y+=.15,z.normalize()}let B=b===0?7.6+e()*2:y*(.56+.16*e()),ee=b===0?R*.56:U.r*.66;_(U.p,z,B,ee,b+1)}};_(Se(0,-.3,0),Se(.04,1,.02).normalize(),3.9,.6,0);let p=new Kn;return p.setAttribute("position",Pi(t,3)),p.setAttribute("normal",Pi(n,3)),p.setAttribute("uv",Pi(i,2)),p.setIndex(s),{bark:p,leaves:new Float32Array(o),nLeaves:o.length/12,trunk:a}}function gE(){let r=new Ms,e=[-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0,0,-.5,-.5,0,-.5,.5,0,.5,.5,0,.5,-.5],t=[0,0,1,0,0,1,0,0,1,0,0,1,1,0,0,1,0,0,1,0,0,1,0,0],n=[0,0,1,0,1,1,0,1,0,0,1,0,1,1,0,1];return r.setAttribute("position",Pi(e,3)),r.setAttribute("normal",Pi(t,3)),r.setAttribute("uv",Pi(n,2)),r.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),r}function Ci(r,e,t,n,i){let s=new ii(r,e,t,Math.ceil(r*13),Math.ceil(e*13),Math.ceil(t*10)),o=s.attributes.position,a=s.attributes.normal,l=[r/2-n,e/2-n,t/2-n],c=Se(),u=Se(),h=Se();for(let f=0;f<o.count;f++)c.fromBufferAttribute(o,f),u.set(Ye(c.x,-l[0],l[0]),Ye(c.y,-l[1],l[1]),Ye(c.z,-l[2],l[2])),h.copy(c).sub(u),h.lengthSq()<1e-9&&h.fromBufferAttribute(a,f),h.normalize(),c.copy(u).addScaledVector(h,n),i?.(c),o.setXYZ(f,c.x,c.y,c.z),a.setXYZ(f,h.x,h.y,h.z);return s}var Kp=r=>(e,t,n=0,i=0,s=0)=>{e.translate(n,i,s),r.push({g:e,part:t})};function gv(r,e,t,n,i){for(let s of n)for(let o of i){let a=new ri(e,e,t,22);a.rotateZ(Math.PI/2),r(a,1,s,e,o);let l=new ri(e*.5,e*.5,t+.02,16);l.rotateZ(Math.PI/2),r(l,2,s,e,o)}}function _E(){let r=[],e=Kp(r);e(Ci(1.74,1.56,4.3,.26,t=>{t.y+=1.2,t.x*=1-.07*At(1.3,1.98,t.y),t.z>0&&(t.z-=.12*At(1.15,1.98,t.y)),t.y=Math.max(t.y,.42)}),0),gv(e,.36,.24,[-.8,.8],[-1.25,1.25]);for(let t of[-1,1])e(new ii(1.86,.13,.14),2,0,.6,t*2.19);for(let t of[-1,1]){let n=new ri(.105,.105,.06,18);n.rotateX(Math.PI/2),e(n,3,t*.58,.88,2.14),e(new ii(.08,.2,.04),5,t*.74,.86,-2.16),e(new ii(.05,.05,3.2),4,t*.66,2.06,-.2)}for(let t of[-1.6,-.6,.4,1.2])e(new ii(1.36,.04,.05),4,0,2.06,t);for(let t of[-1,1])for(let n of[-1.5,1.1])e(new ii(.04,.1,.04),4,t*.66,2,n);return lf(r,!1)}function vE(){let r=[],e=Kp(r),t=(M,x,I,P,F)=>{let C=[],U=[];for(let at=0;at<=M;at++){let Be=at/M;for(let Ze=0;Ze<=x;Ze++){let Tt=I(Be,Ze/x);C.push(Tt[0],Tt[1],Tt[2])}}let z=Math.min(Math.floor(M/2),M-1),B=Math.min(Math.floor(x/2),x-1),ee=I(z/M,B/x),W=I((z+1)/M,B/x),N=I(z/M,(B+1)/x),oe=W[0]-ee[0],Oe=W[1]-ee[1],qe=W[2]-ee[2],Q=N[0]-ee[0],ve=N[1]-ee[1],Te=N[2]-ee[2],Ee=Oe*Te-qe*ve,Re=qe*Q-oe*Te,ze=oe*ve-Oe*Q,kt=Ee*P[0]+Re*P[1]+ze*P[2]<0;for(let at=0;at<M;at++)for(let Be=0;Be<x;Be++){let Ze=at*(x+1)+Be,Tt=Ze+(x+1),xt=Ze+1,j=Tt+1;kt?U.push(Ze,xt,Tt,Tt,xt,j):U.push(Ze,Tt,xt,Tt,j,xt)}let Ve=new Kn;Ve.setAttribute("position",Pi(C,3)),Ve.setIndex(U),Ve.computeVertexNormals(),e(Ve,F)},n=(M,x)=>{if(x<=M[0][0])return M[0][1];for(let I=0;I<M.length-1;I++){let[P,F]=M[I],[C,U]=M[I+1];if(x<=C){let z=(x-P)/(C-P);return F+(U-F)*z*z*(3-2*z)}}return M[M.length-1][1]},i=M=>n([[-2.26,.955],[-1.72,.945],[-1.42,.938],[-.6,.9],[0,.885],[.68,.875],[1.42,.845],[1.86,.785],[2.1,.72],[2.26,.655]],M),s=M=>2.41-.16*Math.pow(Ye(M/.76,0,1.15),2),o=M=>-2.35+.12*Math.pow(Ye(M/.78,0,1.15),2),a=M=>{let x=.895;return M>1.72&&(x-=.115*Math.pow(At(1.72,2.26,M),1.3)),M<-1.78&&(x-=.1*Math.pow(At(-1.78,-2.26,M),1.3)),x+=.052*Math.exp(-Math.pow((M-1.42)/.44,2)),x+=.072*Math.exp(-Math.pow((M+1.42)/.52,2)),x-=.016*Math.exp(-Math.pow((M+.05)/.65,2)),x},l=M=>a(M)-.082,c=(M,x,I,P)=>{let F=i(x),C=_e(I,F,P),U=a(x),z=Math.exp(-Math.pow(x/.68,2))*At(.95,.65,Math.abs(x-1.42))*At(.95,.65,Math.abs(x+1.42)),B=Math.exp(-Math.pow((x-1.42)/.46,2)),ee=Math.exp(-Math.pow((x+1.42)/.5,2)),W=(.022*B+.026*ee)*At(0,.25,P)*At(.85,.35,P),N=0;if(P<.76){let oe=P/.76;N=-.052*Math.pow(1-oe,1.8)+W-.026*z*Math.sin(Math.PI*Ye((oe-.08)/.65,0,1))}else{let oe=(P-.76)/.24;N=-.082*Math.pow(oe,1.15)+.008*Math.sin(Math.PI*oe)}return[M*(U+N),C,x]},u=[];for(let M of[-2.26,-2.18,-2.06,-1.94,-1.86])u.push({z:M,yBot:_e(.24,.175,At(-2.26,-1.83,M)),arch:!1});for(let M=0;M<=14;M++){let x=M/14*Math.PI;u.push({z:-1.42-.41*Math.cos(x),yBot:.175+.56*Math.pow(Math.sin(x),.8),arch:!0})}for(let M of[-.9,-.7,-.45,-.2,.05,.3,.55,.8,.94])u.push({z:M,yBot:.17,arch:!1});for(let M=0;M<=14;M++){let x=M/14*Math.PI;u.push({z:1.42-.4*Math.cos(x),yBot:.17+.555*Math.pow(Math.sin(x),.8),arch:!0})}for(let M of[1.89,1.98,2.08,2.18,2.26])u.push({z:M,yBot:_e(.17,.165,At(1.82,2.26,M)),arch:!1});let h=(M,x,I,P)=>{let F=[],C=[],U=u.length-1;for(let qe=0;qe<=U;qe++){let Q=u[qe];for(let ve=0;ve<=P;ve++){let Te=c(M,Q.z,Q.yBot,_e(x,I,ve/P));F.push(Te[0],Te[1],Te[2])}}let z=Math.floor(U/2),B=c(M,u[z].z,u[z].yBot,x),ee=c(M,u[z+1].z,u[z+1].yBot,x),W=c(M,u[z].z,u[z].yBot,I),oe=((ee[1]-B[1])*(W[2]-B[2])-(ee[2]-B[2])*(W[1]-B[1]))*M<0;for(let qe=0;qe<U;qe++)for(let Q=0;Q<P;Q++){let ve=qe*(P+1)+Q,Te=ve+(P+1),Ee=ve+1,Re=Te+1;oe?C.push(ve,Ee,Te,Te,Ee,Re):C.push(ve,Te,Ee,Te,Re,Ee)}let Oe=new Kn;Oe.setAttribute("position",Pi(F,3)),Oe.setIndex(C),Oe.computeVertexNormals(),e(Oe,6)};for(let M of[-1,1]){h(M,0,.42,4),h(M,.42,.76,4),h(M,.76,1,4);for(let x of[-1.42,1.42]){let I=x<0?.41:.4,P=x<0?.56:.555,F=x<0?.175:.17;t(16,2,(C,U)=>{let z=C*Math.PI,B=x-I*Math.cos(z),ee=F+P*Math.pow(Math.sin(z),.8),[W]=c(M,B,ee,0);return[W-M*U*.055,ee-U*.008,B]},[M*.3,-1,0],6),t(16,4,(C,U)=>{let z=C*Math.PI,B=x-(I-.025)*Math.cos(z),ee=F+(P-.02)*Math.pow(Math.sin(z),.8),[W]=c(M,B,ee,0);return[W-M*(.04+U*.36),ee,B]},[0,-1,0],4)}}t(24,20,(M,x)=>{let I=M*2-1,P=_e(.68,2.26,x),F=l(P),C=I*F,U=_e(.68,s(Math.abs(C)),x),z=i(P),B=(1-I*I)*_e(.052,.014,x),ee=.024*Math.exp(-Math.pow(I/.28,2))*Math.sin(Math.PI*Ye(x*.92,0,1)),W=-.008*Math.exp(-Math.pow((Math.abs(I)-.36)/.08,2))*Math.sin(Math.PI*Ye(x,0,1)),N=z+B+ee+W;if(x>.85){let oe=At(.85,1,x);N-=(.045*(1-Ye(Math.abs(I)*1.15,0,1))+.016)*oe}return[C,N,U]},[0,1,0],6),t(24,12,(M,x)=>{let I=(M*2-1)*.71,P=_e(.168,.618-.015*Math.pow(Math.abs(M*2-1),2),x),F=s(Math.abs(I))-.045-(1-x)*.015;return[I,P,F]},[0,0,1],4),t(6,12,(M,x)=>{let I=(M*2-1)*.028,P=_e(.18,.648,x),F=s(Math.abs(I))+.006*Math.sin(Math.PI*Ye(x*.9,0,1));return[I,P,F]},[0,0,1],6),t(14,4,(M,x)=>{let I=(M*2-1)*.275,P=_e(.165,.228,x),F=s(Math.abs(I))+.005-(1-x)*.01;return[I,P,F]},[0,0,1],6);for(let M of[-1,1]){t(12,8,(x,I)=>{let P=_e(.245,.735,x),F=_e(.545,.562,x),C=_e(.39,.435,x),U=_e(C,F,I),z=s(P)+.004;return[M*P,U,z]},[M*.25,.08,1],6),t(10,10,(x,I)=>{let P=Math.sin(x*Math.PI*.5),F=a(2.26)*(1-.08*Math.pow(I,1.15)),C=M*_e(.725,F,P),U=_e(.165,_e(.64,i(2.26),x),I),z=_e(s(.725)+.004,2.26,x);return[C,U,z]},[M*.72,.05,.7],6),t(8,3,(x,I)=>{let P=_e(.25,.725,x),F=_e(.165,.208,I),C=s(P)+.004;return[M*P,F,C]},[0,0,1],6);for(let x of[.285,.345])t(6,2,(I,P)=>{let F=_e(.28,.68,I);return[M*F,x+(P-.5)*.015,s(F)-.018+(P-.5)*.012]},[0,.3,1],4);t(6,12,(x,I)=>{let P=_e(.025,.245,x),F=_e(.225,.605,I),C=s(P)-.024;return[M*P,F,C]},[0,0,1],4);for(let x=0;x<6;x++){let I=.258+x*.057;t(6,2,(P,F)=>{let C=_e(.032,.238,P);return[M*C,I+(F-.5)*.014,s(C)-.008+(1-Math.abs(F-.5)*2)*.014]},[0,.2,1],4)}t(8,2,(x,I)=>{let P=_e(.025,.25,x),F=.595+I*.018;return[M*P,F,s(P)+.005]},[0,.2,1],4),t(12,6,(x,I)=>{let P=_e(.275,.725,x),F=_e(.542,.562,x),C=_e(.605,.642,Math.pow(x,.9)),U=_e(F,C,I),z=s(P)+.006-.036*Math.pow(x,1.8);return[M*P,U,z]},[M*.35,.12,1],4),t(10,3,(x,I)=>{let P=_e(.26,.73,x),F=_e(.602,.64,Math.pow(x,.9))+I*.025,C=s(P)+.006-.032*Math.pow(x,1.8);return[M*P,F,C]},[M*.2,.35,1],6);for(let[x,I,P]of[[-.016,.295,.695],[.01,.33,.67]])t(10,2,(F,C)=>{let U=_e(I,P,F),z=Ye((U-.275)/.47,0,1),ee=_e(.578,.614,z)+x+(C-.5)*.012,W=s(U)+.014-.036*Math.pow(z,1.8);return[M*U,ee,W]},[M*.35,.1,1],3);for(let x of[.39,.56]){let I=(x-.275)/.47,P=new ri(.022,.022,.014,14);P.rotateX(Math.PI/2),e(P,2,M*x,_e(.582,.614,I),s(x)+.01-.032*Math.pow(I,1.8))}}let f=new ri(.022,.022,.008,16);f.rotateX(Math.PI*.42),e(f,4,0,.625,2.415);let d=new ri(.015,.015,.01,16);d.rotateX(Math.PI*.42),e(d,2,0,.625,2.417),t(24,4,(M,x)=>{let I=M*2-1,P=I*.78,F=_e(.145,.166,x),C=s(Math.abs(P))+.042*(1-.35*I*I)-x*.12;return[P,F,C]},[0,1,.2],4);for(let M of[-1,1])e(Ci(.016,.055,.14,.004),4,M*.78,.175,2.16);let _=.68,p=.02,g=-.82,m=-1.68,y=-2.26,R=.57,b=1.385,T=M=>{if(M>p){let I=At(p,_,M);return _e(b-.025,i(_)+.042,Math.pow(I,1.15))}if(M>=g){let I=(M-g)/(p-g);return b-.025*Math.pow((I-.38)/.62,2)}let x=At(g,m,M);return _e(b-.032,i(m)+.028,Math.pow(x,1.05))},E=M=>M>p?_e(R,l(_)-.008,Ye((M-p)/(_-p),0,1)):M>=g?R-.015*Math.sin(Math.PI*(M-g)/(p-g)):_e(R,l(m)-.008,Math.pow(Ye((g-M)/(g-m),0,1),.85)),v=(M,x,I)=>{let P=_e(_,p,x),F=E(P),C=M*F,U=_e(i(_),b-.04,x)+(1-M*M)*_e(.052,.038,x)+.016*Math.sin(Math.PI*x);return[C,U-I,P-I*.8]};t(16,12,(M,x)=>v((M*2-1)*.9,x,.01),[0,.8,.6],8);for(let M of[-1,1])t(3,12,(x,I)=>v(M*_e(.9,1.01,x),I,0),[M*.3,.8,.6],6);t(18,16,(M,x)=>{let I=M*2-1,P=_e(p,g,x),F=E(P)-.045,C=I*F,U=.036*(1-I*I),z=.007*Math.exp(-Math.pow((Math.abs(I)-.42)/.25,2)),B=T(P)-.032+U+z;return[C,B,P]},[0,1,0],7);for(let M of[-1,1])t(3,16,(x,I)=>{let P=_e(p,g,I),F=E(P),C=M*_e(F-.05,F+.004,x),U=T(P)-.032+(1-x)*.006;return[C,U,P]},[M*.3,1,0],6);e(Ci(.034,.05,.13,.011,M=>{let x=At(-.025,.025,M.y);M.x*=1-.55*x,M.z-=.042*x}),7,0,T(-.62)+.02,-.62);let S=(M,x,I)=>{let P=_e(g,m,x),F=E(P),C=M*F,U=_e(T(g)-.034,i(m),x)+(1-M*M)*_e(.034,.028,x)+.014*Math.sin(Math.PI*x);return[C,U-I,P+I*.6]};t(16,12,(M,x)=>S((M*2-1)*.72,x,.012),[0,.85,-.5],8);for(let M of[-1,1])t(4,12,(x,I)=>S(M*_e(.72,1,x),I,0),[M*.35,.85,-.4],6);for(let M of[-1,1]){t(22,6,(x,I)=>{let P=_e(_-.04,-1.46,x),F=0;x<.3?F=_e(_-.04,p,x/.3):x<.72?F=_e(p,g,(x-.3)/.42):F=_e(g,-1.46,(x-.72)/.28);let C=T(F)-.042,U=M*(E(F)-.026),z=M*(l(P)-.014),B=i(P);return[_e(z,U,I),_e(B,C,I),_e(P,F,I)]},[M,.35,0],8);for(let[x,I]of[[_-.02,p],[p,g],[g,-1.56]])t(10,2,(P,F)=>{let C=_e(x,I,P),U=E(C),z=M*(U+.005*(1-F)),B=T(C)-.028,ee=C>0?.038:C<g?.065:.036;return[z,_e(B-ee,B,F),C]},[M,.25,0],6);e(Ci(.022,.44,.072,.008,x=>{let I=At(-.22,.22,x.y);x.x-=M*.14*I}),4,M*.68,1.11,-.44),t(14,2,(x,I)=>{let P=_e(_,m+.14,x),F=M*(l(P)-.005),C=i(P)+I*.02;return[F,C,P]},[M,.2,0],4)}e(Ci(1.26,.14,.56,.05),4,0,.9,.36);for(let M of[-1,1])e(Ci(.42,.48,.18,.07),9,M*.31,.98,-.38),e(Ci(.24,.18,.12,.05),9,M*.31,1.21,-.42);t(16,8,(M,x)=>{let I=M*2-1,P=_e(m,y,x),F=I*l(P),C=_e(m,o(Math.abs(F))+.04,x),U=i(P)+.025*(1-I*I)+.022*Math.pow(At(.65,1,x),1.4);return[F,U,C]},[0,1,-.1],6),t(14,4,(M,x)=>{let I=M*2-1,P=I*.65,F=.98+x*.026*(1-.2*I*I),C=o(Math.abs(P))+.04-x*.055;return[P,F,C]},[0,.7,-.7],4),t(24,10,(M,x)=>{let I=M*2-1,P=I*.75,F=.06*Math.pow(1-x,1.4)+.02*(1-x),C=o(Math.abs(P))+F,U=_e(.28,i(y)+.02*(1-I*I),x);return[P,U,C]},[0,0,-1],6);for(let M of[-1,1])t(10,10,(x,I)=>{let P=M*_e(.735,a(y)*(1-.07*I),Math.sin(x*Math.PI*.5)),F=.055*Math.pow(1-I,1.4)*(1-x),C=_e(o(.735),y+.02,x)+F,U=_e(.24,i(y),I);return[P,U,C]},[M*.72,0,-.7],6),t(12,4,(x,I)=>{let P=_e(.36,.77,x),F=_e(.835,.88,x)+(I-.5)*_e(.028,.052,x),C=o(P)-.008+.045*Math.pow(x,2);return[M*P,F,C]},[M*.25,.05,-1],5);t(14,4,(M,x)=>{let P=(M*2-1)*.68,F=_e(.19,.34,x),C=o(Math.abs(P))+.03-x*.03;return[P,F,C]},[0,-.2,-1],4);for(let M of[-.52,-.18,.18,.52])e(new ii(.018,.12,.12),4,M,.25,-2.31);for(let M of[-1,1])for(let x of[-.065,.065]){let I=new ri(.042,.042,.09,16);I.rotateX(Math.PI/2),e(I,2,M*.36+x,.25,-2.35);let P=new ri(.033,.033,.095,14);P.rotateX(Math.PI/2),e(P,4,M*.36+x,.25,-2.355)}for(let M of[-1,1])e(Ci(.14,.075,.1,.025,x=>{x.y>.015&&M*x.x<-.02&&(x.y+=.022*At(-.02,-.07,M*x.x))}),4,M*.87,.96,.44),e(new ii(.08,.026,.055),4,M*.78,.93,.46),e(Ci(.016,.135,.11,.004),4,M*.892,.67,.88),e(Ci(.018,.026,.13,.008),6,M*.89,.78,-.32),e(Ci(.055,.024,1.98,.008),4,M*.875,.168,0);e(new ii(1.52,.18,4.1),4,0,.3,0);for(let M of[-1,1])for(let[x,I]of[[1.42,!1],[-1.42,!0]]){let P=M*(I?.855:.835),F=I?.345:.335,C=F*.72,U=I?.265:.24,z=F,B=U*.5,ee=[new lt(C-.005,-B*.88),new lt(F-.022,-B),new lt(F,-B*.8),new lt(F,B*.8),new lt(F-.022,B),new lt(C-.005,B*.88)],W=new Jl(ee,32);W.rotateZ(-M*Math.PI/2),e(W,1,P,z,x);let N=new ri(C,C,U*.82,28,1,!0);N.rotateZ(Math.PI/2),e(N,4,P,z,x);let oe=new ri(C*.96,C*.96,.02,24);oe.rotateZ(Math.PI/2),e(oe,4,P-M*(B*.42),z,x);let Oe=new ri(C*.66,C*.66,.02,26);Oe.rotateZ(Math.PI/2),e(Oe,11,P+M*(B*.02),z,x);let qe=Ci(.052,.115,.085,.014);qe.rotateX(-.45),e(qe,10,P+M*(B*.12),z+C*.34,x-C*.44);let Q=new Ql(C-.008,.011,8,32);Q.rotateY(Math.PI/2),e(Q,2,P+M*(B*.78),z,x);let ve=new ri(.044,.044,.032,16);ve.rotateZ(Math.PI/2),e(ve,2,P+M*(B*.68),z,x);let Te=P+M*(B*.66);for(let Ee=0;Ee<5;Ee++){let Re=Ee/5*Math.PI*2+.18;for(let ze of[-1,1]){let kt=Re+ze*.18,Ve=C-.042,at=new ii(.018,Ve,.015);at.translate(0,.038+Ve*.5,0),at.rotateZ(-M*.09),at.rotateX(kt),e(at,2,Te,z,x)}}}return lf(r,!1)}function xE(){let r=[],e=Kp(r),t=(s,o,a,l)=>{let c=Se(s[0],s[1],s[2]),u=Se(o[0],o[1],o[2]).sub(c),h=new ri(a,a,u.length(),10);h.applyQuaternion(new Tr().setFromUnitVectors(Se(0,1,0),u.clone().normalize())),e(h,l,c.x+u.x/2,c.y+u.y/2,c.z+u.z/2)};gv(e,.32,.11,[0],[-.7,.72]);for(let s of[-.06,.06])t([s,.32,.72],[s,1,.5],.025,2);t([0,.32,-.7],[0,.84,-.22],.03,7),t([0,.42,.05],[0,.96,.46],.035,7),t([0,.42,.05],[0,.32,-.7],.03,7),e(new ii(.26,.26,.38),4,0,.47,.02),e(Ci(.34,.24,.56,.1),6,0,.9,.18),e(Ci(.28,.1,.62,.045),9,0,.87,-.37),e(Ci(.18,.06,.5,.028),6,0,.68,-.72),e(Ci(.16,.05,.4,.024),6,0,.68,.74),t([-.36,1.04,.5],[.36,1.04,.5],.018,4);let n=new ri(.085,.085,.08,18);n.rotateX(Math.PI/2),e(n,3,0,.92,.62),e(new ii(.12,.06,.04),5,0,.74,-.98),t([.16,.36,.1],[.16,.44,-.78],.04,2);let i=lf(r,!1);return i.rotateZ(.12),i}function cv(){let r=[],e=[],t=[],n=[],i=[],s=(h,f,d,_)=>{let p=r.length/3;h.forEach(g=>{r.push(...g.p),e.push(...g.n),t.push(...d),n.push(_&&g.w||0)}),f.forEach(g=>i.push(p+g[0],p+g[1],p+g[2]))},o=(h,f)=>Array.from({length:6},(d,_)=>{let p=_/6*Math.PI*2;return{p:[Math.cos(p)*f,Math.sin(p)*f*.85,h],n:[Math.cos(p),Math.sin(p),0]}}),a=[[-.16,.012],[-.08,.04],[.02,.05],[.1,.038],[.15,.028],[.19,.012]],l=[],c=[];a.forEach(([h,f])=>l.push(...o(h,f)));for(let h=0;h<a.length-1;h++)for(let f=0;f<6;f++){let d=h*6+f,_=h*6+(f+1)%6;c.push([d,d+6,_],[_,d+6,_+6])}s(l,c,[.05,.05,.055],!1),s([{p:[0,.005,-.15],n:[0,1,0]},{p:[-.05,0,-.27],n:[0,1,0]},{p:[0,.003,-.22],n:[0,1,0]},{p:[.05,0,-.27],n:[0,1,0]}],[[0,1,2],[0,2,3]],[.04,.04,.045],!1);for(let h of[-1,1])s([{p:[h*.03,.01,.06],n:[0,1,0],w:.1},{p:[h*.03,.01,-.06],n:[0,1,0],w:.1},{p:[h*.2,0,.03],n:[0,1,0],w:.55},{p:[h*.2,0,-.08],n:[0,1,0],w:.55},{p:[h*.38,-.01,-.06],n:[0,1,0],w:1}],[[0,2,1],[1,2,3],[2,4,3]],[.055,.055,.06],!0);let u=new Ms;return u.setAttribute("position",Pi(r,3)),u.setAttribute("normal",Pi(e,3)),u.setAttribute("color",Pi(t,3)),u.setAttribute("aWing",Pi(n,1)),u.setIndex(i),u}function yE(){let r=[],e=(s,o,a,l,c,u,h,f=10)=>{let d=new $l(1,f,Math.max(6,f-2));d.scale(s,o,a),d.translate(l,c,u),d.deleteAttribute("uv"),r.push({g:d,part:0,color:h,wing:0})},t=[.3,.12,.05],n=[.55,.45,.35],i=[.08,.05,.03];e(.045,.04,.09,0,.04,0,t),e(.035,.032,.04,0,.055,.095,t),e(.012,.016,.01,-.02,.085,.09,i,6),e(.012,.016,.01,.02,.085,.09,i,6),e(.03,.022,.06,0,.025,.01,n);for(let s=0;s<7;s++){let o=s/6,a=-.4-o*2.4,l=.11;e(.032+.012*Math.sin(o*3),.03,.04,0,.05+Math.sin(-a)*l*.9*o+.02,-.09-Math.cos(a)*l*o*.6-.02,t,8)}for(let[s,o]of[[-.035,.05],[.035,.05],[-.04,-.05],[.04,-.05]])e(.012,.012,.03,s,.008,o,t,6);return lf(r,!0)}function uv(r,e){let t=r.length-1,n=Ye(e,0,.99999)*t,i=Math.floor(n),s=n-i,o=f=>r[Ye(f,0,t)],a=o(i-1),l=o(i),c=o(i+1),u=o(i+2),h=(f,d,_,p)=>.5*(2*d+(-f+_)*s+(2*f-5*d+4*_-p)*s*s+(-f+3*d-3*_+p)*s*s*s);return Se(h(a.x,l.x,c.x,u.x),h(a.y,l.y,c.y,u.y),h(a.z,l.z,c.z,u.z))}function hv(r,e){let t=Math.min(r.length-2,Math.max(0,Math.floor(e))),n=Ye(e-t,0,1),i=o=>r[Ye(o,0,r.length-1)],s=(o,a,l,c,u)=>.5*(2*a+(-o+l)*u+(2*o-5*a+4*l-c)*u*u+(-o+3*a-3*l+c)*u*u*u);return[s(i(t-1)[0],i(t)[0],i(t+1)[0],i(t+2)[0],n),s(i(t-1)[1],i(t)[1],i(t+1)[1],i(t+2)[1],n)]}var Zp=r=>r[0]*.2126+r[1]*.7152+r[2]*.0722,fv=(r,e)=>{let t=r*Math.PI/180,n=e*Math.PI/180;return Se(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n))};function ME(r,e,t,n){let i;try{i=new jh({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:"low-power",preserveDrawingBuffer:!1})}catch{return}if(!i.capabilities.isWebGL2){i.dispose();return}i.autoClear=!1,i.outputColorSpace=Ro;let s=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),o=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,a=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=t.current,c={dpr:1,msaa:4,grass:1},u=Ye(l.adv.detail,30,100)/100;c.grass=(o?.6:1)*u;let h={treeX:l.tree.x,treeZ:l.tree.z,treeScale:l.tree.size/100,treeTurn:l.tree.turn,vanX:l.vehicle.x,vanZ:l.vehicle.z,vanScale:l.vehicle.size/100,vanTurn:l.vehicle.turn,tree:l.meadow.tree,van:l.vehicle.show,vtype:l.vehicle.type},f=new Hi(47,1,.04,3e3),d=(()=>{let k=new Uint8Array(262144),Z=(X,se,V,ae)=>{let le=Math.floor(X),Ie=Math.floor(se),Ce=X-le,ye=se-Ie,tt=Ce*Ce*(3-2*Ce),xe=ye*ye*(3-2*ye),st=($e,yt)=>Ts(($e%V+V)%V+ae*977,(yt%V+V)%V+ae*131);return _e(_e(st(le,Ie),st(le+1,Ie),tt),_e(st(le,Ie+1),st(le+1,Ie+1),tt),xe)};for(let X=0;X<4;X++)for(let se=0;se<256;se++)for(let V=0;V<256;V++){let ae=0,le=.5,Ie=0,Ce=4;for(let ye=0;ye<5;ye++)ae+=le*Z(V/256*Ce,se/256*Ce,Ce,X+ye*7),Ie+=le,Ce*=2,le*=.5;k[(se*256+V)*4+X]=Math.round(ae/Ie*255)}let te=new Io(k,256,256,tr);return te.wrapS=te.wrapT=Ra,te.minFilter=dr,te.magFilter=Vn,te.generateMipmaps=!0,te.needsUpdate=!0,te})(),_=(D=0,k=0,Z=0,te=0)=>new bn(D,k,Z,te),p={uTime:{value:0},uSunDir:{value:Se(0,.2,-1).normalize()},uSunCol:{value:Se(1,1,1)},uSH:{value:Array.from({length:9},()=>Se())},uSkyKA:{value:0},uSkyKB:{value:0},uSkyMix:{value:0},uSkyDimA:{value:1},uGainA:{value:1},uGainB:{value:1},uSunSize:{value:3},uMoonSize:{value:1},uStars:{value:1},uNoise:{value:d},uWindDir:{value:new lt(.62,.78).normalize()},uWind:{value:0},uShadow:{value:null},uShadowMat:{value:new Kt},uShadowStr:{value:1},uFog:{value:.004},uFogTint:{value:Se(1,1,1)},uCloud:{value:0},uSim:{value:null},uSimRect:{value:_(-22,-40,44,54)},uNight:{value:0},uPixAng:{value:.001},uHeadCol:{value:Se(1,.87,.68)},uWinCol:{value:Se(1,.62,.32)},uHead:{value:_()},uHead2:{value:_()},uHeadDir2:{value:Se(-.75,-.1,.66)},uHeadDir:{value:Se(-.75,-.1,.66)},uVanGlow:{value:_()},uVanPos:{value:_(0,0,2.4,0)},uTurnout:{value:0},uSunGlow:{value:1},uRayAmt:{value:0},uSunUV:{value:Se(.5,.5,0)},uSunDisc:{value:_(0,.1,-1,0)},uMoonDisc:{value:_(0,-1,0,0)},uNightFog:{value:Se(.42,.58,.92)},uMet:{value:Array.from({length:4},()=>_(0,0,0,-99))},uMetB:{value:Array.from({length:4},()=>_(30,1,10,0))},uField:{value:null},uFieldRect:{value:_(-96,-106,192,122)},uWxMix:{value:0},uOver:{value:0},uOverGain:{value:Se(1,1,1)},uSeason:{value:_(0,1,0,0)},uSnow:{value:0},uWet:{value:0},uRain:{value:0},uSnowFall:{value:0},uFogLUT:{value:null},uSnowCol:{value:Se(.9,.92,.95)},uTreeXZ:{value:new lt(15.5,-31)},uSkyAvg:{value:Se(.3,.3,.3)},uHeight:{value:null},uHeightRect:{value:_(-96,-106,192,122)},uGrow:{value:1},uYellow:{value:0},uFlowerA:{value:Se(.9,.55,.02)},uFlowerB:{value:Se(.93,.9,.84)},uFlowerC:{value:Se(.33,.19,.76)},uGrassH:{value:1},uBlade:{value:Se()},uTip:{value:Se()},uDryC:{value:Se()},uDry:{value:.08}},g=[d],m=D=>(g.push(D),D);{let D=p.uHeightRect.value,k=384,Z=244,te=new Uint16Array(k*Z);for(let se=0;se<Z;se++)for(let V=0;V<k;V++)te[se*k+V]=kl.toHalfFloat(wn(D.x+(V+.5)/k*D.z,D.y+(se+.5)/Z*D.w));let X=m(new Io(te,k,Z,rc,di));X.minFilter=X.magFilter=Vn,X.wrapS=X.wrapT=Vi,X.needsUpdate=!0,p.uHeight.value=X}let y=(D,k,Z={},te={})=>m(new fi({uniforms:Object.assign({},p,Z),vertexShader:D,fragmentShader:k,...te})),R=1,b=1,T={type:di,format:tr,depthBuffer:!1,...gc},E=null,v=[],S=new Bn(4,4,T),M=()=>{E?.dispose(),E=new Bn(R,b,{type:di,depthBuffer:!0,samples:c.msaa,...gc}),v.forEach(Z=>Z.dispose()),S.setSize(Math.max(1,R>>2),Math.max(1,b>>2)),v.length=0;let D=R,k=b;for(let Z=0;Z<6;Z++)D=Math.max(1,D>>1),k=Math.max(1,k>>1),v.push(new Bn(D,k,T))},x=new js(-1,1,1,-1,0,1),I=m(new Kn);I.setAttribute("position",Pi([-1,-1,0,3,-1,0,-1,3,0],3)),I.setAttribute("uv",Pi([0,0,2,0,0,2],2));let P=new nn(I);P.frustumCulled=!1;let F=new Co;F.add(P);let C=(D,k)=>{P.material=D,i.setRenderTarget(k),i.render(F,x)},U=448,z=548,B=[0,1].map(()=>m(new Bn(U,z,{type:s?di:Xi,depthBuffer:!1,...gc}))),ee=0,W=m(new fi({uniforms:{uPrev:{value:null},uRect:p.uSimRect,uDt:{value:1/60},uTime:p.uTime,uB0:{value:new lt},uB1:{value:new lt},uBrushR:{value:.62},uBrushOn:{value:0},uMoveDir:{value:new lt(1,0)},uSpeed:{value:0},uRip:{value:Array.from({length:6},()=>_(0,0,-99,0))},uSpring:{value:1}},vertexShader:no,fragmentShader:`#define RS(a,b,x) (1.0-smoothstep(b,a,x))
`+PT})),N=m(new fi({vertexShader:no,fragmentShader:"void main(){ gl_FragColor = vec4(0.0); }"})),oe=m(new Bn(256,192,{depthBuffer:!1,...gc}));p.uField.value=oe.texture;let Oe=y(no,Xt+"varying vec2 vUv; void main(){ vec2 xz = uFieldRect.xy + vUv*uFieldRect.zw; float n = textureLod(uNoise, xz*0.0019 - uWindDir*uTime*0.0021 + vec2(0.31,0.77), 0.0).b; gl_FragColor = vec4(gustAt(xz), n, 0.0, 1.0); }"),qe=m(new Bn(256,1,{type:di,depthBuffer:!1,...gc,wrapS:Vi,wrapT:Vi}));p.uFogLUT.value=qe.texture;let Q=y(no,Xt+"varying vec2 vUv; void main(){ float az = radians(vUv.x*200.0 - 100.0); vec3 h = normalize(vec3(sin(az), 0.03, -cos(az))); vec3 f = vec3(0.0); if (uOver < 0.999) { f = skyMix(h, 1.0)*uFogTint; f = mix(f, uNightFog, uNight*0.85); } if (uOver > 0.001) f = mix(f, mix(skyK(4.0, h, 1.0), skyK(5.0, h, 1.0), uWxMix)*uOverGain, uOver); gl_FragColor = vec4(f, 1.0); }",{},{depthTest:!1,depthWrite:!1}),ve=2048,Te=m(new Bn(ve,ve,{depthBuffer:!0}));Te.depthTexture=new Or(ve,ve),Te.depthTexture.type=pr,p.uShadow.value=Te.depthTexture;let Ee=new js(-12,12,12,-12,1,260),Re=new Co,ze=new Co,kt=y("varying vec2 vNdc; void main(){ vNdc = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }",Xt+IT,{uInvVP:{value:new Kt}},{depthWrite:!1,depthTest:!1}),Ve=new nn(I,kt);Ve.frustumCulled=!1,Ve.renderOrder=-10,ze.add(Ve);{let Z=new Float32Array(154413),te=new Float32Array(Z.length),X=0;for(let le=0;le<=170;le++){let Ie=le===0?0:.35*Math.exp(le*(Math.log(9142.857142857143)/170));for(let Ce=0;Ce<=300;Ce++){let ye=Ce/300*Math.PI*2,tt=$t.x+Math.sin(ye)*Ie,xe=$t.z-Math.cos(ye)*Ie,st=wn(tt,xe),$e=Math.max(.05,Ie*.01),yt=wn(tt-$e,xe)-wn(tt+$e,xe),_t=wn(tt,xe-$e)-wn(tt,xe+$e),vt=Math.hypot(yt,2*$e,_t);Z[X]=tt,Z[X+1]=st,Z[X+2]=xe,te[X]=yt/vt,te[X+1]=2*$e/vt,te[X+2]=_t/vt,X+=3}}let se=[];for(let le=0;le<170;le++)for(let Ie=0;Ie<300;Ie++){let Ce=le*301+Ie,ye=Ce+300+1;se.push(Ce,Ce+1,ye,Ce+1,ye+1,ye)}let V=m(new Kn);V.setAttribute("position",new ni(Z,3)),V.setAttribute("normal",new ni(te,3)),V.setIndex(se);let ae=new nn(V,y("varying vec3 vWP; varying vec3 vN; void main(){ vWP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.0); }",Xt+DT));ae.frustumCulled=!1,ze.add(ae)}let at=D=>y(Xt+rf+LT,Xt+NT,{uFadeNear:{value:64},uFadeFar:{value:92},uPix:{value:.001},uStem:{value:D?1:0}},{side:zn}),Be=(()=>{let D=zr(1234),k=470,Z=64*Math.PI/180,te=92,X=7,se=[],V=0,ae=3e3;for(let Mt=0;Mt<=ae;Mt++){let ot=.6+Mt/ae*(te-.6),mt=ot<X?1:Math.pow(X/ot,2.25);V+=mt*ot,se.push([ot,V])}let le=V*((te-.6)/ae)*2*Z,Ie=Math.floor(le*k*c.grass),Ce=Mt=>{let ot=Mt*V,mt=0,En=se.length-1;for(;mt<En;){let bt=mt+En>>1;se[bt][1]<ot?mt=bt+1:En=bt}return se[mt][0]},ye=()=>({A:[],B:[],C:[]}),tt=ye(),xe=ye(),st=ye(),$e=ye(),yt=(Mt,ot)=>{let mt=Math.floor(Mt/.85),En=Math.floor(ot/.85),bt=1e9,Qt=0,nr=0,Vr=0;for(let qn=-1;qn<=1;qn++)for(let Xo=-1;Xo<=1;Xo++){let Pr=mt+qn,ns=En+Xo,yc=(Pr+Ts(Pr,ns))*.85,Mc=(ns+Ts(ns+17,Pr-5))*.85,bc=(yc-Mt)**2+(Mc-ot)**2;bc<bt&&(bt=bc,Qt=yc,nr=Mc,Vr=Ts(Pr*3+1,ns*7+2))}return{x:Qt,z:nr,id:Vr,d:Math.sqrt(bt)}},_t=(Mt,ot,mt,En)=>{let bt=D(),Qt=yt(ot,mt),nr=ws(ot*.06+3,mt*.06-1,3),Vr=.55+.9*At(.25,.75,nr),qn=0,Xo=D();Xo<.075+.08*At(.5,.8,nr)?qn=1:Xo<.25&&(qn=2);let Pr,ns,yc=.75+.5*Qt.id;qn===1?(Pr=(.42+.45*D())*Vr,ns=.0045+.002*D()):qn===2?(Pr=.11+.15*D(),ns=.0035+.0025*D()):(Pr=(.26+.36*D())*yc*Vr,ns=.0065+.006*D()),Pr*=At(.3,1.6,Math.hypot(ot-$t.x,mt-$t.z));let Mc=Qt.id*6.283+(D()-.5)*1.6,bc=Math.atan2(mt-Qt.z,ot-Qt.x)+(D()-.5)*1.2,Tv=(.08+.32*D()*D()+Math.min(Qt.d,.4)*.35)*(qn===1?1.5:1)*(Pr>.45?1.25:1),Ev=.78+.42*D()*(.6+.4*Qt.id);Mt.A.push(ot,wn(ot,mt)-.02,mt,bt),Mt.B.push(Pr,ns*En,Mc,Tv);let Av=Ts(Math.floor(ot*.3),Math.floor(mt*.3))*.5+.5*Qt.id,Rv=ws(ot*.021*4+.13*4,mt*.021*4+.13*4,3);Mt.C.push(bc,Ev,qn,Math.floor(Av*99)+Math.min(.999,Rv))};for(let Mt=0;Mt<Ie;Mt++){let ot=Ce(D()),mt=(D()*2-1)*Z;_t(ot<7.5?tt:ot<24?xe:st,$t.x+Math.sin(mt)*ot,$t.z-Math.cos(mt)*ot,ot<X?1:Math.pow(ot/X,1.15))}let vt=ye(),un=Math.floor(16e3*c.grass);for(let Mt=0;Mt<un;Mt++){let ot=9*Math.sqrt(D()),mt=D()*Math.PI*2;_t(vt,Ya.x+Math.cos(mt)*ot,Ya.z+Math.sin(mt)*ot,2.6)}let In=Math.floor(9e3*c.grass);for(let Mt=0;Mt<In;Mt++){let ot=2+Math.pow(D(),1.4)*40,mt=(D()*2-1)*Z,En=$t.x+Math.sin(mt)*ot,bt=$t.z-Math.cos(mt)*ot,Qt=ws(En*.06+3,bt*.06-1,3);if(D()>.25+.75*At(.3,.7,Qt))continue;let nr=.55+.45*D();$e.A.push(En,wn(En,bt)-.02,bt,D()),$e.B.push(nr,.0018*(ot<12?1:ot/12),D()*6.283,.1+.3*D()),$e.C.push(D()*6.283,.8+.4*D(),0,50.5)}let yn=Mt=>{let ot=Mt.A.length/4,mt=new Uint32Array(ot);for(let bt=0;bt<ot;bt++)mt[bt]=bt;for(let bt=ot-1;bt>0;bt--){let Qt=Math.floor(D()*(bt+1)),nr=mt[bt];mt[bt]=mt[Qt],mt[Qt]=nr}let En={A:new Float32Array(ot*4),B:new Float32Array(ot*4),C:new Float32Array(ot*4),n:ot};for(let bt=0;bt<ot;bt++)for(let Qt=0;Qt<4;Qt++)En.A[bt*4+Qt]=Mt.A[mt[bt]*4+Qt],En.B[bt*4+Qt]=Mt.B[mt[bt]*4+Qt],En.C[bt*4+Qt]=Mt.C[mt[bt]*4+Qt];return En},Qn=(Mt,ot,mt)=>{let En=yn(Mt),bt=m(qp(ot,mt));bt.setAttribute("iA",Sn(En.A,4)),bt.setAttribute("iB",Sn(En.B,4)),bt.setAttribute("iC",Sn(En.C,4)),bt.instanceCount=En.n,bt.userData.full=En.n;let Qt=new nn(bt,at(mt));return Qt.frustumCulled=!1,Qt},jn={near:Qn(tt,6,!1),mid:Qn(xe,4,!1),far:Qn(st,2,!1),stems:Qn($e,10,!0),patch:Qn(vt,4,!1),patchRel:new Float32Array(0)},Jt=jn.patch.geometry.attributes.iA.array;jn.patchRel=new Float32Array(Jt.length/4*2);for(let Mt=0,ot=0;Mt<Jt.length;Mt+=4,ot+=2)jn.patchRel[ot]=Jt[Mt]-Ya.x,jn.patchRel[ot+1]=Jt[Mt+2]-Ya.z;return jn})(),Ze=[Be.near,Be.mid,Be.far,Be.stems,Be.patch];ze.add(Be.far,Be.mid,Be.near,Be.stems,Be.patch);let Tt=()=>{let D=Be.patch.geometry.attributes.iA,k=D.array,Z=Be.patchRel;for(let te=0,X=0;te<k.length;te+=4,X+=2){let se=h.treeX+Z[X],V=h.treeZ+Z[X+1];k[te]=se,k[te+1]=wn(se,V)-.02,k[te+2]=V}D.needsUpdate=!0,Be.patch.visible=!!h.tree},xt=[],j=(()=>{let D=zr(99),k=[];for(let ye=0;ye<28;ye++){let tt=3.2+Math.pow(D(),1.2)*24,xe=(D()*2-1)*.85;k.push({x:$t.x+Math.sin(xe)*tt,z:$t.z-Math.cos(xe)*tt,n:4+Math.floor(D()*10)})}for(let ye of k)for(let tt=0;tt<ye.n;tt++){let xe=ye.x+(D()-.5)*3.2,st=ye.z+(D()-.5)*3.2;xt.push({x:xe,z:st,y:wn(xe,st)-.02,h:.42+.26*D(),r:D(),lean:.05+.15*D(),la:D()*6.283,blown:-1e9})}let Z=xt.length,te=new Float32Array(Z*4),X=new Float32Array(Z*4),se=new Float32Array(Z*4);xt.forEach((ye,tt)=>{te.set([ye.x,ye.y,ye.z,ye.r],tt*4),X.set([ye.h,.0052,ye.r*6.28,ye.lean],tt*4),se.set([ye.la,1,3,50.5],tt*4)});let V=m(qp(9,!0));V.setAttribute("iA",Sn(te,4)),V.setAttribute("iB",Sn(X,4)),V.setAttribute("iC",Sn(se,4)),V.instanceCount=Z;let ae=new nn(V,at(!0));ae.frustumCulled=!1;let le=m(qa());le.setAttribute("iA",Sn(te,4)),le.setAttribute("iB",Sn(X,4)),le.setAttribute("iC",Sn(se,4));let Ie=Sn(new Float32Array(Z).fill(-1e9),1);Ie.setUsage(Ha),le.setAttribute("iBlown",Ie),le.instanceCount=Z;let Ce=new nn(le,y(Xt+rf+FT,Xt+UT,{uPuff:{value:m(Xa(256,cE))},uBloom:{value:m(Xa(256,uE))}},Hp));return Ce.frustumCulled=!1,Ce.renderOrder=5,{stems:ae,puffs:Ce,blownAttr:Ie,count:Z}})();Ze.push(j.stems),ze.add(j.stems,j.puffs);let wt=900,nt={n:0,p:new Float32Array(wt*3),v:new Float32Array(wt*3),age:new Float32Array(wt),life:new Float32Array(wt),spin:new Float32Array(wt)},qt=m(qa()),It=Sn(new Float32Array(wt*4),4);It.setUsage(Ha),qt.setAttribute("iP",It),qt.instanceCount=0;let dn=new nn(qt,y(Xt+XT,Xt+qT,{uSeed:{value:m(Xa(64,hE))}},Hp));dn.frustumCulled=!1,dn.renderOrder=6,ze.add(dn);let Rn=(D,k,Z,te)=>{for(let X=0;X<te&&nt.n<wt;X++){let se=nt.n++,V=Math.random()*Math.PI*2,ae=Math.random()*2-1,le=Math.sqrt(1-ae*ae);nt.p[se*3]=D+Math.cos(V)*le*.02,nt.p[se*3+1]=k+ae*.02,nt.p[se*3+2]=Z+Math.sin(V)*le*.02,nt.v[se*3]=Math.cos(V)*le*.5,nt.v[se*3+1]=.35+Math.abs(ae)*.4,nt.v[se*3+2]=Math.sin(V)*le*.5,nt.age[se]=0,nt.life[se]=9+Math.random()*9,nt.spin[se]=Math.random()}},G=(D,k)=>{let Z=p.uWindDir.value,te=p.uWind.value,X=nt.n;for(let V=0;V<X;V++){if(nt.age[V]+=D,nt.age[V]>nt.life[V]){X--,nt.p.copyWithin(V*3,X*3,X*3+3),nt.v.copyWithin(V*3,X*3,X*3+3),nt.age[V]=nt.age[X],nt.life[V]=nt.life[X],nt.spin[V]=nt.spin[X],V--;continue}let ae=nt.p[V*3],le=nt.p[V*3+2],Ie=ws(ae*.05-Z.x*k*.05,le*.05-Z.y*k*.05,2),Ce=Z.x*te*(.9+2.2*Ie)+Math.sin(k*.7+V)*.25,ye=Z.y*te*(.9+2.2*Ie)+Math.cos(k*.6+V*1.3)*.25,tt=.18+Math.sin(k*.9+V*.7)*.22-.08,xe=1-Math.exp(-D*1.4);nt.v[V*3]+=(Ce-nt.v[V*3])*xe,nt.v[V*3+1]+=(tt-nt.v[V*3+1])*xe,nt.v[V*3+2]+=(ye-nt.v[V*3+2])*xe,nt.p[V*3]+=nt.v[V*3]*D,nt.p[V*3+1]=Math.max(nt.p[V*3+1]+nt.v[V*3+1]*D,wn(ae,le)+.3),nt.p[V*3+2]+=nt.v[V*3+2]*D}nt.n=X;let se=It.array;for(let V=0;V<X;V++){let ae=nt.age[V],le=nt.life[V],Ie=At(0,.3,ae)*(1-At(le-2.5,le,ae));se[V*4]=nt.p[V*3],se[V*4+1]=nt.p[V*3+1],se[V*4+2]=nt.p[V*3+2],se[V*4+3]=Ie*.999}(X>0||qt.instanceCount>0)&&(It.needsUpdate=!0),qt.instanceCount=X},Wt=(()=>{let D=m(qa()),k=zr(5),Z=new Float32Array(880);for(let X=0;X<220;X++)Z.set([(k()-.5)*30,k()*3.2+.15,-1-k()*28,k()],X*4);D.setAttribute("iA",Sn(Z,4)),D.instanceCount=220;let te=new nn(D,y(Xt+YT,Xt+ZT,{uHome:{value:Se($t.x,0,$t.z)}},{transparent:!0,depthWrite:!1,blending:No}));return te.frustumCulled=!1,te.renderOrder=7,te})();ze.add(Wt);let ht=(()=>{let D=zr(271),k=66*Math.PI/180,Z=Math.floor(4200*Math.max(.5,c.grass)),te=[],X=0;for(;te.length<Z&&X++<Z*30;){let $e=1.6+Math.pow(D(),1.6)*34,yt=(D()*2-1)*k,_t=$t.x+Math.sin(yt)*$e,vt=$t.z-Math.cos(yt)*$e;if(D()>At(.42,.68,ws(_t*.09+7,vt*.09-3,3)))continue;let un=ws(_t*.05-11,vt*.05+5,2),In=un<.4?0:un<.56?1:un<.64?3:2,yn=(In===1?.42:In===0?.55:In===2?.3:.36)*(.75+.5*D());te.push({x:_t,z:vt,y:wn(_t,vt)-.02,h:yn,r:D(),type:In,la:D()*6.283,lean:.04+.16*D()})}let se=te.length,V=new Float32Array(se*4),ae=new Float32Array(se*4),le=new Float32Array(se*4);te.forEach(($e,yt)=>{V.set([$e.x,$e.y,$e.z,$e.r],yt*4),ae.set([$e.h,.0014,$e.r*6.28,$e.lean],yt*4),le.set([$e.la,1,3,50.5+$e.type*.1],yt*4)});let Ie=m(qp(6,!0));Ie.setAttribute("iA",Sn(V,4)),Ie.setAttribute("iB",Sn(ae,4)),Ie.setAttribute("iC",Sn(le,4)),Ie.instanceCount=se,Ie.userData.full=se;let Ce=new nn(Ie,at(!0));Ce.frustumCulled=!1;let ye=m(qa());ye.setAttribute("iA",Sn(V,4)),ye.setAttribute("iB",Sn(ae,4)),ye.setAttribute("iC",Sn(le,4)),ye.instanceCount=se;let tt=new nn(ye,y(Xt+rf+OT,Xt+BT,{uWild:{value:m(Xa(512,fE))}},{side:zn}));tt.frustumCulled=!1;let xe=()=>{let $e=new nn(m(Yp(16e3,808)),y(Xt+Xp+zT,kT,{uBox:{value:Se(26,11,26)},uAmt:{value:0}},{side:zn,transparent:!0,depthWrite:!1,blending:Oa,blendSrc:Ba,blendDst:Uo}));return $e.frustumCulled=!1,$e.renderOrder=9,$e},st=()=>{let $e=new nn(m(Yp(36e3,909)),y(Xt+Xp+HT,Xt+VT,{uBox:{value:Se(24,10,24)},uAmt:{value:0}},Hp));return $e.frustumCulled=!1,$e.renderOrder=9,$e};return{wild:{stems:Ce,heads:tt,n:se},rain:xe(),snow:st()}})();Ze.push(ht.wild.stems),ze.add(ht.wild.stems,ht.wild.heads,ht.rain,ht.snow);let Je={uTreeM:{value:new Kt},uTreeBase:{value:Se()},uTreeH:{value:13},uCanopyC:{value:Se()},uCanopyR:{value:Se(8,5,8)},uSway:{value:1},uLeafTint:{value:Se(.8,.86,.72)},uBarkTint:{value:Se(.92,.88,.84)},uBlossom:{value:Se(.25,.17,.69)},uAutA:{value:Se()},uAutB:{value:Se()},uAutC:{value:Se()}},Pe=mE(31);m(Pe.bark),Pe.bark.computeBoundingBox();let Bt=new Kr,it=new Kr,ct=m(Xa(512,pE));ct.wrapS=ct.wrapT=Vi;let L=c.msaa>0,w=D=>Object.assign({},Je,D),Y=y(Xt+ko+av,Xt+ko+JT,w({}),{side:zn}),we=y(Xt+ko+lv,Xt+ko+KT,w({uLeaf:{value:ct},uA2C:{value:L?1:0}}),{side:zn,alphaToCoverage:L}),me=y(Xt+ko+av,"void main(){ gl_FragColor = vec4(1.0); }",w({}),{side:zn}),Le=y(Xt+ko+lv,Xt+"uniform sampler2D uLeaf; varying vec3 vWP; varying vec3 vN; varying vec2 vUv; varying vec2 vClu; void main(){ if (vClu.x > 1.0 - 0.18*uSeason.z - 0.985*uSeason.w || texture2D(uLeaf, vUv).a < 0.5) discard; gl_FragColor = vec4(1.0); }",w({uLeaf:{value:ct}}),{side:zn}),Fe=(D,k,Z)=>{let te=new nn(D,k);te.frustumCulled=!1,Bt.add(te);let X=new nn(D,Z);X.frustumCulled=!1,it.add(X)};Fe(Pe.bark,Y,me);let J=m(gE());{let D=Pe.leaves,k=Pe.nLeaves,Z=[0,1,2,3].map(()=>new Float32Array(k*3));for(let te=0;te<k;te++)for(let X=0;X<4;X++)for(let se=0;se<3;se++)Z[X][te*3+se]=D[te*12+X*3+se];Z.forEach((te,X)=>J.setAttribute("iM"+X,Sn(te,3))),J.instanceCount=k}Fe(J,we,Le),Re.add(it),ze.add(Bt);let ue={center:Se(),radius:10,size:Se(),base:Se(),bb:new Qr},ge={rts:[],cam:new js(-1,1,1,-1,1,400),mesh:null,last:-9,hw:10,hh:16};for(let D=0;D<3;D++)ge.rts.push(m(new Bn(384,480,{type:di,depthBuffer:!0,generateMipmaps:!0,minFilter:dr,magFilter:Vn})));let O=(D,k)=>{for(let X of["iP","iX","iY","iZ"]){let se=Sn(new Float32Array(k*3),3);se.setUsage(Ha),D.setAttribute(X,se)}let Z=Sn(new Float32Array(k*2),2);Z.setUsage(Ha),D.setAttribute("iF",Z),D.instanceCount=k;let te=new nn(D,y(Xt+iE,Xt+rE,{uTint:{value:Se(1,1,1)}},{side:zn}));return te.frustumCulled=!1,te},ce=Se(),re=Se(),De=Se(),Ae=(D,k,Z,te,X,se,V)=>{let ae=D.geometry.attributes;De.copy(te).normalize(),ce.crossVectors(X,De).normalize(),re.crossVectors(De,ce),ae.iP.setXYZ(k,Z.x,Z.y,Z.z),ae.iX.setXYZ(k,ce.x,ce.y,ce.z),ae.iY.setXYZ(k,re.x,re.y,re.z),ae.iZ.setXYZ(k,De.x,De.y,De.z),ae.iF.setXY(k,se,V)},Ne=D=>{for(let k of["iP","iX","iY","iZ","iF"])D.geometry.attributes[k].needsUpdate=!0},Me=28,he={birds:[],swallows:[],perches:[],trunk:[],sq:{t:0},sqFace:0,birdMesh:O(m(cv()),Me),swMesh:O(m(cv()),6),sqMesh:O(m(yE()),1)};ze.add(he.birdMesh,he.swMesh,he.sqMesh);let pe=Se(0,1,0),de=()=>{let D=Je.uTreeM.value,k=Je.uCanopyC.value,Z=Je.uCanopyR.value;he.perches.length=0,he.trunk.length=0;let te=Pe.leaves;for(let V=0;V<te.length;V+=36){let ae=Se(te[V+9],te[V+10],te[V+11]).applyMatrix4(D),le=ae.clone().sub(k).divide(Z);le.length()>.5&&le.y>-.35&&he.perches.push(ae)}he.perches.length||he.perches.push(k.clone());let X=Je.uTreeBase.value,se=Pe.trunk.map(V=>({v:Se(V.x,V.y,V.z).applyMatrix4(D),r:V.r*.72*h.treeScale}));for(let V=.125;;V+=.25){let ae=X.y+V,le=se.findIndex(tt=>tt.v.y>=ae);if(le<=0)if(le===0)le=1;else break;let Ie=se[le-1],Ce=se[le],ye=Ye((ae-Ie.v.y)/Math.max(1e-4,Ce.v.y-Ie.v.y),0,1);if(he.trunk.push({y:ae,x:_e(Ie.v.x,Ce.v.x,ye),z:_e(Ie.v.z,Ce.v.z,ye),r:Math.min(_e(Ie.r,Ce.r,ye),.32)}),he.trunk.length>20)break}he.sqFace=Math.atan2($t.z-X.z,$t.x-X.x),he.birds.forEach(V=>{let ae=he.perches[V.pi%Math.max(1,he.perches.length)];ae&&(V.at=ae.clone(),V.p.copy(ae),V.state="perch",V.path=null)})},Ue=Se();{let D=Pe.trunk[0];Ue=Se(D.x,D.y,D.z)}let fe=()=>{let D=.72*h.treeScale,k=wn(h.treeX,h.treeZ)-.25*h.treeScale,Z=new Kt().makeTranslation(h.treeX,k,h.treeZ).multiply(new Kt().makeRotationY(-.7+h.treeTurn*Math.PI/180)).multiply(new Kt().makeScale(D,D,D)).multiply(new Kt().makeTranslation(-Ue.x,-Ue.y,-Ue.z));Je.uTreeM.value.copy(Z),Je.uTreeBase.value.set(h.treeX,k,h.treeZ),p.uTreeXZ.value.set(h.treeX,h.treeZ),Je.uTreeH.value=19.3*D;let te=Pe.bark.boundingBox.clone().applyMatrix4(Z),X=te.getCenter(Se()),se=te.getSize(Se());Je.uCanopyC.value.set(X.x,X.y+se.y*.08,X.z),Je.uCanopyR.value.set(se.x*.55,se.y*.5,se.z*.55),Bt.visible=it.visible=!!h.tree,ue={center:X,radius:Math.max(se.x,se.y,se.z)*.62,size:se,base:Se(h.treeX,k,h.treeZ),bb:te},de(),Tt(),ge.mesh&&(ge.hw=Math.max(te.max.x-te.min.x,te.max.z-te.min.z)*.56,ge.hh=(te.max.y-k)*1.04,ge.mesh.material.uniforms.uSize.value.set(ge.hw,ge.hh),ge.last=-9)};fe();{let D=ue.bb;ge.hw=Math.max(D.max.x-D.min.x,D.max.z-D.min.z)*.56,ge.hh=(D.max.y-ue.base.y)*1.04;let k=zr(31),Z=[],te=[];for(let V=0;V<34;V++){let ae=(k()*2-1)*(k()<.75?.85:1.35);if(Math.abs(ae-.42)<.12)continue;let le=200+Math.pow(k(),1.1)*700,Ie=1+Math.floor(k()*k()*7),Ce=ae;for(let ye=0;ye<Ie;ye++){Ce+=(8+k()*22)/le;let tt=le+(k()-.5)*40,xe=$t.x+Math.sin(Ce)*tt,st=$t.z-Math.cos(Ce)*tt,$e=.4+.75*k()*k()+.25*k();Z.push(xe,wn(xe,st)-.6,st,$e*(k()<.5?-1:1)),te.push(Math.floor(k()*3)+.6+.5*k())}}let X=m(qa([-1,0,0,1,0,0,1,1,0,-1,1,0]));X.setAttribute("iP",Sn(new Float32Array(Z),4)),X.setAttribute("iV",Sn(new Float32Array(te),1)),X.instanceCount=Z.length/4;let se=y(Xt+$T,Xt+QT,{uImp0:{value:ge.rts[0].texture},uImp1:{value:ge.rts[1].texture},uImp2:{value:ge.rts[2].texture},uSize:{value:new lt(ge.hw,ge.hh)}},{alphaToCoverage:c.msaa>0,side:zn});ge.mesh=new nn(X,se),ge.mesh.frustumCulled=!1,ze.add(ge.mesh)}let We=()=>{let D=ue.base,k=ge.cam,Z=p.uFog.value,te=p.uCloud.value;p.uFog.value=0,p.uCloud.value=0;let X=ze.children.map(V=>V.visible);ze.children.forEach(V=>V.visible=V===Bt),Bt.visible=!0;let se=Math.atan2(D.x-$t.x,-(D.z-$t.z));ge.rts.forEach((V,ae)=>{let le=se+ae*2.1,Ie=Se(Math.sin(le),0,-Math.cos(le));k.left=-ge.hw,k.right=ge.hw,k.top=ge.hh,k.bottom=0,k.position.set(D.x,D.y,D.z).addScaledVector(Ie,-150),k.lookAt(D.x,D.y,D.z),k.near=100,k.far=220,k.updateProjectionMatrix(),k.updateMatrixWorld(),i.setRenderTarget(V),i.setClearColor(0,0),i.clear(!0,!0,!1),i.render(ze,k)}),ze.children.forEach((V,ae)=>V.visible=X[ae]),p.uFog.value=Z,p.uCloud.value=te,i.setClearColor(0,1)},Et=new nn(m(Yp(1500,1717)),y(Xt+rf+Xp+ko+GT,Xt+WT,Object.assign({},Je,{uFallTex:{value:m(Xa(256,dE))},uLeafAmt:{value:0},uPetalAmt:{value:0},uPetalShare:{value:0},uBox:{value:Se(22,4,22)}}),{side:zn,transparent:!0,depthWrite:!0,blending:Oa,blendSrc:Ba,blendDst:Uo}));Et.frustumCulled=!1,Et.renderOrder=6,ze.add(Et);let ft=y(Xt+jT,Xt+eE,{uBody:{value:Se(.2,.5,.65)},uRoof:{value:Se(.88,.86,.8)},uLights:{value:0},uGlow:{value:1}}),an=D=>{let k=new nn(m(D),ft);return k.renderOrder=4,k.visible=!1,ze.add(k),k},Tn={van:an(_E()),car:an(vE()),bike:an(xE())},ln={van:{lamps:[[-.58,.88,2.2],[.58,.88,2.2]],inside:[0,1.5,0],glow:1,beam:1,shade:1.15},car:{lamps:[[-.56,.63,2.22],[.56,.63,2.22]],inside:[0,1.06,-.38],glow:0,beam:1.05,shade:1.14},bike:{lamps:[[-.13,.91,.7],[-.09,.91,.7]],inside:[0,.9,0],glow:0,beam:.55,shade:.45}},Rt=Tn.van,Ct=ln.van,ut={lights:0,target:0,manual:!1,t0:-9,front:Se(),lamp:Se(),lamp2:Se(),inside:Se(),dir1:Se(),dir2:Se(),toCam:Se(0,0,1)},jt=()=>{let D=12*Math.tan(12*Math.PI/180),k=m(new ri(.06,D,12,32,12,!0));k.translate(0,-6,0);let Z=y(Xt+tE,Xt+nE,{uOn:{value:0},uCol:{value:Se(1,.88,.7)}},{transparent:!0,depthWrite:!1,blending:No,side:zn}),te=new nn(k,Z);return te.renderOrder=8,te.frustumCulled=!1,ze.add(te),te},Gn=[jt(),jt()],_i=Se(0,1,0),_n=()=>{let D=h.vanScale,k=h.vanX,Z=h.vanZ,te=Se($t.x-k,0,$t.z-Z).normalize();ut.toCam.copy(te);let X=Math.atan2(te.x,te.z)-(34-h.vanTurn)*Math.PI/180,se=h.vtype in ln?h.vtype:"van";for(let le of Object.values(Tn))le.visible=!1;if(Rt=Tn[se],Ct=ln[se],ft.uniforms.uGlow.value=Ct.glow,p.uTurnout.value=se==="car"&&h.van?1:0,se==="car"){let le=Math.sin(X),Ie=Math.cos(X),Ce=Math.cos(X),ye=-Math.sin(X),tt=wn(k+1.42*le+.84*Ce,Z+1.42*Ie+.84*ye),xe=wn(k+1.42*le-.84*Ce,Z+1.42*Ie-.84*ye),st=wn(k-1.42*le+.86*Ce,Z-1.42*Ie+.86*ye),$e=wn(k-1.42*le-.86*Ce,Z-1.42*Ie-.86*ye),yt=(tt+xe)*.5,_t=(st+$e)*.5,vt=(tt+st)*.5,un=(xe+$e)*.5,In=Math.atan2(_t-yt,2.84),yn=Math.atan2(vt-un,1.7);Rt.position.set(k,(yt+_t)*.5-.015,Z),Rt.rotation.order="YXZ",Rt.rotation.set(In,X,yn)}else Rt.position.set(k,wn(k,Z)-.04,Z),Rt.rotation.order="XYZ",Rt.rotation.set(0,X,0);ut.front.set(Math.sin(X),-.17,Math.cos(X)).normalize(),Rt.scale.setScalar(D),Rt.visible=!!h.van;let V=le=>Rt.localToWorld(Se(le[0],le[1],le[2]));Rt.updateMatrixWorld(),ut.lamp.copy(V(Ct.lamps[0])),ut.lamp2.copy(V(Ct.lamps[1])),ut.inside.copy(V(Ct.inside));let ae=4*Math.PI/180;ut.dir1.copy(ut.front).applyAxisAngle(_i,ae),ut.dir2.copy(ut.front).applyAxisAngle(_i,-ae),p.uHeadDir.value.copy(ut.dir1),p.uHeadDir2.value.copy(ut.dir2),Gn.forEach((le,Ie)=>{le.position.copy(Ie?ut.lamp2:ut.lamp),le.quaternion.setFromUnitVectors(Se(0,-1,0),(Ie?ut.dir2:ut.dir1).clone().normalize())}),p.uVanPos.value.set(k,Z,2.6*Math.max(.2,D*Ct.shade),p.uVanPos.value.w)};_n();let vn=m(new fi({uniforms:{uSrc:{value:null},uTexel:{value:new lt},uFirst:{value:0}},vertexShader:no,fragmentShader:sE,depthTest:!1,depthWrite:!1})),Cn=m(new fi({uniforms:{uSrc:{value:null},uTexel:{value:new lt},uRadius:{value:1}},vertexShader:no,fragmentShader:oE,blending:No,depthTest:!1,depthWrite:!1,transparent:!0})),vi=m(new fi({uniforms:{uSrc:{value:null},uSun:p.uSunUV},vertexShader:no,fragmentShader:aE,depthTest:!1,depthWrite:!1})),qi=m(new fi({uniforms:{uScene:{value:null},uBloom:{value:null},uRays:{value:S.texture},uRayAmt:p.uRayAmt,uBloomAmt:{value:.05},uExposure:{value:1},uSat:{value:1},uWarm:{value:0},uContrast:{value:1},uVig:{value:.2},uTime:p.uTime,uRes:{value:new lt},uLift:{value:Se()},uFade:{value:0}},vertexShader:no,fragmentShader:`#define RS(a,b,x) (1.0-smoothstep(b,a,x))
`+lE,depthTest:!1,depthWrite:!1})),K={time:0,mode:0,modeTarget:0,intro:0,ptr:{x:.5,y:.5,on:!1,down:!1,px:0,py:0,moved:!1},look:{x:0,y:0},brush:null,brushPrev:null,brushSpeed:0,moveDir:new lt(1,0),gust:0,ripples:[],rippleIdx:0,zoom:1,zoomT:1,aim:new lt,aimT:new lt,baseFov:47,windBase:.6},be={s:[0,1,0,0],rain:0,snow:0,cover:0,wet:0,over:0,mixS:0,cap:[0,1,0,0],capCover:0,capT:-9},Yi=Ye(l.day.start,0,3);K.mode=K.modeTarget=Yi,K.intro=l.intro&&!a?0:1;let Es=D=>{let k=Wa.length-1,Z=Math.floor(Ye(D,0,k)),te=Math.min(k,Z+1),X=nf(Ye(D-Z,0,1)),se=Wa[Z],V=Wa[te],ae=t.current.sky;p.uSkyKA.value=se.sky,p.uSkyKB.value=V.sky,p.uSkyMix.value=X,p.uSkyDimA.value=1,V.moon&&(p.uSkyMix.value=Math.pow(X,1.7),p.uSkyDimA.value=1-.75*X);let[le,Ie]=hv(AT,D),[Ce,ye]=hv(RT,D),tt=fv(le,Ie),xe=fv(Ce,ye),st=Jt=>{let Mt=Jt.moon?[0,0,0]:Jt.sunE.map(ot=>ot*Jt.sunMul);if(Jt.minSun)for(let ot=0;ot<3;ot++)Mt[ot]=Math.max(Mt[ot],Jt.minSun[ot]);return Mt},$e=st(se),yt=st(V),_t=At(-1.2,1.6,Ie),vt=[0,1,2].map(Jt=>_e($e[Jt],yt[Jt],X)*_t),un=At(-1,6,ye)*At(1.9,2.7,D),In=[.78,.9,1.18].map(Jt=>Jt*2.3*un),yn=Zp(In)>Zp(vt);p.uSunDir.value.copy(yn?xe:tt);let Qn=yn?In:vt;p.uSunCol.value.set(Qn[0],Qn[1],Qn[2]),p.uSunDisc.value.set(tt.x,tt.y,tt.z,At(-1.5,.5,Ie)*(1-At(2.2,2.6,D))),p.uSunGlow.value=Ye(Zp(vt)/5.5,.25,1.4)*(ae.sunGlow/100),p.uSunSize.value=3*ae.sunSize/100,p.uMoonSize.value=ae.moonSize/100,p.uStars.value=ae.stars/100,p.uGainA.value=se.moon?ae.nightSky/100:1,p.uGainB.value=V.moon?ae.nightSky/100:1,p.uRayAmt.value=_e(se.rays,V.rays,X)*At(-.5,3,Ie)*(ae.rays/100),p.uMoonDisc.value.set(xe.x,xe.y,xe.z,At(1.95,2.6,D)*At(-2,1,ye));for(let Jt=0;Jt<9;Jt++)p.uSH.value[Jt].set(_e(se.sh[Jt*3]*se.shMul,V.sh[Jt*3]*V.shMul,X),_e(se.sh[Jt*3+1]*se.shMul,V.sh[Jt*3+1]*V.shMul,X),_e(se.sh[Jt*3+2]*se.shMul,V.sh[Jt*3+2]*V.shMul,X));p.uCloud.value=_e(se.cloud,V.cloud,X),p.uFog.value=_e(se.fog,V.fog,X)*(ae.haze/100),p.uFogTint.value.set(_e(se.fogTint[0],V.fogTint[0],X),_e(se.fogTint[1],V.fogTint[1],X),_e(se.fogTint[2],V.fogTint[2],X));let jn=qi.uniforms;jn.uExposure.value=_e(se.exposure,V.exposure,X)*(ae.exposure/100),jn.uBloomAmt.value=_e(se.bloom,V.bloom,X),jn.uWarm.value=_e(se.warm,V.warm,X)+ae.warmth/100,jn.uSat.value=_e(se.sat,V.sat,X),jn.uContrast.value=_e(se.contrast,V.contrast,X),jn.uLift.value.set(_e(se.lift[0],V.lift[0],X),_e(se.lift[1],V.lift[1],X),_e(se.lift[2],V.lift[2],X)),K.windBase=_e(se.wind,V.wind,X),p.uShadowStr.value=Ye(((yn?ye:Ie)-.3)/3,0,1)*(yn?.75:1),p.uNight.value=At(2.45,2.95,D)},io=(D,k)=>{let Z=t.current,te=[0,0,0,0];te[Math.max(0,CT.indexOf(Z.season))]=1;let X=Z.weather.kind==="rain"?1:0,se=Z.weather.kind==="snow"?1:0,V=k?1:1-Math.exp(-D*1.15);for(let ye=0;ye<4;ye++)be.s[ye]+=(te[ye]-be.s[ye])*V;let ae=k?1:1-Math.exp(-D*.75);be.rain+=(X-be.rain)*ae,be.snow+=(se-be.snow)*ae,be.over=Math.min(1,be.rain+be.snow),be.rain+be.snow>.001&&(be.mixS=be.snow/(be.rain+be.snow));let le=Math.max(be.s[3],se*.85),Ie=le>be.cover,Ce=be.s[3]>=le-.02;be.cover=k?le:be.cover+(le-be.cover)*(1-Math.exp(-D*(Ie?Ce?1.1:.09:.22))),be.wet=k?X:be.wet+(X-be.wet)*(1-Math.exp(-D*(X>be.wet?.45:.07)))},pn=(D,k)=>D.set(k[0],k[1],k[2]),A=()=>{let D=t.current,k=D.grass,Z=D.sc,te=se=>{let V=[0,0,0];return se.forEach((ae,le)=>{let Ie=kn(ae,"#405e2b");for(let Ce=0;Ce<3;Ce++)V[Ce]+=Ie[Ce]*be.s[le]}),V};pn(p.uBlade.value,te([Z.springBlade,k.bladeColor,Z.autumnBlade,Z.winterBlade])),pn(p.uTip.value,te([Z.springTip,k.tipColor,Z.autumnTip,Z.winterTip]));let X=Ye(k.dry,0,60)/100;p.uDry.value=Ye(be.s[0]*Math.min(X,.03)+be.s[1]*X+be.s[2]*Math.max(X,.42)+be.s[3]*Math.max(X,.55),0,.92),p.uSeason.value.set(be.s[0],be.s[1],be.s[2],be.s[3]),p.uSnow.value=be.cover,p.uWet.value=be.wet,p.uRain.value=be.rain*Ye(D.weather.rain/100,0,2),p.uSnowFall.value=be.snow*Ye(D.weather.snow/100,0,2),p.uOver.value=be.over,p.uWxMix.value=be.mixS,p.uYellow.value=be.s[0]*.8},H=D=>{let k=Math.floor(Ye(D,0,3)),Z=Math.min(3,k+1),te=Ye(D-k,0,1),X=_e(sv[k],sv[Z],te)*(1+be.mixS*.35*At(1.5,3,D)),se=[0,1,2].map(Ce=>_e(ov[k][Ce],ov[Z][Ce],te)*X);p.uOverGain.value.set(se[0],se[1],se[2]);let V=be.over,ae=qi.uniforms;ae.uWarm.value+=.035*be.s[2]-.03*be.s[3],ae.uSat.value*=1+.04*be.s[0]-.05*be.s[3],ae.uExposure.value*=1-.12*be.cover;let le=p.uSH.value;if(V>.001){let Ce=be.mixS;for(let ye=0;ye<9;ye++){let tt=le[ye];tt.set(_e(tt.x,_e(Gp[ye*3],Wp[ye*3],Ce)*se[0],V),_e(tt.y,_e(Gp[ye*3+1],Wp[ye*3+1],Ce)*se[1],V),_e(tt.z,_e(Gp[ye*3+2],Wp[ye*3+2],Ce)*se[2],V))}p.uSunCol.value.multiplyScalar(1-.9*V),p.uShadowStr.value*=1-.85*V,p.uSunDisc.value.w*=1-V,p.uMoonDisc.value.w*=1-V,p.uStars.value*=1-V,p.uRayAmt.value*=1-V,p.uCloud.value*=1-V,p.uFog.value*=1+V*_e(2.8,1.7,Ce),p.uFogTint.value.lerp(Se(1,1,1),V),ae.uSat.value*=1-.16*V,ae.uContrast.value=_e(ae.uContrast.value,.98,V),ae.uWarm.value=_e(ae.uWarm.value,-.02,V*.6),ae.uExposure.value*=1+.32*V*(1-Ce),K.windBase*=1+V*_e(.6,-.3,Ce)}let Ie=Ce=>Math.max(0,.886227*le[0].getComponent(Ce)+1.023327*le[1].getComponent(Ce))/Math.PI;if(p.uSkyAvg.value.set(Ie(0),Ie(1),Ie(2)),be.cover>.001){let Ce=p.uSunDir.value,ye=p.uSunCol.value,tt=[0,1,2].map(st=>Math.max(0,3.141593*.282095*le[0].getComponent(st)+2.094395*.488603*le[1].getComponent(st))+ye.getComponent(st)*Math.max(Ce.y,0)),xe=kn(t.current.sc.snow,Ho.snow);for(let st=0;st<3;st++){let $e=be.cover*(xe[st]*.85-.08)*tt[st]/Math.PI;le[0].setComponent(st,le[0].getComponent(st)+$e*1.7725),le[1].setComponent(st,le[1].getComponent(st)-$e*1.535)}}},ie=()=>{let D=t.current,k=Ye(p.uRain.value*.55,0,1),Z=Ye(p.uSnowFall.value*.8,0,1);ht.rain.material.uniforms.uAmt.value=k,ht.rain.visible=k>.002,ht.snow.material.uniforms.uAmt.value=Z,ht.snow.visible=Z>.002;let te=Et.material.uniforms,X=Ye(D.weather.leafFall/100,0,2);te.uLeafAmt.value=Ye((be.s[2]*.7+be.s[1]*.025+be.s[3]*.04)*X,0,1),te.uPetalAmt.value=Ye(be.s[0]*.5*X,0,1),te.uPetalShare.value=be.s[0],Et.visible=!!h.tree&&te.uLeafAmt.value+te.uPetalAmt.value>.002;let se=(be.s[0]+be.s[1]+.35*be.s[2])*(1-be.cover),V=Math.round(Ye(D.meadow.dandelions/100,0,2)*se*xt.length/2);j.puffs.geometry.instanceCount=V,j.stems.geometry.instanceCount=V,j.count=V;let ae=(be.s[0]+.3*be.s[1]+.06*be.s[2])*(1-be.cover)*Ye(D.meadow.wildflowers/100,0,2)*.75,le=Math.round(ht.wild.n*Ye(ae,0,1));ht.wild.stems.geometry.instanceCount=le,ht.wild.heads.geometry.instanceCount=le,ht.wild.stems.visible=ht.wild.heads.visible=le>0},q=Se(),$=D=>{let k=t.current,Z=k.placement,te=k.adv,X=K.time,se=wn($t.x,$t.z),V=nf(Ye(K.intro,0,1)),ae=Math.min(1,D*1.8);K.look.x+=(K.ptr.x-.5-K.look.x)*ae,K.look.y+=(K.ptr.y-.5-K.look.y)*ae;let le=K.look.x,Ie=K.look.y,Ce=se+Ye(te.camHeight,.3,6),ye=se+.18,tt=_e(ye,Ce,V),xe=$t.x+le*.35+Math.sin(X*.21)*.04;f.position.set(xe,tt,$t.z);let st=2.2+le*2.8,$e=-36,yt=wn(st,$e)+_e(7.5,2.6,V)-Ie*1.6+Math.sin(X*.17)*.06;f.lookAt(q.set(st,yt,$e)),f.rotateY(-te.camYaw*Math.PI/180),f.rotateX(-Ye(Z.tilt,-90,90)*Math.PI/180),f.rotateZ(Math.sin(X*.13)*.002+Ye(Z.angle,-180,180)*Math.PI/180),K.zoom+=(K.zoomT-K.zoom)*Math.min(1,D*4),K.aim.lerp(K.aimT,Math.min(1,D*4));let _t=1-1/K.zoom,vt=K.baseFov*Math.PI/360;f.rotateY(-K.aim.x*Math.atan(Math.tan(vt)*f.aspect)*_t),f.rotateX(K.aim.y*vt*_t);let un=K.baseFov/K.zoom,In=-Ye(Z.x,-50,50)/100*Rr,yn=-Ye(Z.y,-50,50)/100*Hr,Qn=`${In}|${yn}|${Rr}|${Hr}`;(Math.abs(f.fov-un)>1e-4||Qn!==ke)&&(f.fov=un,ke=Qn,In||yn?f.setViewOffset(Rr,Hr,In,yn,Rr,Hr):f.clearViewOffset(),f.updateProjectionMatrix(),Qe())},ke="",Qe=()=>{let D=2*Math.tan(f.fov*Math.PI/360)/b;p.uPixAng.value=Math.max(D,35e-5);for(let k of Ze)k.material.uniforms.uPix.value=D},He=(D,k)=>{let Z=Ye(k,1,6),te=K.zoom,X=K.aim.clone();K.zoom=1,K.aim.set(0,0),$(0),f.updateMatrixWorld();let se=D.clone().project(f);K.zoom=te,K.aim.copy(X);let V=1-1/Z,ae=Math.atan(Math.tan(K.baseFov*Math.PI/360)*f.aspect),le=K.baseFov*Math.PI/360;K.zoomT=Z,K.aimT.set(Math.atan(se.x*Math.tan(ae))/(ae*V),Math.atan(se.y*Math.tan(le))/(le*V))},Ge=e.getBoundingClientRect(),je=!0,pt=()=>(je&&(Ge=e.getBoundingClientRect(),je=!1),Ge),Pt=(D,k)=>{let Z=pt();return new lt((D-Z.left)/Math.max(1,Z.width)*2-1,-((k-Z.top)/Math.max(1,Z.height))*2+1)},Ke={o:Se(),d:Se()},Nt=(D,k,Z=.28)=>{let te=Pt(D,k),X=Se(te.x,te.y,.5);return X.unproject(f),Ke.o.copy(f.position),Ke.d.copy(X).sub(f.position).normalize(),bT(Ke.o,Ke.d,Z)},mn=new tc,cn=(D,k)=>{if(!h.tree)return null;mn.setFromCamera(Pt(D,k),f);let Z=Je.uCanopyC.value,te=Je.uCanopyR.value,X=mn.ray.origin,se=mn.ray.direction,V=X.clone().sub(Z).divide(te),ae=se.clone().divide(te),le=ae.dot(ae),Ie=2*V.dot(ae),Ce=V.dot(V)-.8,ye=Ie*Ie-4*le*Ce;if(ye>0){let $e=(-Ie-Math.sqrt(ye))/(2*le);if($e>0)return X.clone().addScaledVector(se,$e)}let tt=Je.uTreeBase.value,xe=(tt.z-X.z)/se.z,st=X.clone().addScaledVector(se,xe);return xe>0&&Math.abs(st.x-tt.x)<1.2&&st.y>tt.y&&st.y<Z.y?st:null},sn=(D,k)=>!h.van||!Rt.visible?!1:(mn.setFromCamera(Pt(D,k),f),mn.intersectObject(Rt,!1).length>0),$n=D=>{let k=xt[D];K.time-k.blown<26||(k.blown=K.time,j.blownAttr.array[D]=K.time,j.blownAttr.needsUpdate=!0,Rn(k.x,k.y+k.h,k.z,26+Math.floor(Math.random()*14)))},et=new Set,ai=(D,k)=>{let Z=window.setTimeout(()=>{et.delete(Z),D()},k);et.add(Z)},Yt=(D,k,Z)=>{K.ripples[K.rippleIdx%6]={x:D,z:k,t:K.time,a:Z},K.rippleIdx++,K.gust=Math.min(1.6,K.gust+.9*Z),xt.forEach((te,X)=>{if(X>=j.count)return;let se=Math.hypot(te.x-D,te.z-k);se<9&&Math.random()<.85-se*.06&&ai(()=>$n(X),se/7.5*1e3)})},mr={slot:0,next:4},Wn=(D,k,Z)=>{let te=mr.slot++%4,X=Math.random()<.5?-Math.PI*(.62+Math.random()*.22):-Math.PI*(.16+Math.random()*.22);p.uMet.value[te].set(D,k,X,K.time),p.uMetB.value[te].set(26+Math.random()*22,.55+Math.random()*.6,7+Math.random()*10,Z??2.5+Math.random()*6)},Vo=()=>{let D=t.current.sky.meteors/100;if(p.uNight.value<.5||D<=0){mr.next=K.time+2;return}K.time>mr.next&&(Wn(-55+Math.random()*120,26+Math.random()*40),Math.random()<.25&&ai(()=>Wn(-40+Math.random()*100,30+Math.random()*35),300+Math.random()*700),mr.next=K.time+(2.5+Math.random()*6.5)/D)},Ar=0,Ii=()=>Ar=performance.now(),Ht=D=>{D.clientX===K.ptr.px&&D.clientY===K.ptr.py&&K.ptr.on||(K.ptr.px=D.clientX,K.ptr.py=D.clientY,K.ptr.on=!0,K.ptr.moved=!0,je=!0,Ii())},Xn=()=>{K.ptr.on=!1},Zi=D=>{if(D.defaultPrevented)return;je=!0,K.ptr.down=!0,K.ptr.px=D.clientX,K.ptr.py=D.clientY,K.ptr.on=!0,Ii();let k=t.current.act;if(cn(D.clientX,D.clientY)){if(k.zoom&&K.zoomT<1.5){let te=Je.uTreeBase.value;He(Se(te.x,te.y+4.2*h.treeScale,te.z),3.4)}return}if(sn(D.clientX,D.clientY)){ut.manual=!ut.manual;return}if(!k.gusts)return;let Z=Nt(D.clientX,D.clientY);if(Z)xn(Z.x,Z.z)&&Yt(Z.x,Z.z,1);else if(p.uNight.value>.5){let te=Ke.d;Wn(Math.atan2(te.x,-te.z)*180/Math.PI-4,Math.asin(Ye(te.y,-1,1))*180/Math.PI+6,9)}},xn=(D,k)=>{let Z=D-$t.x,te=k-$t.z;return Math.hypot(Z,te)<80&&Math.abs(Math.atan2(Z,-te))<64*Math.PI/180?!0:!!h.tree&&Math.hypot(D-h.treeX,k-h.treeZ)<9},Pn=()=>{K.ptr.down=!1},gr=D=>{let k=t.current.day,Z=K.modeTarget;return K.modeTarget=Ye(K.modeTarget+D*.0011*(k.sensitivity/5),0,Wa.length-1),Ii(),K.modeTarget!==Z},Za=D=>{if(D.ctrlKey){if(!t.current.act.zoom)return;D.preventDefault();let Z=K.zoomT;K.zoomT=Ye(K.zoomT*Math.exp(-D.deltaY*.0016),1,6);let te=Pt(D.clientX,D.clientY);K.zoomT>Z&&K.aimT.lerp(te.clone().multiplyScalar(1/Math.max(.35,1-1/K.zoomT)).clampScalar(-1,1),.35),K.zoomT<=1.02&&K.aimT.set(0,0),Ii();return}if(t.current.day.scroll!=="wheel")return;let k=D.deltaMode===1?D.deltaY*16:D.deltaMode===2?D.deltaY*400:D.deltaY;gr(k)&&D.preventDefault()},Ja=null,Qp=D=>{Ja=D.touches.length===1?D.touches[0].clientY:null},jp=D=>{if(Ja===null||D.touches.length!==1||t.current.day.scroll!=="wheel")return;let k=D.touches[0].clientY;gr((Ja-k)*2.2),Ja=k},e0=()=>{Ja=null},cf=()=>{K.zoomT=1,K.aimT.set(0,0),Ii()},t0=D=>{D.key==="Escape"&&K.zoomT!==1&&cf()},uf=!0,n0=()=>{uf=!0,je=!0};r.addEventListener("pointermove",Ht),r.addEventListener("pointerleave",Xn),r.addEventListener("pointerdown",Zi),window.addEventListener("pointerup",Pn),window.addEventListener("pointercancel",Pn),r.addEventListener("wheel",Za,{passive:!1}),r.addEventListener("touchstart",Qp,{passive:!0}),r.addEventListener("touchmove",jp,{passive:!0}),r.addEventListener("touchend",e0),r.addEventListener("dblclick",cf),window.addEventListener("keydown",t0),window.addEventListener("scroll",n0,{passive:!0,capture:!0});let Rr=0,Hr=0,i0=1,r0=()=>{Rr=Math.max(1,r.clientWidth),Hr=Math.max(1,r.clientHeight);let D=r.getBoundingClientRect();i0=Ye(D.width/Rr,1,2),je=!0;let k=Math.min(window.devicePixelRatio||1,Ye(t.current.adv.pixelRatio,.75,2))*i0,Z=Math.min(k,Math.sqrt(3e6/(Rr*Hr)))*c.dpr;i.setPixelRatio(1),i.setSize(Math.round(Rr*Z),Math.round(Hr*Z),!1),e.style.width="100%",e.style.height="100%",R=Math.round(Rr*Z),b=Math.round(Hr*Z),f.aspect=Rr/Hr;let te=Ye(t.current.adv.fov,20,90)*Math.PI/360;K.baseFov=Math.atan(Math.tan(te)*Math.max(1,pv/mv/f.aspect))*360/Math.PI,f.fov=K.baseFov/K.zoom,f.updateProjectionMatrix(),M(),qi.uniforms.uRes.value.set(R,b),Qe(),Ii()},Go="",s0=typeof ResizeObserver<"u"?new ResizeObserver(()=>Go=""):null;s0?.observe(r);let o0=!0,a0=typeof IntersectionObserver<"u"?new IntersectionObserver(D=>o0=D.some(k=>k.isIntersecting),{rootMargin:"64px"}):null;a0?.observe(r);let As=[],Ka=16.7,Cr=0,Rs=-1,Wo=0,l0=!1,c0=!1,Cs=null,$a=[],Mv=(D,k)=>{let Z=Rs<0?16.7:D-Rs;if(Rs=D,As.push(Z),As.length>40&&As.shift(),As.length<40||K.time<3)return;let te=As.slice().sort((V,ae)=>V-ae)[20],X=Math.max(16.7,Ka*k),se=te>Math.max(22,X*1.4);if(Cs){if(D-Cs.at<1500)return;Cs.down&&te>Cs.med*.88?(Cr--,l0=!0,_c()):!Cs.down&&se&&(Cr++,c0=!0,_c()),Cs=null,As.length=0;return}se&&Cr<4&&!l0?(Cs={at:D,med:te,down:!0},Cr++,Wo=0,_c(),As.length=0):!se&&te<X*1.15?(Wo||(Wo=D),D-Wo>8e3&&Cr>0&&!c0&&(Cs={at:D,med:te,down:!1},Cr--,Wo=0,_c(),As.length=0)):Wo=0},_c=()=>{c.dpr=Cr>=3?.64:Cr>=1?.8:1,c.grass=(o?.6:1)*(Cr>=4?.45:Cr>=2?.65:1),Go="",u0()},u0=()=>{let D=Ye(t.current.grass.density/100,.15,1),k=o?.6:1;for(let Z of[Be.near,Be.mid,Be.far,Be.stems,Be.patch])Z.geometry.instanceCount=Math.floor(Z.geometry.userData.full*(c.grass/k)*D)},vc="",h0=()=>{let D=t.current,k=JSON.stringify([D.tree.x,D.tree.z,D.tree.size,D.tree.turn,D.meadow.tree,D.vehicle.x,D.vehicle.z,D.vehicle.size,D.vehicle.turn,D.vehicle.show,D.vehicle.type,D.grass.density,D.adv.fov,D.adv.pixelRatio]);pn(p.uDryC.value,kn(D.grass.dryColor,dv.dryColor)),p.uGrassH.value=Ye(D.grass.height/100,.2,3),Je.uSway.value=Ye(D.tree.sway,0,10)/5,pn(Je.uLeafTint.value,kn(D.tree.leafTint,Jp.leafTint)),pn(Je.uBarkTint.value,kn(D.tree.barkTint,Jp.barkTint)),pn(Je.uBlossom.value,kn(D.sc.blossom,Ho.blossom)),pn(Je.uAutA.value,kn(D.sc.leafA,Ho.leafA)),pn(Je.uAutB.value,kn(D.sc.leafB,Ho.leafB)),pn(Je.uAutC.value,kn(D.sc.leafC,Ho.leafC)),pn(p.uSnowCol.value,kn(D.sc.snow,Ho.snow)),pn(p.uFlowerA.value,kn(D.meadow.flowerA,sf.flowerA)),pn(p.uFlowerB.value,kn(D.meadow.flowerB,sf.flowerB)),pn(p.uFlowerC.value,kn(D.meadow.flowerC,sf.flowerC));let Z=D.vehicle.type,te=of,[X,se]=Z==="car"?[kn(D.vehicle.carPaint,te.carPaint),kn(D.vehicle.carRoof,te.carRoof)]:Z==="bike"?[kn(D.vehicle.bikePaint,te.bikePaint),kn(D.vehicle.bikeFrame,te.bikeFrame)]:[kn(D.vehicle.body,te.body),kn(D.vehicle.roof,te.roof)];pn(ft.uniforms.uBody.value,X),pn(ft.uniforms.uRoof.value,se);let V=yT(D.wind.direction,51.5)*Math.PI/180;if(p.uWindDir.value.set(Math.cos(V),Math.sin(V)),W.uniforms.uSpring.value=Ye(Math.pow(2,(Ye(D.act.spring,0,10)-5)/2.5),.2,4),Wt.visible=!!D.meadow.motes,k===vc)return;let ae=vc?JSON.parse(vc):null;vc=k,h.treeX=D.tree.x,h.treeZ=D.tree.z,h.treeScale=Ye(D.tree.size,20,300)/100,h.treeTurn=D.tree.turn,h.tree=D.meadow.tree,h.vanX=D.vehicle.x,h.vanZ=D.vehicle.z,h.vanScale=Ye(D.vehicle.size,20,300)/100,h.vanTurn=D.vehicle.turn,h.van=D.vehicle.show,h.vtype=D.vehicle.type;let le=(Ie,Ce)=>!ae||ae.slice(Ie,Ce).some((ye,tt)=>ye!==JSON.parse(k)[Ie+tt]);le(0,5)&&fe(),le(5,11)&&_n(),le(11,12)&&u0(),le(12,14)&&(Go="")},f0=new Kt,bv=Se(),d0=Se(),Sv=-1,wv=D=>{let k=t.current;K.time+=D;let Z=K.time;if(p.uTime.value=Z,K.intro=Math.min(1,K.intro+D/5.2),typeof k.modeProgress=="number")K.modeTarget=Ye(k.modeProgress*(Wa.length-1),0,Wa.length-1),K.zoomT=Ye(1+k.modeProgress*.45,1,1.8);else if(k.day.scroll==="page"&&uf){uf=!1;let ae=pt(),le=Ye(-ae.top/Math.max(1,ae.height*.9),0,1);K.modeTarget=Ye(Ye(k.day.start,0,3)+le*(3-Ye(k.day.start,0,3)),0,3)}else k.day.scroll==="off"&&(K.modeTarget=Ye(k.day.start,0,3));let te=K.modeTarget-K.mode;if(K.mode+=te*Math.min(1,D*2.6),Math.abs(te)<1e-4&&(K.mode=K.modeTarget),t.current.onModeChange?.(K.mode,K.modeTarget),io(D,!1),Es(K.mode),A(),H(K.mode),ie(),C(Q,qe),K.gust*=Math.exp(-D*.55),p.uWind.value=(K.windBase*At(0,1,K.intro*1.3)*(Ye(k.wind.strength,0,10)/5)+K.gust*.55)*(.85+.15*Math.sin(Z*.21)),$(D),f.updateMatrixWorld(),K.ptr.on&&K.intro>.35){let ae=pt();K.ptr.x=(K.ptr.px-ae.left)/Math.max(1,ae.width),K.ptr.y=(K.ptr.py-ae.top)/Math.max(1,ae.height);let le=Nt(K.ptr.px,K.ptr.py);if(le){if(K.brush){let Ie=le.x-K.brush.x,Ce=le.z-K.brush.z,ye=Math.hypot(Ie,Ce);ye>1e-4&&K.moveDir.set(Ie/ye,Ce/ye),K.brushSpeed=_e(K.brushSpeed,ye/Math.max(D,.001),.3),K.brushPrev=ye>3?null:{x:K.brush.x,z:K.brush.z}}K.brush=le;for(let Ie=0;Ie<j.count;Ie++){let Ce=xt[Ie];Math.abs(Ce.x-le.x)<.7&&Math.abs(Ce.z-le.z)<.7&&Math.hypot(Ce.x-le.x,Ce.z-le.z)<.55+le.t*.006&&!((Ce.r*7.77+.13)%1<p.uYellow.value)&&$n(Ie)}}else K.brush=null,K.brushPrev=null}else K.brush=null,K.brushPrev=null;let X=W.uniforms;X.uDt.value=D,X.uBrushOn.value=K.brush?1:0,K.brush&&(X.uB1.value.set(K.brush.x,K.brush.z),K.brushPrev?X.uB0.value.set(K.brushPrev.x,K.brushPrev.z):X.uB0.value.copy(X.uB1.value),X.uMoveDir.value.copy(K.moveDir),X.uSpeed.value=K.brushSpeed,X.uBrushR.value=(.72+Math.min(.6,K.brush.t*.014))*(Ye(k.act.brush,0,10)/5)),K.ripples.forEach((ae,le)=>ae&&X.uRip.value[le].set(ae.x,ae.z,ae.t,ae.a)),C(Oe,oe),X.uPrev.value=B[ee].texture,ee^=1,C(W,B[ee]),p.uSim.value=B[ee].texture,G(D,Z),Vo();{let ae=k.vehicle.lights,le=ae==="on"?!0:ae==="off"?!1:p.uNight.value>.45,Ie=!!h.van&&le!==ut.manual;Ie!==(ut.target===1)&&(ut.target=Ie?1:0,ut.t0=K.time);let Ce=K.time-ut.t0;ut.target===1?ut.lights=Ce<.07?.85:Ce<.16?.05:Ce<.22?.7:Ce<.3?.2:Math.min(1,.2+(Ce-.3)*2.2):ut.lights=Math.max(0,ut.lights-D*3);let ye=ut.lights*(Ye(k.vehicle.power,0,10)/5);ft.uniforms.uLights.value=ye;let tt=kn(k.vehicle.headColor,of.headColor),xe=kn(k.vehicle.windowColor,of.windowColor);pn(p.uHeadCol.value,tt),pn(p.uWinCol.value,xe),p.uHead.value.set(ut.lamp.x,ut.lamp.y,ut.lamp.z,ye*34*Ct.beam),p.uHead2.value.set(ut.lamp2.x,ut.lamp2.y,ut.lamp2.z,ye*34*Ct.beam),Gn.forEach(st=>{st.visible=ye>.001&&!!h.van,st.material.uniforms.uOn.value=ye*Ct.beam*(.35+.65*p.uNight.value)*(1+1.6*be.over),st.material.uniforms.uCol.value.set(tt[0],tt[1]*.97,tt[2]*.95)}),p.uVanGlow.value.set(ut.inside.x,ut.inside.y,ut.inside.z,ye*1.4*Ct.glow),p.uVanPos.value.w=h.van?(.55*At(-1,6,Math.asin(Ye(p.uSunDir.value.y,-1,1))*180/Math.PI)+.2)*(1-.6*be.over):0}{let ae=h.tree?Ye(Math.round(Ye(k.meadow.birds,0,Me)*(1-.6*be.s[3])),0,Me):0;for(;he.birds.length<Me;){let xe=Math.floor(Math.random()*1e6),st=he.perches[xe%he.perches.length];he.birds.push({state:"perch",pi:xe,p:st.clone(),at:st.clone(),timer:2+Math.random()*10,yaw:Math.random()*6.28,path:null,s:0,phase:Math.random()*6})}for(;he.swallows.length<6;)he.swallows.push({seed:Math.random()*100,prev:Se()});he.birdMesh.geometry.instanceCount=ae,he.swMesh.visible=!!k.meadow.swallows&&be.s[0]+be.s[1]+be.s[2]>.3,he.sqMesh.visible=!!(k.meadow.squirrel&&h.tree);let le=Math.max(p.uNight.value,be.over*.9),Ie=(1-At(1.7,2.3,K.mode))*(1-be.over),Ce=Se();he.birds.forEach((xe,st)=>{if(st>=ae)return;xe.timer-=D;let $e=.15;if(Ce.set(Math.sin(xe.yaw),0,Math.cos(xe.yaw)),xe.state==="perch"){if(xe.p.copy(xe.at),Math.random()<D*.6&&(xe.yaw+=(Math.random()-.5)*1.6),Ce.set(Math.sin(xe.yaw),0,Math.cos(xe.yaw)),$e=.1+.05*Math.sin(Z*3+st),xe.timer<0&&le<.3)if(Math.random()<.45){let yt=he.perches.filter(_t=>_t.distanceTo(xe.at)<2.2&&_t!==xe.at);if(yt.length){xe.state="hop",xe.from=xe.at.clone();let _t=yt[Math.floor(Math.random()*yt.length)];xe.pi=he.perches.indexOf(_t),xe.at=_t.clone(),xe.s=0}xe.timer=1+Math.random()*4}else{xe.pi=Math.floor(Math.random()*he.perches.length);let yt=he.perches[xe.pi].clone(),_t=Je.uCanopyC.value,vt=xe.at,un=vt.clone().sub(_t).setY(0).normalize(),In=Se(-un.z,0,un.x).multiplyScalar(Math.random()<.5?-1:1),yn=14+Math.random()*18,Qn=vt.clone().addScaledVector(un,yn*.6).addScaledVector(In,yn*.5).setY(vt.y+3+Math.random()*6),jn=vt.clone().addScaledVector(un,yn).addScaledVector(In,-yn*.3).setY(vt.y+1+Math.random()*5),Jt=yt.clone().sub(_t).setY(0).normalize(),Mt=[vt.clone(),vt.clone().addScaledVector(un,2.5).setY(vt.y+1.2),Qn,jn,yt.clone().addScaledVector(Jt,3).setY(yt.y+1.5),yt.clone()],ot=0;for(let mt=1;mt<Mt.length;mt++)ot+=Mt[mt].distanceTo(Mt[mt-1]);xe.path={pts:Mt,len:ot*1.15},xe.at=yt,xe.s=0,xe.state="fly"}}else if(xe.state==="hop"&&xe.from){xe.s+=D/.35;let yt=Math.min(1,xe.s);xe.p.lerpVectors(xe.from,xe.at,yt).y+=Math.sin(yt*Math.PI)*.25,Ce.copy(xe.at).sub(xe.from).setY(0).normalize(),xe.yaw=Math.atan2(Ce.x,Ce.z),$e=.9*Math.sin(Z*40),xe.s>=1&&(xe.state="perch",xe.timer=2+Math.random()*8)}else if(xe.path){xe.s+=D*(8+2*Math.sin(st))*(le>.3?2.5:1)/xe.path.len;let yt=Math.min(1,xe.s),_t=uv(xe.path.pts,yt),vt=uv(xe.path.pts,Math.min(1,yt+.01));Ce.copy(vt).sub(_t),Ce.lengthSq()<1e-8&&Ce.set(0,0,1),xe.p.copy(_t),xe.yaw=Math.atan2(Ce.x,Ce.z);let un=At(.2,.6,Math.sin(Z*.9+st*2))*(yt>.15&&yt<.8?1:0);$e=Math.sin(Z*13+xe.phase)*(.95-.8*un)+.1,yt>=1&&(xe.state="perch",xe.timer=4+Math.random()*14)}else xe.state="perch";Ae(he.birdMesh,st,xe.p,Ce.normalize(),pe,$e,1.6)}),ae&&Ne(he.birdMesh);let ye=At(2.2,2.7,K.mode);he.swallows.forEach((xe,st)=>{let $e=xe.seed,yt=ye>.5?.55:.32,_t=Z*yt+$e,vt=Se(2+Math.sin(_t*1.3)*14+Math.sin(_t*3.1+$e)*3,0,-18+Math.cos(_t*.9+$e)*10+Math.sin(_t*2.3)*3);vt.y=wn(vt.x,vt.z)+(ye>.5?3.5:1.6)+Math.sin(_t*2.7+$e)*(ye>.5?1.5:.8);let un=vt.clone().sub(xe.prev);xe.prev.copy(vt),un.lengthSq()<1e-8&&un.set(1,0,0);let In=Ie*(1-ye),yn=ye>.5?Math.sin(Z*22+$e)*1.1:Math.sin(Z*16+$e)*(Math.sin(_t*4)>0?.9:.15);Ae(he.swMesh,st,vt,un.normalize(),pe,yn,In>.3?ye>.5?.8:.75:1e-4)}),Ne(he.swMesh);let tt=he.trunk;if(tt.length>3&&he.sqMesh.visible){he.sq.t+=D;let xe=he.sq.t%26/26,st=Math.max(1,tt.length-1.5),$e=he.sqFace,yt=0,_t=$e-.9,vt="climb",un=0;if(xe<.3){let qn=nf(xe/.3);yt=qn*st,_t=$e-.9+Math.sin(qn*5)*.8}else if(xe<.42)yt=st,_t=$e-.9+Math.sin(5)*.8,vt="look";else if(xe<.66){let qn=nf((xe-.42)/.24);yt=(1-qn)*st,_t=$e-.9+Math.sin(5-qn*4)*.8,vt="down"}else xe<.9?(_t=$e+.5,vt="ground",un=Math.sin((xe-.66)/.24*Math.PI)):(_t=$e-.9,vt="ground");let In=Ye(yt,0,tt.length-1.001),yn=Math.floor(In),Qn=In-yn,jn=tt[yn],Jt=tt[Math.min(tt.length-1,yn+1)],Mt=_e(jn.x,Jt.x,Qn),ot=_e(jn.z,Jt.z,Qn),mt=_e(jn.r,Jt.r,Qn)+.02,En=_e(jn.y,Jt.y,Qn),bt=Se(Math.cos(_t),0,Math.sin(_t)),Qt=Se(Mt+bt.x*mt,En,ot+bt.z*mt),nr=Se(0,vt==="down"?-1:1,0).addScaledVector(Se(-bt.z,0,bt.x),.35),Vr=bt.clone();if(vt==="ground"){let qn=Se(Math.cos(_t),0,Math.sin(_t));Qt=Se(Mt+qn.x*(mt+un*2.2),wn(Mt,ot)+.02,ot+qn.z*(mt+un*2.2)),nr=qn.clone().multiplyScalar((xe-.66)/.24<.5?1:-1),Vr=pe.clone()}vt==="look"&&nr.applyAxisAngle(Vr,Math.sin(Z*2.2)*.5),Qt.addScaledVector(Vr,vt==="look"?0:Math.abs(Math.sin(Z*15))*.02),Ae(he.sqMesh,0,Qt,nr.normalize(),Vr,0,le>.6?1e-4:1.6),Ne(he.sqMesh)}}{let ae=p.uSunDir.value,le=ue.center;Ee.position.copy(le).addScaledVector(ae,120),Ee.up.set(0,1,0),Ee.lookAt(le);let Ie=ue.radius;Ee.left=-Ie,Ee.right=Ie,Ee.top=Ie,Ee.bottom=-Ie,Ee.near=120-Ie*1.6,Ee.far=120+Ie*1.6+140,Ee.updateProjectionMatrix(),Ee.updateMatrixWorld(),p.uShadowMat.value.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse)}be.s.reduce((ae,le,Ie)=>ae+Math.abs(le-be.cap[Ie]),0)+Math.abs(be.cover-be.capCover)>.02&&K.time-be.capT>.25&&(ge.last=-9,be.cap=be.s.slice(),be.capCover=be.cover,be.capT=K.time),Math.abs(K.mode-ge.last)>.03&&h.tree&&(i.setRenderTarget(Te),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(Re,Ee),We(),ge.last=K.mode),ge.mesh&&(ge.mesh.visible=!!h.tree),(++Sv&(Cr>=3?1:0))===0&&(i.setRenderTarget(Te),i.setClearColor(16777215,1),i.clear(!0,!0,!1),h.tree&&i.render(Re,Ee)),f0.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).invert(),kt.uniforms.uInvVP.value.copy(f0);let V=E;i.setRenderTarget(V),i.setClearColor(0,1),i.clear(!0,!0,!1),i.render(ze,f);for(let ae=0;ae<v.length;ae++){let le=ae===0?V:v[ae-1];vn.uniforms.uSrc.value=le.texture,vn.uniforms.uTexel.value.set(1/le.width,1/le.height),vn.uniforms.uFirst.value=ae===0?1:0,C(vn,v[ae])}for(let ae=v.length-1;ae>0;ae--)Cn.uniforms.uSrc.value=v[ae].texture,Cn.uniforms.uTexel.value.set(1/v[ae].width,1/v[ae].height),C(Cn,v[ae-1]);{let ae=bv.set(p.uSunDisc.value.x,p.uSunDisc.value.y,p.uSunDisc.value.z);f.getWorldDirection(d0);let le=f.position.clone().addScaledVector(ae,1e3).project(f),Ie=d0.dot(ae),Ce=Math.max(Math.abs(le.x),Math.abs(le.y));p.uSunUV.value.set(le.x*.5+.5,le.y*.5+.5,Ie>.1&&p.uRayAmt.value>.001?At(1.8,1,Ce)*p.uSunDisc.value.w:0),p.uSunUV.value.z>0?(vi.uniforms.uSrc.value=v[0].texture,C(vi,S)):(i.setRenderTarget(S),i.setClearColor(0,1),i.clear(!0,!1,!1))}qi.uniforms.uScene.value=V.texture,qi.uniforms.uBloom.value=v[0].texture,qi.uniforms.uFade.value=1-At(0,.35,K.intro),C(qi,null)};io(0,!0),h0(),r0(),Go=`${Rr}x${Hr}`,Es(K.mode),A(),H(K.mode),ie(),C(Q,qe),B.forEach(D=>C(N,D)),p.uSim.value=B[0].texture,$(.016);{let D=[ht.rain,ht.snow,Et,ht.wild.stems,ht.wild.heads,...Gn].filter(k=>!k.visible);D.forEach(k=>k.visible=!0),i.compile(ze,f),D.forEach(k=>k.visible=!1),i.compile(Re,Ee)}let xc=0,hf=-1,ff=!0,p0=null,m0=D=>{if(!ff)return;xc=requestAnimationFrame(m0);let k=hf<0?16.7:D-hf;if(hf=D,$a.push(k),$a.length>9&&$a.shift(),$a.length===9&&(Ka=Math.min(Ka,Math.max(4,$a.slice().sort((V,ae)=>V-ae)[4]))),!o0||document.hidden){Rs=-1;return}let Z=Math.max(1,Math.floor(16.7/Math.max(4,Ka)+.1));if(Rs>=0&&D-Rs<(Z-.5)*Ka)return;let te=t.current;te!==p0&&(p0=te,h0(),Ii());let X=`${r.clientWidth}x${r.clientHeight}`;if(X!==Go&&(Go=X,r0()),a&&D-Ar>1500)return;let se=Math.min(.05,(D-(Rs<0?D-16.7:Rs))/1e3);Mv(D,Z),wv(a?Math.min(se,.016):se)};xc=requestAnimationFrame(m0);let g0=D=>{D.preventDefault(),ff=!1,cancelAnimationFrame(xc)},_0=()=>n();return e.addEventListener("webglcontextlost",g0),e.addEventListener("webglcontextrestored",_0),()=>{ff=!1,cancelAnimationFrame(xc),et.forEach(D=>clearTimeout(D)),s0?.disconnect(),a0?.disconnect(),r.removeEventListener("pointermove",Ht),r.removeEventListener("pointerleave",Xn),r.removeEventListener("pointerdown",Zi),window.removeEventListener("pointerup",Pn),window.removeEventListener("pointercancel",Pn),r.removeEventListener("wheel",Za),r.removeEventListener("touchstart",Qp),r.removeEventListener("touchmove",jp),r.removeEventListener("touchend",e0),r.removeEventListener("dblclick",cf),window.removeEventListener("keydown",t0),window.removeEventListener("scroll",n0,!0),e.removeEventListener("webglcontextlost",g0),e.removeEventListener("webglcontextrestored",_0),E?.dispose(),v.forEach(D=>D.dispose()),S.dispose(),Te.depthTexture?.dispose(),g.forEach(D=>D.dispose()),i.dispose()}}function $p(r){let{background:e="#0b0d10",style:t}=r,n={meadow:{...sf,...r.meadow},season:r.season||hT,weather:{...fT,...r.weather},grass:{...dv,...r.grass},sc:{...Ho,...r.seasonColors},tree:{...Jp,...r.tree},vehicle:{...of,...r.vehicle},sky:{...dT,...r.sky},placement:{...pT,...r.placement},intro:r.intro??mT,act:{...gT,...r.interaction},day:{..._T,...r.day},wind:{...vT,...r.wind},adv:{...xT,...r.advanced},modeProgress:r.modeProgress,onModeChange:r.onModeChange},i=(0,kr.useRef)(null),s=(0,kr.useRef)(null),o=(0,kr.useRef)(n);o.current=n;let[a,l]=(0,kr.useState)(0);return(0,kr.useEffect)(()=>{let c=i.current,u=s.current;if(!(!c||!u))return ME(c,u,o,()=>l(h=>h+1))},[a]),kr.default.createElement("div",{ref:i,style:{position:"relative",width:"100%",height:"100%",aspectRatio:`${pv} / ${mv}`,overflow:"hidden",background:e,touchAction:"pan-y",...t}},kr.default.createElement("canvas",{ref:s,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}))}id.registerPlugin(Ot);var bE=[{eyebrow:"HITEN BORKAR \xB7 PORTFOLIO",text:"A drive at dusk",sub:"Scroll through the valley as the sun sets.",from:0,to:.25,style:"quiet"},{eyebrow:"REAL-TIME GRAPHICS",text:"Built for the browser",sub:"Three.js and WebGL render the landscape as you scroll.",from:.23,to:.51,style:"hero"},{eyebrow:"LIGHTING",text:"Headlights on",sub:"Watch the light move across the grass.",from:.49,to:.76,style:"accent"},{eyebrow:"HITEN BORKAR",text:"Explore my work",sub:"See my software projects, hardware prototypes, and 6G research.",from:.73,to:.96,style:"quiet"}];function SE(r,e,t){let n=e===0?.001:.06,i=.06;if(r<e||r>t)return 0;let s=e===0?1:Math.min(1,(r-e)/n),o=Math.min(1,(t-r)/i);return Math.min(s,o)}var wE=({children:r})=>{let[e,t]=(0,rn.useState)(0),n=(0,rn.useRef)(null),i=(0,rn.useRef)(null),s=(0,rn.useRef)(null),o=(0,rn.useCallback)(()=>{try{localStorage.setItem("hb.introSeen","1")}catch{}},[]),a=(0,rn.useCallback)(()=>{if(!n.current)return;o();let u=n.current.getBoundingClientRect(),h=window.pageYOffset+u.bottom;window.scrollTo({top:h,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})},[o]);(0,rn.useEffect)(()=>{let u=n.current,h=i.current;if(!u||!h)return;let f=!1,d=Ot.create({trigger:u,start:"top top",end:"bottom bottom",scrub:.5,onUpdate:_=>{let p=_.progress;if(!f&&p>=.98&&(f=!0,o()),t(p),s.current&&(s.current.style.transform=`scaleX(${p})`),p>.78){let g=(p-.78)/.22;h.style.opacity=String(Math.max(0,1-g)),h.style.transform=`scale(${1-g*.06}) translateY(-${g*40}px)`,h.style.pointerEvents=g>.85?"none":"auto"}else h.style.opacity="1",h.style.transform="scale(1) translateY(0)",h.style.pointerEvents="auto"}});return()=>{d.kill()}},[o]);let l=Math.min(100,Math.round(e*100)),c=.25+e*.75;return rn.default.createElement("div",{className:"portfolio-intro__track-wrapper",ref:n},r,rn.default.createElement("div",{className:"portfolio-intro__pinned-stage",ref:i},rn.default.createElement("button",{type:"button",className:"portfolio-intro__skip",onClick:a,"aria-label":"Skip to portfolio content"},"Skip to Content \u2193"),rn.default.createElement("div",{className:"portfolio-intro__canvas-wrap"},rn.default.createElement($p,{season:"summer",meadow:{birds:18,swallows:!0,wildflowers:135,dandelions:120,motes:!0,squirrel:!0},grass:{height:86,density:108},sky:{sunGlow:140,rays:145,haze:70,stars:135,nightSky:120,moonSize:115,meteors:130},tree:{sway:7},wind:{strength:6},vehicle:{type:"car",carPaint:"#d6221c",carRoof:"#0e1116",x:-1.35,z:-5.2,size:112,turn:-16,headColor:"#f2f7ff",power:8,lights:"auto"},day:{scroll:"off"},modeProgress:c,style:{position:"absolute",inset:0,width:"100%",height:"100%",aspectRatio:"unset"}}),rn.default.createElement("div",{className:"portfolio-intro__vignette","aria-hidden":"true"})),rn.default.createElement("div",{className:"portfolio-intro__narrative","aria-hidden":"true"},bE.map((u,h)=>{let f=SE(e,u.from,u.to);return f<.01?null:rn.default.createElement("div",{key:h,className:`portfolio-intro__narrative-line portfolio-intro__narrative--${u.style||"quiet"}`,style:{opacity:f,transform:`translateY(${(1-f)*14}px)`}},rn.default.createElement("span",{className:"portfolio-intro__narrative-eyebrow"},u.eyebrow),rn.default.createElement("span",{className:"portfolio-intro__narrative-main"},u.text),u.sub&&rn.default.createElement("span",{className:"portfolio-intro__narrative-sub"},u.sub))})),rn.default.createElement("div",{className:"portfolio-intro__hud-minimal",style:{opacity:e>.84?Math.max(0,1-(e-.84)/.14):1}},rn.default.createElement("div",{className:"portfolio-intro__hud-row"},rn.default.createElement("span",{className:"portfolio-intro__hud-text"},e>=.72?"Opening portfolio":"Scroll to explore"),rn.default.createElement("span",{className:"portfolio-intro__hud-percent"},l,"%")),rn.default.createElement("div",{className:"portfolio-intro__track","aria-hidden":"true"},rn.default.createElement("div",{ref:s,className:"portfolio-intro__fill"})),rn.default.createElement("div",{className:"portfolio-intro__hud-hint"},"Select the car to toggle its headlights"))))},_v=wE;function vv(){let r=document.getElementById("portfolioIntroMount");r||(r=document.createElement("div"),r.id="portfolioIntroMount",document.body.prepend(r)),r.dataset.mounted||(r.dataset.mounted="true",(0,yv.createRoot)(r).render(xv.default.createElement(_v,null)))}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",vv):vv();})();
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
