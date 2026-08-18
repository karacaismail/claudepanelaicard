import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{d as t}from"./iframe-Dqgny6GQ.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{i as r,r as i}from"./ai-command-card.motion-DHPJLEOp.js";import{n as a,t as o}from"./NavCard-2F3eXY83.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),a(),r(),s=n(),{expect:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Patterns/AiCommandCard/Parts/NavCard`,component:o,parameters:{docs:{description:{component:`[13] §8 — isolated part story: variant hover rule, callback-only navigation.`}}}},f={args:{item:{id:`orders`,label:`Siparişler`,description:`Sipariş yönetimi`},onNavigationSelect:()=>{}},render:e=>(0,s.jsx)(i,{state:`expanded`,children:(0,s.jsx)(o,{...e})}),play:async({canvasElement:e,args:t})=>{let n=u(e).getByRole(`button`,{name:/Siparişler/});await l.click(n),await c(getComputedStyle(n).transform===`none`).toBe(!0)}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    item: {
      id: 'orders',
      label: 'Siparişler',
      description: 'Sipariş yönetimi'
    },
    onNavigationSelect: () => {}
  },
  render: args => <MockAiCommandCardStateProvider state="expanded">
      <NavCard {...args} />
    </MockAiCommandCardStateProvider>,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole('button', {
      name: /Siparişler/
    });
    await userEvent.click(card);
    await expect(getComputedStyle(card).transform === 'none').toBe(true);
  }
}`,...f.parameters?.docs?.source}}},p=[`Expanded`]})))()}m();export{f as Expanded,p as __namedExportsOrder,d as default};