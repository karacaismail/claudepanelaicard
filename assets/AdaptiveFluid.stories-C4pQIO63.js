import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`01 Layout Lab/Adaptive Fluid`,parameters:{layout:`padded`}},s={render:()=>(0,a.jsx)(r,{title:`Adaptive Fluid`,description:`Spacing and container width scale continuously with clamp() between the 320px baseline and the 1440px desktop band — no hard breakpoint jump. Resize the viewport to see the padding and max-width breathe.`,children:(0,a.jsx)(i,{label:`.ea-fluid-container.ea-fluid-space`,children:(0,a.jsx)(`div`,{className:`ea-fluid-container ea-fluid-space`,style:{border:`1px dashed var(--ea-semantic-color-border-default)`},children:(0,a.jsx)(`div`,{style:{backgroundColor:`var(--ea-semantic-color-surface-raised)`,padding:`var(--ea-primitive-space-3)`},children:`fluid-space padding-block uses clamp(1rem, 0.6rem + 1.4vw, 2rem); fluid-container max-width uses clamp(20rem, 88vw, 80rem).`})})})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Adaptive Fluid" description="Spacing and container width scale continuously with clamp() between the 320px baseline and the 1440px desktop band — no hard breakpoint jump. Resize the viewport to see the padding and max-width breathe.">
      <DemoFrame label=".ea-fluid-container.ea-fluid-space">
        <div className="ea-fluid-container ea-fluid-space" style={{
        border: '1px dashed var(--ea-semantic-color-border-default)'
      }}>
          <div style={{
          backgroundColor: 'var(--ea-semantic-color-surface-raised)',
          padding: 'var(--ea-primitive-space-3)'
        }}>
            fluid-space padding-block uses clamp(1rem, 0.6rem + 1.4vw, 2rem); fluid-container max-width uses clamp(20rem, 88vw, 80rem).
          </div>
        </div>
      </DemoFrame>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`ClampSpacing`]})))()}l();export{s as ClampSpacing,c as __namedExportsOrder,o as default};