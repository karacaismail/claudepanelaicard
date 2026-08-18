import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`01 Layout Lab/Scroll & Overflow`,parameters:{layout:`padded`}},s={render:()=>(0,a.jsx)(r,{title:`Scroll & Overflow`,description:`Wide content (a table, a long row) scrolls INSIDE a bounded region (.ea-scroll-area--x) instead of forcing the page to overflow horizontally.`,children:(0,a.jsx)(i,{label:`.ea-scroll-area--x`,children:(0,a.jsx)(`div`,{className:`ea-scroll-area--x ea-no-overflow-guard`,role:`region`,"aria-label":`Horizontally scrollable table`,tabIndex:0,style:{maxInlineSize:`18rem`,border:`1px solid var(--ea-semantic-color-border-default)`},children:(0,a.jsx)(`table`,{style:{borderCollapse:`collapse`},children:(0,a.jsx)(`tbody`,{children:(0,a.jsx)(`tr`,{children:Array.from({length:10},(e,t)=>(0,a.jsxs)(`td`,{style:{padding:`var(--ea-primitive-space-3)`,border:`1px solid var(--ea-semantic-color-border-default)`,whiteSpace:`nowrap`},children:[`Column `,t+1]},t))})})})})})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Scroll & Overflow" description="Wide content (a table, a long row) scrolls INSIDE a bounded region (.ea-scroll-area--x) instead of forcing the page to overflow horizontally.">
      <DemoFrame label=".ea-scroll-area--x">
        <div className="ea-scroll-area--x ea-no-overflow-guard" role="region" aria-label="Horizontally scrollable table" tabIndex={0} style={{
        maxInlineSize: '18rem',
        border: '1px solid var(--ea-semantic-color-border-default)'
      }}>
          <table style={{
          borderCollapse: 'collapse'
        }}>
            <tbody>
              <tr>
                {Array.from({
                length: 10
              }, (_, i) => <td key={i} style={{
                padding: 'var(--ea-primitive-space-3)',
                border: '1px solid var(--ea-semantic-color-border-default)',
                whiteSpace: 'nowrap'
              }}>
                    Column {i + 1}
                  </td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </DemoFrame>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`ControlledHorizontalScroll`]})))()}l();export{s as ControlledHorizontalScroll,c as __namedExportsOrder,o as default};