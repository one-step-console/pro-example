
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Jr as t,Qr as n,R as r,Ri as i,Rr as a,Si as o,Wi as s,ei as c,en as l,gi as u,ii as d,ni as f,vi as p}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as m}from"./page-header-B5LtGuC3.js";import{t as h}from"./client-Dfvzj6n2.js";var g=d({__name:`_basic`,setup(e){let t=i(`1`),r=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}];return(e,i)=>(u(),n(l,{modelValue:t.value,"onUpdate:modelValue":i[0]||=e=>t.value=e,options:r},null,8,[`modelValue`]))}}),_=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSelect from '../index.vue'

const select = ref('1')

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <OcSelect v-model="select" :options="options" />
</template>
`,v={class:`space-y-2`},y=d({__name:`_disabled`,setup(e){let t=i(`1`),n=i(`1`),r=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`,disabled:!0},{label:`Option 3`,value:`3`}];return(e,i)=>(u(),c(`div`,v,[f(l,{modelValue:t.value,"onUpdate:modelValue":i[0]||=e=>t.value=e,options:r,disabled:``},null,8,[`modelValue`]),f(l,{modelValue:n.value,"onUpdate:modelValue":i[1]||=e=>n.value=e,options:r},null,8,[`modelValue`])]))}}),b=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSelect from '../index.vue'

const disabledSelect = ref('1')
const optionDisabledSelect = ref('1')

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2', disabled: true },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <div class="space-y-2">
    <OcSelect v-model="disabledSelect" :options="options" disabled />
    <OcSelect v-model="optionDisabledSelect" :options="options" />
  </div>
</template>
`,x=d({__name:`_group`,setup(e){let t=i(`1`),r=[{label:`Group 1`,options:[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`}]},{label:`Group 2`,options:[{label:`Option 3`,value:`3`},{label:`Option 4`,value:`4`}]}];return(e,i)=>(u(),n(l,{modelValue:t.value,"onUpdate:modelValue":i[0]||=e=>t.value=e,options:r},null,8,[`modelValue`]))}}),S=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSelect from '../index.vue'

const select = ref('1')

const options = [
  {
    label: 'Group 1',
    options: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
    ],
  },
  {
    label: 'Group 2',
    options: [
      { label: 'Option 3', value: '3' },
      { label: 'Option 4', value: '4' },
    ],
  },
]
<\/script>

<template>
  <OcSelect v-model="select" :options="options" />
</template>
`,C=d({__name:`_multiple`,setup(e){let t=i([]),r=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}];return(e,i)=>(u(),n(l,{modelValue:t.value,"onUpdate:modelValue":i[0]||=e=>t.value=e,options:r,multiple:``},null,8,[`modelValue`]))}}),w=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSelect from '../index.vue'

const select = ref<unknown[]>([])

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <OcSelect
    v-model="select"
    :options="options"
    multiple
  />
</template>
`,T={class:`space-y-2`},E=[{title:`基础`,component:g,componentRaw:_},{title:`组`,component:x,componentRaw:S},{title:`多选`,component:C,componentRaw:w},{title:`定位模式`,component:d({__name:`_position`,setup(e){let t=i(`2`),n=i(`2`),r=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}];return(e,i)=>(u(),c(`div`,T,[f(l,{modelValue:t.value,"onUpdate:modelValue":i[0]||=e=>t.value=e,options:r,position:`popper`},null,8,[`modelValue`]),f(l,{modelValue:n.value,"onUpdate:modelValue":i[1]||=e=>n.value=e,options:r,position:`item-aligned`},null,8,[`modelValue`])]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcSelect from '../index.vue'

const popperValue = ref('2')
const itemAlignedValue = ref('2')

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <div class="space-y-2">
    <OcSelect
      v-model="popperValue"
      :options="options"
      position="popper"
    />
    <OcSelect
      v-model="itemAlignedValue"
      :options="options"
      position="item-aligned"
    />
  </div>
</template>
`},{title:`禁用`,component:y,componentRaw:b}],D=d({__name:`select`,setup(i){h({title:`menu.component.select`});let{t:l}=a();return(i,a)=>{let d=m,h=r;return u(),c(`div`,null,[f(d,{title:s(l)(`menu.component.select`),description:`OcSelect`},null,8,[`title`]),(u(!0),c(t,null,p(s(E),t=>(u(),n(h,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(u(),n(o(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{D as default};