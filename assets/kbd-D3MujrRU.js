
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Jr as t,Qr as n,R as r,Rr as i,Si as a,Wi as o,ei as s,gi as c,ii as l,ni as u,ti as d,vi as f}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as p}from"./client-Dfvzj6n2.js";import{t as m}from"./page-header-B5LtGuC3.js";import{c as h,l as g}from"./views-BPUZ9tAG.js";var _={class:`flex flex-col gap-2`},v=l({__name:`_basic`,setup(t){return(t,n)=>(c(),s(`div`,_,[u(g,null,{default:e(()=>[...n[0]||=[d(`Ctrl`,-1)]]),_:1}),u(g,null,{default:e(()=>[...n[1]||=[d(`Alt`,-1)]]),_:1}),u(g,null,{default:e(()=>[...n[2]||=[d(`Shift`,-1)]]),_:1})]))}}),y=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcKbd from '../index.vue'
<\/script>

<template>
  <div class="flex flex-col gap-2">
    <OcKbd>Ctrl</OcKbd>
    <OcKbd>Alt</OcKbd>
    <OcKbd>Shift</OcKbd>
  </div>
</template>
`,b={class:`flex flex-col gap-2`},x=[{title:`基础`,component:v,componentRaw:y},{title:`组合`,component:l({__name:`_group-basic`,setup(t){return(t,n)=>(c(),s(`div`,b,[u(h,null,{default:e(()=>[u(g,null,{default:e(()=>[...n[0]||=[d(`⌘`,-1)]]),_:1}),u(g,null,{default:e(()=>[...n[1]||=[d(`⇧`,-1)]]),_:1}),u(g,null,{default:e(()=>[...n[2]||=[d(`K`,-1)]]),_:1})]),_:1}),u(h,null,{default:e(()=>[u(g,null,{default:e(()=>[...n[3]||=[d(`Ctrl`,-1)]]),_:1}),u(g,null,{default:e(()=>[...n[4]||=[d(`Alt`,-1)]]),_:1}),u(g,null,{default:e(()=>[...n[5]||=[d(`Delete`,-1)]]),_:1})]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcKbd from '../index.vue'
import OcKbdGroup from '../KbdGroup.vue'
<\/script>

<template>
  <div class="flex flex-col gap-2">
    <OcKbdGroup>
      <OcKbd>⌘</OcKbd>
      <OcKbd>⇧</OcKbd>
      <OcKbd>K</OcKbd>
    </OcKbdGroup>
    <OcKbdGroup>
      <OcKbd>Ctrl</OcKbd>
      <OcKbd>Alt</OcKbd>
      <OcKbd>Delete</OcKbd>
    </OcKbdGroup>
  </div>
</template>
`}],S=l({__name:`kbd`,setup(l){p({title:`menu.component.kbd`});let{t:d}=i();return(i,l)=>{let p=m,h=r;return c(),s(`div`,null,[u(p,{title:o(d)(`menu.component.kbd`),description:`OcKbd / OcKbdGroup`},null,8,[`title`]),(c(!0),s(t,null,f(o(x),t=>(c(),n(h,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(c(),n(a(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{S as default};