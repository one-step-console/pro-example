
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Gi as t,Ii as n,Jr as r,Oi as i,Qr as a,R as o,Ri as s,Rr as c,Si as l,Sr as u,Wi as d,Xr as f,Zr as p,ei as m,fi as h,gi as g,gr as _,ii as v,mi as y,ni as b,pr as x,vi as S,xr as C}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as w}from"./page-header-B5LtGuC3.js";import{t as T}from"./client-Dfvzj6n2.js";var E=v({name:`BuiltInParticlesBg`,__name:`index`,props:{color:{default:`#FFF`},quantity:{default:100},staticity:{default:50},ease:{default:50},class:{type:[Boolean,null,String,Object,Array]}},setup(e){let r=e,a=s(null),o=s(null),c=s(null),l=s([]),v=n({x:0,y:0}),b=n({w:0,h:0}),{x:S,y:w}=C(),{pixelRatio:T}=_(),E=null,D=f(()=>{let e=r.color.replace(/^#/,``);e.length===3&&(e=e.split(``).map(e=>e+e).join(``));let t=Number.parseInt(e,16);return`${t>>16&255} ${t>>8&255} ${t&255}`});y(()=>{a.value&&(c.value=a.value.getContext(`2d`)),O(),I()}),h(()=>{E!==null&&window.cancelAnimationFrame(E)}),i([S,w],()=>{k()}),i(T,()=>{O()}),u(o,()=>{O()});function O(){A(),P()}function k(){if(a.value){let e=a.value.getBoundingClientRect(),{w:t,h:n}=b,r=S.value-e.left-t/2,i=w.value-e.top-n/2;r<t/2&&r>-t/2&&i<n/2&&i>-n/2&&(v.x=r,v.y=i)}}function A(){if(o.value&&a.value&&c.value){let e=o.value.offsetWidth,t=o.value.offsetHeight;if(e<=0||t<=0)return;l.value.length=0,b.w=e,b.h=t,a.value.width=b.w*T.value,a.value.height=b.h*T.value,c.value.setTransform(T.value,0,0,T.value,0,0)}}function j(){return{x:Math.floor(Math.random()*b.w),y:Math.floor(Math.random()*b.h),translateX:0,translateY:0,size:Math.floor(Math.random()*2)+1,alpha:0,targetAlpha:Number.parseFloat((Math.random()*.6+.1).toFixed(1)),dx:(Math.random()-.5)*.2,dy:(Math.random()-.5)*.2,magnetism:.1+Math.random()*4}}function M(e,t=!1){if(c.value){let{x:n,y:r,translateX:i,translateY:a,size:o,alpha:s}=e;c.value.translate(i,a),c.value.beginPath(),c.value.arc(n,r,o,0,2*Math.PI),c.value.fillStyle=`rgba(${D.value.split(` `).join(`, `)}, ${s})`,c.value.fill(),c.value.setTransform(T.value,0,0,T.value,0,0),t||l.value.push(e)}}function N(){c.value&&c.value.clearRect(0,0,b.w,b.h)}function P(){N();let e=r.quantity;for(let t=0;t<e;t++)M(j())}function F(e,t,n,r,i){let a=(e-t)*(i-r)/(n-t)+r;return a>0?a:0}function I(){N(),l.value.forEach((e,t)=>{let n=[e.x+e.translateX-e.size,b.w-e.x-e.translateX-e.size,e.y+e.translateY-e.size,b.h-e.y-e.translateY-e.size].reduce((e,t)=>Math.min(e,t)),i=Number.parseFloat(F(n,0,20,0,1).toFixed(2));i>1?(e.alpha+=.02,e.alpha>e.targetAlpha&&(e.alpha=e.targetAlpha)):e.alpha=e.targetAlpha*i,e.x+=e.dx,e.y+=e.dy,e.translateX+=(v.x/(r.staticity/e.magnetism)-e.translateX)/r.ease,e.translateY+=(v.y/(r.staticity/e.magnetism)-e.translateY)/r.ease,e.x<-e.size||e.x>b.w+e.size||e.y<-e.size||e.y>b.h+e.size?(l.value.splice(t,1),M(j())):M({...e,x:e.x,y:e.y,translateX:e.translateX,translateY:e.translateY,alpha:e.alpha},!0)}),E=window.requestAnimationFrame(I)}return(e,n)=>(g(),m(`div`,{ref_key:`canvasContainerRef`,ref:o,class:t(d(x)(`size-full`,r.class)),"aria-hidden":`true`},[p(`canvas`,{ref_key:`canvasRef`,ref:a,class:`size-full block`},null,512)],2))}}),D={class:`p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden`},O=`#64748B`,k=v({__name:`_basic`,setup(e){return(e,t)=>(g(),m(`div`,D,[b(E,{class:`inset-0 absolute`,color:O})]))}}),A=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcParticlesBg from '../index.vue'

const particleColor = '#64748B'
<\/script>

<template>
  <div class="p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden">
    <OcParticlesBg
      class="inset-0 absolute"
      :color="particleColor"
    />
  </div>
</template>
`,j={class:`p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden`},M=v({__name:`_config`,setup(e){return(e,t)=>(g(),m(`div`,j,[b(E,{class:`inset-0 absolute`,color:`#2563EB`,quantity:1e3,ease:100,staticity:5})]))}}),N=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcParticlesBg from '../index.vue'
<\/script>

<template>
  <div class="p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden">
    <OcParticlesBg
      class="inset-0 absolute"
      color="#2563EB"
      :quantity="1000"
      :ease="100"
      :staticity="5"
    />
  </div>
</template>
`,P={class:`p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden`},F=`#64748B`,I=[{title:`基础`,component:k,componentRaw:A},{title:`颜色、数量、速度`,component:M,componentRaw:N},{title:`搭配文案`,component:v({__name:`_copy`,setup(e){return(e,t)=>(g(),m(`div`,P,[t[0]||=p(`span`,{class:`text-8xl text-transparent leading-none font-semibold text-center pointer-events-none whitespace-pre-wrap from-black to-gray-300/80 bg-gradient-to-b bg-clip-text dark:from-white dark:to-slate-900/10`},` Fantastic-admin `,-1),b(E,{class:`inset-0 absolute`,color:F,quantity:100,ease:100,staticity:10})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcParticlesBg from '../index.vue'

const particleColor = '#64748B'
<\/script>

<template>
  <div class="p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden">
    <span class="text-8xl text-transparent leading-none font-semibold text-center pointer-events-none whitespace-pre-wrap from-black to-gray-300/80 bg-gradient-to-b bg-clip-text dark:from-white dark:to-slate-900/10">
      Fantastic-admin
    </span>
    <OcParticlesBg
      class="inset-0 absolute"
      :color="particleColor"
      :quantity="100"
      :ease="100"
      :staticity="10"
    />
  </div>
</template>
`}],L=v({__name:`particles_bg`,setup(t){T({title:`menu.componentPro.particlesBg`});let{t:n}=c();return(t,i)=>{let s=w,c=o;return g(),m(`div`,null,[b(s,{title:d(n)(`menu.componentPro.particlesBg`),description:`OcParticlesBg`},null,8,[`title`]),(g(!0),m(r,null,S(d(I),t=>(g(),a(c,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(g(),a(l(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{L as default};