import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r,t as i}from"./ui-B6_743wG.js";var a,o,s,c;function l(){return(l=e((()=>{n(),a=t(),o={title:`02 State & A11y Lab/Valid Invalid User Invalid`,parameters:{layout:`padded`}},s={render:()=>(0,a.jsx)(r,{title:`Valid Invalid User Invalid`,description:`:user-invalid (touched validation) is the primary hook, with [aria-invalid] as the headless fallback for controlled fields; bare :invalid never drives visible error state before interaction.`,children:(0,a.jsxs)(`div`,{className:`ea-stack`,children:[(0,a.jsxs)(i,{label:`:user-invalid / [aria-invalid='true'] (value preserved, icon + text)`,children:[(0,a.jsx)(`label`,{htmlFor:`invalid-demo`,style:{display:`block`,marginBlockEnd:`var(--ea-primitive-space-2)`},children:`E-posta`}),(0,a.jsx)(`input`,{id:`invalid-demo`,type:`email`,required:!0,defaultValue:`not-an-email`,"aria-invalid":`true`,"aria-describedby":`invalid-demo-error`}),(0,a.jsx)(`p`,{id:`invalid-demo-error`,role:`alert`,style:{color:`var(--ea-semantic-color-status-error)`,fontSize:`0.875rem`},children:`⚠ Geçerli bir e-posta adresi girin (metin korunur, otomatik temizlenmez).`})]}),(0,a.jsxs)(i,{label:`:user-valid (confirmed)`,children:[(0,a.jsx)(`label`,{htmlFor:`valid-demo`,style:{display:`block`,marginBlockEnd:`var(--ea-primitive-space-2)`},children:`Şirket unvanı`}),(0,a.jsx)(`input`,{id:`valid-demo`,type:`text`,required:!0,defaultValue:`AEP Teknoloji A.Ş.`}),(0,a.jsx)(`p`,{style:{color:`var(--ea-semantic-color-status-success)`,fontSize:`0.875rem`},children:`✓ Onaylandı`})]})]})})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Panel title="Valid Invalid User Invalid" description=":user-invalid (touched validation) is the primary hook, with [aria-invalid] as the headless fallback for controlled fields; bare :invalid never drives visible error state before interaction.">
      <div className="ea-stack">
        <DemoFrame label=":user-invalid / [aria-invalid='true'] (value preserved, icon + text)">
          <label htmlFor="invalid-demo" style={{
          display: 'block',
          marginBlockEnd: 'var(--ea-primitive-space-2)'
        }}>
            E-posta
          </label>
          <input id="invalid-demo" type="email" required defaultValue="not-an-email" aria-invalid="true" aria-describedby="invalid-demo-error" />
          <p id="invalid-demo-error" role="alert" style={{
          color: 'var(--ea-semantic-color-status-error)',
          fontSize: '0.875rem'
        }}>
            &#9888; Geçerli bir e-posta adresi girin (metin korunur, otomatik temizlenmez).
          </p>
        </DemoFrame>
        <DemoFrame label=":user-valid (confirmed)">
          <label htmlFor="valid-demo" style={{
          display: 'block',
          marginBlockEnd: 'var(--ea-primitive-space-2)'
        }}>
            Şirket unvanı
          </label>
          <input id="valid-demo" type="text" required defaultValue="AEP Teknoloji A.Ş." />
          <p style={{
          color: 'var(--ea-semantic-color-status-success)',
          fontSize: '0.875rem'
        }}>&#10003; Onaylandı</p>
        </DemoFrame>
      </div>
    </Panel>
}`,...s.parameters?.docs?.source}}},c=[`ValidInvalidUserInvalid`]})))()}l();export{s as ValidInvalidUserInvalid,c as __namedExportsOrder,o as default};