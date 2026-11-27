
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{$r as e,Ai as t,Cr as n,Ei as r,Gi as i,Gr as a,Ji as o,Jr as s,Kr as c,Oi as l,Qr as u,R as d,Rr as f,Si as p,Ti as m,Wi as h,Xr as g,Zr as _,ci as v,ei as y,gi as b,ii as x,ji as S,ni as C,pr as w,qr as T,ti as E,vi as D,vn as O,wi as k,xn as A,yi as j,yn as M,zi as N}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as P}from"./page-header-B5LtGuC3.js";import{t as F}from"./client-Dfvzj6n2.js";var I=[`dir`],ee=[`tabindex`,`role`,`aria-checked`,`aria-disabled`,`onClick`,`onKeydown`],L={class:`gap-1 grid min-w-0`},R={class:`truncate`},z={key:0,class:`text-xs text-muted-foreground leading-5 font-normal`},B=x({name:`BuiltInCheckboxGroup`,__name:`CheckboxGroup`,props:v({options:{},disabled:{type:Boolean},min:{},max:{},dir:{},class:{type:[Boolean,null,String,Object,Array]},optionClass:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]},labelClass:{type:[Boolean,null,String,Object,Array]}},{modelValue:{default:()=>[]},modelModifiers:{}}),emits:v([`change`],[`update:modelValue`]),setup(u,{emit:d}){let f=u,p=d,v=r(),x=m(u,`modelValue`),E=n({observe:!0}),O=g(()=>f.dir??(E.value===`rtl`?`rtl`:`ltr`)),N=k(),P=g(()=>x.value.length);l(x,e=>{p(`change`,e)});function F(e,t){return e.id||`${N}-${t}`}function B(e,t){return e.id?e.id:typeof e.value==`string`||typeof e.value==`number`?e.value:t}function V(e){if(f.disabled||e.disabled)return!0;let t=U(e);return!!(t&&f.min!==void 0&&P.value<=f.min||!t&&f.max!==void 0&&P.value>=f.max)}function H(e){return x.value.findIndex(t=>Object.is(t,e.value))}function U(e){return H(e)>-1}function W(e,t){let n=[...x.value],r=n.findIndex(t=>Object.is(t,e.value));t?r===-1&&n.push(e.value):r>-1&&n.splice(r,1),x.value=n}function G(e,t){V(e)||W(e,t===!0)}function K(e){v.option&&!V(e)&&W(e,!U(e))}function q(e){v.option&&!V(e)&&W(e,!U(e))}return(n,r)=>(b(),y(`div`,{role:`group`,dir:O.value,class:i(h(w)(`grid gap-3`,f.class))},[(b(!0),y(s,null,D(f.options,(r,s)=>(b(),y(`div`,{key:B(r,s),tabindex:v.option&&!V(r)?0:void 0,role:v.option?`checkbox`:void 0,"aria-checked":v.option?`${U(r)}`:void 0,"aria-disabled":v.option?`${V(r)}`:void 0,class:i(h(w)(`flex gap-2`,r.description?`items-start`:`items-center`,v.option&&`outline-none focus-visible:ring-ring/50 focus-visible:ring-3 rounded-xl`,f.optionClass)),onClick:e=>K(r),onKeydown:[c(T(e=>q(r),[`prevent`]),[`enter`]),c(T(e=>q(r),[`prevent`]),[`space`])]},[S(C(h(M),{id:F(r,s),"model-value":U(r),disabled:V(r),class:i(f.itemClass),"onUpdate:modelValue":e=>G(r,e)},null,8,[`id`,`model-value`,`disabled`,`class`,`onUpdate:modelValue`]),[[a,!v.option]]),C(h(A),{for:v.option?void 0:F(r,s),class:i(h(w)(`min-w-0 flex-1 cursor-pointer gap-0`,r.description?`items-start`:`items-center`,V(r)&&`cursor-not-allowed opacity-60`,f.labelClass))},{default:t(()=>[j(n.$slots,`option`,{id:F(r,s),option:r,checked:U(r),disabled:V(r)},()=>[_(`div`,L,[_(`span`,R,o(r.label),1),r.description?(b(),y(`span`,z,o(r.description),1)):e(``,!0)])])]),_:2},1032,[`for`,`class`])],42,ee))),128))],10,I))}}),V=x({__name:`_basic`,setup(e){let n=N(!1);return(e,r)=>(b(),u(O,{modelValue:n.value,"onUpdate:modelValue":r[0]||=e=>n.value=e},{default:t(()=>[...r[1]||=[E(` 同意协议 `,-1)]]),_:1},8,[`modelValue`]))}}),H=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import OcCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const checked = shallowRef<CheckboxValue>(false)
<\/script>

