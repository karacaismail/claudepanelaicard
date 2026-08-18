import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r}from"./ui-B6_743wG.js";var i,a,o,s,c;function l(){return(l=e((()=>{n(),i=t(),a={title:`01 Layout Lab/Viewport Contract`,parameters:{layout:`padded`}},o=[320,480,768,1024,1440],s={render:()=>(0,i.jsx)(r,{title:`Viewport Contract`,description:`320 is the baseline/default; 480/768/1024/1440 are the responsive bands. Switch the toolbar Viewport control to preview each band on this canvas.`,children:(0,i.jsx)(`div`,{className:`ea-stack ea-stack--tight`,children:o.map(e=>(0,i.jsxs)(`div`,{className:`ea-inline`,children:[(0,i.jsxs)(`span`,{className:`ea-tabular-nums`,style:{inlineSize:`4rem`},children:[e,`px`]}),(0,i.jsx)(`div`,{style:{blockSize:`0.75rem`,inlineSize:`${e/1440*100}%`,backgroundColor:e===320?`var(--ea-semantic-color-action-primary)`:`var(--ea-semantic-color-border-default)`,borderRadius:`2px`}})]},e))})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Viewport Contract" description="320 is the baseline/default; 480/768/1024/1440 are the responsive bands. Switch the toolbar Viewport control to preview each band on this canvas.">
      <div className="ea-stack ea-stack--tight">
        {bands.map(band => <div key={band} className="ea-inline">
            <span className="ea-tabular-nums" style={{
          inlineSize: '4rem'
        }}>{band}px</span>
            <div style={{
          blockSize: '0.75rem',
          inlineSize: \`\${band / 1440 * 100}%\`,
          backgroundColor: band === 320 ? 'var(--ea-semantic-color-action-primary)' : 'var(--ea-semantic-color-border-default)',
          borderRadius: '2px'
        }} />
          </div>)}
      </div>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`Bands`]})))()}l();export{s as Bands,c as __namedExportsOrder,a as default};