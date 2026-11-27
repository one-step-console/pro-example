
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Gi as t,Ji as n,Jr as r,Qr as i,R as a,Ri as o,Rr as s,Si as c,Wi as l,Xr as u,Zr as d,ei as f,gi as p,ii as m,ni as h,vi as g}from"./index-BYwDQlXz.js";import{yt as _}from"./examples-D8ZofV9P.js";import{t as v}from"./page-header-B5LtGuC3.js";import{t as y}from"./client-Dfvzj6n2.js";var b={class:`gap-4 grid`},x={class:`text-sm text-muted-foreground`},S=m({__name:`_basic`,setup(e){let t=o(`comfortable`),r=[{label:`默认`,value:`default`},{label:`舒适`,value:`comfortable`},{label:`紧凑`,value:`compact`}];return(e,i)=>(p(),f(`div`,b,[h(_,{modelValue:t.value,"onUpdate:modelValue":i[0]||=e=>t.value=e,options:r},null,8,[`modelValue`]),h(_,{modelValue:t.value,"onUpdate:modelValue":i[1]||=e=>t.value=e,options:r,class:`flex`},null,8,[`modelValue`]),d(`div`,x,` 当前值：`+n(t.value),1)]))}}),C=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcRadioGroup from '../index.vue'

const value = ref('comfortable')

const options = [
  { label: '默认', value: 'default' },
  { label: '舒适', value: 'comfortable' },
  { label: '紧凑', value: 'compact' },
]
<\/script>

<template>
  <div class="gap-4 grid">
    <OcRadioGroup v-model="value" :options="options" />
    <OcRadioGroup v-model="value" :options="options" class="flex" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ value }}
    </div>
  </div>
</template>
`,w={class:`gap-4 grid`},T={class:`gap-1 grid min-w-0`},E={class:`flex gap-2 items-center`},D={class:`text-sm font-medium truncate`},O={class:`text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted`},k={class:`text-xs text-muted-foreground leading-5`},A={class:`text-sm text-muted-foreground`},j=m({__name:`_custom-option`,setup(r){let i=o(`balanced`),a=[{label:`专注模式`,value:`focus`,badge:`录入`,description:`突出主任务，弱化辅助信息，适合录入和审批场景。`},{label:`平衡模式`,value:`balanced`,badge:`推荐`,description:`信息密度与可读性保持平衡，适合作为默认配置。`},{label:`高密度模式`,value:`dense`,badge:`大屏`,description:`在大屏中同时承载更多信息，适合运营与监控看板。`}];return(r,o)=>(p(),f(`div`,w,[h(_,{modelValue:i.value,"onUpdate:modelValue":o[0]||=e=>i.value=e,options:a,class:`gap-2 md:grid-cols-3`,"option-class":`rounded-xl border border-transparent px-1 py-1`},{option:e(({option:e,checked:r,disabled:i})=>[d(`div`,{class:t([`px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between`,[r?`border-primary bg-primary/5`:`border-border hover:border-primary/40`,i&&`opacity-60`]])},[d(`div`,T,[d(`div`,E,[d(`span`,D,n(e.label),1),d(`span`,O,n(e.badge),1)]),d(`div`,k,n(e.description),1)]),d(`span`,{class:t([`text-xs font-medium shrink-0`,r?`text-primary`:`text-muted-foreground`])},n(r?`已选中`:`可选择`),3)],2)]),_:1},8,[`modelValue`]),d(`div`,A,` 当前值：`+n(i.value),1)]))}}),M=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import OcRadioGroup from '../index.vue'

const value = ref('balanced')

const options = [
  {
    label: '专注模式',
    value: 'focus',
    badge: '录入',
    description: '突出主任务，弱化辅助信息，适合录入和审批场景。',
  },
  {
    label: '平衡模式',
    value: 'balanced',
    badge: '推荐',
    description: '信息密度与可读性保持平衡，适合作为默认配置。',
  },
  {
    label: '高密度模式',
    value: 'dense',
    badge: '大屏',
    description: '在大屏中同时承载更多信息，适合运营与监控看板。',
  },
]
<\/script>

<template>
  <div class="gap-4 grid">
    <OcRadioGroup
      v-model="value"
      :options="options"
      class="gap-2 md:grid-cols-3"
      option-class="rounded-xl border border-transparent px-1 py-1"
    >
      <template #option="{ option, checked, disabled }">
        <div
          class="px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between"
          :class="[
            checked ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40',
            disabled && 'opacity-60',
          ]"
        >
          <div class="gap-1 grid min-w-0">
            <div class="flex gap-2 items-center">
              <span class="text-sm font-medium truncate">{{ option.label }}</span>
              <span class="text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted">
                {{ option.badge }}
              </span>
            </div>
            <div class="text-xs text-muted-foreground leading-5">
              {{ option.description }}
            </div>
          </div>
          <span class="text-xs font-medium shrink-0" :class="checked ? 'text-primary' : 'text-muted-foreground'">
            {{ checked ? '已选中' : '可选择' }}
          </span>
        </div>
      </template>
    </OcRadioGroup>
    <div class="text-sm text-muted-foreground">
      当前值：{{ value }}
    </div>
  </div>
</template>
`,N={class:`gap-4 grid`},P={class:`text-sm text-muted-foreground`},F=[{title:`基础`,component:S,componentRaw:C},{title:`带描述和禁用态`,component:m({__name:`_description-disabled`,setup(e){let t=o(`growth`),r=[{label:`创业版`,value:`starter`,description:`适合 1-10 人小团队，保留核心能力。`},{label:`成长版`,value:`growth`,description:`适合多角色协作，支持审批与审计流程。`},{label:`企业版`,value:`enterprise`,description:`高级安全策略与 SSO 即将开放。`,disabled:!0}],i=u(()=>r.find(e=>e.value===t.value)?.label??``);return(e,a)=>(p(),f(`div`,N,[h(_,{modelValue:t.value,"onUpdate:modelValue":a[0]||=e=>t.value=e,options:r},null,8,[`modelValue`]),d(`div`,P,` 已选套餐：`+n(i.value),1)]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { computed, ref } from 'vue'
import OcRadioGroup from '../index.vue'

const value = ref('growth')

const options = [
  {
    label: '创业版',
    value: 'starter',
    description: '适合 1-10 人小团队，保留核心能力。',
  },
  {
    label: '成长版',
    value: 'growth',
    description: '适合多角色协作，支持审批与审计流程。',
  },
  {
    label: '企业版',
    value: 'enterprise',
    description: '高级安全策略与 SSO 即将开放。',
    disabled: true,
  },
]

const currentLabel = computed(() =>
  options.find(option => option.value === value.value)?.label ?? '',
)
<\/script>

<template>
  <div class="gap-4 grid">
    <OcRadioGroup v-model="value" :options="options" />
    <div class="text-sm text-muted-foreground">
      已选套餐：{{ currentLabel }}
    </div>
  </div>
</template>
`},{title:`自定义选项内容`,component:j,componentRaw:M}],I=m({__name:`radio_group`,setup(t){y({title:`menu.component.radioGroup`});let{t:n}=s();return(t,o)=>{let s=v,u=a;return p(),f(`div`,null,[h(s,{title:l(n)(`menu.component.radioGroup`),description:`OcRadioGroup`},null,8,[`title`]),(p(!0),f(r,null,g(l(F),t=>(p(),i(u,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(p(),i(c(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{I as default};