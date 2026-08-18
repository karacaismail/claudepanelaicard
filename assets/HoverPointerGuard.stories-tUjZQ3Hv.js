import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`02 State & A11y Lab/Hover Pointer Guard`,parameters:{layout:`padded`}},s={render:()=>(0,a.jsx)(r,{title:`Hover Pointer Guard`,description:`Hover feedback only applies under @media (hover: hover) and (pointer: fine) — a touch tap never produces sticky hover. Hover the button with a mouse to see the border darken + 4% tint; touch emulation shows no hover state.`,children:(0,a.jsx)(i,{label:`Hover only on fine-pointer devices`,children:(0,a.jsx)(`button`,{type:`button`,style:{minBlockSize:`44px`,minInlineSize:`44px`,border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-md)`,padding:`var(--ea-primitive-space-2) var(--ea-primitive-space-4)`},children:`Hover me (mouse only)`})})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Hover Pointer Guard" description="Hover feedback only applies under @media (hover: hover) and (pointer: fine) — a touch tap never produces sticky hover. Hover the button with a mouse to see the border darken + 4% tint; touch emulation shows no hover state.">
      <DemoFrame label="Hover only on fine-pointer devices">
        <button type="button" style={{
        minBlockSize: '44px',
        minInlineSize: '44px',
        border: '1px solid var(--ea-semantic-color-border-default)',
        borderRadius: 'var(--ea-primitive-radius-md)',
        padding: 'var(--ea-primitive-space-2) var(--ea-primitive-space-4)'
      }}>
          Hover me (mouse only)
        </button>
      </DemoFrame>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`HoverPointerGuard`]})))()}l();export{s as HoverPointerGuard,c as __namedExportsOrder,o as default};