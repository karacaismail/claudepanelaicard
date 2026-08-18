import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r}from"./ui-B6_743wG.js";function i({size:e}){return(0,a.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:(0,a.jsx)(`path`,{d:`M4 12.5 9.5 18 20 6.5`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`})})}var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`00 Foundations/Iconography`,parameters:{layout:`padded`}},s={render:()=>(0,a.jsx)(r,{title:`Iconography`,description:`Icon size scale is 20/24px, wrapped inside a >=44px hit area when interactive. Emoji is forbidden; icon + text always carries status (never colour alone). Phosphor is the canonical set — this demo uses a token-sized inline placeholder to keep the foundations package dependency-free.`,children:(0,a.jsxs)(`div`,{className:`ea-cluster`,children:[[20,24].map(e=>(0,a.jsxs)(`div`,{className:`ea-stack ea-stack--tight`,style:{alignItems:`center`},children:[(0,a.jsx)(i,{size:e}),(0,a.jsxs)(`span`,{style:{fontSize:`0.75rem`},children:[e,`px`]})]},e)),(0,a.jsxs)(`button`,{type:`button`,className:`ea-inline`,style:{minBlockSize:`44px`,minInlineSize:`44px`,border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-md)`,padding:`var(--ea-primitive-space-2) var(--ea-primitive-space-3)`,color:`var(--ea-semantic-color-status-success)`},children:[(0,a.jsx)(i,{size:20}),(0,a.jsx)(`span`,{style:{color:`var(--ea-semantic-color-text-primary)`},children:`Approved (icon + text, never colour alone)`})]})]})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Iconography" description="Icon size scale is 20/24px, wrapped inside a >=44px hit area when interactive. Emoji is forbidden; icon + text always carries status (never colour alone). Phosphor is the canonical set — this demo uses a token-sized inline placeholder to keep the foundations package dependency-free.">
      <div className="ea-cluster">
        {[20, 24].map(size => <div key={size} className="ea-stack ea-stack--tight" style={{
        alignItems: 'center'
      }}>
            <CheckIcon size={size} />
            <span style={{
          fontSize: '0.75rem'
        }}>{size}px</span>
          </div>)}
        <button type="button" className="ea-inline" style={{
        minBlockSize: '44px',
        minInlineSize: '44px',
        border: '1px solid var(--ea-semantic-color-border-default)',
        borderRadius: 'var(--ea-primitive-radius-md)',
        padding: 'var(--ea-primitive-space-2) var(--ea-primitive-space-3)',
        color: 'var(--ea-semantic-color-status-success)'
      }}>
          <CheckIcon size={20} />
          <span style={{
          color: 'var(--ea-semantic-color-text-primary)'
        }}>Approved (icon + text, never colour alone)</span>
        </button>
      </div>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`IconSizes`]})))()}l();export{s as IconSizes,c as __namedExportsOrder,o as default};