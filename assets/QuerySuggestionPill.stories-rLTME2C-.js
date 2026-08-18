import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{d as t}from"./iframe-Dqgny6GQ.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{i as r,r as i}from"./ai-command-card.motion-DHPJLEOp.js";import{n as a,t as o}from"./QuerySuggestionPill-DGopj8AZ.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),a(),r(),s=n(),{expect:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Patterns/AiCommandCard/Parts/QuerySuggestionPill`,component:o,parameters:{docs:{description:{component:`[13] §8 — isolated part story: axis-4 hover/press, no scale on press.`}}}},f={args:{suggestion:`Bu ayın sipariş özetini çıkar`,onSuggestionSelect:()=>{}},render:e=>(0,s.jsx)(i,{state:`expanded`,children:(0,s.jsx)(o,{...e})}),play:async({canvasElement:e})=>{let t=u(e).getByRole(`button`,{name:`Bu ayın sipariş özetini çıkar`});await l.click(t),await c(getComputedStyle(t).transform===`none`).toBe(!0)}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    suggestion: 'Bu ayın sipariş özetini çıkar',
    onSuggestionSelect: () => {}
  },
  render: args => <MockAiCommandCardStateProvider state="expanded">
      <QuerySuggestionPill {...args} />
    </MockAiCommandCardStateProvider>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const pill = canvas.getByRole('button', {
      name: 'Bu ayın sipariş özetini çıkar'
    });
    await userEvent.click(pill);
    await expect(getComputedStyle(pill).transform === 'none').toBe(true);
  }
}`,...f.parameters?.docs?.source}}},p=[`Expanded`]})))()}m();export{f as Expanded,p as __namedExportsOrder,d as default};