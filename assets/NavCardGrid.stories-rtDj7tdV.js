import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{d as t}from"./iframe-Dqgny6GQ.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{i as r,r as i}from"./ai-command-card.motion-DHPJLEOp.js";import{n as a,t as o}from"./NavCardGrid-nj6PqKpg.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),a(),r(),s=n(),{expect:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Patterns/AiCommandCard/Parts/NavCardGrid`,component:o,parameters:{docs:{description:{component:`[13] §8 — isolated part story: 12-target grid adapts to 1–12 items.`}}}},d=e=>Array.from({length:e},(e,t)=>({id:`nav-${t+1}`,label:`Modül ${t+1}`,description:`Modül ${t+1} açıklaması`})),f={args:{navigationItems:d(12),onNavigationSelect:()=>{}},render:e=>(0,s.jsx)(i,{state:`expanded`,children:(0,s.jsx)(o,{...e})}),play:async({canvasElement:e})=>{let t=l(e);await c(t.getAllByRole(`listitem`)).toHaveLength(12)}},p={args:{navigationItems:d(5),onNavigationSelect:()=>{}},render:e=>(0,s.jsx)(i,{state:`expanded`,children:(0,s.jsx)(o,{...e})})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    navigationItems: items(12),
    onNavigationSelect: () => {}
  },
  render: args => <MockAiCommandCardStateProvider state="expanded">
      <NavCardGrid {...args} />
    </MockAiCommandCardStateProvider>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('listitem')).toHaveLength(12);
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    navigationItems: items(5),
    onNavigationSelect: () => {}
  },
  render: args => <MockAiCommandCardStateProvider state="expanded">
      <NavCardGrid {...args} />
    </MockAiCommandCardStateProvider>
}`,...p.parameters?.docs?.source}}},m=[`Twelve`,`Five`]})))()}h();export{p as Five,f as Twelve,m as __namedExportsOrder,u as default};