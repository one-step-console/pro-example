
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Jr as t,Qr as n,R as r,Rr as i,Si as a,Wi as o,Zr as s,ei as c,gi as l,gn as u,ii as d,ni as f,ti as p,vi as m}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as h}from"./page-header-B5LtGuC3.js";import{t as g}from"./client-Dfvzj6n2.js";var _=[{title:`基础`,component:d({__name:`_basic`,setup(t){return(t,n)=>(l(),c(`div`,null,[n[1]||=s(`div`,{class:`text-sm text-muted-foreground`},` 上方内容 `,-1),f(u),n[2]||=s(`div`,{class:`text-sm text-muted-foreground`},` 下方内容 `,-1),f(u,null,{default:e(()=>[...n[0]||=[p(` 分割文字 `,-1)]]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcDivider from '../index.vue'
<\/script>

<template>
  <div>
    <div class="text-sm text-muted-foreground">
      上方内容
    </div>
    <OcDivider />
    <div class="text-sm text-muted-foreground">
      下方内容
    </div>
    <OcDivider>
      分割文字
    </OcDivider>
  </div>
</template>
`},{title:`位置`,component:d({__name:`_position`,setup(t){return(t,n)=>(l(),c(`div`,null,[f(u,null,{default:e(()=>[...n[0]||=[p(` center `,-1)]]),_:1}),f(u,{position:`start`},{default:e(()=>[...n[1]||=[p(` start `,-1)]]),_:1}),f(u,{position:`end`},{default:e(()=>[...n[2]||=[p(` end `,-1)]]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcDivider from '../index.vue'
<\/script>

<template>
  <div>
    <OcDivider>
      center
    </OcDivider>
    <OcDivider position="start">
      start
    </OcDivider>
    <OcDivider position="end">
      end
    </OcDivider>
  </div>
</template>
`}],v=d({__name:`divider`,setup(s){g({title:`menu.component.divider`});let{t:u}=i();return(i,s)=>{let d=h,p=r;return l(),c(`div`,null,[f(d,{title:o(u)(`menu.component.divider`),description:`OcDivider`},null,8,[`title`]),(l(!0),c(t,null,m(o(_),t=>(l(),n(p,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(l(),n(a(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{v as default};