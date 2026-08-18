import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{d as t}from"./iframe-Dqgny6GQ.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{i as r,r as i}from"./ai-command-card.motion-DHPJLEOp.js";import{n as a,t as o}from"./AiSearchField-BI_kHG4J.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),a(),r(),s=n(),{expect:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Patterns/AiCommandCard/Parts/AiSearchField`,component:o,parameters:{docs:{description:{component:`[13] §8 — isolated part story: single field for search AND AI query.`}}}},f={args:{onAiQuerySubmit:()=>{}},render:e=>(0,s.jsx)(i,{state:`expanded`,children:(0,s.jsx)(o,{...e})}),play:async({canvasElement:e})=>{let t=u(e).getByRole(`searchbox`,{name:`Arama ve AI sorgusu`});await l.type(t,`stok raporu`),await c(t).toHaveValue(`stok raporu`)}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    onAiQuerySubmit: () => {}
  },
  render: args => <MockAiCommandCardStateProvider state="expanded">
      <AiSearchField {...args} />
    </MockAiCommandCardStateProvider>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('searchbox', {
      name: 'Arama ve AI sorgusu'
    });
    await userEvent.type(input, 'stok raporu');
    await expect(input).toHaveValue('stok raporu');
  }
}`,...f.parameters?.docs?.source}}},p=[`Expanded`]})))()}m();export{f as Expanded,p as __namedExportsOrder,d as default};