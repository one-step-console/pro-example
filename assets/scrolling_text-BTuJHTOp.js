
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Ei as t,Gi as n,Ji as r,Jr as i,Oi as a,Qr as o,R as s,Ri as c,Rr as l,Si as u,Wi as d,Xr as f,Zr as p,ei as m,fi as h,gi as g,ii as _,mi as v,ni as y,pr as b,qi as x,ti as S,ui as C,vi as w,yi as T,zi as E}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as D}from"./page-header-B5LtGuC3.js";import{t as O}from"./client-Dfvzj6n2.js";var k=[`onClick`],A=[`onClick`],j=_({name:`BuiltInScrollingText`,__name:`index`,props:{items:{},visibleCount:{default:1},duration:{default:3e3},transition:{default:500},animation:{default:`slide`},direction:{default:`up`},class:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]}},emits:[`itemClick`],setup(e,{emit:o}){let s=e,l=o,u=c(0),p=c(!1),_=c(!1),y=null,E=c(null),D=c(null),O=c(0),j=null,M=t(),N=f(()=>!!M.item),P=f(()=>N.value&&O.value?O.value:E.value?E.value.clientHeight/s.visibleCount:0),F=f(()=>N.value&&O.value?{height:`${O.value*s.visibleCount}px`}:{}),I=f(()=>s.items.length?s.direction===`down`?Array.from({length:s.visibleCount*2},(e,t)=>{let n=(u.value-s.visibleCount+t+s.items.length)%s.items.length;return{text:s.items[n],originalIndex:n}}):Array.from({length:s.visibleCount*2},(e,t)=>({text:s.items[(u.value+t)%s.items.length],originalIndex:(u.value+t)%s.items.length})):[]),L=f(()=>s.animation===`slide`&&s.direction===`down`?-(P.value*s.visibleCount):0),R=c(null),z=f(()=>({transform:`translateY(${R.value??L.value}px)`,transition:p.value?`transform ${s.transition}ms ease`:`none`})),B=f(()=>({opacity:+!p.value,transition:`opacity ${s.transition}ms ease`}));function V(){_.value||(s.animation===`slide`?s.direction===`up`?(p.value=!0,R.value=-(P.value*s.visibleCount),y=setTimeout(()=>{_.value||(p.value=!1,u.value=(u.value+s.visibleCount)%s.items.length,R.value=null,H())},s.transition)):(p.value=!1,R.value=null,requestAnimationFrame(()=>{requestAnimationFrame(()=>{_.value||(p.value=!0,R.value=0,y=setTimeout(()=>{_.value||(p.value=!1,u.value=(u.value-s.visibleCount+s.items.length)%s.items.length,R.value=null,H())},s.transition))})})):(p.value=!0,y=setTimeout(()=>{_.value||(u.value=s.direction===`up`?(u.value+s.visibleCount)%s.items.length:(u.value-s.visibleCount+s.items.length)%s.items.length,C(()=>{p.value=!1,H()}))},s.transition)))}function H(){y=setTimeout(V,s.duration)}function U(){_.value=!0,y&&=(clearTimeout(y),null),p.value=!1,R.value=null}function W(){_.value=!1,y&&clearTimeout(y),H()}return a(()=>s.items,()=>{u.value=0,p.value=!1,R.value=null,y&&clearTimeout(y),s.items.length>s.visibleCount&&H()}),v(()=>{s.items.length>s.visibleCount&&H(),j=new ResizeObserver(e=>{let t=e[0]?.contentRect.height;t&&(O.value=t)}),a(D,e=>{j?.disconnect(),e&&j?.observe(e)},{immediate:!0})}),h(()=>{y&&clearTimeout(y),j?.disconnect()}),(e,t)=>(g(),m(`div`,{ref_key:`containerRef`,ref:E,class:n(d(b)(`relative overflow-hidden h-8`,s.class)),style:x(F.value),onMouseenter:U,onMouseleave:W},[s.animation===`slide`?(g(),m(`div`,{key:0,class:`h-full`,style:x(z.value)},[(g(!0),m(i,null,w(I.value,(t,i)=>(g(),m(`div`,{key:`${i}-${t.originalIndex}`,ref_for:!0,ref:e=>{i===0&&(D.value=e)},class:n(d(b)(`flex items-center`,e.$attrs.onItemClick?`cursor-pointer`:``,s.itemClass)),style:x(N.value&&O.value?{height:`${O.value}px`}:{height:`${100/s.visibleCount}%`}),onClick:e=>l(`itemClick`,t.text,t.originalIndex)},[T(e.$slots,`item`,{item:t.text,index:t.originalIndex},()=>[S(r(t.text),1)])],14,k))),128))],4)):(g(),m(`div`,{key:1,class:`h-full`,style:x(B.value)},[(g(!0),m(i,null,w(I.value.slice(0,s.visibleCount),(t,i)=>(g(),m(`div`,{key:t.originalIndex,ref_for:!0,ref:e=>{i===0&&(D.value=e)},class:n(d(b)(`flex items-center`,e.$attrs.onItemClick?`cursor-pointer`:``,s.itemClass)),style:x(N.value&&O.value?{height:`${O.value}px`}:{height:`${100/s.visibleCount}%`}),onClick:e=>l(`itemClick`,t.text,t.originalIndex)},[T(e.$slots,`item`,{item:t.text,index:t.originalIndex},()=>[S(r(t.text),1)])],14,A))),128))],4))],38))}}),M=_({__name:`_basic`,setup(e){return(e,t)=>(g(),o(j,{items:[`Fantastic-admin v6 正式发布，欢迎体验新特性！`,`框架已支持 Vue 3.6 + Vite 8，性能大幅提升`,`新增 30+ 内建 UI 组件，开箱即用`,`支持亮色/暗色主题，一键切换`],class:`text-sm flex-1 h-6`}))}}),N=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcScrollingText from '../index.vue'
<\/script>

