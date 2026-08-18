import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`01 Layout Lab/AppFrame`,parameters:{layout:`padded`}},s={render:()=>(0,a.jsx)(r,{title:`AppFrame`,description:`The outermost header/body/footer grid every page template composes against; the body region owns its own scroll.`,children:(0,a.jsx)(i,{label:`.ea-app-frame`,children:(0,a.jsxs)(`div`,{className:`ea-app-frame`,style:{blockSize:`16rem`,border:`1px solid var(--ea-semantic-color-border-default)`},children:[(0,a.jsx)(`header`,{className:`ea-app-frame__header`,style:{padding:`var(--ea-primitive-space-3)`,borderBlockEnd:`1px solid var(--ea-semantic-color-border-default)`},children:`Header`}),(0,a.jsx)(`div`,{className:`ea-app-frame__body ea-scroll-area`,style:{padding:`var(--ea-primitive-space-3)`},children:Array.from({length:10},(e,t)=>(0,a.jsxs)(`p`,{children:[`Scrollable body row `,t+1]},t))}),(0,a.jsx)(`footer`,{className:`ea-app-frame__footer`,style:{padding:`var(--ea-primitive-space-3)`,borderBlockStart:`1px solid var(--ea-semantic-color-border-default)`},children:`Footer`})]})})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="AppFrame" description="The outermost header/body/footer grid every page template composes against; the body region owns its own scroll.">
      <DemoFrame label=".ea-app-frame">
        <div className="ea-app-frame" style={{
        blockSize: '16rem',
        border: '1px solid var(--ea-semantic-color-border-default)'
      }}>
          <header className="ea-app-frame__header" style={{
          padding: 'var(--ea-primitive-space-3)',
          borderBlockEnd: '1px solid var(--ea-semantic-color-border-default)'
        }}>
            Header
          </header>
          <div className="ea-app-frame__body ea-scroll-area" style={{
          padding: 'var(--ea-primitive-space-3)'
        }}>
            {Array.from({
            length: 10
          }, (_, i) => <p key={i}>Scrollable body row {i + 1}</p>)}
          </div>
          <footer className="ea-app-frame__footer" style={{
          padding: 'var(--ea-primitive-space-3)',
          borderBlockStart: '1px solid var(--ea-semantic-color-border-default)'
        }}>
            Footer
          </footer>
        </div>
      </DemoFrame>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`HeaderBodyFooter`]})))()}l();export{s as HeaderBodyFooter,c as __namedExportsOrder,o as default};