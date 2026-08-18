import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,i as r,r as i}from"./ui-B6_743wG.js";import{l as a,n as o,u as s}from"./tokenDocs-BMPTUa_u.js";var c,l,u,d,f;function p(){return(p=e((()=>{n(),o(),c=t(),l={title:`00 Foundations/Color/Semantic Colors`,parameters:{layout:`padded`}},u=e=>e.filter(e=>e.type===`color`),d={render:()=>(0,c.jsxs)(`div`,{className:`ea-stack`,children:[(0,c.jsx)(i,{title:`Semantic Colors — light mode alias`,description:`Roles (surface, text, border, status, action) resolve through the semantic collection; the primitive→semantic alias is what makes light/dark first-class.`,children:(0,c.jsx)(`div`,{className:`ea-autogrid`,children:u(s).map(e=>(0,c.jsx)(r,{name:e.name,value:e.value},e.name))})}),(0,c.jsx)(i,{title:`Semantic Colors — dark mode alias`,description:`#003399 never renders as text/thin-icon on the dark canvas; text-level blue resolves to blue/300 (#93a8f4) instead.`,children:(0,c.jsx)(`div`,{"data-theme":`dark`,className:`ea-autogrid`,style:{padding:`var(--ea-primitive-space-4)`,backgroundColor:`var(--ea-semantic-color-surface-canvas)`,borderRadius:`var(--ea-primitive-radius-md)`},children:u(a).map(e=>(0,c.jsx)(r,{name:e.name,value:e.value},e.name))})})]})},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="ea-stack">
      <Panel title="Semantic Colors — light mode alias" description="Roles (surface, text, border, status, action) resolve through the semantic collection; the primitive→semantic alias is what makes light/dark first-class.">
        <div className="ea-autogrid">
          {colorsOf(semanticLight).map(t => <Swatch key={t.name} name={t.name} value={t.value} />)}
        </div>
      </Panel>
      <Panel title="Semantic Colors — dark mode alias" description="#003399 never renders as text/thin-icon on the dark canvas; text-level blue resolves to blue/300 (#93a8f4) instead.">
        <div data-theme="dark" className="ea-autogrid" style={{
        padding: 'var(--ea-primitive-space-4)',
        backgroundColor: 'var(--ea-semantic-color-surface-canvas)',
        borderRadius: 'var(--ea-primitive-radius-md)'
      }}>
          {colorsOf(semanticDark).map(t => <Swatch key={t.name} name={t.name} value={t.value} />)}
        </div>
      </Panel>
    </div>
}`,...d.parameters?.docs?.source}}},f=[`SemanticPalette`]})))()}p();export{d as SemanticPalette,f as __namedExportsOrder,l as default};