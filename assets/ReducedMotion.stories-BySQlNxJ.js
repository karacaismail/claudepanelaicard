import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`02 State & A11y Lab/Reduced Motion`,parameters:{layout:`padded`,chromatic:{prefersReducedMotion:`reduce`}}},s={render:()=>(0,a.jsx)(r,{title:`Reduced Motion`,description:`@media (prefers-reduced-motion: reduce) collapses every transition/animation duration to ~0ms; virtualised rows never mount-animate in any variant. Enable 'Reduce motion' in your OS to see this story go static.`,children:(0,a.jsxs)(i,{label:`Emulate via OS 'Reduce motion' setting or devtools rendering panel`,children:[(0,a.jsx)(`div`,{style:{blockSize:`2rem`,inlineSize:`2rem`,borderRadius:`9999px`,backgroundColor:`var(--ea-semantic-color-action-primary)`,animation:`ea-reduced-motion-demo-pulse 1.2s ease-in-out infinite`}}),(0,a.jsx)(`style`,{children:`@keyframes ea-reduced-motion-demo-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }`})]})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Reduced Motion" description="@media (prefers-reduced-motion: reduce) collapses every transition/animation duration to ~0ms; virtualised rows never mount-animate in any variant. Enable 'Reduce motion' in your OS to see this story go static.">
      <DemoFrame label="Emulate via OS 'Reduce motion' setting or devtools rendering panel">
        <div style={{
        blockSize: '2rem',
        inlineSize: '2rem',
        borderRadius: '9999px',
        backgroundColor: 'var(--ea-semantic-color-action-primary)',
        animation: 'ea-reduced-motion-demo-pulse 1.2s ease-in-out infinite'
      }} />
        <style>{\`@keyframes ea-reduced-motion-demo-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }\`}</style>
      </DemoFrame>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`ReducedMotion`]})))()}l();export{s as ReducedMotion,c as __namedExportsOrder,o as default};