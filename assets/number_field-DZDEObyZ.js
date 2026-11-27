
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Jr as t,Qr as n,R as r,Ri as i,Rr as a,Si as o,Wi as s,ei as c,gi as l,ii as u,ni as d,vi as f}from"./index-BYwDQlXz.js";import{bt as p}from"./examples-D8ZofV9P.js";import{t as m}from"./page-header-B5LtGuC3.js";import{t as h}from"./client-Dfvzj6n2.js";var g=[{title:`基础`,component:u({__name:`_basic`,setup(e){let t=i(0);return(e,r)=>(l(),n(p,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcNumberField from '../index.vue'

const value = ref(0)
<\/script>

<template>
  <OcNumberField v-model="value" />
</template>
`},{title:`最大值/最小值`,component:u({__name:`_min-max`,setup(e){let t=i(5);return(e,r)=>(l(),n(p,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,min:0,max:10},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcNumberField from '../index.vue'

const value = ref(5)
<\/script>

<template>
  <OcNumberField v-model="value" :min="0" :max="10" />
</template>
`},{title:`步长`,component:u({__name:`_step`,setup(e){let t=i(0);return(e,r)=>(l(),n(p,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,step:.1},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcNumberField from '../index.vue'

const value = ref(0)
<\/script>

<template>
  <OcNumberField v-model="value" :step="0.1" />
</template>
`},{title:`禁用`,component:u({__name:`_disabled`,setup(e){let t=i(50);return(e,r)=>(l(),n(p,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,disabled:``},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcNumberField from '../index.vue'

const value = ref(50)
<\/script>

<template>
  <OcNumberField v-model="value" disabled />
</template>
`}],_=u({__name:`number_field`,setup(i){h({title:`menu.component.numberField`});let{t:u}=a();return(i,a)=>{let p=m,h=r;return l(),c(`div`,null,[d(p,{title:s(u)(`menu.component.numberField`),description:`OcNumberField`},null,8,[`title`]),(l(!0),c(t,null,f(s(g),t=>(l(),n(h,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(l(),n(o(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{_ as default};