<template>
  <OcCheckbox v-model="checked">
    同意协议
  </OcCheckbox>
</template>
`,U=x({__name:`_custom-style`,setup(e){let n=N(!0);return(e,r)=>(b(),u(O,{modelValue:n.value,"onUpdate:modelValue":r[0]||=e=>n.value=e,class:`px-3 py-2 border border-primary/20 rounded-lg bg-primary/5 gap-3`,"item-class":`size-5 rounded-md border-primary`,"label-class":`text-primary font-medium w-full`},{default:t(()=>[...r[1]||=[E(` 开启精细化配置 `,-1)]]),_:1},8,[`modelValue`]))}}),W=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import OcCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const checked = shallowRef<CheckboxValue>(true)
<\/script>

<template>
  <OcCheckbox
    v-model="checked"
    class="px-3 py-2 border border-primary/20 rounded-lg bg-primary/5 gap-3"
    item-class="size-5 rounded-md border-primary"
    label-class="text-primary font-medium w-full"
  >
    开启精细化配置
  </OcCheckbox>
</template>
`,G={class:`flex flex-col gap-3`},K=x({__name:`_disabled`,setup(e){let n=N(!1),r=N(!0);return(e,i)=>(b(),y(`div`,G,[C(O,{modelValue:n.value,"onUpdate:modelValue":i[0]||=e=>n.value=e,disabled:``},{default:t(()=>[...i[2]||=[E(` 禁用未选中 `,-1)]]),_:1},8,[`modelValue`]),C(O,{modelValue:r.value,"onUpdate:modelValue":i[1]||=e=>r.value=e,disabled:``},{default:t(()=>[...i[3]||=[E(` 禁用已选中 `,-1)]]),_:1},8,[`modelValue`])]))}}),q=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import OcCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const unchecked = shallowRef<CheckboxValue>(false)
const checked = shallowRef<CheckboxValue>(true)
<\/script>

<template>
  <div class="flex flex-col gap-3">
    <OcCheckbox v-model="unchecked" disabled>
      禁用未选中
    </OcCheckbox>
    <OcCheckbox v-model="checked" disabled>
      禁用已选中
    </OcCheckbox>
  </div>
</template>
`,J={class:`gap-4 grid`},Y={class:`text-sm text-muted-foreground`},X=x({__name:`_group-basic`,setup(e){let t=N([`music`]),n=[{label:`阅读`,value:`reading`},{label:`音乐`,value:`music`},{label:`运动`,value:`sports`}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(b(),y(`div`,J,[C(B,{modelValue:t.value,"onUpdate:modelValue":i[0]||=e=>t.value=e,options:n},null,8,[`modelValue`]),C(B,{modelValue:t.value,"onUpdate:modelValue":i[1]||=e=>t.value=e,options:n,class:`flex`},null,8,[`modelValue`]),_(`div`,Y,` 当前值：`+o(r.value||`未选择`),1)]))}}),Z=`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import OcCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['music'])

