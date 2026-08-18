import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r}from"./ui-B6_743wG.js";import{c as i,n as a}from"./tokenDocs-BMPTUa_u.js";var o,s,c,l;function u(){return(u=e((()=>{n(),a(),o=t(),s={title:`00 Foundations/Spacing`,parameters:{layout:`padded`}},c={render:()=>(0,o.jsx)(r,{title:`Spacing`,description:`space/1..7 = 4/8/12/16/24/32/48px is the default control/layout scale. space/8=64 and space/9=96 are R3 section-only extensions — never a default control padding.`,children:(0,o.jsx)(`div`,{className:`ea-stack ea-stack--tight`,children:i.map(e=>(0,o.jsxs)(`div`,{className:`ea-inline`,children:[(0,o.jsx)(`code`,{style:{inlineSize:`14rem`,fontSize:`0.8125rem`},children:e.name}),(0,o.jsx)(`div`,{style:{blockSize:`1rem`,inlineSize:e.value,backgroundColor:`var(--ea-semantic-color-action-primary)`,borderRadius:`2px`}}),(0,o.jsx)(`span`,{className:`ea-tabular-nums`,style:{fontSize:`0.8125rem`},children:e.value})]},e.name))})})},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Spacing" description="space/1..7 = 4/8/12/16/24/32/48px is the default control/layout scale. space/8=64 and space/9=96 are R3 section-only extensions — never a default control padding.">
      <div className="ea-stack ea-stack--tight">
        {primitiveSpacing.map(t => <div key={t.name} className="ea-inline">
            <code style={{
          inlineSize: '14rem',
          fontSize: '0.8125rem'
        }}>{t.name}</code>
            <div style={{
          blockSize: '1rem',
          inlineSize: t.value,
          backgroundColor: 'var(--ea-semantic-color-action-primary)',
          borderRadius: '2px'
        }} />
            <span className="ea-tabular-nums" style={{
          fontSize: '0.8125rem'
        }}>{t.value}</span>
          </div>)}
      </div>
    </Panel>
}`,...c.parameters?.docs?.source}}},l=[`Scale`]})))()}u();export{c as Scale,l as __namedExportsOrder,s as default};