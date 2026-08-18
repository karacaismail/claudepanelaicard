import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";import{n as a,s as o,t as s}from"./tokenDocs-BMPTUa_u.js";var c,l,u,d,f;function p(){return(p=e((()=>{n(),a(),c=t(),l={title:`00 Foundations/Size & Density`,parameters:{layout:`padded`}},u=[`comfortable`,`standard`,`compact`],d={render:()=>(0,c.jsx)(r,{title:`Size & Density`,description:`Three row-height modes (52/44/36px), applied via padding — never by shrinking the 1rem font floor. Every density keeps a >=44px hit area, even 36px compact rows.`,children:(0,c.jsxs)(`div`,{className:`ea-stack`,children:[u.map(e=>{let t=s(e).find(e=>e.path[1]===`row-height`)?.value??``;return(0,c.jsx)(i,{label:`${e} — row-height ${t}`,children:(0,c.jsx)(`div`,{"data-density":e,style:{blockSize:`var(--ea-density-row-height)`,display:`flex`,alignItems:`center`,paddingInline:`var(--ea-density-padding-inline)`,border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-sm)`,fontSize:`1rem`},children:`Row content stays 1rem regardless of density`})},e)}),(0,c.jsx)(i,{label:`Avatar engineering scale (primitive.size.avatar-*)`,children:(0,c.jsx)(`div`,{className:`ea-cluster`,children:o.filter(e=>e.path[1]===`avatar`).map(e=>(0,c.jsxs)(`div`,{className:`ea-stack ea-stack--tight`,style:{alignItems:`center`},children:[(0,c.jsx)(`div`,{style:{inlineSize:e.value,blockSize:e.value,borderRadius:`9999px`,backgroundColor:`var(--ea-semantic-color-border-default)`}}),(0,c.jsx)(`span`,{style:{fontSize:`0.75rem`},children:e.value})]},e.name))})})]})})},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Size & Density" description="Three row-height modes (52/44/36px), applied via padding — never by shrinking the 1rem font floor. Every density keeps a >=44px hit area, even 36px compact rows.">
      <div className="ea-stack">
        {modes.map(mode => {
        const tokens = densityFor(mode);
        const rowHeight = tokens.find(t => t.path[1] === 'row-height')?.value ?? '';
        return <DemoFrame key={mode} label={\`\${mode} — row-height \${rowHeight}\`}>
              <div data-density={mode} style={{
            blockSize: 'var(--ea-density-row-height)',
            display: 'flex',
            alignItems: 'center',
            paddingInline: 'var(--ea-density-padding-inline)',
            border: '1px solid var(--ea-semantic-color-border-default)',
            borderRadius: 'var(--ea-primitive-radius-sm)',
            fontSize: '1rem'
          }}>
                Row content stays 1rem regardless of density
              </div>
            </DemoFrame>;
      })}
        <DemoFrame label="Avatar engineering scale (primitive.size.avatar-*)">
          <div className="ea-cluster">
            {primitiveSizes.filter(t => t.path[1] === 'avatar').map(t => <div key={t.name} className="ea-stack ea-stack--tight" style={{
            alignItems: 'center'
          }}>
                  <div style={{
              inlineSize: t.value,
              blockSize: t.value,
              borderRadius: '9999px',
              backgroundColor: 'var(--ea-semantic-color-border-default)'
            }} />
                  <span style={{
              fontSize: '0.75rem'
            }}>{t.value}</span>
                </div>)}
          </div>
        </DemoFrame>
      </div>
    </Panel>
}`,...d.parameters?.docs?.source}}},f=[`DensityRows`]})))()}p();export{d as DensityRows,f as __namedExportsOrder,l as default};