const options = [
  { label: '阅读', value: 'reading' },
  { label: '音乐', value: 'music' },
  { label: '运动', value: 'sports' },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <OcCheckboxGroup v-model="value" :options="options" />
    <OcCheckboxGroup v-model="value" :options="options" class="flex" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
  </div>
</template>
`,Q={class:`gap-4 grid`},te={class:`gap-1 grid min-w-0`},ne={class:`flex gap-2 items-center`},re={class:`text-sm font-medium truncate`},ie={class:`text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted`},ae={class:`text-xs text-muted-foreground leading-5`},oe={class:`text-sm text-muted-foreground`},se=x({__name:`_group-custom-option`,setup(e){let n=N([`focus`,`balanced`]),r=[{label:`专注模式`,value:`focus`,summary:`任务优先`,description:`突出主任务，弱化辅助信息，适合录入和审批场景。`},{label:`平衡模式`,value:`balanced`,summary:`默认体验`,description:`信息密度与可读性保持平衡，适合作为默认配置。`},{label:`高密度模式`,value:`dense`,summary:`信息看板`,description:`在大屏中同时承载更多信息，适合运营与监控看板。`}];return(e,a)=>(b(),y(`div`,Q,[C(B,{modelValue:n.value,"onUpdate:modelValue":a[0]||=e=>n.value=e,options:r,class:`gap-2 md:grid-cols-3`,"option-class":`rounded-xl border border-transparent px-1 py-1`},{option:t(({option:e,checked:t,disabled:n})=>[_(`div`,{class:i([`px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between`,[t?`border-primary bg-primary/5`:`border-border hover:border-primary/40`,n&&`opacity-60`]])},[_(`div`,te,[_(`div`,ne,[_(`span`,re,o(e.label),1),_(`span`,ie,o(e.summary),1)]),_(`div`,ae,o(e.description),1)]),_(`span`,{class:i([`text-xs font-medium shrink-0`,t?`text-primary`:`text-muted-foreground`])},o(t?`已选中`:`可选择`),3)],2)]),_:1},8,[`modelValue`]),_(`div`,oe,` 当前值：`+o(n.value.join(`、`)||`未选择`),1)]))}}),ce=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import OcCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['focus', 'balanced'])

const options = [
  {
    label: '专注模式',
    value: 'focus',
    summary: '任务优先',
    description: '突出主任务，弱化辅助信息，适合录入和审批场景。',
  },
  {
    label: '平衡模式',
    value: 'balanced',
    summary: '默认体验',
    description: '信息密度与可读性保持平衡，适合作为默认配置。',
  },
  {
    label: '高密度模式',
    value: 'dense',
    summary: '信息看板',
    description: '在大屏中同时承载更多信息，适合运营与监控看板。',
  },
]
<\/script>

<template>
  <div class="gap-4 grid">
    <OcCheckboxGroup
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
                {{ option.summary }}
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
    </OcCheckboxGroup>
    <div class="text-sm text-muted-foreground">
      当前值：{{ value.join('、') || '未选择' }}
    </div>
  </div>
</template>
`,le={class:`gap-4 grid`},ue={class:`text-sm text-muted-foreground`},de=x({__name:`_group-description`,setup(e){let t=N([`dashboard`,`report`]),n=[{label:`看板订阅`,value:`dashboard`,description:`每天 8:00 推送核心经营指标。`},{label:`周报摘要`,value:`report`,description:`每周一汇总关键数据变化。`},{label:`系统告警`,value:`alarm`,description:`异常波动时立即通知处理人。`}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(b(),y(`div`,le,[C(B,{modelValue:t.value,"onUpdate:modelValue":i[0]||=e=>t.value=e,options:n},null,8,[`modelValue`]),_(`div`,ue,` 当前值：`+o(r.value||`未选择`),1)]))}}),fe=`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import OcCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['dashboard', 'report'])

const options = [
  {
    label: '看板订阅',
    value: 'dashboard',
    description: '每天 8:00 推送核心经营指标。',
  },
  {
    label: '周报摘要',
    value: 'report',
    description: '每周一汇总关键数据变化。',
  },
  {
    label: '系统告警',
    value: 'alarm',
    description: '异常波动时立即通知处理人。',
  },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <OcCheckboxGroup v-model="value" :options="options" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
  </div>
</template>
`,pe={class:`gap-4 grid`},$={class:`text-sm text-muted-foreground`},me=x({__name:`_group-disabled`,setup(e){let t=N([`basic`]),n=[{label:`基础能力`,value:`basic`},{label:`审批流`,value:`approval`},{label:`审计日志`,value:`audit`,disabled:!0}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(b(),y(`div`,pe,[C(B,{modelValue:t.value,"onUpdate:modelValue":i[0]||=e=>t.value=e,options:n},null,8,[`modelValue`]),_(`div`,$,` 当前值：`+o(r.value||`未选择`),1)]))}}),he=`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import OcCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['basic'])

const options = [
  { label: '基础能力', value: 'basic' },
  { label: '审批流', value: 'approval' },
  { label: '审计日志', value: 'audit', disabled: true },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <OcCheckboxGroup v-model="value" :options="options" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
  </div>
</template>
`,ge={class:`gap-4 grid`},_e={class:`text-sm text-muted-foreground`},ve=[{title:`基础`,component:V,componentRaw:H},{title:`禁用`,component:K,componentRaw:q},{title:`半选`,component:x({__name:`_indeterminate`,setup(e){let n=N(`indeterminate`);return(e,r)=>(b(),u(O,{modelValue:n.value,"onUpdate:modelValue":r[0]||=e=>n.value=e},{default:t(()=>[...r[1]||=[E(` 部分选中 `,-1)]]),_:1},8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import OcCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const checked = shallowRef<CheckboxValue>('indeterminate')
<\/script>

<template>
  <OcCheckbox v-model="checked">
    部分选中
  </OcCheckbox>
</template>
`},{title:`自定义样式`,component:U,componentRaw:W},{title:`复选框组 - 基础`,component:X,componentRaw:Z},{title:`复选框组 - 描述`,component:de,componentRaw:fe},{title:`复选框组 - 禁用`,component:me,componentRaw:he},{title:`复选框组 - 数量限制`,component:x({__name:`_group-limit`,setup(e){let t=N([`dashboard`]),n=[{label:`看板订阅`,value:`dashboard`},{label:`周报摘要`,value:`report`},{label:`系统告警`,value:`alarm`}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(b(),y(`div`,ge,[C(B,{modelValue:t.value,"onUpdate:modelValue":i[0]||=e=>t.value=e,options:n,min:1,max:2},null,8,[`modelValue`]),_(`div`,_e,` 当前值：`+o(r.value||`未选择`),1),i[1]||=_(`div`,{class:`text-xs text-muted-foreground leading-5`},` 已选数量小于等于 1 时，已选项会被禁用；已选数量大于等于 2 时，未选项会被禁用。 `,-1)]))}}),componentRaw:`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import OcCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['dashboard'])

const options = [
  { label: '看板订阅', value: 'dashboard' },
  { label: '周报摘要', value: 'report' },
  { label: '系统告警', value: 'alarm' },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <OcCheckboxGroup
      v-model="value"
      :options="options"
      :min="1"
      :max="2"
    />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
    <div class="text-xs text-muted-foreground leading-5">
      已选数量小于等于 1 时，已选项会被禁用；已选数量大于等于 2 时，未选项会被禁用。
    </div>
  </div>
</template>
`},{title:`复选框组 - 自定义选项`,component:se,componentRaw:ce}],ye=x({__name:`checkbox`,setup(e){F({title:`menu.component.checkbox`});let{t:n}=f();return(e,r)=>{let i=P,a=d;return b(),y(`div`,null,[C(i,{title:h(n)(`menu.component.checkbox`),description:`OcCheckbox / OcCheckboxGroup`},null,8,[`title`]),(b(!0),y(s,null,D(h(ve),e=>(b(),u(a,{key:e.title,code:e.componentRaw,title:e.title},{default:t(()=>[(b(),u(p(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{ye as default};