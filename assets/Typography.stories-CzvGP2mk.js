import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";import{a,n as o,r as s,t as c}from"./i18n-fixtures-Bt2YTxLy.js";var l,u,d,f,p;function m(){return(m=e((()=>{n(),s(),l=t(),u={title:`00 Foundations/Typography`,parameters:{layout:`padded`}},d=[{weight:400,label:`Regular 400`},{weight:500,label:`Medium 500`},{weight:700,label:`Bold 700`}],f={render:()=>(0,l.jsx)(r,{title:`Typography`,description:`Roboto only, self-hosted; 400/500/700 are the only permitted weights; 1rem (16px) is the absolute floor, including table headers and captions.`,children:(0,l.jsxs)(`div`,{className:`ea-stack`,children:[d.map(e=>(0,l.jsxs)(`p`,{style:{fontWeight:e.weight,fontSize:`1.25rem`},children:[e.label,` — Aa Bb Cc — İstanbul Ankara İzmir`]},e.weight)),(0,l.jsx)(i,{label:`tr-TR fixture`,children:(0,l.jsx)(`p`,{lang:`tr`,style:{fontSize:`1rem`},children:a.body})}),(0,l.jsx)(i,{label:`de-DE long compound-word fixture`,children:(0,l.jsx)(`p`,{lang:`de`,style:{fontSize:`1rem`,maxInlineSize:`20rem`},children:o.label})}),(0,l.jsx)(i,{label:`ar-EG RTL fixture`,children:(0,l.jsx)(`p`,{lang:`ar`,dir:`rtl`,style:{fontSize:`1rem`},children:c.body})}),(0,l.jsx)(i,{label:`tabular numerals`,children:(0,l.jsx)(`p`,{className:`ea-tabular-nums`,style:{fontSize:`1rem`},children:`1 234 567,89 — 2026-08-16`})})]})})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Typography" description="Roboto only, self-hosted; 400/500/700 are the only permitted weights; 1rem (16px) is the absolute floor, including table headers and captions.">
      <div className="ea-stack">
        {weights.map(w => <p key={w.weight} style={{
        fontWeight: w.weight,
        fontSize: '1.25rem'
      }}>
            {w.label} — Aa Bb Cc — İstanbul Ankara İzmir
          </p>)}
        <DemoFrame label="tr-TR fixture">
          <p lang="tr" style={{
          fontSize: '1rem'
        }}>{trTR.body}</p>
        </DemoFrame>
        <DemoFrame label="de-DE long compound-word fixture">
          <p lang="de" style={{
          fontSize: '1rem',
          maxInlineSize: '20rem'
        }}>{deDE.label}</p>
        </DemoFrame>
        <DemoFrame label="ar-EG RTL fixture">
          <p lang="ar" dir="rtl" style={{
          fontSize: '1rem'
        }}>{arEG.body}</p>
        </DemoFrame>
        <DemoFrame label="tabular numerals">
          <p className="ea-tabular-nums" style={{
          fontSize: '1rem'
        }}>1 234 567,89 — 2026-08-16</p>
        </DemoFrame>
      </div>
    </Panel>
}`,...f.parameters?.docs?.source}}},p=[`Scale`]})))()}m();export{f as Scale,p as __namedExportsOrder,u as default};