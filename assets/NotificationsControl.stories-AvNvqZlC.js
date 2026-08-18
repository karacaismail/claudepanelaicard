import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{d as t}from"./iframe-Dqgny6GQ.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./NotificationsControl-Du9Xwym7.js";import{i as a,r as o}from"./ai-command-card.motion-DHPJLEOp.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),r(),a(),s=n(),{expect:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Patterns/AiCommandCard/Parts/NotificationsControl`,component:i,parameters:{docs:{description:{component:`[13] §8 — isolated part story. Collapsed = decorative glyph (inert inside
the trigger), expanded = real button with badge; the SAME node in both.`}}}},f={args:{notificationCount:3,onNotificationsOpen:()=>{}},render:e=>(0,s.jsx)(o,{state:`collapsed`,children:(0,s.jsx)(i,{...e})})},p={args:{notificationCount:3,onNotificationsOpen:()=>{}},render:e=>(0,s.jsx)(o,{state:`expanded`,children:(0,s.jsx)(i,{...e})}),play:async({canvasElement:e})=>{let t=u(e).getByRole(`button`,{name:`Bildirimler (3)`});await l.tab(),await c(document.activeElement).toBe(t)}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    notificationCount: 3,
    onNotificationsOpen: () => {}
  },
  render: args => <MockAiCommandCardStateProvider state="collapsed">
      <NotificationsControl {...args} />
    </MockAiCommandCardStateProvider>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    notificationCount: 3,
    onNotificationsOpen: () => {}
  },
  render: args => <MockAiCommandCardStateProvider state="expanded">
      <NotificationsControl {...args} />
    </MockAiCommandCardStateProvider>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', {
      name: 'Bildirimler (3)'
    });
    await userEvent.tab();
    await expect(document.activeElement).toBe(button);
  }
}`,...p.parameters?.docs?.source}}},m=[`CollapsedGlyph`,`ExpandedButton`]})))()}h();export{f as CollapsedGlyph,p as ExpandedButton,m as __namedExportsOrder,d as default};