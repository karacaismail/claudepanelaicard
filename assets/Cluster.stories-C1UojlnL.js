import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c,l;function u(){return(u=e((()=>{n(),a=t(),o={title:`01 Layout Lab/Cluster`,parameters:{layout:`padded`}},s=[`Draft`,`Review`,`Approved`,`Blocked`,`Archived`],c={render:()=>(0,a.jsx)(r,{title:`Cluster`,description:`Wrapping group of same-affinity items (tags/badges/filter chips); wraps to multiple lines rather than overflowing.`,children:(0,a.jsx)(i,{label:`.ea-cluster`,style:{maxInlineSize:`16rem`},children:(0,a.jsx)(`div`,{className:`ea-cluster`,children:s.map(e=>(0,a.jsx)(`span`,{style:{border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`9999px`,padding:`var(--ea-primitive-space-1) var(--ea-primitive-space-3)`,fontSize:`0.8125rem`},children:e},e))})})})},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Cluster" description="Wrapping group of same-affinity items (tags/badges/filter chips); wraps to multiple lines rather than overflowing.">
      <DemoFrame label=".ea-cluster" style={{
      maxInlineSize: '16rem'
    }}>
        <div className="ea-cluster">
          {tags.map(tag => <span key={tag} style={{
          border: '1px solid var(--ea-semantic-color-border-default)',
          borderRadius: '9999px',
          padding: 'var(--ea-primitive-space-1) var(--ea-primitive-space-3)',
          fontSize: '0.8125rem'
        }}>
              {tag}
            </span>)}
        </div>
      </DemoFrame>
    </Panel>
}`,...c.parameters?.docs?.source}}},l=[`WrappingTags`]})))()}u();export{c as WrappingTags,l as __namedExportsOrder,o as default};