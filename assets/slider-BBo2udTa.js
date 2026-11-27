
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Jr as t,Qr as n,R as r,Ri as i,Rr as a,Si as o,Wi as s,ei as c,gi as l,ii as u,ni as d,vi as f}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as p}from"./client-Dfvzj6n2.js";import{t as m}from"./page-header-B5LtGuC3.js";import{s as h}from"./views-BPUZ9tAG.js";var g={class:`space-y-6`},_=u({__name:`_alignment`,setup(e){let t=i([30]),n=i([30]);return(e,r)=>(l(),c(`div`,g,[d(h,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,"thumb-alignment":`contain`},null,8,[`modelValue`]),d(h,{modelValue:n.value,"onUpdate:modelValue":r[1]||=e=>n.value=e,"thumb-alignment":`overflow`},null,8,[`modelValue`])]))}}),v=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSlider from '../index.vue'

const containValue = ref<number[]>([30])
const overflowValue = ref<number[]>([30])
<\/script>

<template>
  <div class="space-y-6">
    <OcSlider v-model="containValue" thumb-alignment="contain" />
    <OcSlider v-model="overflowValue" thumb-alignment="overflow" />
  </div>
</template>
`,y=u({__name:`_basic`,setup(e){let t=i([30]);return(e,r)=>(l(),n(h,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e},null,8,[`modelValue`]))}}),b=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSlider from '../index.vue'

const value = ref<number[]>([30])
<\/script>

<template>
  <OcSlider v-model="value" />
</template>
`,x={class:`space-y-6`},S=u({__name:`_inverted`,setup(e){let t=i([30]),n=i([30]);return(e,r)=>(l(),c(`div`,x,[d(h,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e},null,8,[`modelValue`]),d(h,{modelValue:n.value,"onUpdate:modelValue":r[1]||=e=>n.value=e,inverted:``},null,8,[`modelValue`])]))}}),C=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSlider from '../index.vue'

const normalValue = ref<number[]>([30])
const invertedValue = ref<number[]>([30])
<\/script>

<template>
  <div class="space-y-6">
    <OcSlider v-model="normalValue" />
    <OcSlider v-model="invertedValue" inverted />
  </div>
</template>
`,w=u({__name:`_range`,setup(e){let t=i([40]);return(e,r)=>(l(),n(h,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,min:20,max:80},null,8,[`modelValue`]))}}),T=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSlider from '../index.vue'

const value = ref<number[]>([40])
<\/script>

<template>
  <OcSlider v-model="value" :min="20" :max="80" />
</template>
`,E=u({__name:`_step`,setup(e){let t=i([50]);return(e,r)=>(l(),n(h,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,step:10},null,8,[`modelValue`]))}}),D=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSlider from '../index.vue'

const value = ref<number[]>([50])
<\/script>

<template>
  <OcSlider v-model="value" :step="10" />
</template>
`,O={class:`space-y-6`},k=[{title:`基础`,component:y,componentRaw:b},{title:`垂直`,component:u({__name:`_vertical`,setup(e){let t=i([30]);return(e,r)=>(l(),n(h,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,orientation:`vertical`,class:`data-[orientation=vertical]:h-100`},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSlider from '../index.vue'

const value = ref<number[]>([30])
<\/script>

<template>
  <OcSlider v-model="value" orientation="vertical" class="data-[orientation=vertical]:h-100" />
</template>
`},{title:`反转`,component:S,componentRaw:C},{title:`最大值/最小值`,component:w,componentRaw:T},{title:`步长`,component:E,componentRaw:D},{title:`对齐方式`,component:_,componentRaw:v},{title:`提示`,component:u({__name:`_tooltip`,setup(e){let t=i([30]),n=i([70]);return(e,r)=>(l(),c(`div`,O,[d(h,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e},null,8,[`modelValue`]),d(h,{modelValue:n.value,"onUpdate:modelValue":r[1]||=e=>n.value=e,tooltip:!1},null,8,[`modelValue`])]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSlider from '../index.vue'

const withTooltipValue = ref<number[]>([30])
const withoutTooltipValue = ref<number[]>([70])
<\/script>

<template>
  <div class="space-y-6">
    <OcSlider v-model="withTooltipValue" />
    <OcSlider v-model="withoutTooltipValue" :tooltip="false" />
  </div>
</template>
`}],A=u({__name:`slider`,setup(i){p({title:`menu.component.slider`});let{t:u}=a();return(i,a)=>{let p=m,h=r;return l(),c(`div`,null,[d(p,{title:s(u)(`menu.component.slider`),description:`OcSlider`},null,8,[`title`]),(l(!0),c(t,null,f(s(k),t=>(l(),n(h,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(l(),n(o(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{A as default};