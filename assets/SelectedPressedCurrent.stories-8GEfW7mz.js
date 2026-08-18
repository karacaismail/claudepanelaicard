import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`02 State & A11y Lab/Selected Pressed Current`,parameters:{layout:`padded`}},s={render:()=>(0,a.jsx)(r,{title:`Selected Pressed Current`,description:`Legacy Active/DeActive is RETIRE'd; state is ARIA-driven: [aria-selected], [aria-pressed], [aria-current] each carry their own visual law.`,children:(0,a.jsxs)(`div`,{className:`ea-cluster`,children:[(0,a.jsx)(i,{label:`[role='listbox'] > [aria-selected='true'] (list row)`,children:(0,a.jsx)(`div`,{role:`listbox`,"aria-label":`Selected row demo`,children:(0,a.jsx)(`div`,{role:`option`,"aria-selected":`true`,tabIndex:0,style:{padding:`var(--ea-primitive-space-2) var(--ea-primitive-space-3)`,border:`1px solid var(--ea-semantic-color-border-default)`},children:`Selected row`})})}),(0,a.jsx)(i,{label:`[aria-pressed='true'] (toggle button)`,children:(0,a.jsx)(`button`,{type:`button`,"aria-pressed":`true`,style:{minBlockSize:`44px`,border:`1px solid var(--ea-semantic-color-border-default)`},children:`Pressed toggle`})}),(0,a.jsx)(i,{label:`[aria-current='page'] (nav item)`,children:(0,a.jsx)(`a`,{href:`#current`,"aria-current":`page`,style:{display:`inline-block`,minBlockSize:`44px`,lineHeight:`44px`},children:`Current page`})})]})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Selected Pressed Current" description="Legacy Active/DeActive is RETIRE'd; state is ARIA-driven: [aria-selected], [aria-pressed], [aria-current] each carry their own visual law.">
      <div className="ea-cluster">
        <DemoFrame label="[role='listbox'] > [aria-selected='true'] (list row)">
          <div role="listbox" aria-label="Selected row demo">
            <div role="option" aria-selected="true" tabIndex={0} style={{
            padding: 'var(--ea-primitive-space-2) var(--ea-primitive-space-3)',
            border: '1px solid var(--ea-semantic-color-border-default)'
          }}>
              Selected row
            </div>
          </div>
        </DemoFrame>
        <DemoFrame label="[aria-pressed='true'] (toggle button)">
          <button type="button" aria-pressed="true" style={{
          minBlockSize: '44px',
          border: '1px solid var(--ea-semantic-color-border-default)'
        }}>
            Pressed toggle
          </button>
        </DemoFrame>
        <DemoFrame label="[aria-current='page'] (nav item)">
          <a href="#current" aria-current="page" style={{
          display: 'inline-block',
          minBlockSize: '44px',
          lineHeight: '44px'
        }}>
            Current page
          </a>
        </DemoFrame>
      </div>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`SelectedPressedCurrent`]})))()}l();export{s as SelectedPressedCurrent,c as __namedExportsOrder,o as default};