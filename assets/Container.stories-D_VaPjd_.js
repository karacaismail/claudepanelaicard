import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,t as r}from"./ui-B6_743wG.js";var i,a,o,s,c;function l(){return(l=e((()=>{n(),i=t(),a={title:`01 Layout Lab/Container`,parameters:{layout:`padded`}},o=[`narrow`,`standard`,`wide`,`full`],s={render:()=>(0,i.jsx)(`div`,{className:`ea-stack`,children:o.map(e=>(0,i.jsx)(r,{label:`.ea-container--${e}`,children:(0,i.jsxs)(`div`,{className:`ea-container ea-container--${e}`,style:{border:`1px dashed var(--ea-semantic-color-border-default)`},children:[`Container content clamps at the `,e,` max-width; never exceeds the 320px baseline padding at the mobile band.`]})},e))})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="ea-stack">
      {sizes.map(size => <DemoFrame key={size} label={\`.ea-container--\${size}\`}>
          <div className={\`ea-container ea-container--\${size}\`} style={{
        border: '1px dashed var(--ea-semantic-color-border-default)'
      }}>
            Container content clamps at the {size} max-width; never exceeds the 320px baseline padding at the mobile band.
          </div>
        </DemoFrame>)}
    </div>
}`,...s.parameters?.docs?.source}}},c=[`MaxWidths`]})))()}l();export{s as MaxWidths,c as __namedExportsOrder,a as default};