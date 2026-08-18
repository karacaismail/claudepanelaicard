import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r}from"./ui-B6_743wG.js";var i,a,o,s,c;function l(){return(l=e((()=>{n(),i=t(),a={title:`00 Foundations/Data Visualization`,parameters:{layout:`padded`}},o=[{label:`success`,value:80,token:`--ea-semantic-color-status-success`},{label:`info`,value:55,token:`--ea-semantic-color-status-info`},{label:`warning`,value:35,token:`--ea-semantic-color-status-warning`},{label:`error`,value:20,token:`--ea-semantic-color-status-error`}],s={render:()=>(0,i.jsx)(r,{title:`Data Visualization`,description:`ChartBlock (MK-20): the container card follows the A-F overlay; the chart palette draws only from semantic status colours, never a bespoke chart palette. Typography stays Roboto/1rem; loading uses skeleton, not a spinner-only state.`,children:(0,i.jsx)(`div`,{style:{border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-lg)`,padding:`var(--ea-primitive-space-5)`,backgroundColor:`var(--ea-semantic-color-surface-raised)`},children:(0,i.jsx)(`div`,{className:`ea-stack ea-stack--tight`,children:o.map(e=>(0,i.jsxs)(`div`,{className:`ea-inline`,children:[(0,i.jsx)(`span`,{style:{inlineSize:`5rem`,fontSize:`0.875rem`,textTransform:`capitalize`},children:e.label}),(0,i.jsx)(`div`,{className:`ea-tabular-nums`,style:{inlineSize:`${e.value}%`,blockSize:`1rem`,backgroundColor:`var(${e.token})`,borderRadius:`2px`}}),(0,i.jsxs)(`span`,{className:`ea-tabular-nums`,style:{fontSize:`0.875rem`},children:[e.value,`%`]})]},e.label))})})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Data Visualization" description="ChartBlock (MK-20): the container card follows the A-F overlay; the chart palette draws only from semantic status colours, never a bespoke chart palette. Typography stays Roboto/1rem; loading uses skeleton, not a spinner-only state.">
      <div style={{
      border: '1px solid var(--ea-semantic-color-border-default)',
      borderRadius: 'var(--ea-primitive-radius-lg)',
      padding: 'var(--ea-primitive-space-5)',
      backgroundColor: 'var(--ea-semantic-color-surface-raised)'
    }}>
        <div className="ea-stack ea-stack--tight">
          {bars.map(bar => <div key={bar.label} className="ea-inline">
              <span style={{
            inlineSize: '5rem',
            fontSize: '0.875rem',
            textTransform: 'capitalize'
          }}>{bar.label}</span>
              <div className="ea-tabular-nums" style={{
            inlineSize: \`\${bar.value}%\`,
            blockSize: '1rem',
            backgroundColor: \`var(\${bar.token})\`,
            borderRadius: '2px'
          }} />
              <span className="ea-tabular-nums" style={{
            fontSize: '0.875rem'
          }}>{bar.value}%</span>
            </div>)}
        </div>
      </div>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`ChartBlockPalette`]})))()}l();export{s as ChartBlockPalette,c as __namedExportsOrder,a as default};