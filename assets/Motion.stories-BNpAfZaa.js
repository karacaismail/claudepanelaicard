import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{d as n}from"./iframe-Dqgny6GQ.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{a as i,r as a,t as o}from"./ui-B6_743wG.js";import{a as s,n as c}from"./tokenDocs-BMPTUa_u.js";function l(){let[e,t]=u.useState(!1),n=s.find(e=>e.name.endsWith(`duration.fast`))?.value??`120ms`,r=s.find(e=>e.name.endsWith(`duration.slow`))?.value??`240ms`;return(0,d.jsx)(o,{label:`Only functional motion, ${n}-${r} band, ease-out. No hover scale/translate.`,children:(0,d.jsxs)(`button`,{type:`button`,onClick:()=>t(e=>!e),style:{minBlockSize:`44px`,minInlineSize:`44px`,border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-md)`,backgroundColor:e?`var(--ea-semantic-color-action-primary)`:`var(--ea-semantic-color-surface-raised)`,color:e?`var(--ea-semantic-color-text-on-primary)`:`inherit`,transition:`background-color ${n} var(--ea-primitive-motion-easing-standard)`,padding:`var(--ea-primitive-space-3) var(--ea-primitive-space-4)`},children:[`Toggle state transition (`,e?`on`:`off`,`)`]})})}var u,d,f,p,m;function h(){return(h=t((()=>{u=e(n(),1),i(),c(),d=r(),f={title:`00 Foundations/Motion`,parameters:{layout:`padded`}},p={render:()=>(0,d.jsxs)(a,{title:`Motion`,description:`120-240ms, ease-out, functional only. prefers-reduced-motion collapses every transition to ~0ms — see 02 State & A11y Lab: Reduced Motion.`,children:[(0,d.jsx)(l,{}),(0,d.jsx)(`ul`,{style:{paddingInlineStart:`var(--ea-primitive-space-5)`,listStyle:`disc`},children:s.map(e=>(0,d.jsxs)(`li`,{className:`ea-tabular-nums`,style:{fontSize:`0.9rem`},children:[(0,d.jsx)(`code`,{children:e.name}),`: `,e.value]},e.name))})]})},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Motion" description="120-240ms, ease-out, functional only. prefers-reduced-motion collapses every transition to ~0ms — see 02 State & A11y Lab: Reduced Motion.">
      <MotionDemo />
      <ul style={{
      paddingInlineStart: 'var(--ea-primitive-space-5)',
      listStyle: 'disc'
    }}>
        {primitiveMotion.map(t => <li key={t.name} className="ea-tabular-nums" style={{
        fontSize: '0.9rem'
      }}>
            <code>{t.name}</code>: {t.value}
          </li>)}
      </ul>
    </Panel>
}`,...p.parameters?.docs?.source}}},m=[`Timing`]})))()}h();export{p as Timing,m as __namedExportsOrder,f as default};