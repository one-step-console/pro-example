
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{Gi as e,Qr as t,Ri as n,Wi as r,Xr as i,Yr as a,Zr as o,di as s,gi as c,ii as l,mi as u,pi as d,pr as f,si as p,yi as m}from"./index-BYwDQlXz.js";import{u as h}from"./views-BPUZ9tAG.js";var g=l({name:`BuiltInFixedBar`,__name:`index`,props:{position:{},class:{type:[Boolean,null,String,Object,Array]}},setup(l){let g=l,_=i(()=>{let e=g.position===`top`?`fixed_bar_top`:`fixed_bar_bottom`;return`#${CSS.escape(`${p(h,``)}_${e}`)}`}),v=n(!1);return u(()=>{v.value=!0}),s(()=>{v.value=!0}),d(()=>{v.value=!1}),(n,i)=>(c(),t(a,{to:_.value,defer:``,disabled:!v.value},[o(`div`,{class:e(r(f)(`mx-auto bg-background pointer-events-auto p-4`,g.class))},[m(n.$slots,`default`)],2)],8,[`to`,`disabled`]))}});export{g as t};