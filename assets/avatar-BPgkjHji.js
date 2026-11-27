
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Jr as t,Qr as n,Qt as r,R as i,Rr as a,Si as o,Wi as s,ei as c,gi as l,ii as u,ni as d,vi as f}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as p}from"./client-Dfvzj6n2.js";import{t as m}from"./page-header-B5LtGuC3.js";import{d as h}from"./views-BPUZ9tAG.js";var g=u({__name:`_basic`,setup(e){return(e,t)=>(l(),n(h,{src:`https://fantastic-admin.hurui.me/logo.svg`}))}}),_=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcAvatar from '../index.vue'
<\/script>

<template>
  <OcAvatar src="https://fantastic-admin.hurui.me/logo.svg" />
</template>
`,v={class:`flex space-x--2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background`},y=[{title:`基础`,component:g,componentRaw:_},{title:`回退显示`,component:u({__name:`_fallback`,setup(e){return(e,t)=>(l(),n(h,{src:``,fallback:`Hooray`}))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcAvatar from '../index.vue'
<\/script>

<template>
  <OcAvatar src="" fallback="Hooray" />
</template>
`},{title:`自定义样式`,component:u({__name:`_custom-style`,setup(t){return(t,n)=>(l(),c(`div`,v,[d(r,{text:`Fantastic-admin`},{default:e(()=>[d(h,{src:`https://github.com/fantastic-admin.png`,class:`transition hover:scale-110 hover:z-1`})]),_:1}),d(r,{text:`Hooray`},{default:e(()=>[d(h,{src:`https://github.com/hooray.png`,class:`transition hover:scale-110 hover:z-1`})]),_:1}),d(r,{text:`Admin`},{default:e(()=>[d(h,{src:`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=admin`,class:`transition hover:scale-110 hover:z-1`})]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcTooltip from '../../tooltip/index.vue'
import OcAvatar from '../index.vue'
<\/script>

<template>
  <div class="flex space-x--2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background">
    <OcTooltip text="Fantastic-admin">
      <OcAvatar src="https://github.com/fantastic-admin.png" class="transition hover:scale-110 hover:z-1" />
    </OcTooltip>
    <OcTooltip text="Hooray">
      <OcAvatar src="https://github.com/hooray.png" class="transition hover:scale-110 hover:z-1" />
    </OcTooltip>
    <OcTooltip text="Admin">
      <OcAvatar src="https://api.dicebear.com/9.x/bottts-neutral/svg?seed=admin" class="transition hover:scale-110 hover:z-1" />
    </OcTooltip>
  </div>
</template>
`}],b=u({__name:`avatar`,setup(r){p({title:`menu.component.avatar`});let{t:u}=a();return(r,a)=>{let p=m,h=i;return l(),c(`div`,null,[d(p,{title:s(u)(`menu.component.avatar`),description:`OcAvatar`},null,8,[`title`]),(l(!0),c(t,null,f(s(y),t=>(l(),n(h,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(l(),n(o(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{b as default};