import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`02 State & A11y Lab/Disabled vs Read Only`,parameters:{layout:`padded`}},s={render:()=>(0,a.jsx)(r,{title:`Disabled vs Read Only`,description:`disabled removes the field from the tab order and dims it (opacity token); read-only stays focusable/selectable but cannot be edited — two distinct states, never conflated.`,children:(0,a.jsxs)(`div`,{className:`ea-cluster`,children:[(0,a.jsxs)(i,{label:`:disabled`,children:[(0,a.jsx)(`label`,{htmlFor:`disabled-demo`,style:{display:`block`,marginBlockEnd:`var(--ea-primitive-space-2)`},children:`Disabled field`}),(0,a.jsx)(`input`,{id:`disabled-demo`,type:`text`,disabled:!0,defaultValue:`Cannot receive focus`})]}),(0,a.jsxs)(i,{label:`:read-only`,children:[(0,a.jsx)(`label`,{htmlFor:`readonly-demo`,style:{display:`block`,marginBlockEnd:`var(--ea-primitive-space-2)`},children:`Read-only field`}),(0,a.jsx)(`input`,{id:`readonly-demo`,type:`text`,readOnly:!0,defaultValue:`Focusable, not editable`})]})]})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Disabled vs Read Only" description="disabled removes the field from the tab order and dims it (opacity token); read-only stays focusable/selectable but cannot be edited — two distinct states, never conflated.">
      <div className="ea-cluster">
        <DemoFrame label=":disabled">
          <label htmlFor="disabled-demo" style={{
          display: 'block',
          marginBlockEnd: 'var(--ea-primitive-space-2)'
        }}>
            Disabled field
          </label>
          <input id="disabled-demo" type="text" disabled defaultValue="Cannot receive focus" />
        </DemoFrame>
        <DemoFrame label=":read-only">
          <label htmlFor="readonly-demo" style={{
          display: 'block',
          marginBlockEnd: 'var(--ea-primitive-space-2)'
        }}>
            Read-only field
          </label>
          <input id="readonly-demo" type="text" readOnly defaultValue="Focusable, not editable" />
        </DemoFrame>
      </div>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`DisabledVsReadOnly`]})))()}l();export{s as DisabledVsReadOnly,c as __namedExportsOrder,o as default};