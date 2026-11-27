
/**
 * 由 One-step Console 提供技术支持
 * Powered by One-step Console
 * https://one-step-console.hurui.me
 */
  
import{$r as e,Ai as t,Cr as n,Di as r,Dr as i,En as a,Er as o,Fn as s,Gi as c,Ji as l,Jr as u,Oi as d,Qr as f,R as p,Ri as m,Rr as h,Si as g,Ti as _,Wi as v,Xr as y,Yr as b,Zr as x,_i as S,ci as C,ei as w,fi as T,gi as E,ii as D,ki as O,li as k,mi as A,ni as j,pr as M,qi as N,si as P,ti as F,ui as I,vi as L,wi as R,yi as z,zi as B}from"./index-BYwDQlXz.js";import"./examples-D8ZofV9P.js";import{t as V}from"./page-header-B5LtGuC3.js";import{t as H}from"./client-Dfvzj6n2.js";var U=Symbol(`mention-context`);function W(e){let t=P(U,null);if(!t)throw Error(`\`${e}\` must be used within \`MentionRoot\`.`);return t}var G=/[-_\s./\\|:;,]+/g,K=/[^\p{L}\p{N}\s]/gu;function q(e){if(!e)return``;try{return e.toLowerCase().normalize(`NFC`).replace(K,` `).replace(G,` `).trim().replace(/\s+/g,``)}catch{return e.toLowerCase().normalize(`NFC`).replace(/[^a-z0-9\s]/g,` `).trim().replace(/\s+/g,``)}}function ee(e,t,n,r){let i=e.map(e=>e.value);if(!t)return i;if(r)return r(i,t);let a=q(t);return a?e.filter(e=>{let t=q(e.label),r=q(e.value);return n?t===a||r===a:t.includes(a)||r.includes(a)}).map(e=>e.value):i}function J(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:{top:e?.top??0,right:e?.right??0,bottom:e?.bottom??0,left:e?.left??0}}function Y(e,t){return e.filter(e=>e!==t)}function te(e,t){let n=[...t].sort((e,t)=>e.start-t.start);return e.filter(e=>!n.some(t=>t.value===e.value&&t.start===e.start)).map(e=>{let t=n.filter(t=>t.start<e.start).reduce((e,t)=>e+(t.end-t.start+1),0);return{...e,start:e.start-t,end:e.end-t}})}var X=[`id`,`data-state`,`dir`],Z=D({inheritAttrs:!1,__name:`MentionContent`,props:{side:{default:`bottom`},sideOffset:{default:4},align:{default:`start`},alignOffset:{default:0},collisionPadding:{},avoidCollisions:{type:Boolean,default:!0},fitViewport:{type:Boolean,default:!1},hideWhenDetached:{type:Boolean,default:!1},forceMount:{type:Boolean,default:!1},trackAnchor:{type:Boolean,default:!0},strategy:{default:`fixed`},class:{type:[Boolean,null,String,Object,Array]},style:{type:[Boolean,null,String,Object,Array]},onEscapeKeyDown:{},onPointerDownOutside:{}},setup(t){let n=t,r=W(`MentionContent`),i=B(null),a=B({}),o=y(()=>r.dir.value===`rtl`?n.align===`start`?`end`:n.align===`end`?`start`:n.align:n.align);function s(e,t){return e instanceof Node&&e.contains(t)}function c(){let e=r.virtualAnchor.value,t=i.value;if(!e||!t)return;let s=e.getBoundingClientRect(),c=t.getBoundingClientRect(),l=J(n.collisionPadding),u=n.side,d=window.innerWidth,f=window.innerHeight;if(n.hideWhenDetached&&(s.bottom<0||s.top>f||s.right<0||s.left>d)){a.value={visibility:`hidden`};return}let p=e=>e===`top`||e===`bottom`?o.value===`center`?s.left+s.width/2-c.width/2+n.alignOffset:o.value===`end`?s.right-c.width+n.alignOffset:s.left+n.alignOffset:e===`left`?s.left-c.width-n.sideOffset:s.right+n.sideOffset,m=e=>e===`left`||e===`right`?o.value===`center`?s.top+s.height/2-c.height/2+n.alignOffset:o.value===`end`?s.bottom-c.height+n.alignOffset:s.top+n.alignOffset:e===`top`?s.top-c.height-n.sideOffset:s.bottom+n.sideOffset,h=p(u),g=m(u);n.avoidCollisions&&(u===`bottom`&&g+c.height>f-l.bottom&&s.top-c.height-n.sideOffset>=l.top?u=`top`:u===`top`&&g<l.top&&s.bottom+n.sideOffset+c.height<=f-l.bottom?u=`bottom`:u===`right`&&h+c.width>d-l.right&&s.left-c.width-n.sideOffset>=l.left?u=`left`:u===`left`&&h<l.left&&s.right+n.sideOffset+c.width<=d-l.right&&(u=`right`),h=p(u),g=m(u),h=Math.max(l.left,Math.min(d-c.width-l.right,h)),g=Math.max(l.top,Math.min(f-c.height-l.bottom,g)));let _=n.strategy===`absolute`?h+window.scrollX:h,v=n.strategy===`absolute`?g+window.scrollY:g,y={position:n.strategy,left:`${_}px`,top:`${v}px`,minWidth:`max-content`};n.fitViewport&&(y.maxWidth=`${d-l.left-l.right}px`,y.maxHeight=`${f-l.top-l.bottom}px`),!r.open.value&&n.forceMount&&(y.visibility=`hidden`),r.isPasting.value&&(y.opacity=`0`,y.pointerEvents=`none`),a.value=y}let l=0,u=null,f=null;function p(){if(u?.(),f?.(),!r.open.value)return;let e=e=>{let t=i.value,a=r.inputRef.value,o=r.rootRef.value,c=e.target;c&&(s(t,c)||s(a,c)||s(o,c)||(n.onPointerDownOutside?.(e),e.defaultPrevented||r.closeMenu()))},t=e=>{e.key===`Escape`&&(n.onEscapeKeyDown?.(e),e.defaultPrevented||r.closeMenu())};document.addEventListener(`pointerdown`,e),document.addEventListener(`keydown`,t),u=()=>document.removeEventListener(`pointerdown`,e),f=()=>document.removeEventListener(`keydown`,t)}function m(){if(cancelAnimationFrame(l),!r.open.value||!n.trackAnchor)return;let e=()=>{c(),l=requestAnimationFrame(e)};l=requestAnimationFrame(e)}return d(()=>r.open.value,async e=>{p(),e?(await I(),c(),m()):cancelAnimationFrame(l)},{immediate:!0}),d(()=>[r.virtualAnchor.value,r.searchTerm.value,r.highlightedId.value],()=>I(c)),A(()=>{r.listRef.value=i.value,I(c),m()}),T(()=>{u?.(),f?.(),cancelAnimationFrame(l),r.listRef.value===i.value&&(r.listRef.value=null)}),(t,o)=>n.forceMount||v(r).open.value?(E(),w(`div`,k({key:0,id:v(r).listId,ref_key:`contentRef`,ref:i,"data-slot":`mention-content`,role:`listbox`,"aria-orientation":`vertical`},t.$attrs,{"data-state":v(r).open.value?`open`:`closed`,dir:v(r).dir.value,style:[a.value,n.style],class:v(M)(`outline-hidden`,n.class)}),[z(t.$slots,`default`)],16,X)):e(``,!0)}}),ne=[`dir`],re=[`data-tag`],ie=D({__name:`MentionHighlighter`,setup(t){let n=W(`MentionHighlighter`),r=B(null),i=B(null),a={position:`absolute`,top:`0`,left:`0`,right:`0`,bottom:`0`,color:`transparent`,whiteSpace:`pre-wrap`,wordBreak:`break-word`,pointerEvents:`none`,userSelect:`none`,overflow:`hidden`,width:`100%`},o=y(()=>{let e=n.inputValue.value,t=[],r=0;for(let i of n.mentions.value)i.start>r&&t.push({key:`text-${r}`,text:e.slice(r,i.start),tag:!1}),t.push({key:`mention-${i.start}`,text:e.slice(i.start,i.end),tag:!0}),r=i.end;return r<e.length&&t.push({key:`text-end-${e.length}`,text:e.slice(r),tag:!1}),t.push({key:`space`,text:`\xA0`,tag:!1}),t}),s=y(()=>i.value?{...a,fontStyle:i.value.fontStyle,fontVariant:i.value.fontVariant,fontWeight:i.value.fontWeight,fontSize:i.value.fontSize,lineHeight:i.value.lineHeight,fontFamily:i.value.fontFamily,letterSpacing:i.value.letterSpacing,textTransform:i.value.textTransform,textIndent:i.value.textIndent,padding:i.value.padding,borderWidth:i.value.borderWidth,borderStyle:i.value.borderStyle,borderColor:`transparent`,borderRadius:i.value.borderRadius,boxSizing:i.value.boxSizing,overflowWrap:i.value.overflowWrap,direction:n.dir.value}:a),f=null,p=null,m=null;function h(){let e=n.inputRef.value;e?i.value=window.getComputedStyle(e):i.value=null}function g(){let e=n.inputRef.value,t=r.value;e&&t&&(t.scrollTop=e.scrollTop,t.scrollLeft=e.scrollLeft,t.style.height=`${e.offsetHeight}px`)}function _(){m?.(),f?.disconnect(),p?.disconnect();let e=n.inputRef.value;if(!e)return;let t=()=>g(),r=()=>{h(),g()};e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,r,{passive:!0}),f=new ResizeObserver(r),f.observe(e),p=new MutationObserver(e=>{e.some(e=>e.type===`attributes`&&e.attributeName===`class`)&&r()}),p.observe(e,{attributes:!0,attributeFilter:[`class`]}),m=()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,r)},r()}return d(()=>n.inputRef.value,()=>I(_),{immediate:!0}),d(()=>[n.inputValue.value,n.mentions.value.length],()=>I(g)),A(()=>{h(),I(g)}),T(()=>{m?.(),f?.disconnect(),p?.disconnect()}),(t,a)=>i.value?(E(),w(`div`,{key:0,ref_key:`highlighterRef`,ref:r,"data-slot":`mention-highlighter`,"aria-hidden":`true`,dir:v(n).dir.value,style:N(s.value)},[(E(!0),w(u,null,L(o.value,e=>(E(),w(`span`,{key:e.key,"data-tag":e.tag?``:void 0,class:c(e.tag?`rounded-sm bg-primary text-primary-foreground py-[1px]`:void 0)},l(e.text),11,re))),128))],12,ne)):e(``,!0)}}),ae={class:`relative`},oe=D({inheritAttrs:!1,__name:`MentionInput`,props:{as:{default:`textarea`},type:{default:`text`},rows:{default:4},class:{type:[Boolean,null,String,Object,Array]}},setup(e){let t=e,n=W(`MentionInput`),r=B(null),i=y(()=>t.as);function a(e,t){let n=window.getComputedStyle(t),r=document.createElement(`span`);r.style.cssText=`
    position: absolute;
    visibility: hidden;
    white-space: pre;
    font: ${n.font};
    letter-spacing: ${n.letterSpacing};
    text-transform: ${n.textTransform};
  `,r.textContent=e,document.body.appendChild(r);let i=r.offsetWidth;return document.body.removeChild(r),i}function o(e){let t=window.getComputedStyle(e);return Number.parseInt(t.lineHeight,10)||e.offsetHeight}function s(e,t){let r=()=>{let r=e.getBoundingClientRect(),i=e.value.slice(0,t).split(`
`),s=i.length-1,c=a(i[s]??``,e),l=window.getComputedStyle(e),u=o(e),d=Number.parseFloat(l.getPropertyValue(`padding-left`)||`0`),f=Number.parseFloat(l.getPropertyValue(`padding-right`)||`0`),p=Number.parseFloat(l.getPropertyValue(`padding-top`)||`0`),m=Math.max(1,e.clientWidth-d-f),h=s+Math.floor(c/m),g=e.scrollTop,_=e.scrollLeft,v=c%m,y=n.dir.value===`rtl`?Math.min(r.right-f-v+_,r.right-10):Math.min(r.left+d+v-_,r.right-10),b=r.top+p+(h*u-g);return DOMRect.fromRect({x:y,y:b,width:0,height:u})};n.setVirtualAnchor({getBoundingClientRect:r,getClientRects(){let e=[r()];return e.item=t=>e[t],e}})}function c(){n.closeMenu()}function l(e,t=null){if(n.disabled.value||n.readonly.value)return!1;let r=t??e.selectionStart;if(r===null)return!1;let i=e.value,a=i.lastIndexOf(n.trigger.value,r);if(a===-1||n.mentions.value.some(e=>e.start<=a&&e.end>a))return c(),!1;let o=i.slice(0,a);if(/\S/.test(o)){let e=o.slice(-1);if(e!==` `&&e!==`
`)return c(),!1}let l=i.slice(a+1,r),u=!l.includes(` `),d=r>a,f=r===a+1,p=i.slice(r),m=p[0],h=!m||m===` `||m===`
`||m===n.trigger.value,g=n.mentions.value.some(e=>r>=e.start&&r<e.end);return p.length>0&&!h&&!g?(c(),!1):u&&(d||f)?(s(e,a),n.setSearchTerm(f?``:l),n.setOpen(!0),!0):(c(),!1)}function u(e){if(n.disabled.value||n.readonly.value)return;let t=e.target,r=t.value,i=t.selectionStart??0,a=n.inputValue.value,o=r.length-a.length;o!==0&&n.setMentions(e=>e.map(e=>e.start>=i-(o>0?o:0)?{...e,start:e.start+o,end:e.end+o}:e)),n.inputValue.value=r,l(t)}function d(e){l(e.currentTarget)}function p(e){if(n.disabled.value||n.readonly.value)return;let t=e.currentTarget,r=t.selectionStart??0,i=t.selectionEnd??r;if(r===i)return;let a=n.mentions.value.filter(e=>e.start>=r&&e.start<i||e.end>r&&e.end<=i);a.length!==0&&requestAnimationFrame(()=>{n.value.value=n.value.value.filter(e=>!a.some(t=>t.value===e)),n.removeMentions(a)})}function m(e){l(e.currentTarget)}function h(e){if(n.disabled.value||n.readonly.value)return;let t=e.currentTarget,r=t.selectionStart??0;if(e.inputType!==`deleteContentBackward`)return;let i=n.mentions.value.find(e=>r>e.start&&r<=e.end);if(!i)return;e.preventDefault();let a=t.value[i.end]===` `,o=t.value.slice(0,i.start)+t.value.slice(i.end+ +!!a);t.value=o,n.inputValue.value=o,n.value.value=Y(n.value.value,i.value),n.removeMentions([i]),t.setSelectionRange(i.start,i.start)}function _(e){let t=e.currentTarget,r=t.selectionStart??0,i=t.selectionEnd??r,a=r!==i;if((e.key===`ArrowLeft`||e.key===`ArrowRight`)&&!a&&!e.shiftKey){let i=e.metaKey||e.ctrlKey,a=e.key===`ArrowLeft`,o=n.mentions.value.find(e=>{if(a){let n=t.value.slice(e.end,r),a=/^\s*$/.test(n);return i?r>e.start&&(r===e.end||r>e.end&&a):r===e.end||r>e.end&&r<=e.end+1&&a}let n=t.value.slice(r,e.start),o=/^\s*$/.test(n);return i?r>=e.start&&r<e.end||r<e.start&&o:r===e.start||r<e.start&&r>=e.start-1&&o});if(o){e.preventDefault();let n=i?a?o.start:o.end:a?r>o.end?o.end:o.start:r<o.start?o.start:o.end;t.setSelectionRange(n,n);return}}if((e.key===`Backspace`||e.key===`Delete`)&&a){let a=t.value.slice(0,r)+t.value.slice(i),o=n.mentions.value.filter(e=>e.start>=r&&e.start<i||e.end>r&&e.end<=i);if(o.length>0){e.preventDefault(),t.value=a,n.inputValue.value=a,n.value.value=n.value.value.filter(e=>!o.some(t=>t.value===e)),n.removeMentions(o),t.setSelectionRange(r,r);return}}if(e.key===`Backspace`&&!n.open.value&&!a){let i=e.metaKey||e.ctrlKey,a=n.mentions.value.find(e=>{if(!i)return r===e.end||r===e.end+1&&t.value[e.end]===` `||r>e.start&&r<=e.end;let n=t.value.slice(e.end,r);return e.end<=r&&/^\s*$/.test(n)});if(a){let r=t.value[a.end]===` `;e.preventDefault();let i=t.value.slice(0,a.start)+t.value.slice(a.end+ +!!r);t.value=i,n.inputValue.value=i,n.value.value=Y(n.value.value,a.value),n.removeMentions([a]),t.setSelectionRange(a.start,a.start);return}}if(n.open.value)switch([`ArrowDown`,`ArrowUp`,`Enter`,`Escape`,`Tab`,`Home`,`End`].includes(e.key)&&e.key!==`Tab`&&e.preventDefault(),e.key){case`Enter`:if(n.highlightedItem.value){e.preventDefault();let i=t.value.lastIndexOf(n.trigger.value,r);i!==-1&&n.addMention(n.highlightedItem.value.value,i)}else c();break;case`Tab`:if(n.modal.value&&n.highlightedItem.value){e.preventDefault();let i=t.value.lastIndexOf(n.trigger.value,r);i!==-1&&n.addMention(n.highlightedItem.value.value,i)}else c();break;case`ArrowDown`:n.moveHighlight(n.highlightedItem.value?`next`:`first`);break;case`ArrowUp`:n.moveHighlight(n.highlightedItem.value?`prev`:`last`);break;case`Home`:!e.metaKey&&!e.ctrlKey&&n.moveHighlight(`first`);break;case`End`:!e.metaKey&&!e.ctrlKey&&n.moveHighlight(`last`);break;case`Escape`:c()}}function b(){if(n.disabled.value||n.readonly.value)return;let e=n.inputRef.value;e&&l(e)}function x(e){if(n.disabled.value||n.readonly.value)return;let t=e.currentTarget;if(!t.value.length)return;let r=t.getBoundingClientRect(),i=window.getComputedStyle(t),o=Number.parseFloat(i.paddingLeft||`0`),s=e.clientX-r.left-o,c=a(t.value,t)/t.value.length,l=Math.round(s/c),u=n.mentions.value.find(e=>l>=e.start&&l<e.end);u&&(e.preventDefault(),requestAnimationFrame(()=>{t.setSelectionRange(u.end,u.end)}))}function S(e){if(n.disabled.value||n.readonly.value)return;let t=e.currentTarget,r=e.clipboardData?.getData(`text`)??``,i=t.selectionStart??0,a=t.selectionEnd??i;if(r.indexOf(n.trigger.value)===-1)return;e.preventDefault();let o=r.split(n.trigger.value),s=o[0]??``;requestAnimationFrame(async()=>{n.isPasting.value=!0,n.setOpen(!0),await I();let e=n.getEnabledItems(),c=[],l=[...n.value.value],u=r.match(/\s+$/)?.[0]??``;for(let t=1;t<o.length;t++){let r=o[t];if(!r)continue;let a=r.split(/(\s+)/),d=``,f=``,p=``,m=!1;for(let t=a.length;t>0;t--){let n=a.slice(0,t).filter((e,t)=>t%2==0),r=n.join(` `).trim();if(!r||!e.find(e=>q(e.value)===q(r)))continue;d=r;let i=n.length*2-1,o=a[i],s=a[i+1];o&&/^\s+/.test(o)&&s?(f=o,p=a.slice(i+1).join(``)):p=a.slice(i).join(``),m=!0;break}let h=i+s.length;if(m){let r=e.find(e=>q(e.value)===q(d));if(r){let e=`${n.trigger.value}${r.label}`,i=t===o.length-1&&!p;s+=e+f+p+(i?u:``),l.push(r.value),c.push({value:r.value,label:r.label,start:h,end:h+e.length})}}else{let e=a[0]??``,r=a[1]??``;f=/^\s+/.test(r)?r:``,p=a.slice(2).join(``);let i=t===o.length-1;s+=`${n.trigger.value}${e}${f}${p}${i?u:``}`}}let d=t.value.slice(0,i)+s+t.value.slice(a);t.value=d,n.inputValue.value=d,c.length>0&&(n.value.value=l,n.setMentions(e=>[...e,...c]));let f=i+s.length;t.setSelectionRange(f,f),n.isPasting.value=!1,n.setOpen(!1)})}return A(()=>{n.inputRef.value=r.value}),T(()=>{n.inputRef.value===r.value&&(n.inputRef.value=null)}),(e,a)=>(E(),w(`div`,ae,[j(ie),(E(),f(g(i.value),k({id:v(n).inputId,ref_key:`inputRef`,ref:r},e.$attrs,{"data-slot":`mention-input`,role:`combobox`,autocomplete:`off`,"aria-expanded":v(n).open.value,"aria-controls":v(n).listId,"aria-labelledby":v(n).labelId,"aria-autocomplete":`list`,"aria-activedescendant":v(n).highlightedItem.value?.id,"aria-disabled":v(n).disabled.value,"aria-readonly":v(n).readonly.value,disabled:v(n).disabled.value,readonly:v(n).readonly.value,dir:v(n).dir.value,rows:t.as===`textarea`?t.rows:void 0,type:t.as===`input`?t.type:void 0,value:v(n).inputValue.value,class:v(M)(t.class),onBeforeinput:h,onInput:u,onClick:d,onCut:p,onFocus:m,onKeydown:_,onPaste:S,onPointerdown:x,onSelect:b}),null,16,[`id`,`aria-expanded`,`aria-controls`,`aria-labelledby`,`aria-activedescendant`,`aria-disabled`,`aria-readonly`,`disabled`,`readonly`,`dir`,`rows`,`type`,`value`,`class`]))]))}}),se=D({__name:`MentionItem`,props:{value:{},label:{},disabled:{type:Boolean,default:!1},class:{type:[Boolean,null,String,Object,Array]},asChild:{type:Boolean},as:{type:[String,Object,Function],default:`div`}},setup(e){let n=e,r=W(`MentionItem`),i=B(null),a=R(),o=y(()=>n.label??n.value),u=y(()=>n.disabled||r.disabled.value),d=y(()=>r.isItemVisible(n.value)),p=y(()=>r.highlightedId.value===a),m=y(()=>r.value.value.includes(n.value));O(()=>{if(!n.value)throw Error("`MentionItem` value cannot be an empty string");r.upsertItem({id:a,ref:i,value:n.value,label:o.value,disabled:u.value})}),T(()=>{r.removeItem(a)});function h(){if(u.value)return;let e=r.inputRef.value;if(!e)return;let t=e.selectionStart??0,i=e.value.lastIndexOf(r.trigger.value,t);i!==-1&&r.addMention(n.value,i)}function g(e){if(u.value)return;let t=e.target;t&&(t.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture(e.pointerId),e.button===0&&!e.ctrlKey&&e.preventDefault())}function _(){u.value||r.setHighlightedId(a)}return(r,y)=>(E(),f(v(s),{id:v(a),ref_key:`itemRef`,ref:i,"data-slot":`mention-item`,as:e.as,"as-child":e.asChild,role:`option`,"aria-selected":m.value,"data-selected":m.value?``:void 0,"data-highlighted":p.value?``:void 0,"data-disabled":u.value?``:void 0,class:c(v(M)(n.class)),style:N({display:d.value?void 0:`none`}),onClick:h,onPointerdown:g,onPointermove:_},{default:t(()=>[z(r.$slots,`default`,{},()=>[F(l(o.value),1)])]),_:3},8,[`id`,`as`,`as-child`,`aria-selected`,`data-selected`,`data-highlighted`,`data-disabled`,`class`,`style`]))}}),Q=D({__name:`MentionLabel`,props:{for:{},asChild:{type:Boolean},as:{type:[String,Object,Function]},class:{type:[Boolean,null,String,Object,Array]}},setup(e){let n=e,r=W(`MentionLabel`),o=i(n,`class`,`for`);return(e,i)=>(E(),f(v(a),k({id:v(r).labelId,"data-slot":`mention-label`,for:v(r).inputId},v(o),{class:v(M)(`flex items-center gap-2 text-sm leading-none font-medium select-none`,n.class)}),{default:t(()=>[z(e.$slots,`default`)]),_:3},16,[`id`,`for`,`class`]))}}),ce=D({__name:`MentionPortal`,props:{container:{}},setup(e){let t=e;return(e,n)=>(E(),f(b,{to:t.container??`body`},[z(e.$slots,`default`)],8,[`to`]))}}),le=[`name`,`value`,`disabled`,`readonly`,`required`],ue=D({__name:`MentionRoot`,props:{class:{type:[Boolean,null,String,Object,Array]},value:{},defaultValue:{},open:{type:Boolean},defaultOpen:{type:Boolean,default:!1},inputValue:{},trigger:{default:`@`},dir:{},disabled:{type:Boolean,default:!1},exactMatch:{type:Boolean,default:!1},loop:{type:Boolean,default:!1},modal:{type:Boolean,default:!1},readonly:{type:Boolean,default:!1},required:{type:Boolean,default:!1},name:{},onFilter:{}},emits:[`update:value`,`update:open`,`update:inputValue`],setup(e,{emit:i}){let a=e,l=i,p=r(`rootRef`),m=B(null),h=B(null),g=B(null),_=B(``),b=B(null),x=B([]),C=B([]),T=B(!1),D=o(a,`open`,l,{passive:!0,defaultValue:a.defaultOpen}),O=o(a,`value`,l,{passive:!0,defaultValue:a.defaultValue?[...a.defaultValue]:[]}),k=o(a,`inputValue`,l,{passive:!0,defaultValue:``}),A=n({observe:!0}),j=y(()=>a.dir??(A.value===`rtl`?`rtl`:`ltr`)),M=y(()=>a.disabled),N=y(()=>a.readonly),P=y(()=>a.loop),F=y(()=>a.modal),I=y(()=>a.trigger),V=R(),H=R(),W=R(),G=y(()=>new Set(ee(x.value,_.value,a.exactMatch,a.onFilter))),K=y(()=>x.value.filter(e=>G.value.has(e.value))),q=y(()=>K.value.filter(e=>!e.disabled)),J=y(()=>x.value.find(e=>e.id===b.value)??null);function Y(){D.value=!1,b.value=null,g.value=null,_.value=``}function X(e){e&&_.value&&K.value.length===0||(D.value=e,e?b.value=q.value[0]?.id??null:(b.value=null,g.value=null))}function Z(e){_.value=e}function ne(e){g.value=e}function re(e){b.value=e}function ie(e){let t=q.value;if(t.length===0){b.value=null;return}let n=t.findIndex(e=>e.id===b.value);if(e===`first`){b.value=t[0]?.id??null;return}if(e===`last`){b.value=t.at(-1)?.id??null;return}let r=e===`next`?0:t.length-1;if(n===-1){b.value=t[r]?.id??null;return}let i=n+(e===`next`?1:-1);i=P.value?(i+t.length)%t.length:Math.max(0,Math.min(t.length-1,i)),b.value=t[i]?.id??null}function ae(e){let t=x.value,n=t.findIndex(t=>t.id===e.id);if(n===-1){x.value=[...t,e];return}let r=t[n];r&&r.ref===e.ref&&r.value===e.value&&r.label===e.label&&r.disabled===e.disabled||(x.value=t.map((t,r)=>r===n?e:t))}function oe(e){x.value=x.value.filter(t=>t.id!==e)}function se(e){return G.value.has(e)}function Q(){return x.value.filter(e=>!e.disabled)}function ce(e){C.value=typeof e==`function`?e(C.value):e}function ue(e){C.value=te(C.value,e)}function de(e,t){let n=m.value;if(!n)return;let r=Q().find(t=>t.value===e);if(!r)return;let i=r.label??e,a=`${I.value}${i}`,o=n.value.slice(0,t),s=n.selectionStart??t,c=`${o}${a} ${n.value.slice(s)}`,l=a.length+1,u={value:e,label:i,start:t,end:t+a.length};C.value=[...C.value.map(e=>e.start>=s?{...e,start:e.start+l,end:e.end+l}:e),u],n.value=c,k.value=c,O.value=[...O.value,e];let d=t+a.length+1;n.setSelectionRange(d,d),n.focus(),Y()}return d(()=>D.value,e=>{e?b.value=q.value[0]?.id??null:(b.value=null,g.value=null)}),d(()=>[_.value,K.value.length],([e,t])=>{D.value&&e&&t===0&&Y()}),d(()=>q.value.map(e=>e.id).join(`,`),()=>{D.value&&(b.value&&q.value.some(e=>e.id===b.value)||(b.value=q.value[0]?.id??null))}),S(U,{open:D,value:O,inputValue:k,searchTerm:_,trigger:I,highlightedId:b,highlightedItem:J,mentions:C,visibleItems:K,visibleEnabledItems:q,dir:j,disabled:M,readonly:N,loop:P,modal:F,inputId:V,labelId:H,listId:W,rootRef:p,inputRef:m,listRef:h,virtualAnchor:g,isPasting:T,closeMenu:Y,setOpen:X,setSearchTerm:Z,setVirtualAnchor:ne,setHighlightedId:re,moveHighlight:ie,upsertItem:ae,removeItem:oe,isItemVisible:se,getEnabledItems:Q,addMention:de,setMentions:ce,removeMentions:ue}),(e,n)=>(E(),f(v(s),{ref_key:`rootRef`,ref:p,"data-slot":`mention-root`,as:`div`,class:c(a.class)},{default:t(()=>[z(e.$slots,`default`,{open:v(D),inputValue:v(k),value:v(O),searchTerm:_.value,visibleItems:K.value,highlightedItem:J.value}),(E(!0),w(u,null,L(v(O),(e,t)=>(E(),w(`input`,{key:`${e}-${t}`,type:`hidden`,name:a.name,value:e,disabled:M.value,readonly:N.value,required:a.required&&t===0},null,8,le))),128))]),_:3},8,[`class`]))}}),de={class:`truncate`},$=D({name:`BuiltInMention`,inheritAttrs:!1,__name:`index`,props:C({items:{},label:{},placeholder:{},rows:{default:4},inputAs:{default:`textarea`},class:{type:[Boolean,null,String,Object,Array]},labelClass:{type:[Boolean,null,String,Object,Array]},inputClass:{type:[Boolean,null,String,Object,Array]},contentClass:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]},trigger:{default:`@`},disabled:{type:Boolean,default:!1},readonly:{type:Boolean,default:!1},required:{type:Boolean,default:!1},name:{},exactMatch:{type:Boolean,default:!1},loop:{type:Boolean,default:!1},modal:{type:Boolean,default:!1},defaultOpen:{type:Boolean,default:!1}},{modelValue:{default:``},modelModifiers:{},value:{default:()=>[]},valueModifiers:{},open:{type:Boolean,default:!1},openModifiers:{}}),emits:[`update:modelValue`,`update:value`,`update:open`],setup(n){let r=n,i=_(n,`modelValue`),a=_(n,`value`),o=_(n,`open`);return(n,s)=>(E(),f(v(ue),k(n.$attrs,{"input-value":i.value,"onUpdate:inputValue":s[0]||=e=>i.value=e,value:a.value,"onUpdate:value":s[1]||=e=>a.value=e,open:o.value,"onUpdate:open":s[2]||=e=>o.value=e,trigger:r.trigger,disabled:r.disabled,readonly:r.readonly,required:r.required,name:r.name,"exact-match":r.exactMatch,loop:r.loop,modal:r.modal,"default-open":r.defaultOpen,class:v(M)(`grid gap-2`,r.class)}),{default:t(({highlightedItem:i})=>[n.$slots.label||r.label?(E(),f(v(Q),{key:0,class:c(v(M)(`text-foreground`,r.labelClass))},{default:t(()=>[z(n.$slots,`label`,{},()=>[F(l(r.label),1)])]),_:3},8,[`class`])):e(``,!0),j(v(oe),{as:r.inputAs,rows:r.rows,placeholder:r.placeholder,class:c(v(M)(`border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 min-h-24 w-full resize-y rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50`,r.inputAs===`input`?`min-h-9 resize-none py-1.5`:``,r.inputClass))},null,8,[`as`,`rows`,`placeholder`,`class`]),j(v(ce),null,{default:t(()=>[j(v(Z),{class:c(v(M)(`bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 z-2000 max-h-72 min-w-[12rem] overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md`,r.contentClass))},{default:t(()=>[(E(!0),w(u,null,L(r.items,e=>(E(),f(v(se),{key:e.value,value:e.value,label:e.label,disabled:e.disabled,class:c(v(M)(`relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none transition-colors focus:bg-accent focus:text-accent-foreground hover:bg-accent hover:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[selected]:font-medium data-[disabled]:pointer-events-none data-[disabled]:opacity-50`,r.itemClass))},{default:t(()=>[z(n.$slots,`item`,{item:e,selected:a.value.includes(e.value),highlighted:i?.value===e.value,disabled:!!e.disabled},()=>[x(`span`,de,l(e.label??e.value),1)])]),_:2},1032,[`value`,`label`,`disabled`,`class`]))),128))]),_:2},1032,[`class`])]),_:2},1024)]),_:3},16,[`input-value`,`value`,`open`,`trigger`,`disabled`,`readonly`,`required`,`name`,`exact-match`,`loop`,`modal`,`default-open`,`class`]))}}),fe={class:`space-y-4`},pe={class:`p-4 border rounded-lg border-dashed bg-muted/20 space-y-3`},me={class:`space-y-1`},he={class:`text-sm min-h-6`},ge={class:`space-y-2`},_e={class:`flex flex-wrap gap-2`},ve={key:0,class:`text-sm text-muted-foreground`},ye=D({__name:`_basic`,setup(t){let n=m(``),r=m([]),i=[{value:`linyue`,label:`林岳`},{value:`olivia`,label:`Olivia Chen`},{value:`jayden`,label:`Jayden Wu`},{value:`cici`,label:`Cici Xu`},{value:`mika`,label:`Mika Tan`,disabled:!0}],a=y(()=>i.filter(e=>r.value.includes(e.value)));return(t,o)=>(E(),w(`div`,fe,[j($,{modelValue:n.value,"onUpdate:modelValue":o[0]||=e=>n.value=e,value:r.value,"onUpdate:value":o[1]||=e=>r.value=e,label:`项目讨论`,placeholder:`输入 @ 选择协作者，例如 @lin`,items:i},null,8,[`modelValue`,`value`]),x(`div`,pe,[x(`div`,me,[o[2]||=x(`div`,{class:`text-xs text-muted-foreground tracking-wide uppercase`},` 当前输入 `,-1),x(`div`,he,l(n.value||`暂无内容`),1)]),x(`div`,ge,[o[3]||=x(`div`,{class:`text-xs text-muted-foreground tracking-wide uppercase`},` 命中的提及值 `,-1),x(`div`,_e,[(E(!0),w(u,null,L(a.value,e=>(E(),w(`span`,{key:e.value,class:`text-xs text-secondary-foreground px-2 py-0.5 rounded-full bg-secondary inline-flex items-center`},l(e.label)+` · `+l(e.value),1))),128)),a.value.length===0?(E(),w(`span`,ve,` 还没有选择任何成员 `)):e(``,!0)])])])]))}}),be=`<script setup lang="ts">
import { computed, ref } from 'vue'
// 组件实际使用时无需手动导入，框架会自动导入
import OcMention from '../index.vue'

const message = ref('')
const mentions = ref<string[]>([])

const people = [
  { value: 'linyue', label: '林岳' },
  { value: 'olivia', label: 'Olivia Chen' },
  { value: 'jayden', label: 'Jayden Wu' },
  { value: 'cici', label: 'Cici Xu' },
  { value: 'mika', label: 'Mika Tan', disabled: true },
]

const selectedPeople = computed(() => {
  return people.filter(item => mentions.value.includes(item.value))
})
<\/script>

<template>
  <div class="space-y-4">
    <OcMention
      v-model="message"
      v-model:value="mentions"
      label="项目讨论"
      placeholder="输入 @ 选择协作者，例如 @lin"
      :items="people"
    />
    <div class="p-4 border rounded-lg border-dashed bg-muted/20 space-y-3">
      <div class="space-y-1">
        <div class="text-xs text-muted-foreground tracking-wide uppercase">
          当前输入
        </div>
        <div class="text-sm min-h-6">
          {{ message || '暂无内容' }}
        </div>
      </div>
      <div class="space-y-2">
        <div class="text-xs text-muted-foreground tracking-wide uppercase">
          命中的提及值
        </div>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="item in selectedPeople"
            :key="item.value"
            class="text-xs text-secondary-foreground px-2 py-0.5 rounded-full bg-secondary inline-flex items-center"
          >
            {{ item.label }} · {{ item.value }}
          </span>
          <span
            v-if="selectedPeople.length === 0"
            class="text-sm text-muted-foreground"
          >
            还没有选择任何成员
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
`,xe={class:`space-y-4`},Se={class:`flex gap-3 w-full items-center`},Ce={class:`flex-1 min-w-0`},we={class:`text-sm font-medium truncate`},Te={class:`text-xs text-muted-foreground truncate`},Ee={key:0,class:`text-xs text-secondary-foreground px-2 py-0.5 rounded-full bg-secondary inline-flex items-center`},De=D({__name:`_custom-item`,setup(n){let r=m(``),i=m([]),a=[{value:`lucas`,label:`Lucas He`},{value:`nora`,label:`Nora Lin`},{value:`stella`,label:`Stella Yang`},{value:`harper`,label:`Harper Qiu`}],o={lucas:{email:`lucas.he@fantastic.dev`,role:`Frontend`},nora:{email:`nora.lin@fantastic.dev`,role:`Design`},stella:{email:`stella.yang@fantastic.dev`,role:`QA`},harper:{email:`harper.qiu@fantastic.dev`,role:`PM`}};function s(e){return e.split(/\s+/).slice(0,2).map(e=>e[0]?.toUpperCase()??``).join(``)}return(n,u)=>(E(),w(`div`,xe,[j($,{modelValue:r.value,"onUpdate:modelValue":u[0]||=e=>r.value=e,value:i.value,"onUpdate:value":u[1]||=e=>i.value=e,label:`Code Review`,placeholder:`在评论里 @ reviewer`,items:a},{item:t(({item:t,selected:n,highlighted:r})=>[x(`div`,Se,[x(`div`,{class:c([`text-[11px] font-semibold border rounded-full flex-center size-8 transition-colors`,r?`border-primary/40 bg-primary/12 text-primary`:`border-border bg-background text-foreground`])},l(s(t.label??t.value)),3),x(`div`,Ce,[x(`div`,we,l(t.label??t.value),1),x(`div`,Te,l(o[t.value]?.role)+` · `+l(o[t.value]?.email),1)]),n?(E(),w(`span`,Ee,` 已选 `)):e(``,!0)])]),_:1},8,[`modelValue`,`value`]),u[2]||=x(`div`,{class:`text-sm text-muted-foreground p-4 border rounded-lg bg-card`}," 自定义 `#item` 插槽后，可以保留基础键盘导航和插入逻辑，只重绘候选项外观。 ",-1)]))}}),Oe=`<script setup lang="ts">
import { ref } from 'vue'
// 组件实际使用时无需手动导入，框架会自动导入
import OcMention from '../index.vue'

const content = ref('')
const mentions = ref<string[]>([])

const reviewers = [
  { value: 'lucas', label: 'Lucas He' },
  { value: 'nora', label: 'Nora Lin' },
  { value: 'stella', label: 'Stella Yang' },
  { value: 'harper', label: 'Harper Qiu' },
]

const directory: Record<string, { email: string, role: string }> = {
  lucas: {
    email: 'lucas.he@fantastic.dev',
    role: 'Frontend',
  },
  nora: {
    email: 'nora.lin@fantastic.dev',
    role: 'Design',
  },
  stella: {
    email: 'stella.yang@fantastic.dev',
    role: 'QA',
  },
  harper: {
    email: 'harper.qiu@fantastic.dev',
    role: 'PM',
  },
}

function getInitials(label: string) {
  return label
    .split(/\\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('')
}
<\/script>

<template>
  <div class="space-y-4">
    <OcMention
      v-model="content"
      v-model:value="mentions"
      label="Code Review"
      placeholder="在评论里 @ reviewer"
      :items="reviewers"
    >
      <template #item="{ item, selected, highlighted }">
        <div class="flex gap-3 w-full items-center">
          <div
            class="text-[11px] font-semibold border rounded-full flex-center size-8 transition-colors"
            :class="highlighted ? 'border-primary/40 bg-primary/12 text-primary' : 'border-border bg-background text-foreground'"
          >
            {{ getInitials(item.label ?? item.value) }}
          </div>
          <div class="flex-1 min-w-0">
            <div class="text-sm font-medium truncate">
              {{ item.label ?? item.value }}
            </div>
            <div class="text-xs text-muted-foreground truncate">
              {{ directory[item.value]?.role }} · {{ directory[item.value]?.email }}
            </div>
          </div>
          <span
            v-if="selected"
            class="text-xs text-secondary-foreground px-2 py-0.5 rounded-full bg-secondary inline-flex items-center"
          >
            已选
          </span>
        </div>
      </template>
    </OcMention>
    <div class="text-sm text-muted-foreground p-4 border rounded-lg bg-card">
      自定义 \`#item\` 插槽后，可以保留基础键盘导航和插入逻辑，只重绘候选项外观。
    </div>
  </div>
</template>
`,ke={class:`space-y-4`},Ae={class:`flex flex-wrap gap-2`},je={key:0,class:`text-sm text-muted-foreground`},Me=[{title:`基础`,component:ye,componentRaw:be},{title:`自定义候选项`,component:De,componentRaw:Oe},{title:`单行输入与自定义触发词`,component:D({__name:`_single-line-trigger`,setup(t){let n=m(``),r=m([]),i=[{value:`FE-128`,label:`FE-128 登录页联调`},{value:`FE-204`,label:`FE-204 权限菜单重构`},{value:`OPS-32`,label:`OPS-32 发布流水线巡检`},{value:`UX-19`,label:`UX-19 暗色主题验收`}];return(t,a)=>(E(),w(`div`,ke,[j($,{modelValue:n.value,"onUpdate:modelValue":a[0]||=e=>n.value=e,value:r.value,"onUpdate:value":a[1]||=e=>r.value=e,"input-as":`input`,trigger:`#`,label:`更新标题`,placeholder:`输入 # 关联任务，例如 #FE`,items:i},null,8,[`modelValue`,`value`]),x(`div`,Ae,[(E(!0),w(u,null,L(r.value,e=>(E(),w(`span`,{key:e,class:`text-xs text-foreground px-2 py-0.5 border rounded-full bg-background inline-flex items-center`},l(e),1))),128)),r.value.length===0?(E(),w(`span`,je,` 尚未关联任务 `)):e(``,!0)])]))}}),componentRaw:`<script setup lang="ts">
import { ref } from 'vue'
// 组件实际使用时无需手动导入，框架会自动导入
import OcMention from '../index.vue'

const subject = ref('')
const linkedIssues = ref<string[]>([])

const issues = [
  { value: 'FE-128', label: 'FE-128 登录页联调' },
  { value: 'FE-204', label: 'FE-204 权限菜单重构' },
  { value: 'OPS-32', label: 'OPS-32 发布流水线巡检' },
  { value: 'UX-19', label: 'UX-19 暗色主题验收' },
]
<\/script>

<template>
  <div class="space-y-4">
    <OcMention
      v-model="subject"
      v-model:value="linkedIssues"
      input-as="input"
      trigger="#"
      label="更新标题"
      placeholder="输入 # 关联任务，例如 #FE"
      :items="issues"
    />
    <div class="flex flex-wrap gap-2">
      <span
        v-for="issue in linkedIssues"
        :key="issue"
        class="text-xs text-foreground px-2 py-0.5 border rounded-full bg-background inline-flex items-center"
      >
        {{ issue }}
      </span>
      <span
        v-if="linkedIssues.length === 0"
        class="text-sm text-muted-foreground"
      >
        尚未关联任务
      </span>
    </div>
  </div>
</template>
`}],Ne=D({__name:`mention`,setup(e){H({title:`menu.componentPro.mention`});let{t:n}=h();return(e,r)=>{let i=V,a=p;return E(),w(`div`,null,[j(i,{title:v(n)(`menu.componentPro.mention`),description:`OcMention`},null,8,[`title`]),(E(!0),w(u,null,L(v(Me),e=>(E(),f(a,{key:e.title,code:e.componentRaw,title:e.title},{default:t(()=>[(E(),f(g(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{Ne as default};