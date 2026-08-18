import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`01 Layout Lab/Sticky Region`,parameters:{layout:`padded`}},s={render:()=>(0,a.jsx)(r,{title:`Sticky Region`,description:`Scroll the frame below — the header stays pinned at inset-block-start using the z-index sticky role token.`,children:(0,a.jsx)(i,{label:`.ea-sticky-region`,children:(0,a.jsxs)(`div`,{className:`ea-scroll-area`,role:`region`,"aria-label":`Scrollable row list with sticky header`,tabIndex:0,style:{blockSize:`10rem`,border:`1px solid var(--ea-semantic-color-border-default)`},children:[(0,a.jsx)(`div`,{className:`ea-sticky-region`,style:{padding:`var(--ea-primitive-space-2)`,borderBlockEnd:`1px solid var(--ea-semantic-color-border-default)`},children:`Sticky header`}),Array.from({length:20},(e,t)=>(0,a.jsxs)(`div`,{style:{padding:`var(--ea-primitive-space-2)`},children:[`Row `,t+1]},t))]})})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Sticky Region" description="Scroll the frame below — the header stays pinned at inset-block-start using the z-index sticky role token.">
      <DemoFrame label=".ea-sticky-region">
        <div className="ea-scroll-area" role="region" aria-label="Scrollable row list with sticky header" tabIndex={0} style={{
        blockSize: '10rem',
        border: '1px solid var(--ea-semantic-color-border-default)'
      }}>
          <div className="ea-sticky-region" style={{
          padding: 'var(--ea-primitive-space-2)',
          borderBlockEnd: '1px solid var(--ea-semantic-color-border-default)'
        }}>
            Sticky header
          </div>
          {Array.from({
          length: 20
        }, (_, i) => <div key={i} style={{
          padding: 'var(--ea-primitive-space-2)'
        }}>
              Row {i + 1}
            </div>)}
        </div>
      </DemoFrame>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`StickyHeader`]})))()}l();export{s as StickyHeader,c as __namedExportsOrder,o as default};