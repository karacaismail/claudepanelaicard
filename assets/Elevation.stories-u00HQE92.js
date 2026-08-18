import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r}from"./ui-B6_743wG.js";import{f as i,i as a,n as o}from"./tokenDocs-BMPTUa_u.js";var s,c,l,u;function d(){return(d=e((()=>{n(),o(),s=t(),c={title:`00 Foundations/Elevation`,parameters:{layout:`padded`}},l={render:()=>(0,s.jsxs)(r,{title:`Elevation`,description:`none/raised/overlay — three steps only (legacy Shadow XS-XP MERGE+RETIRE). Z-index is a role table, never a raw number in component code.`,children:[(0,s.jsx)(`div`,{className:`ea-cluster`,children:a.map(e=>(0,s.jsx)(`div`,{className:`ea-stack ea-stack--tight`,style:{inlineSize:`10rem`,blockSize:`6rem`,display:`flex`,alignItems:`center`,justifyContent:`center`,backgroundColor:`var(--ea-semantic-color-surface-raised)`,borderRadius:`var(--ea-primitive-radius-md)`,boxShadow:e.value===`0px 0px 0px 0px #00000000`?`none`:e.value},children:(0,s.jsx)(`code`,{style:{fontSize:`0.75rem`},children:e.name.split(`.`).pop()})},e.name))}),(0,s.jsx)(`div`,{className:`ea-scroll-area ea-no-overflow-guard`,children:(0,s.jsxs)(`table`,{style:{inlineSize:`100%`,fontSize:`1rem`,borderCollapse:`collapse`},children:[(0,s.jsx)(`thead`,{children:(0,s.jsxs)(`tr`,{children:[(0,s.jsx)(`th`,{style:{textAlign:`start`,padding:`var(--ea-primitive-space-2)`,borderBlockEnd:`2px solid var(--ea-semantic-color-border-default)`},children:`Role`}),(0,s.jsx)(`th`,{style:{textAlign:`start`,padding:`var(--ea-primitive-space-2)`,borderBlockEnd:`2px solid var(--ea-semantic-color-border-default)`},children:`z-index`})]})}),(0,s.jsx)(`tbody`,{children:i.map(e=>(0,s.jsxs)(`tr`,{children:[(0,s.jsx)(`td`,{style:{padding:`var(--ea-primitive-space-2)`,borderBlockEnd:`1px solid var(--ea-semantic-color-border-default)`},children:e.name.split(`.`).pop()}),(0,s.jsx)(`td`,{className:`ea-tabular-nums`,style:{padding:`var(--ea-primitive-space-2)`,borderBlockEnd:`1px solid var(--ea-semantic-color-border-default)`},children:e.value})]},e.name))})]})})]})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Elevation" description="none/raised/overlay — three steps only (legacy Shadow XS-XP MERGE+RETIRE). Z-index is a role table, never a raw number in component code.">
      <div className="ea-cluster">
        {primitiveElevation.map(t => <div key={t.name} className="ea-stack ea-stack--tight" style={{
        inlineSize: '10rem',
        blockSize: '6rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--ea-semantic-color-surface-raised)',
        borderRadius: 'var(--ea-primitive-radius-md)',
        boxShadow: t.value === '0px 0px 0px 0px #00000000' ? 'none' : t.value
      }}>
            <code style={{
          fontSize: '0.75rem'
        }}>{t.name.split('.').pop()}</code>
          </div>)}
      </div>
      <div className="ea-scroll-area ea-no-overflow-guard">
        <table style={{
        inlineSize: '100%',
        fontSize: '1rem',
        borderCollapse: 'collapse'
      }}>
          <thead>
            <tr>
              <th style={{
              textAlign: 'start',
              padding: 'var(--ea-primitive-space-2)',
              borderBlockEnd: '2px solid var(--ea-semantic-color-border-default)'
            }}>Role</th>
              <th style={{
              textAlign: 'start',
              padding: 'var(--ea-primitive-space-2)',
              borderBlockEnd: '2px solid var(--ea-semantic-color-border-default)'
            }}>z-index</th>
            </tr>
          </thead>
          <tbody>
            {zIndexTokens.map(t => <tr key={t.name}>
                <td style={{
              padding: 'var(--ea-primitive-space-2)',
              borderBlockEnd: '1px solid var(--ea-semantic-color-border-default)'
            }}>{t.name.split('.').pop()}</td>
                <td className="ea-tabular-nums" style={{
              padding: 'var(--ea-primitive-space-2)',
              borderBlockEnd: '1px solid var(--ea-semantic-color-border-default)'
            }}>{t.value}</td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </Panel>
}`,...l.parameters?.docs?.source}}},u=[`Scale`]})))()}d();export{l as Scale,u as __namedExportsOrder,c as default};