<template>
  <OcScrollingText
    :items="[
      'Fantastic-admin v6 正式发布，欢迎体验新特性！',
      '框架已支持 Vue 3.6 + Vite 8，性能大幅提升',
      '新增 30+ 内建 UI 组件，开箱即用',
      '支持亮色/暗色主题，一键切换',
    ]"
    class="text-sm flex-1 h-6"
  />
</template>
`,P={class:`flex flex-col gap-3`},F={class:`text-sm text-muted-foreground`},I=_({__name:`_down-click`,setup(e){let t=[`点击查看：Vue 3 最佳实践指南`,`点击查看：TypeScript 进阶教程`,`点击查看：Vite 构建优化技巧`,`点击查看：Pinia 状态管理详解`,`点击查看：Fantasic Admin 最新功能介绍`],n=E(`等待点击`);function i(e,t){n.value=`点击了第 ${t+1} 条：${e}`}return(e,a)=>(g(),m(`div`,P,[y(j,{items:t,direction:`down`,duration:2e3,class:`text-sm text-primary h-8 cursor-pointer`,onItemClick:i}),p(`div`,F,r(n.value),1)]))}}),L=`<script setup lang="ts">
import { shallowRef } from 'vue'
// 组件实际使用时无需手动导入，框架会自动导入
import OcScrollingText from '../index.vue'

const items = [
  '点击查看：Vue 3 最佳实践指南',
  '点击查看：TypeScript 进阶教程',
  '点击查看：Vite 构建优化技巧',
  '点击查看：Pinia 状态管理详解',
  '点击查看：Fantasic Admin 最新功能介绍',
]
const clickedText = shallowRef('等待点击')

function handleClick(text: string, index: number) {
  clickedText.value = \`点击了第 \${index + 1} 条：\${text}\`
}
<\/script>

<template>
  <div class="flex flex-col gap-3">
    <OcScrollingText
      :items="items"
      direction="down"
      :duration="2000"
      class="text-sm text-primary h-8 cursor-pointer"
      @item-click="handleClick"
    />
    <div class="text-sm text-muted-foreground">
      {{ clickedText }}
    </div>
  </div>
</template>
`,R=_({__name:`_fade`,setup(e){return(e,t)=>(g(),o(j,{items:[`公告：系统将于今晚 22:00 进行维护升级`,`新功能：支持批量导出数据，欢迎体验`,`提示：请及时更新您的账户安全信息`],"visible-count":2,animation:`fade`,transition:300,class:`text-sm px-3 border rounded-lg h-16`,"item-class":`border-b border-dashed last:border-0`}))}}),z=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcScrollingText from '../index.vue'
<\/script>

<template>
  <OcScrollingText
    :items="[
      '公告：系统将于今晚 22:00 进行维护升级',
      '新功能：支持批量导出数据，欢迎体验',
      '提示：请及时更新您的账户安全信息',
    ]"
    :visible-count="2"
    animation="fade"
    :transition="300"
    class="text-sm px-3 border rounded-lg h-16"
    item-class="border-b border-dashed last:border-0"
  />
</template>
`,B={class:`py-1 flex gap-2 w-full items-center`},V={class:`text-sm truncate`},H=[{title:`基础`,component:M,componentRaw:N},{title:`多条可见 + fade 动画`,component:R,componentRaw:z},{title:`向下滚动 + 点击事件`,component:I,componentRaw:L},{title:`自定义条目 slot`,component:_({__name:`_slot`,setup(t){let i=[{tag:`紧急`,text:`系统将于今晚 22:00 进行维护升级`,type:`error`},{tag:`新功能`,text:`支持批量导出数据，欢迎体验`,type:`success`},{tag:`提示`,text:`请及时更新您的账户安全信息`,type:`warning`}];return(t,a)=>(g(),o(j,{items:i.map(e=>e.text)},{item:e(({index:e})=>[p(`div`,B,[p(`span`,{class:n([`text-xs font-medium px-1.5 py-0.5 rounded shrink-0`,{"bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400":i[e].type===`error`,"bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400":i[e].type===`success`,"bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400":i[e].type===`warning`}])},r(i[e].tag),3),p(`span`,V,r(i[e].text),1)])]),_:1},8,[`items`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcScrollingText from '../index.vue'

const notices = [
  { tag: '紧急', text: '系统将于今晚 22:00 进行维护升级', type: 'error' },
  { tag: '新功能', text: '支持批量导出数据，欢迎体验', type: 'success' },
  { tag: '提示', text: '请及时更新您的账户安全信息', type: 'warning' },
]
<\/script>

<template>
  <OcScrollingText :items="notices.map(n => n.text)">
    <template #item="{ index }">
      <div class="py-1 flex gap-2 w-full items-center">
        <span
          class="text-xs font-medium px-1.5 py-0.5 rounded shrink-0"
          :class="{
            'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400': notices[index].type === 'error',
            'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400': notices[index].type === 'success',
            'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400': notices[index].type === 'warning',
          }"
        >
          {{ notices[index].tag }}
        </span>
        <span class="text-sm truncate">{{ notices[index].text }}</span>
      </div>
    </template>
  </OcScrollingText>
</template>
`}],U=_({__name:`scrolling_text`,setup(t){O({title:`menu.componentPro.scrollingText`});let{t:n}=l();return(t,r)=>{let a=D,c=s;return g(),m(`div`,null,[y(a,{title:d(n)(`menu.componentPro.scrollingText`),description:`OcScrollingText`},null,8,[`title`]),(g(!0),m(i,null,w(d(H),t=>(g(),o(c,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(g(),o(u(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{U as default};