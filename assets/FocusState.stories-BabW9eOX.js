import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`00 Foundations/Focus & State`,parameters:{layout:`padded`}},s={render:()=>(0,a.jsxs)(r,{title:`Focus & State`,description:`The superior X5 rule: focus-visible can never be made invisible by any compound state (error/selected/checked included). Tab into the controls below; the full state-by-state proof lives in 02 State & A11y Lab.`,children:[(0,a.jsxs)(`div`,{className:`ea-cluster`,children:[(0,a.jsx)(`button`,{type:`button`,style:{minBlockSize:`44px`,minInlineSize:`44px`,border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-md)`,padding:`var(--ea-primitive-space-2) var(--ea-primitive-space-4)`},children:`Default control`}),(0,a.jsx)(`button`,{type:`button`,"aria-pressed":`true`,style:{minBlockSize:`44px`,minInlineSize:`44px`,border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-md)`,padding:`var(--ea-primitive-space-2) var(--ea-primitive-space-4)`},children:`Pressed control (still focus-visible)`})]}),(0,a.jsxs)(i,{label:`[aria-invalid='true'] (valid on a textbox, not a generic button)`,children:[(0,a.jsx)(`label`,{htmlFor:`focus-invalid-demo`,style:{display:`block`,marginBlockEnd:`var(--ea-primitive-space-2)`},children:`Invalid field (still focus-visible)`}),(0,a.jsx)(`input`,{id:`focus-invalid-demo`,type:`text`,"aria-invalid":`true`,defaultValue:`not-an-email`,style:{minBlockSize:`44px`,border:`1px solid var(--ea-semantic-color-status-error)`,padding:`var(--ea-primitive-space-2)`}})]}),(0,a.jsx)(i,{label:`[role='listbox'] > [role='option'][aria-selected] (still focus-visible)`,children:(0,a.jsx)(`div`,{role:`listbox`,"aria-label":`Focus + selected demo`,className:`ea-stack ea-stack--tight`,children:(0,a.jsx)(`div`,{role:`option`,"aria-selected":`true`,tabIndex:0,style:{minBlockSize:`44px`,display:`flex`,alignItems:`center`,padding:`var(--ea-primitive-space-2) var(--ea-primitive-space-3)`,border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-md)`},children:`Selected option`})})}),(0,a.jsx)(i,{label:`focus-within demo`,children:(0,a.jsxs)(`div`,{className:`ea-field`,style:{padding:`var(--ea-primitive-space-2)`,borderRadius:`var(--ea-primitive-radius-md)`},children:[(0,a.jsx)(`label`,{htmlFor:`focus-demo-input`,style:{display:`block`,marginBlockEnd:`var(--ea-primitive-space-2)`},children:`Field label (always visible, never a placeholder)`}),(0,a.jsx)(`input`,{id:`focus-demo-input`,type:`text`,style:{inlineSize:`100%`,padding:`var(--ea-primitive-space-2)`}})]})})]})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Focus & State" description="The superior X5 rule: focus-visible can never be made invisible by any compound state (error/selected/checked included). Tab into the controls below; the full state-by-state proof lives in 02 State & A11y Lab.">
      <div className="ea-cluster">
        <button type="button" style={{
        minBlockSize: '44px',
        minInlineSize: '44px',
        border: '1px solid var(--ea-semantic-color-border-default)',
        borderRadius: 'var(--ea-primitive-radius-md)',
        padding: 'var(--ea-primitive-space-2) var(--ea-primitive-space-4)'
      }}>
          Default control
        </button>
        <button type="button" aria-pressed="true" style={{
        minBlockSize: '44px',
        minInlineSize: '44px',
        border: '1px solid var(--ea-semantic-color-border-default)',
        borderRadius: 'var(--ea-primitive-radius-md)',
        padding: 'var(--ea-primitive-space-2) var(--ea-primitive-space-4)'
      }}>
          Pressed control (still focus-visible)
        </button>
      </div>
      <DemoFrame label="[aria-invalid='true'] (valid on a textbox, not a generic button)">
        <label htmlFor="focus-invalid-demo" style={{
        display: 'block',
        marginBlockEnd: 'var(--ea-primitive-space-2)'
      }}>
          Invalid field (still focus-visible)
        </label>
        <input id="focus-invalid-demo" type="text" aria-invalid="true" defaultValue="not-an-email" style={{
        minBlockSize: '44px',
        border: '1px solid var(--ea-semantic-color-status-error)',
        padding: 'var(--ea-primitive-space-2)'
      }} />
      </DemoFrame>
      <DemoFrame label="[role='listbox'] > [role='option'][aria-selected] (still focus-visible)">
        <div role="listbox" aria-label="Focus + selected demo" className="ea-stack ea-stack--tight">
          <div role="option" aria-selected="true" tabIndex={0} style={{
          minBlockSize: '44px',
          display: 'flex',
          alignItems: 'center',
          padding: 'var(--ea-primitive-space-2) var(--ea-primitive-space-3)',
          border: '1px solid var(--ea-semantic-color-border-default)',
          borderRadius: 'var(--ea-primitive-radius-md)'
        }}>
            Selected option
          </div>
        </div>
      </DemoFrame>
      <DemoFrame label="focus-within demo">
        <div className="ea-field" style={{
        padding: 'var(--ea-primitive-space-2)',
        borderRadius: 'var(--ea-primitive-radius-md)'
      }}>
          <label htmlFor="focus-demo-input" style={{
          display: 'block',
          marginBlockEnd: 'var(--ea-primitive-space-2)'
        }}>
            Field label (always visible, never a placeholder)
          </label>
          <input id="focus-demo-input" type="text" style={{
          inlineSize: '100%',
          padding: 'var(--ea-primitive-space-2)'
        }} />
        </div>
      </DemoFrame>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`FocusRing`]})))()}l();export{s as FocusRing,c as __namedExportsOrder,o as default};