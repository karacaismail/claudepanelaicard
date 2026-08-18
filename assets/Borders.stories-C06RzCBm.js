import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r}from"./ui-B6_743wG.js";import{d as i,n as a}from"./tokenDocs-BMPTUa_u.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),a(),o=t(),s={title:`00 Foundations/Borders`,parameters:{layout:`padded`}},c=i(`primitive`).filter(e=>e.path[1]===`border-width`),l={render:()=>(0,o.jsx)(r,{title:`Borders`,description:`border/width: 0/1/2. 1 is the default separation grammar; 2 is reserved for focus/status stripes (legacy Border 1-6 SPLIT+RETIRE).`,children:(0,o.jsx)(`div`,{className:`ea-cluster`,children:c.map(e=>(0,o.jsxs)(`div`,{className:`ea-stack ea-stack--tight`,style:{inlineSize:`10rem`,padding:`var(--ea-primitive-space-4)`,border:`${e.value} solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-md)`},children:[(0,o.jsx)(`code`,{style:{fontSize:`0.75rem`},children:e.name}),(0,o.jsx)(`span`,{className:`ea-tabular-nums`,style:{fontSize:`0.75rem`},children:e.value})]},e.name))})})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Borders" description="border/width: 0/1/2. 1 is the default separation grammar; 2 is reserved for focus/status stripes (legacy Border 1-6 SPLIT+RETIRE).">
      <div className="ea-cluster">
        {borderWidths.map(t => <div key={t.name} className="ea-stack ea-stack--tight" style={{
        inlineSize: '10rem',
        padding: 'var(--ea-primitive-space-4)',
        border: \`\${t.value} solid var(--ea-semantic-color-border-default)\`,
        borderRadius: 'var(--ea-primitive-radius-md)'
      }}>
            <code style={{
          fontSize: '0.75rem'
        }}>{t.name}</code>
            <span className="ea-tabular-nums" style={{
          fontSize: '0.75rem'
        }}>{t.value}</span>
          </div>)}
      </div>
    </Panel>
}`,...l.parameters?.docs?.source}}},u=[`Widths`]})))()}d();export{l as Widths,u as __namedExportsOrder,s as default};