
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Jr as t,Qr as n,R as r,Ri as i,Rr as a,Si as o,Wi as s,Zr as c,ei as l,gi as u,ii as d,ni as f,qi as p,vi as m}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as h}from"./client-Dfvzj6n2.js";import{s as g}from"./views-BPUZ9tAG.js";import{t as _}from"./page-header-B5LtGuC3.js";import{t as v}from"./fixed-bar-Cl7sQGUh.js";var y=[{title:`固定在页面顶部`,component:d({__name:`_top`,setup(t){let r=i([50]);return(t,i)=>(u(),n(v,{position:`top`},{default:e(()=>[f(g,{modelValue:r.value,"onUpdate:modelValue":i[0]||=e=>r.value=e},null,8,[`modelValue`]),c(`div`,{style:p(`height: ${r.value[0]}px;`)},null,4)]),_:1}))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSlider from '../../slider/index.vue'
import OcFixedBar from '../index.vue'

const height = ref([50])
<\/script>

<template>
  <OcFixedBar position="top">
    <OcSlider v-model="height" />
    <div :style="\`height: \${height[0]}px;\`" />
  </OcFixedBar>
</template>
`},{title:`固定在页面底部`,component:d({__name:`_bottom`,setup(t){let r=i([50]);return(t,i)=>(u(),n(v,{position:`bottom`},{default:e(()=>[c(`div`,{style:p(`height: ${r.value[0]}px;`)},null,4),f(g,{modelValue:r.value,"onUpdate:modelValue":i[0]||=e=>r.value=e},null,8,[`modelValue`])]),_:1}))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSlider from '../../slider/index.vue'
import OcFixedBar from '../index.vue'

const height = ref([50])
<\/script>

<template>
  <OcFixedBar position="bottom">
    <div :style="\`height: \${height[0]}px;\`" />
    <OcSlider v-model="height" />
  </OcFixedBar>
</template>
`}],b=d({__name:`fixed_bar`,setup(i){h({title:`menu.component.fixedBar`});let{t:c}=a();return(i,a)=>{let d=_,p=r;return u(),l(`div`,null,[f(d,{title:s(c)(`menu.component.fixedBar`),description:`OcFixedBar`},null,8,[`title`]),(u(!0),l(t,null,m(s(y),t=>(u(),n(p,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(u(),n(o(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{b as default};