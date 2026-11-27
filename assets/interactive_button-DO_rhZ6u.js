
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Gi as t,Ji as n,Jr as r,Qr as i,R as a,Rr as o,Si as s,Wi as c,Zr as l,ei as u,gi as d,ii as f,ni as p,pr as m,vi as h}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as g}from"./page-header-B5LtGuC3.js";import{t as _}from"./client-Dfvzj6n2.js";var v={class:`flex gap-2 items-center`},y={class:`inline-block whitespace-nowrap transition-all duration-300 group-hover:opacity-0 group-hover:translate-x-12 rtl:group-hover:-translate-x-12`},b={class:`text-primary-foreground opacity-0 flex gap-2 size-full translate-x-12 transition-all duration-300 items-center top-0 justify-center absolute z-10 group-hover:opacity-100 group-hover:-translate-x-5 rtl:-translate-x-12 rtl:group-hover:translate-x-5`},x={class:`whitespace-nowrap`},S=f({name:`BuiltInInteractiveButton`,__name:`index`,props:{text:{},class:{type:[Boolean,null,String,Object,Array]}},setup(e){let r=e;return(i,a)=>(d(),u(`button`,{class:t(c(m)(`group relative w-auto cursor-pointer overflow-hidden rounded-full border bg-background p-2 px-6 text-center font-semibold`,r.class))},[l(`div`,v,[a[0]||=l(`div`,{class:`rounded-lg bg-primary size-2 scale-100 transition-all duration-300 group-hover:scale-[100.8]`},null,-1),l(`span`,y,n(e.text),1)]),l(`div`,b,[l(`span`,x,n(e.text),1),a[1]||=l(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,class:`lucide lucide-arrow-right rtl:rotate-180`},[l(`path`,{d:`M5 12h14`}),l(`path`,{d:`m12 5 7 7-7 7`})],-1)])],2))}}),C={class:`flex flex-wrap gap-4`},w=[{title:`基础`,component:f({__name:`_basic`,setup(e){return(e,t)=>(d(),u(`div`,C,[p(S,{text:`Fantastic-admin`}),p(S,{text:`Vue.js`})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcInteractiveButton from '../index.vue'
<\/script>

<template>
  <div class="flex flex-wrap gap-4">
    <OcInteractiveButton text="Fantastic-admin" />
    <OcInteractiveButton text="Vue.js" />
  </div>
</template>
`}],T=f({__name:`interactive_button`,setup(t){_({title:`menu.componentPro.interactiveButton`});let{t:n}=o();return(t,o)=>{let l=g,f=a;return d(),u(`div`,null,[p(l,{title:c(n)(`menu.componentPro.interactiveButton`),description:`OcInteractiveButton`},null,8,[`title`]),(d(!0),u(r,null,h(c(w),t=>(d(),i(f,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(d(),i(s(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{T as default};