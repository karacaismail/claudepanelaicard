import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{d as n}from"./iframe-Dqgny6GQ.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{a as i,r as a,t as o}from"./ui-B6_743wG.js";function s(){let[e,t]=c.useState(!1);return(0,l.jsxs)(`div`,{children:[(0,l.jsxs)(`button`,{type:`button`,"aria-expanded":e,"aria-controls":`disclosure-panel`,onClick:()=>t(e=>!e),style:{minBlockSize:`44px`,border:`1px solid var(--ea-semantic-color-border-default)`},children:[(0,l.jsx)(`span`,{className:`ea-disclosure-icon`,style:{display:`inline-block`,marginInlineEnd:`var(--ea-primitive-space-2)`},children:`▸`}),`Toggle details`]}),e?(0,l.jsx)(`div`,{id:`disclosure-panel`,style:{padding:`var(--ea-primitive-space-3)`,border:`1px solid var(--ea-semantic-color-border-default)`},children:`Disclosure content`}):null]})}var c,l,u,d,f,p,m,h;function g(){return(g=t((()=>{c=e(n(),1),i(),l=r(),{expect:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`02 State & A11y Lab/Expanded Collapsed`,parameters:{layout:`padded`}},m={render:()=>(0,l.jsx)(a,{title:`Expanded Collapsed`,description:`[aria-expanded] drives the disclosure icon rotation; the panel itself is only in the DOM when expanded.`,children:(0,l.jsx)(o,{label:`[aria-expanded]`,children:(0,l.jsx)(s,{})})}),play:async({canvasElement:e})=>{let t=f(e).getByRole(`button`,{name:/toggle details/i});await u(t).toHaveAttribute(`aria-expanded`,`false`),await d.click(t),await u(t).toHaveAttribute(`aria-expanded`,`true`)}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Expanded Collapsed" description="[aria-expanded] drives the disclosure icon rotation; the panel itself is only in the DOM when expanded.">
      <DemoFrame label="[aria-expanded]">
        <Disclosure />
      </DemoFrame>
    </Panel>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', {
      name: /toggle details/i
    });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  }
}`,...m.parameters?.docs?.source}}},h=[`ExpandedCollapsed`]})))()}g();export{m as ExpandedCollapsed,h as __namedExportsOrder,p as default};