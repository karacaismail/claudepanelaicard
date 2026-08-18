import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),a=t(),{expect:o,userEvent:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`02 State & A11y Lab/Focus Visible`,parameters:{layout:`padded`}},u={render:()=>(0,a.jsxs)(r,{title:`Focus Visible`,description:`focus-visible and focus-within both render a visible ring; neither is ever suppressed by error/selected compound state.`,children:[(0,a.jsx)(i,{label:`Tab through: default -> invalid -> selected`,children:(0,a.jsxs)(`div`,{className:`ea-stack ea-stack--tight`,children:[(0,a.jsx)(`button`,{type:`button`,style:{minBlockSize:`44px`,border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-md)`},children:`Default`}),(0,a.jsx)(`label`,{htmlFor:`focus-visible-invalid`,style:{display:`block`},children:`Invalid field`}),(0,a.jsx)(`input`,{id:`focus-visible-invalid`,type:`text`,"aria-invalid":`true`,defaultValue:`not-an-email`,style:{minBlockSize:`44px`,border:`1px solid var(--ea-semantic-color-status-error)`,padding:`var(--ea-primitive-space-2)`}}),(0,a.jsx)(`div`,{role:`listbox`,"aria-label":`Selected option demo`,children:(0,a.jsx)(`div`,{role:`option`,"aria-selected":`true`,tabIndex:0,style:{minBlockSize:`44px`,display:`flex`,alignItems:`center`,border:`1px solid var(--ea-semantic-color-border-default)`,borderRadius:`var(--ea-primitive-radius-md)`,padding:`var(--ea-primitive-space-2) var(--ea-primitive-space-3)`},children:`Selected option`})})]})}),(0,a.jsx)(i,{label:`focus-within on a labelled field group`,children:(0,a.jsxs)(`fieldset`,{style:{border:`1px solid var(--ea-semantic-color-border-default)`,padding:`var(--ea-primitive-space-3)`},children:[(0,a.jsx)(`legend`,{children:`Field group`}),(0,a.jsx)(`label`,{htmlFor:`focus-visible-input`,children:`Text field label`}),(0,a.jsx)(`input`,{id:`focus-visible-input`,type:`text`,style:{display:`block`,marginBlockStart:`var(--ea-primitive-space-2)`}})]})})]}),play:async({canvasElement:e})=>{let t=c(e).getByLabelText(/invalid field/i);await s.tab(),await s.tab(),await o(t).toHaveFocus();let n=getComputedStyle(t);await o(n.outlineStyle).not.toBe(`none`)}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Focus Visible" description="focus-visible and focus-within both render a visible ring; neither is ever suppressed by error/selected compound state.">
      <DemoFrame label="Tab through: default -> invalid -> selected">
        <div className="ea-stack ea-stack--tight">
          <button type="button" style={{
          minBlockSize: '44px',
          border: '1px solid var(--ea-semantic-color-border-default)',
          borderRadius: 'var(--ea-primitive-radius-md)'
        }}>
            Default
          </button>
          <label htmlFor="focus-visible-invalid" style={{
          display: 'block'
        }}>
            Invalid field
          </label>
          <input id="focus-visible-invalid" type="text" aria-invalid="true" defaultValue="not-an-email" style={{
          minBlockSize: '44px',
          border: '1px solid var(--ea-semantic-color-status-error)',
          padding: 'var(--ea-primitive-space-2)'
        }} />
          <div role="listbox" aria-label="Selected option demo">
            <div role="option" aria-selected="true" tabIndex={0} style={{
            minBlockSize: '44px',
            display: 'flex',
            alignItems: 'center',
            border: '1px solid var(--ea-semantic-color-border-default)',
            borderRadius: 'var(--ea-primitive-radius-md)',
            padding: 'var(--ea-primitive-space-2) var(--ea-primitive-space-3)'
          }}>
              Selected option
            </div>
          </div>
        </div>
      </DemoFrame>
      <DemoFrame label="focus-within on a labelled field group">
        <fieldset style={{
        border: '1px solid var(--ea-semantic-color-border-default)',
        padding: 'var(--ea-primitive-space-3)'
      }}>
          <legend>Field group</legend>
          <label htmlFor="focus-visible-input">Text field label</label>
          <input id="focus-visible-input" type="text" style={{
          display: 'block',
          marginBlockStart: 'var(--ea-primitive-space-2)'
        }} />
        </fieldset>
      </DemoFrame>
    </Panel>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const invalidField = canvas.getByLabelText(/invalid field/i);
    await userEvent.tab();
    await userEvent.tab();
    await expect(invalidField).toHaveFocus();
    const style = getComputedStyle(invalidField);
    await expect(style.outlineStyle).not.toBe('none');
  }
}`,...u.parameters?.docs?.source},description:{story:`Superior X5 rule: focus-visible is never made invisible by a compound state
(error/selected/checked). Tab through default -> invalid -> selected; every
one keeps a ring. Each compound state uses the ARIA attribute that is
actually valid for its host element (aria-invalid on a textbox, aria-selected
inside a listbox/option pair) rather than borrowing one another's attribute.`,...u.parameters?.docs?.description}}},d=[`FocusVisible`]})))()}f();export{u as FocusVisible,d as __namedExportsOrder,l as default};