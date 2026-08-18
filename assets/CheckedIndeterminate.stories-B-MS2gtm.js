import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{d as n}from"./iframe-Dqgny6GQ.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{a as i,r as a,t as o}from"./ui-B6_743wG.js";function s(){let e=c.useRef(null);return c.useEffect(()=>{e.current&&(e.current.indeterminate=!0)},[]),(0,l.jsx)(`input`,{ref:e,type:`checkbox`,"aria-checked":`mixed`})}var c,l,u,d,f;function p(){return(p=t((()=>{c=e(n(),1),i(),l=r(),u={title:`02 State & A11y Lab/Checked Indeterminate`,parameters:{layout:`padded`}},d={render:()=>(0,l.jsx)(a,{title:`Checked Indeterminate`,description:`:checked and :indeterminate are the native hooks; a headless switch/checkbox mirrors the same state via aria-checked.`,children:(0,l.jsxs)(`div`,{className:`ea-cluster`,children:[(0,l.jsx)(o,{label:`:checked`,children:(0,l.jsxs)(`label`,{className:`ea-inline`,children:[(0,l.jsx)(`input`,{type:`checkbox`,defaultChecked:!0}),` Checked`]})}),(0,l.jsx)(o,{label:`:indeterminate (bulk-select partial)`,children:(0,l.jsxs)(`label`,{className:`ea-inline`,children:[(0,l.jsx)(s,{}),` Indeterminate`]})})]})})},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Checked Indeterminate" description=":checked and :indeterminate are the native hooks; a headless switch/checkbox mirrors the same state via aria-checked.">
      <div className="ea-cluster">
        <DemoFrame label=":checked">
          <label className="ea-inline">
            <input type="checkbox" defaultChecked /> Checked
          </label>
        </DemoFrame>
        <DemoFrame label=":indeterminate (bulk-select partial)">
          <label className="ea-inline">
            <IndeterminateCheckbox /> Indeterminate
          </label>
        </DemoFrame>
      </div>
    </Panel>
}`,...d.parameters?.docs?.source}}},f=[`CheckedIndeterminate`]})))()}p();export{d as CheckedIndeterminate,f as __namedExportsOrder,u as default};