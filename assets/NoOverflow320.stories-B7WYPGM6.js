import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";import{i as a,n as o,r as s,t as c}from"./i18n-fixtures-Bt2YTxLy.js";var l,u,d,f,p,m;function h(){return(h=e((()=>{n(),s(),l=t(),{expect:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`01 Layout Lab/320 No Overflow`,parameters:{layout:`padded`,viewport:{initialViewport:`baseline320`}}},p={render:()=>(0,l.jsx)(r,{title:`320 No Overflow`,description:`German long compound words, a 120-character Turkish label, and full Arabic RTL mirroring all wrap instead of forcing horizontal scroll at the 320px baseline.`,children:(0,l.jsxs)(`section`,{className:`ea-container ea-no-overflow-guard`,"aria-label":`320 overflow proof region`,children:[(0,l.jsx)(i,{label:`de-DE long compound word (wraps, no overflow)`,children:(0,l.jsx)(`p`,{style:{maxInlineSize:`100%`},lang:`de`,children:o.label})}),(0,l.jsx)(i,{label:`120-character label (wraps, stays above the control)`,children:(0,l.jsxs)(`label`,{style:{display:`block`,maxInlineSize:`100%`},children:[a,(0,l.jsx)(`input`,{type:`text`,style:{display:`block`,inlineSize:`100%`,marginBlockStart:`var(--ea-primitive-space-2)`}})]})}),(0,l.jsx)(i,{label:`ar-EG RTL mirror (wraps, no overflow)`,children:(0,l.jsx)(`p`,{dir:`rtl`,lang:`ar`,style:{maxInlineSize:`100%`},children:c.body})})]})}),play:async({canvasElement:e})=>{let t=d(e).getByRole(`region`,{name:/320 overflow proof region/i});await u(t.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth+1),await u(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth+1)}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="320 No Overflow" description="German long compound words, a 120-character Turkish label, and full Arabic RTL mirroring all wrap instead of forcing horizontal scroll at the 320px baseline.">
      <section className="ea-container ea-no-overflow-guard" aria-label="320 overflow proof region">
        <DemoFrame label="de-DE long compound word (wraps, no overflow)">
          <p style={{
          maxInlineSize: '100%'
        }} lang="de">{deDE.label}</p>
        </DemoFrame>
        <DemoFrame label="120-character label (wraps, stays above the control)">
          <label style={{
          display: 'block',
          maxInlineSize: '100%'
        }}>
            {longLabel120}
            <input type="text" style={{
            display: 'block',
            inlineSize: '100%',
            marginBlockStart: 'var(--ea-primitive-space-2)'
          }} />
          </label>
        </DemoFrame>
        <DemoFrame label="ar-EG RTL mirror (wraps, no overflow)">
          <p dir="rtl" lang="ar" style={{
          maxInlineSize: '100%'
        }}>{arEG.body}</p>
        </DemoFrame>
      </section>
    </Panel>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByRole('region', {
      name: /320 overflow proof region/i
    });
    await expect(root.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth + 1);
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth + 1);
  }
}`,...p.parameters?.docs?.source},description:{story:`§4.2/§10.5 — proof that nothing in this story forces uncontrolled horizontal
overflow of the page at the 320px baseline, even with the worst-case German
long-compound-word and Arabic RTL fixtures stacked together.`,...p.parameters?.docs?.description}}},m=[`StressFixtures`]})))()}h();export{p as StressFixtures,m as __namedExportsOrder,f as default};