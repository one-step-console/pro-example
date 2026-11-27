
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Ai as e,Ji as t,Jr as n,Qr as r,R as i,Rr as a,Si as o,Wi as s,Zr as c,ei as l,gi as u,ii as d,kr as f,ni as p,vi as m,wr as h}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as g}from"./page-header-B5LtGuC3.js";import{t as _}from"./client-Dfvzj6n2.js";var v=d({name:`BuiltInTimeAgo`,__name:`index`,props:{date:{default:()=>new Date},max:{},messages:{default:()=>({justNow:`刚刚`,past:e=>/\d/.test(e)?`${e}前`:e,future:e=>/\d/.test(e)?`${e}后`:e,month:(e,t)=>e===1?t?`上个月`:`下个月`:`${e} 月`,year:(e,t)=>e===1?t?`去年`:`明年`:`${e} 年`,day:(e,t)=>e===1?t?`昨天`:`明天`:`${e} 天`,week:(e,t)=>e===1?t?`上周`:`下周`:`${e} 周`,hour:e=>`${e} 小时`,minute:e=>`${e} 分钟`,second:e=>`${e} 秒`,invalid:``})},showSecond:{type:Boolean},updateInterval:{default:3e4}},setup(e){let n=e,r=h(n.date,{messages:n.messages,max:n.max,showSecond:n.showSecond,scheduler:e=>f(e,n.updateInterval)});return(e,n)=>(u(),l(`span`,null,t(s(r)),1))}}),y=[{title:`基础`,component:d({__name:`_basic`,setup(e){return(e,t)=>(u(),r(v,{date:new Date},null,8,[`date`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcTimeAgo from '../index.vue'
<\/script>

<template>
  <OcTimeAgo :date="new Date()" />
</template>
`},{title:`固定日期`,component:d({__name:`_fixed-date`,setup(e){return(e,t)=>(u(),l(n,null,[t[0]||=c(`p`,null,`距离 2020/10/17 ：`,-1),p(v,{date:new Date(`2020/10/17`)},null,8,[`date`])],64))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcTimeAgo from '../index.vue'
<\/script>

<template>
  <p>距离 2020/10/17 ：</p>
  <OcTimeAgo :date="new Date('2020/10/17')" />
</template>
`},{title:`秒级更新`,component:d({__name:`_seconds`,setup(e){return(e,t)=>(u(),l(n,null,[t[0]||=c(`p`,null,`显示秒，且更新间隔为1秒`,-1),p(v,{date:new Date,"update-interval":1e3,"show-second":!0},null,8,[`date`])],64))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import OcTimeAgo from '../index.vue'
<\/script>

<template>
  <p>显示秒，且更新间隔为1秒</p>
  <OcTimeAgo :date="new Date()" :update-interval="1000" :show-second="true" />
</template>
`}],b=d({__name:`time_ago`,setup(t){_({title:`menu.componentPro.timeAgo`});let{t:c}=a();return(t,a)=>{let d=g,f=i;return u(),l(`div`,null,[p(d,{title:s(c)(`menu.componentPro.timeAgo`),description:`OcTimeAgo`},null,8,[`title`]),(u(!0),l(n,null,m(s(y),t=>(u(),r(f,{key:t.title,code:t.componentRaw,title:t.title},{default:e(()=>[(u(),r(o(t.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{b as default};