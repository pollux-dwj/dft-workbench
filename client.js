window.__ModuleLoader__.load({
  id: '@dsh-local/view-89f2e89a-5ff1-493e-a144-3c16df3ce6d9',
  factory(require) {
    const React = require('react');
    const PLUGIN_ID = '@dsh-local/view-89f2e89a-5ff1-493e-a144-3c16df3ce6d9';
    const PANEL_ID = `${PLUGIN_ID}:dft-research-bench`;
    const SIDEBAR_LABEL = '轻量 DFT 研究台';
    const CSS_TEXT = "/* =========================================================================\n * 轻量 DFT 研究台 · v2\n * Palette: laboratory paper + deep ink + signal teal/blue.\n * All rules are scoped under .dfw-app so the host DSH theme stays intact.\n * ========================================================================= */\n\n.dfw-app {\n  --font-sans: \"Aptos\", \"Segoe UI Variable Text\", \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei UI\", \"Microsoft YaHei\", sans-serif;\n  --font-display: \"Aptos Display\", \"Segoe UI Variable Display\", \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei UI\", \"Microsoft YaHei\", sans-serif;\n  --font-mono: \"Cascadia Code\", \"JetBrains Mono\", \"SF Mono\", Consolas, \"Liberation Mono\", monospace;\n  --ink: #10243a;\n  --ink-2: #1b3a57;\n  --ink-3: #294963;\n  --text: #182d43;\n  --muted: #64778d;\n  --muted-2: #8394a8;\n  --faint: #9eacbc;\n  --line: #e1e8f0;\n  --line-soft: #edf2f7;\n  --paper: #ffffff;\n  --canvas: #f3f6f9;\n  --canvas-2: #eef3f8;\n  --blue: #2457d6;\n  --blue-2: #2563eb;\n  --teal: #0f766e;\n  --amber: #b45309;\n  --red: #b42318;\n  --green: #167a5b;\n  --violet: #6b47c7;\n  --shadow-sm: 0 1px 2px rgba(16, 36, 58, 0.04), 0 4px 14px rgba(16, 36, 58, 0.035);\n  --shadow-md: 0 2px 4px rgba(16, 36, 58, 0.04), 0 14px 34px rgba(16, 36, 58, 0.07);\n  --shadow-lg: 0 30px 90px rgba(7, 19, 34, 0.36);\n  --radius: 20px;\n  --radius-sm: 12px;\n  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);\n\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  height: 100%;\n  min-height: 0;\n  overflow: hidden;\n  background:\n    radial-gradient(1100px 460px at 8% -12%, rgba(37, 99, 235, 0.055), transparent 62%),\n    radial-gradient(900px 420px at 100% 0%, rgba(13, 148, 136, 0.045), transparent 58%),\n    var(--canvas);\n  color: var(--text);\n  font-family: var(--font-sans);\n  font-size: 14px;\n  line-height: 1.55;\n  text-align: left;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  color-scheme: light;\n  isolation: isolate;\n}\n\n.dfw-app *,\n.dfw-app *::before,\n.dfw-app *::after { box-sizing: border-box; }\n\n.dfw-app h1, .dfw-app h2, .dfw-app h3, .dfw-app h4, .dfw-app h5, .dfw-app p, .dfw-app dl, .dfw-app dd, .dfw-app dl, .dfw-app ol, .dfw-app ul { margin: 0; }\n.dfw-app h1, .dfw-app h2, .dfw-app h3, .dfw-app h4 { font-family: var(--font-display); color: var(--ink); font-weight: 660; letter-spacing: -0.012em; line-height: 1.28; }\n.dfw-app p { margin: 0; }\n.dfw-app button, .dfw-app input, .dfw-app select, .dfw-app textarea { font-family: inherit; }\n.dfw-app button { border: 0; background: none; padding: 0; margin: 0; color: inherit; cursor: pointer; text-align: inherit; -webkit-tap-highlight-color: transparent; }\n.dfw-app button:disabled { cursor: not-allowed; }\n.dfw-app a { color: var(--blue-2); text-decoration: none; }\n.dfw-app a:hover { text-decoration: underline; }\n.dfw-app svg { flex: none; }\n.dfw-app code {\n  font-family: var(--font-mono);\n  font-size: 0.9em;\n  background: #eef3f8;\n  color: #2b4a68;\n  border-radius: 5px;\n  padding: 1px 5px;\n}\n.dfw-app pre { margin: 0; }\n.dfw-app :focus { outline: none; }\n.dfw-app :focus-visible { outline: 2px solid var(--blue-2); outline-offset: 2px; border-radius: 6px; }\n.dfw-app ::selection { background: rgba(37, 99, 235, 0.18); }\n\n.dfw-scroll {\n  position: relative;\n  flex: 1;\n  min-height: 0;\n  overflow-x: hidden;\n  overflow-y: auto;\n  scrollbar-width: thin;\n  scrollbar-color: #c6d2df transparent;\n}\n.dfw-scroll::-webkit-scrollbar { width: 10px; height: 10px; }\n.dfw-scroll::-webkit-scrollbar-thumb { background: #c6d2df; border-radius: 99px; border: 3px solid var(--canvas); }\n.dfw-scroll::-webkit-scrollbar-track { background: transparent; }\n\n.dfw-mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }\n.dfw-muted { color: var(--muted); }\n.dfw-muted-text { color: var(--muted-2); }\n.dfw-textlink {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 8px 0 0;\n  border-radius: 0;\n  color: var(--blue-2);\n  font-size: 12px;\n  font-weight: 620;\n  line-height: 1.3;\n  background: none;\n  transition: color 0.15s var(--ease);\n}\n.dfw-textlink:hover { color: #1743ae; }\n.dfw-textlink:hover svg { transform: translateX(2px); }\n.dfw-textlink svg { transition: transform 0.18s var(--ease); }\n.dfw-textlink-sm { padding: 0; font-size: 11px; }\n\n/* ------------------------------------------------------------------ tones */\n.dfw-app .dfw-tone-teal { --tone: #0f766e; --tone-soft: #e4f5f1; --tone-line: #b5e2d9; }\n.dfw-app .dfw-tone-blue { --tone: #2457d6; --tone-soft: #eaf0ff; --tone-line: #c0d2ff; }\n.dfw-app .dfw-tone-green { --tone: #167a5b; --tone-soft: #e6f6f0; --tone-line: #b3e2d1; }\n.dfw-app .dfw-tone-amber { --tone: #b45309; --tone-soft: #fff4e3; --tone-line: #f4d3a4; }\n.dfw-app .dfw-tone-red { --tone: #b42318; --tone-soft: #fdeeec; --tone-line: #f4c5bf; }\n.dfw-app .dfw-tone-violet { --tone: #6b47c7; --tone-soft: #f0ecff; --tone-line: #d5cafa; }\n.dfw-app .dfw-tone-gray { --tone: #61738a; --tone-soft: #f0f4f8; --tone-line: #d8e1ea; }\n.dfw-app .dfw-tone-high { --tone: #b42318; --tone-soft: #fdeeec; --tone-line: #f4c5bf; }\n.dfw-app .dfw-tone-medium { --tone: #b45309; --tone-soft: #fff4e3; --tone-line: #f4d3a4; }\n.dfw-app .dfw-tone-low { --tone: #2457d6; --tone-soft: #eaf0ff; --tone-line: #c0d2ff; }\n.dfw-app .dfw-tone-bg-teal { background: #0f766e; }\n.dfw-app .dfw-tone-bg-blue { background: #2563eb; }\n.dfw-app .dfw-tone-bg-green { background: #167a5b; }\n.dfw-app .dfw-tone-bg-amber { background: #d97706; }\n.dfw-app .dfw-tone-bg-red { background: #d92d20; }\n.dfw-app .dfw-tone-bg-violet { background: #7c5ad3; }\n.dfw-app .dfw-tone-bg-gray { background: #94a3b8; }\n.dfw-app .dfw-tone-text-teal { color: #0f766e; }\n.dfw-app .dfw-tone-text-blue { color: #2457d6; }\n.dfw-app .dfw-tone-text-green { color: #167a5b; }\n.dfw-app .dfw-tone-text-amber { color: #b45309; }\n.dfw-app .dfw-tone-text-red { color: #b42318; }\n.dfw-app .dfw-tone-text-violet { color: #6b47c7; }\n.dfw-app .dfw-tone-text-gray { color: #61738a; }\n\n/* --------------------------------------------------------------- primitives */\n.dfw-card {\n  position: relative;\n  background: var(--paper);\n  border: 1px solid var(--line);\n  border-radius: var(--radius);\n  box-shadow: var(--shadow-sm);\n}\n.dfw-eyebrow, .dfw-card-eyebrow {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #6d8198;\n  font-size: 10px;\n  font-weight: 720;\n  letter-spacing: 0.11em;\n  line-height: 1.4;\n  text-transform: uppercase;\n}\n.dfw-card-eyebrow svg { color: #7c90a6; }\n.dfw-card-eyebrow { margin-bottom: 6px; }\n\n.dfw-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 6px;\n  background: var(--tone-soft, #f0f4f8);\n  color: var(--tone, #61738a);\n  font-size: 10.5px;\n  font-weight: 650;\n  line-height: 1.55;\n  white-space: nowrap;\n}\n.dfw-dotbadge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--tone, #61738a);\n  font-size: 11px;\n  font-weight: 650;\n  line-height: 1.4;\n  white-space: nowrap;\n}\n.dfw-dotbadge > i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; box-shadow: 0 0 0 2px var(--tone-soft, #eef2f7); flex: none; }\n.dfw-conf {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 99px;\n  background: var(--tone-soft, #f0f4f8);\n  color: var(--tone, #61738a);\n  font-size: 10px;\n  font-weight: 650;\n  line-height: 1.55;\n  white-space: nowrap;\n}\n.dfw-conf > i { width: 5px; height: 5px; border-radius: 50%; background: currentColor; flex: none; }\n.dfw-count-pill {\n  display: inline-flex;\n  align-items: center;\n  padding: 3px 9px;\n  border-radius: 99px;\n  background: var(--tone-soft, #f0f4f8);\n  color: var(--tone, #61738a);\n  font-size: 10.5px;\n  font-weight: 650;\n  white-space: nowrap;\n}\n.dfw-ai-tag {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 2px 6px;\n  border-radius: 6px;\n  background: #f0ecff;\n  color: #6b47c7;\n  font-size: 10px;\n  font-weight: 650;\n  white-space: nowrap;\n}\n.dfw-project-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  max-width: 100%;\n  padding: 2px 8px;\n  border-radius: 99px;\n  background: var(--pc-soft, #eef2f7);\n  color: var(--pc, #475569);\n  font-size: 10.5px;\n  font-weight: 650;\n  line-height: 1.55;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dfw-project-chip > i { width: 6px; height: 6px; border-radius: 50%; background: var(--pc, #475569); flex: none; }\n.dfw-hashtag { color: #7a8da2; font-size: 10.5px; line-height: 1.5; white-space: nowrap; }\n.dfw-tag {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 7px;\n  border-radius: 6px;\n  background: #f1f5f9;\n  color: #5a7088;\n  font-size: 10.5px;\n  line-height: 1.5;\n  white-space: nowrap;\n}\n.dfw-tagrow { display: flex; flex-wrap: wrap; gap: 5px; }\n.dfw-topic-tag {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 100%;\n  padding: 2px 6px;\n  border-radius: 6px;\n  background: #e9f6f3;\n  color: #0e6f67;\n  font-size: 10px;\n  font-weight: 550;\n  line-height: 1.55;\n}\n.dfw-topic-tag.is-empty { background: #f1f5f9; color: #8a9aac; }\n.dfw-title-count {\n  display: inline-grid;\n  place-items: center;\n  min-width: 22px;\n  height: 22px;\n  padding: 0 6px;\n  border-radius: 99px;\n  background: #eef3f8;\n  color: #5f738a;\n  font-size: 11px;\n  font-weight: 650;\n  vertical-align: 3px;\n}\n.dfw-title-dot { color: #b9c5d2; font-weight: 400; }\n\n/* ------------------------------------------------------------------ buttons */\n.dfw-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 9px 15px;\n  border: 1px solid transparent;\n  border-radius: 10px;\n  background: #fff;\n  color: #2c455f;\n  font-size: 12.5px;\n  font-weight: 620;\n  line-height: 1.25;\n  white-space: nowrap;\n  text-decoration: none;\n  transition: background 0.16s var(--ease), border-color 0.16s var(--ease), color 0.16s var(--ease), box-shadow 0.16s var(--ease), transform 0.16s var(--ease);\n}\n.dfw-btn:hover { transform: translateY(-1px); }\n.dfw-btn:active { transform: translateY(0); }\n.dfw-btn-primary {\n  background: linear-gradient(135deg, #1e4fd0 0%, #2563eb 55%, #1d76e8 100%);\n  color: #fff;\n  box-shadow: 0 5px 14px rgba(37, 99, 235, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.16);\n}\n.dfw-btn-primary:hover { box-shadow: 0 8px 20px rgba(37, 99, 235, 0.3); filter: brightness(1.04); }\n.dfw-btn-ghost { background: #fff; border-color: #d7e1eb; color: #33506b; box-shadow: 0 1px 2px rgba(16, 36, 58, 0.03); }\n.dfw-btn-ghost:hover { background: #f6f9fc; border-color: #bfd0e0; color: var(--ink); }\n.dfw-btn-quiet { background: transparent; color: #526a82; }\n.dfw-btn-quiet:hover { background: #eef4f9; color: var(--ink); }\n.dfw-btn-danger { background: linear-gradient(135deg, #b42318, #cf3a2b); color: #fff; box-shadow: 0 5px 14px rgba(180, 35, 24, 0.2); }\n.dfw-btn-danger:hover { filter: brightness(1.05); box-shadow: 0 8px 20px rgba(180, 35, 24, 0.25); }\n.dfw-btn-ghost.dfw-btn-danger { background: #fff; color: #b42318; border-color: #f0c7c2; box-shadow: none; }\n.dfw-btn-ghost.dfw-btn-danger:hover { background: #fef2f1; border-color: #e6a8a0; }\n.dfw-btn-sm { padding: 6px 10px; border-radius: 9px; font-size: 11.5px; gap: 5px; }\n.dfw-btn-block { width: 100%; }\n.dfw-btn:disabled, .dfw-btn[disabled], .dfw-btn-disabled, .dfw-app .is-loading[disabled] {\n  opacity: 0.48;\n  cursor: not-allowed;\n  transform: none;\n  box-shadow: none;\n  filter: none;\n}\n.dfw-btn.is-loading svg, .dfw-app .is-spinning { animation: dfw-spin 1.1s linear infinite; }\n.dfw-iconbtn {\n  display: inline-grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  color: #657a91;\n  background: transparent;\n  transition: background 0.15s var(--ease), color 0.15s var(--ease), border-color 0.15s var(--ease);\n}\n.dfw-iconbtn:hover { background: #eef4f9; color: var(--ink); }\n.dfw-iconbtn-bordered { border: 1px solid #d7e1eb; background: #fff; }\n.dfw-iconbtn-bordered:hover { border-color: #bfd0e0; background: #f6f9fc; }\n.dfw-iconbtn-danger:hover { background: #fdeeec; color: #b42318; }\n.dfw-copybtn {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 8px;\n  border-radius: 7px;\n  color: #9bc1ff;\n  font-size: 10.5px;\n  font-weight: 600;\n  transition: background 0.15s var(--ease);\n}\n.dfw-copybtn:hover { background: rgba(255, 255, 255, 0.1); color: #fff; }\n.dfw-copyicon { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 6px; color: #8598ac; flex: none; }\n.dfw-copyicon:hover { background: #e8f0f9; color: var(--blue-2); }\n\n/* -------------------------------------------------------------------- forms */\n.dfw-input, .dfw-textarea, .dfw-select {\n  width: 100%;\n  min-width: 0;\n  border: 1px solid #d5e0eb;\n  border-radius: 10px;\n  background: #fff;\n  color: var(--text);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  line-height: 1.45;\n  padding: 9px 12px;\n  transition: border-color 0.16s var(--ease), box-shadow 0.16s var(--ease), background 0.16s var(--ease);\n}\n.dfw-input::placeholder, .dfw-textarea::placeholder { color: #a0adbc; }\n.dfw-input:hover, .dfw-textarea:hover, .dfw-select:hover { border-color: #bfd0e1; }\n.dfw-input:focus, .dfw-textarea:focus, .dfw-select:focus {\n  outline: none;\n  border-color: #4d86ed;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);\n  background: #fff;\n}\n.dfw-app input[type=\"search\"]::-webkit-search-cancel-button { -webkit-appearance: none; }\n.dfw-textarea { resize: vertical; min-height: 82px; line-height: 1.68; }\n.dfw-select {\n  appearance: none;\n  -webkit-appearance: none;\n  padding-right: 30px;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7f96' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\");\n  background-repeat: no-repeat;\n  background-position: right 10px center;\n  cursor: pointer;\n  text-overflow: ellipsis;\n}\n.dfw-input-mono { font-family: var(--font-mono); font-size: 11.5px; letter-spacing: -0.01em; }\n.dfw-app input[type=\"checkbox\"], .dfw-app input[type=\"radio\"] { accent-color: var(--blue-2); }\n\n.dfw-form { display: flex; flex-direction: column; gap: 14px; }\n.dfw-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 16px; }\n.dfw-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; color: #30465e; font-size: 12px; font-weight: 600; line-height: 1.45; }\n.dfw-field > span, .dfw-fieldlabel { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px; color: #2c4259; font-size: 12px; font-weight: 650; }\n.dfw-field > span em, .dfw-fieldlabel em { font-style: normal; font-weight: 450; font-size: 10.5px; color: #8a9aad; }\n.dfw-field small { color: #7d8fa4; font-size: 10.5px; line-height: 1.65; font-weight: 450; }\n.dfw-field-wide { grid-column: 1 / -1; }\n.dfw-field-title { gap: 7px; }\n.dfw-title-input { font-family: var(--font-display); font-size: 18px; font-weight: 650; letter-spacing: -0.01em; padding: 11px 13px; }\n.dfw-form-hint { display: flex; align-items: flex-start; gap: 7px; color: #73869b; font-size: 11px; line-height: 1.65; font-weight: 450; }\n.dfw-form-hint svg { margin-top: 2px; color: #7e94ab; }\n.dfw-form-error, .dfw-srv-error {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 10px 12px;\n  border: 1px solid #f2c9c3;\n  border-radius: 10px;\n  background: #fef2f0;\n  color: #98291f;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 1.6;\n}\n.dfw-form-error svg, .dfw-srv-error svg { margin-top: 2px; flex: none; }\n.dfw-form-foot { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; padding-top: 12px; border-top: 1px solid var(--line-soft); }\n.dfw-form-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-left: auto; }\n.dfw-warningbox {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 10px 12px;\n  border: 1px solid #f5d6ad;\n  border-radius: 10px;\n  background: #fff8ed;\n  color: #8b5511;\n  font-size: 11.5px;\n  line-height: 1.65;\n}\n.dfw-warningbox svg { margin-top: 2px; flex: none; }\n\n.dfw-segment { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border-radius: 11px; background: #edf2f7; }\n.dfw-segment-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 11px;\n  border-radius: 8px;\n  color: #5d7289;\n  font-size: 11.5px;\n  font-weight: 600;\n  line-height: 1.5;\n  white-space: nowrap;\n  transition: background 0.15s var(--ease), color 0.15s var(--ease), box-shadow 0.15s var(--ease);\n}\n.dfw-segment-btn > span {\n  display: inline-grid;\n  place-items: center;\n  min-width: 17px;\n  height: 17px;\n  padding: 0 4px;\n  border-radius: 99px;\n  background: rgba(15, 36, 58, 0.07);\n  color: #71859b;\n  font-size: 9.5px;\n  font-weight: 650;\n  font-variant-numeric: tabular-nums;\n}\n.dfw-segment-btn:hover { color: var(--ink); }\n.dfw-segment-btn.is-active { background: #fff; color: var(--ink); box-shadow: 0 1px 4px rgba(16, 36, 58, 0.13); }\n.dfw-segment-btn.is-active > span { background: #e7efff; color: #2457d6; }\n\n.dfw-searchbox {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 230px;\n  height: 36px;\n  padding: 0 10px;\n  border: 1px solid #d5e0eb;\n  border-radius: 10px;\n  background: #fff;\n  color: #8092a6;\n  transition: border-color 0.16s var(--ease), box-shadow 0.16s var(--ease);\n}\n.dfw-searchbox:focus-within { border-color: #4d86ed; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.11); }\n.dfw-searchbox input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--text); font-size: 12px; line-height: 1.4; }\n.dfw-searchbox input::placeholder { color: #9eacbc; }\n\n.dfw-inline-select { display: inline-flex; align-items: center; gap: 7px; color: #778a9f; font-size: 10.5px; font-weight: 550; white-space: nowrap; }\n.dfw-inline-select .dfw-select { width: auto; max-width: 240px; height: 34px; padding-top: 0; padding-bottom: 0; font-size: 11.5px; border-radius: 9px; }\n.dfw-inline-select > span { flex: none; }\n\n/* ------------------------------------------------------------------ layout */\n.dfw-main { flex: 1; width: 100%; }\n.dfw-view {\n  width: 100%;\n  max-width: 1560px;\n  margin: 0 auto;\n  padding: 28px 34px 40px;\n}\n.dfw-pagehead { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; margin-bottom: 20px; }\n.dfw-pagehead > div:first-child { min-width: 0; }\n.dfw-pagehead h1 { margin-top: 3px; font-size: clamp(25px, 2.2vw, 31px); font-weight: 690; letter-spacing: -0.028em; color: #0d2137; }\n.dfw-pagesub { max-width: 860px; margin-top: 7px; color: #65798f; font-size: 12.5px; line-height: 1.7; }\n.dfw-pagehead-actions { display: flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 7px; padding-bottom: 2px; flex: none; }\n\n.dfw-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 7px; padding: 46px 24px; text-align: center; }\n.dfw-empty-icon {\n  display: grid;\n  place-items: center;\n  width: 58px;\n  height: 58px;\n  margin-bottom: 4px;\n  border-radius: 18px;\n  background: linear-gradient(145deg, #eef4fa, #e4edf6);\n  color: #6c8299;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.8), 0 8px 18px rgba(16, 36, 58, 0.06);\n}\n.dfw-empty h3 { font-size: 16px; font-weight: 650; color: #1a3149; }\n.dfw-empty p { max-width: 440px; color: #70839a; font-size: 12px; line-height: 1.7; }\n.dfw-empty-actions { display: flex; align-items: center; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 8px; }\n.dfw-render-error { display: flex; align-items: center; gap: 12px; padding: 18px 20px; color: #98291f; }\n.dfw-render-error h2 { font-size: 15px; color: #7e2017; margin-bottom: 3px; }\n.dfw-render-error p { font-size: 12px; color: #8e554f; }\n.dfw-render-error .dfw-btn { margin-left: auto; }\n.dfw-card > .dfw-empty { width: 100%; }\n\n/* --------------------------------------------------------------- top & foot */\n.dfw-topbar {\n  position: sticky;\n  top: 0;\n  z-index: 60;\n  background: rgba(252, 253, 255, 0.86);\n  border-bottom: 1px solid rgba(214, 224, 235, 0.8);\n  -webkit-backdrop-filter: saturate(1.45) blur(18px);\n  backdrop-filter: saturate(1.45) blur(18px);\n}\n.dfw-topbar-inner {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  width: 100%;\n  max-width: 1560px;\n  min-height: 68px;\n  margin: 0 auto;\n  padding: 8px 34px;\n}\n.dfw-brand { display: inline-flex; align-items: center; gap: 11px; flex: none; border-radius: 12px; padding: 2px; }\n.dfw-brand-mark {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  background: linear-gradient(145deg, #0e2a44 0%, #104257 55%, #0f766e 130%);\n  color: #d9f5ef;\n  box-shadow: 0 7px 16px rgba(15, 55, 83, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.2);\n}\n.dfw-brand-text { display: flex; flex-direction: column; gap: 1px; }\n.dfw-brand-text strong { color: #0f263e; font-family: var(--font-display); font-size: 15.5px; font-weight: 690; letter-spacing: -0.015em; line-height: 1.3; white-space: nowrap; }\n.dfw-brand-text small { color: #7f91a5; font-size: 9.5px; font-weight: 550; letter-spacing: 0.035em; line-height: 1.4; white-space: nowrap; }\n.dfw-nav { display: flex; align-items: center; justify-content: center; gap: 2px; flex: 1; min-width: 0; }\n.dfw-navbtn {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 7px 10px;\n  border-radius: 9px;\n  color: #5c7289;\n  font-size: 12px;\n  font-weight: 580;\n  line-height: 1.5;\n  white-space: nowrap;\n  transition: background 0.15s var(--ease), color 0.15s var(--ease);\n}\n.dfw-navbtn svg { color: #8295aa; transition: color 0.15s var(--ease); }\n.dfw-navbtn > em {\n  display: inline-grid;\n  place-items: center;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 99px;\n  background: #eaf0f6;\n  color: #5f738a;\n  font-size: 9px;\n  font-style: normal;\n  font-weight: 700;\n}\n.dfw-navbtn:hover { background: #f0f4f9; color: #17324c; }\n.dfw-navbtn.is-active { background: #eaf1fe; color: #1c47b8; font-weight: 650; }\n.dfw-navbtn.is-active svg { color: #2457d6; }\n.dfw-navbtn.is-active > em { background: #d3e1ff; color: #1c47b8; }\n.dfw-topbar-actions { display: flex; align-items: center; gap: 6px; flex: none; }\n.dfw-syncpill {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 5px 9px;\n  border: 1px solid transparent;\n  border-radius: 10px;\n  color: #587089;\n  transition: background 0.15s var(--ease), border-color 0.15s var(--ease);\n}\n.dfw-syncpill:hover { background: #f0f5fa; border-color: #dfe8f1; }\n.dfw-syncpill > svg { color: #6c8299; }\n.dfw-syncpill > span { display: flex; flex-direction: column; align-items: flex-start; line-height: 1.25; }\n.dfw-syncpill strong { color: #344f69; font-size: 10.5px; font-weight: 650; white-space: nowrap; }\n.dfw-syncpill small { color: #8a9bae; font-size: 9.5px; white-space: nowrap; }\n.dfw-syncpill.is-busy > svg { animation: dfw-spin 1.1s linear infinite; }\n.dfw-syncpill.is-error { border-color: #f3cfc9; background: #fef5f3; }\n.dfw-syncpill.is-error strong { color: #a62e21; }\n.dfw-topicon { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 9px; color: #6b8096; transition: background 0.15s var(--ease), color 0.15s var(--ease); }\n.dfw-topicon:hover { background: #eef4f9; color: #1d4268; }\n.dfw-topagent {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 11px;\n  border: 1px solid #d4e0f6;\n  border-radius: 9px;\n  background: linear-gradient(135deg, #f2f7ff, #f5f2ff);\n  color: #2e50a8;\n  font-size: 11.5px;\n  font-weight: 650;\n  white-space: nowrap;\n  transition: border-color 0.15s var(--ease), box-shadow 0.15s var(--ease);\n}\n.dfw-topagent:hover { border-color: #aec6f6; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.12); }\n.dfw-topagent svg { color: #6b47c7; }\n\n.dfw-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  flex-wrap: wrap;\n  max-width: 1560px;\n  margin: 0 auto;\n  padding: 18px 34px 24px;\n  color: #8a9bae;\n  font-size: 10.5px;\n  line-height: 1.6;\n}\n.dfw-footer-left, .dfw-footer-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }\n.dfw-footer-left { gap: 6px; color: #60778f; font-weight: 600; }\n.dfw-footer-left em { font-style: normal; font-weight: 450; color: #92a1b3; padding-left: 8px; border-left: 1px solid #d7e0ea; }\n.dfw-footer-right > span { display: inline-flex; align-items: center; gap: 4px; }\n.dfw-footer-right svg { color: #8ea0b4; }\n\n/* --------------------------------------------------------------- overlays */\n.dfw-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 900;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n}\n.dfw-overlay-scrim {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(7, 19, 34, 0.56);\n  -webkit-backdrop-filter: blur(5px) saturate(0.9);\n  backdrop-filter: blur(5px) saturate(0.9);\n  cursor: default;\n  animation: dfw-scrim-in 0.22s ease both;\n}\n.dfw-overlay-panel {\n  position: relative;\n  z-index: 1;\n  width: min(880px, 100%);\n  max-height: calc(100vh - 48px);\n  overflow: auto;\n  padding: 26px 30px 28px;\n  border: 1px solid rgba(255, 255, 255, 0.65);\n  border-radius: 22px;\n  background: #fff;\n  box-shadow: var(--shadow-lg), 0 0 0 1px rgba(255, 255, 255, 0.5) inset;\n  scrollbar-width: thin;\n  scrollbar-color: #ccd8e5 transparent;\n  animation: dfw-panel-in 0.28s var(--ease) both;\n}\n.dfw-overlay-panel::-webkit-scrollbar { width: 9px; }\n.dfw-overlay-panel::-webkit-scrollbar-thumb { background: #ccd8e5; border-radius: 99px; border: 2px solid #fff; }\n.dfw-overlay-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }\n.dfw-overlay-top-right { display: flex; align-items: center; gap: 10px; min-width: 0; }\n.dfw-overlay-kicker { color: #8798ab; font-family: var(--font-mono); font-size: 9.5px; font-weight: 500; letter-spacing: 0.06em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.dfw-back {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin-left: -8px;\n  padding: 5px 8px;\n  border-radius: 8px;\n  color: #546b83;\n  font-size: 11.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  transition: background 0.15s var(--ease), color 0.15s var(--ease);\n}\n.dfw-back:hover { background: #f1f5fa; color: var(--ink); }\n.dfw-overlay-task .dfw-overlay-panel { width: min(1240px, 100%); padding: 24px 28px 24px; }\n.dfw-overlay-compare .dfw-overlay-panel { width: min(1280px, 100%); padding: 24px 28px 26px; }\n.dfw-overlay-composer .dfw-overlay-panel { width: min(820px, 100%); padding: 26px 32px 28px; }\n.dfw-overlay-help .dfw-overlay-panel { width: min(1060px, 100%); padding: 26px 32px 28px; }\n.dfw-overlay-confirm .dfw-overlay-panel { width: min(680px, 100%); padding: 26px 28px 24px; }\n.dfw-knowledge-panel { width: min(880px, 100%) !important; padding: 26px 34px 30px; }\n\n/* ------------------------------------------------------------------- help */\n.dfw-help-head { margin-bottom: 16px; }\n.dfw-help-head h2 { margin-top: 2px; font-size: 25px; letter-spacing: -0.02em; }\n.dfw-help-head p { max-width: 760px; margin-top: 6px; color: #63788e; font-size: 12.5px; line-height: 1.7; }\n.dfw-help-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 11px; }\n.dfw-help-card { padding: 15px 17px; border: 1px solid #e4ebf3; border-radius: 14px; background: #fbfdff; }\n.dfw-help-card-wide { grid-column: 1 / -1; }\n.dfw-help-ic { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: #eaf2ff; color: #2563eb; }\n.dfw-help-card h3 { margin: 8px 0 5px; font-size: 13.5px; font-weight: 650; }\n.dfw-help-card p { color: #536a82; font-size: 11.5px; line-height: 1.75; }\n.dfw-help-card p + p { margin-top: 5px; }\n.dfw-help-card code { background: #eef3f8; font-size: 10.5px; }\n.dfw-help-foot { display: flex; justify-content: flex-end; margin-top: 16px; }\n\n/* -------------------------------------------------------- confirm and forms */\n.dfw-confirm-head { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px; }\n.dfw-confirm-icon { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 14px; background: var(--tone-soft, #eaf0ff); color: var(--tone, #2457d6); flex: none; }\n.dfw-confirm-head > div:nth-child(2) { flex: 1; min-width: 0; }\n.dfw-confirm-head h2 { margin-top: 2px; font-size: 20px; letter-spacing: -0.015em; }\n.dfw-confirm-head > .dfw-iconbtn { margin: -4px -6px 0 0; flex: none; }\n.dfw-confirm-body { display: flex; flex-direction: column; gap: 11px; font-size: 12.5px; line-height: 1.75; color: #3e566e; }\n.dfw-confirm-body p strong { color: #142d45; font-weight: 650; }\n.dfw-confirm-planchip { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 10px; border: 1px solid #e5edf5; border-radius: 10px; background: #f9fbfd; color: #263f57; font-size: 12px; font-weight: 600; }\n.dfw-confirm-planchip em { margin-left: auto; color: #60768d; font-style: normal; font-family: var(--font-mono); font-size: 10.5px; }\n.dfw-confirm-quote { padding: 11px 13px; border-left: 3px solid #9dbcf7; border-radius: 0 10px 10px 0; background: #f6f9ff; }\n.dfw-confirm-quote strong { display: block; margin-bottom: 3px; }\n.dfw-confirm-quote p { white-space: pre-wrap; color: #536a80; font-size: 11.5px; line-height: 1.7; }\n.dfw-commandbox { position: relative; padding: 12px 14px; border-radius: 12px; background: #0e1f33; color: #d5e2ee; overflow: hidden; }\n.dfw-commandbox-label { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; margin-bottom: 7px; color: #9cb1c7; font-size: 10px; font-weight: 600; letter-spacing: 0.03em; }\n.dfw-commandbox-label span { color: #6f8aa4; font-weight: 450; margin-left: auto; }\n.dfw-command { padding: 0 0 5px; padding-right: 90px; color: #d7ecff; font-family: var(--font-mono); font-size: 11.5px; line-height: 1.65; white-space: pre-wrap; word-break: break-word; }\n.dfw-commandbox .dfw-copybtn { position: absolute; right: 10px; bottom: 9px; }\n.dfw-previewbox { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 12px 13px; border: 1px solid #e2eaf3; border-radius: 12px; background: #fbfcfe; }\n.dfw-previewhead { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; width: 100%; }\n.dfw-previewtitle { display: inline-flex; align-items: center; gap: 5px; color: #304b66; font-size: 11.5px; font-weight: 650; }\n.dfw-preview-state { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; font-weight: 650; }\n.dfw-preview-state.is-loading { color: #2457d6; }\n.dfw-preview-state.is-loading svg { animation: dfw-spin 1.1s linear infinite; }\n.dfw-preview-state.is-ok { color: #167a5b; }\n.dfw-preview-state.is-fail { color: #b42318; }\n.dfw-preview-wait { color: #73879d; font-size: 11px; }\n.dfw-terminal { width: 100%; max-height: 230px; overflow: auto; padding: 10px 12px; border-radius: 10px; background: #0d1d30; color: #cfe1f1; font-family: var(--font-mono); font-size: 10.5px; line-height: 1.65; white-space: pre-wrap; word-break: break-word; }\n.dfw-confirm-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-top: 15px; padding-top: 12px; border-top: 1px solid var(--line-soft); }\n.dfw-confirm-foot-note { display: inline-flex; align-items: flex-start; gap: 5px; max-width: 360px; color: #7a8da2; font-size: 10.5px; line-height: 1.55; }\n.dfw-confirm-foot-note svg { margin-top: 2px; flex: none; }\n.dfw-confirm-foot .dfw-form-actions { margin-left: auto; }\n\n/* ------------------------------------------------------------------ toast */\n.dfw-toast {\n  position: fixed;\n  left: 50%;\n  bottom: 26px;\n  z-index: 1400;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  max-width: min(560px, calc(100vw - 32px));\n  padding: 10px 12px 10px 14px;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  border-radius: 12px;\n  background: rgba(11, 28, 46, 0.95);\n  color: #eff6ff;\n  box-shadow: 0 14px 40px rgba(7, 19, 34, 0.3);\n  font-size: 12px;\n  line-height: 1.55;\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  transform: translateX(-50%);\n  animation: dfw-toast-in 0.28s var(--ease) both;\n}\n.dfw-toast > svg { color: #7ee3c8; }\n.dfw-toast.is-error { background: rgba(98, 22, 16, 0.96); border-color: rgba(255, 200, 192, 0.18); }\n.dfw-toast.is-error > svg { color: #ffb7ac; }\n.dfw-toast.is-info > svg { color: #9cc4ff; }\n.dfw-toast > span { min-width: 0; overflow-wrap: anywhere; }\n.dfw-toast-close { display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 7px; color: #b9c9db; flex: none; }\n.dfw-toast-close:hover { background: rgba(255, 255, 255, 0.12); color: #fff; }\n\n/* ------------------------------------------------------------- boot states */\n.dfw-boot { display: flex; align-items: center; justify-content: center; flex: 1; min-height: 420px; padding: 30px; }\n.dfw-boot-card { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; max-width: 420px; padding: 34px 36px; border: 1px solid var(--line); border-radius: 22px; background: #fff; box-shadow: var(--shadow-md); }\n.dfw-boot-mark { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 15px; background: linear-gradient(145deg, #0e2a44, #0f766e); color: #d9f5ef; margin-bottom: 4px; animation: dfw-boot-pulse 1.8s ease-in-out infinite; }\n.dfw-boot-card h2 { font-size: 17px; }\n.dfw-boot-card p { color: #71849a; font-size: 12px; line-height: 1.7; }\n.dfw-spinner { display: inline-grid; place-items: center; animation: dfw-spin 2.6s linear infinite; }\n.dfw-boot-progress { width: 180px; height: 4px; overflow: hidden; border-radius: 99px; background: #e9eff5; margin-top: 6px; }\n.dfw-boot-progress i { display: block; width: 42%; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #2563eb, #2bb7a8); animation: dfw-load-slide 1.35s ease-in-out infinite; }\n.dfw-boot-actions { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-top: 8px; }\n.dfw-boot .dfw-render-error { flex-direction: column; text-align: center; }\n\n/* --------------------------------------------------------- animations/base */\n@keyframes dfw-spin { to { transform: rotate(360deg); } }\n/* Deliberately no animation on .dfw-view: an animated/transformed view becomes\n   the containing block and a stacking context for position:fixed overlays\n   rendered inside it (conclusion/memo editors), clipping them to the view area\n   and trapping their z-index below .dfw-topbar. Keeping the view transform-free\n   and animation-free makes those overlays viewport-fixed and clickable. */\n@keyframes dfw-scrim-in { from { opacity: 0; } to { opacity: 1; } }\n@keyframes dfw-panel-in { from { opacity: 0; transform: translateY(10px) scale(0.985); } to { opacity: 1; transform: translateY(0) scale(1); } }\n@keyframes dfw-toast-in { from { opacity: 0; transform: translate(-50%, 10px); } to { opacity: 1; transform: translate(-50%, 0); } }\n@keyframes dfw-boot-pulse { 0%, 100% { transform: translateY(0); box-shadow: 0 6px 16px rgba(15, 55, 83, 0.2); } 50% { transform: translateY(-3px); box-shadow: 0 14px 24px rgba(15, 55, 83, 0.24); } }\n@keyframes dfw-load-slide { 0% { transform: translateX(-120%); } 100% { transform: translateX(340%); } }\n@keyframes dfw-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }\n@keyframes dfw-caret { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }\n\n@media (prefers-reduced-motion: reduce) {\n  .dfw-app *, .dfw-app *::before, .dfw-app *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }\n}\n\n/* =========================================================================\n * Overview — paper-and-ink hero, live KPI strip, convergence chart,\n * attention queue and the next-submission timeline.\n * ========================================================================= */\n\n.dfw-view-overview { padding-top: 26px; }\n\n/* ------------------------------------------------------------------ hero */\n.dfw-hero {\n  position: relative;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 318px;\n  gap: 26px;\n  overflow: hidden;\n  padding: 28px 30px 24px;\n  border-radius: 26px;\n  background:\n    radial-gradient(680px 280px at 88% 6%, rgba(34, 197, 165, 0.19), transparent 63%),\n    radial-gradient(520px 260px at 60% 112%, rgba(59, 130, 246, 0.22), transparent 66%),\n    linear-gradient(118deg, #0b2138 0%, #0e2b44 43%, #103953 78%, #0e4251 100%);\n  color: #fff;\n  box-shadow: 0 18px 46px rgba(9, 31, 52, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.08);\n  isolation: isolate;\n}\n.dfw-hero::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.045), transparent 30%);\n  pointer-events: none;\n}\n.dfw-hero::after {\n  content: \"\";\n  position: absolute;\n  right: -90px;\n  bottom: -130px;\n  z-index: -1;\n  width: 380px;\n  height: 380px;\n  border-radius: 50%;\n  border: 1px solid rgba(143, 225, 217, 0.13);\n  box-shadow: 0 0 0 42px rgba(143, 225, 217, 0.03), 0 0 0 92px rgba(143, 225, 217, 0.025);\n  pointer-events: none;\n}\n.dfw-hero-gridlines {\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  background-image: linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);\n  background-size: 42px 42px;\n  -webkit-mask-image: radial-gradient(ellipse 88% 120% at 80% 10%, #000 5%, transparent 72%);\n  mask-image: radial-gradient(ellipse 88% 120% at 80% 10%, #000 5%, transparent 72%);\n  pointer-events: none;\n}\n.dfw-hero-main { min-width: 0; }\n.dfw-hero-top { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; }\n.dfw-hero-top .dfw-eyebrow { color: rgba(221, 238, 252, 0.73); font-size: 10px; }\n.dfw-hero-date { color: rgba(169, 196, 219, 0.8); font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.01em; }\n.dfw-live {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 9px;\n  border: 1px solid rgba(163, 229, 209, 0.18);\n  border-radius: 99px;\n  background: rgba(45, 212, 191, 0.09);\n  color: #b7f1e1;\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 1.55;\n  white-space: nowrap;\n}\n.dfw-run-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #5eead4;\n  box-shadow: 0 0 0 3px rgba(94, 234, 212, 0.13);\n  animation: dfw-pulse 2s ease-in-out infinite;\n  flex: none;\n}\n.dfw-hero h1 {\n  max-width: 830px;\n  margin: 12px 0 0;\n  color: #f8fbff;\n  font-family: var(--font-display);\n  font-size: clamp(27px, 3.1vw, 39px);\n  font-weight: 650;\n  line-height: 1.3;\n  letter-spacing: -0.03em;\n  text-wrap: balance;\n}\n.dfw-hero-em {\n  background: linear-gradient(100deg, #79eddc 0%, #9de4ff 65%, #b6d4ff 100%);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  white-space: nowrap;\n}\n.dfw-hero-sub { max-width: 690px; margin-top: 10px; color: rgba(216, 232, 247, 0.72); font-size: 12.5px; line-height: 1.75; }\n.dfw-hero-sub strong { color: #e8f6ff; font-weight: 620; }\n.dfw-hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 18px; }\n.dfw-hero-btn, .dfw-hero-ghost {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 9px 14px;\n  border: 1px solid transparent;\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 630;\n  line-height: 1.25;\n  white-space: nowrap;\n  transition: transform 0.16s var(--ease), background 0.16s var(--ease), border-color 0.16s var(--ease), box-shadow 0.16s var(--ease);\n}\n.dfw-hero-btn { background: #f5faff; color: #0f2b45; box-shadow: 0 7px 18px rgba(0, 12, 27, 0.25), inset 0 1px 0 #fff; }\n.dfw-hero-btn:hover { transform: translateY(-1px); background: #fff; box-shadow: 0 10px 22px rgba(0, 12, 27, 0.3); }\n.dfw-hero-btn svg { color: #0f766e; }\n.dfw-hero-ghost { border-color: rgba(206, 230, 247, 0.2); background: rgba(255, 255, 255, 0.055); color: #dcedfa; }\n.dfw-hero-ghost:hover { transform: translateY(-1px); background: rgba(255, 255, 255, 0.11); border-color: rgba(206, 230, 247, 0.34); }\n.dfw-hero-foot { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; margin-top: 19px; color: rgba(173, 199, 220, 0.72); font-size: 10px; line-height: 1.6; }\n.dfw-hero-sep { width: 1px; height: 10px; background: rgba(203, 225, 243, 0.2); margin: 0 3px; }\n.dfw-sync-state { display: inline-flex; align-items: center; gap: 5px; color: #c1d7e9; font-size: 10px; font-weight: 500; white-space: nowrap; }\n.dfw-sync-state svg { color: #83dace; }\n.dfw-sync-state.is-error { color: #ffc8c0; }\n.dfw-sync-state.is-error svg { color: #ff9d91; }\n\n.dfw-hero-side {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  min-width: 0;\n  padding: 15px 16px 12px;\n  border: 1px solid rgba(196, 225, 245, 0.14);\n  border-radius: 19px;\n  background: linear-gradient(160deg, rgba(255, 255, 255, 0.085), rgba(255, 255, 255, 0.028));\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.dfw-hero-side .dfw-eyebrow { color: rgba(215, 234, 249, 0.67); }\n.dfw-donut-wrap { position: relative; display: flex; align-items: center; justify-content: center; margin: 2px auto 4px; }\n.dfw-donut { width: 168px; height: 168px; display: block; }\n.dfw-donut-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }\n.dfw-donut-center strong { color: #f5fbff; font-family: var(--font-display); font-size: 28px; font-weight: 650; line-height: 1.05; letter-spacing: -0.025em; font-variant-numeric: tabular-nums; }\n.dfw-donut-center span { margin-top: 3px; color: rgba(194, 218, 238, 0.68); font-size: 9.5px; line-height: 1.4; }\n.dfw-donut-legend { display: flex; flex-direction: column; gap: 5px; margin-top: 1px; }\n.dfw-legend-item { display: flex; align-items: center; gap: 6px; color: rgba(219, 234, 248, 0.83); font-size: 10px; line-height: 1.5; }\n.dfw-legend-item > i { width: 6px; height: 6px; border-radius: 50%; background: var(--tone, #5eead4); flex: none; }\n.dfw-legend-item > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.dfw-legend-item > strong { margin-left: auto; color: #f0f8ff; font-family: var(--font-mono); font-size: 9.5px; font-weight: 500; }\n.dfw-legend-item > em { color: rgba(188, 213, 235, 0.62); font-style: normal; font-size: 9.5px; font-family: var(--font-mono); }\n.dfw-hero-sidefoot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 9px; padding-top: 9px; border-top: 1px solid rgba(190, 218, 240, 0.13); color: rgba(193, 216, 237, 0.75); font-size: 9.5px; line-height: 1.5; }\n.dfw-hero-sidefoot strong { color: #ecf8ff; font-weight: 600; }\n.dfw-hero-sidefoot em { color: #9edbd1; font-style: normal; }\n\n/* ------------------------------------------------------------------ KPIs */\n.dfw-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: 14px; }\n.dfw-kpi {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  overflow: hidden;\n  gap: 4px;\n  width: 100%;\n  padding: 15px 17px 13px;\n  border: 1px solid var(--line);\n  border-radius: 18px;\n  background: #fff;\n  box-shadow: var(--shadow-sm);\n  text-align: left;\n  transition: transform 0.18s var(--ease), box-shadow 0.18s var(--ease), border-color 0.18s var(--ease);\n}\n.dfw-kpi:hover { transform: translateY(-2px); border-color: #cfddea; box-shadow: var(--shadow-md); }\n.dfw-kpi-top { display: flex; align-items: center; gap: 8px; color: #5c7289; font-size: 11px; font-weight: 600; line-height: 1.4; }\n.dfw-kpi-icon { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 9px; background: var(--tone-soft, #eef4fb); color: var(--tone, #2563eb); flex: none; }\n.dfw-kpi-go { margin-left: auto; color: #b4c1cf; transition: transform 0.18s var(--ease), color 0.18s var(--ease); }\n.dfw-kpi:hover .dfw-kpi-go { transform: translate(2px, -2px); color: #637c94; }\n.dfw-kpi-value { display: flex; align-items: baseline; gap: 5px; flex-wrap: wrap; margin-top: 5px; color: #0e263e; font-family: var(--font-display); font-size: 27px; font-weight: 670; line-height: 1.15; letter-spacing: -0.028em; font-variant-numeric: tabular-nums; }\n.dfw-kpi-value > small { color: #778ca2; font-family: var(--font-sans); font-size: 10.5px; font-weight: 500; letter-spacing: 0; }\n.dfw-kpi-value > em { color: #8a9caf; font-family: var(--font-sans); font-style: normal; font-size: 11px; font-weight: 500; letter-spacing: 0; }\n.dfw-kpi-foot { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin-top: 2px; color: #7b8ea3; font-size: 10px; line-height: 1.55; }\n.dfw-kpi-foot strong { color: var(--tone, #2563eb); font-weight: 650; }\n.dfw-kpi-foot em { font-style: normal; color: #9aaaba; }\n\n/* --------------------------------------------------------------- main grid */\n.dfw-ov-grid { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(315px, 0.88fr); gap: 14px; margin-top: 14px; align-items: stretch; }\n.dfw-ov-maincol, .dfw-ov-rail { display: flex; flex-direction: column; gap: 14px; min-width: 0; }\n.dfw-ov-maincol > .dfw-chart-card { flex: 1; }\n.dfw-chart-card, .dfw-attn-card { display: flex; flex-direction: column; min-width: 0; padding: 19px 21px 17px; border-radius: 20px; }\n.dfw-ov-rail > .dfw-attn-card { flex: 1; }\n\n/* --------------------------------------------------------- memo preview */\n.dfw-ov-memo-card {\n  overflow: hidden;\n  padding: 16px 18px 13px;\n  border-radius: 20px;\n  border-color: #dbe5ef;\n  background:\n    radial-gradient(120% 100% at 100% 0%, rgba(244, 238, 255, 0.7) 0%, transparent 52%),\n    linear-gradient(155deg, #ffffff 0%, #fbfdff 55%, #f6fbfb 100%);\n}\n.dfw-ov-memo-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }\n.dfw-ov-memo-head > div:first-child { min-width: 0; }\n.dfw-ov-memo-head .dfw-card-eyebrow { margin-bottom: 3px; }\n.dfw-ov-memo-head h2 { display: flex; align-items: baseline; flex-wrap: wrap; gap: 7px; font-size: 16px; font-weight: 660; letter-spacing: -0.015em; color: #112940; }\n.dfw-ov-memo-count { color: #7d90a4; font-family: var(--font-sans); font-size: 10px; font-weight: 550; letter-spacing: 0; }\n.dfw-ov-memo-add {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  height: 28px;\n  padding: 0 9px;\n  border: 1px solid #d2dff2;\n  border-radius: 8px;\n  background: rgba(255, 255, 255, 0.78);\n  color: #2a51b6;\n  font-size: 10.5px;\n  font-weight: 650;\n  line-height: 1.5;\n  transition: border-color 0.16s var(--ease), box-shadow 0.16s var(--ease), background 0.16s var(--ease);\n}\n.dfw-ov-memo-add:hover { border-color: #adc4f2; background: #fff; box-shadow: 0 5px 13px rgba(37, 99, 235, 0.1); }\n.dfw-ov-memo-list { display: flex; flex-direction: column; margin-top: 10px; }\n.dfw-ov-memo { display: flex; align-items: flex-start; gap: 8px; padding: 8px 4px; margin: 0 -4px; border-top: 1px solid #edf2f8; border-radius: 10px; transition: background 0.15s var(--ease); }\n.dfw-ov-memo:first-child { border-top-color: transparent; }\n.dfw-ov-memo:hover { background: rgba(244, 248, 253, 0.9); }\n.dfw-ov-memo.is-done { opacity: 0.66; }\n.dfw-ov-memo-check {\n  display: grid;\n  place-items: center;\n  width: 18px;\n  height: 18px;\n  margin-top: 1px;\n  border: 1.5px solid #b8c8da;\n  border-radius: 6px;\n  background: #fff;\n  color: #fff;\n  flex: none;\n  transition: border-color 0.15s var(--ease), background 0.15s var(--ease), transform 0.15s var(--ease);\n}\n.dfw-ov-memo-check:hover { border-color: #2b63dd; transform: scale(1.06); }\n.dfw-ov-memo-check.is-checked { border-color: #2b63dd; background: #2b63dd; }\n.dfw-ov-memo-main { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; flex: 1; min-width: 0; padding: 0; text-align: left; background: none; }\n.dfw-ov-memo-title { display: block; max-width: 100%; color: #1a344e; font-size: 11.5px; font-weight: 640; line-height: 1.5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.dfw-ov-memo.is-done .dfw-ov-memo-title { text-decoration: line-through; text-decoration-color: #97a9bc; }\n.dfw-ov-memo-main:hover .dfw-ov-memo-title { color: #1848b5; }\n.dfw-ov-memo-excerpt { display: -webkit-box; max-width: 100%; overflow: hidden; color: #71869b; font-size: 10px; line-height: 1.55; -webkit-line-clamp: 1; -webkit-box-orient: vertical; }\n.dfw-ov-memo-meta { display: flex; align-items: center; justify-content: space-between; gap: 6px 10px; flex-wrap: wrap; width: 100%; margin-top: 2px; color: #8a9bad; font-size: 9px; line-height: 1.5; }\n.dfw-ov-memo-proj { display: inline-flex; align-items: center; gap: 4px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.dfw-ov-memo-proj > i { width: 5px; height: 5px; border-radius: 50%; flex: none; }\n.dfw-ov-memo-proj > i.is-none { background: #a6b4c4; }\n.dfw-ov-memo-time { display: inline-flex; align-items: center; gap: 3px; white-space: nowrap; }\n.dfw-ov-memo-empty { display: flex; align-items: center; gap: 10px; margin-top: 10px; padding: 12px 11px; border: 1px dashed #cfdbe8; border-radius: 12px; background: rgba(255, 255, 255, 0.55); }\n.dfw-ov-memo-empty-icon { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: #edf3fa; color: #7288a0; flex: none; }\n.dfw-ov-memo-empty strong { display: block; color: #405b75; font-size: 11px; font-weight: 650; line-height: 1.5; }\n.dfw-ov-memo-empty span:not(.dfw-ov-memo-empty-icon) { display: block; margin-top: 2px; color: #8093a7; font-size: 10px; line-height: 1.6; }\n.dfw-ov-memo-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-top: 5px; padding-top: 8px; border-top: 1px solid #eaf0f6; color: #8597aa; font-size: 9.5px; line-height: 1.5; }\n.dfw-ov-memo-foot .dfw-textlink { padding-top: 0; font-size: 10.5px; }\n.dfw-chart-head { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 10px; }\n.dfw-chart-head > div:first-child { min-width: 0; }\n.dfw-chart-head h3, .dfw-chart-card h3 { margin-top: 2px; font-size: 16px; font-weight: 660; letter-spacing: -0.015em; color: #112940; }\n.dfw-chart-tools { display: flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 7px; }\n.dfw-chart-tools .dfw-inline-select { gap: 4px; }\n.dfw-chart-tools .dfw-inline-select .dfw-select { height: 30px; padding: 0 26px 0 8px; font-size: 10.5px; border-radius: 8px; background-position: right 7px center; background-size: 10px; }\n.dfw-chart-tabs, .dfw-chart-pills { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border-radius: 9px; background: #eef3f8; }\n.dfw-chart-tab {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 10px;\n  border-radius: 7px;\n  color: #637a91;\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 1.5;\n  white-space: nowrap;\n  transition: background 0.15s var(--ease), color 0.15s var(--ease), box-shadow 0.15s var(--ease);\n}\n.dfw-chart-tab:hover { color: var(--ink); }\n.dfw-chart-tab.is-active, .dfw-chart-tab[aria-pressed=\"true\"], .dfw-chart-tab[aria-selected=\"true\"] { background: #fff; color: #1c48bd; box-shadow: 0 1px 4px rgba(16, 36, 58, 0.12); }\n.dfw-chart-pills .dfw-chart-tab { padding: 4px 9px; font-size: 9.5px; border-radius: 99px; }\n.dfw-chart-pills .dfw-chart-tab.is-active, .dfw-chart-pills .dfw-chart-tab[aria-pressed=\"true\"] { background: #2457d6; color: #fff; }\n.dfw-chart-status { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 2px; color: #63798f; font-size: 10.5px; line-height: 1.6; }\n.dfw-chart-stage { display: inline-flex; align-items: center; gap: 5px; color: #7c8fa4; font-size: 10px; line-height: 1.5; }\n.dfw-chart-stage strong { color: #4a637b; font-weight: 600; }\n.dfw-chart-box { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 196px; margin-top: 8px; }\n.dfw-chart { display: block; width: 100%; height: auto; overflow: visible; }\n.dfw-chart .dfw-grid-line { stroke: #e9eff5; stroke-width: 1; stroke-dasharray: 3 5; }\n.dfw-chart .dfw-axis-text { fill: #8d9eaf; font-family: var(--font-mono); font-size: 9px; }\n.dfw-chart .dfw-threshold-line { stroke: #d58d87; stroke-width: 1; stroke-dasharray: 4 4; opacity: 0.85; }\n.dfw-chart .dfw-threshold-text { fill: #b3554b; font-family: var(--font-mono); font-size: 8.5px; }\n.dfw-chart .dfw-last-badge { fill: #0f2a45; }\n.dfw-chart .dfw-chart-dot { fill: #fff; stroke-width: 2.2; }\n.dfw-chart .dfw-chart-title { fill: #4a627b; font-family: var(--font-sans); font-size: 9px; font-weight: 600; }\n.dfw-chart .dfw-chart-unit { fill: #8798aa; font-family: var(--font-mono); font-size: 8px; }\n.dfw-chart-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; margin-top: 8px; padding-top: 11px; border-top: 1px solid var(--line-soft); }\n.dfw-chart-stats > span { display: flex; flex-direction: column; gap: 1px; padding: 0 12px; border-left: 1px solid var(--line-soft); min-width: 0; }\n.dfw-chart-stats > span:first-child { padding-left: 0; border-left: 0; }\n.dfw-chart-stats em { color: #7d90a4; font-size: 9.5px; font-style: normal; line-height: 1.5; }\n.dfw-chart-stats strong { color: #142f48; font-family: var(--font-mono); font-size: 14px; font-weight: 600; line-height: 1.45; letter-spacing: -0.02em; }\n.dfw-chart-stats i { color: #8899ab; font-size: 9px; font-style: normal; line-height: 1.5; }\n.dfw-chart-note { display: flex; align-items: flex-start; gap: 8px; margin-top: 10px; padding: 8px 10px; border-radius: 9px; background: #f5f8fb; color: #64798e; font-size: 10.5px; line-height: 1.65; }\n.dfw-note-mark { width: 3px; align-self: stretch; min-height: 14px; border-radius: 99px; background: var(--tone, #7e93a9); flex: none; }\n.dfw-chart-note strong { color: #324e69; font-weight: 650; }\n.dfw-chart-empty { padding: 22px 12px; text-align: center; color: #8295a9; font-size: 11.5px; line-height: 1.7; }\n.dfw-chart-empty strong { display: block; margin-bottom: 3px; color: #47617a; font-size: 12.5px; }\n\n/* -------------------------------------------------------------- attention */\n.dfw-attn-card { padding-bottom: 14px; }\n.dfw-attn-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 2px; }\n.dfw-attn-head h3 { margin-top: 2px; font-size: 16px; font-weight: 660; letter-spacing: -0.015em; color: #112940; }\n.dfw-attn-head .dfw-count-pill { margin-top: 4px; flex: none; }\n.dfw-attn-sub { margin-top: 4px; color: #7d90a4; font-size: 10.5px; line-height: 1.6; }\n.dfw-risk-list { display: flex; flex-direction: column; flex: 1; margin-top: 11px; }\n.dfw-risk-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 4px;\n  border-top: 1px solid #eef3f8;\n  border-radius: 0;\n  text-align: left;\n  transition: background 0.15s var(--ease), padding 0.15s var(--ease);\n}\n.dfw-risk-row:first-child { border-top: 0; padding-top: 4px; }\n.dfw-risk-row:hover { padding-left: 8px; padding-right: 8px; margin: 0 -4px; border-radius: 10px; background: #f6f9fc; }\n.dfw-risk-icon { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 10px; background: var(--tone-soft, #fdf1ef); color: var(--tone, #b42318); flex: none; }\n.dfw-risk-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.dfw-risk-title { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; color: #1b344c; font-size: 11.5px; font-weight: 640; line-height: 1.5; }\n.dfw-risk-text { color: #71869b; font-size: 10.5px; line-height: 1.6; }\n.dfw-risk-job { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin-top: 2px; color: #8b9bad; font-family: var(--font-mono); font-size: 9.5px; line-height: 1.5; }\n.dfw-risk-job > span { font-family: var(--font-sans); font-size: 10px; color: #6f8398; }\n.dfw-risk-go { display: inline-flex; align-items: center; margin-top: 3px; color: #9aabba; transition: color 0.15s var(--ease), transform 0.15s var(--ease); flex: none; }\n.dfw-risk-row:hover .dfw-risk-go { color: var(--blue-2); transform: translateX(2px); }\n.dfw-attn-empty { display: flex; flex: 1; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 32px 18px; text-align: center; }\n.dfw-attn-empty-icon { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 15px; background: #e9f7f2; color: #167a5b; }\n.dfw-attn-empty h4 { color: #24425e; font-size: 13px; font-weight: 650; }\n.dfw-attn-empty p { max-width: 230px; color: #8193a6; font-size: 10.5px; line-height: 1.65; }\n\n/* --------------------------------------------------------------- timeline */\n.dfw-timeline-card { margin-top: 0; padding: 19px 21px 18px; border-radius: 20px; }\n.dfw-timeline-head { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }\n.dfw-timeline-head h3 { margin-top: 2px; font-size: 16px; font-weight: 660; letter-spacing: -0.015em; color: #112940; }\n.dfw-timeline-head p { margin-top: 3px; color: #7d90a4; font-size: 10.5px; line-height: 1.6; }\n.dfw-release-track { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; align-items: stretch; }\n.dfw-release {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 4px;\n  width: 100%;\n  min-width: 0;\n  padding: 12px 13px 11px;\n  border: 1px solid #e3ebf3;\n  border-radius: 14px;\n  background: #fbfcfe;\n  text-align: left;\n  transition: transform 0.17s var(--ease), border-color 0.17s var(--ease), box-shadow 0.17s var(--ease), background 0.17s var(--ease);\n}\n.dfw-release:hover { transform: translateY(-2px); border-color: #c9d9e8; box-shadow: 0 10px 24px rgba(16, 36, 58, 0.07); background: #fff; }\n.dfw-release.is-next { border-color: #b9d3fb; background: linear-gradient(150deg, #f4f9ff 0%, #f8fcff 55%, #f2fbf8 100%); box-shadow: 0 7px 20px rgba(37, 99, 235, 0.09); }\n.dfw-release.is-next::before { content: \"\"; position: absolute; left: 13px; right: 13px; top: 0; height: 2px; border-radius: 0 0 3px 3px; background: linear-gradient(90deg, #2563eb, #0ea5a0); }\n.dfw-release-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }\n.dfw-release-time { color: #173752; font-family: var(--font-mono); font-size: 15px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.35; }\n.dfw-release.is-next .dfw-release-time { color: #123f8d; }\n.dfw-release-rel { display: inline-flex; align-items: center; gap: 4px; color: #6d8297; font-size: 9.5px; font-weight: 600; white-space: nowrap; }\n.dfw-release.is-next .dfw-release-rel { color: #1c56be; }\n.dfw-release-rail { position: relative; display: flex; align-items: center; gap: 8px; height: 24px; margin: 1px 0 2px; }\n.dfw-release-rail::before { content: \"\"; flex: 1; height: 1px; background: repeating-linear-gradient(90deg, #c5d6e6 0 4px, transparent 4px 8px); }\n.dfw-release-node { width: 10px; height: 10px; border-radius: 50%; background: #fff; border: 2px solid #8da8c3; box-shadow: 0 0 0 3px rgba(141, 168, 195, 0.13); flex: none; }\n.dfw-release.is-next .dfw-release-node { border-color: #2563eb; background: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.13); }\n.dfw-release-rail::after { content: \"\"; flex: 1; height: 1px; background: #e2eaf3; }\n.dfw-release-name { color: #1f3b56; font-size: 12px; font-weight: 650; line-height: 1.5; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }\n.dfw-release-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 8px; margin-top: 1px; color: #7c8fa3; font-size: 10px; line-height: 1.55; }\n.dfw-release-cores { display: inline-flex; align-items: center; gap: 3px; color: #5a738b; font-family: var(--font-mono); font-size: 9.5px; }\n.dfw-release-cores strong { color: #1e456f; font-weight: 600; }\n.dfw-release-id { display: flex; align-items: center; gap: 4px; color: #7c91a6; font-size: 9.5px; line-height: 1.5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.dfw-release-id svg { color: #8ba1b7; }\n.dfw-release-src { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-top: 3px; color: #889bad; font-size: 9px; line-height: 1.5; }\n.dfw-release-src > span { display: inline-flex; align-items: center; gap: 3px; flex-wrap: wrap; }\n.dfw-release-empty { grid-column: 1 / -1; padding: 16px; border: 1px dashed #cfdae5; border-radius: 13px; text-align: center; color: #8093a6; font-size: 11px; }\n\n/* ------------------------------------------------------------- responsive */\n@media (max-width: 1180px) {\n  .dfw-hero { grid-template-columns: minmax(0, 1fr) 280px; gap: 18px; padding: 24px 24px 21px; }\n  .dfw-ov-grid { grid-template-columns: minmax(0, 1.35fr) minmax(290px, 0.9fr); }\n  .dfw-kpi { padding-left: 15px; padding-right: 14px; }\n}\n@media (max-width: 980px) {\n  .dfw-hero { grid-template-columns: 1fr; }\n  .dfw-hero-side { flex-direction: row; align-items: center; flex-wrap: wrap; gap: 10px 20px; }\n  .dfw-hero-side > .dfw-eyebrow { flex: 1 0 100%; }\n  .dfw-donut-wrap { margin: 0; }\n  .dfw-donut { width: 132px; height: 132px; }\n  .dfw-donut-center strong { font-size: 23px; }\n  .dfw-donut-legend { flex: 1; min-width: 170px; gap: 4px; }\n  .dfw-hero-sidefoot { flex: 1 0 100%; margin-top: 0; }\n  .dfw-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .dfw-ov-grid { grid-template-columns: 1fr; }\n  .dfw-release-track { grid-template-columns: 1fr; }\n}\n@media (max-width: 640px) {\n  .dfw-hero { padding: 20px 18px 18px; border-radius: 20px; }\n  .dfw-hero h1 { font-size: 25px; }\n  .dfw-hero-em { white-space: normal; }\n  .dfw-kpis { grid-template-columns: 1fr 1fr; gap: 8px; }\n  .dfw-kpi { padding: 12px 12px 11px; border-radius: 15px; }\n  .dfw-kpi-value { font-size: 23px; }\n  .dfw-kpi-top { font-size: 10px; gap: 5px; }\n  .dfw-kpi-icon { width: 26px; height: 26px; border-radius: 8px; }\n  .dfw-chart-card, .dfw-attn-card, .dfw-timeline-card { padding: 15px 14px 13px; border-radius: 17px; }\n  .dfw-chart-stats > span { padding: 0 7px; }\n  .dfw-chart-stats strong { font-size: 12.5px; }\n  .dfw-chart-tools { justify-content: flex-start; }\n  .dfw-release-head { flex-wrap: nowrap; }\n}\n\n/* =========================================================================\n * Tasks ledger — compare selection, dense but airy rows, job detail and\n * the multi-task compare desk.\n * ========================================================================= */\n\n.dfw-view-tasks .dfw-pagehead { margin-bottom: 15px; }\n\n/* ------------------------------------------------------------ compare bar */\n.dfw-comparebar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px 14px;\n  margin-bottom: 11px;\n  padding: 8px 10px 8px 12px;\n  border: 1px solid #bfd5f7;\n  border-radius: 14px;\n  background: linear-gradient(100deg, #eef5ff, #f5f9ff 55%, #f0fbf8);\n  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.06);\n}\n.dfw-comparebar-left { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; min-width: 0; }\n.dfw-comparebar-icon { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 9px; background: #dbe8ff; color: #2457d6; flex: none; }\n.dfw-comparebar-count { color: #4a6280; font-size: 11px; font-weight: 550; white-space: nowrap; }\n.dfw-comparebar-count strong { color: #163f8e; font-weight: 700; }\n.dfw-comparebar-chips { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; }\n.dfw-selected-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  max-width: 250px;\n  padding: 3px 4px 3px 3px;\n  border: 1px solid #cfdff6;\n  border-radius: 99px;\n  background: rgba(255, 255, 255, 0.8);\n  color: #38526d;\n  font-size: 10px;\n  line-height: 1.4;\n}\n.dfw-selected-chip .dfw-project-chip { background: transparent; padding-left: 3px; font-size: 9.5px; }\n.dfw-selected-chip > em { min-width: 0; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: normal; font-weight: 600; color: #253f5c; }\n.dfw-selected-chip > button { display: inline-grid; place-items: center; width: 19px; height: 19px; border-radius: 50%; color: #7e92a8; flex: none; transition: background 0.15s var(--ease), color 0.15s var(--ease); }\n.dfw-selected-chip > button:hover { background: #e4eefb; color: #b42318; }\n.dfw-comparebar-right { display: flex; align-items: center; gap: 3px; margin-left: auto; }\n\n/* ---------------------------------------------------------------- toolbar */\n.dfw-task-card { overflow: hidden; border-radius: 20px; background: #fff; }\n.dfw-task-toolbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 9px 14px; padding: 13px 16px 10px; }\n.dfw-task-toolbar .dfw-segment { flex-wrap: wrap; row-gap: 3px; }\n.dfw-task-toolbar-right { display: flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 7px; min-width: 0; }\n.dfw-task-toolbar-right .dfw-searchbox { width: 246px; min-width: 170px; height: 34px; border-radius: 9px; }\n.dfw-task-toolbar-right .dfw-select { width: auto; max-width: 200px; height: 34px; padding-top: 0; padding-bottom: 0; font-size: 11.5px; border-radius: 9px; }\n.dfw-task-toolbar-right .dfw-iconbtn { width: 34px; height: 34px; border-radius: 9px; }\n.dfw-task-resultline { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; padding: 0 17px 10px; color: #8093a7; font-size: 10.5px; line-height: 1.6; }\n.dfw-task-resultline strong { color: #3c5874; font-weight: 650; }\n.dfw-task-resultdot { color: #c1ccd8; }\n.dfw-task-resultline .dfw-textlink { margin-left: 4px; font-size: 10.5px; font-weight: 600; }\n.dfw-task-footnote { display: flex; align-items: flex-start; gap: 6px; padding: 11px 17px 12px; border-top: 1px solid var(--line-soft); background: #fbfcfe; color: #8798ab; font-size: 10px; line-height: 1.65; }\n.dfw-task-footnote svg { margin-top: 1px; color: #91a3b6; flex: none; }\n\n/* ----------------------------------------------------------------- table */\n.dfw-task-table { border-top: 1px solid var(--line-soft); }\n.dfw-task-thead, .dfw-task-row {\n  display: grid;\n  grid-template-columns: 34px minmax(150px, 1.9fr) 140px minmax(150px, 1.35fr) minmax(124px, 1.05fr) 30px;\n  align-items: center;\n  column-gap: 12px;\n  padding: 0 16px;\n}\n.dfw-task-thead { min-height: 34px; background: #f8fafc; border-bottom: 1px solid var(--line-soft); color: #899aad; font-size: 9.5px; font-weight: 650; letter-spacing: 0.045em; line-height: 1.5; text-transform: uppercase; }\n.dfw-task-thead > span:first-child { text-align: center; }\n.dfw-task-row {\n  position: relative;\n  min-height: 70px;\n  padding-top: 10px;\n  padding-bottom: 10px;\n  border-bottom: 1px solid #eef3f8;\n  background: #fff;\n  transition: background 0.14s var(--ease), box-shadow 0.14s var(--ease);\n}\n.dfw-task-row:last-child { border-bottom: 0; }\n.dfw-task-row::before { content: \"\"; position: absolute; left: 0; top: 18px; bottom: 18px; width: 3px; border-radius: 0 3px 3px 0; background: transparent; transition: background 0.14s var(--ease); }\n.dfw-task-row:hover { background: #f9fbfe; }\n.dfw-task-row.is-running::before { background: #b9d3fc; }\n.dfw-task-row.is-selected { background: #f6faff; box-shadow: inset 0 0 0 1px rgba(91, 145, 235, 0.12); }\n.dfw-task-row.is-selected::before { background: #2563eb; }\n.dfw-task-row.is-selected:hover { background: #f1f7ff; }\n.dfw-task-row.is-muted .dfw-task-name { color: #526b84; }\n\n.dfw-check {\n  display: inline-grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  margin: 0 auto;\n  border: 1.5px solid #c6d3e0;\n  border-radius: 7px;\n  background: #fff;\n  color: #fff;\n  transition: background 0.15s var(--ease), border-color 0.15s var(--ease), box-shadow 0.15s var(--ease), transform 0.15s var(--ease);\n}\n.dfw-check:hover { border-color: #5f8ee8; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.09); transform: translateY(-1px); }\n.dfw-check.is-checked { border-color: #2563eb; background: #2563eb; box-shadow: 0 3px 8px rgba(37, 99, 235, 0.26); }\n.dfw-check svg { stroke-width: 2.6; }\n\n.dfw-task-main { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; min-width: 0; width: 100%; }\n.dfw-task-title-line { display: flex; align-items: center; flex-wrap: wrap; gap: 5px 7px; max-width: 100%; min-width: 0; }\n.dfw-task-name { display: block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #102b45; font-family: var(--font-mono); font-size: 12px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.45; }\n.dfw-task-id { color: #8d9eb0; font-family: var(--font-mono); font-size: 9.5px; font-weight: 450; line-height: 1.5; letter-spacing: 0; white-space: nowrap; }\n.dfw-task-subline { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 6px; max-width: 100%; min-width: 0; color: #7e90a4; font-size: 10px; line-height: 1.55; }\n.dfw-task-main .dfw-task-subline .dfw-project-chip { max-width: 160px; font-size: 9.5px; padding: 1px 7px; }\n.dfw-task-stage { display: inline-block; max-width: 170px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #7e92a6; font-size: 9.5px; }\n.dfw-task-subline .dfw-hashtag { font-size: 9.5px; }\n\n.dfw-task-status { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; min-width: 0; }\n.dfw-task-status .dfw-dotbadge { font-size: 10.5px; font-weight: 650; }\n.dfw-task-pred { display: inline-flex; align-items: center; gap: 5px; color: #7f91a4; font-size: 9.5px; line-height: 1.45; white-space: nowrap; }\n.dfw-pred-dot { width: 5px; height: 5px; border-radius: 50%; flex: none; }\n\n.dfw-task-progress { min-width: 0; }\n.dfw-mini-progress { display: flex; flex-direction: column; align-items: stretch; gap: 3px; min-width: 0; }\n.dfw-mini-progress-top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; color: #7d90a5; font-size: 9.5px; line-height: 1.4; white-space: nowrap; }\n.dfw-mini-progress-top strong { color: #1e3954; font-family: var(--font-mono); font-size: 11px; font-weight: 600; letter-spacing: -0.02em; }\n.dfw-mini-progress-top em { color: #8d9fb2; font-style: normal; font-size: 9px; font-family: var(--font-mono); }\n.dfw-mini-bar { height: 5px; overflow: hidden; border-radius: 99px; background: #edf2f7; }\n.dfw-mini-bar > i { display: block; height: 100%; min-width: 3px; border-radius: 99px; background: linear-gradient(90deg, #3b82f6, #2aa9c9); transition: width 0.4s var(--ease); }\n.dfw-mini-bar.is-reached > i { background: linear-gradient(90deg, #16a077, #34c99f); }\n.dfw-mini-progress-note { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #8c9db0; font-size: 9px; line-height: 1.45; }\n\n.dfw-task-eta { min-width: 0; }\n.dfw-eta-cell { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-width: 0; }\n.dfw-eta-time { color: #1c3c5b; font-family: var(--font-mono); font-size: 11px; font-weight: 600; line-height: 1.45; letter-spacing: -0.015em; white-space: nowrap; }\n.dfw-eta-time-sm { font-family: var(--font-sans); font-size: 10.5px; font-weight: 650; letter-spacing: 0; }\n.dfw-eta-sub { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #8799ac; font-size: 9.5px; line-height: 1.45; }\n.dfw-row-open { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 8px; color: #91a3b5; transition: background 0.15s var(--ease), color 0.15s var(--ease), transform 0.15s var(--ease); }\n.dfw-row-open:hover { background: #eaf2fd; color: #2457d6; transform: translateX(2px); }\n\n/* ---------------------------------------------------------- detail overlay */\n.dfw-taskdetail { display: flex; flex-direction: column; }\n.dfw-detail-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-top: 2px; }\n.dfw-detail-titlewrap { flex: 1; min-width: 0; }\n.dfw-detail-meta-line { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 8px; margin-bottom: 6px; color: #7d90a4; font-size: 10px; }\n.dfw-detail-head h2 { max-width: 100%; margin: 0; color: #0d263f; font-family: var(--font-mono); font-size: clamp(18px, 2vw, 23px); font-weight: 630; letter-spacing: -0.03em; line-height: 1.35; overflow-wrap: anywhere; }\n.dfw-detail-head p { margin-top: 5px; color: #6f8398; font-size: 11px; line-height: 1.65; overflow-wrap: anywhere; }\n.dfw-detail-actions { display: flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 5px; max-width: 470px; flex: none; padding-top: 2px; }\n.dfw-detail-actions .dfw-btn { padding: 7px 10px; font-size: 11px; }\n\n.dfw-detail-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 9px; margin-top: 16px; }\n.dfw-detail-stat { position: relative; display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 11px 13px 10px; overflow: hidden; border: 1px solid #e5edf4; border-radius: 13px; background: #fbfcfe; }\n.dfw-detail-stat::before { content: \"\"; position: absolute; left: 0; top: 12px; bottom: 12px; width: 2px; border-radius: 0 2px 2px 0; background: #9bb0c5; opacity: 0.65; }\n.dfw-detail-stat-blue, .dfw-detail-stat-teal, .dfw-detail-stat-green { border-color: var(--tone-line, #dbe8f4); background: linear-gradient(140deg, var(--tone-soft, #f5f9fc), #fff 78%); }\n.dfw-detail-stat-blue::before, .dfw-detail-stat-teal::before, .dfw-detail-stat-green::before, .dfw-detail-stat-ink::before { background: var(--tone, #8ba1b7); opacity: 1; }\n.dfw-detail-stat-blue { --tone: #2563eb; --tone-soft: #eff5ff; --tone-line: #c9d9fa; }\n.dfw-detail-stat-teal { --tone: #0f766e; --tone-soft: #ecfaf7; --tone-line: #bce5dd; }\n.dfw-detail-stat-green { --tone: #167a5b; --tone-soft: #ecfaf4; --tone-line: #b9e5d3; }\n.dfw-detail-stat-ink { --tone: #607b96; }\n.dfw-detail-stat > span { color: #75899e; font-size: 9.5px; font-weight: 600; letter-spacing: 0.02em; line-height: 1.5; }\n.dfw-detail-stat > strong { color: #122d47; font-family: var(--font-mono); font-size: 19px; font-weight: 630; line-height: 1.35; letter-spacing: -0.03em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.dfw-detail-stat-blue > strong { color: #1841a1; }\n.dfw-detail-stat-green > strong { color: #0e684c; }\n.dfw-detail-stat > em { color: #8295a9; font-size: 9px; font-style: normal; line-height: 1.5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n\n.dfw-detail-grid { display: grid; grid-template-columns: minmax(0, 1fr) 326px; gap: 12px; margin-top: 12px; align-items: start; }\n.dfw-detail-left, .dfw-detail-right { display: flex; flex-direction: column; gap: 12px; min-width: 0; }\n.dfw-detail-chartrow { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 11px; }\n.dfw-detail-chart { display: flex; flex-direction: column; min-width: 0; padding: 14px 14px 10px; border-radius: 16px; background: #fff; box-shadow: 0 1px 2px rgba(16, 36, 58, 0.035); }\n.dfw-detail-charthead { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }\n.dfw-detail-charthead > div { min-width: 0; }\n.dfw-detail-charthead .dfw-card-eyebrow { margin-bottom: 3px; font-size: 9px; }\n.dfw-detail-charthead h3 { font-size: 13.5px; font-weight: 650; letter-spacing: -0.01em; }\n.dfw-chart-unit { color: #899bad; font-family: var(--font-mono); font-size: 8.5px; line-height: 1.5; white-space: nowrap; padding-top: 2px; }\n.dfw-detail-chart .dfw-chart-stage { display: block; margin-top: 7px; color: #8a9bad; font-size: 10px; line-height: 1.5; }\n.dfw-detail-chart .dfw-chart { min-height: 150px; }\n\n.dfw-verdict-card, .dfw-predict-card, .dfw-info-card { padding: 15px 16px 14px; border-radius: 16px; box-shadow: 0 1px 2px rgba(16, 36, 58, 0.035); }\n.dfw-verdict-card > h3, .dfw-predict-card > h3, .dfw-info-card > h3 { margin: 1px 0 9px; font-size: 13.5px; font-weight: 650; letter-spacing: -0.01em; }\n.dfw-verdict-list { display: flex; flex-direction: column; gap: 0; }\n.dfw-checkrow { display: flex; align-items: flex-start; gap: 8px; padding: 7px 0; border-top: 1px solid #eef3f8; }\n.dfw-checkrow:first-child { border-top: 0; padding-top: 1px; }\n.dfw-checkrow-icon { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 7px; background: #eaf7f1; color: #137a5a; flex: none; margin-top: 1px; }\n.dfw-checkrow.is-off .dfw-checkrow-icon { background: #f1f4f8; color: #8698ab; }\n.dfw-checkrow > span:nth-child(2) { display: flex; flex-direction: column; gap: 2px; min-width: 0; }\n.dfw-checkrow strong { color: #213c57; font-size: 11.5px; font-weight: 630; line-height: 1.5; }\n.dfw-checkrow em { color: #7b8fa4; font-size: 10px; font-style: normal; line-height: 1.6; }\n.dfw-verdict-note { display: flex; align-items: flex-start; gap: 6px; margin-top: 8px; padding: 8px 9px; border-radius: 9px; background: #f6f9fc; color: #73889e; font-size: 10px; line-height: 1.65; }\n.dfw-verdict-note svg { margin-top: 2px; color: #8399af; flex: none; }\n\n.dfw-predict-box { display: flex; flex-direction: column; gap: 8px; padding: 10px; border: 1px solid #e8eef5; border-radius: 12px; background: #fbfcfe; }\n.dfw-predict-estimated { border-color: #b9d9f7; background: linear-gradient(140deg, #f0f8ff 0%, #f4fbff 50%, #effbf7 100%); }\n.dfw-predict-head { display: flex; align-items: flex-start; flex-wrap: wrap; gap: 8px; }\n.dfw-predict-icon { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 9px; background: #e5efff; color: #2457d6; flex: none; }\n.dfw-predict-estimated .dfw-predict-icon { background: linear-gradient(140deg, #ddecff, #d4f4ed); color: #0e6f67; }\n.dfw-predict-head > div { flex: 1; min-width: 120px; display: flex; flex-direction: column; gap: 2px; }\n.dfw-predict-head strong { color: #173852; font-size: 11.5px; font-weight: 650; line-height: 1.55; }\n.dfw-predict-head span { color: #7b90a5; font-size: 9.5px; line-height: 1.55; }\n.dfw-predict-head > .dfw-conf, .dfw-predict-head > .dfw-badge { margin-top: 3px; flex: none; }\n.dfw-factgrid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px 12px; margin: 0; }\n.dfw-factgrid-one { grid-template-columns: 1fr; gap: 0; }\n.dfw-fact { display: flex; flex-direction: column; gap: 1px; min-width: 0; }\n.dfw-fact dt { color: #8395a9; font-size: 9px; line-height: 1.55; font-weight: 500; }\n.dfw-fact dd { margin: 0; color: #29465f; font-size: 10.5px; line-height: 1.6; font-weight: 550; overflow-wrap: anywhere; }\n.dfw-fact dd.is-mono { font-family: var(--font-mono); font-size: 9.5px; font-weight: 450; letter-spacing: -0.01em; }\n.dfw-factgrid-one .dfw-fact { display: grid; grid-template-columns: 104px minmax(0, 1fr); align-items: baseline; gap: 8px; padding: 5px 0; border-top: 1px solid #eef3f8; }\n.dfw-factgrid-one .dfw-fact:first-child { border-top: 0; padding-top: 0; }\n.dfw-factgrid-one .dfw-fact dt { font-size: 10px; }\n.dfw-factgrid-one .dfw-fact dd { font-size: 10.5px; }\n.dfw-code-inline { display: inline-block; max-width: 100%; padding: 2px 5px; border-radius: 5px; background: #f1f5f9; font-size: 9px; line-height: 1.55; overflow-wrap: anywhere; word-break: break-all; }\n\n.dfw-incar-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }\n.dfw-incar-cell { display: flex; flex-direction: column; gap: 1px; padding: 7px 8px; border: 1px solid #e9eff5; border-radius: 9px; background: #fafcfe; min-width: 0; }\n.dfw-incar-cell > span { color: #8899ac; font-family: var(--font-mono); font-size: 8px; font-weight: 500; letter-spacing: 0.04em; line-height: 1.5; }\n.dfw-incar-cell > strong { color: #213f5b; font-family: var(--font-mono); font-size: 10px; font-weight: 600; line-height: 1.5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.dfw-info-more { display: flex; align-items: center; flex-wrap: wrap; gap: 5px 10px; margin-top: 9px; padding-top: 8px; border-top: 1px solid var(--line-soft); color: #7d91a5; font-size: 9.5px; line-height: 1.55; }\n.dfw-stage-list { display: flex; align-items: flex-start; gap: 8px; margin-top: 9px; padding-top: 8px; border-top: 1px solid var(--line-soft); }\n.dfw-stage-list > span { padding-top: 3px; color: #8395a9; font-size: 9px; flex: none; }\n.dfw-stage-list > div { display: flex; flex-wrap: wrap; gap: 4px; min-width: 0; }\n.dfw-stage-chip { display: inline-flex; align-items: center; max-width: 100%; padding: 2px 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; border: 1px solid #e0e9f1; border-radius: 6px; background: #f8fafc; color: #5e7893; font-family: var(--font-mono); font-size: 8.5px; line-height: 1.55; transition: background 0.15s var(--ease), border-color 0.15s var(--ease), color 0.15s var(--ease); }\n.dfw-stage-chip:hover { background: #eef5ff; border-color: #bfd5f5; color: #2255b8; }\n.dfw-detail-foot { display: flex; align-items: flex-start; justify-content: center; gap: 5px; margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--line-soft); color: #8b9caf; font-size: 9.5px; line-height: 1.6; text-align: center; }\n.dfw-detail-foot svg { margin-top: 1px; flex: none; }\n\n/* ----------------------------------------------------------------- compare */\n.dfw-compare-panel { overflow-x: hidden; }\n.dfw-compare-head { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin: 3px 0 14px; }\n.dfw-compare-head > div:first-child { min-width: 0; }\n.dfw-compare-head h2 { margin-top: 3px; font-size: 24px; font-weight: 680; letter-spacing: -0.028em; }\n.dfw-compare-head p { max-width: 760px; margin-top: 6px; color: #657b92; font-size: 11.5px; line-height: 1.7; }\n.dfw-compare-head-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; flex: none; }\n.dfw-compare-grid { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(310px, 1fr)); gap: 10px; overflow-x: auto; padding: 2px 2px 8px; scrollbar-width: thin; scrollbar-color: #c6d3e0 transparent; }\n.dfw-compare-grid::-webkit-scrollbar { height: 8px; }\n.dfw-compare-grid::-webkit-scrollbar-thumb { background: #c6d3e0; border-radius: 99px; }\n.dfw-compare-col { display: flex; flex-direction: column; align-items: stretch; gap: 0; padding: 14px 14px 12px; border-radius: 16px; background: #fff; box-shadow: 0 1px 2px rgba(16, 36, 58, 0.04); }\n.dfw-compare-colhead { display: flex; align-items: center; justify-content: space-between; gap: 8px; color: #7c90a5; font-size: 10px; }\n.dfw-compare-colhead > div { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; min-width: 0; }\n.dfw-compare-colhead .dfw-iconbtn { width: 26px; height: 26px; border-radius: 7px; margin: -3px -3px -3px 0; }\n.dfw-compare-title { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; width: 100%; margin-top: 7px; padding: 0; border-radius: 0; color: #102a44; font-family: var(--font-mono); font-size: 13.5px; font-weight: 630; letter-spacing: -0.025em; line-height: 1.45; text-align: left; overflow-wrap: anywhere; transition: color 0.15s var(--ease); }\n.dfw-compare-title:hover { color: #1e56c9; }\n.dfw-compare-title svg { margin-top: 2px; color: #8fa2b5; flex: none; }\n.dfw-compare-badges { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin-top: 6px; }\n.dfw-compare-chart { margin-top: 10px; padding: 9px 9px 5px; border: 1px solid #e7eef5; border-radius: 11px; background: #fbfcfe; }\n.dfw-compare-chartlabel { margin-bottom: 1px; color: #8698ab; font-size: 9px; font-weight: 600; letter-spacing: 0.04em; }\n.dfw-compare-chart svg.dfw-chart { min-height: 150px; }\n.dfw-compare-rows { margin-top: 9px; border-top: 1px solid var(--line-soft); }\n.dfw-compare-row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 6px 0; border-bottom: 1px solid #f0f4f8; }\n.dfw-compare-row > span { color: #8294a8; font-size: 10px; line-height: 1.5; flex: none; }\n.dfw-compare-row > strong { color: #24425e; font-family: var(--font-mono); font-size: 10px; font-weight: 550; line-height: 1.55; text-align: right; overflow-wrap: anywhere; }\n.dfw-compare-detailbtn { margin-top: 10px; width: 100%; }\n.dfw-compare-foot { display: flex; align-items: flex-start; gap: 6px; margin-top: 8px; padding: 8px 10px; border-radius: 9px; background: #f4f8fc; color: #7890a7; font-size: 10px; line-height: 1.65; }\n.dfw-compare-foot svg { margin-top: 2px; flex: none; }\n\n/* --------------------------------------------------------------- responsive */\n@media (max-width: 1420px) {\n  .dfw-task-thead, .dfw-task-row { grid-template-columns: 30px minmax(140px, 1.75fr) 130px minmax(140px, 1.25fr) minmax(112px, 0.95fr) 26px; column-gap: 10px; padding-left: 12px; padding-right: 12px; }\n}\n@media (max-width: 1180px) {\n  .dfw-detail-grid { grid-template-columns: 1fr; }\n  .dfw-detail-right { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }\n  .dfw-detail-right > .dfw-predict-card { grid-column: 1 / -1; }\n  .dfw-task-toolbar-right .dfw-searchbox { width: 200px; }\n}\n@media (max-width: 1020px) {\n  .dfw-task-thead, .dfw-task-row { grid-template-columns: 28px minmax(130px, 1.6fr) 120px minmax(130px, 1.2fr) minmax(112px, 0.95fr) 24px; column-gap: 8px; }\n  .dfw-task-thead > span:nth-child(4), .dfw-task-row .dfw-task-progress { display: none; }\n  .dfw-task-thead { grid-template-columns: 28px minmax(130px, 1.6fr) 120px minmax(112px, 0.95fr) 24px; }\n  .dfw-task-thead > span:nth-child(4) { display: none; }\n}\n@media (max-width: 860px) {\n  .dfw-detail-head { flex-direction: column; gap: 10px; }\n  .dfw-detail-actions { max-width: none; justify-content: flex-start; }\n  .dfw-detail-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .dfw-detail-right { display: flex; }\n  .dfw-compare-head { align-items: flex-start; }\n  .dfw-task-toolbar-right { justify-content: flex-start; width: 100%; }\n  .dfw-task-toolbar-right .dfw-searchbox { flex: 1; width: auto; }\n}\n@media (max-width: 700px) {\n  .dfw-task-thead { display: none; }\n  .dfw-task-row { grid-template-columns: 26px minmax(0, 1fr) 24px; row-gap: 6px; padding: 12px 12px; min-height: 0; }\n  .dfw-task-row .dfw-task-main { grid-column: 2; grid-row: 1; }\n  .dfw-task-row .dfw-check { grid-column: 1; grid-row: 1; margin-top: 2px; align-self: start; }\n  .dfw-task-row .dfw-row-open { grid-column: 3; grid-row: 1; }\n  .dfw-task-row .dfw-task-status { grid-column: 2; grid-row: 2; flex-direction: row; align-items: center; flex-wrap: wrap; gap: 4px 10px; }\n  .dfw-task-row .dfw-task-progress { grid-column: 2; grid-row: 3; display: block; }\n  .dfw-task-row .dfw-task-eta { grid-column: 2; grid-row: 4; }\n  .dfw-task-row .dfw-eta-cell { flex-direction: row; align-items: baseline; flex-wrap: wrap; gap: 3px 8px; }\n  .dfw-task-row .dfw-eta-sub { white-space: normal; }\n  .dfw-detail-chartrow { grid-template-columns: 1fr; }\n  .dfw-detail-actions .dfw-btn { padding: 7px 9px; font-size: 10.5px; }\n  .dfw-task-toolbar { padding: 10px 11px 8px; }\n  .dfw-task-resultline { padding-left: 12px; padding-right: 12px; }\n  .dfw-task-footnote { padding-left: 12px; padding-right: 12px; }\n  .dfw-task-toolbar-right .dfw-searchbox { flex: 1 0 100%; }\n  .dfw-task-toolbar-right .dfw-select { flex: 1; max-width: none; }\n  .dfw-factgrid { grid-template-columns: 1fr; }\n}\n\n/* =========================================================================\n * Queue — quota summary, project/topic lanes, plan ordering, capacity\n * calculator, compose and confirm overlays; plus the project ledger.\n * ========================================================================= */\n\n.dfw-btn-soft-amber { border: 1px solid #f0d5b3; background: #fff8ec; color: #9a5b12; }\n.dfw-btn-soft-amber:hover { background: #fff2dd; border-color: #e8c18f; }\n\n/* --------------------------------------------------------------- queue hero */\n.dfw-queue-summary {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 250px;\n  gap: 26px;\n  align-items: center;\n  overflow: hidden;\n  padding: 20px 24px 18px;\n  border-radius: 22px;\n  background:\n    radial-gradient(520px 240px at 96% -20%, rgba(45, 212, 191, 0.2), transparent 66%),\n    linear-gradient(116deg, #0c243b 0%, #113450 55%, #0f4654 100%);\n  color: #fff;\n  box-shadow: 0 15px 36px rgba(9, 31, 52, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.08);\n}\n.dfw-queue-summary-main { min-width: 0; }\n.dfw-queue-summary-main > .dfw-card-eyebrow { color: rgba(206, 229, 248, 0.66); font-size: 9px; }\n.dfw-queue-summary-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: 11px; }\n.dfw-queue-summary-row > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; padding-left: 12px; border-left: 1px solid rgba(187, 217, 240, 0.17); }\n.dfw-queue-summary-row > div:first-child { padding-left: 0; border-left: 0; }\n.dfw-queue-summary-row strong { color: #f4faff; font-family: var(--font-display); font-size: 23px; font-weight: 650; line-height: 1.2; letter-spacing: -0.025em; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.dfw-queue-summary-row span { color: rgba(195, 219, 239, 0.7); font-size: 9.5px; line-height: 1.5; }\n.dfw-queue-summary .dfw-capbar { margin-top: 14px; }\n.dfw-queue-summary .dfw-capbar-track { height: 7px; background: rgba(255, 255, 255, 0.12); box-shadow: inset 0 1px 2px rgba(4, 17, 30, 0.25); }\n.dfw-queue-summary .dfw-cap-seg-free { background: rgba(202, 223, 240, 0.15); }\n.dfw-cap-seg.is-pending { opacity: 0.5; }\n.dfw-queue-summary .dfw-capbar-legend { color: rgba(193, 218, 238, 0.7); }\n.dfw-queue-summary .dfw-capbar-legend strong { color: #edf8ff; }\n.dfw-queue-summary .dfw-capbar-legend .used { background: #5f9bf5; }\n.dfw-queue-summary .dfw-capbar-legend .free { background: rgba(214, 232, 247, 0.3); }\n.dfw-queue-summary-window { display: flex; flex-direction: column; gap: 3px; min-width: 0; padding: 12px 14px 11px; border: 1px solid rgba(189, 221, 245, 0.17); border-radius: 15px; background: rgba(255, 255, 255, 0.065); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07); }\n.dfw-queue-summary-window .dfw-card-eyebrow { color: rgba(203, 227, 246, 0.62); font-size: 9px; }\n.dfw-queue-summary-window > strong { color: #b9f3e8; font-family: var(--font-mono); font-size: 23px; font-weight: 600; line-height: 1.25; letter-spacing: -0.03em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.dfw-queue-summary-window > span:last-child { color: rgba(192, 219, 239, 0.72); font-size: 9.5px; line-height: 1.55; }\n\n.dfw-queue-layout { display: grid; grid-template-columns: minmax(0, 1fr) 316px; gap: 13px; margin-top: 13px; align-items: start; }\n.dfw-queue-main { min-width: 0; }\n.dfw-queue-side { position: sticky; top: 12px; display: flex; flex-direction: column; gap: 10px; min-width: 0; }\n.dfw-queue-toolbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; margin-bottom: 10px; padding: 0 1px; }\n.dfw-viewtoggle { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border-radius: 11px; background: #eaf0f6; }\n.dfw-viewtoggle > button { display: inline-flex; align-items: center; gap: 5px; padding: 5px 11px; border-radius: 8px; color: #62788f; font-size: 11.5px; font-weight: 600; line-height: 1.5; white-space: nowrap; transition: background 0.15s var(--ease), color 0.15s var(--ease), box-shadow 0.15s var(--ease); }\n.dfw-viewtoggle > button:hover { color: var(--ink); }\n.dfw-viewtoggle > button.is-active { background: #fff; color: #1a3f6d; box-shadow: 0 1px 4px rgba(16, 36, 58, 0.12); }\n.dfw-viewtoggle > button.is-active svg { color: #2563eb; }\n.dfw-lanes { display: flex; flex-direction: column; gap: 10px; }\n.dfw-lane { position: relative; overflow: hidden; padding: 14px 14px 11px; border-radius: 18px; background: #fff; }\n.dfw-lane::before { content: \"\"; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--pc, #2563eb); opacity: 0.9; }\n.dfw-lane.is-archived { background: #fbfcfe; opacity: 0.86; }\n.dfw-lane-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 10px; }\n.dfw-lane-titlewrap { display: flex; align-items: flex-start; gap: 9px; min-width: 0; }\n.dfw-lane-swatch { width: 9px; height: 9px; margin-top: 6px; border-radius: 50%; background: var(--pc, #2563eb); box-shadow: 0 0 0 3px var(--pc-soft, #eaf1fe); flex: none; }\n.dfw-lane-titlewrap > div { min-width: 0; }\n.dfw-lane-name { display: flex; align-items: center; flex-wrap: wrap; gap: 5px 7px; }\n.dfw-lane-name h3 { font-size: 15px; font-weight: 660; letter-spacing: -0.012em; color: #112a43; line-height: 1.45; }\n.dfw-lane-count { color: #899aad; font-size: 9.5px; font-weight: 500; white-space: nowrap; }\n.dfw-lane-titlewrap p { margin-top: 2px; color: #7d90a4; font-size: 10.5px; line-height: 1.6; }\n.dfw-lane-titlewrap p.dfw-lane-nop { color: #98a8b8; font-style: italic; }\n.dfw-lane-stats { display: flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 5px 9px; flex: none; }\n.dfw-lane-stats > span { display: inline-flex; align-items: center; gap: 4px; color: #71869c; font-size: 10px; line-height: 1.5; white-space: nowrap; }\n.dfw-lane-stats > span svg { color: #8ea2b7; }\n.dfw-lane-stats .dfw-btn { padding: 5px 9px; font-size: 10.5px; }\n.dfw-lane-body { display: flex; flex-direction: column; gap: 6px; }\n.dfw-lane-empty { display: flex; align-items: center; gap: 9px; padding: 12px 11px; border: 1px dashed #d8e2ec; border-radius: 11px; background: #fafcfe; color: #8b9caf; font-size: 10.5px; line-height: 1.65; }\n.dfw-lane-empty svg { color: #9fb1c3; flex: none; }\n\n/* ------------------------------------------------------------------ plan */\n.dfw-plan {\n  position: relative;\n  display: grid;\n  grid-template-columns: 38px minmax(0, 1fr) 158px;\n  align-items: start;\n  column-gap: 10px;\n  padding: 10px 11px 10px 8px;\n  border: 1px solid #e4ecf4;\n  border-radius: 13px;\n  background: #fff;\n  transition: border-color 0.16s var(--ease), box-shadow 0.16s var(--ease), background 0.16s var(--ease);\n}\n.dfw-plan:hover { border-color: #cadbea; box-shadow: 0 5px 16px rgba(16, 36, 58, 0.05); }\n.dfw-plan.is-submitted { background: #fbfdfc; border-color: #e3eee9; }\n.dfw-plan.is-archived { opacity: 0.8; background: #fafbfd; }\n.dfw-plan-order { display: flex; flex-direction: column; align-items: center; gap: 4px; padding-top: 1px; }\n.dfw-plan-index { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 9px; background: #f0f5fa; color: #57718d; font-family: var(--font-mono); font-size: 10px; font-weight: 600; line-height: 1; }\n.dfw-plan.is-submitted .dfw-plan-index { background: #edf7f2; color: #25715a; }\n.dfw-reorder { display: flex; flex-direction: column; gap: 1px; }\n.dfw-reorder > button { display: inline-grid; place-items: center; width: 22px; height: 20px; border-radius: 6px; color: #7f93a8; transition: background 0.15s var(--ease), color 0.15s var(--ease); }\n.dfw-reorder > button:hover:not(:disabled) { background: #eaf3fd; color: #2457d6; }\n.dfw-reorder > button:disabled { opacity: 0.28; cursor: not-allowed; }\n.dfw-plan-main { min-width: 0; }\n.dfw-plan-titleline { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 7px; }\n.dfw-plan-titleline h4 { min-width: 0; color: #142e48; font-size: 12.5px; font-weight: 650; line-height: 1.55; letter-spacing: -0.005em; overflow-wrap: anywhere; }\n.dfw-plan-subline { display: flex; align-items: center; flex-wrap: wrap; gap: 3px 8px; margin-top: 4px; color: #7d90a5; font-size: 9.5px; line-height: 1.55; }\n.dfw-plan-subline .dfw-project-chip { font-size: 9px; padding: 1px 6px; }\n.dfw-plan-metaitem { display: inline-flex; align-items: center; gap: 3px; white-space: nowrap; }\n.dfw-plan-metaitem svg { color: #91a3b6; }\n.dfw-plan-workdir { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin-top: 5px; color: #7d91a6; font-size: 9.5px; line-height: 1.6; min-width: 0; }\n.dfw-plan-workdir > svg { color: #8da1b6; flex: none; }\n.dfw-plan-workdir code { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 1px 5px; border-radius: 5px; background: #f2f6fa; color: #4c6783; font-size: 9px; font-weight: 450; }\n.dfw-plan-workdir .dfw-copyicon { width: 22px; height: 22px; }\n.dfw-plan-workdir .dfw-missing { color: #a1855b; font-size: 9.5px; line-height: 1.55; }\n.dfw-plan-note { margin-top: 5px; color: #657d94; font-size: 10px; line-height: 1.65; overflow-wrap: anywhere; white-space: pre-wrap; }\n.dfw-plan-submittedinfo { display: flex; align-items: flex-start; gap: 4px; margin-top: 6px; padding: 5px 7px; border-radius: 7px; background: #f1f8f5; color: #4c7564; font-size: 9px; line-height: 1.55; }\n.dfw-plan-submittedinfo svg { margin-top: 1px; color: #2c8b68; flex: none; }\n.dfw-plan-side { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; min-width: 0; }\n.dfw-plan-cores { display: inline-flex; align-items: baseline; gap: 3px; padding: 4px 8px; border-radius: 9px; background: #eff5ff; color: #1c4caf; line-height: 1.2; white-space: nowrap; }\n.dfw-plan-cores strong { font-family: var(--font-mono); font-size: 13px; font-weight: 630; letter-spacing: -0.03em; }\n.dfw-plan-cores span { color: #7f94ae; font-size: 8.5px; font-weight: 500; }\n.dfw-plan.is-submitted .dfw-plan-cores { background: #eef4f2; color: #3e6d5c; }\n.dfw-plan-projectmove { width: 100%; max-width: 150px; }\n.dfw-plan-projectmove .dfw-select { height: 27px; padding: 0 25px 0 7px; font-size: 9px; border-radius: 7px; color: #60788f; background-position: right 6px center; background-size: 9px; }\n.dfw-plan-actions { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 3px; }\n.dfw-plan-actions .dfw-btn-sm { padding: 5px 7px; font-size: 10px; border-radius: 8px; gap: 4px; }\n.dfw-plan-actions .dfw-iconbtn { width: 27px; height: 27px; border-radius: 8px; }\n\n/* ------------------------------------------------------------- topic lanes */\n.dfw-topic-lanes { display: flex; flex-direction: column; gap: 10px; }\n.dfw-topic-lane { padding: 14px 14px 10px; border-radius: 18px; }\n.dfw-topic-lane-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 9px; }\n.dfw-topic-lane-head h3 { margin-top: 2px; font-size: 15px; font-weight: 660; }\n.dfw-topic-lane-meta { color: #7d91a6; font-size: 10px; line-height: 1.6; padding-top: 16px; white-space: nowrap; }\n.dfw-topic-lane-body { display: flex; flex-direction: column; gap: 6px; }\n.dfw-topic-lane-body .dfw-plan { grid-template-columns: minmax(0, 1fr) 158px; padding-left: 11px; }\n.dfw-topic-lane-body .dfw-plan-order { display: none; }\n.dfw-topic-lane-foot { display: flex; align-items: flex-start; gap: 5px; margin-top: 8px; padding: 6px 8px; border-radius: 8px; background: #f6f9fc; color: #7d91a6; font-size: 9.5px; line-height: 1.6; }\n.dfw-topic-lane-foot svg { margin-top: 1px; flex: none; }\n\n/* ---------------------------------------------------------- capacity card */\n.dfw-cap-card { padding: 16px 16px 14px; border-radius: 18px; }\n.dfw-cap-card > h3 { margin: 2px 0 4px; font-size: 15.5px; font-weight: 660; }\n.dfw-cap-sub { color: #7d90a5; font-size: 10.5px; line-height: 1.7; }\n.dfw-cap-options { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; margin-top: 10px; }\n.dfw-cap-opt { padding: 7px 4px; border: 1px solid #dde7f0; border-radius: 9px; background: #fff; color: #58718b; font-family: var(--font-mono); font-size: 10.5px; font-weight: 550; line-height: 1.3; text-align: center; transition: background 0.15s var(--ease), border-color 0.15s var(--ease), color 0.15s var(--ease), box-shadow 0.15s var(--ease); }\n.dfw-cap-opt:hover { border-color: #a9c4ee; color: #1c4caf; }\n.dfw-cap-opt.is-active { border-color: #2563eb; background: #2563eb; color: #fff; box-shadow: 0 4px 10px rgba(37, 99, 235, 0.22); }\n.dfw-cap-result { margin-top: 10px; padding: 11px 12px 10px; border: 1px solid #dce8f5; border-radius: 13px; background: linear-gradient(145deg, #f3f9ff, #f8fcff 65%, #f2fbff); }\n.dfw-cap-result.dfw-cap-now { border-color: #b2e0d1; background: linear-gradient(145deg, #effbf6, #f6fdfb); }\n.dfw-cap-result.dfw-cap-blocked { border-color: #f4cdc7; background: #fef5f3; }\n.dfw-cap-result.dfw-cap-unknown { border-color: #e6e0cf; background: #fdfbf4; }\n.dfw-cap-resultlabel { color: #748ca3; font-size: 9.5px; font-weight: 550; line-height: 1.5; }\n.dfw-cap-when { margin-top: 2px; color: #163f8d; font-family: var(--font-mono); font-size: 21px; font-weight: 630; line-height: 1.3; letter-spacing: -0.03em; overflow-wrap: anywhere; }\n.dfw-cap-now .dfw-cap-when { color: #0e6c52; }\n.dfw-cap-blocked .dfw-cap-when { color: #9e2e23; }\n.dfw-cap-subline { margin-top: 2px; color: #637e98; font-size: 9.5px; line-height: 1.55; }\n.dfw-cap-note { margin-top: 7px; padding-top: 7px; border-top: 1px solid rgba(127, 160, 190, 0.17); color: #758ba0; font-size: 9.5px; line-height: 1.65; }\n.dfw-sim-list { display: flex; flex-direction: column; gap: 5px; margin: 8px 0 0; padding: 0; list-style: none; }\n.dfw-sim-list li { display: flex; align-items: flex-start; gap: 6px; padding: 5px 6px; border-radius: 7px; background: rgba(255, 255, 255, 0.62); }\n.dfw-sim-dot { width: 6px; height: 6px; margin-top: 4px; border-radius: 50%; background: #2563eb; flex: none; }\n.dfw-sim-dot.walltime { background: #94a3b8; }\n.dfw-sim-list li > span:last-child { display: flex; flex-direction: column; gap: 1px; min-width: 0; }\n.dfw-sim-list strong { color: #34536f; font-family: var(--font-mono); font-size: 9px; font-weight: 550; line-height: 1.5; overflow-wrap: anywhere; }\n.dfw-sim-list em { color: #8295a9; font-size: 9px; font-style: normal; line-height: 1.5; }\n.dfw-cap-pending { display: flex; align-items: flex-start; gap: 5px; margin-top: 8px; padding: 7px 8px; border-radius: 8px; background: #fff9ee; color: #8d611e; font-size: 9.5px; line-height: 1.6; }\n.dfw-cap-pending svg { margin-top: 1px; flex: none; }\n.dfw-cap-card > .dfw-btn { margin-top: 10px; padding: 9px 10px; font-size: 11.5px; }\n.dfw-cap-foot { display: flex; align-items: flex-start; gap: 5px; margin-top: 8px; color: #8d9eb1; font-size: 9px; line-height: 1.6; }\n.dfw-cap-foot svg { margin-top: 1px; flex: none; }\n.dfw-queue-tip { padding: 14px 15px 13px; border-radius: 16px; background: #f9fbfd; box-shadow: none; }\n.dfw-queue-tip h4 { margin: 2px 0 6px; font-size: 12.5px; font-weight: 650; }\n.dfw-queue-tip ol { margin: 0; padding-left: 15px; color: #6b8198; font-size: 9.5px; line-height: 1.8; }\n.dfw-queue-tip li { padding-left: 2px; margin-bottom: 4px; }\n.dfw-queue-tip li:last-child { margin-bottom: 0; }\n.dfw-queue-tip strong { color: #3c5975; font-weight: 650; }\n.dfw-queue-tip code { background: #eaf1f8; font-size: 8.5px; padding: 1px 3px; }\n\n/* ----------------------------------------------------------- composer head */\n.dfw-composer-head { margin: 2px 0 15px; }\n.dfw-composer-head h2 { margin-top: 4px; font-size: 23px; font-weight: 680; letter-spacing: -0.025em; }\n.dfw-composer-head p { margin-top: 6px; color: #6c8298; font-size: 12px; line-height: 1.7; }\n.dfw-composer-panel-sm { width: min(700px, 100%) !important; }\n.dfw-composer-panel .dfw-form { gap: 13px; }\n.dfw-composer-panel .dfw-form-foot { padding-top: 11px; }\n\n/* ------------------------------------------------------- confirm additions */\n.dfw-confirm-panel { position: relative; }\n.dfw-confirm-panel.is-danger { box-shadow: 0 30px 90px rgba(7, 19, 34, 0.36), inset 0 3px 0 #d34537; }\n.dfw-confirm-panel.is-warning { box-shadow: 0 30px 90px rgba(7, 19, 34, 0.36), inset 0 3px 0 #d97706; }\n.dfw-confirm-panel.is-blue { box-shadow: 0 30px 90px rgba(7, 19, 34, 0.36), inset 0 3px 0 #4d84ef; }\n.dfw-confirm-panel .dfw-eyebrow { font-size: 9px; margin-bottom: 2px; }\n.dfw-confirm-body .dfw-form-grid { margin-top: 2px; }\n.dfw-confirm-body .dfw-warningbox { width: 100%; }\n.dfw-confirm-body > .dfw-terminal { max-height: 190px; }\n\n/* -------------------------------------------------------------- projects */\n.dfw-project-overview { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-bottom: 13px; }\n.dfw-project-stat { display: flex; align-items: center; gap: 10px; padding: 13px 14px; border-radius: 16px; box-shadow: 0 1px 2px rgba(16, 36, 58, 0.035); }\n.dfw-project-stat-icon { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 11px; background: var(--tone-soft, #eef3f8); color: var(--tone, #61738a); flex: none; }\n.dfw-project-stat > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }\n.dfw-project-stat strong { color: #102b45; font-family: var(--font-display); font-size: 23px; font-weight: 670; line-height: 1.25; letter-spacing: -0.025em; white-space: nowrap; }\n.dfw-project-stat strong em { color: #8b9caf; font-family: var(--font-sans); font-size: 9.5px; font-style: normal; font-weight: 500; letter-spacing: 0; }\n.dfw-project-stat span:last-child { color: #7c90a5; font-size: 10px; line-height: 1.5; }\n\n.dfw-projects-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 11px; align-items: stretch; }\n.dfw-project-card { display: flex; flex-direction: column; overflow: hidden; border-radius: 19px; background: #fff; }\n.dfw-project-card.is-archived { background: #fbfcfe; }\n.dfw-project-band { position: relative; display: flex; align-items: center; gap: 10px; padding: 15px 16px 13px; border-bottom: 1px solid #edf2f7; background: linear-gradient(115deg, var(--pc-soft, #eef4fb) 0%, #fff 74%); }\n.dfw-project-band::before { content: \"\"; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--pc, #2563eb); }\n.dfw-project-monogram { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 11px; background: var(--pc, #2563eb); color: #fff; font-family: var(--font-mono); font-size: 11px; font-weight: 650; letter-spacing: -0.04em; box-shadow: 0 5px 12px rgba(16, 36, 58, 0.14); flex: none; }\n.dfw-project-band-text { flex: 1; min-width: 0; }\n.dfw-project-key { margin-bottom: 2px; color: #7f93a8; font-family: var(--font-mono); font-size: 8px; font-weight: 500; letter-spacing: 0.075em; line-height: 1.5; }\n.dfw-project-band h3 { font-size: 16px; font-weight: 670; letter-spacing: -0.018em; line-height: 1.4; overflow-wrap: anywhere; }\n.dfw-project-badges { flex: none; align-self: flex-start; }\n.dfw-project-body { flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 12px 16px 10px; }\n.dfw-project-desc { color: #647c93; font-size: 11px; line-height: 1.75; overflow-wrap: anywhere; }\n.dfw-project-stats { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px; }\n.dfw-pstat { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; padding: 8px 3px 7px; border: 1px solid #e9eff5; border-radius: 9px; background: #fafcfe; transition: background 0.15s var(--ease), border-color 0.15s var(--ease), transform 0.15s var(--ease); }\n.dfw-pstat:hover { border-color: #c7daf0; background: #f2f8ff; transform: translateY(-1px); }\n.dfw-pstat strong { color: #1c3d5c; font-family: var(--font-mono); font-size: 13px; font-weight: 620; line-height: 1.25; }\n.dfw-pstat span { color: #8899ac; font-size: 8.5px; line-height: 1.45; white-space: nowrap; }\n.dfw-project-archnote, .dfw-project-archblock, .dfw-project-ready { display: flex; align-items: flex-start; gap: 5px; padding: 7px 8px; border-radius: 8px; font-size: 9.5px; line-height: 1.6; }\n.dfw-project-archnote { background: #f5f7fa; color: #7b8ea2; }\n.dfw-project-archblock { background: #fff8ed; color: #8e611d; }\n.dfw-project-ready { background: #f0f9f5; color: #38745f; }\n.dfw-project-archnote svg, .dfw-project-archblock svg, .dfw-project-ready svg { margin-top: 1px; flex: none; }\n.dfw-project-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; padding: 9px 14px 11px; border-top: 1px solid #f0f4f8; background: #fcfdfe; }\n.dfw-project-actions .dfw-btn-sm { padding: 6px 9px; font-size: 10.5px; border-radius: 8px; gap: 4px; }\n\n.dfw-archive-section { margin-top: 16px; }\n.dfw-archive-head { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 9px; padding: 0 2px; }\n.dfw-archive-head h2 { margin-top: 2px; font-size: 18px; font-weight: 670; letter-spacing: -0.02em; }\n.dfw-archive-head p { margin-top: 4px; color: #7a8ea3; font-size: 10.5px; line-height: 1.65; }\n.dfw-archive-section .dfw-projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n\n.dfw-project-rulecard { display: flex; align-items: flex-start; gap: 8px; margin-top: 14px; padding: 11px 13px; border: 1px solid #e8eef5; border-radius: 12px; background: #f9fbfd; color: #6c8298; font-size: 10.5px; line-height: 1.7; }\n.dfw-project-rulecard > svg { margin-top: 2px; color: #8197ad; flex: none; }\n.dfw-project-rulecard strong { display: block; margin-bottom: 1px; color: #34516d; font-size: 11px; font-weight: 650; }\n\n/* colors picker (project composer) */\n.dfw-colors { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-height: 36px; }\n.dfw-coloropt { position: relative; display: inline-grid; place-items: center; width: 25px; height: 25px; cursor: pointer; }\n.dfw-coloropt input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; width: 100%; height: 100%; }\n.dfw-coloropt > span { width: 21px; height: 21px; border-radius: 50%; background: var(--pc, #2563eb); box-shadow: inset 0 0 0 2px #fff, 0 0 0 1px #dce5ee; transition: transform 0.15s var(--ease), box-shadow 0.15s var(--ease); }\n.dfw-coloropt:hover > span { transform: scale(1.1); }\n.dfw-coloropt input:checked + span { box-shadow: inset 0 0 0 2.5px #fff, 0 0 0 2px var(--pc, #2563eb); transform: scale(1.08); }\n.dfw-coloropt input:focus-visible + span { outline: 2px solid #2563eb; outline-offset: 2px; }\n\n/* --------------------------------------------------------------- responsive */\n@media (max-width: 1180px) {\n  .dfw-queue-layout { grid-template-columns: minmax(0, 1fr) 285px; gap: 10px; }\n  .dfw-plan { grid-template-columns: 34px minmax(0, 1fr) 140px; column-gap: 7px; padding-left: 6px; padding-right: 8px; }\n  .dfw-plan-side { gap: 5px; }\n  .dfw-queue-summary { grid-template-columns: minmax(0, 1fr) 215px; gap: 18px; padding: 18px 20px 16px; }\n}\n@media (max-width: 980px) {\n  .dfw-queue-layout { grid-template-columns: 1fr; }\n  .dfw-queue-side { position: static; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }\n  .dfw-projects-grid, .dfw-archive-section .dfw-projects-grid { grid-template-columns: 1fr; }\n  .dfw-project-overview { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n@media (max-width: 820px) {\n  .dfw-queue-summary { grid-template-columns: 1fr; gap: 12px; }\n  .dfw-queue-summary-row { gap: 8px; }\n  .dfw-lane-head { flex-direction: column; }\n  .dfw-lane-stats { justify-content: flex-start; }\n  .dfw-queue-side { display: flex; }\n  .dfw-topic-lane-body .dfw-plan { grid-template-columns: minmax(0, 1fr) 132px; }\n  .dfw-plan { grid-template-columns: 30px minmax(0, 1fr) 132px; }\n}\n@media (max-width: 620px) {\n  .dfw-queue-summary { padding: 16px 15px 14px; border-radius: 18px; }\n  .dfw-queue-summary-row { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px 8px; }\n  .dfw-queue-summary-row > div:nth-child(3) { padding-left: 0; border-left: 0; }\n  .dfw-queue-summary-row strong { font-size: 21px; }\n  .dfw-queue-summary-window > strong { font-size: 20px; }\n  .dfw-plan, .dfw-topic-lane-body .dfw-plan { grid-template-columns: minmax(0, 1fr) 116px; padding: 9px 9px; column-gap: 7px; }\n  .dfw-plan-order { display: none; }\n  .dfw-plan-titleline h4 { font-size: 12px; }\n  .dfw-plan-actions { justify-content: flex-start; }\n  .dfw-plan-projectmove { max-width: 116px; }\n  .dfw-project-overview { grid-template-columns: 1fr 1fr; gap: 7px; }\n  .dfw-project-stat { padding: 10px 10px; border-radius: 13px; gap: 7px; }\n  .dfw-project-stat strong { font-size: 20px; }\n  .dfw-project-stat-icon { width: 30px; height: 30px; border-radius: 9px; }\n  .dfw-project-band { padding: 12px 12px 11px; }\n  .dfw-project-band h3 { font-size: 14px; }\n  .dfw-project-body { padding: 10px 12px 8px; }\n  .dfw-project-stats { grid-template-columns: repeat(5, minmax(0, 1fr)); }\n  .dfw-pstat span { font-size: 8px; }\n  .dfw-project-actions { padding: 8px 11px 10px; }\n  .dfw-form-grid { grid-template-columns: 1fr; }\n}\n\n/* =========================================================================\n * Knowledge ledger — conclusions, memos, their overlays — then the Server\n * console and the in-page Agent drawer.\n * ========================================================================= */\n\n.dfw-title-count { display: inline-flex; align-items: center; padding: 2px 7px; border-radius: 99px; background: #eaf1f8; color: #5a7690; font-family: var(--font-mono); font-size: 9.5px; font-weight: 550; line-height: 1.5; }\n.dfw-muted-text { color: #8295a9; font-size: 10px; line-height: 1.65; }\n.dfw-mono { font-family: var(--font-mono); }\n\n/* ----------------------------------------------------------- knowledge head */\n.dfw-view-knowledge { display: flex; flex-direction: column; gap: 0; }\n.dfw-knowledge-head { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 16px; }\n.dfw-knowledge-headrow { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; }\n.dfw-knowledge-head h1 { margin-top: 4px; font-family: var(--font-display); font-size: clamp(25px, 2.5vw, 33px); font-weight: 680; letter-spacing: -0.035em; line-height: 1.25; color: #0e2339; }\n.dfw-knowledge-summaryline { margin-top: 6px; color: #637b92; font-size: 12px; line-height: 1.7; max-width: 740px; }\n.dfw-knowledge-headbadges { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 5px; }\n.dfw-knowledge-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 9px; margin-bottom: 12px; }\n.dfw-kstat { display: flex; align-items: center; gap: 10px; padding: 11px 12px; border-radius: 14px; box-shadow: 0 1px 2px rgba(16, 36, 58, 0.035); }\n.dfw-kstat-icon { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 10px; background: var(--tone-soft, #eef4fb); color: var(--tone, #56718f); flex: none; }\n.dfw-kstat > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }\n.dfw-kstat strong { color: #102b45; font-family: var(--font-display); font-size: 20px; font-weight: 670; letter-spacing: -0.025em; line-height: 1.25; white-space: nowrap; }\n.dfw-kstat span { color: #7e91a5; font-size: 9.5px; line-height: 1.5; }\n.dfw-knowledge-toolbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; margin-bottom: 11px; padding: 9px 10px; border: 1px solid #e7eef5; border-radius: 14px; background: rgba(255, 255, 255, 0.7); }\n.dfw-knowledge-toolbar-right { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; min-width: 0; }\n.dfw-knowledge-toolbar .dfw-searchbox { flex: 1 1 220px; min-width: 190px; max-width: 360px; }\n.dfw-knowledge-toolbar .dfw-select { height: 33px; font-size: 11px; border-radius: 9px; padding-left: 10px; }\n.dfw-knowledge-toolbar .dfw-segment { flex-wrap: wrap; }\n.dfw-knowledge-toolbar .dfw-segment-btn { font-size: 10.5px; padding: 5px 9px; }\n.dfw-knowledge-toolbar .dfw-btn { height: 33px; border-radius: 9px; }\n.dfw-knowledge-foot { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; margin-top: 12px; padding: 0 2px; }\n.dfw-knowledge-foot-left { display: flex; align-items: flex-start; gap: 6px; max-width: 720px; }\n.dfw-knowledge-footnote { color: #8999aa; font-size: 9.5px; line-height: 1.7; }\n.dfw-knowledge-hint, .dfw-memo-tip { display: flex; align-items: flex-start; gap: 6px; padding: 8px 10px; border-radius: 10px; background: #f2f8fd; color: #627f9b; font-size: 9.5px; line-height: 1.65; }\n.dfw-knowledge-hint svg, .dfw-memo-tip svg { margin-top: 1px; flex: none; color: #7097bd; }\n\n/* --------------------------------------------------------- conclusion cards */\n.dfw-conc-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: stretch; }\n.dfw-conc-card { position: relative; display: flex; flex-direction: column; overflow: hidden; padding: 14px 15px 11px; border-radius: 17px; background: #fff; transition: border-color 0.16s var(--ease), box-shadow 0.16s var(--ease), transform 0.16s var(--ease); }\n.dfw-conc-card:hover { border-color: #cbdbeb; box-shadow: 0 8px 22px rgba(16, 36, 58, 0.06); }\n.dfw-conc-card::before { content: \"\"; position: absolute; left: 0; top: 14px; bottom: 14px; width: 3px; border-radius: 0 3px 3px 0; background: linear-gradient(180deg, #0e7490, #2563eb); opacity: 0.72; }\n.dfw-conc-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }\n.dfw-conc-badges { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; min-width: 0; }\n.dfw-conc-update { display: inline-flex; align-items: center; gap: 3px; color: #2c7a64; font-size: 8.5px; font-weight: 550; line-height: 1.5; white-space: nowrap; padding: 2px 6px; border-radius: 99px; background: #eef9f4; }\n.dfw-conc-id { color: #96a7b8; font-family: var(--font-mono); font-size: 8px; line-height: 1.5; white-space: nowrap; padding-top: 2px; }\n.dfw-conc-title { margin-top: 8px; }\n.dfw-conc-titlebtn { display: block; width: 100%; text-align: left; color: #112d48; font-family: var(--font-display); font-size: 17.5px; font-weight: 660; line-height: 1.45; letter-spacing: -0.018em; transition: color 0.15s var(--ease); }\n.dfw-conc-titlebtn:hover { color: #1d4ed8; }\n.dfw-conc-summary { margin-top: 6px; color: #5a738b; font-size: 11.5px; line-height: 1.78; white-space: pre-wrap; overflow-wrap: anywhere; }\n.dfw-conc-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; margin-top: 9px; color: #7c91a6; font-size: 9.5px; line-height: 1.6; }\n.dfw-conc-meta-item { display: inline-flex; align-items: center; gap: 3px; white-space: nowrap; }\n.dfw-conc-meta-item svg { color: #90a4b7; }\n.dfw-conc-evidence { display: flex; align-items: flex-start; flex-wrap: wrap; gap: 4px; margin-top: 8px; padding-top: 8px; border-top: 1px dashed #e5edf5; }\n.dfw-conc-evlabel { display: inline-flex; align-items: center; gap: 3px; margin-right: 1px; color: #8b9eb1; font-size: 8.5px; line-height: 1.7; white-space: nowrap; }\n.dfw-evidence-chip { display: inline-flex; align-items: center; gap: 3px; padding: 2px 6px; border-radius: 6px; background: #f2f7fc; color: #4a6d8d; font-family: var(--font-mono); font-size: 8px; font-weight: 500; line-height: 1.55; }\n.dfw-tagrow { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; margin-top: 8px; }\n.dfw-tag { display: inline-flex; align-items: center; padding: 2px 6px; border-radius: 5px; background: #edf4fb; color: #4c6b89; font-size: 8.5px; line-height: 1.55; white-space: nowrap; }\n.dfw-topic-tag { display: inline-flex; align-items: center; gap: 3px; padding: 2px 6px; border-radius: 5px; background: #eef7f8; color: #256a78; font-size: 8.5px; font-weight: 500; line-height: 1.55; white-space: nowrap; }\n.dfw-conc-foot { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px; margin-top: auto; padding-top: 10px; }\n.dfw-conc-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 3px; margin-left: auto; }\n.dfw-conc-actions .dfw-btn-sm { padding: 5px 8px; font-size: 10px; border-radius: 8px; gap: 4px; }\n.dfw-conc-archivebtn { color: #8195a9 !important; }\n.dfw-conc-foot > .dfw-muted-text { margin-right: auto; }\n\n.dfw-confirmbar { display: flex; align-items: center; flex-wrap: wrap; gap: 7px 10px; padding: 7px 8px 7px 10px; border: 1px solid #f2c9c3; border-radius: 10px; background: #fff5f3; }\n.dfw-confirmbar-text { flex: 1; min-width: 140px; color: #954136; font-size: 10px; line-height: 1.55; }\n.dfw-confirmbar-actions { display: flex; align-items: center; gap: 4px; margin-left: auto; }\n\n/* ------------------------------------------------------- knowledge overlays */\n.dfw-knowledge-overlay { position: fixed; inset: 0; z-index: 900; display: flex; align-items: center; justify-content: center; padding: 20px; overflow-y: auto; }\n.dfw-knowledge-overlay > .dfw-overlay-scrim { position: absolute; inset: 0; z-index: 0; }\n.dfw-knowledge-panel { position: relative; z-index: 1; width: min(900px, 100%); max-height: calc(100vh - 40px); display: flex; flex-direction: column; overflow: hidden; border-radius: 24px; background: #fff; box-shadow: 0 30px 90px rgba(7, 19, 34, 0.36); animation: dfw-overlay-in 0.22s var(--ease); }\n.dfw-knowledge-panel > .dfw-knowledge-head { flex: none; margin: 0; padding: 19px 22px 14px; border-bottom: 1px solid #e9eff5; background: linear-gradient(180deg, #fcfdfe, #fff); }\n.dfw-knowledge-panel > .dfw-knowledge-head h2 { margin-top: 4px; font-size: 23px; font-weight: 680; letter-spacing: -0.025em; }\n.dfw-knowledge-headrow { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; }\n.dfw-knowledge-overlay .dfw-overlay-kicker { display: inline-flex; align-items: center; gap: 4px; color: #6c8aa7; font-family: var(--font-mono); font-size: 8.5px; font-weight: 550; letter-spacing: 0.08em; line-height: 1.6; }\n.dfw-knowledge-overlay .dfw-overlay-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.dfw-knowledge-overlay .dfw-overlay-top-right { display: flex; align-items: center; gap: 4px; }\n.dfw-knowledge-form { display: flex; flex-direction: column; gap: 13px; overflow-y: auto; padding: 17px 22px 19px; }\n.dfw-knowledge-form .dfw-title-input { width: 100%; padding: 11px 13px; border: 1px solid #dce6ef; border-radius: 11px; background: #fbfdff; color: #102b45; font-family: var(--font-display); font-size: 19px; font-weight: 650; letter-spacing: -0.02em; line-height: 1.45; outline: none; transition: border-color 0.15s var(--ease), box-shadow 0.15s var(--ease); }\n.dfw-knowledge-form .dfw-title-input:focus { border-color: #7ea5eb; background: #fff; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }\n.dfw-knowledge-form .dfw-fieldlabel { display: flex; align-items: center; gap: 4px; color: #5f7890; font-size: 10px; font-weight: 600; line-height: 1.5; margin-bottom: 4px; }\n.dfw-knowledge-textarea { width: 100%; min-height: 170px; resize: vertical; padding: 11px 12px; border: 1px solid #dce6ef; border-radius: 11px; background: #fbfdff; color: #29425c; font-family: var(--font-sans); font-size: 12.5px; line-height: 1.85; outline: none; }\n.dfw-knowledge-textarea:focus { border-color: #7ea5eb; background: #fff; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }\n.dfw-knowledge-form .dfw-field-wide { grid-column: 1 / -1; }\n.dfw-evidence-picker { padding: 11px 12px; border: 1px solid #e2eaf2; border-radius: 12px; background: #fbfdff; }\n.dfw-evidence-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px; margin-top: 7px; }\n.dfw-evidence-option { display: flex; align-items: flex-start; gap: 7px; padding: 7px 8px; border: 1px solid #e5edf5; border-radius: 9px; background: #fff; cursor: pointer; transition: border-color 0.15s var(--ease), background 0.15s var(--ease); }\n.dfw-evidence-option:hover { border-color: #bfd5ef; }\n.dfw-evidence-option input { position: absolute; opacity: 0; width: 0; height: 0; }\n.dfw-evidence-option-dot { display: inline-grid; place-items: center; width: 15px; height: 15px; margin-top: 1px; border: 1.5px solid #c3d1df; border-radius: 5px; color: transparent; flex: none; }\n.dfw-evidence-option input:checked + .dfw-evidence-option-dot { border-color: #2563eb; background: #2563eb; color: #fff; }\n.dfw-evidence-option-name { display: flex; flex-direction: column; min-width: 0; color: #36536f; font-family: var(--font-mono); font-size: 9.5px; font-weight: 550; line-height: 1.55; }\n.dfw-evidence-option-meta { color: #8a9eb2; font-family: var(--font-sans); font-size: 8.5px; font-weight: 400; line-height: 1.5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.dfw-knowledge-footnote { color: #8a9bad; font-size: 9.5px; line-height: 1.7; }\n.dfw-form-error { display: flex; align-items: flex-start; gap: 6px; padding: 8px 10px; border: 1px solid #f3c7c2; border-radius: 10px; background: #fff5f3; color: #9a372c; font-size: 11px; line-height: 1.65; }\n.dfw-form-error svg { margin-top: 2px; flex: none; }\n.dfw-form-hint { color: #8b9daf; font-size: 9.5px; line-height: 1.6; }\n\n/* ------------------------------------------------------------------- memos */\n.dfw-memo-grid { display: grid; grid-template-columns: minmax(0, 1fr) 292px; gap: 12px; align-items: start; }\n.dfw-memo-main { min-width: 0; }\n.dfw-memo-panel { overflow: hidden; padding: 0; border-radius: 19px; background: #fff; }\n.dfw-memo-toolbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; padding: 11px 13px; border-bottom: 1px solid #eaf0f6; background: #fcfdfe; }\n.dfw-memo-toolbar .dfw-searchbox { flex: 1 1 200px; max-width: 310px; }\n.dfw-memo-toolbar-right { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }\n.dfw-memo-toolbar .dfw-select { height: 33px; font-size: 11px; border-radius: 9px; }\n.dfw-memo-toolbar .dfw-segment-btn { font-size: 10.5px; padding: 5px 9px; }\n.dfw-memo-headline { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding: 11px 14px 9px; }\n.dfw-memo-headline-left { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }\n.dfw-memo-headline-dot { width: 6px; height: 6px; border-radius: 50%; background: #0f9a7e; box-shadow: 0 0 0 3px #e6f7f1; }\n.dfw-memo-headline h2 { font-family: var(--font-display); font-size: 17px; font-weight: 660; letter-spacing: -0.02em; color: #102b45; line-height: 1.45; }\n.dfw-memo-headline-right { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }\n.dfw-memo-progress { display: inline-flex; align-items: center; gap: 5px; color: #6f859a; font-size: 9.5px; line-height: 1.5; white-space: nowrap; }\n.dfw-memo-probar { width: 82px; height: 5px; border-radius: 99px; background: #e8eff5; overflow: hidden; }\n.dfw-memo-probar > i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #16a083, #38b99e); }\n.dfw-memo-list { display: flex; flex-direction: column; margin: 0; padding: 0 10px 8px; list-style: none; }\n.dfw-memo-item { display: flex; align-items: flex-start; gap: 9px; padding: 10px 4px; border-top: 1px solid #f0f4f8; transition: background 0.15s var(--ease); }\n.dfw-memo-item:hover { background: #fbfdff; }\n.dfw-memo-item.is-done { opacity: 0.72; }\n/* The list's outside-detail completion toggle is an icon button; without\n   explicit box sizing an open memo renders it empty and 0×0, making the\n   primary \"tick from the ledger\" interaction invisible and unclickable. */\n.dfw-memo-check { flex: none; display: inline-grid; place-items: center; width: 18px; height: 18px; margin-top: 2px; padding: 0; border: 1.5px solid #b8c8d8; border-radius: 6px; background: #fff; color: #fff; cursor: pointer; transition: background 0.15s var(--ease), border-color 0.15s var(--ease), color 0.15s var(--ease); }\n.dfw-memo-check:hover { border-color: #2b9d82; background: #f1fbf8; }\n.dfw-memo-check.is-checked { border-color: #15977e; background: #15977e; }\n.dfw-memo-check:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\n.dfw-memo-donefield { position: relative; flex: none; margin-top: 2px; cursor: pointer; }\n.dfw-memo-donefield input { position: absolute; opacity: 0; width: 0; height: 0; }\n.dfw-memo-donemark { display: inline-grid; place-items: center; width: 18px; height: 18px; border: 1.5px solid #b8c8d8; border-radius: 6px; background: #fff; color: transparent; transition: background 0.15s var(--ease), border-color 0.15s var(--ease), color 0.15s var(--ease); }\n.dfw-memo-donefield input:hover + .dfw-memo-donemark { border-color: #2b9d82; }\n.dfw-memo-donefield input:checked + .dfw-memo-donemark { border-color: #15977e; background: #15977e; color: #fff; }\n.dfw-memo-donefield input:focus-visible + .dfw-memo-donemark { outline: 2px solid #2563eb; outline-offset: 2px; }\n.dfw-memo-mainbtn { flex: 1; min-width: 0; text-align: left; cursor: pointer; }\n.dfw-memo-title { display: block; color: #183550; font-size: 12.5px; font-weight: 620; line-height: 1.55; overflow-wrap: anywhere; }\n.dfw-memo-item.is-done .dfw-memo-title { color: #72889e; text-decoration: line-through; text-decoration-color: #b3c1cf; }\n.dfw-memo-preview { display: -webkit-box; margin-top: 3px; color: #72869a; font-size: 10.5px; line-height: 1.7; overflow: hidden; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow-wrap: anywhere; }\n.dfw-memo-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 8px; margin-top: 5px; color: #8b9daf; font-size: 9px; line-height: 1.5; }\n.dfw-memo-meta > span { display: inline-flex; align-items: center; gap: 3px; white-space: nowrap; }\n.dfw-memo-editbtn { flex: none; margin-top: 1px; width: 27px; height: 27px; border-radius: 8px; }\n.dfw-memo-footnote { padding: 8px 14px 10px; border-top: 1px solid #f0f4f8; color: #899bad; font-size: 9.5px; line-height: 1.65; background: #fcfdfe; }\n.dfw-memo-aside { display: flex; flex-direction: column; gap: 10px; min-width: 0; }\n.dfw-memo-aside .dfw-card { padding: 15px 15px 14px; border-radius: 18px; }\n.dfw-memo-big { display: flex; align-items: baseline; gap: 5px; margin-top: 4px; }\n.dfw-memo-big strong { font-family: var(--font-display); font-size: 38px; font-weight: 670; line-height: 1.05; letter-spacing: -0.035em; color: #0e6c5d; }\n.dfw-memo-big span { color: #7e94a9; font-size: 10.5px; line-height: 1.5; }\n.dfw-memo-prows { display: flex; flex-direction: column; gap: 7px; margin-top: 13px; padding-top: 10px; border-top: 1px solid #edf2f7; }\n.dfw-memo-prow { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.dfw-memo-pname { color: #5f7a93; font-size: 10.5px; line-height: 1.5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.dfw-memo-pcount { color: #34546f; font-family: var(--font-mono); font-size: 9.5px; font-weight: 550; line-height: 1.5; white-space: nowrap; }\n.dfw-memo-prolegend { display: flex; align-items: center; gap: 5px; margin-top: 7px; color: #8395a7; font-size: 9px; line-height: 1.5; flex-wrap: wrap; }\n.dfw-memo-aside .dfw-memo-tip { background: #f6fafd; border: 1px solid #e8f0f7; }\n.dfw-memo-filterhint { display: flex; align-items: center; gap: 5px; padding: 7px 10px; margin: 0 12px 8px; border-radius: 8px; background: #f4f8fc; color: #6b8298; font-size: 9.5px; line-height: 1.6; flex-wrap: wrap; }\n.dfw-memo-aside .dfw-card-eyebrow { color: #7f95ab; font-size: 9px; }\n.dfw-memo-panel .dfw-empty { padding: 22px 14px 26px; }\n\n/* ------------------------------------------------------------------ server */\n.dfw-view-server { display: flex; flex-direction: column; }\n.dfw-syncbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 14px; margin-bottom: 12px; padding: 9px 12px; border: 1px solid #e3ecf4; border-radius: 13px; background: #fbfdff; }\n.dfw-syncbar-left { display: flex; align-items: center; gap: 7px; min-width: 0; flex-wrap: wrap; }\n.dfw-syncbar-icon { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 7px; background: #eaf5ff; color: #2563eb; flex: none; }\n.dfw-syncbar-title { color: #34516d; font-size: 10.5px; font-weight: 600; line-height: 1.5; }\n.dfw-syncbar-sub { color: #8698aa; font-size: 9.5px; line-height: 1.5; }\n.dfw-syncbar-right { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }\n.dfw-syncbar-sep { width: 1px; height: 13px; background: #dbe5ee; }\n.dfw-syncbar-dot { width: 6px; height: 6px; border-radius: 50%; background: #21a588; box-shadow: 0 0 0 3px #e3f6f0; }\n.dfw-live-pill { display: inline-flex; align-items: center; gap: 5px; padding: 3px 8px; border-radius: 99px; background: #ecfaf5; color: #20715e; font-size: 9.5px; font-weight: 550; line-height: 1.5; white-space: nowrap; }\n.dfw-live-dot { width: 5px; height: 5px; border-radius: 50%; background: #16a085; }\n.dfw-srv-error { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; margin-bottom: 11px; padding: 10px 12px; border: 1px solid #f4c9c4; border-radius: 12px; background: #fff5f3; color: #8f3b31; font-size: 10.5px; line-height: 1.65; }\n.dfw-srv-error-actions { display: flex; align-items: center; gap: 5px; }\n.dfw-srv-metrics { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 9px; margin-bottom: 11px; }\n.dfw-srv-metric { display: flex; flex-direction: column; padding: 12px 13px 10px; border-radius: 16px; box-shadow: 0 1px 2px rgba(16, 36, 58, 0.035); min-width: 0; }\n.dfw-srv-metric-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }\n.dfw-srv-metric-label { color: #7d91a6; font-size: 9.5px; line-height: 1.5; white-space: nowrap; }\n.dfw-srv-metric-icon { display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 8px; background: var(--tone-soft, #eef4fb); color: var(--tone, #54708d); flex: none; }\n.dfw-srv-metric > strong { margin-top: 4px; color: #102b45; font-family: var(--font-display); font-size: 25px; font-weight: 670; line-height: 1.25; letter-spacing: -0.03em; white-space: nowrap; font-variant-numeric: tabular-nums; }\n.dfw-srv-metric > strong em { color: #8a9caf; font-family: var(--font-sans); font-size: 9.5px; font-style: normal; font-weight: 450; letter-spacing: 0; }\n.dfw-srv-metric-foot { display: flex; align-items: center; justify-content: space-between; gap: 5px; margin-top: 3px; color: #8798aa; font-size: 9px; line-height: 1.55; }\n.dfw-srv-metric-link { color: #2c6ad6; font-size: 9px; font-weight: 550; white-space: nowrap; display: inline-flex; align-items: center; gap: 1px; }\n.dfw-srv-metric-link:hover { text-decoration: underline; }\n.dfw-srv-two { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.92fr); gap: 11px; align-items: start; margin-bottom: 11px; }\n.dfw-srv-two-bottom { grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); }\n.dfw-srv-panel { padding: 15px 16px 14px; border-radius: 18px; min-width: 0; }\n.dfw-srv-panelhead { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 9px; }\n.dfw-srv-panelhead h2 { margin-top: 2px; font-family: var(--font-display); font-size: 17px; font-weight: 670; letter-spacing: -0.02em; line-height: 1.4; }\n.dfw-srv-panelnote { color: #8597aa; font-size: 9.5px; line-height: 1.65; max-width: 330px; }\n.dfw-srv-subhead { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 12px; padding-top: 11px; border-top: 1px solid #eef3f7; }\n.dfw-srv-subhead h3 { font-size: 12px; font-weight: 650; color: #294764; line-height: 1.5; }\n.dfw-srv-lanetitle, .dfw-srv-lanestat { font-size: 9.5px; line-height: 1.5; white-space: nowrap; }\n.dfw-srv-lanestat { color: #8497aa; }\n.dfw-srv-lane { display: flex; flex-direction: column; gap: 6px; }\n.dfw-srv-lanehead { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.dfw-srv-lane .dfw-srv-jobrow { padding: 7px 8px; border: 1px solid #edf1f6; border-radius: 9px; background: #fcfdfe; }\n.dfw-srv-readonly { display: inline-flex; align-items: center; gap: 4px; color: #8598ab; font-size: 9px; line-height: 1.5; white-space: nowrap; }\n\n/* next window */\n.dfw-nextwin { position: relative; overflow: hidden; padding: 15px 16px 13px; border-radius: 18px; background: radial-gradient(280px 160px at 100% -10%, rgba(22, 163, 132, 0.22), transparent 70%), linear-gradient(135deg, #0d293b, #103e4b); color: #fff; box-shadow: 0 10px 24px rgba(9, 31, 52, 0.14); }\n.dfw-nextwin-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.dfw-nextwin-top .dfw-eyebrow { color: rgba(193, 225, 240, 0.66); font-size: 9px; }\n.dfw-nextwin-time { margin-top: 5px; color: #c3f5e9; font-family: var(--font-mono); font-size: 24px; font-weight: 600; line-height: 1.3; letter-spacing: -0.03em; overflow-wrap: anywhere; }\n.dfw-nextwin-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 9px; margin-top: 4px; color: rgba(203, 226, 240, 0.81); font-size: 10px; line-height: 1.55; }\n.dfw-nextwin-meta strong { color: #f0fbff; font-family: var(--font-mono); font-weight: 550; }\n.dfw-nextwin-note { margin-top: 9px; padding-top: 8px; border-top: 1px solid rgba(183, 219, 237, 0.16); color: rgba(190, 217, 233, 0.7); font-size: 9.5px; line-height: 1.65; }\n.dfw-winlist { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; }\n.dfw-winrow { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 8px; border: 1px solid #edf2f6; border-radius: 8px; background: #fbfdfe; }\n.dfw-winrow-right { color: #55708b; font-family: var(--font-mono); font-size: 9px; line-height: 1.55; white-space: nowrap; }\n.dfw-winrow .dfw-win-time, .dfw-winrow > span:first-child { color: #375775; font-family: var(--font-mono); font-size: 10px; font-weight: 550; line-height: 1.5; }\n\n/* partition usage */\n.dfw-part-list { display: flex; flex-direction: column; gap: 11px; }\n.dfw-part-row { display: flex; flex-direction: column; gap: 4px; }\n.dfw-part-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.dfw-part-name { display: inline-flex; align-items: center; gap: 5px; color: #2e4e6c; font-family: var(--font-mono); font-size: 10.5px; font-weight: 600; line-height: 1.5; }\n.dfw-part-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--tone, #2563eb); flex: none; }\n.dfw-part-batch { padding: 1px 5px; border-radius: 4px; background: #eef4fa; color: #67819b; font-family: var(--font-sans); font-size: 8px; font-weight: 500; line-height: 1.55; }\n.dfw-part-main { color: #365572; font-family: var(--font-mono); font-size: 9.5px; line-height: 1.5; white-space: nowrap; }\n.dfw-part-main strong { color: #12324f; font-weight: 650; }\n.dfw-part-bar { height: 6px; border-radius: 99px; background: #eaf0f6; overflow: hidden; }\n.dfw-part-bar > i { display: block; height: 100%; border-radius: inherit; background: var(--tone, #2563eb); }\n.dfw-part-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; color: #899cad; font-size: 9px; line-height: 1.5; }\n.dfw-part-legend { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; margin-top: 10px; color: #8497aa; font-size: 8.5px; line-height: 1.5; }\n.dfw-part-legend > span { display: inline-flex; align-items: center; gap: 3px; white-space: nowrap; }\n.dfw-part-legend i { width: 6px; height: 6px; border-radius: 2px; background: var(--tone, #2563eb); }\n\n/* priority */\n.dfw-srv-priority { margin-top: 10px; }\n.dfw-priorityrow { display: flex; align-items: flex-start; gap: 7px; padding: 6px 7px; border-top: 1px dashed #eef2f6; }\n.dfw-priorityrow:first-child { border-top: 0; }\n.dfw-prioritybadge { display: inline-flex; align-items: center; justify-content: center; min-width: 20px; padding: 2px 5px; border-radius: 6px; background: #eef5ff; color: #2458ba; font-family: var(--font-mono); font-size: 8.5px; font-weight: 600; line-height: 1.55; flex: none; }\n.dfw-priorityrow > span:last-child { color: #5c7690; font-size: 10px; line-height: 1.6; min-width: 0; overflow-wrap: anywhere; }\n\n/* sync / automation controls */\n.dfw-srv-controls { margin-top: 11px; padding: 10px 11px; border: 1px solid #e7eef5; border-radius: 12px; background: #fbfdff; }\n.dfw-srv-settingrow { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 6px 0; border-top: 1px dashed #e8eef5; }\n.dfw-srv-settingrow:first-child { border-top: 0; padding-top: 0; }\n.dfw-srv-settingrow > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }\n.dfw-srv-settingrow strong { color: #345370; font-size: 10.5px; font-weight: 600; line-height: 1.5; }\n.dfw-srv-settingrow span { color: #889aad; font-size: 9px; line-height: 1.55; }\n.dfw-srv-settingrow .dfw-select { height: 29px; font-size: 10px; border-radius: 8px; padding-left: 8px; flex: none; }\n.dfw-switch { position: relative; display: inline-block; width: 34px; height: 20px; flex: none; cursor: pointer; }\n.dfw-switch input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; z-index: 1; }\n.dfw-switch > span { position: absolute; inset: 0; border-radius: 99px; background: #ced9e4; transition: background 0.18s var(--ease); }\n.dfw-switch > span::after { content: \"\"; position: absolute; left: 3px; top: 3px; width: 14px; height: 14px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(16, 36, 58, 0.2); transition: transform 0.18s var(--ease); }\n.dfw-switch input:checked + span { background: #15977e; }\n.dfw-switch input:checked + span::after { transform: translateX(14px); }\n.dfw-switch input:focus-visible + span { outline: 2px solid #2563eb; outline-offset: 2px; }\n.dfw-srv-control-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-top: 8px; }\n.dfw-srv-actiontext { margin-top: 8px; color: #6e859b; font-size: 10px; line-height: 1.65; }\n.dfw-srv-actionnote { display: flex; align-items: flex-start; gap: 5px; margin-top: 7px; padding: 7px 8px; border-radius: 8px; background: #f5f9fc; color: #7b8fa3; font-size: 9px; line-height: 1.6; }\n.dfw-srv-actionnote svg { margin-top: 1px; flex: none; }\n\n/* snapshot facts */\n.dfw-srv-snapshot { display: flex; flex-direction: column; gap: 0; }\n.dfw-snap-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 10px; }\n.dfw-snap-phase { display: flex; flex-direction: column; gap: 1px; padding: 7px 8px; border: 1px solid #edf2f7; border-radius: 9px; background: #fcfdfe; min-width: 0; }\n.dfw-snap-phase span { color: #8799ac; font-size: 8.5px; line-height: 1.5; }\n.dfw-snap-phase strong { color: #294966; font-family: var(--font-mono); font-size: 10px; font-weight: 550; line-height: 1.5; overflow-wrap: anywhere; }\n.dfw-snap-wide { grid-column: 1 / -1; }\n.dfw-srv-jobid { color: #2a4c6c; font-family: var(--font-mono); font-size: 10px; font-weight: 600; line-height: 1.5; white-space: nowrap; }\n.dfw-srv-joblink { display: inline-flex; align-items: center; gap: 4px; color: #1e4f8f; font-family: var(--font-mono); font-size: 10px; font-weight: 600; line-height: 1.5; white-space: nowrap; }\n.dfw-srv-joblink:hover { color: #2563eb; text-decoration: underline; }\n.dfw-srv-jobname { display: block; color: #1a3854; font-size: 11px; font-weight: 620; line-height: 1.5; overflow-wrap: anywhere; }\n.dfw-srv-jobmeta { margin-top: 2px; color: #8295a9; font-size: 8.5px; line-height: 1.55; }\n.dfw-srv-projects { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin-top: 9px; }\n.dfw-srv-projectdot { display: inline-flex; align-items: center; gap: 4px; padding: 3px 6px; border: 1px solid #e8eef5; border-radius: 7px; background: #fbfdff; color: #56718d; font-size: 9px; line-height: 1.5; white-space: nowrap; }\n.dfw-srv-projectdot > i { width: 5px; height: 5px; border-radius: 50%; background: var(--pc, #2563eb); }\n.dfw-srv-projectdot > b { color: #294966; font-family: var(--font-mono); font-size: 8.5px; font-weight: 600; }\n.dfw-srv-projectdots { display: inline-flex; align-items: center; gap: 3px; }\n.dfw-srv-projectdots i { width: 6px; height: 6px; border-radius: 50%; background: var(--pc, #2563eb); }\n\n/* live job table */\n.dfw-srv-tablewrap { overflow-x: auto; margin: 0 -4px; padding: 0 4px 2px; }\n.dfw-srv-table { width: 100%; border-collapse: collapse; font-size: 10px; }\n.dfw-srv-table th { padding: 6px 7px; border-bottom: 1px solid #e8eef5; color: #889aad; font-size: 8.5px; font-weight: 600; line-height: 1.5; text-align: left; white-space: nowrap; }\n.dfw-srv-table td { padding: 8px 7px; border-bottom: 1px solid #f0f4f8; vertical-align: middle; color: #5d7892; line-height: 1.55; }\n.dfw-srv-table tr:last-child td { border-bottom: 0; }\n.dfw-srv-td-job { min-width: 115px; }\n.dfw-srv-tdcalc { white-space: nowrap; color: #6e859c; }\n.dfw-srv-tdconv { min-width: 105px; }\n.dfw-srv-tdstrong { color: #1f405f; font-weight: 600; }\n.dfw-srv-tdsub { display: block; color: #899bae; font-size: 8.5px; line-height: 1.5; white-space: nowrap; }\n.dfw-srv-td-open { white-space: nowrap; }\n.dfw-srv-td-open .dfw-textlink-sm { display: inline-flex; align-items: center; gap: 3px; color: #2563eb; font-size: 9.5px; font-weight: 600; }\n.dfw-srv-td-open .dfw-textlink-sm:hover { text-decoration: underline; }\n.dfw-srv-projects { flex-wrap: wrap; }\n.dfw-srv-pagefoot { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; margin-top: 12px; color: #889aad; font-size: 9px; line-height: 1.65; }\n.dfw-srv-projects .dfw-srv-projectdots { margin-right: 2px; }\n.dfw-srv-control-actions .dfw-btn-sm { padding: 6px 9px; font-size: 10px; border-radius: 8px; }\n\n/* release / priority list from server module */\n.dfw-srv-panel .dfw-part-list { margin-top: 3px; }\n.dfw-release-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 11px; }\n.dfw-release-head h3 { font-size: 12px; font-weight: 650; color: #294764; }\n.dfw-release-more { display: inline-flex; align-items: center; gap: 3px; color: #2b67d6; font-size: 9.5px; font-weight: 550; }\n.dfw-release-more:hover { text-decoration: underline; }\n.dfw-releaselist { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; }\n.dfw-releaserow { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 8px; border: 1px solid #edf2f7; border-radius: 8px; background: #fbfdfe; }\n.dfw-releasename { color: #365775; font-size: 10px; line-height: 1.55; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.dfw-releasetime { color: #6985a0; font-family: var(--font-mono); font-size: 9px; line-height: 1.55; white-space: nowrap; }\n.dfw-release-warn { display: flex; align-items: flex-start; gap: 5px; margin-top: 8px; padding: 7px 8px; border-radius: 8px; background: #fff9ee; color: #886020; font-size: 9px; line-height: 1.6; }\n.dfw-release-warn svg { margin-top: 1px; flex: none; }\n\n/* ---------------------------------------------------------------- host sizing */\n.dfw-host { display: flex; flex-direction: column; width: 100%; height: 100%; min-height: 0; flex: 1 1 auto; }\n.dfw-host > .dfw-app { flex: 1 1 auto; }\n.dfw-shell-host { display: flex; flex-direction: column; width: 100%; height: 100%; min-height: 0; flex: 1 1 auto; }\n\n@keyframes dfw-pulse { 0%, 100% { opacity: 0.35; transform: scale(0.9); } 50% { opacity: 1; transform: scale(1.1); } }\n@keyframes dfw-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }\n@keyframes dfw-fade-in { from { opacity: 0; } to { opacity: 1; } }\n@keyframes dfw-drawer-in { from { transform: translateX(36px); opacity: 0.4; } to { transform: translateX(0); opacity: 1; } }\n\n/* --------------------------------------------------------------- responsive */\n@media (max-width: 1180px) {\n  .dfw-memo-grid { grid-template-columns: minmax(0, 1fr) 250px; }\n  .dfw-srv-two { grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.95fr); }\n  .dfw-srv-metric > strong { font-size: 22px; }\n}\n@media (max-width: 980px) {\n  .dfw-conc-grid { grid-template-columns: 1fr; }\n  .dfw-memo-grid { grid-template-columns: 1fr; }\n  .dfw-memo-aside { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }\n  .dfw-srv-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .dfw-srv-two, .dfw-srv-two-bottom { grid-template-columns: 1fr; }\n  .dfw-knowledge-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n@media (max-width: 700px) {\n  .dfw-evidence-row { grid-template-columns: 1fr; }\n  .dfw-knowledge-overlay { padding: 10px; align-items: flex-end; }\n  .dfw-knowledge-panel { max-height: calc(100vh - 20px); border-radius: 20px 20px 14px 14px; }\n  .dfw-knowledge-panel > .dfw-knowledge-head { padding: 15px 15px 11px; }\n  .dfw-knowledge-form { padding: 13px 15px 15px; }\n  .dfw-knowledge-panel > .dfw-knowledge-head h2 { font-size: 20px; }\n  .dfw-memo-toolbar { padding: 9px 10px; }\n  .dfw-memo-list { padding: 0 5px 6px; }\n  .dfw-memo-aside { display: flex; }\n  .dfw-srv-metrics { grid-template-columns: 1fr 1fr; gap: 7px; }\n  .dfw-srv-metric { padding: 10px 10px 9px; border-radius: 13px; }\n  .dfw-srv-metric > strong { font-size: 21px; }\n  .dfw-srv-panel { padding: 13px 12px 12px; }\n  .dfw-syncbar { padding: 8px 9px; }\n}\n@media (max-width: 480px) {\n  .dfw-knowledge-head { margin-bottom: 11px; }\n  .dfw-knowledge-toolbar { padding: 8px; }\n  .dfw-knowledge-toolbar .dfw-searchbox { flex-basis: 100%; max-width: none; }\n  .dfw-knowledge-toolbar .dfw-segment-btn { padding: 5px 8px; font-size: 10px; }\n  .dfw-conc-card { padding: 12px 12px 10px; }\n  .dfw-conc-titlebtn { font-size: 16px; }\n  .dfw-memo-headline { padding: 9px 11px 8px; }\n  .dfw-srv-metrics { grid-template-columns: 1fr 1fr; }\n  .dfw-snap-grid { grid-template-columns: 1fr; }\n}\n\n/* =========================================================================\n * Lightweight DFT bench v2 — Agent analysis drawer\n * A paper-and-ink side panel with a deep ink masthead, restrained teal/blue\n * signals and a calm, readable transcript. Scoped under .dfw-app.\n * ========================================================================= */\n\n.dfw-app .dfw-agent-layer {\n  position: fixed;\n  inset: 0;\n  z-index: 1700;\n  overflow: hidden;\n  pointer-events: auto;\n}\n\n.dfw-app .dfw-agent-scrim {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  border-radius: 0;\n  background: rgba(7, 19, 33, 0.46);\n  -webkit-backdrop-filter: blur(3px);\n  backdrop-filter: blur(3px);\n  cursor: pointer;\n}\n.dfw-app .dfw-agent-scrim:hover { background: rgba(7, 19, 33, 0.5); }\n.dfw-app .dfw-agent-layer.is-entering .dfw-agent-scrim { animation: dfw-agent-scrim-in 0.22s var(--ease) both; }\n\n.dfw-app .dfw-agent-drawer {\n  position: absolute;\n  top: 140px;\n  right: 28px;\n  bottom: 140px;\n  width: min(540px, calc(100vw - 56px));\n  z-index: 2;\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  overflow: hidden;\n  background: var(--paper);\n  border: 1px solid rgba(199, 214, 229, 0.85);\n  border-radius: 24px;\n  box-shadow: 0 34px 96px rgba(5, 17, 31, 0.42), 0 6px 22px rgba(5, 17, 31, 0.18);\n  outline: none;\n}\n.dfw-app .dfw-agent-layer.is-entering .dfw-agent-drawer { animation: dfw-agent-slide-in 0.28s var(--ease) both; }\n\n.dfw-app .dfw-agent-layer.is-maximized .dfw-agent-drawer {\n  top: 16px;\n  right: 16px;\n  bottom: 16px;\n  left: 16px;\n  width: auto;\n  height: auto;\n  max-width: none;\n  border-radius: 22px;\n}\n\n/* ------------------------------------------------------------------ header */\n.dfw-app .dfw-agent-head {\n  flex: none;\n  position: relative;\n  z-index: 3;\n  padding: 16px 18px 15px;\n  background:\n    radial-gradient(420px 120px at 8% 0%, rgba(74, 156, 255, 0.28), transparent 68%),\n    linear-gradient(132deg, #0d2136 0%, #14334e 56%, #113b46 100%);\n  color: #f2f7fd;\n  border-bottom: 1px solid rgba(255, 255,255,0.08);\n}\n.dfw-app .dfw-agent-headinner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-width: 0;\n}\n.dfw-app .dfw-agent-headmain { display: flex; align-items: center; gap: 11px; min-width: 0; }\n.dfw-app .dfw-agent-mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 38px;\n  height: 38px;\n  border-radius: 12px;\n  color: #ffffff;\n  background: linear-gradient(140deg, #3683e8, #12a695);\n  box-shadow: inset 0 1px 0 rgba(255,255,255,0.25), 0 6px 18px rgba(4, 24, 44, 0.35);\n}\n.dfw-app .dfw-agent-headtext { min-width: 0; }\n.dfw-app .dfw-agent-headtext h2,\n.dfw-app .dfw-agent-title {\n  margin: 0;\n  color: #f7fbff;\n  font-family: var(--font-display);\n  font-size: 16.5px;\n  font-weight: 660;\n  letter-spacing: -0.01em;\n  line-height: 1.3;\n}\n.dfw-app .dfw-agent-headsub {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  margin: 2px 0 0;\n  max-width: 330px;\n  color: rgba(222, 238, 252, 0.74);\n  font-size: 11.5px;\n  line-height: 1.45;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dfw-app .dfw-agent-headsub span { overflow: hidden; text-overflow: ellipsis; }\n.dfw-app .dfw-agent-headactions { display: flex; align-items: center; gap: 7px; flex: none; }\n.dfw-app .dfw-agent-headactions .dfw-agent-iconbtn {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  color: #e8f2ff;\n  background: rgba(255,255,255,0.08);\n  border: 1px solid rgba(255,255,255,0.10);\n}\n.dfw-app .dfw-agent-headactions .dfw-agent-iconbtn:hover { background: rgba(255,255,255,0.16); color: #ffffff; }\n.dfw-app .dfw-agent-headactions .dfw-agent-close:hover { background: rgba(220, 76, 62, 0.35); border-color: rgba(255,170,160,0.25); }\n.dfw-app .dfw-agent-busy-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 26px;\n  padding: 0 10px;\n  border-radius: 99px;\n  border: 1px solid rgba(255,255,255,0.14);\n  background: rgba(255,255,255,0.10);\n  color: #d9fbf4;\n  font-size: 11px;\n  font-weight: 650;\n  white-space: nowrap;\n  letter-spacing: 0.02em;\n}\n.dfw-app .dfw-agent-busydot {\n  display: inline-block;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #5eead4;\n  box-shadow: 0 0 0 3px rgba(94, 234, 212, 0.14);\n  animation: dfw-agent-pulse 1.15s ease-in-out infinite;\n}\n\n/* ------------------------------------------------------------------ subbar */\n.dfw-app .dfw-agent-subbar {\n  flex: none;\n  padding: 10px 18px;\n  background: #f7f9fc;\n  border-bottom: 1px solid var(--line);\n}\n.dfw-app .dfw-agent-subbarinner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  min-width: 0;\n}\n.dfw-app .dfw-agent-threadselwrap { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1 1 auto; }\n.dfw-app .dfw-agent-threadlabel { flex: none; color: var(--muted); font-size: 11px; font-weight: 700; letter-spacing: 0.03em; }\n.dfw-app .dfw-agent-threadsel { flex: 0 1 300px; min-width: 0; max-width: 100%; }\n.dfw-app .dfw-agent-threadsel select,\n.dfw-app .dfw-agent-threadsel .dfw-select {\n  width: 100%;\n  height: 32px;\n  padding: 0 28px 0 10px;\n  border: 1px solid #d6e1ed;\n  border-radius: 9px;\n  background: #ffffff;\n  color: var(--ink);\n  font-size: 12px;\n  font-weight: 550;\n  text-overflow: ellipsis;\n  outline: none;\n  transition: border-color 0.15s var(--ease), box-shadow 0.15s var(--ease);\n}\n.dfw-app .dfw-agent-threadsel select:hover { border-color: #b9cee4; }\n.dfw-app .dfw-agent-threadsel select:focus-visible,\n.dfw-app .dfw-agent-threadsel .dfw-select:focus-visible { outline: 2px solid var(--blue-2); outline-offset: 1px; }\n.dfw-app .dfw-agent-threadactions { display: flex; align-items: center; gap: 5px; flex: none; }\n\n.dfw-app .dfw-agent-ghostbtn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  height: 30px;\n  padding: 0 9px;\n  border: 1px solid #d9e3ee;\n  border-radius: 8px;\n  background: #ffffff;\n  color: #3d5872;\n  font-size: 11.5px;\n  font-weight: 620;\n  white-space: nowrap;\n  transition: background 0.15s var(--ease), border-color 0.15s var(--ease), color 0.15s var(--ease);\n}\n.dfw-app .dfw-agent-ghostbtn:hover { background: #f0f5fb; border-color: #bfd1e3; color: var(--ink); }\n.dfw-app .dfw-agent-ghostbtn:disabled { opacity: 0.45; cursor: not-allowed; }\n.dfw-app .dfw-agent-ghostbtn.dfw-agent-delete:hover { color: var(--red); border-color: #f0c1ba; background: #fff6f4; }\n.dfw-app .dfw-agent-ghostbtn.dfw-agent-delete.is-armed { color: #ffffff; background: #b42318; border-color: #b42318; }\n.dfw-app .dfw-agent-continue { color: var(--blue-2); border-color: #c9d8fb; background: #f5f8ff; }\n.dfw-app .dfw-agent-continue:hover { background: #eaf0ff; border-color: #a8c0f2; color: #1743ae; }\n\n/* ------------------------------------------------------------- model row */\n.dfw-app .dfw-agent-modelbar {\n  flex: none;\n  padding: 9px 18px 8px;\n  background: #fcfdff;\n  border-bottom: 1px solid var(--line-soft);\n}\n.dfw-app .dfw-agent-modelctl { min-height: 32px; display: flex; flex-direction: column; justify-content: center; gap: 4px; }\n.dfw-app .dfw-agent-modelrow { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; min-width: 0; }\n.dfw-app .dfw-agent-modellabel {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  flex: none;\n  color: #586f86;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n}\n.dfw-app .dfw-agent-modelsel,\n.dfw-app .dfw-agent-effortsel {\n  height: 30px;\n  min-width: 0;\n  padding: 0 26px 0 9px;\n  border: 1px solid #d4e0ed;\n  border-radius: 8px;\n  background-color: #ffffff;\n  color: var(--ink);\n  font-size: 11.5px;\n  font-weight: 550;\n  text-overflow: ellipsis;\n  outline: none;\n  transition: border-color 0.15s var(--ease), box-shadow 0.15s var(--ease);\n}\n.dfw-app .dfw-agent-modelsel { flex: 1 1 180px; max-width: 260px; }\n.dfw-app .dfw-agent-effortsel { flex: 0 1 138px; max-width: 160px; }\n.dfw-app .dfw-agent-modelsel:hover,\n.dfw-app .dfw-agent-effortsel:hover { border-color: #b4c8df; }\n.dfw-app .dfw-agent-modelsel:focus-visible,\n.dfw-app .dfw-agent-effortsel:focus-visible { outline: 2px solid var(--blue-2); outline-offset: 1px; }\n.dfw-app .dfw-agent-modelsel:disabled,\n.dfw-app .dfw-agent-effortsel:disabled { color: #8194a8; background: #f3f6f9; opacity: 0.85; }\n.dfw-app .dfw-agent-modelnote {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  color: #0f766e;\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n.dfw-app .dfw-agent-modelerr {\n  display: flex;\n  align-items: flex-start;\n  gap: 5px;\n  padding: 6px 9px;\n  border: 1px solid #f2c9c2;\n  border-radius: 8px;\n  background: #fff5f3;\n  color: #9e2a1f;\n  font-size: 11px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n.dfw-app .dfw-agent-linkbtn {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 3px;\n  border: 0;\n  border-radius: 5px;\n  background: transparent;\n  color: var(--blue-2);\n  font-size: 11px;\n  font-weight: 680;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n.dfw-app .dfw-agent-linkbtn:hover { color: #1743ae; }\n.dfw-app .dfw-agent-linkbtn:disabled { opacity: 0.45; cursor: not-allowed; }\n\n/* ------------------------------------------------------------------ body */\n.dfw-app .dfw-agent-body {\n  position: relative;\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow-x: hidden;\n  overflow-y: auto;\n  padding: 20px 20px 14px;\n  background:\n    radial-gradient(600px 230px at 100% 0%, rgba(37, 99, 235, 0.035), transparent 70%),\n    #ffffff;\n  scrollbar-width: thin;\n  scrollbar-color: #c5d2e0 transparent;\n  overscroll-behavior: contain;\n}\n.dfw-app .dfw-agent-body:focus-visible { outline: none; box-shadow: inset 0 0 0 2px rgba(37, 99, 235, 0.25); }\n.dfw-app .dfw-agent-body::-webkit-scrollbar { width: 9px; height: 9px; }\n.dfw-app .dfw-agent-body::-webkit-scrollbar-thumb { background: #c7d4e1; border-radius: 99px; border: 2px solid #ffffff; }\n.dfw-app .dfw-agent-body::-webkit-scrollbar-track { background: transparent; }\n.dfw-app .dfw-agent-thread { display: flex; flex-direction: column; gap: 17px; min-width: 0; min-height: 100%; }\n\n/* welcome */\n.dfw-app .dfw-agent-welcome {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  margin: auto 0;\n  padding: 14px 6px 10px;\n  min-width: 0;\n}\n.dfw-app .dfw-agent-welcomeicon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 4px;\n  border-radius: 15px;\n  color: #155e75;\n  background: linear-gradient(140deg, #e7f3ff, #dff7f1);\n  border: 1px solid #cbe5ec;\n  box-shadow: inset 0 1px 0 rgba(255,255,255,0.7);\n}\n.dfw-app .dfw-agent-welcome h3 {\n  margin: 0;\n  color: var(--ink);\n  font-family: var(--font-display);\n  font-size: 18px;\n  font-weight: 660;\n  letter-spacing: -0.015em;\n  line-height: 1.35;\n}\n.dfw-app .dfw-agent-welcome p { margin: 0; color: var(--muted); font-size: 12.5px; line-height: 1.7; max-width: 430px; }\n.dfw-app .dfw-agent-facts { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }\n.dfw-app .dfw-agent-facts span {\n  display: inline-flex;\n  align-items: center;\n  min-height: 24px;\n  padding: 2px 9px;\n  border: 1px solid #e0e9f2;\n  border-radius: 7px;\n  background: #f8fafc;\n  color: #506980;\n  font-size: 10.5px;\n  font-weight: 580;\n  line-height: 1.45;\n  max-width: 100%;\n  overflow-wrap: anywhere;\n}\n.dfw-app .dfw-agent-welcomehint {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin-top: 6px;\n  color: #7a8fa4;\n  font-size: 11px;\n  line-height: 1.5;\n}\n\n/* messages */\n.dfw-app .dfw-agent-msg {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 0;\n  max-width: 100%;\n  overflow-wrap: anywhere;\n}\n.dfw-app .dfw-agent-msg.is-user { align-self: flex-end; align-items: flex-end; max-width: 88%; }\n.dfw-app .dfw-agent-msg.is-assistant { align-self: stretch; align-items: stretch; width: 100%; }\n.dfw-app .dfw-agent-msg.is-system { align-self: stretch; align-items: stretch; width: 100%; }\n.dfw-app .dfw-agent-msg-meta {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  color: #7a8ea3;\n  font-size: 10.5px;\n  line-height: 1.4;\n}\n.dfw-app .dfw-agent-msg.is-user .dfw-agent-msg-meta { padding-right: 2px; }\n.dfw-app .dfw-agent-avatar {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 22px;\n  height: 22px;\n  border-radius: 7px;\n  color: #50667d;\n  background: #edf2f7;\n}\n.dfw-app .dfw-agent-avatar.assistant {\n  color: #ffffff;\n  background: linear-gradient(140deg, #2563eb, #0f766e);\n  box-shadow: 0 2px 6px rgba(15, 118, 110, 0.22);\n}\n.dfw-app .dfw-agent-avatar.system { color: #546b82; background: #eef3f8; }\n.dfw-app .dfw-agent-author { color: #455d75; font-weight: 680; letter-spacing: 0.01em; }\n.dfw-app .dfw-agent-msg-meta time { color: #8fa1b4; font-variant-numeric: tabular-nums; }\n\n.dfw-app .dfw-agent-bubble {\n  max-width: 100%;\n  min-width: 0;\n  padding: 11px 14px;\n  border-radius: 15px;\n  font-size: 13px;\n  line-height: 1.75;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n.dfw-app .dfw-agent-msg.is-user .dfw-agent-bubble {\n  color: #ffffff;\n  background: linear-gradient(135deg, #1e52cf 0%, #2563eb 100%);\n  border-bottom-right-radius: 5px;\n  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.17);\n}\n.dfw-app .dfw-agent-msg.is-assistant .dfw-agent-bubble {\n  color: var(--text);\n  background: #f6f9fc;\n  border: 1px solid #e3eaf2;\n  border-top-left-radius: 5px;\n}\n.dfw-app .dfw-agent-msg.is-assistant.is-live .dfw-agent-bubble {\n  background: linear-gradient(180deg, #f5faf9 0%, #f7fafc 100%);\n  border-color: #cfe8e3;\n  box-shadow: 0 6px 18px rgba(15, 118, 110, 0.06);\n}\n.dfw-app .dfw-agent-msg.is-system .dfw-agent-bubble {\n  color: #496077;\n  background: #f4f7fa;\n  border: 1px dashed #d4dee9;\n  font-size: 12px;\n}\n.dfw-app .dfw-agent-plain { white-space: pre-wrap; overflow-wrap: anywhere; word-break: break-word; }\n.dfw-app .dfw-agent-livebody { min-width: 0; overflow-wrap: anywhere; }\n.dfw-app .dfw-agent-md { min-width: 0; overflow-wrap: anywhere; }\n.dfw-app .dfw-agent-md > :first-child { margin-top: 0; }\n.dfw-app .dfw-agent-md > :last-child { margin-bottom: 0; }\n.dfw-app .dfw-agent-md p { margin: 0 0 0.7em; }\n.dfw-app .dfw-agent-md strong { color: #102a43; font-weight: 700; }\n.dfw-app .dfw-agent-mdh {\n  margin: 11px 0 5px;\n  color: var(--ink);\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 680;\n  letter-spacing: -0.005em;\n  line-height: 1.45;\n}\n.dfw-app .dfw-agent-md ul,\n.dfw-app .dfw-agent-md ol { margin: 4px 0 9px; padding-left: 20px; }\n.dfw-app .dfw-agent-md li { margin: 2px 0; padding-left: 1px; }\n.dfw-app .dfw-agent-md li::marker { color: #5c86b8; font-weight: 600; }\n.dfw-app .dfw-agent-md blockquote {\n  margin: 8px 0;\n  padding: 7px 12px;\n  border-left: 3px solid #7aa9e8;\n  border-radius: 0 8px 8px 0;\n  background: #edf4fd;\n  color: #365a7b;\n}\n.dfw-app .dfw-agent-md a { color: var(--blue-2); text-decoration: underline; text-underline-offset: 2px; }\n.dfw-app .dfw-agent-md code {\n  padding: 1px 5px;\n  border-radius: 5px;\n  background: #e9f0f7;\n  color: #244c72;\n  font-size: 0.9em;\n  overflow-wrap: anywhere;\n}\n.dfw-app .dfw-agent-code {\n  max-width: 100%;\n  margin: 8px 0;\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: #102438;\n  color: #dbe9f7;\n  overflow-x: auto;\n  font-family: var(--font-mono);\n  font-size: 11.5px;\n  line-height: 1.65;\n  white-space: pre;\n}\n.dfw-app .dfw-agent-code code { padding: 0; background: transparent; color: inherit; font-size: inherit; white-space: inherit; overflow-wrap: normal; }\n.dfw-app .dfw-agent-mdtable {\n  margin: 5px 0;\n  padding: 6px 9px;\n  border-radius: 7px;\n  background: #edf3f9;\n  color: #375a7a;\n  font-family: var(--font-mono);\n  font-size: 11px;\n  line-height: 1.65;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n\n/* live thinking + caret */\n.dfw-app .dfw-agent-thinking {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 26px;\n  color: #607b92;\n  font-size: 12px;\n  line-height: 1.5;\n}\n.dfw-app .dfw-agent-dots { display: inline-flex; align-items: center; gap: 3px; flex: none; padding: 2px 0; }\n.dfw-app .dfw-agent-dots i {\n  display: inline-block;\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: #2e8b84;\n  animation: dfw-agent-dots 1.15s ease-in-out infinite;\n}\n.dfw-app .dfw-agent-dots i:nth-child(2) { animation-delay: 0.15s; }\n.dfw-app .dfw-agent-dots i:nth-child(3) { animation-delay: 0.3s; }\n.dfw-app .dfw-agent-caret {\n  display: inline-block;\n  width: 5px;\n  height: 1.05em;\n  margin-left: 3px;\n  border-radius: 2px;\n  background: #0f8b7c;\n  vertical-align: -0.16em;\n  animation: dfw-agent-caret 0.9s steps(2, start) infinite;\n}\n\n/* error blocks */\n.dfw-app .dfw-agent-error,\n.dfw-app .dfw-agent-apply-error {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  padding: 9px 11px;\n  border: 1px solid #f1c7c0;\n  border-radius: 10px;\n  background: #fff4f1;\n  color: #98291e;\n  font-size: 12px;\n  line-height: 1.6;\n  overflow-wrap: anywhere;\n}\n.dfw-app .dfw-agent-msg-error {\n  display: flex;\n  align-items: flex-start;\n  gap: 4px;\n  margin-top: 6px;\n  color: #a83226;\n  font-size: 11.5px;\n  line-height: 1.55;\n  overflow-wrap: anywhere;\n}\n\n/* apply-to-conclusion panel */\n.dfw-app .dfw-agent-apply {\n  margin-top: 2px;\n  border: 1px solid #cfe2e0;\n  border-radius: 14px;\n  background: linear-gradient(180deg, #f6fbfa 0%, #fbfdfd 100%);\n  overflow: hidden;\n}\n.dfw-app .dfw-agent-apply > summary {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 12px;\n  color: #1c5a58;\n  font-size: 12px;\n  font-weight: 680;\n  line-height: 1.5;\n  cursor: pointer;\n  list-style: none;\n  user-select: none;\n}\n.dfw-app .dfw-agent-apply > summary::-webkit-details-marker { display: none; }\n.dfw-app .dfw-agent-apply > summary > span { margin-left: auto; color: #66898a; font-size: 10.5px; font-weight: 550; }\n.dfw-app .dfw-agent-apply-body { padding: 0 12px 12px; border-top: 1px solid #dcebe9; }\n.dfw-app .dfw-agent-apply-body > p { margin: 9px 0 10px; color: #58717a; font-size: 11.5px; line-height: 1.65; }\n.dfw-app .dfw-agent-apply-body strong { color: #235b59; }\n.dfw-app .dfw-agent-apply-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 7px; }\n.dfw-app .dfw-agent-apply-label { display: block; margin: 6px 0 4px; color: #536d80; font-size: 11px; font-weight: 650; line-height: 1.4; }\n.dfw-app .dfw-agent-apply-label > span { color: #8899aa; font-weight: 500; }\n.dfw-app .dfw-agent-apply-row .dfw-agent-apply-label { margin: 0; }\n.dfw-app .dfw-agent-apply-row select {\n  min-width: 0;\n  flex: 1 1 190px;\n  height: 32px;\n  padding: 0 26px 0 9px;\n  border: 1px solid #cfdfdf;\n  border-radius: 8px;\n  background: #ffffff;\n  color: var(--ink);\n  font-size: 11.5px;\n  text-overflow: ellipsis;\n  outline: none;\n}\n.dfw-app .dfw-agent-apply-text {\n  display: block;\n  width: 100%;\n  min-height: 112px;\n  resize: vertical;\n  padding: 9px 10px;\n  border: 1px solid #cfdfdf;\n  border-radius: 9px;\n  background: #ffffff;\n  color: var(--text);\n  font-size: 12px;\n  line-height: 1.65;\n  outline: none;\n}\n.dfw-app .dfw-agent-apply-text:focus-visible,\n.dfw-app .dfw-agent-apply-row select:focus-visible { outline: 2px solid var(--blue-2); outline-offset: 1px; }\n.dfw-app .dfw-agent-apply-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-top: 8px; }\n.dfw-app .dfw-agent-apply-hint { color: #70868d; font-size: 10.5px; line-height: 1.5; flex: 1 1 160px; }\n.dfw-app .dfw-agent-apply-error { margin-top: 8px; }\n\n/* ------------------------------------------------------------- composer */\n.dfw-app .dfw-agent-composer {\n  flex: none;\n  padding: 9px 18px 12px;\n  background: #fbfcfe;\n  border-top: 1px solid var(--line);\n}\n.dfw-app .dfw-agent-composerinner { display: flex; flex-direction: column; gap: 7px; min-width: 0; }\n.dfw-app .dfw-agent-suggestions { display: flex; flex-wrap: wrap; gap: 5px; }\n.dfw-app .dfw-agent-sug {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 26px;\n  max-width: 100%;\n  padding: 4px 9px;\n  border: 1px solid #d9e4f0;\n  border-radius: 8px;\n  background: #ffffff;\n  color: #3f5a74;\n  font-size: 10.5px;\n  font-weight: 550;\n  line-height: 1.4;\n  text-align: left;\n  overflow-wrap: anywhere;\n  transition: background 0.15s var(--ease), border-color 0.15s var(--ease), color 0.15s var(--ease);\n}\n.dfw-app .dfw-agent-sug:hover { background: #eef5ff; border-color: #b9d0f0; color: #1f4d8a; }\n.dfw-app .dfw-agent-unavailable {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  padding: 8px 10px;\n  border: 1px solid #f1d2a7;\n  border-radius: 9px;\n  background: #fff8ee;\n  color: #8f5310;\n  font-size: 11px;\n  line-height: 1.55;\n}\n.dfw-app .dfw-agent-composerbox {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 9px 9px 7px 11px;\n  border: 1px solid #cddae8;\n  border-radius: 16px;\n  background: #ffffff;\n  box-shadow: 0 6px 18px rgba(16, 36, 58, 0.055);\n  transition: border-color 0.16s var(--ease), box-shadow 0.16s var(--ease), background 0.16s var(--ease);\n}\n.dfw-app .dfw-agent-composerbox:focus-within {\n  border-color: #7ea5e6;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.09), 0 8px 22px rgba(16, 36, 58, 0.07);\n}\n.dfw-app .dfw-agent-composerbox.is-busy { background: #fbfdfd; border-color: #b8dad4; }\n.dfw-app .dfw-agent-input {\n  display: block;\n  width: 100%;\n  min-height: 46px;\n  max-height: 132px;\n  padding: 2px 4px;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  color: var(--ink);\n  font-size: 13px;\n  line-height: 1.65;\n  resize: none;\n  overflow-y: auto;\n  outline: none;\n}\n.dfw-app .dfw-agent-input::placeholder { color: #93a3b5; }\n.dfw-app .dfw-agent-input:focus,\n.dfw-app .dfw-agent-input:focus-visible { outline: none; box-shadow: none; }\n.dfw-app .dfw-agent-input:disabled { color: #94a3b5; cursor: not-allowed; }\n.dfw-app .dfw-agent-composerbar {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  min-height: 36px;\n  margin-top: 2px;\n}\n.dfw-app .dfw-agent-composeactions { display: flex; align-items: center; justify-content: flex-end; gap: 6px; flex: none; }\n.dfw-app .dfw-agent-iconbtn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  color: var(--ink-2);\n  background: #eff3f8;\n  transition: background 0.15s var(--ease), color 0.15s var(--ease), transform 0.12s var(--ease);\n}\n.dfw-app .dfw-agent-iconbtn:hover { background: #e4ecf6; color: #123a60; }\n.dfw-app .dfw-agent-iconbtn:disabled { opacity: 0.42; cursor: not-allowed; }\n.dfw-app .dfw-agent-send {\n  width: 38px;\n  height: 38px;\n  border-radius: 12px;\n  color: #ffffff;\n  background: linear-gradient(140deg, #2563eb, #0f766e);\n  box-shadow: 0 7px 16px rgba(37, 99, 235, 0.24);\n}\n.dfw-app .dfw-agent-send:hover { background: linear-gradient(140deg, #1d54d4, #0c665f); color: #ffffff; }\n.dfw-app .dfw-agent-stop {\n  width: 38px;\n  height: 38px;\n  border: 1px solid #f3c4bf;\n  border-radius: 12px;\n  color: #b42318;\n  background: #fff0ee;\n}\n.dfw-app .dfw-agent-stop:hover { background: #ffe3df; color: #8f1c13; }\n.dfw-app .dfw-agent-composerfoot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px 12px;\n  flex-wrap: wrap;\n  padding: 0 2px;\n  color: #7a8da1;\n  font-size: 10.5px;\n  line-height: 1.5;\n}\n.dfw-app .dfw-agent-keyhint { display: inline-flex; align-items: center; gap: 4px; flex: none; }\n.dfw-app .dfw-agent-readonly { display: inline-flex; align-items: flex-start; gap: 4px; color: #7d8fa2; }\n.dfw-app .dfw-agent-readonly svg { margin-top: 1px; }\n.dfw-app .dfw-agent-readonly span { overflow-wrap: anywhere; }\n\n/* ------------------------------------------------------------- animations */\n@keyframes dfw-agent-scrim-in { from { opacity: 0; } to { opacity: 1; } }\n@keyframes dfw-agent-slide-in {\n  from { opacity: 0; transform: translateY(12px) scale(0.985); }\n  to { opacity: 1; transform: translateY(0) scale(1); }\n}\n@keyframes dfw-agent-pulse {\n  0%, 100% { opacity: 0.45; transform: scale(0.82); }\n  50% { opacity: 1; transform: scale(1); }\n}\n@keyframes dfw-agent-dots {\n  0%, 80%, 100% { opacity: 0.32; transform: translateY(0); }\n  40% { opacity: 1; transform: translateY(-3px); }\n}\n@keyframes dfw-agent-caret {\n  0%, 45% { opacity: 1; }\n  46%, 100% { opacity: 0.15; }\n}\n\n/* ---------------------------------------------------------------- responsive */\n@media (max-width: 900px) {\n  .dfw-app .dfw-agent-drawer { right: 14px; width: min(520px, calc(100vw - 28px)); }\n}\n@media (max-width: 680px) {\n  .dfw-app .dfw-agent-drawer {\n    top: 12px;\n    right: 10px;\n    bottom: 12px;\n    left: 10px;\n    width: auto;\n    border-radius: 18px;\n  }\n  .dfw-app .dfw-agent-layer.is-maximized .dfw-agent-drawer { top: 8px; right: 8px; bottom: 8px; left: 8px; border-radius: 16px; }\n  .dfw-app .dfw-agent-head { padding: 13px 13px 12px; }\n  .dfw-app .dfw-agent-subbar,\n  .dfw-app .dfw-agent-modelbar { padding-left: 13px; padding-right: 13px; }\n  .dfw-app .dfw-agent-body { padding: 16px 13px 12px; }\n  .dfw-app .dfw-agent-composer { padding: 8px 13px 10px; }\n  .dfw-app .dfw-agent-headsub { max-width: 180px; }\n  .dfw-app .dfw-agent-threadsel { flex-basis: 180px; }\n  .dfw-app .dfw-agent-threadlabel { display: none; }\n  .dfw-app .dfw-agent-msg.is-user { max-width: 94%; }\n  .dfw-app .dfw-agent-ghostbtn span { display: none; }\n  .dfw-app .dfw-agent-continue span { display: inline; }\n  .dfw-app .dfw-agent-ghostbtn.dfw-agent-delete { padding: 0 8px; }\n}\n@media (max-height: 780px) and (min-width: 681px) {\n  .dfw-app .dfw-agent-drawer { top: 76px; bottom: 76px; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .dfw-app .dfw-agent-layer.is-entering .dfw-agent-scrim,\n  .dfw-app .dfw-agent-layer.is-entering .dfw-agent-drawer { animation: none; }\n}\n\n/* ==========================================================================\n   轻量 DFT 研究台 · v2 round-2\n   06-round2.css — VS Code 风格项目 Explorer / 项目工作区 / 任务台账补充\n   --------------------------------------------------------------------------\n   仅针对本轮新增结构：.dfw-view-projects（双栏 Explorer + 工作区）、\n   .dfw-view-tasks 的归档 / 恢复 / 对比台账、.dfw-segment 五页签。\n   沿用 01-base.css 的纸感浅底、墨蓝文字、青绿主色与既有圆角 / 阴影节奏；\n   不改动任何旧组件契约。所有动画均尊重 prefers-reduced-motion。\n   ========================================================================== */\n\n/* ==========================================================================\n   1. 项目视图 · Explorer 双栏骨架\n   ========================================================================== */\n\n.dfw-view-projects {\n  --dfw-explorer-tree: 304px;\n  padding-top: 24px;\n  padding-bottom: 30px;\n}\n\n.dfw-explorer {\n  display: grid;\n  grid-template-columns: var(--dfw-explorer-tree) minmax(0, 1fr);\n  grid-template-rows: minmax(0, 1fr);\n  gap: 14px;\n  height: clamp(560px, calc(100vh - 300px), 820px);\n  min-height: 0;\n}\n\n/* ---- 左栏：项目树面板 ---- */\n.dfw-explorer-pane {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  padding: 0;\n  overflow: hidden;\n  border: 1px solid #dbe5ef;\n  border-radius: 16px;\n  background: linear-gradient(180deg, #ffffff 0%, #fcfdfe 100%);\n  box-shadow: var(--shadow-sm), 0 22px 44px -34px rgba(16, 48, 78, 0.38);\n}\n\n.dfw-explorer-panehead {\n  flex: none;\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 15px 14px 10px 17px;\n  background: linear-gradient(180deg, #f8fafc 0%, #f6f9fb 100%);\n}\n\n.dfw-explorer-panehead > div {\n  min-width: 0;\n}\n\n.dfw-explorer-panehead .dfw-card-eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin-bottom: 3px;\n  color: #7b90a6;\n  font-size: 9px;\n  letter-spacing: 0.13em;\n}\n\n.dfw-explorer-panehead .dfw-card-eyebrow > svg {\n  flex: none;\n  color: #0f766e;\n}\n\n.dfw-explorer-panehead h2 {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 19px;\n  font-weight: 650;\n  line-height: 1.3;\n  letter-spacing: 0.01em;\n  color: var(--ink);\n}\n\n.dfw-explorer-total {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  margin-top: 2px;\n  padding: 4px 9px 4px;\n  border: 1px solid #e2ebf3;\n  border-radius: 99px;\n  background: #ffffff;\n  color: #5f768e;\n  font-family: var(--font-mono);\n  font-size: 9px;\n  font-weight: 650;\n  letter-spacing: 0.02em;\n  white-space: nowrap;\n  box-shadow: 0 1px 1px rgba(16, 36, 58, 0.03);\n}\n\n/* 搜索区与头部共用同一块浅灰底，视觉上合为一个「面板头」 */\n.dfw-explorer-filter {\n  flex: none;\n  padding: 0 14px 11px 14px;\n  background: #f6f9fb;\n  border-bottom: 1px solid #e9eff5;\n}\n\n.dfw-explorer-search.dfw-searchbox {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  min-width: 0;\n  height: 34px;\n  padding: 0 10px;\n  border: 1px solid #d9e3ed;\n  border-radius: 10px;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(16, 36, 58, 0.03);\n  transition: border-color 0.16s var(--ease), box-shadow 0.16s var(--ease);\n}\n\n.dfw-explorer-search.dfw-searchbox:hover {\n  border-color: #c3d3e2;\n}\n\n.dfw-explorer-search.dfw-searchbox:focus-within {\n  border-color: #67b8b2;\n  box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.1);\n}\n\n.dfw-explorer-search.dfw-searchbox > svg {\n  flex: none;\n  color: #8fa2b6;\n}\n\n.dfw-explorer-search.dfw-searchbox input {\n  flex: 1 1 auto;\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  padding: 0;\n  border: 0;\n  outline: none;\n  background: transparent;\n  color: #223b54;\n  font-family: var(--font-sans);\n  font-size: 11.5px;\n  line-height: 1.4;\n}\n\n.dfw-explorer-search.dfw-searchbox input::placeholder {\n  color: #9aacbe;\n}\n\n/* 树滚动区 */\n.dfw-tree.dfw-tree-scroll {\n  flex: 1 1 auto;\n  min-height: 0;\n  min-width: 0;\n  padding: 8px 8px 12px;\n  overflow-x: hidden;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  scrollbar-color: #cdd9e5 transparent;\n}\n\n.dfw-tree-scroll::-webkit-scrollbar {\n  width: 8px;\n}\n\n.dfw-tree-scroll::-webkit-scrollbar-thumb {\n  border: 2px solid transparent;\n  border-radius: 99px;\n  background: #cfdae6;\n  background-clip: padding-box;\n}\n\n.dfw-tree-scroll::-webkit-scrollbar-thumb:hover {\n  background: #b4c4d4;\n  background-clip: padding-box;\n}\n\n.dfw-tree-scroll::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n/* 面板脚注 */\n.dfw-explorer-foot {\n  flex: none;\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  padding: 9px 14px 10px 15px;\n  border-top: 1px solid #eef3f8;\n  background: #fafcfd;\n  color: #8597aa;\n  font-size: 9.5px;\n  line-height: 1.65;\n}\n\n.dfw-explorer-foot > svg {\n  flex: none;\n  margin-top: 2px;\n  color: #9bacc0;\n}\n\n.dfw-explorer-foot > span {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\n/* ---- 右栏：详情容器 ---- */\n.dfw-explorer-detail {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n}\n\n.dfw-explorer-blank.dfw-card {\n  display: flex;\n  flex: 1 1 auto;\n  align-items: center;\n  justify-content: center;\n  min-height: 0;\n  padding: 0;\n  border: 1px dashed #cfdbe7;\n  border-radius: 16px;\n  background: linear-gradient(180deg, #ffffff 0%, #fbfdfe 100%);\n  box-shadow: none;\n}\n\n.dfw-explorer-blank .dfw-empty {\n  width: 100%;\n  padding: 36px 24px;\n}\n\n/* ==========================================================================\n   2. 项目树 · 分组 / 项目行 / 任务行 / 状态\n   ========================================================================== */\n\n.dfw-tree-group {\n  min-width: 0;\n}\n\n.dfw-tree-group.is-archived {\n  min-width: 0;\n}\n\n.dfw-tree-group.dfw-tree-active {\n  padding-bottom: 2px;\n}\n\n/* 顶层归档分组 */\n.dfw-tree-group.dfw-tree-archive-group {\n  margin-top: 8px;\n}\n.dfw-tree-group.is-archived.dfw-tree-archive-group {\n  padding-bottom: 2px;\n}\n\n.dfw-tree-sectionlabel {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 4px 2px 5px;\n  padding: 9px 8px 6px 10px;\n  border-top: 1px dashed #d9e3ed;\n  color: #7b90a6;\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  line-height: 1.5;\n}\n\n.dfw-tree-sectionlabel > svg {\n  flex: none;\n  color: #8fa2b6;\n}\n\n.dfw-tree-sectionlabel > em {\n  margin-left: 1px;\n  padding: 1px 6px;\n  border-radius: 99px;\n  background: rgba(16, 36, 58, 0.06);\n  color: #5f768e;\n  font-family: var(--font-mono);\n  font-size: 8.5px;\n  font-weight: 650;\n  font-style: normal;\n  letter-spacing: 0;\n  line-height: 1.5;\n}\n\n/* ---- 项目行：chev 22 + main 1fr + icon 28 ---- */\n.dfw-tree-project {\n  min-width: 0;\n  margin: 1px 0;\n}\n\n.dfw-tree-project-row {\n  position: relative;\n  display: grid;\n  grid-template-columns: 22px minmax(0, 1fr) 28px;\n  align-items: center;\n  gap: 1px;\n  padding: 3px 5px 3px 4px;\n  border: 1px solid transparent;\n  border-radius: 11px;\n  transition: background 0.16s var(--ease), box-shadow 0.16s var(--ease), border-color 0.16s var(--ease);\n}\n\n.dfw-tree-project-row:hover {\n  background: #f2f6fa;\n}\n\n.dfw-tree-chev {\n  display: inline-grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 7px;\n  color: #93a6ba;\n  transition: background 0.15s var(--ease), color 0.15s var(--ease);\n}\n\n.dfw-tree-chev:hover {\n  background: rgba(16, 36, 58, 0.065);\n  color: #33506b;\n}\n\n.dfw-tree-chev > svg {\n  flex: none;\n}\n\n/* 展开态：箭头加深，和下方出现任务分支形成呼应 */\n.dfw-tree-project[data-expanded=\"true\"] .dfw-tree-chev {\n  color: #587591;\n}\n\n.dfw-tree-project-main {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  padding: 4px 4px 4px 3px;\n  border-radius: 9px;\n  text-align: left;\n  color: inherit;\n}\n\n.dfw-tree-project-mark {\n  flex: none;\n  display: inline-grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: #ffffff;\n  background: color-mix(in srgb, var(--pc, #0f766e) 13%, #ffffff);\n  color: var(--pc, #0f766e);\n  font-family: var(--font-mono);\n  font-size: 9.5px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  box-shadow: 0 0 0 1px rgba(16, 36, 58, 0.07), 0 1px 2px rgba(16, 36, 58, 0.06);\n  transition: box-shadow 0.16s var(--ease), background 0.16s var(--ease);\n}\n\n.dfw-tree-project-text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.dfw-tree-project-name {\n  overflow: hidden;\n  color: #223b54;\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1.35;\n  letter-spacing: 0.005em;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  transition: color 0.16s var(--ease);\n}\n\n.dfw-tree-project-sub {\n  overflow: hidden;\n  color: #8a9cb0;\n  font-family: var(--font-mono);\n  font-size: 8.5px;\n  font-weight: 500;\n  letter-spacing: 0.01em;\n  line-height: 1.5;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dfw-tree-project-row > .dfw-tree-iconbtn {\n  justify-self: center;\n}\n\n/* 选中项目：青绿浅染 + 1px 描边 + 左侧 3px 色条（项目自身颜色） */\n.dfw-tree-project.is-selected > .dfw-tree-project-row {\n  border-color: rgba(15, 118, 110, 0.3);\n  background: linear-gradient(90deg, rgba(15, 118, 110, 0.135) 0%, rgba(15, 118, 110, 0.045) 100%);\n  box-shadow: 0 8px 18px -12px rgba(15, 118, 110, 0.5);\n}\n\n.dfw-tree-project.is-selected > .dfw-tree-project-row::before {\n  content: \"\";\n  position: absolute;\n  top: 8px;\n  bottom: 8px;\n  left: 0;\n  width: 3px;\n  border-radius: 0 3px 3px 0;\n  background: var(--pc, #0f766e);\n  pointer-events: none;\n}\n\n.dfw-tree-project.is-selected > .dfw-tree-project-row:hover {\n  background: linear-gradient(90deg, rgba(15, 118, 110, 0.17) 0%, rgba(15, 118, 110, 0.065) 100%);\n}\n\n.dfw-tree-project.is-selected .dfw-tree-project-name {\n  color: #0b4a50;\n  font-weight: 650;\n}\n\n.dfw-tree-project.is-selected .dfw-tree-project-sub {\n  color: #3f7f82;\n}\n\n.dfw-tree-project.is-selected .dfw-tree-chev {\n  color: #0f766e;\n}\n\n.dfw-tree-project.is-selected .dfw-tree-project-mark {\n  background: #ffffff;\n  box-shadow: 0 0 0 1px rgba(15, 118, 110, 0.22), 0 2px 5px -1px rgba(16, 36, 58, 0.18);\n}\n\n.dfw-tree-project.is-selected .dfw-tree-iconbtn {\n  color: #34767a;\n}\n\n/* 归档项目（含被选中的归档项目） */\n.dfw-tree-project.is-archived > .dfw-tree-project-row:hover {\n  background: #f5f7fa;\n}\n\n.dfw-tree-project.is-archived .dfw-tree-project-mark {\n  background: #f3f6f9;\n  color: #8196ab;\n  box-shadow: 0 0 0 1px #e3e9f0;\n}\n\n.dfw-tree-project.is-archived .dfw-tree-project-name {\n  color: #47607a;\n  font-weight: 550;\n}\n\n.dfw-tree-project.is-archived .dfw-tree-project-sub {\n  color: #94a5b7;\n}\n\n.dfw-tree-project.is-archived .dfw-tree-chev {\n  color: #a3b2c2;\n}\n\n.dfw-tree-project.is-archived .dfw-tree-iconbtn {\n  color: #93a6ba;\n}\n\n.dfw-tree-project.is-archived.is-selected > .dfw-tree-project-row {\n  border-color: rgba(15, 118, 110, 0.28);\n  background: linear-gradient(90deg, rgba(15, 118, 110, 0.11) 0%, rgba(15, 118, 110, 0.035) 100%);\n  box-shadow: 0 8px 18px -12px rgba(15, 118, 110, 0.36);\n}\n\n.dfw-tree-project.is-archived.is-selected .dfw-tree-project-name {\n  color: #0b4a50;\n  font-weight: 650;\n}\n\n.dfw-tree-project.is-archived.is-selected .dfw-tree-chev {\n  color: #0f766e;\n}\n\n.dfw-tree-project.is-archived.is-selected .dfw-tree-project-mark {\n  background: #ffffff;\n  color: #64798f;\n  box-shadow: 0 0 0 1px rgba(15, 118, 110, 0.2), 0 2px 5px -1px rgba(16, 36, 58, 0.16);\n}\n\n/* ---- 项目展开后的任务分支（左侧引导线） ---- */\n.dfw-tree-branch {\n  position: relative;\n  margin: 1px 0 5px 17px;\n  padding: 3px 0 0 7px;\n  border-left: 1px solid #e3eaf1;\n}\n\n.dfw-tree-groupbar {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  width: 100%;\n  min-height: 27px;\n  padding: 4px 7px 4px 5px;\n  border-radius: 8px;\n  color: #64798f;\n  font-size: 10px;\n  font-weight: 650;\n  letter-spacing: 0.03em;\n  line-height: 1.4;\n  text-align: left;\n  transition: background 0.15s var(--ease), color 0.15s var(--ease);\n}\n\n.dfw-tree-groupbar:hover {\n  background: #eef3f8;\n  color: #294963;\n}\n\n.dfw-tree-groupbar > svg {\n  flex: none;\n  color: #93a6ba;\n  transition: color 0.15s var(--ease);\n}\n\n.dfw-tree-groupbar:hover > svg {\n  color: #5c7690;\n}\n\n.dfw-tree-groupbar > span {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.dfw-tree-groupbar > em {\n  flex: none;\n  padding: 0 5px;\n  min-width: 17px;\n  height: 16px;\n  display: inline-grid;\n  place-items: center;\n  border-radius: 99px;\n  background: rgba(16, 36, 58, 0.06);\n  color: #5f768e;\n  font-family: var(--font-mono);\n  font-size: 8.5px;\n  font-weight: 650;\n  font-style: normal;\n  letter-spacing: 0;\n  line-height: 1;\n}\n\n/* 「N 运行中」实时徽标（小圆点呼吸） */\n.dfw-tree-live {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-left: auto;\n  padding: 2px 7px 2px 6px;\n  border-radius: 99px;\n  background: #e7f7f3;\n  color: #0d6a64;\n  font-family: var(--font-sans);\n  font-size: 8.5px;\n  font-weight: 700;\n  font-style: normal;\n  letter-spacing: 0.02em;\n  line-height: 1.4;\n  white-space: nowrap;\n}\n\n.dfw-tree-live::before {\n  content: \"\";\n  flex: none;\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: #14b8a6;\n  box-shadow: 0 0 0 2px rgba(20, 184, 166, 0.16);\n  pointer-events: none;\n  animation: dfw-tree-breathe 2.4s ease-in-out infinite;\n}\n\n@keyframes dfw-tree-breathe {\n  0%,\n  100% {\n    opacity: 1;\n    box-shadow: 0 0 0 2px rgba(20, 184, 166, 0.18);\n  }\n  50% {\n    opacity: 0.55;\n    box-shadow: 0 0 0 4px rgba(20, 184, 166, 0.04);\n  }\n}\n\n.dfw-tree-tasks {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n  padding: 1px 0 3px;\n}\n\n/* 每个项目内的「已归档任务」子分组 */\n.dfw-tree-archivedtasks,\n.dfw-tree-group.is-archived.dfw-tree-archivedtasks {\n  margin-top: 3px;\n  padding-top: 2px;\n  border-top: 1px dashed #e2e9f0;\n}\n\n.dfw-tree-archivedtasks > .dfw-tree-groupbar {\n  margin-top: 2px;\n  color: #8197ad;\n}\n\n.dfw-tree-archivedtasks > .dfw-tree-groupbar > svg {\n  color: #a3b2c2;\n}\n\n.dfw-tree-archivedtasks > .dfw-tree-groupbar > em {\n  background: rgba(16, 36, 58, 0.05);\n  color: #7c91a7;\n}\n\n.dfw-tree-archivedtasks > .dfw-tree-tasks {\n  padding-bottom: 2px;\n}\n\n/* ---- 任务行 ---- */\n.dfw-tree-task {\n  display: flex;\n  align-items: stretch;\n  gap: 1px;\n  min-width: 0;\n  padding: 0;\n  border: 1px solid transparent;\n  border-radius: 9px;\n  transition: background 0.15s var(--ease), border-color 0.15s var(--ease);\n}\n\n.dfw-tree-task:hover {\n  background: #f4f8fb;\n}\n\n.dfw-tree-task-main {\n  flex: 1 1 auto;\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  min-width: 0;\n  padding: 6px 2px 6px 8px;\n  border-radius: 9px;\n  text-align: left;\n  color: inherit;\n}\n\n.dfw-tree-task-dot {\n  flex: none;\n  width: 6px;\n  height: 6px;\n  margin-top: 5px;\n  border-radius: 50%;\n  box-shadow: 0 0 0 2px #ffffff;\n}\n\n.dfw-tree-task-text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.dfw-tree-task-name {\n  display: block;\n  overflow: hidden;\n  color: #2f4a64;\n  font-size: 11.5px;\n  font-weight: 550;\n  line-height: 1.4;\n  letter-spacing: 0.002em;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  transition: color 0.15s var(--ease);\n}\n\n.dfw-tree-task-name > em {\n  margin-left: 2px;\n  color: #9aacbe;\n  font-family: var(--font-mono);\n  font-size: 8.5px;\n  font-style: normal;\n  font-weight: 500;\n  letter-spacing: 0;\n}\n\n.dfw-tree-task:hover .dfw-tree-task-name {\n  color: #18324b;\n}\n\n.dfw-tree-task-sub {\n  display: block;\n  overflow: hidden;\n  color: #8a9cb0;\n  font-size: 9px;\n  font-weight: 500;\n  line-height: 1.45;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dfw-tree-task-acts {\n  flex: none;\n  display: flex;\n  align-items: center;\n  gap: 1px;\n  padding: 0 3px 0 0;\n  opacity: 0.72;\n  transition: opacity 0.15s var(--ease);\n}\n\n.dfw-tree-task:hover .dfw-tree-task-acts,\n.dfw-tree-task:focus-within .dfw-tree-task-acts {\n  opacity: 1;\n}\n\n/* 树内小图标按钮 */\n.dfw-tree-iconbtn {\n  flex: none;\n  display: inline-grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  border-radius: 7px;\n  color: #93a6ba;\n  transition: background 0.15s var(--ease), color 0.15s var(--ease);\n}\n\n.dfw-tree-iconbtn > svg {\n  flex: none;\n}\n\n.dfw-tree-iconbtn:hover {\n  background: #e9f1f8;\n  color: #33506b;\n}\n\n.dfw-tree-iconbtn[data-action=\"task-archive\"]:hover,\n.dfw-tree-iconbtn[data-action=\"project-archive-prepare\"]:hover {\n  background: #fff3e1;\n  color: #b45309;\n}\n\n.dfw-tree-iconbtn[data-action=\"task-restore\"]:hover,\n.dfw-tree-iconbtn[data-action=\"project-restore-prepare\"]:hover {\n  background: #e4f5ef;\n  color: #0f766e;\n}\n\n.dfw-tree-iconbtn[data-action=\"project-edit\"]:hover {\n  background: #e9f1f8;\n  color: #2457d6;\n}\n\n/* 选中项目内的小图标保持可读的深青色调，hover 仍用功能色 */\n.dfw-tree-project.is-selected .dfw-tree-iconbtn:hover {\n  color: #2457d6;\n}\n\n.dfw-tree-project.is-selected .dfw-tree-iconbtn[data-action=\"project-restore-prepare\"]:hover {\n  color: #0f766e;\n}\n\n.dfw-tree-project.is-selected .dfw-tree-iconbtn[data-action=\"project-edit\"]:hover {\n  color: #2457d6;\n}\n\n/* 已归档任务行 */\n.dfw-tree-task.is-archived {\n  background: transparent;\n}\n\n.dfw-tree-task.is-archived .dfw-tree-task-dot {\n  opacity: 0.5;\n}\n\n.dfw-tree-task.is-archived .dfw-tree-task-name {\n  color: #5a7189;\n  font-weight: 550;\n}\n\n.dfw-tree-task.is-archived .dfw-tree-task-name > em {\n  color: #a3b3c4;\n}\n\n.dfw-tree-task.is-archived .dfw-tree-task-sub {\n  color: #97a8b9;\n}\n\n.dfw-tree-task.is-archived:hover {\n  background: #f5f7fa;\n}\n\n.dfw-tree-task.is-archived:hover .dfw-tree-task-name {\n  color: #3d5872;\n}\n\n.dfw-tree-task.is-archived .dfw-tree-iconbtn[data-action=\"task-restore\"] {\n  color: #3f918b;\n}\n\n.dfw-tree-task.is-archived .dfw-tree-iconbtn[data-action=\"task-restore\"]:hover {\n  background: #e4f5ef;\n  color: #0f766e;\n}\n\n/* 对比台正在引用的任务：蓝色柔底 + 圆点外环，归档后不强提示 */\n.dfw-tree-task.is-compared {\n  border-color: rgba(36, 87, 214, 0.14);\n  background: #f2f7ff;\n}\n\n.dfw-tree-task.is-compared:hover {\n  background: #eaf3ff;\n}\n\n.dfw-tree-task.is-compared .dfw-tree-task-dot {\n  box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px rgba(36, 87, 214, 0.32);\n}\n\n.dfw-tree-task.is-compared .dfw-tree-task-name {\n  color: #1b3f7f;\n}\n\n.dfw-tree-task.is-compared.is-archived {\n  border-color: transparent;\n  background: transparent;\n}\n\n.dfw-tree-task.is-compared.is-archived:hover {\n  background: #f5f7fa;\n}\n\n.dfw-tree-task.is-compared.is-archived .dfw-tree-task-dot {\n  box-shadow: 0 0 0 2px #ffffff, 0 0 0 3px rgba(36, 87, 214, 0.18);\n  opacity: 0.7;\n}\n\n.dfw-tree-task.is-compared.is-archived .dfw-tree-task-name {\n  color: #5a7189;\n}\n\n/* 空提示 / 整树空态 */\n.dfw-tree-emptyhint {\n  margin: 2px 2px 6px 4px;\n  padding: 7px 9px 8px;\n  border: 1px dashed #e2e9f0;\n  border-radius: 9px;\n  background: #fbfcfd;\n  color: #93a6ba;\n  font-size: 9.5px;\n  line-height: 1.6;\n}\n\n.dfw-tree-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 42px 20px 36px;\n  color: #8a9cb0;\n  font-size: 10.5px;\n  line-height: 1.65;\n  text-align: center;\n}\n\n.dfw-tree-empty > svg {\n  flex: none;\n  color: #a7b7c7;\n}\n\n.dfw-tree-empty > span {\n  max-width: 21em;\n  overflow-wrap: anywhere;\n}\n\n/* ==========================================================================\n   3. 右栏 · 项目工作区\n   ========================================================================== */\n\n.dfw-project-workspace {\n  position: relative;\n  flex: 1 1 auto;\n  align-self: stretch;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  overflow-x: hidden;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  border: 1px solid #d9e3ed;\n  border-radius: 16px;\n  background: linear-gradient(180deg, #ffffff 0%, #fdfefe 100%);\n  box-shadow: var(--shadow-sm), 0 22px 44px -34px rgba(16, 48, 78, 0.32);\n  scrollbar-width: thin;\n  scrollbar-color: #cdd9e5 transparent;\n}\n\n.dfw-project-workspace::-webkit-scrollbar {\n  width: 9px;\n}\n\n.dfw-project-workspace::-webkit-scrollbar-thumb {\n  border: 2px solid transparent;\n  border-radius: 99px;\n  background: #cfdae6;\n  background-clip: padding-box;\n}\n\n.dfw-project-workspace::-webkit-scrollbar-thumb:hover {\n  background: #b4c4d4;\n  background-clip: padding-box;\n}\n\n.dfw-project-workspace::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n.dfw-project-workspace.is-archived {\n  border-color: #dfe5ec;\n  background: linear-gradient(180deg, #fefefe 0%, #fbfcfd 100%);\n}\n\n/* ---- 工作区头部：项目身份 + 操作 ---- */\n.dfw-ws-head {\n  position: relative;\n  flex: none;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px 16px;\n  padding: 19px 20px 16px 24px;\n  border-bottom: 1px solid #edf2f6;\n  background:\n    linear-gradient(135deg, var(--pc-soft, rgba(15, 118, 110, 0.08)) 0%, rgba(255, 255, 255, 0) 58%),\n    linear-gradient(180deg, #ffffff 0%, #fbfdfe 100%);\n  overflow: hidden;\n}\n\n.dfw-ws-head::before {\n  content: \"\";\n  position: absolute;\n  top: 20px;\n  bottom: 20px;\n  left: 0;\n  width: 3px;\n  border-radius: 0 3px 3px 0;\n  background: linear-gradient(180deg, var(--pc, #0f766e) 0%, var(--pc, #0f766e) 45%, rgba(255, 255, 255, 0) 100%);\n  pointer-events: none;\n}\n\n.dfw-project-workspace.is-archived .dfw-ws-head {\n  background:\n    linear-gradient(135deg, rgba(100, 119, 141, 0.1) 0%, rgba(255, 255, 255, 0) 58%),\n    linear-gradient(180deg, #ffffff 0%, #fbfcfd 100%);\n}\n\n.dfw-project-workspace.is-archived .dfw-ws-head::before {\n  background: linear-gradient(180deg, #9db0c2 0%, rgba(157, 176, 194, 0) 100%);\n}\n\n.dfw-ws-identity {\n  display: flex;\n  align-items: center;\n  gap: 13px;\n  flex: 1 1 280px;\n  min-width: 0;\n}\n\n.dfw-ws-mark {\n  flex: none;\n  display: inline-grid;\n  place-items: center;\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  background: #ffffff;\n  background: color-mix(in srgb, var(--pc, #0f766e) 13%, #ffffff);\n  color: var(--pc, #0f766e);\n  font-family: var(--font-mono);\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  box-shadow: 0 0 0 1px rgba(16, 36, 58, 0.07), inset 0 0 0 1px rgba(255, 255, 255, 0.65), 0 10px 18px -10px rgba(16, 36, 58, 0.28);\n}\n\n.dfw-project-workspace.is-archived .dfw-ws-mark {\n  background: #f1f5f9;\n  color: #7b90a6;\n  box-shadow: 0 0 0 1px #e1e8ef;\n}\n\n.dfw-ws-title {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.dfw-ws-kicker {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 5px;\n  margin-bottom: 6px;\n  color: #6f879c;\n  font-family: var(--font-mono);\n  font-size: 9px;\n  font-weight: 650;\n  letter-spacing: 0.11em;\n  line-height: 1.5;\n  text-transform: uppercase;\n}\n\n.dfw-ws-kicker > svg {\n  flex: none;\n  color: #0f766e;\n}\n\n.dfw-project-workspace.is-archived .dfw-ws-kicker > svg {\n  color: #8197ad;\n}\n\n.dfw-ws-title h2 {\n  margin: 0 0 8px;\n  color: var(--ink);\n  font-family: var(--font-display);\n  font-size: 24px;\n  font-weight: 650;\n  line-height: 1.28;\n  letter-spacing: 0.005em;\n  overflow-wrap: anywhere;\n}\n\n.dfw-ws-tags {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 5px 6px;\n  min-width: 0;\n}\n\n.dfw-ws-short {\n  display: inline-flex;\n  align-items: center;\n  max-width: 100%;\n  padding: 2px 7px;\n  border-radius: 6px;\n  background: rgba(16, 36, 58, 0.055);\n  color: #4d6782;\n  font-family: var(--font-mono);\n  font-size: 9.5px;\n  font-weight: 650;\n  letter-spacing: 0.04em;\n  line-height: 1.5;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.dfw-ws-actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 5px;\n  flex: 0 1 auto;\n  max-width: 100%;\n}\n\n.dfw-ws-actions .dfw-btn {\n  flex: none;\n  gap: 4px;\n  padding: 6px 9px;\n  border-radius: 9px;\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1.35;\n  white-space: nowrap;\n  transition: background 0.15s var(--ease), border-color 0.15s var(--ease), color 0.15s var(--ease), box-shadow 0.15s var(--ease);\n}\n\n.dfw-ws-actions .dfw-btn > svg {\n  flex: none;\n}\n\n.dfw-ws-actions .dfw-btn-ghost {\n  border-color: #d7e1eb;\n  background: #ffffff;\n  color: #33506b;\n}\n\n.dfw-ws-actions .dfw-btn-ghost:hover {\n  border-color: #c2d2e0;\n  background: #f7fafc;\n  color: #1d3b57;\n}\n\n.dfw-ws-actions .dfw-btn-soft-amber:hover {\n  background: #fff3e1;\n}\n\n/* ---- 工作区提示条：归档 / 阻塞 / 可归档 ---- */\n.dfw-ws-notice {\n  flex: none;\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin: 14px 20px 0;\n  padding: 9px 12px;\n  border: 1px solid #e4ebf2;\n  border-radius: 11px;\n  background: #f8fafc;\n  color: #587189;\n  font-size: 10.5px;\n  font-weight: 500;\n  line-height: 1.65;\n}\n\n.dfw-ws-notice > svg {\n  flex: none;\n  margin-top: 2px;\n}\n\n.dfw-ws-notice > span {\n  flex: 1 1 auto;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\n.dfw-ws-notice.is-archived {\n  border-color: #e0e6ed;\n  background: #f6f8fa;\n  color: #5b7086;\n}\n\n.dfw-ws-notice.is-archived > svg {\n  color: #8197ad;\n}\n\n.dfw-ws-notice.is-warn {\n  border-color: #f3dfc2;\n  background: #fff9f0;\n  color: #8a5a16;\n}\n\n.dfw-ws-notice.is-warn > svg {\n  color: #c27a1a;\n}\n\n.dfw-ws-notice.is-ready {\n  border-color: #cfe9e2;\n  background: #f2fbf8;\n  color: #1d6a60;\n}\n\n.dfw-ws-notice.is-ready > svg {\n  color: #0f9a83;\n}\n\n/* ---- 描述 ---- */\n.dfw-ws-desc {\n  flex: none;\n  margin: 10px 20px 0;\n  color: #5b7289;\n  font-size: 11.5px;\n  line-height: 1.75;\n  overflow-wrap: anywhere;\n}\n\n/* ---- 5 个统计格 ---- */\n.dfw-ws-stats {\n  flex: none;\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 8px;\n  margin: 13px 20px 0;\n}\n\n.dfw-ws-stat {\n  position: relative;\n  min-width: 0;\n  padding: 10px 12px 9px;\n  border: 1px solid #e6edf4;\n  border-radius: 12px;\n  background: linear-gradient(180deg, #ffffff 0%, #fafcfe 100%);\n  box-shadow: 0 1px 2px rgba(16, 36, 58, 0.025);\n  transition: border-color 0.16s var(--ease), box-shadow 0.16s var(--ease);\n}\n\n.dfw-ws-stat:hover {\n  border-color: #d5e2ed;\n  box-shadow: 0 6px 14px -10px rgba(16, 36, 58, 0.22);\n}\n\n.dfw-ws-stat > strong {\n  display: block;\n  color: #143a52;\n  font-family: var(--font-display);\n  font-size: 20px;\n  font-weight: 650;\n  line-height: 1.1;\n  letter-spacing: -0.01em;\n  font-variant-numeric: tabular-nums;\n}\n\n.dfw-ws-stat > span {\n  display: block;\n  margin-top: 4px;\n  color: #7e92a7;\n  font-size: 9.5px;\n  font-weight: 600;\n  line-height: 1.45;\n  letter-spacing: 0.02em;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.dfw-ws-stat > em {\n  position: absolute;\n  top: 9px;\n  right: 9px;\n  display: inline-grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  border-radius: 8px;\n  background: #f1f6fa;\n  color: #7d95ad;\n  font-style: normal;\n  pointer-events: none;\n  transition: color 0.16s var(--ease), background 0.16s var(--ease);\n}\n\n.dfw-ws-stat > em > svg {\n  flex: none;\n}\n\n.dfw-ws-stat:hover > em {\n  background: #e9f4f4;\n  color: #0f766e;\n}\n\n/* ---- 两栏卡片区 ---- */\n.dfw-ws-grid {\n  flex: none;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(264px, 300px);\n  gap: 12px;\n  align-items: start;\n  margin-top: 13px;\n  padding-bottom: 20px;\n}\n\n.dfw-ws-grid > .dfw-ws-card {\n  margin: 0;\n}\n\n.dfw-ws-card {\n  min-width: 0;\n  padding: 13px 14px 12px;\n  border: 1px solid #e4ebf2;\n  border-radius: 14px;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(16, 36, 58, 0.025);\n}\n\n.dfw-ws-tasks {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n}\n\n.dfw-ws-card-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 9px;\n  padding: 0 0 9px;\n  border-bottom: 1px solid #eef3f7;\n}\n\n.dfw-ws-card-head > div {\n  min-width: 0;\n}\n\n.dfw-ws-card-head .dfw-card-eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin-bottom: 4px;\n  color: #7b90a6;\n  font-size: 8.5px;\n  letter-spacing: 0.12em;\n  line-height: 1.4;\n}\n\n.dfw-ws-card-head .dfw-card-eyebrow > svg {\n  flex: none;\n  color: #0f766e;\n}\n\n.dfw-ws-card-head h3 {\n  margin: 0;\n  color: #1b344d;\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 650;\n  line-height: 1.35;\n  letter-spacing: 0.005em;\n}\n\n.dfw-ws-card-head .dfw-textlink {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  margin-top: 8px;\n  padding: 2px 4px;\n  border-radius: 6px;\n  color: #2e6f8f;\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 1.4;\n  white-space: nowrap;\n  transition: color 0.15s var(--ease), background 0.15s var(--ease);\n}\n\n.dfw-ws-card-head .dfw-textlink > svg {\n  flex: none;\n  transition: transform 0.16s var(--ease);\n}\n\n.dfw-ws-card-head .dfw-textlink:hover {\n  background: #f0f6fb;\n  color: #1f5e8a;\n}\n\n.dfw-ws-card-head .dfw-textlink:hover > svg {\n  transform: translateX(2px);\n}\n\n/* ---- 任务列表行 ---- */\n.dfw-ws-tasklist {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n}\n\n.dfw-ws-task {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  min-width: 0;\n  padding: 6px 8px 6px 7px;\n  border: 1px solid transparent;\n  border-radius: 9px;\n  background: transparent;\n  text-align: left;\n  color: inherit;\n  transition: background 0.15s var(--ease), border-color 0.15s var(--ease);\n}\n\n.dfw-ws-task:hover {\n  border-color: #e6eef5;\n  background: #f6f9fc;\n}\n\n.dfw-ws-task-dot {\n  flex: none;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  box-shadow: 0 0 0 2px #ffffff, 0 0 0 3px rgba(16, 36, 58, 0.05);\n}\n\n.dfw-ws-task-main {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.dfw-ws-task-main > strong {\n  display: block;\n  overflow: hidden;\n  color: #27445f;\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1.4;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  transition: color 0.15s var(--ease);\n}\n\n.dfw-ws-task:hover .dfw-ws-task-main > strong {\n  color: #0f4d55;\n}\n\n.dfw-ws-task-main > em {\n  display: block;\n  overflow: hidden;\n  color: #8b9eb2;\n  font-family: var(--font-mono);\n  font-size: 8.5px;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 1.5;\n  letter-spacing: 0.01em;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dfw-ws-task-state {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 2px 7px;\n  border: 1px solid var(--tone-line, #e3eaf1);\n  border-radius: 99px;\n  background: var(--tone-soft, #f7f9fb);\n  color: var(--tone, #5c7289);\n  font-size: 8.5px;\n  font-weight: 650;\n  line-height: 1.5;\n  letter-spacing: 0.01em;\n  white-space: nowrap;\n}\n\n.dfw-ws-task > svg {\n  flex: none;\n  color: #a3b3c4;\n  transition: color 0.15s var(--ease), transform 0.16s var(--ease);\n}\n\n.dfw-ws-task:hover > svg {\n  color: #1f6f78;\n  transform: translateX(2px);\n}\n\n/* ---- 右侧小卡：待投计划 / 最近结论与备忘 ---- */\n.dfw-ws-side {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  min-width: 0;\n}\n\n.dfw-ws-side > .dfw-ws-card {\n  padding: 12px 13px 12px;\n}\n\n.dfw-ws-minilist {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n}\n\n.dfw-ws-mini {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  width: 100%;\n  min-width: 0;\n  padding: 6px 5px 6px 4px;\n  border-radius: 8px;\n  background: transparent;\n  text-align: left;\n  color: inherit;\n  transition: background 0.15s var(--ease);\n}\n\n.dfw-ws-mini:hover {\n  background: #f4f8fb;\n}\n\n.dfw-ws-mini-ic {\n  flex: none;\n  display: inline-grid;\n  place-items: center;\n  width: 23px;\n  height: 23px;\n  margin-top: 1px;\n  border-radius: 7px;\n  background: var(--tone-soft, #f1f5f9);\n  color: var(--tone, #7b93aa);\n  transition: background 0.15s var(--ease), color 0.15s var(--ease);\n}\n\n.dfw-ws-mini-ic > svg {\n  flex: none;\n}\n\n.dfw-ws-mini:hover .dfw-ws-mini-ic {\n  background: #e8f3f3;\n  color: #0f766e;\n}\n\n.dfw-ws-mini > span:last-child {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.dfw-ws-mini strong {\n  display: block;\n  overflow: hidden;\n  color: #2b4762;\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 1.45;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  transition: color 0.15s var(--ease);\n}\n\n.dfw-ws-mini:hover strong {\n  color: #0f4d55;\n}\n\n.dfw-ws-mini em {\n  display: block;\n  overflow: hidden;\n  color: #8b9eb2;\n  font-size: 8.5px;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 1.5;\n  letter-spacing: 0.01em;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* 空态（任务卡 / 小卡） */\n.dfw-ws-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 132px;\n  padding: 20px 16px;\n  color: #8b9eb2;\n  font-size: 10px;\n  line-height: 1.65;\n  text-align: center;\n}\n\n.dfw-ws-empty > svg {\n  flex: none;\n  color: #a7b7c7;\n}\n\n.dfw-ws-empty > span {\n  max-width: 24em;\n  overflow-wrap: anywhere;\n}\n\n.dfw-ws-empty.dfw-ws-empty-sm {\n  min-height: 86px;\n  padding: 14px 10px;\n  gap: 4px;\n}\n\n.dfw-ws-empty.dfw-ws-empty-sm > svg {\n  color: #9fb3c6;\n}\n\n/* 「还有 N 个任务」 */\n.dfw-ws-more {\n  margin-top: 7px;\n  padding: 7px 9px 8px;\n  border-top: 1px dashed #e5ecf3;\n  color: #8396aa;\n  font-size: 9.5px;\n  font-weight: 500;\n  line-height: 1.6;\n  text-align: center;\n}\n\n/* ==========================================================================\n   4. 归档规则提示卡（沿用 04 的 .dfw-project-rulecard，仅微调衔接）\n   ========================================================================== */\n\n.dfw-view-projects .dfw-project-rulecard {\n  margin-top: 12px;\n  padding: 11px 14px;\n  border-radius: 14px;\n  background: #f8fafc;\n  border-color: #e6edf4;\n  color: #64798f;\n}\n\n.dfw-view-projects .dfw-project-rulecard > div {\n  min-width: 0;\n}\n\n.dfw-view-projects .dfw-project-rulecard strong {\n  color: #2f506e;\n  font-size: 11px;\n  letter-spacing: 0.01em;\n}\n\n.dfw-view-projects .dfw-project-rulecard span {\n  overflow-wrap: anywhere;\n}\n\n.dfw-view-projects .dfw-project-rulecard > svg {\n  color: #7f96ad;\n}\n\n/* ==========================================================================\n   5. 任务台账补充：归档 / 恢复动作、归档行、对比陈列、五页签分段器\n   ========================================================================== */\n\n/* 行尾给「归档/恢复 + 打开」两个 28px 图标留出空间：30px → 62px */\n.dfw-task-thead,\n.dfw-task-row {\n  grid-template-columns: 34px minmax(150px, 1.9fr) 140px minmax(150px, 1.35fr) minmax(124px, 1.05fr) 62px;\n}\n\n.dfw-task-row {\n  align-items: center;\n}\n\n.dfw-row-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 2px;\n  min-width: 0;\n}\n\n.dfw-row-act {\n  flex: none;\n  display: inline-grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  color: #8fa2b6;\n  transition: background 0.15s var(--ease), color 0.15s var(--ease);\n}\n\n.dfw-row-act > svg {\n  flex: none;\n}\n\n.dfw-row-act:hover {\n  background: #eef4fa;\n  color: #33506b;\n}\n\n.dfw-row-act.dfw-row-archive:hover {\n  background: #fff3e1;\n  color: #b45309;\n}\n\n.dfw-row-act.dfw-row-restore:hover {\n  background: #e4f5ef;\n  color: #0f766e;\n}\n\n/* 已归档任务行：更静的底色 + 灰色侧标，不再吸引运行态注意 */\n.dfw-task-row.is-archived {\n  background: linear-gradient(90deg, #fbfcfe 0%, #f8fafc 100%);\n}\n\n.dfw-task-row.is-archived:hover {\n  background: linear-gradient(90deg, #f7fafd 0%, #f2f6fa 100%);\n}\n\n.dfw-task-row.is-archived::before {\n  background: #d7e1eb;\n}\n\n.dfw-task-row.is-archived .dfw-task-name {\n  color: #405a74;\n  font-weight: 550;\n}\n\n.dfw-task-row.is-archived .dfw-row-open {\n  color: #9aacbe;\n}\n\n.dfw-task-row.is-archived .dfw-row-open:hover {\n  color: #2457d6;\n}\n\n/* 归档占位「勾选框」：虚线灰框 + 归档图标，不可点击 */\n.dfw-check.dfw-check-archived {\n  border: 1px dashed #c8d5e2;\n  border-radius: 7px;\n  background: #f1f5f9;\n  color: #7d93a9;\n  cursor: default;\n}\n\n.dfw-check.dfw-check-archived:hover {\n  border-color: #c8d5e2;\n  background: #f1f5f9;\n  color: #7d93a9;\n  box-shadow: none;\n  transform: none;\n}\n\n.dfw-check.dfw-check-archived > svg {\n  flex: none;\n}\n\n/* 标题旁的「已归档」小药丸 */\n.dfw-arch-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  height: 19px;\n  padding: 0 7px 0 6px;\n  border: 1px dashed #cdd9e5;\n  border-radius: 99px;\n  background: #f5f8fb;\n  color: #6c8299;\n  font-family: var(--font-sans);\n  font-size: 9px;\n  font-weight: 650;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: 0.03em;\n  white-space: nowrap;\n  vertical-align: middle;\n}\n\n.dfw-arch-pill > svg {\n  flex: none;\n  color: #8fa2b6;\n}\n\n/* 归档备注 */\n.dfw-task-archnote {\n  display: inline-block;\n  max-width: 100%;\n  padding-left: 7px;\n  border-left: 1px solid #d5e0ea;\n  color: #7b90a6;\n  font-size: 9.5px;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 1.5;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  vertical-align: bottom;\n}\n\n.dfw-task-archnote > svg {\n  flex: none;\n  margin-right: 3px;\n  vertical-align: -2px;\n  color: #93a6ba;\n}\n\n/* 五页签分段器（全部 / 运行中 / 待关注 / 已结束 / 已归档）：单行不折行，窄屏内部横滑 */\n.dfw-view-tasks .dfw-task-toolbar .dfw-segment {\n  flex-wrap: nowrap;\n  flex: 0 1 auto;\n  max-width: 100%;\n  margin: -3px;\n  padding: 6px;\n  overflow-x: auto;\n  overflow-y: hidden;\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n}\n\n.dfw-view-tasks .dfw-task-toolbar .dfw-segment::-webkit-scrollbar {\n  display: none;\n}\n\n.dfw-view-tasks .dfw-task-toolbar .dfw-segment-btn {\n  flex: none;\n  gap: 4px;\n  padding: 5px 10px;\n  font-size: 11px;\n  white-space: nowrap;\n}\n\n.dfw-view-tasks .dfw-task-toolbar .dfw-segment-btn > span {\n  display: inline-grid;\n  place-items: center;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  font-size: 9px;\n  line-height: 1;\n}\n\n/* ==========================================================================\n   6. 动效降级\n   ========================================================================== */\n\n@media (prefers-reduced-motion: reduce) {\n  .dfw-tree-live::before {\n    animation: none;\n  }\n\n  .dfw-ws-card-head .dfw-textlink > svg,\n  .dfw-ws-task > svg {\n    transition: none;\n  }\n\n  .dfw-ws-card-head .dfw-textlink:hover > svg,\n  .dfw-ws-task:hover > svg {\n    transform: none;\n  }\n}\n\n/* ==========================================================================\n   7. 响应式\n   ========================================================================== */\n\n/* ---- 7.1 项目 Explorer：逐步收窄 / 980 以下上下堆叠 ---- */\n@media (max-width: 1240px) {\n  .dfw-view-projects {\n    --dfw-explorer-tree: 284px;\n  }\n\n  .dfw-explorer {\n    gap: 12px;\n  }\n\n  .dfw-ws-head {\n    padding: 17px 16px 15px 21px;\n  }\n\n  .dfw-ws-notice,\n  .dfw-ws-desc,\n  .dfw-ws-stats,\n  .dfw-ws-grid {\n    margin-left: 16px;\n    margin-right: 16px;\n  }\n\n  .dfw-ws-grid {\n    grid-template-columns: minmax(0, 1fr) minmax(248px, 280px);\n  }\n\n  .dfw-ws-actions .dfw-btn {\n    gap: 3px;\n    padding: 6px 8px;\n    font-size: 10.5px;\n  }\n}\n\n@media (max-width: 1160px) {\n  .dfw-ws-grid {\n    grid-template-columns: minmax(0, 1fr);\n    align-items: stretch;\n  }\n\n  .dfw-ws-side {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    align-items: stretch;\n    gap: 12px;\n  }\n\n  .dfw-ws-side > .dfw-ws-card {\n    height: 100%;\n  }\n\n  .dfw-ws-tasks .dfw-ws-empty {\n    min-height: 108px;\n  }\n}\n\n@media (max-width: 1020px) {\n  .dfw-view-projects {\n    --dfw-explorer-tree: 264px;\n  }\n\n  .dfw-explorer-panehead {\n    padding: 13px 12px 9px 14px;\n  }\n\n  .dfw-explorer-panehead h2 {\n    font-size: 17.5px;\n  }\n\n  .dfw-explorer-filter {\n    padding: 0 12px 10px 12px;\n  }\n\n  .dfw-tree.dfw-tree-scroll {\n    padding: 7px 6px 10px;\n  }\n\n  .dfw-tree-branch {\n    margin-left: 13px;\n    padding-left: 6px;\n  }\n\n  .dfw-explorer-foot {\n    padding: 8px 12px 9px 13px;\n    font-size: 9px;\n  }\n\n  .dfw-ws-head {\n    gap: 10px 12px;\n    padding: 15px 14px 13px 18px;\n  }\n\n  .dfw-ws-identity {\n    gap: 10px;\n  }\n\n  .dfw-ws-mark {\n    width: 42px;\n    height: 42px;\n    border-radius: 12px;\n    font-size: 11.5px;\n  }\n\n  .dfw-ws-title h2 {\n    font-size: 22px;\n  }\n\n  .dfw-ws-actions {\n    justify-content: flex-start;\n    gap: 4px;\n  }\n\n  .dfw-ws-actions .dfw-btn {\n    gap: 3px;\n    padding: 6px 7px;\n    font-size: 10.5px;\n  }\n\n  .dfw-ws-actions .dfw-btn > svg {\n    width: 13px;\n    height: 13px;\n  }\n\n  .dfw-ws-notice,\n  .dfw-ws-desc,\n  .dfw-ws-stats,\n  .dfw-ws-grid {\n    margin-left: 14px;\n    margin-right: 14px;\n  }\n\n  .dfw-ws-grid {\n    padding-bottom: 14px;\n  }\n}\n\n/* 980 以下：树在上、工作区在下，整页自然滚动；树面板保留内部滚动 */\n@media (max-width: 980px) {\n  .dfw-explorer {\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-rows: none;\n    gap: 12px;\n    height: auto;\n    min-height: 0;\n  }\n\n  .dfw-explorer-pane {\n    height: 430px;\n    max-height: 430px;\n  }\n\n  .dfw-explorer-detail {\n    display: block;\n    min-height: 0;\n  }\n\n  .dfw-project-workspace {\n    flex: none;\n    overflow: visible;\n    align-self: auto;\n  }\n\n  .dfw-explorer-blank.dfw-card {\n    flex: none;\n    min-height: 300px;\n  }\n\n  .dfw-ws-head {\n    gap: 12px 16px;\n    padding: 18px 20px 15px 22px;\n  }\n\n  .dfw-ws-identity {\n    gap: 13px;\n  }\n\n  .dfw-ws-mark {\n    width: 48px;\n    height: 48px;\n    border-radius: 14px;\n    font-size: 13px;\n  }\n\n  .dfw-ws-title h2 {\n    font-size: 24px;\n  }\n\n  .dfw-ws-actions {\n    gap: 5px;\n  }\n\n  .dfw-ws-actions .dfw-btn {\n    gap: 4px;\n    padding: 6px 9px;\n    font-size: 11px;\n  }\n\n  .dfw-ws-actions .dfw-btn > svg {\n    width: 14px;\n    height: 14px;\n  }\n\n  .dfw-ws-notice,\n  .dfw-ws-desc,\n  .dfw-ws-stats,\n  .dfw-ws-grid {\n    margin-left: 20px;\n    margin-right: 20px;\n  }\n\n  .dfw-ws-grid {\n    padding-bottom: 16px;\n  }\n}\n\n@media (max-width: 760px) {\n  .dfw-view-projects {\n    padding-top: 18px;\n    padding-bottom: 24px;\n    padding-left: 20px;\n    padding-right: 20px;\n  }\n\n  .dfw-view-projects .dfw-pagehead {\n    flex-wrap: wrap;\n    align-items: flex-start;\n    gap: 10px 14px;\n    margin-bottom: 14px;\n  }\n\n  .dfw-view-projects .dfw-pagehead .dfw-pagehead-actions {\n    justify-content: flex-start;\n    padding-bottom: 0;\n  }\n\n  .dfw-explorer-pane {\n    height: 410px;\n    max-height: 410px;\n  }\n\n  .dfw-ws-head {\n    gap: 11px 12px;\n    padding: 15px 14px 13px 18px;\n  }\n\n  .dfw-ws-identity {\n    gap: 10px;\n  }\n\n  .dfw-ws-mark {\n    width: 42px;\n    height: 42px;\n    border-radius: 12px;\n    font-size: 11.5px;\n  }\n\n  .dfw-ws-title h2 {\n    font-size: 21px;\n  }\n\n  .dfw-ws-actions {\n    width: 100%;\n    justify-content: flex-start;\n    gap: 4px;\n    padding-top: 0;\n  }\n\n  .dfw-ws-actions .dfw-btn {\n    gap: 4px;\n    padding: 6px 9px;\n    font-size: 10.5px;\n  }\n\n  .dfw-ws-actions .dfw-btn > svg {\n    width: 13px;\n    height: 13px;\n  }\n\n  .dfw-ws-notice,\n  .dfw-ws-desc,\n  .dfw-ws-stats,\n  .dfw-ws-grid {\n    margin-left: 12px;\n    margin-right: 12px;\n  }\n\n  .dfw-ws-stats {\n    grid-template-columns: repeat(6, minmax(0, 1fr));\n    gap: 7px;\n  }\n\n  .dfw-ws-stat {\n    grid-column: span 2;\n    padding: 9px 10px 8px;\n    border-radius: 11px;\n  }\n\n  .dfw-ws-stat:nth-child(4),\n  .dfw-ws-stat:nth-child(5) {\n    grid-column: span 3;\n  }\n\n  .dfw-ws-stat > strong {\n    font-size: 18px;\n  }\n\n  .dfw-ws-stat > span {\n    font-size: 9px;\n  }\n\n  .dfw-ws-stat > em {\n    top: 8px;\n    right: 8px;\n    width: 22px;\n    height: 22px;\n    border-radius: 7px;\n  }\n\n  .dfw-ws-stat > em > svg {\n    width: 13px;\n    height: 13px;\n  }\n\n  .dfw-ws-card {\n    padding: 12px 12px 11px;\n    border-radius: 13px;\n  }\n\n  .dfw-ws-grid {\n    gap: 10px;\n    padding-bottom: 12px;\n  }\n\n  .dfw-ws-side {\n    gap: 10px;\n  }\n\n  .dfw-ws-more {\n    font-size: 9px;\n  }\n\n  .dfw-view-projects .dfw-project-rulecard {\n    margin-top: 10px;\n    padding: 10px 12px;\n    font-size: 9.5px;\n    line-height: 1.7;\n  }\n}\n\n@media (max-width: 600px) {\n  .dfw-explorer-pane {\n    height: 390px;\n    max-height: 390px;\n  }\n\n  .dfw-ws-side {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .dfw-ws-side > .dfw-ws-card {\n    height: auto;\n  }\n\n  .dfw-ws-task {\n    gap: 6px;\n    padding: 6px 6px 6px 5px;\n  }\n\n  .dfw-ws-task-state {\n    padding: 2px 6px;\n    font-size: 8px;\n  }\n}\n\n@media (max-width: 520px) {\n  .dfw-view-projects {\n    padding-left: 14px;\n    padding-right: 14px;\n  }\n\n  .dfw-view-projects .dfw-pagehead h1 {\n    font-size: 24px;\n  }\n\n  .dfw-view-projects .dfw-pagehead .dfw-pagesub {\n    font-size: 11.5px;\n    line-height: 1.65;\n  }\n\n  .dfw-explorer-pane {\n    height: 370px;\n    max-height: 370px;\n  }\n\n  .dfw-tree.dfw-tree-scroll {\n    padding: 6px 5px 10px;\n  }\n\n  .dfw-tree-project-row {\n    grid-template-columns: 20px minmax(0, 1fr) 26px;\n    padding: 3px 4px 3px 3px;\n  }\n\n  .dfw-tree-chev {\n    width: 20px;\n    height: 20px;\n  }\n\n  .dfw-tree-branch {\n    margin-left: 12px;\n    padding-left: 5px;\n  }\n\n  .dfw-tree-project-mark {\n    width: 26px;\n    height: 26px;\n    border-radius: 7px;\n    font-size: 9px;\n  }\n\n  .dfw-tree-project-name {\n    font-size: 11.5px;\n  }\n\n  .dfw-tree-task-main {\n    gap: 6px;\n    padding: 6px 2px 6px 6px;\n  }\n\n  .dfw-ws-head {\n    padding: 14px 12px 12px 15px;\n  }\n\n  .dfw-ws-identity {\n    gap: 9px;\n  }\n\n  .dfw-ws-title h2 {\n    font-size: 20px;\n  }\n\n  .dfw-ws-mark {\n    width: 38px;\n    height: 38px;\n    border-radius: 11px;\n    font-size: 10.5px;\n  }\n\n  .dfw-ws-kicker {\n    font-size: 8px;\n    letter-spacing: 0.07em;\n  }\n\n  .dfw-ws-desc {\n    font-size: 11px;\n  }\n\n  .dfw-ws-notice {\n    padding: 8px 10px;\n    gap: 7px;\n    font-size: 10px;\n  }\n\n  .dfw-ws-task-main > strong {\n    font-size: 10.5px;\n  }\n\n  .dfw-ws-card-head h3 {\n    font-size: 12.5px;\n  }\n\n  .dfw-ws-card-head .dfw-card-eyebrow {\n    font-size: 8px;\n  }\n}\n\n/* ---- 7.2 任务台账：与 03-tasks.css 的断点同步，并为行尾双图标重排 ---- */\n@media (max-width: 1420px) {\n  .dfw-task-thead,\n  .dfw-task-row {\n    grid-template-columns: 30px minmax(140px, 1.75fr) 130px minmax(140px, 1.25fr) minmax(112px, 0.95fr) 60px;\n  }\n}\n\n@media (max-width: 1020px) {\n  .dfw-task-thead {\n    grid-template-columns: 28px minmax(130px, 1.6fr) 120px minmax(112px, 0.95fr) 58px;\n  }\n\n  .dfw-task-row {\n    grid-template-columns: 28px minmax(130px, 1.6fr) 120px minmax(130px, 1.2fr) minmax(112px, 0.95fr) 58px;\n  }\n}\n\n@media (max-width: 700px) {\n  .dfw-task-thead {\n    grid-template-columns: 26px minmax(0, 1fr) 24px;\n  }\n\n  .dfw-task-row {\n    grid-template-columns: 26px minmax(0, 1fr) auto;\n  }\n\n  .dfw-task-row .dfw-row-actions {\n    grid-column: 3;\n    grid-row: 1;\n    align-self: center;\n    justify-self: end;\n  }\n\n  .dfw-row-act {\n    width: 26px;\n    height: 26px;\n    border-radius: 7px;\n  }\n\n  .dfw-task-row.is-archived::before {\n    top: 12px;\n    bottom: 12px;\n  }\n\n  .dfw-task-archnote {\n    font-size: 9px;\n  }\n}\n\n@media (max-width: 520px) {\n  .dfw-view-tasks .dfw-task-toolbar .dfw-segment-btn {\n    gap: 3px;\n    padding: 5px 8px;\n    font-size: 10.5px;\n  }\n\n  .dfw-view-tasks .dfw-task-toolbar .dfw-segment-btn > span {\n    min-width: 15px;\n    height: 15px;\n    padding: 0 3px;\n    font-size: 8.5px;\n  }\n}\n";

    /* ---------------------------------------------------------------------
     * The v2 UI modules are plain function libraries concatenated here by
     * scripts/build.mjs: 00-foundation, 10-overview, 20-tasks, 30-queue,
     * 40-projects, 50-knowledge, 60-server, 70-agent, 80-app.
     * ------------------------------------------------------------------- */
    /* =========================================================================
 * DFT Operations Workbench — v2 client foundation
 * Loaded inside the DSH client module factory. No imports beyond React.
 * ========================================================================= */

/* Shared constants (PLUGIN_ID, PANEL_ID, SIDEBAR_LABEL) and the React
 * createElement helper `h` are provided by src/client.template.js. */
const API_PREFIX = '/dft-bench-api';
const APP_NAME = '计算运行台';
const AGENT_SOURCE = 'dftBenchPage';

const h = (...args) => React.createElement(...args);

/* ------------------------------------------------------------------ icons */

const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.7"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
  queue: '<path d="M4 6h16M4 12h11M4 18h7"/><path d="m17 15 3 3 3-3" transform="translate(-2 0)"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
  quote: '<path d="M9.5 6C6.5 7.4 5 9.8 5 13v5h5v-6H7.5c.2-1.7 1.1-2.9 2.9-3.6L9.5 6Zm9 0c-3 1.4-4.5 3.8-4.5 7v5h5v-6h-2.5c.2-1.7 1.1-2.9 2.9-3.6L18.5 6Z"/>',
  note: '<path d="M6 3h9l4 4v14H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5M8 12h7M8 16h5"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h4M11 16.5h4"/>',
  sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6.1 9a7 7 0 0 1 11.6-1.8L20 9M4 15l2.3 2.3A7 7 0 0 0 18 15"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4.2-4.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  arrowRight: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H4M10 6l-6 6 6 6"/>',
  arrowUp: '<path d="M12 20V4M6 10l6-6 6 6"/>',
  arrowDown: '<path d="M12 4v16M6 14l6 6 6-6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  alert: '<path d="M12 3.5 2.8 19.5h18.4L12 3.5Z"/><path d="M12 9.5v4.5M12 17.2h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  activity: '<path d="M2 12h4l2.3-7 4.2 14 3-9 2 2H22"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  external: '<path d="M14 4h6v6M20 4l-8 8"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-9.3 8.3 8.5 8.5 0 0 1-3.3-.8L3 21l1.6-4.6A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11h8M8 15h5"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>',
  edit: '<path d="M4 20h4L20 8l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  send: '<path d="m21 3-9.8 18-2.2-7-7-2L21 3Z"/><path d="M9 14 21 3" transform="translate(-1 1)"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"/>',
  archive: '<path d="M3 4h18v5H3zM5 9v11h14V9"/><path d="M9.5 13h5"/>',
  restore: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  play: '<path d="m8 5 11 7-11 7V5Z"/>',
  power: '<path d="M12 2v10M18.4 6.6a9 9 0 1 1-12.8 0"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6l-8-3Z"/><path d="m8.5 12 2.3 2.3 4.7-4.6"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>',
  sort: '<path d="M8 5v14M5 8l3-3 3 3M16 19V5M13 16l3 3 3-3"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  dot: '<circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>',
  atom: '<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9.2" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9.2" ry="4" transform="rotate(150 12 12)"/>',
  trendUp: '<path d="m3 17 6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
  trendDown: '<path d="m3 7 6 6 4-4 8 9"/><path d="M15 18h6v-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  inbox: '<path d="M4 5h16l2 10v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4L4 5Z"/><path d="M3 15h5l2 3h4l2-3h5"/>',
  flask: '<path d="M9 3h6M10 3v6L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7 15h10"/>',
  rocket: '<path d="M14 4c3.5-1.5 6-1 6-1s.5 2.5-1 6c-1.2 2.9-3.4 5.3-6.5 7.2L10 13.5C11.9 10.4 14.3 8.2 14 4Z" transform="translate(0 1)"/><path d="M10 13.5 6.5 11 4 13l3 1M14 18l2.5-3.5-2-3.5M5 19c1.5-1.5 3-1.5 4-1"/>',
  select: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8 12 3 3 5-6"/>',
};

function ic(name, cls = '', size = 18) {
  const body = ICONS[name] || ICONS.dot;
  return `<svg class="dfw-ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

function DftGlyph({ size = 24, strokeWidth = 1.6 }) {
  return h(
    'svg',
    { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', focusable: 'false' },
    h('path', { d: 'M12 2.9 20 7.35v9.3L12 21.1 4 16.65v-9.3L12 2.9Z', stroke: 'currentColor', strokeWidth, strokeLinejoin: 'round' }),
    h('path', { d: 'M12 8.4v6.2M8.8 11.9h6.4', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', opacity: 0.5 }),
    h('circle', { cx: 12, cy: 7.6, r: 1.5, fill: 'currentColor' }),
    h('circle', { cx: 8.2, cy: 14.7, r: 1.5, fill: 'currentColor' }),
    h('circle', { cx: 15.8, cy: 14.7, r: 1.5, fill: 'currentColor' }),
    h('circle', { cx: 12, cy: 12, r: 2.1, fill: 'currentColor' }),
  );
}

function DftBenchIcon(props) {
  const size = props && typeof props.size === 'number' ? props.size : 22;
  const active = !!(props && props.active);
  return h(DftGlyph, { size, strokeWidth: active ? 1.95 : 1.6 });
}

/* ------------------------------------------------------------------ safety */

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function safeColor(value, fallback = '#0f766e') {
  return /^#[0-9a-fA-F]{3,8}$/.test(String(value || '')) ? String(value) : fallback;
}

function hexToRgba(hex, alpha = 1) {
  let raw = String(hex || '').replace('#', '');
  if (raw.length === 3) raw = raw.split('').map((ch) => ch + ch).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(raw)) raw = '0f766e';
  const r = parseInt(raw.slice(0, 2), 16);
  const g = parseInt(raw.slice(2, 4), 16);
  const b = parseInt(raw.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function truncate(text, max = 42) {
  const str = String(text == null ? '' : text);
  return str.length > max ? `${str.slice(0, max - 1)}…` : str;
}

/* ---------------------------------------------------------------- time / fmt */

const CONF_LABEL = { high: '高置信', medium: '中置信', low: '低置信', walltime: '时限推算' };
const CONF_TONE = { high: 'green', medium: 'blue', low: 'amber', walltime: 'gray' };

function fmtWhen(ms, now = Date.now(), withDate = true) {
  const value = Number(ms);
  if (!Number.isFinite(value)) return '—';
  const date = new Date(value);
  const today = new Date(now);
  const hm = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  const sameDay = date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth() && date.getDate() === today.getDate();
  if (sameDay || !withDate) return hm;
  return `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${hm}`;
}

function fmtDateTime(ms) {
  const value = Number(ms);
  if (!Number.isFinite(value)) return '—';
  const d = new Date(value);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function fmtDateLabel(ms) {
  const d = new Date(ms || Date.now());
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日 · 周${weekdays[d.getDay()]}`;
}

function fmtRelative(ms, now = Date.now()) {
  const value = Number(ms);
  if (!Number.isFinite(value)) return '';
  const diff = value - now;
  if (Math.abs(diff) < 60000) return diff >= 0 ? '不到 1 分钟' : '刚刚';
  const future = diff > 0;
  const mins = Math.round(Math.abs(diff) / 60000);
  let text;
  if (mins < 60) text = `${mins} 分钟`;
  else if (mins < 1440) {
    const hrs = Math.floor(mins / 60);
    const rest = mins % 60;
    text = rest ? `${hrs} 小时 ${rest} 分` : `${hrs} 小时`;
  } else text = `${(mins / 1440).toFixed(1)} 天`;
  return future ? `${text}后` : `${text}前`;
}

function fmtDuration(seconds) {
  const value = Number(seconds);
  if (!Number.isFinite(value) || value < 0) return '—';
  if (value < 60) return `${Math.round(value)} 秒`;
  if (value < 3600) return `${Math.round(value / 60)} 分钟`;
  if (value < 86400) {
    const h = Math.floor(value / 3600);
    const m = Math.round((value % 3600) / 60);
    return m ? `${h}h ${m}m` : `${h}h`;
  }
  const d = Math.floor(value / 86400);
  const h = Math.round((value % 86400) / 3600);
  return h ? `${d}d ${h}h` : `${d}d`;
}

function fmtRemaining(seconds) {
  const value = Number(seconds);
  if (!Number.isFinite(value) || value <= 0) return '即将';
  if (value < 3600) return `${Math.max(1, Math.round(value / 60))} 分钟`;
  return `${(value / 3600).toFixed(1)} 小时`;
}

function fmtNum(value, digits = 2) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(digits);
}

function fmtForce(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  if (n < 0.001) return n.toExponential(1);
  if (n < 0.1) return n.toFixed(4);
  return n.toFixed(3);
}

function fmtEnergy(value, digits = 4) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(digits);
}

function fmtSci(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  const exp = Math.floor(Math.log10(Math.abs(n)));
  if (exp >= -2 && exp <= 2) return String(Number(n.toPrecision(3)));
  return n.toExponential(1);
}

function shortText(value, max = 80) {
  const s = String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function commaList(value, max = 3) {
  const arr = Array.isArray(value) ? value : [];
  if (!arr.length) return '—';
  if (arr.length <= max) return arr.join('、');
  return `${arr.slice(0, max).join('、')} 等 ${arr.length} 项`;
}

/* ------------------------------------------------------------ domain-ish UI */

const PHASE_META = {
  optimizing: { label: '离子步优化中', tone: 'blue' },
  first_step: { label: '首步优化', tone: 'blue' },
  force_reached: { label: '力已达阈值', tone: 'amber' },
  converged: { label: '已收敛', tone: 'green' },
  scf_running: { label: '电子步 SCF', tone: 'teal' },
  scf_converged: { label: 'SCF 已收敛', tone: 'green' },
  insufficient: { label: '数据不足', tone: 'gray' },
};

function projectMap(state) {
  const map = new Map();
  for (const p of state.projects || []) map.set(p.id, p);
  return map;
}

function taskProject(state, task) {
  return (state.projects || []).find((p) => p.id === task.projectId) || null;
}

function phaseInfo(task, now = Date.now()) {
  const life = task.lifecycle || {};
  if (life.status && life.status !== 'running') {
    const label = life.stateLabel || (life.status === 'ended' ? '已结束' : life.status === 'pending' ? '排队中' : '暂无数据');
    const tone = life.status === 'ended' ? 'gray' : life.status === 'pending' ? 'amber' : 'gray';
    return { label, tone, note: life.endedAt ? `${fmtDateTime(Date.parse(life.endedAt) || life.endedAt)} 结束` : '' };
  }
  if (task.job && (task.job.state === 'PENDING' || task.job.state === 'CONFIGURING')) return { label: 'Slurm 排队中', tone: 'amber', note: '' };
  const a = task.analysis || {};
  const meta = PHASE_META[a.phase] || { label: '运行中', tone: 'blue' };
  return { ...meta, note: '' };
}

function predictionInfo(task) {
  const p = task.prediction || {};
  const a = task.analysis || {};
  const kind = p.status;
  if (kind === 'estimated') {
    return { key: 'estimated', tone: 'blue', label: '预计收敛', etaMs: p.etaMs, when: fmtWhen(p.etaMs), confidence: p.confidence, remaining: p.remainingSeconds, steps: p.stepsRemaining, note: p.note || '' };
  }
  if (kind === 'reached') return { key: 'reached', tone: 'green', label: '已到达阈值', etaMs: p.etaMs || Date.now(), when: '现在', confidence: 'high' };
  if (kind === 'closing') return { key: 'closing', tone: 'amber', label: '接近阈值', confidence: p.confidence, note: p.note || '趋势接近目标，但尚未确认收敛' };
  if (kind === 'not_decreasing') return { key: 'not_decreasing', tone: 'red', label: '无法外推', note: p.note || '最近 maxF 未稳定下降' };
  if (kind === 'static_scf') {
    const lim = (a.scfStepLimit || task.job?.incar?.nelm || 0);
    return { key: 'static_scf', tone: 'teal', label: '静态 SCF', detail: lim ? `第 ${a.scfSteps || 0} / ${lim} 步` : `第 ${a.scfSteps || 0} 步`, note: p.note || '静态计算不提供离子步 ETA' };
  }
  if (kind === 'warming_up') return { key: 'warming_up', tone: 'gray', label: '数据不足', detail: `仅 ${p.usedPoints || a.ionicSteps || 0} 步`, note: p.note || '至少需要 3 个有效离子步' };
  if (kind === 'no_target') return { key: 'no_target', tone: 'gray', label: '无收敛目标', note: p.note || 'INCAR 未给出负的 EDIFFG' };
  if (kind === 'waiting_queue') return { key: 'waiting', tone: 'amber', label: '等待排队', note: p.note || '' };
  if (kind === 'ended') return { key: 'ended', tone: 'gray', label: '作业已结束', note: p.note || '' };
  if (kind === 'missing') return { key: 'missing', tone: 'gray', label: '数据缺失', note: p.note || '' };
  return { key: 'unavailable', tone: 'gray', label: '暂不可用', note: p.note || '' };
}

function lifecycleMeta(task) {
  const life = task.lifecycle || {};
  if (life.status === 'running') return { label: '运行中', tone: 'green' };
  if (life.status === 'pending') return { label: '排队中', tone: 'amber' };
  if (life.status === 'ended') return { label: life.stateLabel || '已结束', tone: 'gray' };
  return { label: '未找到作业', tone: 'gray' };
}

function predictLabelShort(info) {
  if (info.key === 'estimated') return `${info.when} 左右`;
  if (info.key === 'static_scf') return info.detail || '静态 SCF';
  if (info.key === 'not_decreasing') return '暂不外推';
  if (info.key === 'warming_up') return '数据不足';
  if (info.key === 'reached') return '已达阈值';
  if (info.key === 'closing') return '接近阈值';
  return info.label;
}

function calcKindLabel(task) {
  const j = task.job || {};
  if (j.calcKind === 'static' || j.calcKind === 'static_scf') return '静态 SCF';
  if (j.calcKind === 'relax') return '结构弛豫';
  return j.calcType || '—';
}

function targetForceOf(task) {
  if (Number.isFinite(Number(task.analysis?.targetForce))) return Number(task.analysis.targetForce);
  const raw = Number(task.job?.incar?.ediffg);
  return Number.isFinite(raw) && raw < 0 ? Math.abs(raw) : null;
}

function compareSelection(tasks) {
  return (tasks || []).filter((t) => t.compare);
}

/* ------------------------------------------------------------- risk engine */

function collectRisks(state, now = Date.now()) {
  const risks = [];
  const tasks = state.tasks || [];
  for (const task of tasks) {
    if (!task.lifecycle || task.lifecycle.status !== 'running') continue;
    const a = task.analysis || {};
    const p = task.prediction || {};
    const job = task.job || {};
    const target = targetForceOf(task);
    const base = { taskId: task.id, name: job.name || task.id, projectId: task.projectId };
    if (p.status === 'not_decreasing') {
      const ratio = target ? `，仍是 gate 的 ${(Number(a.maxF || 0) / target).toFixed(0)} 倍` : '';
      risks.push({ ...base, severity: 'high', icon: 'trendUp', title: '力未稳定下降', text: `最近 maxF ${fmtForce(a.maxF)} eV/Å${ratio}；线性外推已暂停。` });
    } else if (p.status === 'beyond_walltime' || (p.status === 'estimated' && p.etaMs && p.walltimeEndMs && p.etaMs > p.walltimeEndMs)) {
      const predictedAt = p.rawEtaMs || p.etaMs;
      risks.push({ ...base, severity: 'high', icon: 'clock', title: '预测超出作业时限', text: `趋势外推 ETA ${fmtWhen(predictedAt)} 晚于作业结束 ${fmtWhen(p.walltimeEndMs)}；暂按最晚时限估计释放。` });
    } else if (p.status === 'closing') {
      risks.push({ ...base, severity: 'medium', icon: 'target', title: '接近收敛阈值', text: `maxF ${fmtForce(a.maxF)} eV/Å，处于目标附近，等待 OUTCAR 最终确认。` });
    }
    if (a.kind === 'static') {
      const limit = Number(a.scfStepLimit || job.incar?.nelm || 0);
      const steps = Number(a.scfSteps || 0);
      if (limit && steps / limit >= 0.7 && !a.scfConverged) {
        risks.push({ ...base, severity: 'medium', icon: 'activity', title: 'SCF 接近步数上限', text: `已走 ${steps} / ${limit} 个电子步，OUTCAR 尚未出现 EDIFF 收敛标记。` });
      }
    }
    const end = Number(job.endAtMs);
    if (Number.isFinite(end) && end > now && end - now < 8 * 3600 * 1000) {
      risks.push({ ...base, severity: end - now < 4 * 3600 * 1000 ? 'high' : 'medium', icon: 'clock', title: '距作业时限不足 8 小时', text: `Slurm 时限还剩 ${fmtDuration((end - now) / 1000)}（${fmtWhen(end)} 结束）。` });
    }
    if (a.kind === 'relax' && a.forceReached && !a.outcarConverged) {
      risks.push({ ...base, severity: 'medium', icon: 'check', title: '力已达阈值，等待最终确认', text: 'maxF 已低于目标；OUTCAR 尚未出现 reached required accuracy。' });
    }
  }
  const weight = { high: 0, medium: 1, low: 2 };
  return risks.sort((a, b) => (weight[a.severity] ?? 9) - (weight[b.severity] ?? 9));
}

/* ------------------------------------------------------------------ charts */

let chartSerial = 0;

function niceTicks(min, max, count = 4) {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [];
  if (max <= min) return [min];
  const rough = (max - min) / Math.max(1, count);
  const mag = Math.pow(10, Math.floor(Math.log10(rough)));
  const norm = rough / mag;
  const step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
  const first = Math.ceil(min / step) * step;
  const ticks = [];
  for (let v = first; v <= max + step * 0.001; v += step) ticks.push(Number(v.toFixed(10)));
  return ticks;
}

function axisNumber(value, log = false) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '';
  if (log) {
    if (n >= 0.01) return String(Number(n.toPrecision(2)));
    return n.toExponential(0).replace('e-', 'e-');
  }
  const abs = Math.abs(n);
  if (abs === 0) return '0';
  if (abs >= 1000) return n.toFixed(0);
  if (abs >= 100) return n.toFixed(1);
  return n.toFixed(2);
}

function chartSvg(points, cfg = {}) {
  const raw = (points || []).filter((p) => Number.isFinite(Number(p.x)) && Number.isFinite(Number(p.y)) && (!cfg.logY || Number(p.y) > 0));
  if (!raw.length) return `<div class="dfw-chart-empty">${esc(cfg.empty || '暂无可绘制的数据')}</div>`;
  const pts = raw.map((p) => ({ ...p, x: Number(p.x), y: Number(p.y) }));
  const W = 720;
  const H = cfg.height || 236;
  const m = { l: 60, r: 22, t: 28, b: 34 };
  const threshold = Number(cfg.threshold);
  const hasThreshold = cfg.logY && Number.isFinite(threshold) && threshold > 0;
  let values = pts.map((p) => (cfg.logY ? Math.log10(p.y) : p.y));
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (lo === hi) { const pad = Math.abs(lo) * 0.05 || 1; lo -= pad; hi += pad; }
  const padY = (hi - lo) * 0.16;
  lo -= padY; hi += padY;
  if (hasThreshold) {
    const tv = cfg.logY ? Math.log10(threshold) : threshold;
    if (tv < lo) lo = tv - (hi - lo) * 0.12;
    if (tv > hi) hi = tv + (hi - lo) * 0.12;
  }
  const xMin = pts[0].x;
  const xMax = pts[pts.length - 1].x;
  const xSpan = xMax - xMin || 1;
  const mapX = (x) => m.l + ((x - xMin) / xSpan) * (W - m.l - m.r);
  const mapY = (v) => m.t + ((hi - v) / (hi - lo)) * (H - m.t - m.b);
  let ticks = [];
  if (cfg.logY) {
    const rawLo = Math.pow(10, lo);
    const rawHi = Math.pow(10, hi);
    ticks = niceTicks(rawLo, rawHi, 4).filter((v) => v > 0 && v >= rawLo * 0.9 && v <= rawHi * 1.1);
    if (!ticks.length) ticks = [rawLo, Math.sqrt(rawLo * rawHi), rawHi];
  } else {
    ticks = niceTicks(lo, hi, 4);
  }
  const y = (p) => mapY(cfg.logY ? Math.log10(p.y) : p.y);
  const coords = pts.map((p) => ({ x: mapX(p.x), y: y(p), raw: p }));
  const line = coords.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ');
  const area = `${line} L${coords[coords.length - 1].x.toFixed(2)} ${(H - m.b).toFixed(2)} L${coords[0].x.toFixed(2)} ${(H - m.b).toFixed(2)} Z`;
  const color = cfg.color || '#2563eb';
  const gid = `dfwChartGrad${++chartSerial}`;
  const showDots = pts.length <= 18;
  let grid = '';
  for (const t of ticks) {
    const yy = mapY(cfg.logY ? Math.log10(t) : t);
    if (!Number.isFinite(yy)) continue;
    grid += `<line x1="${m.l}" x2="${W - m.r}" y1="${yy.toFixed(2)}" y2="${yy.toFixed(2)}" class="dfw-grid-line"/>`;
    grid += `<text x="${m.l - 10}" y="${(yy + 4).toFixed(2)}" text-anchor="end" class="dfw-axis-text">${esc(axisNumber(t, cfg.logY))}</text>`;
  }
  const xTickCount = Math.min(5, pts.length);
  const xIdx = Array.from(new Set(Array.from({ length: xTickCount }, (_, i) => Math.round(i * (pts.length - 1) / Math.max(1, xTickCount - 1)))));
  let xAxis = '';
  for (const idx of xIdx) {
    const p = coords[idx];
    xAxis += `<text x="${p.x.toFixed(2)}" y="${H - 10}" text-anchor="middle" class="dfw-axis-text">${esc(cfg.xFormat ? cfg.xFormat(p.raw.x) : p.raw.x)}</text>`;
  }
  let thresholdLine = '';
  if (hasThreshold) {
    const yy = mapY(Math.log10(threshold));
    thresholdLine = `<line x1="${m.l}" x2="${W - m.r}" y1="${yy.toFixed(2)}" y2="${yy.toFixed(2)}" class="dfw-threshold-line" stroke="${esc(cfg.thresholdColor || '#c47a1a')}"/>`;
    if (cfg.thresholdLabel) thresholdLine += `<text x="${W - m.r - 4}" y="${(yy - 7).toFixed(2)}" text-anchor="end" class="dfw-threshold-text" fill="${esc(cfg.thresholdColor || '#c47a1a')}">${esc(cfg.thresholdLabel)}</text>`;
  }
  let dots = '';
  coords.forEach((p, i) => {
    if (!showDots && i !== coords.length - 1) return;
    dots += `<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="${i === coords.length - 1 ? 4.2 : 2.8}" fill="${i === coords.length - 1 ? '#ffffff' : color}" stroke="${color}" stroke-width="${i === coords.length - 1 ? 2.6 : 1.2}" class="dfw-chart-dot"><title>${esc(cfg.tipFormat ? cfg.tipFormat(p.raw) : `${p.raw.x}: ${p.raw.y}`)}</title></circle>`;
  });
  const last = coords[coords.length - 1];
  const lastLabel = cfg.lastFormat ? cfg.lastFormat(last.raw.y) : (cfg.logY ? fmtSci(last.raw.y) : String(Number(last.raw.y.toFixed(3))));
  const labelW = Math.max(52, lastLabel.length * 7.2 + 18);
  const placeLeft = last.x + labelW + 10 > W - m.r;
  const lx = placeLeft ? Math.max(m.l, last.x - labelW - 8) : Math.min(W - m.r - labelW, last.x + 8);
  const ly = Math.max(m.t - 2, last.y - 30);
  const lastBadge = `<g class="dfw-last-badge"><rect x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" width="${labelW.toFixed(1)}" height="22" rx="7" fill="#101c2e"/><text x="${(lx + labelW / 2).toFixed(1)}" y="${(ly + 15).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="600">${esc(lastLabel)}</text><line x1="${last.x.toFixed(1)}" y1="${(ly + 22).toFixed(1)}" x2="${last.x.toFixed(1)}" y2="${(last.y - 5).toFixed(1)}" stroke="#101c2e" stroke-width="1" stroke-dasharray="2 3" opacity="0.45"/></g>`;
  return `<svg class="dfw-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.ariaLabel || '趋势图')}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${esc(color)}" stop-opacity="0.18"/><stop offset="1" stop-color="${esc(color)}" stop-opacity="0.01"/></linearGradient></defs>
    ${cfg.title ? `<text x="${m.l}" y="16" class="dfw-chart-title">${esc(cfg.title)}</text>` : ''}
    ${grid}${xAxis}${thresholdLine}
    <path d="${area}" fill="url(#${gid})"/>
    <path d="${line}" fill="none" stroke="${esc(color)}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}${lastBadge}
  </svg>`;
}

function forceChart(task, height = 236) {
  const pts = (task.job?.ionicSteps || []).map((s) => ({ x: Number(s.step), y: Number(s.maxF) }));
  const target = targetForceOf(task);
  const info = predictionInfo(task);
  return chartSvg(pts, {
    logY: true,
    threshold: target,
    thresholdLabel: target ? `gate ${target} eV/Å` : '',
    color: '#2563eb',
    height,
    ariaLabel: `${task.job?.name || task.id} 力收敛趋势`,
    lastFormat: (v) => `${fmtForce(v)} eV/Å`,
    tipFormat: (p) => `离子步 ${p.x} · maxF ${fmtForce(p.y)} eV/Å`,
    empty: info.key === 'static_scf' ? '静态 SCF 不产出力收敛序列' : '离子步数据尚未写入 OUTCAR',
  });
}

function energyChart(task, height = 236) {
  const pts = (task.job?.ionicSteps || []).map((s) => ({ x: Number(s.step), y: Number(s.e0) }));
  return chartSvg(pts, {
    color: '#0f766e',
    height,
    ariaLabel: `${task.job?.name || task.id} 总能趋势`,
    lastFormat: (v) => `${fmtNumberFixed(v, 4)} eV`,
    tipFormat: (p) => `离子步 ${p.x} · E0 ${fmtEnergy(p.y)} eV`,
    empty: '暂无可绘制的总能序列',
  });
}

function fmtNumberFixed(value, digits = 4) {
  const n = Number(value);
  return Number.isFinite(n) ? n.toFixed(digits) : '—';
}

function scfEnergyChart(task, height = 236) {
  const pts = (task.job?.scfSteps || []).map((s) => ({ x: Number(s.iter), y: Number(s.e) }));
  return chartSvg(pts, {
    color: '#7c3aed',
    height,
    ariaLabel: `${task.job?.name || task.id} SCF 总能趋势`,
    lastFormat: (v) => `${fmtNumberFixed(v, 4)} eV`,
    tipFormat: (p) => `电子步 ${p.x} · E ${fmtEnergy(p.y)} eV`,
    empty: '暂无 SCF 序列',
  });
}

function scfResidualChart(task, height = 236) {
  const pts = (task.job?.scfSteps || [])
    .map((s) => ({ x: Number(s.iter), y: Math.abs(Number(s.dE !== undefined ? s.dE : s.de)) }))
    .filter((p) => Number.isFinite(p.y) && p.y > 0);
  const ediff = Number(task.job?.incar?.ediff);
  return chartSvg(pts, {
    logY: true,
    threshold: Number.isFinite(ediff) && ediff > 0 ? ediff : undefined,
    thresholdLabel: Number.isFinite(ediff) && ediff > 0 ? `EDIFF ${fmtSci(ediff)}` : '',
    color: '#c2410c',
    height,
    ariaLabel: `${task.job?.name || task.id} SCF 残差`,
    lastFormat: (v) => `|ΔE| ${fmtSci(v)}`,
    tipFormat: (p) => `电子步 ${p.x} · |ΔE| ${fmtSci(p.y)}`,
    empty: '暂无 SCF 残差序列',
  });
}

function usageDonut(usage, tasks, projects) {
  const total = Number(usage.quotaCap || 300) || 300;
  const used = Number(usage.cpusUsed || 0);
  const colorMap = new Map((projects || []).map((p) => [p.id, safeColor(p.color)]));
  const segs = (tasks || []).filter((t) => t.lifecycle?.status === 'running' && Number(t.job?.cores) > 0);
  const R = 78;
  const C = 2 * Math.PI * R;
  let offset = 0;
  let circles = '';
  for (const t of segs) {
    const ratio = Math.max(0, Number(t.job.cores) / total);
    const len = Math.max(0, ratio * C - 3);
    const color = colorMap.get(t.projectId) || '#0f766e';
    circles += `<circle cx="100" cy="100" r="${R}" fill="none" stroke="${esc(color)}" stroke-width="16" stroke-linecap="butt" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 100 100)" class="dfw-donut-seg"><title>${esc(t.job.name)} · ${t.job.cores} c</title></circle>`;
    offset += ratio * C;
  }
  return `<div class="dfw-donut-wrap">
    <svg class="dfw-donut" viewBox="0 0 200 200" role="img" aria-label="核配额使用 ${used} / ${total}">
      <circle cx="100" cy="100" r="${R}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="16"/>
      <circle cx="100" cy="100" r="62" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="1 5"/>
      ${circles}
      <circle cx="100" cy="100" r="91" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="1"/>
    </svg>
    <div class="dfw-donut-center"><strong>${esc(used)}<span> / ${esc(total)}</span></strong><small>核配额已分配</small></div>
  </div>`;
}

/* ----------------------------------------------------------------- markdown */

function miniMarkdown(text) {
  const raw = String(text == null ? '' : text).replace(/\r\n/g, '\n');
  if (!raw.trim()) return '';
  const blocks = raw.split(/```/);
  let html = '';
  blocks.forEach((chunk, index) => {
    if (index % 2 === 1) {
      const m = chunk.match(/^([\w+-]*)\n([\s\S]*)$/);
      const lang = m ? m[1] : '';
      const body = m ? m[2] : chunk;
      html += `<pre class="dfw-md-pre"><code>${esc(body.replace(/\n$/, ''))}</code></pre>`;
      return;
    }
    const lines = chunk.split('\n');
    let list = '';
    let para = [];
    const flushPara = () => {
      if (para.length) { html += `<p>${inlineMd(para.join(' '))}</p>`; para = []; }
    };
    const flushList = () => {
      if (list) { html += `<ul>${list}</ul>`; list = ''; }
    };
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) { flushPara(); flushList(); continue; }
      const heading = trimmed.match(/^(#{1,4})\s+(.*)$/);
      if (heading) {
        flushPara(); flushList();
        const lvl = Math.min(4, heading[1].length) + 2;
        html += `<h${lvl}>${inlineMd(heading[2])}</h${lvl}>`;
        continue;
      }
      const bullet = trimmed.match(/^[-*•]\s+(.*)$/);
      if (bullet) { flushPara(); list += `<li>${inlineMd(bullet[1])}</li>`; continue; }
      const ordered = trimmed.match(/^\d+[.)]\s+(.*)$/);
      if (ordered) { flushPara(); list += `<li>${inlineMd(ordered[1])}</li>`; continue; }
      if (/^>/.test(trimmed)) { flushPara(); flushList(); html += `<blockquote>${inlineMd(trimmed.replace(/^>\s?/, ''))}</blockquote>`; continue; }
      flushList();
      para.push(trimmed);
    }
    flushPara(); flushList();
  });
  return html;
}

function inlineMd(text) {
  let out = esc(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[\s(])\*([^*\n]+)\*(?=$|[\s).,;!?，。；！？])/g, '$1<em>$2</em>');
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
  return out;
}

/* --------------------------------------------------------------- UI helpers */

function badge(text, tone = 'gray', extra = '') {
  return `<span class="dfw-badge dfw-tone-${esc(tone)} ${extra}">${esc(text)}</span>`;
}

function dotBadge(text, tone = 'gray') {
  return `<span class="dfw-dotbadge dfw-tone-${esc(tone)}"><i></i>${esc(text)}</span>`;
}

function projectChip(project, extra = '') {
  if (!project) return '';
  const color = safeColor(project.color);
  return `<span class="dfw-project-chip ${extra}" style="--pc:${color};--pc-soft:${hexToRgba(color, 0.11)}"><i></i>${esc(project.shortName || project.name || '未分组')}</span>`;
}

function confidenceBadge(confidence) {
  if (!confidence) return '';
  return `<span class="dfw-conf dfw-tone-${CONF_TONE[confidence] || 'gray'}"><i></i>${esc(CONF_LABEL[confidence] || confidence)}</span>`;
}

function emptyState({ icon = 'inbox', title, text, actions = '', extraClass = '' }) {
  return `<div class="dfw-empty ${extraClass}">
    <div class="dfw-empty-icon">${ic(icon, '', 26)}</div>
    <h3>${esc(title)}</h3>
    <p>${esc(text)}</p>
    ${actions ? `<div class="dfw-empty-actions">${actions}</div>` : ''}
  </div>`;
}

function pageHead({ eyebrow, title, sub, actions = '' }) {
  return `<div class="dfw-pagehead">
    <div><div class="dfw-eyebrow">${esc(eyebrow)}</div><h1>${title}</h1><p class="dfw-pagesub">${sub}</p></div>
    ${actions ? `<div class="dfw-pagehead-actions">${actions}</div>` : ''}
  </div>`;
}

function fieldLabel(text, hint = '') {
  return `<div class="dfw-fieldlabel"><span>${esc(text)}</span>${hint ? `<em>${esc(hint)}</em>` : ''}</div>`;
}

function selectHtml(name, options, value, attrs = '') {
  return `<select class="dfw-input dfw-select" name="${esc(name)}" ${attrs}>${options.map((o) => `<option value="${esc(o.value)}"${String(o.value) === String(value) ? ' selected' : ''}>${esc(o.label)}</option>`).join('')}</select>`;
}

function copyToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).catch(() => {}); return true; }
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (err) {}
    ta.remove();
    return true;
  } catch (err) { return false; }
}


/* =========================================================================
 * Overview — the daily run report
 * ========================================================================= */

function overviewTabs(task) {
  if ((task.analysis || {}).kind === 'static') {
    return [
      { key: 'scf_energy', label: 'SCF 总能', icon: 'activity' },
      { key: 'scf_residual', label: 'SCF 残差', icon: 'trendDown' },
    ];
  }
  return [
    { key: 'force', label: '力收敛', icon: 'activity' },
    { key: 'energy', label: '总能 E₀', icon: 'trendDown' },
  ];
}

function renderTaskChart(task, tab, height = 238) {
  if (tab === 'energy') return energyChart(task, height);
  if (tab === 'scf_energy') return scfEnergyChart(task, height);
  if (tab === 'scf_residual') return scfResidualChart(task, height);
  return forceChart(task, height);
}

function featuredTask(app) {
  const tasks = app.state.tasks || [];
  const chosen = tasks.find((t) => t.id === app.ui.overviewTaskId);
  if (chosen) return chosen;
  return (
    tasks.find((t) => t.lifecycle?.status === 'running' && t.prediction?.status === 'estimated' && t.prediction?.confidence !== 'low') ||
    tasks.find((t) => t.lifecycle?.status === 'running' && t.prediction?.status === 'estimated') ||
    tasks.find((t) => t.lifecycle?.status === 'running') ||
    tasks[0] ||
    null
  );
}

function releaseTimeLabel(release, now) {
  if (!release) return '';
  if (release.source === 'prediction') return '力收敛预测';
  if (release.source === 'walltime') return '作业时限';
  if (release.source === 'plan') return '队列计划';
  return '估算';
}

function releaseSourceClass(release) {
  if (release.source === 'prediction') return 'prediction';
  if (release.source === 'walltime') return 'walltime';
  return 'plan';
}

/* Homepage memo preview — three most relevant notes, shown in the top-right rail. */
function renderOverviewMemoPreview(app) {
  const memos = app.state.memos || [];
  const projects = app.state.projects || [];
  const doneCount = memos.filter((m) => m.done).length;
  const openCount = memos.length - doneCount;
  const sorted = [...memos].sort((a, b) => {
    if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1;
    const ta = dfwParseTime(a.updatedAt || a.createdAt);
    const tb = dfwParseTime(b.updatedAt || b.createdAt);
    return tb - ta;
  });
  const recent = sorted.slice(0, 3);
  const rows = recent.map((m) => {
    const done = Boolean(m.done);
    const p = projects.find((x) => x.id === m.projectId);
    const ts = dfwParseTime(m.updatedAt || m.createdAt);
    return `<article class="dfw-ov-memo ${done ? 'is-done' : ''}">
      <button type="button" class="dfw-ov-memo-check ${done ? 'is-checked' : ''}" data-action="memo-toggle" data-id="${esc(m.id)}" aria-pressed="${done}" aria-label="${done ? '标记为未完成' : '标记为已完成'}：${esc(m.title)}" title="${done ? '标记为未完成' : '标记为已完成'}">${done ? ic('check', '', 13) : ''}</button>
      <button type="button" class="dfw-ov-memo-main" data-action="memo-detail-open" data-id="${esc(m.id)}" aria-label="打开备忘：${esc(m.title || '未命名备忘')}">
        <span class="dfw-ov-memo-title">${esc(m.title || '未命名备忘')}</span>
        ${m.body ? `<span class="dfw-ov-memo-excerpt">${esc(shortText(String(m.body).replace(/\s+/g, ' ').trim(), 76))}</span>` : ''}
        <span class="dfw-ov-memo-meta"><span class="dfw-ov-memo-proj">${p ? `<i style="background:${safeColor(p.color)}"></i>${esc(p.shortName || p.name)}` : '<i class="is-none"></i>未归属项目'}</span><span class="dfw-ov-memo-time">${ic('clock', '', 11)} ${done && m.doneAt ? `完成于 ${esc(fmtRelative(dfwParseTime(m.doneAt), app.now))}` : `${esc(fmtRelative(ts, app.now))}更新`}</span></span>
      </button>
    </article>`;
  }).join('');
  const body = recent.length
    ? `<div class="dfw-ov-memo-list">${rows}</div>`
    : `<div class="dfw-ov-memo-empty"><span class="dfw-ov-memo-empty-icon">${ic('note', '', 19)}</span><div><strong>还没有备忘</strong><span>把下一步要做的小事记在这里，它会留在首页右上角。</span></div></div>`;
  return `<section class="dfw-card dfw-ov-memo-card" aria-label="备忘预览">
    <div class="dfw-ov-memo-head">
      <div><div class="dfw-card-eyebrow">${ic('note', '', 14)} MEMO PAD</div><h2>备忘预览 <span class="dfw-ov-memo-count">${openCount ? `${openCount} 条待完成` : memos.length ? '全部完成' : '尚未记录'}</span></h2></div>
      <button type="button" class="dfw-ov-memo-add" data-action="memo-new" title="新建一条备忘">${ic('plus', '', 14)} 记一条</button>
    </div>
    ${body}
    <div class="dfw-ov-memo-foot"><span>${memos.length ? `${doneCount} 条已完成 · ${openCount} 条待完成` : '写小一点，记久一点'}</span><button type="button" class="dfw-textlink dfw-textlink-sm" data-action="nav" data-view="memos">全部备忘 ${ic('arrowRight', '', 13)}</button></div>
  </section>`;
}

function renderRiskRow(risk) {
  return `<button type="button" class="dfw-risk-row" data-action="task-open" data-id="${esc(risk.taskId)}" aria-label="查看任务 #${esc(risk.taskId)} ${esc(risk.name)} 的详情" title="查看任务 #${esc(risk.taskId)} 的详情">
    <span class="dfw-risk-icon dfw-tone-${risk.severity}">${ic(risk.icon, '', 17)}</span>
    <span class="dfw-risk-copy">
      <span class="dfw-risk-title">${esc(risk.title)}</span>
      <span class="dfw-risk-job">${esc(risk.name)} <em>#${esc(risk.taskId)}</em></span>
      <span class="dfw-risk-text">${esc(risk.text)}</span>
    </span>
    <span class="dfw-risk-go">${ic('arrowRight', '', 15)}</span>
  </button>`;
}

function renderReleaseTrack(state, now) {
  const releases = state.server?.nextWindows?.releases || [];
  if (!releases.length) {
    return `<div class="dfw-release-empty">${ic('clock', '', 18)} 当前没有可估算的释放节点。新作业开始运行后，这里会自动出现时间线。</div>`;
  }
  return `<div class="dfw-release-track" role="list">${releases.map((r, i) => `
    <button type="button" class="dfw-release ${i === 0 ? 'is-next' : ''}" role="listitem" data-action="task-open" data-id="${esc(r.jobId)}" title="查看 ${esc(r.name)}">
      <div class="dfw-release-head"><span class="dfw-release-time">${esc(fmtWhen(r.atMs, now))}</span><span class="dfw-release-rel">${esc(fmtRelative(r.atMs, now))}</span></div>
      <div class="dfw-release-rail"><i class="dfw-release-node ${releaseSourceClass(r)}"></i><span></span></div>
      <div class="dfw-release-name">${esc(shortText(r.name, 24))}</div>
      <div class="dfw-release-meta"><span class="dfw-release-cores">${esc(r.cores)} c</span><span class="dfw-release-src ${releaseSourceClass(r)}">${esc(releaseTimeLabel(r))}</span></div>
      <div class="dfw-release-id">#${esc(r.jobId)}${r.confidence && r.source === 'prediction' ? ` · ${esc(CONF_LABEL[r.confidence] || r.confidence)}` : ''}</div>
    </button>`).join('')}</div>`;
}

function renderOverview(app) {
  const { state, now } = app;
  const tasks = (state.tasks || []).filter((t) => !t.archivedAt);
  const projects = state.projects || [];
  const running = tasks.filter((t) => t.lifecycle?.status === 'running');
  const usage = state.server?.usage || {};
  const usageForDonut = { quotaCap: usage.quotaCap || state.settings?.quotaCap || 280, cpusUsed: usage.cpusUsed ?? running.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0) };
  const usedCores = Number(usageForDonut.cpusUsed) || 0;
  const quota = Number(usageForDonut.quotaCap) || Number(state.settings?.quotaCap) || 280;
  const freeCores = Number.isFinite(Number(usage.freeCpus)) ? Number(usage.freeCpus) : Math.max(0, quota - usedCores);
  const nextWin = state.server?.nextWindow || state.server?.nextWindows?.primary || null;
  const releases = state.server?.nextWindows?.releases || [];
  const reliableRelease = releases.find((r) => r.source === 'prediction' && ['high', 'medium'].includes(r.confidence) && (!nextWin || r.jobId !== (nextWin.sourceJobIds || [])[0]));
  const conclusions = state.conclusions || [];
  const activeConclusions = conclusions.filter((c) => c.status !== 'archived');
  const archivedProjects = projects.filter((p) => p.status === 'archived');
  const risks = collectRisks({ ...state, tasks }, now);
  const runningProjects = new Set(running.map((t) => t.projectId));
  const featured = featuredTask(app);
  const tabs = featured ? overviewTabs(featured) : [];
  const activeTab = tabs.some((t) => t.key === app.ui.overviewChart) ? app.ui.overviewChart : (tabs[0]?.key || 'force');

  let headline;
  let heroSub;
  if (nextWin) {
    const cores = nextWin.cores || 28;
    headline = `${running.length} 个作业正在跑，下一个 <span class="dfw-hero-em">${cores} 核窗口</span> 约在 <em>${esc(fmtWhen(nextWin.whenMs, now))}</em>。`;
    if (nextWin.kind === 'plan') {
      heroSub = `队列计划「<strong>${esc(nextWin.planTitle || '未命名计划')}</strong>」随时可以投递；下一窗口由当前占用与作业预测共同估算。`;
    } else {
      const src = (nextWin.sourceJobNames || []).join(' / ') || (nextWin.sourceJobIds || []).join(' / ') || '释放估算';
      const conf = CONF_LABEL[nextWin.confidence] || '启发式估计';
      heroSub = `最早释放来自 <strong>${esc(src)}</strong>（${esc(conf)}，${esc(fmtRelative(nextWin.whenMs, now))}）。这只是投递排程参考，不替代 OUTCAR 的最终收敛判断。`;
      if (nextWin.confidence === 'low' && reliableRelease) {
        heroSub += ` 更稳的参考是 <strong>${esc(reliableRelease.name)}</strong> 在 ${esc(fmtWhen(reliableRelease.atMs, now))} 释放 ${esc(reliableRelease.cores)} 核（${esc(CONF_LABEL[reliableRelease.confidence] || reliableRelease.confidence)}）。`;
      }
    }
  } else if (running.length) {
    headline = `${running.length} 个作业正在跑，暂时还没有可靠的释放窗口。`;
    heroSub = '需要至少 3 个有效离子步才能给出趋势外推；也可以直接按 Slurm 时限安排投递。';
  } else {
    headline = '当前没有运行中的作业，下一项投递可以开始排程。';
    heroSub = '配额已空闲；先查看任务台账，或创建一条按项目组织的投递计划。';
  }

  const runningCoresByProject = new Map();
  running.forEach((t) => runningCoresByProject.set(t.projectId, (runningCoresByProject.get(t.projectId) || 0) + (Number(t.job?.cores) || 0)));
  const legend = projects.filter((p) => runningCoresByProject.get(p.id)).map((p) => `<span class="dfw-legend-item"><i style="background:${safeColor(p.color)}"></i><span>${esc(p.shortName || p.name)}</span><em>${runningCoresByProject.get(p.id)}c</em></span>`).join('');

  const kpiCards = [
    {
      key: 'jobs', icon: 'activity', label: '运行作业', value: running.length, unit: '个', foot: running.length ? `${runningProjects.size} 个项目 · ${running.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0)} 核占用` : '当前队列空闲', action: 'nav', target: 'tasks', tone: 'blue',
    },
    {
      key: 'quota', icon: 'sliders', label: '核配额', value: `${usedCores}`, unit: `/ ${quota} c`, foot: freeCores > 0 ? `空闲 ${freeCores} 核 · 可安排投递` : '已用满策略上限', action: 'nav', target: 'server', tone: freeCores > 0 ? 'teal' : 'amber',
    },
    {
      key: 'window', icon: 'rocket', label: '下一投递窗口', value: nextWin ? fmtWhen(nextWin.whenMs, now) : '—', unit: '', foot: nextWin ? `${nextWin.cores || 28} 核 · ${CONF_LABEL[nextWin.confidence] || nextWin.confidence || '估算'} · ${fmtRelative(nextWin.whenMs, now)}` : '等待释放数据', action: 'nav', target: 'queue', tone: 'teal',
    },
    {
      key: 'conclusions', icon: 'quote', label: '活跃结论', value: activeConclusions.length, unit: '条', foot: `归档 ${conclusions.length - activeConclusions.length} 条 · 项目归档 ${archivedProjects.length} 个`, action: 'nav', target: 'conclusions', tone: 'violet',
    },
  ];

  const memoPreviewHtml = renderOverviewMemoPreview(app);
  const kpiHtml = kpiCards.map((k) => `<button type="button" class="dfw-kpi dfw-kpi-${k.tone}" data-action="${k.action}" data-view="${k.target}">
    <span class="dfw-kpi-top"><span class="dfw-kpi-icon">${ic(k.icon, '', 18)}</span><span>${esc(k.label)}</span><span class="dfw-kpi-go">${ic('arrowUpRight', '', 15)}</span></span>
    <span class="dfw-kpi-value"><strong>${esc(k.value)}</strong>${k.unit ? `<span>${esc(k.unit)}</span>` : ''}</span>
    <span class="dfw-kpi-foot">${esc(k.foot)}</span>
  </button>`).join('');

  let chartBody = '';
  if (!featured) {
    chartBody = emptyState({ icon: 'activity', title: '还没有可观察的作业', text: '同步 HPC 的 Slurm 队列后，收敛趋势会出现在这里。', actions: `<button class="dfw-btn dfw-btn-primary" data-action="sync">${ic('refresh', '', 16)} 立即同步</button>` });
  } else {
    const info = predictionInfo(featured);
    const a = featured.analysis || {};
    const p = featured.prediction || {};
    const target = targetForceOf(featured);
    const isStatic = a.kind === 'static';
    const taskOptions = tasks.map((t) => ({ value: t.id, label: `${t.job?.name || t.id} · #${t.id}` }));
    const stats = isStatic
      ? `<span><em>最后 |ΔE|</em><strong>${esc(fmtSci((featured.job?.scfSteps || []).slice(-1)[0]?.dE ?? (featured.job?.scfSteps || []).slice(-1)[0]?.de))}</strong></span><span><em>EDIFF</em><strong>${esc(fmtSci(featured.job?.incar?.ediff))}</strong></span><span><em>SCF 步数</em><strong>${esc(a.scfSteps || 0)}${a.scfStepLimit ? ` / ${esc(a.scfStepLimit)}` : ''}</strong></span>`
      : `<span><em>当前 maxF</em><strong>${esc(fmtForce(a.maxF))} <i>eV/Å</i></strong></span><span><em>目标 gate</em><strong>${target ? esc(target) : '—'} <i>eV/Å</i></strong></span><span><em>离子步</em><strong>${esc(a.ionicSteps || 0)}</strong></span><span><em>单步耗时</em><strong>${p.secondsPerStep ? esc(fmtDuration(p.secondsPerStep)) : '—'}</strong></span>`;
    let note = '';
    if (info.key === 'estimated') {
      note = `<span class="dfw-note-mark dfw-tone-blue">${ic('sparkles', '', 14)} 启发式预测</span> 预计还需 <strong>${esc(p.stepsRemaining)}</strong> 步、约 <strong>${esc(fmtRemaining(p.remainingSeconds))}</strong>，置信${esc((CONF_LABEL[p.confidence] || '中').replace('置信', ''))}；趋势来自最近 ${esc(p.usedPoints)} 步 log(maxF) 线性拟合（R² ${esc(fmtNum(p.r2, 2))}）。`;
    } else if (info.key === 'not_decreasing') {
      note = `<span class="dfw-note-mark dfw-tone-red">${ic('alert', '', 14)} 暂不外推</span> 最近力序列未稳定下降，线性 ETA 已暂停；请结合下面这张图判断是反弹还是平台。`;
    } else if (info.key === 'static_scf') {
      note = `<span class="dfw-note-mark dfw-tone-teal">${ic('info', '', 14)} 静态 SCF</span> 当前已走 <strong>${esc(a.scfSteps || 0)}</strong> 个电子步${p.note ? `，${esc(p.note)}` : '。静态计算没有离子力收敛指标，也不做 ETA 外推。'}`;
    } else {
      note = esc(p.note || info.note || '当前阶段的趋势说明尚不完整。');
    }
    chartBody = `<div class="dfw-chart-head">
      <div><div class="dfw-card-eyebrow">${ic('activity', '', 14)} CONVERGENCE TRACE</div><h2>收敛进程 <span class="dfw-title-dot">·</span> ${esc(featured.job?.name || featured.id)}</h2></div>
      <div class="dfw-chart-tools">
        <label class="dfw-inline-select"><span>观察作业</span>${selectHtml('overviewTask', taskOptions, featured.id, 'data-change="overview-task" aria-label="选择要观察的作业"')}</label>
      </div>
    </div>
    <div class="dfw-chart-pills">
      <div class="dfw-chart-tabs" role="tablist">${tabs.map((t) => `<button type="button" role="tab" aria-selected="${t.key === activeTab}" class="dfw-chart-tab ${t.key === activeTab ? 'is-active' : ''}" data-action="overview-chart" data-value="${t.key}">${ic(t.icon, '', 14)} ${esc(t.label)}</button>`).join('')}</div>
      <div class="dfw-chart-status"><span class="dfw-run-dot"></span>${esc(phaseInfo(featured, now).label)} · #${esc(featured.id)}</div>
    </div>
    <div class="dfw-chart-stage ${activeTab === 'force' || activeTab === 'scf_residual' ? 'is-log' : ''}">${renderTaskChart(featured, activeTab, 238)}</div>
    <div class="dfw-chart-stats">${stats}</div>
    <div class="dfw-chart-note">${note}</div>`;
  }

  return `<div class="dfw-view dfw-view-overview">
    <section class="dfw-hero">
      <div class="dfw-hero-gridlines" aria-hidden="true"></div>
      <div class="dfw-hero-main">
        <div class="dfw-hero-top"><span class="dfw-live"><i></i> LIVE RUN REPORT</span><span class="dfw-hero-date">${esc(fmtDateLabel(now))}</span></div>
        <h1>${headline}</h1>
        <p class="dfw-hero-sub">${heroSub}</p>
        <div class="dfw-hero-actions">
          <button type="button" class="dfw-hero-btn" data-action="nav" data-view="queue">${ic('rocket', '', 16)} 查看投递队列 ${ic('arrowRight', '', 15)}</button>
          <button type="button" class="dfw-hero-ghost" data-action="agent-open" data-prompt="请基于当前 DFT 工作台快照，用三句话总结：1）最需要关注的作业；2）下一投递窗口；3）现在最值得做的一件事。">${ic('sparkles', '', 16)} 让 Agent 解读</button>
        </div>
        <div class="dfw-hero-foot"><span class="dfw-sync-state"><i class="${app.syncing ? 'is-spinning' : ''}"></i>${app.syncing ? '正在同步队列与 OUTCAR…' : `最近同步 ${esc(state.server?.lastSyncAt ? fmtWhen(Date.parse(state.server.lastSyncAt) || state.server.lastSyncAt, now) : '—')}`}</span><span class="dfw-hero-sep"></span><span>HPC · 当前账号</span><span class="dfw-hero-sep"></span><span>配额策略 ${esc(quota)} c</span></div>
      </div>
      <div class="dfw-hero-side">
        ${usageDonut(usageForDonut, running, projects)}
        <div class="dfw-donut-legend">${legend || '<span class="dfw-muted">暂无运行项目</span>'}</div>
        <div class="dfw-hero-sidefoot">${ic('shield', '', 13)} Slurm 实时占用 · 只读同步</div>
      </div>
    </section>

    <section class="dfw-kpis" aria-label="关键指标">${kpiHtml}</section>

    <div class="dfw-ov-grid">
      <div class="dfw-ov-maincol">
        <section class="dfw-card dfw-chart-card">${chartBody}</section>
        <section class="dfw-card dfw-timeline-card">
          <div class="dfw-timeline-head">
            <div><div class="dfw-card-eyebrow">${ic('clock', '', 14)} RELEASE HORIZON</div><h2>释放时间线</h2><p>按最早可释放时间排序；预测会随新的离子步更新。</p></div>
            <div class="dfw-legend"><span><i class="prediction"></i>力收敛预测</span><span><i class="walltime"></i>作业时限</span></div>
          </div>
          ${renderReleaseTrack({ ...state, tasks }, now)}
        </section>
      </div>
      <div class="dfw-ov-rail">
        ${memoPreviewHtml}
        <aside class="dfw-card dfw-attn-card">
          <div class="dfw-attn-head"><div><div class="dfw-card-eyebrow">${ic('target', '', 14)} WATCH LIST</div><h2>需要关注</h2></div>${risks.length ? `<span class="dfw-count-pill dfw-tone-${risks.some((r) => r.severity === 'high') ? 'red' : 'amber'}">${risks.length} 项</span>` : badge('平稳', 'green')}</div>
          <p class="dfw-attn-sub">按风险优先级整理，点击箭头直达对应任务详情；不替代对 OUTCAR 与电子步收敛的最终判断。</p>
          <div class="dfw-risk-list">${risks.length ? risks.slice(0, 6).map(renderRiskRow).join('') : `<div class="dfw-attn-empty">${ic('shield', '', 22)}<strong>目前没有需要特别盯防的作业</strong><span>预测仅是基于已观测步数的启发式估算，请保持关注。</span></div>`}</div>
          <button type="button" class="dfw-textlink" data-action="nav" data-view="tasks">查看全部任务 ${ic('arrowRight', '', 14)}</button>
        </aside>
      </div>
    </div>
  </div>`;
}


/* =========================================================================
 * Tasks — ledger, quick compare selection, detail & compare overlay
 * ========================================================================= */

function ensureTaskUi(app) {
  if (!app.ui.tasks) {
    app.ui.tasks = { filter: 'all', project: 'all', query: '', sort: 'eta', selected: [], detailId: null, compareOpen: false };
  }
  if (!Array.isArray(app.ui.tasks.selected)) app.ui.tasks.selected = [];
  return app.ui.tasks;
}

/* Task archive helpers. Mirrors the domain predicate (`task.archivedAt`):
 * archived tasks stay inspectable but leave the active ledger, the compare
 * selection and risk / running statistics. Only stopped jobs may be archived. */
function taskArchived(task) {
  return Boolean(task && task.archivedAt);
}

function taskArchiveEligible(task) {
  const status = task?.lifecycle?.status;
  return status === 'ended' || status === 'missing';
}

function taskArchivedAtMs(task) {
  const t = Date.parse(task?.archivedAt || '');
  return Number.isFinite(t) ? t : 0;
}

function taskSearchBlob(task, project) {
  return [
    task.id, task.job?.name, task.job?.wave, task.job?.stage, task.job?.topic, task.topic,
    task.job?.projectDir, project?.name, project?.shortName, task.archiveNote, ...(task.tags || []),
  ].filter(Boolean).join(' ').toLowerCase();
}

function sortTasksForLedger(tasks, mode = 'eta') {
  const rank = (t) => (t.lifecycle?.status === 'running' ? 0 : t.lifecycle?.status === 'pending' ? 1 : 2);
  return [...tasks].sort((a, b) => {
    const d = rank(a) - rank(b);
    if (d) return d;
    if (mode === 'name') return String(a.job?.name || a.id).localeCompare(String(b.job?.name || b.id));
    if (mode === 'force') return (Number(b.analysis?.maxF) || -1) - (Number(a.analysis?.maxF) || -1);
    const ea = Number(a.prediction?.status === 'estimated' ? a.prediction?.etaMs : NaN);
    const eb = Number(b.prediction?.status === 'estimated' ? b.prediction?.etaMs : NaN);
    const fa = Number.isFinite(ea) ? ea : Infinity;
    const fb = Number.isFinite(eb) ? eb : Infinity;
    if (fa !== fb) return fa - fb;
    return String(b.id).localeCompare(String(a.id));
  });
}

function progressCell(task, now) {
  const a = task.analysis || {};
  const p = task.prediction || {};
  if (a.kind === 'static') {
    const lim = Number(a.scfStepLimit || task.job?.incar?.nelm || 0);
    const steps = Number(a.scfSteps || 0);
    const pct = lim ? Math.min(100, Math.round((steps / lim) * 100)) : 0;
    return `<div class="dfw-mini-progress"><div class="dfw-mini-progress-top"><span>SCF <strong>${esc(steps)}</strong>${lim ? ` / ${esc(lim)}` : ''}</span><em>${lim ? `${pct}%` : '—'}</em></div><div class="dfw-mini-bar"><i style="width:${pct}%"></i></div><span class="dfw-mini-progress-note">${a.scfConverged ? '电子步已收敛' : '电子步迭代中'} · 静态任务</span></div>`;
  }
  const target = targetForceOf(task);
  const maxF = Number(a.maxF);
  let pct = 0;
  let label = '—';
  if (target && Number.isFinite(maxF) && maxF > 0) {
    pct = Math.min(100, Math.max(0, (target / maxF) * 100));
    label = maxF <= target ? '已达阈值' : `距 gate ${(maxF / target).toFixed(1)}×`;
  }
  return `<div class="dfw-mini-progress"><div class="dfw-mini-progress-top"><span>maxF <strong>${esc(fmtForce(maxF))}</strong></span><em>${target ? `目标 ${esc(target)}` : '无 gate'}</em></div><div class="dfw-mini-bar ${maxF <= target ? 'is-reached' : ''}"><i style="width:${pct.toFixed(1)}%"></i></div><span class="dfw-mini-progress-note">${esc(label)} · 离子步 ${esc(a.ionicSteps || 0)}</span></div>`;
}

function taskPredictionCell(task, now) {
  const info = predictionInfo(task);
  const p = task.prediction || {};
  if (info.key === 'estimated') {
    return `<div class="dfw-eta-cell"><span class="dfw-eta-time">${esc(fmtWhen(info.etaMs, now))}</span><span class="dfw-eta-sub">${esc(fmtRemaining(info.remaining))} 后 · ${esc(CONF_LABEL[p.confidence] || '中置信')}</span></div>`;
  }
  if (info.key === 'static_scf') {
    return `<div class="dfw-eta-cell"><span class="dfw-eta-time dfw-eta-time-sm">${esc(info.detail || '静态 SCF')}</span><span class="dfw-eta-sub">不外推离子 ETA</span></div>`;
  }
  return `<div class="dfw-eta-cell"><span class="dfw-eta-time dfw-eta-time-sm dfw-tone-text-${esc(info.tone)}">${esc(predictLabelShort(info))}</span><span class="dfw-eta-sub">${esc(info.note || '等待更多观测步')}</span></div>`;
}

function renderTaskRow(task, app, selectedSet) {
  const { state, now } = app;
  const project = taskProject(state, task);
  const life = lifecycleMeta(task);
  const info = predictionInfo(task);
  const archived = taskArchived(task);
  const eligible = taskArchiveEligible(task);
  const selected = !archived && selectedSet.has(task.id);
  const tags = (task.tags || []).slice(0, 2).map((t) => `<span class="dfw-hashtag">#${esc(t)}</span>`).join('');
  const stage = task.job?.stage || task.topic || task.job?.topic || '';
  const archiveNote = archived && task.archiveNote ? `<span class="dfw-task-archnote" title="归档备注">${ic('note', '', 12)} ${esc(task.archiveNote)}</span>` : '';
  const rowAction = archived
    ? `<button type="button" class="dfw-row-act dfw-row-restore" data-action="task-restore" data-id="${esc(task.id)}" title="恢复任务到进行中列表" aria-label="恢复任务 ${esc(task.job?.name || task.id)}">${ic('restore', '', 14)}</button>`
    : eligible
      ? `<button type="button" class="dfw-row-act dfw-row-archive" data-action="task-archive" data-id="${esc(task.id)}" title="归档这个已结束的任务" aria-label="归档任务 ${esc(task.job?.name || task.id)}">${ic('archive', '', 14)}</button>`
      : '';
  return `<div class="dfw-task-row ${selected ? 'is-selected' : ''} ${archived ? 'is-archived' : ''} ${task.lifecycle?.status === 'running' ? 'is-running' : 'is-muted'}" data-task-id="${esc(task.id)}" data-archived="${archived ? '1' : '0'}">
    ${archived
      ? `<span class="dfw-check dfw-check-archived" aria-label="已归档任务不参与对比" title="已归档任务不参与对比">${ic('archive', '', 14)}</span>`
      : `<button type="button" class="dfw-check ${selected ? 'is-checked' : ''}" data-action="task-select" data-id="${esc(task.id)}" aria-pressed="${selected}" aria-label="${selected ? '将任务移出对比台' : '将任务加入对比台'} ${esc(task.job?.name || task.id)}" title="${selected ? '移出对比台' : '加入对比台'}">${selected ? ic('check', '', 15) : ''}</button>`}
    <button type="button" class="dfw-task-main" data-action="${archived ? 'task-open' : 'task-select'}" data-id="${esc(task.id)}" title="${archived ? '查看归档任务详情' : `${selected ? '移出对比台' : '加入对比台'}；右侧箭头查看详情`}">
      <span class="dfw-task-title-line"><span class="dfw-task-name">${esc(task.job?.name || task.id)}</span><span class="dfw-task-id">#${esc(task.id)}</span>${archived ? `<span class="dfw-arch-pill">${ic('archive', '', 11)} 已归档</span>` : ''}</span>
      <span class="dfw-task-subline">${projectChip(project)}${stage ? `<span class="dfw-task-stage">${esc(stage)}</span>` : ''}${tags}${archiveNote}</span>
    </button>
    <div class="dfw-task-status"><span class="dfw-dotbadge dfw-tone-${esc(life.tone)}"><i></i>${esc(life.label)}</span><span class="dfw-task-pred"><i class="dfw-pred-dot dfw-tone-bg-${esc(info.tone)}"></i>${esc(info.label)}${info.key === 'estimated' && task.prediction?.confidence ? ` · ${esc(CONF_LABEL[task.prediction.confidence] || '')}` : ''}</span></div>
    <div class="dfw-task-progress">${progressCell(task, now)}</div>
    <div class="dfw-task-eta">${taskPredictionCell(task, now)}</div>
    <div class="dfw-row-actions">${rowAction}<button type="button" class="dfw-row-open" data-action="task-open" data-id="${esc(task.id)}" aria-label="查看 ${esc(task.job?.name || task.id)} 详情">${ic('arrowRight', '', 16)}</button></div>
  </div>`;
}

function compareBarHtml(app, selectedTasks) {
  if (!selectedTasks.length) return '';
  const { state, now } = app;
  const chips = selectedTasks.map((t) => {
    const p = taskProject(state, t);
    return `<span class="dfw-selected-chip" style="--pc:${safeColor(p?.color)}">${projectChip(p)}<em>${esc(t.job?.name || t.id)}</em><button type="button" data-action="task-select" data-id="${esc(t.id)}" aria-label="移出对比">${ic('close', '', 13)}</button></span>`;
  }).join('');
  return `<div class="dfw-comparebar">
    <div class="dfw-comparebar-left"><span class="dfw-comparebar-icon">${ic('layers', '', 17)}</span><span class="dfw-comparebar-count">对比台已选 <strong>${selectedTasks.length}</strong> 项</span><div class="dfw-comparebar-chips">${chips}</div></div>
    <div class="dfw-comparebar-right"><button type="button" class="dfw-btn dfw-btn-quiet dfw-btn-sm" data-action="task-clear-selection">清空</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="task-compare-open">${ic('layers', '', 15)} 打开对比台 ${ic('arrowRight', '', 14)}</button></div>
  </div>`;
}

function renderTasksView(app) {
  const tu = ensureTaskUi(app);
  const { state, now } = app;
  const tasks = state.tasks || [];
  const projects = state.projects || [];
  const riskSet = new Set(collectRisks(state, now).map((r) => r.taskId));
  const selectedSet = new Set(tu.selected);
  const selectedTasks = tu.selected.map((id) => tasks.find((t) => t.id === id)).filter((t) => t && !taskArchived(t));
  const activeTasks = tasks.filter((t) => !taskArchived(t));
  const archivedCount = tasks.length - activeTasks.length;
  const counts = {
    all: activeTasks.length,
    running: activeTasks.filter((t) => t.lifecycle?.status === 'running').length,
    attention: activeTasks.filter((t) => riskSet.has(t.id)).length,
    ended: activeTasks.filter((t) => ['ended', 'missing'].includes(t.lifecycle?.status)).length,
    archived: archivedCount,
  };
  const filterTabs = [
    { key: 'all', label: '全部', count: counts.all },
    { key: 'running', label: '运行中', count: counts.running },
    { key: 'attention', label: '需关注', count: counts.attention },
    { key: 'ended', label: '已结束', count: counts.ended },
    { key: 'archived', label: '已归档', count: counts.archived },
  ];
  const projectOptions = [{ value: 'all', label: `全部项目（${projects.length}）` }, ...projects.map((p) => ({ value: p.id, label: p.name || p.shortName || p.id }))];
  const query = String(tu.query || '').trim().toLowerCase();
  let filtered = tasks.filter((t) => {
    const archived = taskArchived(t);
    if (tu.filter === 'archived') {
      if (!archived) return false;
    } else {
      if (archived) return false;
      if (tu.filter === 'running' && t.lifecycle?.status !== 'running') return false;
      if (tu.filter === 'ended' && !['ended', 'missing'].includes(t.lifecycle?.status)) return false;
      if (tu.filter === 'attention' && !riskSet.has(t.id)) return false;
    }
    if (tu.project && tu.project !== 'all' && t.projectId !== tu.project) return false;
    if (query && !taskSearchBlob(t, taskProject(state, t)).includes(query)) return false;
    return true;
  });
  const sortMode = tu.sort || 'eta';
  filtered = sortTasksForLedger(filtered, sortMode);
  const running = activeTasks.filter((t) => t.lifecycle?.status === 'running');
  const totalCores = running.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
  const filterActive = tu.filter !== 'all' || tu.project !== 'all' || !!query;

  let listHtml;
  if (!tasks.length) {
    listHtml = emptyState({ icon: 'inbox', title: '还没有实时作业', text: '连接 HPC 并同步一次，Slurm 队列与 OUTCAR 统计就会出现在这里。', actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="sync">${ic('refresh', '', 15)} 立即同步 HPC</button>` });
  } else if (!filtered.length) {
    listHtml = emptyState({ icon: 'search', title: '没有符合条件的任务', text: '换个关键词，或清除筛选查看全部作业。', actions: `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="task-filter-reset">清除筛选</button>` });
  } else {
    listHtml = `<div class="dfw-task-table">
      <div class="dfw-task-thead" aria-hidden="true"><span>对比</span><span>任务 / 项目 / 阶段</span><span>状态</span><span>收敛进度</span><span>预计释放 / 预测</span><span></span></div>
      <div class="dfw-task-tbody">${filtered.map((t) => renderTaskRow(t, app, selectedSet)).join('')}</div>
    </div>`;
  }

  const detailTask = tu.detailId ? tasks.find((t) => t.id === tu.detailId) : null;
  return `<div class="dfw-view dfw-view-tasks">
    ${pageHead({
      eyebrow: 'TASKS / LEDGER',
      title: '任务台账',
      sub: `${running.length} 个运行中 · 共占用 ${totalCores} 核 · ${projects.length} 个项目。点左侧方框快速加入 / 退出对比；点任务行进入详情，查看力收敛与能量收敛。`,
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="server">${ic('server', '', 15)} 查看 HPC 占用</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm ${app.syncing ? 'is-loading' : ''}" data-action="sync" ${app.syncing ? 'disabled' : ''}>${ic('refresh', '', 15)} ${app.syncing ? '同步中…' : '同步队列'}</button>`,
    })}
    ${compareBarHtml(app, selectedTasks)}
    <div class="dfw-card dfw-task-card">
      <div class="dfw-task-toolbar">
        <div class="dfw-segment" role="tablist" aria-label="任务筛选">${filterTabs.map((t) => `<button type="button" role="tab" aria-selected="${tu.filter === t.key}" class="dfw-segment-btn ${tu.filter === t.key ? 'is-active' : ''}" data-action="task-filter" data-value="${t.key}">${esc(t.label)}<span>${esc(t.count)}</span></button>`).join('')}</div>
        <div class="dfw-task-toolbar-right">
    <label class="dfw-searchbox">${ic('search', '', 15)}<input type="search" placeholder="搜索任务、阶段或标签…" value="${esc(tu.query || '')}" data-input="task-search" data-ui="task-search" aria-label="搜索任务" autocomplete="off" spellcheck="false" /></label>
          ${selectHtml('taskProject', projectOptions, tu.project || 'all', 'data-change="task-project" aria-label="按项目筛选"')}
          <button type="button" class="dfw-iconbtn dfw-iconbtn-bordered" data-action="task-sort-toggle" title="切换排序：预计释放时间 → 任务名称 → 当前 maxF">${ic('sort', '', 15)}</button>
        </div>
      </div>
      <div class="dfw-task-resultline"><span>显示 <strong>${filtered.length}</strong> / ${activeTasks.length} 条</span><span class="dfw-task-resultdot">·</span><span>${tu.filter === 'attention' ? '按风险等级整理' : tu.filter === 'archived' ? '已归档任务不计入运行统计与风险提醒' : sortMode === 'name' ? '运行中优先，再按任务名称 A→Z' : sortMode === 'force' ? '运行中优先，再按当前 maxF 从高到低' : '运行中优先，再按预计释放时间排序'}</span>${filterActive ? `<button type="button" class="dfw-textlink dfw-textlink-sm" data-action="task-filter-reset" title="清除项目、关键词与状态筛选">清除筛选</button>` : ''}<button type="button" class="dfw-textlink dfw-textlink-sm" data-action="metrics-help-open" title="查看指标计算说明">${ic('info', '', 13)} 指标如何计算</button></div>
      ${listHtml}
      <div class="dfw-task-footnote">${ic('shield', '', 13)} <span>运行状态与 OUTCAR 统计来自只读同步；ETA 为启发式趋势估计，不应替代作业结束后的完整收敛检查。点按任务行可查看原始指标与 INCAR 参数。</span></div>
    </div>
    ${tu.compareOpen ? renderCompareOverlay(app, selectedTasks) : ''}
    ${detailTask ? renderTaskDetailOverlay(app, detailTask) : ''}
  </div>`;
}

function detailCheckRow(ok, title, text, extra = '') {
  return `<div class="dfw-checkrow ${ok ? 'is-ok' : 'is-off'}"><span class="dfw-checkrow-icon">${ic(ok ? 'check' : 'minus', '', 14)}</span><span><strong>${esc(title)}</strong><em>${esc(text)}</em></span>${extra}</div>`;
}

function detailFact(label, value, mono = false) {
  return `<div class="dfw-fact"><dt>${esc(label)}</dt><dd class="${mono ? 'is-mono' : ''}">${value}</dd></div>`;
}

function renderTaskDetailOverlay(app, task) {
  const { state, now } = app;
  const tu = ensureTaskUi(app);
  const project = taskProject(state, task);
  const j = task.job || {};
  const a = task.analysis || {};
  const incar = j.incar || {};
  const life = lifecycleMeta(task);
  const info = predictionInfo(task);
  const isStatic = a.kind === 'static';
  const target = targetForceOf(task);
  const selected = tu.selected.includes(task.id);
  const p = task.prediction || {};
  const verdicts = predictionVerdicts(task);
  const tags = (task.tags || []).map((t) => `<span class="dfw-hashtag">#${esc(t)}</span>`).join('');
  const latestScf = (j.scfSteps || []).slice(-1)[0] || {};
  const energyLabel = isStatic ? 'SCF 总能量' : '总能 E₀';
  const primaryChart = isStatic ? scfEnergyChart(task, 268) : forceChart(task, 268);
  const secondaryChart = isStatic ? scfResidualChart(task, 268) : energyChart(task, 268);
  const targetText = isStatic ? '静态 SCF 不使用 EDIFFG 作为力阈值' : target ? `${target} eV/Å` : '未设置有效 EDIFFG';
  const forceValue = isStatic ? `${esc(a.scfSteps || 0)}${a.scfStepLimit ? ` / ${esc(a.scfStepLimit)}` : ''}` : esc(fmtForce(a.maxF));
  const heroStats = isStatic ? [
    { label: 'SCF 电子步', value: forceValue, sub: a.scfConverged ? '电子步已收敛' : '电子步进行中', tone: a.scfConverged ? 'green' : 'teal' },
    { label: '最后一步 |ΔE|', value: fmtSci(latestScf.dE ?? latestScf.de), sub: `EDIFF ${fmtSci(incar.ediff)}`, tone: 'ink' },
    { label: '最后总能 E', value: fmtSci(j.lastE ?? latestScf.e), sub: 'eV', tone: 'ink' },
    { label: '电子步上限', value: incar.nelm || a.scfStepLimit || '—', sub: 'NELM', tone: 'ink' },
  ] : [
    { label: '当前 maxF', value: fmtForce(a.maxF), sub: 'eV/Å · 仅自由原子', tone: target && a.maxF <= target ? 'green' : 'blue' },
    { label: '目标 gate', value: target || '—', sub: 'eV/Å · 来自 EDIFFG', tone: 'ink' },
    { label: '最新 E₀', value: a.lastE0 ?? '—', sub: 'eV · 最后离子步', tone: 'ink' },
    { label: '离子步 / 总步', value: `${a.ionicSteps ?? 0}${incar.nsw ? ` / ${incar.nsw}` : ''}`, sub: a.outcarConverged ? 'OUTCAR 已收敛' : 'OUTCAR 尚未标记收敛', tone: a.outcarConverged ? 'green' : 'ink' },
  ];

  let verdictCard = '';
  if (isStatic) {
    verdictCard = `<div class="dfw-verdict-list">
      ${detailCheckRow(!!a.scfConverged, '电子步 SCF 收敛', a.scfConverged ? '已看到 SCF 收敛标记（aborting loop because EDIFF is reached）' : '尚未看到 SCF 收敛标记；继续迭代中')}
      ${detailCheckRow(a.scfSteps >= 0, 'SCF 电子步进度', `${a.scfSteps || 0}${a.scfStepLimit ? ` / ${a.scfStepLimit}` : ''} 步${j.lastScfIter ? `，最后迭代 ${j.lastScfIter}` : ''}`)}
      ${detailCheckRow(true, '力收敛不适用', 'NSW=0 / IBRION=-1 的静态任务没有离子步，也不使用 maxF 判断是否收敛')}
      ${detailCheckRow(!!a.outcarConverged, 'OUTCAR 收敛标记', a.outcarConverged ? '已检测到收敛或任务完成相关标记' : '尚未检测到最终收敛标记')}
    </div>
    <div class="dfw-verdict-note">${ic('info', '', 14)} <span>静态 SCF 通常按 EDIFF 判断电子步收敛；如果 SCF 达到 NELM 上限，这里不会显示为已收敛。预测器对静态任务只展示 SCF 进度，不给出离子步 ETA。</span></div>`;
  } else {
    verdictCard = `<div class="dfw-verdict-list">
      ${detailCheckRow(!!a.forceReached, '力阈值判据', target ? (a.forceReached ? `maxF ${fmtForce(a.maxF)} ≤ ${target} eV/Å` : `maxF ${fmtForce(a.maxF)} > ${target} eV/Å，尚未低于 gate`) : 'INCAR 未给出有效的负 EDIFFG，无法按力阈值判定')}
      ${detailCheckRow(!!a.outcarConverged, 'OUTCAR 收敛标记', a.outcarConverged ? '已看到 reached required accuracy 或对应收敛标记' : '尚未看到 reached required accuracy，即使 maxF 已低也不直接视为最终收敛')}
      ${detailCheckRow(!!a.scfConverged || !!a.forceReached, '最近电子步状态', a.scfConverged ? '最近一次 SCF 已收敛（OUTCAR/OSZICAR 有标志）' : '尚未确认最近一次 SCF 收敛')}
      ${detailCheckRow(!!a.ionicSteps, '趋势数据量', `${a.ionicSteps || 0} 个离子步${p.usedPoints ? `，预测使用最近 ${p.usedPoints} 个有效点` : ''}`)}
    </div>
    <div class="dfw-verdict-note">${ic('info', '', 14)} <span>预测器以自由原子 maxF 的 log 线性趋势外推，至少需要 3 个有效离子步；它只能帮助排程，最终是否收敛以 OUTCAR 的收敛标记与完整力阈值为准。</span></div>`;
  }

  const predictionCard = (() => {
    const rows = [];
    if (info.key === 'estimated') {
      rows.push(detailFact('预计还需', `${p.stepsRemaining ?? '—'} 步 · ${fmtRemaining(p.remainingSeconds)}`, false));
      rows.push(detailFact('预计到达时间', fmtWhen(p.etaMs, now), false));
      rows.push(detailFact('单步耗时', p.secondsPerStep ? fmtDuration(p.secondsPerStep) : '—', false));
      rows.push(detailFact('趋势拟合', `最近 ${p.usedPoints ?? '—'} 步 log(maxF) 线性拟合 · R² ${fmtNum(p.r2, 3)}`, false));
      rows.push(detailFact('判断依据', p.note || 'log(maxF) 最近呈下降趋势，允许启发式外推。', false));
      return `<div class="dfw-predict-box dfw-predict-estimated"><div class="dfw-predict-head"><span class="dfw-predict-icon">${ic('sparkles', '', 18)}</span><div><strong>预计收敛窗口：${esc(fmtWhen(p.etaMs, now))} 左右</strong><span>${esc(fmtRemaining(p.remainingSeconds))} 后 · ${esc(CONF_LABEL[p.confidence] || '启发式')} · 仅用于投递排程</span></div>${confidenceBadge(p.confidence)}</div><dl class="dfw-factgrid">${rows.join('')}</dl></div>`;
    }
    const note = info.note || p.note || '';
    rows.push(detailFact('预测状态', info.label, false));
    if (p.usedPoints != null) rows.push(detailFact('已用观测点', `${p.usedPoints} 个`, false));
    if (note) rows.push(detailFact('说明', note, false));
    if (info.key === 'not_decreasing') rows.push(detailFact('建议', '先检查力序列是否反弹、步长是否合适或结构是否进入平台；预测器不会在此状态下硬给时间。'));
    return `<div class="dfw-predict-box"><div class="dfw-predict-head"><span class="dfw-predict-icon">${ic('info', '', 18)}</span><div><strong>${esc(info.label)}</strong><span>${esc(describePredictionKey(info.key))}</span></div>${badge(info.label, info.tone)}</div><dl class="dfw-factgrid">${rows.join('')}</dl></div>`;
  })();

  const incarGrid = [
    ['ENCUT', incar.encut ? `${incar.encut} eV` : '—'], ['EDIFF', incar.ediff ?? '—'], ['EDIFFG', incar.ediffg ?? '—'],
    ['NSW', incar.nsw ?? '—'], ['IBRION', incar.ibrion ?? '—'], ['NELM', incar.nelm ?? '—'],
    ['ISPIN', incar.ispin ?? '—'], ['IVDW', incar.ivdw ?? '—'], ['KPOINTS', j.kpoints || '—'],
  ].map(([k, v]) => `<div class="dfw-incar-cell"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('');
  const stages = (task.job?.stages || []).slice(-6).reverse().map((s) => `<button type="button" class="dfw-stage-chip" data-action="task-stage-copy" data-text="${esc(s.path || '')}" title="${esc(s.path || '')}">${esc(s.name || s.stage || s)}</button>`).join('');

  return `<div class="dfw-overlay dfw-overlay-task" role="dialog" aria-modal="true" aria-label="作业详情 ${esc(j.name || task.id)}">
    <button type="button" class="dfw-overlay-scrim" data-action="task-detail-close" aria-label="关闭详情"></button>
    <div class="dfw-overlay-panel dfw-taskdetail">
      <div class="dfw-overlay-top">
        <button type="button" class="dfw-back" data-action="task-detail-close">${ic('arrowLeft', '', 16)} 返回任务台账</button>
        <div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">JOB DETAIL</span><button type="button" class="dfw-iconbtn" data-action="task-detail-close" aria-label="关闭详情">${ic('close', '', 18)}</button></div>
      </div>
      <div class="dfw-detail-head">
        <div class="dfw-detail-titlewrap">
          <div class="dfw-detail-meta-line">${projectChip(project)}<span class="dfw-task-id">#${esc(task.id)}</span>${lifecycleMeta(task) ? `<span class="dfw-dotbadge dfw-tone-${esc(life.tone)}"><i></i>${esc(life.label)}</span>` : ''}${tags}</div>
          <h2>${esc(j.name || task.id)}</h2>
          <p>${esc(j.topic || task.topic || '')}${j.wave ? ` · 波次 ${esc(j.wave)}` : ''}${j.projectDir ? ` · 项目目录 ${esc(j.projectDir)}` : ''}</p>
        </div>
        <div class="dfw-detail-actions">
          <button type="button" class="dfw-btn dfw-btn-sm ${selected ? 'dfw-btn-primary' : 'dfw-btn-ghost'}" data-action="task-select" data-id="${esc(task.id)}">${ic(selected ? 'check' : 'layers', '', 14)} ${selected ? '已加入对比 · 移出' : '加入对比台'}</button>
          ${['running', 'pending'].includes(task.lifecycle?.status) ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm dfw-btn-danger" data-action="job-cancel-prepare" data-id="${esc(task.id)}">${ic('stop', '', 14)} 取消计算</button>` : ''}
          <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="agent-open" data-prompt="${esc(agentPromptForTask(task))}">${ic('sparkles', '', 14)} 让 Agent 分析</button>
          <button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="task-detail-close">${ic('close', '', 14)} 关闭</button>
        </div>
      </div>
      <div class="dfw-detail-stats">${heroStats.map((s) => `<div class="dfw-detail-stat dfw-detail-stat-${esc(s.tone)}"><span>${esc(s.label)}</span><strong>${esc(s.value)}</strong><em>${esc(s.sub)}</em></div>`).join('')}</div>
      <div class="dfw-detail-grid">
        <div class="dfw-detail-left">
          <div class="dfw-detail-chartrow">
            <section class="dfw-card dfw-detail-chart"><div class="dfw-detail-charthead"><div><span class="dfw-card-eyebrow">${ic('activity', '', 13)} ${isStatic ? 'SCF TRACE' : 'FORCE CONVERGENCE'}</span><h3>${isStatic ? 'SCF 总能收敛' : '力收敛'}</h3></div><span class="dfw-chart-unit">${isStatic ? 'eV' : 'maxF · eV/Å'}</span></div><div class="dfw-chart-stage">${primaryChart}</div></section>
            <section class="dfw-card dfw-detail-chart"><div class="dfw-detail-charthead"><div><span class="dfw-card-eyebrow">${ic('trendDown', '', 13)} ${isStatic ? 'RESIDUAL TRACE' : 'ENERGY CONVERGENCE'}</span><h3>${isStatic ? 'SCF 残差 |ΔE|' : '能量收敛 E₀'}</h3></div><span class="dfw-chart-unit">${isStatic ? 'log scale' : 'eV'}</span></div><div class="dfw-chart-stage">${secondaryChart}</div></section>
          </div>
          <section class="dfw-card dfw-verdict-card"><div class="dfw-card-eyebrow">${ic('target', '', 13)} CONVERGENCE VERDICT</div><h3>${isStatic ? '电子步收敛判据' : '力与能量收敛判据'}</h3>${verdictCard}</section>
        </div>
        <aside class="dfw-detail-right">
          <section class="dfw-card dfw-predict-card"><div class="dfw-card-eyebrow">${ic('sparkles', '', 13)} PREDICTION</div><h3>${isStatic ? 'SCF 进度预测' : '收敛时间预测'}</h3>${predictionCard}</section>
          <section class="dfw-card dfw-info-card"><div class="dfw-card-eyebrow">${ic('sliders', '', 13)} INCAR SNAPSHOT</div><h3>计算参数</h3><div class="dfw-incar-grid">${incarGrid}</div><div class="dfw-info-more"><span>结构：${esc(j.natoms ?? '—')} 原子${j.fixedAtomCount != null ? ` · 固定 ${esc(j.fixedAtomCount)} / 自由 ${esc(j.freeAtomCount ?? '—')}` : ''}</span>${j.rotation != null ? `<span>旋转 ${esc(j.rotation)}°</span>` : ''}</div></section>
          <section class="dfw-card dfw-info-card"><div class="dfw-card-eyebrow">${ic('server', '', 13)} SLURM & FILES</div><h3>运行信息</h3><dl class="dfw-factgrid dfw-factgrid-one">
            ${detailFact('分区 / 节点', `${esc(j.partition || '—')}${j.nodes ? ` · ${esc(j.nodes)}` : ''}`)}
            ${detailFact('CPU 核数 / 任务', `${esc(j.cores ?? '—')}c${j.ntasks ? ` · ${esc(j.ntasks)} tasks` : ''}`)}
            ${detailFact('时间限制', j.timeLimitSeconds ? fmtDuration(j.timeLimitSeconds) : '—')}
            ${detailFact('已运行', j.elapsedSeconds != null ? fmtDuration(j.elapsedSeconds) : '—')}
            ${detailFact('开始时间', fmtWhen(j.startAtMs, now))}
            ${detailFact('预计时限结束', fmtWhen(j.endAtMs, now))}
            ${detailFact('工作目录', `<code class="dfw-code-inline">${esc(j.stageDir || j.workdir || '—')}</code>`, true)}
            ${detailFact('OUTCAR / OSZICAR', `${j.outcarBytes ? `${(j.outcarBytes / 1024).toFixed(0)} KB` : '—'} / ${j.oszicarBytes ? `${(j.oszicarBytes / 1024).toFixed(1)} KB` : '—'}`)}
          </dl>
            ${stages ? `<div class="dfw-stage-list"><span>阶段目录</span><div>${stages}</div></div>` : ''}
          </section>
        </aside>
      </div>
      <div class="dfw-detail-foot">${ic('shield', '', 13)} <span>此页仅展示只读快照和启发式分析。修改备注、归档或下发控制动作前，系统会明确显示将要写入或发送的内容。</span></div>
    </div>
  </div>`;
}

function describePredictionKey(key) {
  if (key === 'not_decreasing') return '最近 maxF 趋势不足以支持稳定外推';
  if (key === 'warming_up') return '有效离子步不足，暂不外推';
  if (key === 'reached') return '当前指标已达到目标阈值';
  if (key === 'closing') return '接近阈值，等待 OUTCAR 最终确认';
  if (key === 'static_scf') return '静态 SCF 任务，只展示电子步进度';
  if (key === 'no_target') return 'INCAR 未设置负的 EDIFFG，无法定义力目标';
  if (key === 'waiting_queue') return '作业仍在 Slurm 队列中等待启动';
  if (key === 'ended') return '作业已不在运行队列中';
  if (key === 'missing') return '未找到足够的最新输出数据';
  return '当前阶段无法给出可靠估计';
}

function predictionVerdicts(task) {
  const a = task.analysis || {};
  const target = targetForceOf(task);
  if (a.kind === 'static') {
    return { force: a.scfConverged, scf: !!a.scfConverged, final: !!a.outcarConverged };
  }
  return { force: !!a.forceReached, scf: !!a.scfConverged, final: !!a.outcarConverged, target };
}

function agentPromptForTask(task) {
  return `请分析任务 #${task.id} ${task.job?.name || ''} 的收敛状态。当前 maxF=${task.analysis?.maxF ?? '—'}，gate=${targetForceOf(task) ?? '—'}，预测状态=${task.prediction?.status || '—'}。请看趋势和风险，用简洁中文给出下一步建议。`;
}

/* -------------------------------------------------------------- compare view */

function compareColumn(task, app) {
  const { state, now } = app;
  const project = taskProject(state, task);
  const a = task.analysis || {};
  const p = task.prediction || {};
  const info = predictionInfo(task);
  const target = targetForceOf(task);
  const isStatic = a.kind === 'static';
  const chart = isStatic ? scfEnergyChart(task, 188) : forceChart(task, 188);
  const chartLabel = isStatic ? 'SCF 总能' : '力收敛 maxF';
  const rows = [
    ['项目', project?.name || '—'],
    ['计算类型', calcKindLabel(task)],
    ['阶段', task.job?.stage || '—'],
    ['当前 maxF', isStatic ? '不适用（静态）' : `${fmtForce(a.maxF)} eV/Å`],
    ['目标 gate', isStatic ? '—' : (target || '—')],
    ['离子步 / SCF 步', isStatic ? `SCF ${a.scfSteps || 0}${a.scfStepLimit ? ` / ${a.scfStepLimit}` : ''}` : `${a.ionicSteps || 0}${task.job?.incar?.nsw ? ` / ${task.job.incar.nsw}` : ''}`],
    ['最新 E₀ / E', isStatic ? fmtSci(task.job?.lastE) : (a.lastE0 ?? '—')],
    ['预计释放 / 预测', info.key === 'estimated' ? `${fmtWhen(p.etaMs, now)} · ${CONF_LABEL[p.confidence] || '中'}` : predictLabelShort(info)],
    ['ENCUT', task.job?.incar?.encut ? `${task.job.incar.encut} eV` : '—'],
    ['EDIFFG', task.job?.incar?.ediffg ?? '—'],
    ['CPU 核数', `${task.job?.cores ?? '—'} c`],
  ].map(([k, v]) => `<div class="dfw-compare-row"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('');
  return `<article class="dfw-card dfw-compare-col" data-compare-id="${esc(task.id)}">
    <div class="dfw-compare-colhead"><div>${projectChip(project)}<span class="dfw-task-id">#${esc(task.id)}</span></div><button type="button" class="dfw-iconbtn" data-action="task-select" data-id="${esc(task.id)}" title="移出对比" aria-label="移出对比 ${esc(task.job?.name || task.id)}">${ic('close', '', 15)}</button></div>
    <button type="button" class="dfw-compare-title" data-action="task-open" data-id="${esc(task.id)}"><span>${esc(task.job?.name || task.id)}</span>${ic('arrowUpRight', '', 15)}</button>
    <div class="dfw-compare-badges"><span class="dfw-dotbadge dfw-tone-${esc(lifecycleMeta(task).tone)}"><i></i>${esc(lifecycleMeta(task).label)}</span><span class="dfw-badge dfw-tone-${esc(info.tone)}">${esc(info.label)}</span></div>
    <div class="dfw-compare-chart"><div class="dfw-compare-chartlabel">${esc(chartLabel)}</div>${chart}</div>
    <div class="dfw-compare-rows">${rows}</div>
    <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm dfw-compare-detailbtn" data-action="task-open" data-id="${esc(task.id)}">查看完整详情 ${ic('arrowRight', '', 14)}</button>
  </article>`;
}

function renderCompareOverlay(app, selectedTasks) {
  const { state } = app;
  return `<div class="dfw-overlay dfw-overlay-compare" role="dialog" aria-modal="true" aria-label="对比台">
    <button type="button" class="dfw-overlay-scrim" data-action="task-compare-close" aria-label="关闭对比台"></button>
    <div class="dfw-overlay-panel dfw-compare-panel">
      <div class="dfw-overlay-top"><button type="button" class="dfw-back" data-action="task-compare-close">${ic('arrowLeft', '', 16)} 返回任务台账</button><div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">COMPARE DESK</span><button type="button" class="dfw-iconbtn" data-action="task-compare-close" aria-label="关闭对比台">${ic('close', '', 18)}</button></div></div>
      <div class="dfw-compare-head"><div><div class="dfw-eyebrow">COMPARE DESK</div><h2>对比台 <span class="dfw-title-count">${esc(selectedTasks.length)} 项</span></h2><p>把同一问题上的不同任务并排放在一起：力趋势、能量、阶段、预测与关键 INCAR 参数。由任务台账的复选框选择；所有图表按各自数据独立计算坐标轴。</p></div><div class="dfw-compare-head-actions"><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="task-clear-selection">${ic('trash', '', 14)} 清空选择</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="task-compare-close">完成对比</button></div></div>
      ${selectedTasks.length ? `<div class="dfw-compare-grid" style="--cols:${Math.min(3, selectedTasks.length)}">${selectedTasks.map((t) => compareColumn(t, app)).join('')}</div><div class="dfw-compare-foot">${ic('info', '', 14)} <span>图上的虚线是力阈值 / 能量参考；蓝线为最近一段观测轨迹。最多并排展示 3 列，选更多时会横向滚动。</span></div>` : emptyState({ icon: 'layers', title: '还没有选择要对比的任务', text: '回到任务台账，点按任意任务左侧的方框即可快速选中；选择会自动保留。', actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="task-compare-close">去任务台账选择</button>` })}
    </div>
  </div>`;
}


/* =========================================================================
 * Queue — project/topic lanes, dispatch planner, remote action confirmation
 * ========================================================================= */

function ensureQueueUi(app) {
  if (!app.ui.queue) app.ui.queue = { groupBy: 'project', projectFilter: 'all', wantCores: 28, composer: null };
  if (!app.ui.queue.groupBy) app.ui.queue.groupBy = 'project';
  if (!app.ui.queue.projectFilter) app.ui.queue.projectFilter = 'all';
  if (!app.ui.queue.wantCores) app.ui.queue.wantCores = 28;
  return app.ui.queue;
}

function activeProjectsSorted(state) {
  return [...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.name || '').localeCompare(String(b.name || '')));
}

function planIsPending(plan) {
  return (plan?.status || 'pending') === 'pending';
}

function simulateCapacityWindow(app, needCores) {
  const { state, now } = app;
  const quota = Math.max(1, Number(state.settings?.quotaCap) || 280);
  const need = Math.max(1, Math.round(Number(needCores) || 28));
  const running = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const pending = (state.tasks || []).filter((t) => t.lifecycle?.status === 'pending');
  const used = running.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0) + pending.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
  const free = Math.max(0, quota - used);
  if (need > quota) return { cores: need, state: 'blocked', whenMs: null, chunks: [], confidence: 'none', note: `超过预算上限 ${quota} 核，请缩小计划或调整预算` };
  if (free >= need) return { cores: need, state: 'now', whenMs: now, chunks: [], confidence: 'high', note: pending.length ? `扣除了 ${pending.length} 个排队作业的预留核数后，当前仍空闲 ${free} 核，已满足 ${need} 核` : `当前空闲 ${free} 核，已满足 ${need} 核` };
  const rank = { high: 3, medium: 2, low: 1 };
  const ranks = { high: 3, medium: 2, low: 1, estimate: 1, none: 0 };
  const releases = [...(state.server?.nextWindows?.releases || [])].filter((r) => Number.isFinite(Number(r.atMs))).sort((a, b) => a.atMs - b.atMs);
  // PENDING jobs are already included in `used`, so running + pending can
  // exceed the quota. Keep the signed deficit: each released core first closes
  // it, and only the excess becomes capacity for this new plan. Using clamped
  // `free` here would predict a window on the very first release while queued
  // jobs are still owed those cores.
  let freeForNew = quota - used;
  const chunks = [];
  for (const r of releases) {
    const released = Math.max(0, Number(r.cores) || 0);
    freeForNew += released;
    chunks.push(r);
    if (freeForNew >= need) {
      const worst = Math.min(...chunks.map((c) => rank[c.confidence] || 0));
      const conf = worst >= 3 ? 'high' : worst >= 2 ? 'medium' : 'low';
      const basis = chunks.some((c) => c.source === 'walltime') ? 'walltime' : 'prediction';
      return { cores: need, state: 'waiting', whenMs: Math.max(now, chunks[chunks.length - 1].atMs), chunks, confidence: basis === 'walltime' ? 'estimate' : conf, basis, note: basis === 'walltime' ? '此窗口按作业时限估算，属于最晚释放上界；需先消化已排队作业的超额占用，实际可能更早。' : '此窗口按收敛时间预测与当前占用累加估算；需先消化已排队作业的超额占用，预测是启发式，仅用于排程。' };
    }
  }
  return { cores: need, state: 'unknown', whenMs: null, chunks, confidence: 'none', note: '当前释放信息不足，暂时无法找到可满足的窗口。' };
}

function queueCapacityBar(state, running) {
  const pending = (state.tasks || []).filter((t) => t.lifecycle?.status === 'pending');
  const runningCores = running.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
  const pendingCores = pending.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
  const used = runningCores + pendingCores;
  const quota = Math.max(1, Number(state.settings?.quotaCap) || 280);
  // When queued reservations push running + pending above the policy cap, a
  // quota-scaled bar would exceed 100% and clip the pending segments. Scale
  // the visual track to the larger of quota and reserved cores so every
  // running/pending segment stays visible; the legend still reports the real
  // used / quota numbers.
  const scale = Math.max(quota, used, 1);
  const projects = activeProjectsSorted(state);
  const segs = projects.map((p) => {
    const runCores = running.filter((t) => t.projectId === p.id).reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
    const waitCores = pending.filter((t) => t.projectId === p.id).reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
    let seg = '';
    if (runCores) seg += `<span class="dfw-cap-seg" style="width:${Math.min(100, (runCores / scale) * 100)}%;background:${safeColor(p.color)}" title="${esc(p.name)} · 运行 ${runCores}c"></span>`;
    if (waitCores) seg += `<span class="dfw-cap-seg is-pending" style="width:${Math.min(100, (waitCores / scale) * 100)}%;background:${safeColor(p.color)}" title="${esc(p.name)} · 排队预留 ${waitCores}c"></span>`;
    return seg;
  }).join('');
  // Count any reserved core (running or queued) not mapped to a known project in the remainder.
  let known = 0;
  projects.forEach((p) => {
    known += running.filter((t) => t.projectId === p.id).reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
    known += pending.filter((t) => t.projectId === p.id).reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
  });
  const unassigned = Math.max(0, used - known);
  return `<div class="dfw-capbar" aria-label="核配额占用 ${used} / ${quota}"><div class="dfw-capbar-track">${segs}${unassigned ? `<span class="dfw-cap-seg dfw-cap-seg-other" style="width:${Math.min(100, (unassigned / scale) * 100)}%"></span>` : ''}${used < quota ? `<span class="dfw-cap-seg dfw-cap-seg-free" style="width:${((quota - used) / scale) * 100}%"></span>` : ''}</div><div class="dfw-capbar-legend"><span><i class="used"></i>已占（含排队预留） <strong>${used}</strong> / ${quota} c</span><span><i class="free"></i>空闲 <strong>${Math.max(0, quota - used)}</strong> c</span></div></div>`;
}

function renderCapacityCard(app) {
  const q = ensureQueueUi(app);
  const { state, now } = app;
  const want = Number(q.wantCores) || 28;
  const sim = simulateCapacityWindow(app, want);
  const coresOptions = [28, 56, 84, 112, 168, 280];
  const whenText = sim.state === 'now' ? '现在可投递' : sim.state === 'blocked' ? '超出预算' : sim.state === 'waiting' ? fmtWhen(sim.whenMs, now) : '暂无窗口';
  const sub = sim.state === 'now' ? 'Slurm 配额已有空闲，可以立即安排' : sim.state === 'waiting' ? `${fmtRelative(sim.whenMs, now)} · ${CONF_LABEL[sim.confidence] || sim.confidence}${sim.basis === 'walltime' ? '（按作业时限）' : ''}` : sim.state === 'blocked' ? `策略预算上限 ${state.settings?.quotaCap || 280} 核` : '等待更多运行或释放数据';
  const chunks = (sim.chunks || []).map((r) => `<li><span class="dfw-sim-dot ${r.source === 'walltime' ? 'walltime' : 'prediction'}"></span><span><strong>${esc(r.name)}</strong><em>释放 ${esc(r.cores)}c · ${esc(fmtWhen(r.atMs, now))} · ${esc(r.source === 'walltime' ? '时限' : '预测')}</em></span></li>`).join('');
  const pending = (state.plans || []).filter((p) => planIsPending(p) && (state.projects || []).some((pr) => pr.id === p.projectId && pr.status !== 'archived'));
  return `<aside class="dfw-card dfw-cap-card">
    <div class="dfw-card-eyebrow">${ic('sliders', '', 13)} WINDOW CALCULATOR</div>
    <h3>投递窗口计算器</h3>
    <p class="dfw-cap-sub">选择计划需要的核数，按当前占用与释放预测累加，估算最早可投递的窗口。</p>
    <div class="dfw-cap-options" role="group" aria-label="选择所需核数">${coresOptions.map((c) => `<button type="button" class="dfw-cap-opt ${want === c ? 'is-active' : ''}" data-action="queue-cores" data-value="${c}">${c}c</button>`).join('')}</div>
    <div class="dfw-cap-result dfw-cap-${sim.state}">
      <div class="dfw-cap-resultlabel">${want} 核 · 最早窗口</div>
      <div class="dfw-cap-when">${esc(whenText)}</div>
      <div class="dfw-cap-subline">${esc(sub)}</div>
      <p class="dfw-cap-note">${esc(sim.note)}</p>
      ${chunks ? `<ul class="dfw-sim-list">${chunks}</ul>` : ''}
    </div>
    ${pending.length ? `<div class="dfw-cap-pending">${ic('info', '', 13)} 当前有 ${pending.length} 个待投递计划；下一窗口会优先按该项目队列的首项计算。</div>` : ''}
    <button type="button" class="dfw-btn dfw-btn-primary dfw-btn-block" data-action="plan-new" data-cores="${want}" ${q.projectFilter && q.projectFilter !== 'all' ? `data-project="${esc(q.projectFilter)}"` : ''}>${ic('plus', '', 15)} 新建 ${want} 核待投递计划</button>
    <div class="dfw-cap-foot">${ic('shield', '', 13)} 只读估算，不会自动提交；实际投递需要命令确认。</div>
  </aside>`;
}

function planTopicTag(plan) {
  return plan.topic ? `<span class="dfw-topic-tag">${ic('flask', '', 12)} ${esc(plan.topic)}</span>` : `<span class="dfw-topic-tag is-empty">未标注课题</span>`;
}

function planSourceLabel(source) {
  return { manual: '手动创建', agent: 'Agent 建议', server: '来自服务器' }[source] || '手动创建';
}

function renderPlanCard(plan, index, siblings, project, app, { allowReorder = true, showProject = false, archived = false, total = 0 } = {}) {
  const { state, now } = app;
  const pending = planIsPending(plan);
  const cores = Number(plan.cores) || 28;
  const est = plan.estMinutes != null ? fmtRemaining(Number(plan.estMinutes) * 60) : '未估时';
  const projectForChip = project || (state.projects || []).find((p) => p.id === plan.projectId);
  const canMove = allowReorder && !archived;
  const activeProjs = activeProjectsSorted(state).filter((p) => p.status !== 'archived');
  const moveOptions = activeProjs.map((p) => ({ value: p.id, label: `归属：${p.shortName || p.name}` }));
  const submittedAt = plan.submittedAt ? fmtWhen(Date.parse(plan.submittedAt) || plan.submittedAt, now) : '';
  const planActions = [];
  if (pending) {
    if (plan.workdir) planActions.push(`<button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="plan-submit-prepare" data-id="${esc(plan.id)}">${ic('rocket', '', 14)} 准备投递</button>`);
    else planActions.push(`<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="plan-mark-prepare" data-id="${esc(plan.id)}">${ic('check', '', 14)} 记录为已投递</button>`);
    if (!archived) planActions.push(`<button type="button" class="dfw-btn dfw-btn-quiet dfw-btn-sm" data-action="plan-edit" data-id="${esc(plan.id)}">${ic('edit', '', 14)} 编辑</button>`);
  } else {
    planActions.push(`<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="plan-reopen" data-id="${esc(plan.id)}">${ic('restore', '', 14)} 重新打开</button>`);
  }
  planActions.push(`<button type="button" class="dfw-iconbtn dfw-iconbtn-danger" data-action="plan-delete-prepare" data-id="${esc(plan.id)}" title="删除计划" aria-label="删除计划 ${esc(plan.title)}">${ic('trash', '', 15)}</button>`);
  return `<article class="dfw-plan ${pending ? '' : 'is-submitted'} ${archived ? 'is-archived' : ''}" data-plan-id="${esc(plan.id)}">
    <div class="dfw-plan-order"><span class="dfw-plan-index">${String(index + 1).padStart(2, '0')}</span>${canMove ? `<div class="dfw-reorder"><button type="button" data-action="plan-move-up" data-id="${esc(plan.id)}" ${index === 0 ? 'disabled' : ''} title="上移" aria-label="上移 ${esc(plan.title)}">${ic('arrowUp', '', 13)}</button><button type="button" data-action="plan-move-down" data-id="${esc(plan.id)}" ${index === siblings.length - 1 ? 'disabled' : ''} title="下移" aria-label="下移 ${esc(plan.title)}">${ic('arrowDown', '', 13)}</button></div>` : ''}</div>
    <div class="dfw-plan-main">
      <div class="dfw-plan-titleline"><h4>${esc(plan.title)}</h4>${pending ? badge('待投递', 'amber') : badge('已投递', 'green')}${plan.source === 'agent' ? `<span class="dfw-ai-tag">${ic('sparkles', '', 12)} Agent 建议</span>` : ''}</div>
      <div class="dfw-plan-subline">${showProject ? projectChip(projectForChip) : ''}${planTopicTag(plan)}<span class="dfw-plan-metaitem">${ic('clock', '', 12)} 预估 ${esc(est)}</span><span class="dfw-plan-metaitem">${ic('server', '', 12)} 创建于 ${esc(fmtWhen(Date.parse(plan.createdAt) || plan.createdAt, now))}</span></div>
      <div class="dfw-plan-workdir">${ic('folder', '', 13)}${plan.workdir ? `<code title="${esc(plan.workdir)}">${esc(plan.workdir)}</code><button type="button" class="dfw-copyicon" data-action="copy-text" data-text="${esc(plan.workdir)}" title="复制作业目录" aria-label="复制作业目录">${ic('copy', '', 13)}</button>` : '<span class="dfw-missing">未填写作业目录（只能作为草案，或手动记录已投递）</span>'}</div>
      ${plan.note ? `<div class="dfw-plan-note">${esc(plan.note)}</div>` : ''}
      ${!pending ? `<div class="dfw-plan-submittedinfo">${ic('check', '', 13)} <span>${plan.slurmJobId ? `Slurm #${esc(plan.slurmJobId)} · ` : ''}记录于 ${esc(submittedAt || '—')}${plan.submitMessage ? ` · ${esc(shortText(plan.submitMessage, 80))}` : ''}</span></div>` : ''}
    </div>
    <div class="dfw-plan-side"><div class="dfw-plan-cores"><strong>${esc(cores)}</strong><span>cores</span></div>${showProject ? '' : `<div class="dfw-plan-projectmove">${selectHtml('planMove', moveOptions, plan.projectId || '', `data-change="plan-move-project" data-id="${esc(plan.id)}" aria-label="移动 ${esc(plan.title)} 到其他项目"`)}</div>`}<div class="dfw-plan-actions">${planActions.join('')}</div></div>
  </article>`;
}

function renderPlanComposer(app) {
  const q = ensureQueueUi(app);
  const c = q.composer;
  if (!c) return '';
  const { state } = app;
  const editing = c.mode === 'edit' && c.planId;
  const plan = editing ? (state.plans || []).find((p) => p.id === c.planId) : null;
  const active = activeProjectsSorted(state).filter((p) => p.status !== 'archived');
  const projects = active;
  const defaultProject = c.defaults?.projectId ?? plan?.projectId ?? c.projectId ?? projects[0]?.id ?? '';
  const projectOptions = projects.map((p) => ({ value: p.id, label: p.name || p.shortName }));
  if (defaultProject && !projects.some((p) => p.id === defaultProject)) {
    const old = (state.projects || []).find((p) => p.id === defaultProject);
    projectOptions.unshift({ value: defaultProject, label: `${old?.name || defaultProject}（已归档）` });
  }
  const workdirs = Array.from(new Set((state.tasks || []).map((t) => t.job?.workdir).filter(Boolean)));
  const val = (k, d = '') => esc(c.defaults && Object.prototype.hasOwnProperty.call(c.defaults, k) ? (c.defaults[k] ?? d) : plan ? (plan[k] ?? d) : d);
  return `<div class="dfw-overlay dfw-overlay-composer" role="dialog" aria-modal="true" aria-label="${editing ? '编辑待投递计划' : '新建待投递计划'}">
    <button type="button" class="dfw-overlay-scrim" data-action="plan-composer-close" aria-label="关闭计划编辑"></button>
    <div class="dfw-overlay-panel dfw-composer-panel">
      <div class="dfw-overlay-top"><button type="button" class="dfw-back" data-action="plan-composer-close">${ic('arrowLeft', '', 16)} 返回队列</button><div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">QUEUE COMPOSER</span><button type="button" class="dfw-iconbtn" data-action="plan-composer-close" aria-label="关闭计划编辑">${ic('close', '', 18)}</button></div></div>
      <div class="dfw-composer-head"><div class="dfw-eyebrow">${editing ? 'EDIT PLAN' : 'NEW PLAN'}</div><h2>${editing ? '编辑待投递计划' : '新建待投递计划'}</h2><p>用项目与课题把下一次投递归位。计划只在你确认具体命令后才会提交到 HPC。</p></div>
      <form class="dfw-form" data-form="plan" autocomplete="off">
        <input type="hidden" name="id" value="${esc(plan?.id || '')}" />
        <div class="dfw-form-grid">
          <label class="dfw-field dfw-field-wide"><span>计划名称 <em>必填</em></span><input class="dfw-input" name="title" value="${val('title')}" maxlength="100" placeholder="例如：表面弛豫续算 / 下一步能垒" required /></label>
          <label class="dfw-field"><span>归属项目 <em>必填</em></span>${selectHtml('projectId', projectOptions, defaultProject, 'required')}</label>
          <label class="dfw-field"><span>课题 / 主题</span><input class="dfw-input" name="topic" value="${val('topic')}" maxlength="80" placeholder="例如：吸附能与反应路径" /></label>
          <label class="dfw-field"><span>需要核数 <em>1–280</em></span><input class="dfw-input" type="number" name="cores" value="${val('cores', c.defaults?.cores ?? 28)}" min="1" max="280" step="1" required /></label>
          <label class="dfw-field"><span>预估耗时（分钟）</span><input class="dfw-input" type="number" name="estMinutes" value="${val('estMinutes', '')}" min="0" max="100000" step="1" placeholder="可选，仅用于队列规划" /></label>
          <label class="dfw-field dfw-field-wide"><span>作业目录 <em>submit.slurm 所在目录</em></span><input class="dfw-input dfw-input-mono" name="workdir" value="${val('workdir')}" list="dfw-workdir-list" maxlength="500" placeholder="/path/to/your/hpc/work/..." spellcheck="false" /><datalist id="dfw-workdir-list">${workdirs.map((w) => `<option value="${esc(w)}"></option>`).join('')}</datalist><small>允许根目录由宿主的 <code>DFT_BENCH_ALLOWED_WORKDIR_ROOT</code> 环境变量配置。留空则为草案，无法直接投递。</small></label>
          <label class="dfw-field dfw-field-wide"><span>备注 / 下一步说明</span><textarea class="dfw-textarea" name="note" rows="3" maxlength="2000" placeholder="为什么排在这里？前置依赖、输入文件检查、期望看到什么…">${val('note')}</textarea></label>
        </div>
        ${q.composerError ? `<div class="dfw-form-error" role="alert">${ic('alert', '', 15)} ${esc(q.composerError)}</div>` : ''}
        <div class="dfw-form-foot"><div class="dfw-form-hint">${ic('shield', '', 14)} <span>投递前会先做 <code>sbatch --test-only submit.slurm</code> 预检并展示完整命令；不会在这里直接提交。</span></div><div class="dfw-form-actions"><button type="button" class="dfw-btn dfw-btn-ghost" data-action="plan-composer-close">取消</button><button type="submit" class="dfw-btn dfw-btn-primary">${ic('check', '', 15)} ${editing ? '保存修改' : '加入待投递队列'}</button></div></div>
      </form>
    </div>
  </div>`;
}

function renderQueueView(app) {
  const q = ensureQueueUi(app);
  const { state, now } = app;
  const projects = activeProjectsSorted(state);
  const activeProjects = projects.filter((p) => p.status !== 'archived');
  const allPlans = [...(state.plans || [])];
  const pendingPlans = allPlans.filter(planIsPending);
  const submittedPlans = allPlans.filter((p) => !planIsPending(p));
  const totalCores = pendingPlans.reduce((n, p) => n + (Number(p.cores) || 0), 0);
  const totalMinutes = pendingPlans.reduce((n, p) => n + (Number(p.estMinutes) || 0), 0);
  const filter = q.projectFilter && q.projectFilter !== 'all' ? q.projectFilter : 'all';
  let scopedProjects = filter === 'all' ? projects : projects.filter((p) => p.id === filter);
  const running = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const byProject = new Map();
  const planSort = (a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
  for (const p of allPlans) {
    if (!byProject.has(p.projectId)) byProject.set(p.projectId, []);
    byProject.get(p.projectId).push(p);
  }
  for (const list of byProject.values()) list.sort(planSort);

  let lanesHtml = '';
  if (q.groupBy === 'topic') {
    const topicMap = new Map();
    for (const p of allPlans) {
      if (filter !== 'all' && p.projectId !== filter) continue;
      const key = p.topic ? String(p.topic) : '未标注课题';
      if (!topicMap.has(key)) topicMap.set(key, []);
      topicMap.get(key).push(p);
    }
    const topicGroups = Array.from(topicMap.entries()).sort((a, b) => String(a[0]).localeCompare(String(b[0]), 'zh-CN'));
    if (!topicGroups.length) {
      lanesHtml = emptyState({ icon: 'flask', title: '还没有按课题组织的计划', text: '切换到「按项目」创建计划，或直接新建一个带课题标签的待投递计划。', actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="plan-new">${ic('plus', '', 15)} 新建计划</button>` });
    } else {
      lanesHtml = `<div class="dfw-topic-lanes">${topicGroups.map(([topic, plans]) => {
        const projCount = new Set(plans.map((p) => p.projectId)).size;
        return `<section class="dfw-card dfw-topic-lane"><div class="dfw-topic-lane-head"><div><div class="dfw-eyebrow">TOPIC LANE</div><h3>${esc(topic)}</h3></div><div class="dfw-topic-lane-meta">${plans.length} 个计划 · ${projCount} 个项目 · ${plans.filter(planIsPending).reduce((n, p) => n + (Number(p.cores) || 0), 0)} 核待投</div></div><div class="dfw-topic-lane-body">${plans.map((p) => renderPlanCard(p, -1, plans, null, app, { allowReorder: false, showProject: true, archived: (state.projects || []).find((x) => x.id === p.projectId)?.status === 'archived' })).join('')}</div><div class="dfw-topic-lane-foot">${ic('info', '', 13)} 课题视图用于跨项目观察同类课题；顺序调整与核数规划请在「按项目」泳道中进行。</div></section>`;
      }).join('')}</div>`;
    }
  } else {
    if (!scopedProjects.length) {
      lanesHtml = emptyState({ icon: 'folder', title: '还没有项目泳道', text: '先创建项目，再把待投递计划按项目排进队列；每个项目可以有多个课题计划。', actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="nav" data-view="projects">${ic('folder', '', 15)} 去创建项目</button>` });
    } else {
      lanesHtml = `<div class="dfw-lanes">${scopedProjects.map((project) => {
        const plans = byProject.get(project.id) || [];
        const archived = project.status === 'archived';
        const pendingCores = plans.filter(planIsPending).reduce((n, p) => n + (Number(p.cores) || 0), 0);
        const activeJobCount = (state.tasks || []).filter((t) => t.projectId === project.id && t.lifecycle?.status === 'running').length;
        const pending = plans.filter(planIsPending).length;
        const planHtml = plans.length ? plans.map((p, i) => renderPlanCard(p, i, plans, project, app, { allowReorder: true, archived })).join('') : `<div class="dfw-lane-empty">${ic('inbox', '', 20)}<span>${archived ? '已归档项目，无待投递计划。' : '这个项目还没有排队计划。把下一步要投递的计算放进来，队列会告诉你它将在哪个窗口释放。'}</span></div>`;
        return `<section class="dfw-card dfw-lane ${archived ? 'is-archived' : ''}" style="--pc:${safeColor(project.color)}">
          <div class="dfw-lane-head"><div class="dfw-lane-titlewrap"><span class="dfw-lane-swatch"></span><div><div class="dfw-lane-name"><h3>${esc(project.name || project.shortName || project.id)}</h3>${archived ? badge('已归档', 'gray') : badge('进行中', 'blue')}<span class="dfw-lane-count">${pending} 待投递${submittedPlans.some((p) => p.projectId === project.id) ? ` · ${submittedPlans.filter((p) => p.projectId === project.id).length} 已投递` : ''}</span></div>${project.description ? `<p>${esc(project.description)}</p>` : `<p class="dfw-lane-nop">课题队列 · 按顺序等待下一个窗口</p>`}</div></div><div class="dfw-lane-stats"><span>${ic('activity', '', 13)} 运行 ${activeJobCount} · ${running.filter((t) => t.projectId === project.id).reduce((n, t) => n + (Number(t.job?.cores) || 0), 0)}c</span><span>${ic('rocket', '', 13)} 待投 ${pendingCores}c</span>${!archived ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="plan-new" data-project="${esc(project.id)}">${ic('plus', '', 14)} 添加计划</button>` : `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="project-restore-prepare" data-id="${esc(project.id)}">${ic('restore', '', 14)} 恢复项目</button>`}</div></div>
          <div class="dfw-lane-body">${planHtml}</div>
        </section>`;
      }).join('')}</div>`;
    }
  }

  return `<div class="dfw-view dfw-view-queue">
    ${pageHead({
      eyebrow: 'QUEUE / DISPATCH PLANNING',
      title: '投递队列',
      sub: '按项目或课题组织下一步要投递的计算。真实提交会先做只读预检，随后弹出具体命令供你确认；不会静默使用服务器配额。',
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="server">${ic('activity', '', 15)} 查看 HPC 使用</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="plan-new">${ic('plus', '', 15)} 新建计划</button>`,
    })}
    <div class="dfw-queue-summary">
      <div class="dfw-queue-summary-main"><div class="dfw-card-eyebrow">${ic('sliders', '', 13)} HPC QUOTA · ${esc(state.settings?.quotaCap || 280)}c BUDGET</div><div class="dfw-queue-summary-row"><div><strong>${running.length}</strong><span>运行中作业</span></div><div><strong>${pendingPlans.length}</strong><span>待投递计划</span></div><div><strong>${totalCores}c</strong><span>待投计划核数</span></div><div><strong>${totalMinutes ? fmtRemaining(totalMinutes * 60) : '—'}</strong><span>预估总耗时</span></div></div>${queueCapacityBar(state, running)}</div>
      ${(() => { const sim = simulateCapacityWindow(app, Number(app.ui.queue?.wantCores) || 28); return `<div class="dfw-queue-summary-window"><span class="dfw-card-eyebrow">NEXT WINDOW</span><strong>${sim.state === 'now' ? '现在' : sim.state === 'waiting' ? fmtWhen(sim.whenMs, now) : '—'}</strong><span>${Number(app.ui.queue?.wantCores) || 28} 核最早窗口 · ${sim.state === 'waiting' ? (CONF_LABEL[sim.confidence] || sim.confidence) : sim.state === 'now' ? '立即可投' : '待计算'}</span></div>`; })()}
    </div>
    <div class="dfw-queue-layout">
      <div class="dfw-queue-main">
        <div class="dfw-queue-toolbar">
          <div class="dfw-viewtoggle" role="tablist" aria-label="队列分组方式"><button type="button" role="tab" aria-selected="${q.groupBy === 'project'}" class="${q.groupBy === 'project' ? 'is-active' : ''}" data-action="queue-groupby" data-value="project">${ic('folder', '', 14)} 按项目</button><button type="button" role="tab" aria-selected="${q.groupBy === 'topic'}" class="${q.groupBy === 'topic' ? 'is-active' : ''}" data-action="queue-groupby" data-value="topic">${ic('flask', '', 14)} 按课题</button></div>
          <label class="dfw-inline-select"><span>只看项目</span>${selectHtml('queueProject', [{ value: 'all', label: '全部项目' }, ...activeProjects.map((p) => ({ value: p.id, label: p.name || p.shortName }))], filter, 'data-change="queue-project-filter" aria-label="按项目查看队列"')}</label>
        </div>
        ${lanesHtml}
      </div>
      <div class="dfw-queue-side">${renderCapacityCard(app)}<div class="dfw-card dfw-queue-tip"><div class="dfw-card-eyebrow">${ic('info', '', 13)} HOW IT WORKS</div><h4>编排规则</h4><ol><li><strong>项目泳道</strong>内用上下箭头调整先后；每个项目可以管理多条课题计划。</li><li>下一投递窗口优先取<strong>最靠前的待投递计划</strong>，按所需核数累加释放中的核。</li><li>「准备投递」先跑 <code>sbatch --test-only submit.slurm</code>，确认预检通过后才会允许确认实际提交。</li><li>作业一旦提交，等待一次同步后会自动进入任务台账并开始收敛预测。</li></ol></div></div>
    </div>
    ${renderPlanComposer(app)}
  </div>`;
}

/* ------------------------------------------------------ confirmation overlays */

function confirmPlanFor(app) {
  const c = app.ui.confirm || {};
  return (app.state.plans || []).find((p) => p.id === c.planId) || null;
}

function renderActionConfirm(app) {
  const c = app.ui.confirm;
  if (!c) return '';
  const { now } = app;
  let icon = 'alert';
  let tone = 'blue';
  let title = '请确认操作';
  let eyebrow = 'CONFIRM ACTION';
  let body = '';
  let command = '';
  let confirmLabel = '确认';
  let canConfirm = true;
  let primaryTone = 'primary';
  let formHtml = '';
  if (c.type === 'submit-plan') {
    icon = 'rocket'; tone = 'blue'; eyebrow = 'REMOTE WRITE · SBATCH';
    title = '确认投递到 HPC';
    const plan = confirmPlanFor(app);
    if (!plan) { body = `<div class="dfw-form-error">${ic('alert', '', 15)} 找不到这个计划，可能已被删除。</div>`; canConfirm = false; confirmLabel = '无法投递'; }
    else {
      command = `cd ${plan.workdir} && sbatch submit.slurm`;
      canConfirm = c.previewStatus === 'ok' && !c.busy;
      confirmLabel = c.busy ? '正在投递…' : '确认投递 · 创建 Slurm 作业';
      primaryTone = 'primary';
      body = `<p>你正在把计划 <strong>${esc(plan.title)}</strong>（${esc(plan.cores)} 核，归属 ${esc((app.state.projects || []).find((p) => p.id === plan.projectId)?.name || '—')}）提交到 HPC。这会真实占用 Slurm 配额并开始或排队计算。</p>
      <div class="dfw-confirm-planchip">${projectChip((app.state.projects || []).find((p) => p.id === plan.projectId))}<span>${esc(plan.title)}</span><em>${esc(plan.cores)}c</em></div>`;
    }
  } else if (c.type === 'cancel-job') {
    icon = 'stop'; tone = 'red'; eyebrow = 'REMOTE WRITE · SCANCEL';
    title = '确认取消作业';
    const task = (app.state.tasks || []).find((t) => String(t.id) === String(c.jobId));
    command = `scancel ${c.jobId}`;
    canConfirm = !c.busy;
    confirmLabel = c.busy ? '正在发送 scancel…' : `确认取消 #${c.jobId}`;
    primaryTone = 'danger';
    body = `<p>这会真实终止 HPC 上正在运行（或排队）的作业 <strong>#${esc(c.jobId)}</strong>${task ? ` · ${esc(task.job?.name || '')}` : ''}。正在写的输出会中断，当前阶段可能留下不完整文件，已完成的上一阶段数据通常保留在磁盘。</p><div class="dfw-warningbox">${ic('alert', '', 16)}<span>取消不可撤销。若只是想暂停观察，请不要提交；若确认要释放 ${esc(task?.job?.cores || '该')} 核配额，请在下方确认命令。</span></div>`;
  } else if (c.type === 'mark-submitted') {
    icon = 'check'; tone = 'teal'; eyebrow = 'LOCAL RECORD';
    title = '记录为已投递'; confirmLabel = c.busy ? '正在记录…' : '保存投递记录'; canConfirm = !c.busy;
    const plan = confirmPlanFor(app);
    body = `<p>若作业已经通过其他方式提交，可在这里手动记录，便于队列与台账对齐。这<strong>不会</strong>向服务器发送任何命令。</p>${plan ? `<div class="dfw-confirm-planchip">${projectChip((app.state.projects || []).find((p) => p.id === plan.projectId))}<span>${esc(plan.title)}</span><em>${esc(plan.cores)}c</em></div>` : ''}<div class="dfw-form-grid"><label class="dfw-field"><span>Slurm job ID</span><input class="dfw-input" name="slurmJobId" form="dfw-mark-form" value="${esc(c.slurmJobId || '')}" placeholder="例如 641139" maxlength="40" /></label><label class="dfw-field"><span>投递消息 / 备注</span><input class="dfw-input" name="message" form="dfw-mark-form" value="${esc(c.message || '')}" placeholder="可选：提交输出摘要" maxlength="400" /></label></div>`;
    formHtml = `<form id="dfw-mark-form" data-form="mark-submitted"><input type="hidden" name="planId" value="${esc(c.planId || '')}" /></form>`;
  } else if (c.type === 'delete-plan') {
    icon = 'trash'; tone = 'red'; title = '删除待投递计划'; eyebrow = 'LOCAL CHANGE'; primaryTone = 'danger';
    const p = confirmPlanFor(app);
    confirmLabel = '确认删除计划';
    body = `<p>从队列中删除计划 <strong>${esc(p?.title || '—')}</strong>。这只影响工作台中的编排记录，不会操作服务器、作业或已有输出。${p && !planIsPending(p) ? '该计划已标记为投递；删除投递记录不会取消 Slurm 作业。' : ''}</p>`;
  } else if (c.type === 'archive-project') {
    icon = 'archive'; tone = 'amber'; title = '归档项目'; eyebrow = 'LOCAL ARCHIVE'; primaryTone = 'primary';
    const p = (app.state.projects || []).find((x) => x.id === c.projectId);
    confirmLabel = '归档项目'; canConfirm = !c.busy;
    body = `<p>把项目 <strong>${esc(p?.name || '—')}</strong> 移入归档。归档不会删除任何任务、结论或文件；只会在项目列表和队列中折叠，恢复后可继续使用。</p><p class="dfw-muted">仍有运行中或排队任务的作业不能被归档；需要先等作业结束或通过「取消作业」处理。</p>`;
  } else if (c.type === 'restore-project') {
    icon = 'restore'; tone = 'teal'; title = '恢复项目'; eyebrow = 'LOCAL RESTORE'; confirmLabel = '恢复项目'; canConfirm = !c.busy;
    const p = (app.state.projects || []).find((x) => x.id === c.projectId);
    body = `<p>把项目 <strong>${esc(p?.name || '—')}</strong> 恢复为进行中，重新出现在项目与队列视图中。</p>`;
  } else if (c.type === 'delete-conclusion') {
    icon = 'trash'; tone = 'red'; title = '删除结论'; eyebrow = 'LOCAL CHANGE'; primaryTone = 'danger'; confirmLabel = '确认删除结论'; canConfirm = !c.busy;
    body = `<p>永久删除结论 <strong>${esc((app.state.conclusions || []).find((x) => x.id === c.conclusionId)?.title || '—')}</strong>。这不会删除任何任务或原始文件；如果只是想收起来，建议改用「归档」。</p>`;
  } else if (c.type === 'delete-memo') {
    icon = 'trash'; tone = 'red'; title = '删除备忘'; eyebrow = 'LOCAL CHANGE'; primaryTone = 'danger'; confirmLabel = '确认删除备忘'; canConfirm = !c.busy;
    body = `<p>永久删除备忘 <strong>${esc((app.state.memos || []).find((x) => x.id === c.memoId)?.title || '—')}</strong>，不会影响任何任务或服务器文件。</p>`;
  } else if (c.type === 'submit-conclusion') {
    icon = 'quote'; tone = 'blue'; title = '写入结论台账'; eyebrow = 'LOCAL WRITE'; confirmLabel = '保存结论'; canConfirm = !c.busy;
    body = `<p>将以下内容保存到结论台账，便于后续追溯与 Agent 引用：</p><div class="dfw-confirm-quote"><strong>${esc(c.title || '')}</strong><p>${esc(c.summary || '')}</p></div>`;
  } else {
    icon = 'alert'; tone = c.tone || 'amber'; title = c.title || '请确认';
    body = `<p>${esc(c.message || '')}</p>`;
    confirmLabel = c.confirmLabel || '确认';
    command = c.command || '';
    canConfirm = c.canConfirm !== false && !c.busy;
  }
  const warningTone = tone === 'red' ? 'is-danger' : tone === 'amber' ? 'is-warning' : 'is-blue';
  return `<div class="dfw-overlay dfw-overlay-confirm" role="alertdialog" aria-modal="true" aria-label="${esc(title)}">
    <button type="button" class="dfw-overlay-scrim" data-action="confirm-close" aria-label="关闭确认框"></button>
    <div class="dfw-overlay-panel dfw-confirm-panel ${warningTone}">
      <div class="dfw-confirm-head"><span class="dfw-confirm-icon dfw-tone-${esc(tone)}">${ic(icon, '', 24)}</span><div><div class="dfw-eyebrow">${esc(eyebrow)}</div><h2>${esc(title)}</h2></div><button type="button" class="dfw-iconbtn" data-action="confirm-close" aria-label="关闭">${ic('close', '', 18)}</button></div>
      <div class="dfw-confirm-body">${body}
        ${command ? `<div class="dfw-commandbox"><div class="dfw-commandbox-label">${ic('server', '', 13)} 将要执行的命令 <span>HPC · 通过本地配置的 SSH</span></div><pre class="dfw-command">${esc(command)}</pre><button type="button" class="dfw-copybtn" data-action="copy-text" data-text="${esc(command)}">${ic('copy', '', 14)} 复制命令</button></div>` : ''}
        ${c.type === 'submit-plan' ? `<div class="dfw-previewbox"><div class="dfw-previewhead"><span class="dfw-previewtitle">${ic('shield', '', 14)} 只读预检 <code>sbatch --test-only</code></span>${c.previewStatus === 'loading' ? `<span class="dfw-preview-state is-loading">${ic('refresh', '', 13)} 运行中…</span>` : c.previewStatus === 'ok' ? `<span class="dfw-preview-state is-ok">${ic('check', '', 13)} 预检通过，尚未创建作业</span>` : c.previewStatus === 'fail' ? `<span class="dfw-preview-state is-fail">${ic('alert', '', 13)} 预检未通过</span>` : c.previewStatus === 'error' ? `<span class="dfw-preview-state is-fail">${ic('alert', '', 13)} 预检请求失败</span>` : ''}</div>${c.previewStatus === 'loading' ? `<div class="dfw-preview-wait">正在请求 HPC 执行 <code>sbatch --test-only submit.slurm</code>，不会创建作业…</div>` : c.previewOutput ? `<pre class="dfw-terminal">${esc(c.previewOutput)}</pre>` : c.previewError ? `<div class="dfw-form-error">${ic('alert', '', 15)} ${esc(c.previewError)}</div>` : ''}${c.previewStatus === 'fail' || c.previewStatus === 'error' ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="confirm-preview-retry">${ic('refresh', '', 14)} 重新预检</button>` : ''}</div>` : ''}
        ${c.type === 'submit-plan' && planPendingNote(app, c.planId)}
        ${formHtml}
        ${c.error ? `<div class="dfw-form-error" role="alert">${ic('alert', '', 15)} ${esc(c.error)}</div>` : ''}
        ${c.resultOutput ? `<pre class="dfw-terminal">${esc(c.resultOutput)}</pre>` : ''}
      </div>
      <div class="dfw-confirm-foot"><div class="dfw-confirm-foot-note">${tone === 'red' ? `${ic('alert', '', 13)} 此操作会影响真实作业或永久删除数据，请确认命令和对象。` : `${ic('shield', '', 13)} 只有在你点击确认后才会继续。`}</div><div class="dfw-form-actions"><button type="button" class="dfw-btn dfw-btn-ghost" data-action="confirm-close" ${c.busy ? 'disabled' : ''}>取消</button>${c.type === 'mark-submitted' ? '' : `<button type="button" class="dfw-btn ${primaryTone === 'danger' ? 'dfw-btn-danger' : 'dfw-btn-primary'}" data-action="confirm-execute" ${canConfirm ? '' : 'disabled'}>${c.busy ? `${ic('refresh', '', 15)} ` : ''}${esc(confirmLabel)}</button>`}${c.type === 'mark-submitted' ? `<button type="submit" form="dfw-mark-form" class="dfw-btn dfw-btn-primary" ${canConfirm ? '' : 'disabled'}>${esc(confirmLabel)}</button>` : ''}</div></div>
    </div>
  </div>`;
}

function planPendingNote(app, planId) {
  const p = (app.state.plans || []).find((x) => x.id === planId);
  if (p && !planIsPending(p)) return `<div class="dfw-warningbox">${ic('alert', '', 16)}<span>这个计划已经标记为已投递，不能再次提交。请先重新打开；或回到队列刷新。</span></div>`;
  return '';
}


/* =========================================================================
 * Projects — VS Code-style research explorer, archive & restore, project
 * workspace. Project/task/conclusion/memo data stays in the shared state;
 * this module only renders and delegates intents to the root app.
 * ========================================================================= */

const DFW_PROJECT_COLORS = ['#2563eb', '#0f766e', '#d97706', '#7c3aed', '#dc2626', '#0891b2', '#c026d3', '#4d7c0f'];

function ensureProjectUi(app) {
  if (!app.ui.projects) app.ui.projects = {};
  const pu = app.ui.projects;
  if (pu.composer === undefined) pu.composer = null;
  if (pu.composerError === undefined) pu.composerError = null;
  if (pu.showArchived === undefined) pu.showArchived = true;
  if (!pu.expanded || typeof pu.expanded !== 'object') pu.expanded = {};
  if (!pu.groupExpanded || typeof pu.groupExpanded !== 'object') pu.groupExpanded = {};
  const projects = (app.state && app.state.projects) || [];
  if (!pu.selectedId || !projects.some((p) => p.id === pu.selectedId)) {
    const first = activeProjectsSorted(app.state || {})[0] || projects[0];
    pu.selectedId = first ? first.id : null;
  }
  if (pu.composer && pu.composer.mode === 'edit' && pu.composer.projectId && !projects.some((p) => p.id === pu.composer.projectId)) {
    pu.composer = null;
    pu.composerError = null;
  }
  return pu;
}

function projectStats(app, projectId) {
  const { state } = app;
  const tasks = (state.tasks || []).filter((t) => t.projectId === projectId && !t.archivedAt);
  const running = tasks.filter((t) => t.lifecycle?.status === 'running').length;
  const pending = tasks.filter((t) => t.lifecycle?.status === 'pending').length;
  const ended = tasks.filter((t) => ['ended', 'missing'].includes(t.lifecycle?.status)).length;
  const plans = (state.plans || []).filter((p) => p.projectId === projectId);
  const pendingPlans = plans.filter(planIsPending);
  const conclusions = (state.conclusions || []).filter((c) => c.projectId === projectId);
  const activeConclusions = conclusions.filter((c) => c.status !== 'archived');
  const memos = (state.memos || []).filter((m) => m.projectId === projectId);
  const openMemos = memos.filter((m) => !m.done);
  return { tasks, running, pending, ended, plans, pendingPlans, conclusions, activeConclusions, memos, openMemos };
}

function projectLifecycleMeta(project) {
  return project && project.status === 'archived'
    ? { key: 'archived', label: '已归档', tone: 'gray' }
    : { key: 'active', label: '进行中', tone: 'blue' };
}

/* --------------------------------------------------------------- tree rows */

function explorerTaskRow(task, app, archived) {
  const { state, now } = app;
  const project = (state.projects || []).find((p) => p.id === task.projectId);
  const life = lifecycleMeta(task);
  const status = task.lifecycle?.status || '';
  const stage = task.job?.stage || task.topic || '未标注阶段';
  const eligible = ['ended', 'missing'].includes(status);
  const maxF = Number(task.analysis?.maxF);
  const force = Number.isFinite(maxF) && maxF > 0 ? `maxF ${fmtForce(maxF)}` : (task.analysis?.kind === 'static' ? '静态 SCF' : '');
  const sub = archived
    ? `归档于 ${esc(task.archivedAt ? fmtWhen(Date.parse(task.archivedAt) || task.archivedAt, now) : '—')}${task.archiveNote ? ` · ${esc(task.archiveNote)}` : ''}`
    : `${esc(stage)}${force ? ` · ${esc(force)}` : ''}`;
  return `<div class="dfw-tree-task ${archived ? 'is-archived' : ''} ${task.compare ? 'is-compared' : ''}" data-task-id="${esc(task.id)}" data-id="${esc(task.id)}" role="treeitem">
    <button type="button" class="dfw-tree-task-main" data-action="task-open" data-id="${esc(task.id)}" title="查看 ${esc(task.job?.name || task.id)} 详情">
      <span class="dfw-tree-task-dot dfw-tone-bg-${esc(life.tone)}"></span>
      <span class="dfw-tree-task-text"><span class="dfw-tree-task-name">${esc(task.job?.name || task.id)} <em>#${esc(task.id)}</em></span><span class="dfw-tree-task-sub">${sub}${project ? ` · ${esc(project.shortName || project.name || '')}` : ''}</span></span>
    </button>
    <span class="dfw-tree-task-acts">
      ${archived
        ? `<button type="button" class="dfw-tree-iconbtn" data-action="task-restore" data-id="${esc(task.id)}" title="恢复这个已归档任务" aria-label="恢复任务 ${esc(task.job?.name || task.id)}">${ic('restore', '', 13)}</button>`
        : eligible ? `<button type="button" class="dfw-tree-iconbtn" data-action="task-archive" data-id="${esc(task.id)}" title="归档这个已结束的任务" aria-label="归档任务 ${esc(task.job?.name || task.id)}">${ic('archive', '', 13)}</button>` : ''}
      <button type="button" class="dfw-tree-iconbtn" data-action="task-open" data-id="${esc(task.id)}" title="打开任务详情" aria-label="打开任务 ${esc(task.job?.name || task.id)}">${ic('arrowRight', '', 13)}</button>
    </span>
  </div>`;
}

function explorerProjectRow(project, app, pu, archivedProject) {
  const { state, now } = app;
  const tasks = (state.tasks || []).filter((t) => t.projectId === project.id && !t.archivedAt);
  const archivedTasks = (state.tasks || []).filter((t) => t.projectId === project.id && t.archivedAt);
  const expanded = archivedProject ? false : pu.expanded[project.id] !== false;
  const selected = pu.selectedId === project.id;
  const color = safeColor(project.color);
  const initials = String(project.shortName || project.name || 'P').slice(0, 2).toUpperCase();
  const running = tasks.filter((t) => t.lifecycle?.status === 'running').length;
  const archGroupKey = `${project.id}:archived`;
  const archOpen = pu.groupExpanded[archGroupKey] !== false;
  const activeGroupKey = `${project.id}:active`;
  const activeOpen = pu.groupExpanded[activeGroupKey] !== false;
  const resetKey = `${project.id}:reset`;
  const expandedValue = String(expanded);

  let children = '';
  if (!archivedProject && expanded) {
    children = `<div class="dfw-tree-branch" role="group">
      <button type="button" class="dfw-tree-groupbar" data-action="project-group-toggle" data-id="${esc(project.id)}" data-group="active" aria-expanded="${activeOpen}" title="${activeOpen ? '收起活跃任务' : '展开活跃任务'}">${ic(activeOpen ? 'chevronDown' : 'chevronRight', '', 12)}<span>任务</span><em>${tasks.length}</em>${running ? `<i class="dfw-tree-live">${running} 运行中</i>` : ''}</button>
      ${activeOpen ? (tasks.length
        ? `<div class="dfw-tree-tasks">${tasks.map((t) => explorerTaskRow(t, app, false)).join('')}</div>`
        : `<div class="dfw-tree-emptyhint">这个项目暂时没有未归档任务。</div>`) : ''}
      ${archivedTasks.length ? `<div class="dfw-tree-group is-archived dfw-tree-archivedtasks" data-group="archived" data-id="${esc(project.id)}">
        <button type="button" class="dfw-tree-groupbar" data-action="project-group-toggle" data-id="${esc(project.id)}" data-group="archived" aria-expanded="${archOpen}" title="${archOpen ? '收起已归档任务' : '展开已归档任务'}">${ic(archOpen ? 'chevronDown' : 'chevronRight', '', 12)}<span>已归档任务</span><em>${archivedTasks.length}</em></button>
        ${archOpen ? `<div class="dfw-tree-tasks">${archivedTasks.map((t) => explorerTaskRow(t, app, true)).join('')}</div>` : ''}
      </div>` : ''}
    </div>`;
  }

  return `<div class="dfw-tree-project ${selected ? 'is-selected' : ''} ${archivedProject ? 'is-archived' : ''}" data-project-id="${esc(project.id)}" data-id="${esc(project.id)}" data-expanded="${expandedValue}" role="treeitem" aria-selected="${selected}" aria-expanded="${expandedValue}">
    <div class="dfw-tree-project-row" style="--pc:${color}">
      <button type="button" class="dfw-tree-chev" data-action="project-tree-toggle" data-id="${esc(project.id)}" aria-expanded="${expandedValue}" aria-label="${expandedValue === 'true' ? '收起' : '展开'}项目 ${esc(project.name)}" title="${archivedProject ? '已归档项目' : (expandedValue === 'true' ? '收起项目任务' : '展开项目任务')}">${ic(archivedProject ? 'archive' : expandedValue === 'true' ? 'chevronDown' : 'chevronRight', '', 13)}</button>
      <button type="button" class="dfw-tree-project-main" data-action="project-select" data-id="${esc(project.id)}" aria-label="选择项目 ${esc(project.name)}">
        <span class="dfw-tree-project-mark">${esc(initials)}</span>
        <span class="dfw-tree-project-text"><span class="dfw-tree-project-name">${esc(project.name || '未命名项目')}</span><span class="dfw-tree-project-sub">${esc(project.shortName || '')}${project.key ? ` · ${esc(project.key)}` : ''} · ${tasks.length} 任务${running ? ` · ${running} 运行中` : ''}</span></span>
      </button>
      ${archivedProject
        ? `<button type="button" class="dfw-tree-iconbtn" data-action="project-restore-prepare" data-id="${esc(project.id)}" title="恢复项目到进行中" aria-label="恢复项目 ${esc(project.name)}">${ic('restore', '', 13)}</button>`
        : `<button type="button" class="dfw-tree-iconbtn" data-action="project-edit" data-id="${esc(project.id)}" title="编辑项目" aria-label="编辑项目 ${esc(project.name)}">${ic('edit', '', 13)}</button>`}
    </div>
    ${children}
  </div>`;
}

/* ---------------------------------------------------------- detail pane */

function renderProjectWorkspace(project, app) {
  const { state, now } = app;
  const st = projectStats(app, project.id);
  const archived = project.status === 'archived';
  const color = safeColor(project.color);
  const blockedArchive = st.running + st.pending > 0;
  const archiveBlockedTitle = blockedArchive ? `仍有 ${st.running + st.pending} 个运行中/排队中任务，暂不能归档；请等作业结束后再归档。` : '归档项目';
  const active = (state.tasks || []).filter((t) => t.projectId === project.id && !t.archivedAt).sort((a, b) => {
    const rank = (t) => (t.lifecycle?.status === 'running' ? 0 : t.lifecycle?.status === 'pending' ? 1 : 2);
    return rank(a) - rank(b);
  });
  const recentTasks = active.slice(0, 6);
  const plans = (state.plans || []).filter((p) => p.projectId === project.id && planIsPending(p));
  const conclusions = (state.conclusions || []).filter((c) => c.projectId === project.id && c.status !== 'archived').slice(0, 4);
  const memos = (state.memos || []).filter((m) => m.projectId === project.id && !m.done).slice(0, 4);
  const archivedNote = project.archivedAt ? `归档于 ${fmtWhen(Date.parse(project.archivedAt) || project.archivedAt, now)}${project.archiveNote ? ` · ${esc(project.archiveNote)}` : ''}` : '';
  return `<article class="dfw-project-workspace ${archived ? 'is-archived' : ''}" data-project-id="${esc(project.id)}" style="--pc:${color};--pc-soft:${hexToRgba(color, 0.1)}">
    <header class="dfw-ws-head">
      <div class="dfw-ws-identity"><span class="dfw-ws-mark">${esc(String(project.shortName || project.name || 'P').slice(0, 2).toUpperCase())}</span><div class="dfw-ws-title"><div class="dfw-ws-kicker">${ic(archived ? 'archive' : 'folder', '', 13)} ${archived ? 'ARCHIVED PROJECT' : 'RESEARCH WORKSPACE'}${project.key ? ` · ${esc(project.key)}` : ''}</div><h2>${esc(project.name || '未命名项目')}</h2><div class="dfw-ws-tags"><span class="dfw-ws-short">${esc(project.shortName || '—')}</span>${archived ? badge('已归档', 'gray') : badge('进行中', 'blue')}${st.running ? badge(`${st.running} 运行中`, 'teal') : ''}</div></div></div>
      <div class="dfw-ws-actions">
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="project-edit" data-id="${esc(project.id)}">${ic('edit', '', 14)} 编辑</button>
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="project-open-tasks" data-id="${esc(project.id)}">${ic('list', '', 14)} 任务</button>
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="project-open-conclusions" data-id="${esc(project.id)}">${ic('quote', '', 14)} 结论</button>
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="project-open-memos" data-id="${esc(project.id)}">${ic('note', '', 14)} 备忘</button>
        ${archived
          ? `<button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="project-restore-prepare" data-id="${esc(project.id)}">${ic('restore', '', 14)} 恢复项目</button>`
          : `<button type="button" class="dfw-btn dfw-btn-sm ${blockedArchive ? 'dfw-btn-disabled' : 'dfw-btn-soft-amber'}" data-action="project-archive-prepare" data-id="${esc(project.id)}" ${blockedArchive ? 'disabled aria-disabled="true"' : ''} title="${esc(archiveBlockedTitle)}">${ic('archive', '', 14)} 归档项目</button>`}
      </div>
    </header>
    ${archived
      ? `<div class="dfw-ws-notice is-archived">${ic('archive', '', 15)}<span>${esc(archivedNote || '项目已归档，数据和原文件均保留。')}　恢复后重新进入日常视图与归档统计。</span></div>`
      : blockedArchive
        ? `<div class="dfw-ws-notice is-warn">${ic('info', '', 15)}<span>仍有 ${st.running} 个运行中${st.pending ? `、${st.pending} 个排队中` : ''}任务，暂不能归档；请等作业结束后再归档。任务与结论数据始终保留。</span></div>`
        : `<div class="dfw-ws-notice is-ready">${ic('check', '', 15)}<span>当前没有运行中或排队任务，可以归档收束这个项目；归档不会删除任何任务、结论、备忘或原文件。</span></div>`}
    <p class="dfw-ws-desc">${esc(project.description || '还没有项目描述。可以在编辑中补充研究对象、目标或当前阶段。')}</p>
    <div class="dfw-ws-stats">
      <div class="dfw-ws-stat"><strong>${st.running}</strong><span>运行中</span><em>${ic('activity', '', 15)}</em></div>
      <div class="dfw-ws-stat"><strong>${st.tasks.length}</strong><span>未归档任务</span><em>${ic('list', '', 15)}</em></div>
      <div class="dfw-ws-stat"><strong>${st.pendingPlans.length}</strong><span>待投计划</span><em>${ic('clock', '', 15)}</em></div>
      <div class="dfw-ws-stat"><strong>${st.activeConclusions.length}</strong><span>活跃结论</span><em>${ic('quote', '', 15)}</em></div>
      <div class="dfw-ws-stat"><strong>${st.openMemos.length}</strong><span>未完成备忘</span><em>${ic('note', '', 15)}</em></div>
    </div>
    <div class="dfw-ws-grid">
      <section class="dfw-ws-card dfw-ws-tasks">
        <div class="dfw-ws-card-head"><div><div class="dfw-card-eyebrow">${ic('list', '', 12)} TASKS</div><h3>项目任务</h3></div><button type="button" class="dfw-textlink" data-action="project-open-tasks" data-id="${esc(project.id)}">全部 ${st.tasks.length} ${ic('arrowRight', '', 12)}</button></div>
        ${recentTasks.length ? `<div class="dfw-ws-tasklist">${recentTasks.map((t) => {
          const life = lifecycleMeta(t);
          const info = predictionInfo(t);
          return `<button type="button" class="dfw-ws-task" data-action="task-open" data-id="${esc(t.id)}"><span class="dfw-ws-task-dot dfw-tone-bg-${esc(life.tone)}"></span><span class="dfw-ws-task-main"><strong>${esc(t.job?.name || t.id)}</strong><em>#${esc(t.id)} · ${esc(t.job?.stage || t.topic || '—')}</em></span><span class="dfw-ws-task-state dfw-tone-${esc(life.tone)}">${esc(life.label)}${info.key === 'estimated' && t.prediction?.etaMs ? ` · ${esc(fmtRemaining(info.remaining))} 后` : ''}</span>${ic('arrowRight', '', 14)}</button>`;
        }).join('')}</div>` : `<div class="dfw-ws-empty">${ic('inbox', '', 20)}<span>这个项目还没有未归档任务。</span></div>`}
        ${active.length > recentTasks.length ? `<div class="dfw-ws-more">还有 ${active.length - recentTasks.length} 个任务，在任务台账中查看全部。</div>` : ''}
      </section>
      <div class="dfw-ws-side">
        <section class="dfw-ws-card">
          <div class="dfw-ws-card-head"><div><div class="dfw-card-eyebrow">${ic('clock', '', 12)} QUEUE</div><h3>待投计划</h3></div><button type="button" class="dfw-textlink" data-action="project-open-tasks" data-id="${esc(project.id)}">去队列 ${ic('arrowRight', '', 12)}</button></div>
          ${plans.length ? `<div class="dfw-ws-minilist">${plans.slice(0, 4).map((p) => `<button type="button" class="dfw-ws-mini" data-action="plan-edit" data-id="${esc(p.id)}"><span class="dfw-ws-mini-ic">${ic('clock', '', 14)}</span><span><strong>${esc(p.title || '未命名计划')}</strong><em>${esc(p.cores ?? '—')} 核 · ${esc(p.topic || '未分主题')}</em></span></button>`).join('')}</div>` : `<div class="dfw-ws-empty dfw-ws-empty-sm">${ic('check', '', 18)}<span>没有待投递计划。</span></div>`}
        </section>
        <section class="dfw-ws-card">
          <div class="dfw-ws-card-head"><div><div class="dfw-card-eyebrow">${ic('quote', '', 12)} KNOWLEDGE</div><h3>最近结论与备忘</h3></div><button type="button" class="dfw-textlink" data-action="project-open-conclusions" data-id="${esc(project.id)}">结论 ${ic('arrowRight', '', 12)}</button></div>
          ${(conclusions.length || memos.length) ? `<div class="dfw-ws-minilist">${conclusions.map((c) => `<button type="button" class="dfw-ws-mini" data-action="conclusion-detail-open" data-id="${esc(c.id)}"><span class="dfw-ws-mini-ic dfw-tone-teal">${ic('quote', '', 14)}</span><span><strong>${esc(c.title || '未命名结论')}</strong><em>${esc(c.topic || '未分主题')} · ${esc(c.confidence || '待评估')}</em></span></button>`).join('')}${memos.map((m) => `<button type="button" class="dfw-ws-mini" data-action="memo-detail-open" data-id="${esc(m.id)}"><span class="dfw-ws-mini-ic">${ic('note', '', 14)}</span><span><strong>${esc(m.title || '未命名备忘')}</strong><em>未完成 · ${esc(m.topic || '随手记')}</em></span></button>`).join('')}</div>` : `<div class="dfw-ws-empty dfw-ws-empty-sm">${ic('sparkles', '', 18)}<span>还没有结论或备忘，从一次任务分析开始记录。</span></div>`}
        </section>
      </div>
    </div>
  </article>`;
}

/* ----------------------------------------------------------- project view */

function renderProjectsView(app) {
  const pu = ensureProjectUi(app);
  const { state } = app;
  const projects = activeProjectsSorted(state);
  const active = projects.filter((p) => p.status !== 'archived');
  const archived = projects.filter((p) => p.status === 'archived');
  const selected = projects.find((p) => p.id === pu.selectedId) || active[0] || projects[0] || null;
  const selectedArchived = !!selected && selected.status === 'archived';
  const openGroups = [
    ...active.map((p) => `<div class="dfw-tree-group dfw-tree-active" data-group="active">${explorerProjectRow(p, app, pu, false)}</div>`),
    ...(archived.length && pu.showArchived
      ? [`<div class="dfw-tree-group is-archived dfw-tree-archive-group" data-group="projects-archived"><div class="dfw-tree-sectionlabel">${ic('archive', '', 12)} 已归档项目 <em>${archived.length}</em></div>${archived.map((p) => explorerProjectRow(p, app, pu, true)).join('')}</div>`]
      : []),
  ].join('');
  const totalRunning = (state.tasks || []).filter((t) => !t.archivedAt && t.lifecycle?.status === 'running').length;
  const totalArchived = archived.length;
  const archivedTasks = (state.tasks || []).filter((t) => t.archivedAt).length;

  return `<div class="dfw-view dfw-view-projects">
    ${pageHead({
      eyebrow: 'PROJECTS / RESEARCH EXPLORER',
      title: '项目浏览器',
      sub: `${active.length} 个进行中项目 · ${totalRunning} 个运行中作业 · ${totalArchived} 个项目已归档。左侧展开研究项目与任务，右侧是该项目的工作区；归档不会删除数据与原文件。`,
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="projects-toggle-archived" aria-pressed="${pu.showArchived}">${ic('archive', '', 14)} ${pu.showArchived ? '隐藏已归档' : `显示已归档${archived.length ? `（${archived.length}）` : ''}`}</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="project-new">${ic('plus', '', 15)} 新建项目</button>`,
    })}
    <div class="dfw-explorer">
      <aside class="dfw-explorer-pane" aria-label="项目树">
        <div class="dfw-explorer-panehead"><div><div class="dfw-card-eyebrow">${ic('folder', '', 12)} EXPLORER</div><h2>研究工作区</h2></div><span class="dfw-explorer-total">${active.length + archived.length} 项目</span></div>
        <div class="dfw-explorer-filter"><label class="dfw-searchbox dfw-explorer-search">${ic('search', '', 14)}<input type="search" placeholder="搜索项目 / 任务…" value="${esc(pu.query || '')}" data-input="project-search" aria-label="搜索项目或任务" autocomplete="off" spellcheck="false" /></label></div>
        <div class="dfw-tree dfw-tree-scroll" role="tree" aria-label="项目与任务树">${openGroups || `<div class="dfw-tree-empty">${ic('folder', '', 18)}<span>还没有项目。点击右上角“新建项目”开始。</span></div>`}</div>
        <div class="dfw-explorer-foot">${ic('info', '', 13)}<span>点击项目查看工作区；点击箭头展开任务。已归档任务只出现在各自的“已归档任务”分组，可随时恢复。</span></div>
      </aside>
      <section class="dfw-explorer-detail" aria-label="项目工作区">
        ${selected ? renderProjectWorkspace(selected, app) : `<div class="dfw-card dfw-explorer-blank">${emptyState({ icon: 'folder', title: '还没有项目', text: '创建第一个研究项目，把现有任务、队列与结论收束到同一条研究主线。', actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="project-new">${ic('plus', '', 15)} 新建项目</button>` })}</div>`}
      </section>
    </div>
    <div class="dfw-project-rulecard">${ic('shield', '', 16)}<div><strong>归档规则</strong><span>项目或任务仍有运行中 / 排队中作业时不能归档；结束后才可归档项目。归档项目会收起在“已归档项目”中，归档任务会从活跃台账、对比台与风险统计中移除。结论可按研究主题独立归档；所有归档均可恢复，不删除源文件。${archivedTasks ? `当前共有 ${archivedTasks} 个已归档任务。` : ''}</span></div></div>
    ${renderProjectComposer(app)}
  </div>`;
}

/* ------------------------------------------------------- project composer */

function renderProjectComposer(app) {
  const pu = ensureProjectUi(app);
  const c = pu.composer;
  if (!c) return '';
  const { state } = app;
  const editing = c.mode === 'edit' && c.projectId;
  const p = editing ? (state.projects || []).find((x) => x.id === c.projectId) : null;
  const colors = DFW_PROJECT_COLORS;
  const dv = (k, fallback) => (c.defaults && Object.prototype.hasOwnProperty.call(c.defaults, k) ? c.defaults[k] : fallback);
  const currentColor = dv('color', p?.color || c.color || colors[(state.projects || []).length % colors.length]) || colors[(state.projects || []).length % colors.length];
  return `<div class="dfw-overlay dfw-overlay-composer" role="dialog" aria-modal="true" aria-label="${editing ? '编辑项目' : '新建项目'}">
    <button type="button" class="dfw-overlay-scrim" data-action="project-composer-close" aria-label="关闭项目编辑"></button>
    <div class="dfw-overlay-panel dfw-composer-panel dfw-composer-panel-sm">
      <div class="dfw-overlay-top"><button type="button" class="dfw-back" data-action="project-composer-close">${ic('arrowLeft', '', 16)} 返回项目</button><div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">PROJECT</span><button type="button" class="dfw-iconbtn" data-action="project-composer-close" aria-label="关闭项目编辑">${ic('close', '', 18)}</button></div></div>
      <div class="dfw-composer-head"><div class="dfw-eyebrow">${editing ? 'EDIT PROJECT' : 'NEW PROJECT'}</div><h2>${editing ? '编辑项目' : '新建项目'}</h2><p>项目是任务、待投递队列、结论与备忘的共同归属；归档不会删除任何数据。</p></div>
      <form class="dfw-form" data-form="project" autocomplete="off"><input type="hidden" name="id" value="${esc(p?.id || '')}" />
        <div class="dfw-form-grid">
          <label class="dfw-field dfw-field-wide"><span>项目名称 <em>必填 · 最多 60 字</em></span><input class="dfw-input" name="name" value="${esc(dv('name', p?.name || ''))}" maxlength="60" placeholder="例如：金属表面吸附研究" required /></label>
          <label class="dfw-field"><span>短名称 <em>用于泳道与标签 · 最多 6 字</em></span><input class="dfw-input" name="shortName" value="${esc(dv('shortName', p?.shortName || ''))}" maxlength="6" placeholder="例如：表面模型" /></label>
          <div class="dfw-field"><span>项目色</span><div class="dfw-colors" role="radiogroup" aria-label="项目色">${colors.map((col) => `<label class="dfw-coloropt" style="--pc:${col}"><input type="radio" name="color" value="${col}" ${col.toLowerCase() === String(currentColor).toLowerCase() ? 'checked' : ''} /><span></span></label>`).join('')}</div></div>
          <label class="dfw-field dfw-field-wide"><span>项目描述</span><textarea class="dfw-textarea" name="description" rows="4" maxlength="300" placeholder="研究对象、目标、当前阶段或归档说明…">${esc(dv('description', p?.description || ''))}</textarea></label>
        </div>
        ${pu.composerError ? `<div class="dfw-form-error" role="alert">${ic('alert', '', 15)} ${esc(pu.composerError)}</div>` : ''}
        <div class="dfw-form-foot"><div class="dfw-form-hint">${ic('info', '', 14)} <span>项目归档是可逆操作；只有没有运行中 / 排队任务的项目可以归档。</span></div><div class="dfw-form-actions"><button type="button" class="dfw-btn dfw-btn-ghost" data-action="project-composer-close">取消</button><button type="submit" class="dfw-btn dfw-btn-primary">${ic('check', '', 15)} ${editing ? '保存修改' : '创建项目'}</button></div></div>
      </form>
    </div>
  </div>`;
}


/* =========================================================================
 * Knowledge — conclusions ledger and personal memos
 * ========================================================================= */

const DFW_CONF_META = {
  high: { label: '高置信', tone: 'green' },
  medium: { label: '中置信', tone: 'blue' },
  low: { label: '低置信', tone: 'amber' },
  pending: { label: '待验证', tone: 'gray' },
};

function ensureConclusionUi(app) {
  if (!app.ui.conclusions) {
    app.ui.conclusions = { query: '', status: 'active', project: 'all', detailId: null, error: '', deleteArmed: false };
  }
  const cu = app.ui.conclusions;
  if (!cu.status) cu.status = 'active';
  if (!cu.project) cu.project = 'all';
  return cu;
}

function ensureMemoUi(app) {
  if (!app.ui.memos) app.ui.memos = { query: '', filter: 'open', project: 'all', detailId: null, error: '', deleteArmed: false };
  const mu = app.ui.memos;
  if (!mu.filter) mu.filter = 'open';
  if (!mu.project) mu.project = 'all';
  return mu;
}

function dfwProjectFilterOptions(state, current) {
  const opts = [{ value: 'all', label: '全部项目' }];
  [...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).forEach((p) => {
    opts.push({ value: p.id, label: `${p.name || p.id}${p.status === 'archived' ? '（已归档）' : ''}` });
  });
  opts.push({ value: 'unassigned', label: '未归属项目' });
  return opts;
}

function dfwProjectMatches(projectId, filter) {
  if (!filter || filter === 'all') return true;
  if (filter === 'unassigned') return !projectId;
  return projectId === filter;
}

function dfwConfidenceMeta(confidence) {
  return DFW_CONF_META[confidence] || DFW_CONF_META.pending;
}

function dfwParseTime(value) {
  if (typeof value === 'number') return value;
  const t = Date.parse(value || '');
  return Number.isFinite(t) ? t : 0;
}

function dfwTagPills(tags, cls = '') {
  const arr = Array.isArray(tags) ? tags : [];
  if (!arr.length) return '';
  return arr.slice(0, 8).map((t) => `<span class="dfw-tag ${cls}">${esc(t)}</span>`).join('');
}

function dfwAgentPromptForConclusion(c) {
  const bits = [`请审阅结论 ${c.id}「${c.title}」。`];
  if (c.projectId) bits.push(`所属项目：${c.projectId}。`);
  if (c.summary) bits.push(`当前摘要：\n${c.summary}`);
  if (Array.isArray(c.evidenceJobIds) && c.evidenceJobIds.length) bits.push(`证据作业：${c.evidenceJobIds.join('、')}。`);
  bits.push('请基于当前上下文与证据，指出结论中需要核实或补强的部分，并给出一段可直接替换的更新版摘要。保留不确定性，不要编造未提供的数据。');
  return bits.join('\n');
}

/* -------------------------------------------------------------- conclusions */

function evidenceJobChips(c, app) {
  const ids = Array.isArray(c.evidenceJobIds) ? c.evidenceJobIds : [];
  if (!ids.length) return '<span class="dfw-muted-text">暂无挂接证据作业</span>';
  const tasks = app.state.tasks || [];
  return ids.map((id) => {
    const t = tasks.find((x) => x.id === id);
    if (!t) return `<span class="dfw-evidence-chip is-missing">${ic('atom', '', 12)} ${esc(id)}</span>`;
    const running = t.lifecycle?.status === 'running';
    return `<button type="button" class="dfw-evidence-chip ${running ? 'is-running' : ''}" data-action="task-open" data-id="${esc(t.id)}" title="查看证据作业 ${esc(t.job?.name || t.id)}">${ic('atom', '', 12)} <span>${esc(t.job?.name || t.id)}</span></button>`;
  }).join('');
}

function conclusionMatches(c, query, app) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return true;
  const taskNames = (c.evidenceJobIds || []).map((id) => {
    const t = (app.state.tasks || []).find((x) => x.id === id);
    return t ? `${t.id} ${t.job?.name || ''}` : id;
  }).join(' ');
  const hay = [c.id, c.title, c.summary, c.topic, c.projectId, ...(c.tags || []), taskNames].filter(Boolean).join(' ').toLowerCase();
  return q.split(/\s+/).every((word) => hay.includes(word));
}

function conclusionCard(c, app) {
  const archived = c.status === 'archived';
  const conf = dfwConfidenceMeta(c.confidence);
  const p = (app.state.projects || []).find((x) => x.id === c.projectId);
  const updated = dfwParseTime(c.updatedAt || c.createdAt);
  const threads = (app.state.threads || []).filter((t) => t.contextType === 'conclusion' && t.contextId === c.id).length;
  const summary = String(c.summary || '').trim();
  const projectBadge = p
    ? projectChip(p)
    : (c.projectId ? badge(c.projectId, 'gray') : badge('未归属项目', 'gray'));
  return `<article class="dfw-card dfw-conc-card ${archived ? 'is-archived' : ''}" style="--pc:${safeColor(p?.color || '#475569')}">
    <div class="dfw-conc-top">
      <div class="dfw-conc-badges">
        ${dotBadge(conf.label, conf.tone)}
        ${archived ? badge('已归档', 'gray') : ''}
        <span class="dfw-conc-id">${esc(c.id)}</span>
      </div>
      <button type="button" class="dfw-iconbtn dfw-conc-archivebtn" data-action="${archived ? 'conclusion-restore' : 'conclusion-archive'}" data-id="${esc(c.id)}" title="${archived ? '恢复到活跃结论' : '归档结论'}" aria-label="${archived ? '恢复结论' : '归档结论'}">${ic(archived ? 'restore' : 'archive', '', 15)}</button>
    </div>
    <button type="button" class="dfw-conc-titlebtn" data-action="conclusion-detail-open" data-id="${esc(c.id)}">
      <span class="dfw-conc-title">${esc(c.title || '未命名结论')}</span>
    </button>
    <p class="dfw-conc-summary">${summary ? esc(shortText(summary, 240)) : '<em>还没有摘要。打开详情，把结论、适用条件与不确定性写清楚。</em>'}</p>
    <div class="dfw-conc-meta">
      <span class="dfw-conc-meta-item">${projectBadge}</span>
      ${c.topic ? `<span class="dfw-topic-tag">${ic('flask', '', 12)} ${esc(c.topic)}</span>` : ''}
    </div>
    ${(c.tags || []).length ? `<div class="dfw-tagrow">${dfwTagPills(c.tags)}</div>` : ''}
    <div class="dfw-conc-evidence">
      <span class="dfw-conc-evlabel">${ic('atom', '', 13)} 证据作业</span>
      <div class="dfw-evidence-row">${evidenceJobChips(c, app)}</div>
    </div>
    <div class="dfw-conc-foot">
      <span class="dfw-conc-update">${ic('clock', '', 13)} ${updated ? esc(fmtWhen(updated, app.now)) + ' 更新' : '尚未更新'}${threads ? ` · ${ic('message', '', 12)} ${threads} 段对话` : ''}</span>
      <div class="dfw-conc-actions">
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="conclusion-agent" data-id="${esc(c.id)}">${ic('sparkles', '', 14)} Agent 完善</button>
        <button type="button" class="dfw-btn ${archived ? 'dfw-btn-ghost' : 'dfw-btn-primary'} dfw-btn-sm" data-action="conclusion-detail-open" data-id="${esc(c.id)}">${ic('edit', '', 14)} ${archived ? '查看 / 恢复' : '打开详情'}</button>
      </div>
    </div>
  </article>`;
}

function renderConclusionsView(app) {
  const cu = ensureConclusionUi(app);
  const { state, now } = app;
  const all = [...(state.conclusions || [])];
  const activeCount = all.filter((c) => c.status !== 'archived').length;
  const archivedCount = all.length - activeCount;
  const counts = { active: activeCount, archived: archivedCount, all: all.length };
  const statusFiltered = all.filter((c) => cu.status === 'all' || (cu.status === 'active' ? c.status !== 'archived' : c.status === 'archived'));
  const filtered = statusFiltered
    .filter((c) => dfwProjectMatches(c.projectId, cu.project) && conclusionMatches(c, cu.query, app))
    .sort((a, b) => dfwParseTime(b.updatedAt || b.createdAt) - dfwParseTime(a.updatedAt || a.createdAt));
  const defaultStatus = cu.status === 'active' && !cu.query && cu.project === 'all';
  const tabs = [
    { key: 'active', label: '活跃结论', count: activeCount },
    { key: 'archived', label: '已归档', count: archivedCount },
    { key: 'all', label: '全部', count: all.length },
  ];
  const projectOptions = dfwProjectFilterOptions(state, cu.project);
  let listHtml = '';
  if (!all.length) {
    listHtml = `<div class="dfw-card">${emptyState({
      icon: 'quote', title: '还没有结论台账',
      text: '把一次分析的判断、证据作业和适用条件存成结论。之后可以在详情里继续修改，也可以让 Agent 给出一段更新版摘要。',
      actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="conclusion-new">${ic('plus', '', 15)} 新建第一条结论</button>`,
    })}</div>`;
  } else if (!filtered.length) {
    listHtml = `<div class="dfw-card">${emptyState({
      icon: 'search', title: '没有符合条件的结论',
      text: '换个关键词，或切换到其他状态 / 项目查看。已归档的结论可以随时恢复。',
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="conclusion-filter-reset">清除筛选</button>`,
    })}</div>`;
  } else {
    listHtml = `<div class="dfw-conc-grid">${filtered.map((c) => conclusionCard(c, app)).join('')}</div>`;
  }
  const summaryLine = cu.status === 'archived'
    ? `共 ${archivedCount} 条已归档结论，仍可检索与恢复。`
    : `共 ${activeCount} 条活跃结论；独立于项目归档，随时可以收起或恢复。`;
  return `<div class="dfw-view dfw-view-conclusions">
    ${pageHead({
      eyebrow: 'CONCLUSIONS / EVIDENCE LEDGER',
      title: '结论台账',
      sub: '把判断、证据作业与不确定性放在同一张卡片里。结论可在详情页持续修改，可独立归档；Agent 给出的更新可回填为新的摘要。',
      actions: `<button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="conclusion-new">${ic('plus', '', 15)} 新建结论</button>`,
    })}
    <div class="dfw-knowledge-stats">
      <div class="dfw-card dfw-kstat"><span class="dfw-kstat-icon dfw-tone-green">${ic('shield', '', 17)}</span><div><strong>${all.filter((c) => c.status !== 'archived' && c.confidence === 'high').length}</strong><span>高置信活跃结论</span></div></div>
      <div class="dfw-card dfw-kstat"><span class="dfw-kstat-icon dfw-tone-blue">${ic('quote', '', 17)}</span><div><strong>${activeCount}</strong><span>活跃结论总数</span></div></div>
      <div class="dfw-card dfw-kstat"><span class="dfw-kstat-icon dfw-tone-gray">${ic('archive', '', 17)}</span><div><strong>${archivedCount}</strong><span>独立归档</span></div></div>
      <div class="dfw-card dfw-kstat"><span class="dfw-kstat-icon dfw-tone-violet">${ic('message', '', 17)}</span><div><strong>${(state.threads || []).filter((t) => t.contextType === 'conclusion').length}</strong><span>结论对话线程</span></div></div>
    </div>
    <div class="dfw-card dfw-knowledge-toolbar">
      <div class="dfw-segment" role="tablist" aria-label="结论状态筛选">${tabs.map((t) => `<button type="button" role="tab" aria-selected="${cu.status === t.key}" class="dfw-segment-btn ${cu.status === t.key ? 'is-active' : ''}" data-action="conclusion-status" data-value="${t.key}">${esc(t.label)}<span>${t.count}</span></button>`).join('')}</div>
      <div class="dfw-knowledge-toolbar-right">
        <label class="dfw-searchbox">${ic('search', '', 15)}<input id="dfw-conclusion-search" type="search" placeholder="搜索结论、标签或证据作业…" value="${esc(cu.query)}" data-ui="conclusion-search" aria-label="搜索结论" autocomplete="off" spellcheck="false" /></label>
        ${selectHtml('conclusionProject', projectOptions, cu.project, 'data-change="conclusion-project" aria-label="按项目筛选结论"')}
      </div>
    </div>
    <div class="dfw-knowledge-summaryline"><span>${esc(summaryLine)}</span>${filtered.length !== all.length ? `<span>当前显示 <strong>${filtered.length}</strong> 条</span>` : ''}</div>
    ${listHtml}
    <div class="dfw-knowledge-footnote">${ic('shield', '', 14)} <span>归档结论不会参与活跃视图与待办提醒，但仍保留完整摘要、证据与对话引用。证据作业会随同步更新状态；结论本身只由你或经你确认的 Agent 写入。</span></div>
    ${renderConclusionDetailOverlay(app)}
  </div>`;
}

function renderConclusionDetailOverlay(app) {
  const cu = ensureConclusionUi(app);
  if (!cu.detailId) return '';
  const isNew = cu.detailId === 'new';
  const { state, now } = app;
  const existing = isNew ? null : (state.conclusions || []).find((c) => c.id === cu.detailId);
  if (!isNew && !existing) return '';
  const baseConclusion = existing || {
    id: '', title: '', summary: '', projectId: '', topic: '', tags: [], confidence: 'pending', status: 'active', evidenceJobIds: [],
  };
  // A reply brought over from the Agent drawer is a draft only: it is merged
  // for this view and never persisted until the human presses Save.
  const agentDraft = cu.pendingDraft && String(cu.pendingDraft.id) === String(cu.detailId) ? (cu.pendingDraft.patch || null) : null;
  const c = agentDraft ? { ...baseConclusion, ...agentDraft } : baseConclusion;
  const isArchived = c.status === 'archived';
  const projectOptions = [{ value: '', label: '未归属项目' }, ...[...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).map((p) => ({ value: p.id, label: `${p.name}${p.status === 'archived' ? '（已归档）' : ''}` }))];
  const confidenceOptions = [
    { value: 'high', label: '高置信 — 证据充分，可据此决策' },
    { value: 'medium', label: '中置信 — 方向明确，仍有关键验证' },
    { value: 'low', label: '低置信 — 仅为初步线索' },
    { value: 'pending', label: '待验证 — 等待新证据或复核' },
  ];
  const tasks = [...(state.tasks || [])].sort((a, b) => {
    const rank = { running: 0, pending: 1, ended: 2 };
    return (rank[a.lifecycle?.status] ?? 3) - (rank[b.lifecycle?.status] ?? 3) || String(a.job?.name || '').localeCompare(String(b.job?.name || ''));
  });
  const selectedEvidence = new Set(c.evidenceJobIds || []);
  const evidenceHtml = tasks.length ? tasks.map((t) => {
    const running = t.lifecycle?.status === 'running';
    return `<label class="dfw-evidence-option ${running ? 'is-running' : ''}">
      <input type="checkbox" name="evidenceJobIds" value="${esc(t.id)}" ${selectedEvidence.has(t.id) ? 'checked' : ''} />
      <span class="dfw-evidence-option-dot"></span>
      <span class="dfw-evidence-option-name">${esc(t.job?.name || t.id)}</span>
      <span class="dfw-evidence-option-meta">${esc(t.id)}${running ? ' · 运行中' : t.lifecycle?.status === 'ended' ? ' · 已结束' : ''}</span>
    </label>`;
  }).join('') : `<div class="dfw-form-hint">当前还没有任务，可先保存结论，之后挂接证据。</div>`;
  const updated = existing ? fmtDateTime(dfwParseTime(existing.updatedAt || existing.createdAt)) : '';
  return `<div class="dfw-overlay dfw-overlay-composer dfw-knowledge-overlay" role="dialog" aria-modal="true" aria-label="${isNew ? '新建结论' : '结论详情'}">
    <button type="button" class="dfw-overlay-scrim" data-action="conclusion-detail-close" aria-label="关闭结论详情"></button>
    <div class="dfw-overlay-panel dfw-knowledge-panel">
      <div class="dfw-overlay-top">
        <button type="button" class="dfw-back" data-action="conclusion-detail-close">${ic('arrowLeft', '', 16)} 返回结论台账</button>
        <div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">${isNew ? 'NEW CONCLUSION' : `CONCLUSION · ${esc(c.id)}`}</span><button type="button" class="dfw-iconbtn" data-action="conclusion-detail-close" aria-label="关闭结论详情">${ic('close', '', 18)}</button></div>
      </div>
      <form class="dfw-form dfw-knowledge-form" id="dfw-conclusion-form" data-form="conclusion" autocomplete="off">
        <input type="hidden" name="id" value="${esc(existing?.id || '')}" />
        <div class="dfw-knowledge-head">
          <div class="dfw-eyebrow">${isNew ? 'WRITE IT DOWN' : 'EDIT &amp; EVIDENCE'}</div>
          <div class="dfw-knowledge-headrow">
            <h2>${isNew ? '新建结论' : '结论详情'}</h2>
            <div class="dfw-knowledge-headbadges">${existing ? dotBadge(dfwConfidenceMeta(c.confidence).label, dfwConfidenceMeta(c.confidence).tone) : badge('草稿', 'gray')}${existing ? (isArchived ? badge('已归档', 'gray') : badge('活跃', 'blue')) : ''}</div>
          </div>
          <p>${isNew ? '先写下你当前愿意背书的判断，再挂上证据作业；之后可以在详情里继续修正。' : `最后更新：${esc(updated || '—')}${isArchived && c.archivedAt ? ` · 归档于 ${esc(fmtDateTime(dfwParseTime(c.archivedAt)))}` : ''}`}</p>
        </div>
        ${cu.error ? `<div class="dfw-form-error" role="alert">${ic('alert', '', 15)} ${esc(cu.error)}</div>` : ''}
        ${agentDraft ? `<div class="dfw-agent-draftnote" role="status">${ic('sparkles', '', 15)} <span><strong>来自 Agent 的草稿已带入。</strong> 还没有写入结论台账——请先审阅、修改，再点击「${isNew ? '保存结论' : '保存修改'}」；点取消不会保存。</span></div>` : ''}
        <label class="dfw-field dfw-field-title"><span>结论标题 <em>必填 · 最多 120 字</em></span><input class="dfw-input dfw-title-input" name="title" data-ui="conclusion-title" value="${esc(c.title)}" maxlength="120" placeholder="一句话说清判断，例如：该位点更有利于目标中间体生成" required /></label>
        <div class="dfw-form-grid">
          <label class="dfw-field"><span>所属项目</span>${selectHtml('projectId', projectOptions, c.projectId || '', '')}</label>
          <label class="dfw-field"><span>课题 / 主题</span><input class="dfw-input" name="topic" value="${esc(c.topic || '')}" maxlength="80" placeholder="例如：C–C 偶联 · 界面水" /></label>
          <label class="dfw-field"><span>置信度</span>${selectHtml('confidence', confidenceOptions, c.confidence || 'pending', '')}</label>
          <label class="dfw-field"><span>标签 <em>逗号分隔</em></span><input class="dfw-input" name="tags" value="${esc((c.tags || []).join(', '))}" placeholder="例如：C2, 界面水, 待复核" /></label>
        </div>
        <label class="dfw-field dfw-field-wide"><span>结论摘要与适用条件 <em>判断、证据、边界与不确定性</em></span><textarea class="dfw-textarea dfw-knowledge-textarea" name="summary" data-ui="conclusion-summary" rows="10" placeholder="写下你愿意背书的版本：观察到什么、由哪些计算支撑、在什么条件下成立、哪里还不确定、下一步怎么验证…">${esc(c.summary || '')}</textarea></label>
        <div class="dfw-field dfw-field-wide">
          <div class="dfw-fieldlabel"><span>证据作业 <em>可多选 · 点按名称可之后在任务台账查看详情</em></span></div>
          <div class="dfw-evidence-picker" role="group" aria-label="选择证据作业">${evidenceHtml}</div>
        </div>
        ${cu.deleteArmed && existing ? `<div class="dfw-confirmbar" role="alert">
          <div class="dfw-confirmbar-text">${ic('alert', '', 16)} <span>确认永久删除结论 <strong>${esc(existing.id)}</strong>？摘要与证据关联会一起移除，关联的 Agent 对话线程仍保留。</span></div>
          <div class="dfw-confirmbar-actions"><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="conclusion-delete-cancel">先保留</button><button type="button" class="dfw-btn dfw-btn-danger dfw-btn-sm" data-action="conclusion-delete-confirm" data-id="${esc(existing.id)}">${ic('trash', '', 14)} 永久删除</button></div>
        </div>` : ''}
        <div class="dfw-form-foot dfw-knowledge-foot">
          <div class="dfw-knowledge-foot-left">
            ${existing ? (isArchived
              ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="conclusion-restore" data-id="${esc(existing.id)}">${ic('restore', '', 14)} 恢复为活跃结论</button>`
              : `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="conclusion-archive" data-id="${esc(existing.id)}">${ic('archive', '', 14)} 归档结论</button>`) : ''}
            ${existing ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="conclusion-delete-ask" data-id="${esc(existing.id)}">${ic('trash', '', 14)} 删除</button>` : ''}
          </div>
          <div class="dfw-form-actions">
            ${existing ? `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="conclusion-agent" data-id="${esc(existing.id)}" title="先保存当前编辑，再打开 Agent 对话">${ic('sparkles', '', 15)} 让 Agent 完善</button>` : ''}
            <button type="button" class="dfw-btn dfw-btn-ghost" data-action="conclusion-detail-close">取消</button>
            <button type="submit" class="dfw-btn dfw-btn-primary">${ic('check', '', 15)} ${isNew ? '保存结论' : '保存修改'}</button>
          </div>
        </div>
        ${isNew ? `<div class="dfw-form-hint dfw-knowledge-hint">${ic('info', '', 14)} <span>保存后可在详情中直接让 Agent 审阅；它的回复不会自动覆盖当前摘要，需要你在对话抽屉里点选「带入结论详情审阅」并人工保存。</span></div>` : ''}
      </form>
    </div>
  </div>`;
}

/* -------------------------------------------------------------------- memos */

function memoMatches(m, query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return true;
  const hay = [m.id, m.title, m.body, ...(m.tags || [])].filter(Boolean).join(' ').toLowerCase();
  return q.split(/\s+/).every((word) => hay.includes(word));
}

function memoCard(m, app) {
  const done = Boolean(m.done);
  const p = (app.state.projects || []).find((x) => x.id === m.projectId);
  const ts = dfwParseTime(m.updatedAt || m.createdAt);
  const body = String(m.body || '').trim();
  return `<article class="dfw-memo-item ${done ? 'is-done' : ''}" style="--pc:${safeColor(p?.color || '#64748b')}">
    <button type="button" class="dfw-memo-check ${done ? 'is-checked' : ''}" data-action="memo-toggle" data-id="${esc(m.id)}" aria-pressed="${done}" aria-label="${done ? '标记为未完成' : '标记为已完成'}：${esc(m.title)}" title="${done ? '标记为未完成' : '标记为已完成'}">${done ? ic('check', '', 15) : ''}</button>
    <button type="button" class="dfw-memo-mainbtn" data-action="memo-detail-open" data-id="${esc(m.id)}" aria-label="打开备忘：${esc(m.title)}">
      <span class="dfw-memo-title">${esc(m.title || '未命名备忘')}</span>
      ${body ? `<span class="dfw-memo-preview">${esc(shortText(body, 150))}</span>` : ''}
      <span class="dfw-memo-meta">${p ? projectChip(p) : (m.projectId ? badge(m.projectId, 'gray') : '')}${dfwTagPills(m.tags)}<span class="dfw-memo-time">${ic('clock', '', 12)} ${done && m.doneAt ? `完成于 ${esc(fmtWhen(dfwParseTime(m.doneAt), app.now))}` : `${esc(fmtWhen(ts, app.now))} 更新`}</span></span>
    </button>
    <button type="button" class="dfw-iconbtn dfw-memo-editbtn" data-action="memo-detail-open" data-id="${esc(m.id)}" title="打开并编辑备忘" aria-label="编辑备忘 ${esc(m.title)}">${ic('edit', '', 16)}</button>
  </article>`;
}

function renderMemoAside(app, all, doneCount, openCount, projectFiltered) {
  const { state } = app;
  const percent = all.length ? Math.round((doneCount / all.length) * 100) : 0;
  const projects = [...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  const rows = projects.map((p) => {
    const items = all.filter((m) => m.projectId === p.id);
    if (!items.length) return '';
    const open = items.filter((m) => !m.done).length;
    return `<div class="dfw-memo-prow"><span class="dfw-memo-pname">${projectChip(p)}</span><span class="dfw-memo-pcount"><strong>${open}</strong> 未完成 / ${items.length}</span></div>`;
  }).join('');
  const unassigned = all.filter((m) => !m.projectId).length;
  return `<aside class="dfw-memo-aside">
    <div class="dfw-card dfw-memo-progress">
      <div class="dfw-card-eyebrow">${ic('activity', '', 13)} RHYTHM</div>
      <h3>完成节奏</h3>
      <div class="dfw-memo-big"><strong>${doneCount}</strong><span>/ ${all.length} 条已勾选</span></div>
      <div class="dfw-memo-probar" aria-label="备忘完成比例 ${percent}%"><span style="width:${percent}%"></span></div>
      <div class="dfw-memo-prolegend"><span><i class="open"></i>未完成 ${openCount}</span><span><i class="done"></i>已完成 ${doneCount}</span></div>
      <p class="dfw-memo-prohint">${openCount ? '先挑一件 10 分钟内能推进的小事完成，再回到计算。' : '清单已经清空。可以写下一条真正需要记住的事。'}</p>
    </div>
    <div class="dfw-card dfw-memo-byproject">
      <div class="dfw-card-eyebrow">${ic('layers', '', 13)} BY PROJECT</div>
      <h3>按项目分布</h3>
      ${rows || unassigned ? `<div class="dfw-memo-prows">${rows}${unassigned ? `<div class="dfw-memo-prow"><span class="dfw-memo-pname">${badge('未归属项目', 'gray')}</span><span class="dfw-memo-pcount"><strong>${all.filter((m) => !m.projectId && !m.done).length}</strong> 未完成 / ${unassigned}</span></div>` : ''}</div>` : `<p class="dfw-memo-prohint">还没有挂到项目下的备忘。</p>`}
      ${projectFiltered ? `<div class="dfw-memo-filterhint">${ic('filter', '', 12)} 当前列表仅看所选项目</div>` : ''}
    </div>
    <div class="dfw-card dfw-memo-tip">
      <div class="dfw-memo-tip-icon">${ic('note', '', 18)}</div>
      <div><strong>写小一点，记久一点。</strong><span>每条备忘只放一件可执行的事；需要长分析的内容放进结论台账，再在这里留一个动作。</span></div>
    </div>
  </aside>`;
}

function renderMemosView(app) {
  const mu = ensureMemoUi(app);
  const { state } = app;
  const all = [...(state.memos || [])];
  const doneCount = all.filter((m) => m.done).length;
  const openCount = all.length - doneCount;
  const counts = { open: openCount, done: doneCount, all: all.length };
  const tabs = [
    { key: 'open', label: '待完成', count: openCount },
    { key: 'done', label: '已完成', count: doneCount },
    { key: 'all', label: '全部', count: all.length },
  ];
  const filtered = all
    .filter((m) => (mu.filter === 'open' ? !m.done : mu.filter === 'done' ? m.done : true))
    .filter((m) => dfwProjectMatches(m.projectId, mu.project) && memoMatches(m, mu.query))
    .sort((a, b) => {
      if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1;
      if (a.done && b.done) return dfwParseTime(b.doneAt || b.updatedAt) - dfwParseTime(a.doneAt || a.updatedAt);
      return dfwParseTime(b.updatedAt || b.createdAt) - dfwParseTime(a.updatedAt || a.createdAt);
    });
  const projectOptions = dfwProjectFilterOptions(state, mu.project);
  let listHtml = '';
  if (!all.length) {
    listHtml = `<div class="dfw-card">${emptyState({
      icon: 'note', title: '还没有个人备忘',
      text: '记下稍后要做的一件小事。列表里可以直接勾选完成，打开详情可以继续修改标题、正文与归属项目。',
      actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="memo-new">${ic('plus', '', 15)} 新建第一条备忘</button>`,
    })}</div>`;
  } else if (!filtered.length) {
    listHtml = `<div class="dfw-card">${emptyState({
      icon: 'search', title: '没有符合条件的备忘',
      text: '换一个筛选或搜索词。已完成的备忘仍保留在「已完成」与「全部」里。',
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="memo-filter-reset">清除筛选</button>`,
    })}</div>`;
  } else {
    listHtml = `<div class="dfw-memo-list">${filtered.map((m) => memoCard(m, app)).join('')}</div>`;
  }
  return `<div class="dfw-view dfw-view-memos">
    ${pageHead({
      eyebrow: 'PERSONAL MEMOS / SMALL STEPS',
      title: '个人备忘',
      sub: '把想法先落成一条轻量待办：在列表外直接勾选完成，在详情里编辑正文、标签与所属项目。未完成项会留在首页提醒。',
      actions: `<button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="memo-new">${ic('plus', '', 15)} 新建备忘</button>`,
    })}
    <div class="dfw-memo-headline">
      <div class="dfw-memo-headline-left"><span class="dfw-memo-headline-dot"></span><span>${openCount ? `还有 <strong>${openCount}</strong> 件事在等你` : '这一批已经完成，可以写下一条新的'}</span></div>
      <div class="dfw-memo-headline-right">${ic('clock', '', 13)} ${esc(fmtDateLabel(app.now))}</div>
    </div>
    <div class="dfw-memo-grid">
      <div class="dfw-memo-main">
        <div class="dfw-card dfw-memo-toolbar">
          <div class="dfw-segment" role="tablist" aria-label="备忘状态筛选">${tabs.map((t) => `<button type="button" role="tab" aria-selected="${mu.filter === t.key}" class="dfw-segment-btn ${mu.filter === t.key ? 'is-active' : ''}" data-action="memo-filter" data-value="${t.key}">${esc(t.label)}<span>${t.count}</span></button>`).join('')}</div>
          <div class="dfw-memo-toolbar-right">
            <label class="dfw-searchbox">${ic('search', '', 15)}<input id="dfw-memo-search" type="search" placeholder="搜索备忘标题、正文或标签…" value="${esc(mu.query)}" data-ui="memo-search" aria-label="搜索备忘" autocomplete="off" spellcheck="false" /></label>
            ${selectHtml('memoProject', projectOptions, mu.project, 'data-change="memo-project" aria-label="按项目筛选备忘"')}
          </div>
        </div>
        ${listHtml}
        <div class="dfw-memo-footnote">${ic('info', '', 14)} <span>列表里的方框只切换完成状态，不改正文；点标题或正文区域进入详情修改。勾选完成会记录完成时间。</span></div>
      </div>
      ${renderMemoAside(app, all, doneCount, openCount, mu.project !== 'all')}
    </div>
    ${renderMemoDetailOverlay(app)}
  </div>`;
}

function renderMemoDetailOverlay(app) {
  const mu = ensureMemoUi(app);
  if (!mu.detailId) return '';
  const isNew = mu.detailId === 'new';
  const { state } = app;
  const existing = isNew ? null : (state.memos || []).find((m) => m.id === mu.detailId);
  if (!isNew && !existing) return '';
  const baseMemo = existing || { id: '', title: '', body: '', tags: [], projectId: '', done: false, createdAt: null, updatedAt: null, doneAt: null };
  const memoDraft = mu.pendingDraft && String(mu.pendingDraft.id) === String(mu.detailId) ? mu.pendingDraft.patch : null;
  const m = memoDraft ? { ...baseMemo, ...memoDraft } : baseMemo;
  const projectOptions = [{ value: '', label: '未归属项目' }, ...[...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).map((p) => ({ value: p.id, label: `${p.name}${p.status === 'archived' ? '（已归档）' : ''}` }))];
  return `<div class="dfw-overlay dfw-overlay-composer dfw-knowledge-overlay" role="dialog" aria-modal="true" aria-label="${isNew ? '新建备忘' : '备忘详情'}">
    <button type="button" class="dfw-overlay-scrim" data-action="memo-detail-close" aria-label="关闭备忘详情"></button>
    <div class="dfw-overlay-panel dfw-knowledge-panel dfw-memo-panel">
      <div class="dfw-overlay-top">
        <button type="button" class="dfw-back" data-action="memo-detail-close">${ic('arrowLeft', '', 16)} 返回个人备忘</button>
        <div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">${isNew ? 'NEW MEMO' : `MEMO · ${esc(m.id)}`}</span><button type="button" class="dfw-iconbtn" data-action="memo-detail-close" aria-label="关闭备忘详情">${ic('close', '', 18)}</button></div>
      </div>
      <form class="dfw-form dfw-knowledge-form" id="dfw-memo-form" data-form="memo" autocomplete="off">
        <input type="hidden" name="id" value="${esc(existing?.id || '')}" />
        <div class="dfw-knowledge-head">
          <div class="dfw-eyebrow">${isNew ? 'CAPTURE THE NEXT STEP' : 'EDIT &amp; CHECK OFF'}</div>
          <div class="dfw-knowledge-headrow"><h2>${isNew ? '新建备忘' : esc(m.title || '未命名备忘')}</h2><div class="dfw-knowledge-headbadges">${existing ? (m.done ? badge('已完成', 'green') : badge('待完成', 'amber')) : badge('草稿', 'gray')}</div></div>
          <p>${isNew ? '写得具体一点：下一步动作、触发时机或要记住的边界。' : `创建于 ${esc(fmtDateTime(dfwParseTime(m.createdAt)))} · 更新于 ${esc(fmtDateTime(dfwParseTime(m.updatedAt)))}${m.doneAt ? ` · 完成于 ${esc(fmtDateTime(dfwParseTime(m.doneAt)))}` : ''}`}</p>
        </div>
        ${mu.error ? `<div class="dfw-form-error" role="alert">${ic('alert', '', 15)} ${esc(mu.error)}</div>` : ''}
        <label class="dfw-field dfw-field-title"><span>备忘标题 <em>必填 · 最多 120 字</em></span><input class="dfw-input dfw-title-input" name="title" value="${esc(m.title)}" maxlength="120" placeholder="例如：核对关键结构的 Bader 电荷" required /></label>
        <div class="dfw-form-grid">
          <label class="dfw-field"><span>所属项目</span>${selectHtml('projectId', projectOptions, m.projectId || '', '')}</label>
          <label class="dfw-field"><span>标签 <em>逗号分隔</em></span><input class="dfw-input" name="tags" value="${esc((m.tags || []).join(', '))}" placeholder="例如：计算, 复核, 本周" /></label>
        </div>
        <label class="dfw-field dfw-field-wide"><span>备忘正文 <em>操作步骤、上下文或提醒</em></span><textarea class="dfw-textarea dfw-knowledge-textarea" name="body" rows="9" placeholder="下一步做什么、在哪里做、做到什么程度算完成…">${esc(m.body || '')}</textarea></label>
        ${existing ? `<label class="dfw-memo-donefield"><input type="checkbox" name="done" ${m.done ? 'checked' : ''} /><span class="dfw-memo-donemark">${ic('check', '', 13)}</span><span><strong>已完成</strong><em>勾选后会记录完成时间，并把这条备忘从待完成列表收起。</em></span></label>` : ''}
        ${mu.deleteArmed && existing ? `<div class="dfw-confirmbar" role="alert">
          <div class="dfw-confirmbar-text">${ic('alert', '', 16)} <span>确认永久删除备忘 <strong>${esc(existing.id)}</strong>？删除后无法恢复。</span></div>
          <div class="dfw-confirmbar-actions"><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="memo-delete-cancel">先保留</button><button type="button" class="dfw-btn dfw-btn-danger dfw-btn-sm" data-action="memo-delete-confirm" data-id="${esc(existing.id)}">${ic('trash', '', 14)} 永久删除</button></div>
        </div>` : ''}
        <div class="dfw-form-foot dfw-knowledge-foot">
          <div class="dfw-knowledge-foot-left">${existing ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="memo-delete-ask" data-id="${esc(existing.id)}">${ic('trash', '', 14)} 删除</button>` : ''}</div>
          <div class="dfw-form-actions">
            ${existing ? `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="memo-agent" data-id="${esc(existing.id)}" title="先保存当前编辑，再打开 Agent 对话">${ic('sparkles', '', 15)} 让 Agent 梳理</button>` : ''}
            <button type="button" class="dfw-btn dfw-btn-ghost" data-action="memo-detail-close">取消</button>
            <button type="submit" class="dfw-btn dfw-btn-primary">${ic('check', '', 15)} ${isNew ? '保存备忘' : '保存修改'}</button>
          </div>
        </div>
      </form>
    </div>
  </div>`;
}


/* =========================================================================
 * Server — HPC / Slurm read-only sync, usage and running-project ledger
 * ========================================================================= */

function ensureServerUi(app) {
  if (!app.ui.server) app.ui.server = { showAllReleases: false };
  return app.ui.server;
}

function srvConfidence(c) {
  if (c === 'walltime' || c === 'estimate') return { label: '时限上界', tone: 'gray' };
  return { label: CONF_LABEL[c] || '低置信', tone: CONF_TONE[c] || 'gray' };
}

function srvTime(value) {
  if (!value) return 0;
  const t = typeof value === 'number' ? value : Date.parse(value);
  return Number.isFinite(t) ? t : 0;
}

function srvProjectPartitionState(part) {
  const st = part?.available || 'unknown';
  if (st === 'up') return { label: '在线', tone: 'green' };
  if (st === 'down') return { label: '离线', tone: 'red' };
  return { label: st, tone: 'gray' };
}

function serverPartitionRow(part) {
  const total = Number(part.cpusTotal) || 0;
  const alloc = Number(part.cpusAlloc) || 0;
  const idle = Number(part.cpusIdle) || 0;
  const other = Number(part.cpusOther) || 0;
  const accountCpus = Number(part.cpus) || 0;
  const pct = (n) => total ? Math.max(0, Math.min(100, (n / total) * 100)) : 0;
  const state = srvProjectPartitionState(part);
  const isBatch = part.name === 'batch';
  return `<div class="dfw-part-row ${isBatch ? 'is-aggregate' : ''}">
    <div class="dfw-part-top">
      <div class="dfw-part-name"><span class="dfw-part-dot ${state.tone}"></span><strong>${esc(part.name || '未命名')}</strong>${isBatch ? badge('聚合分区 · 不重复计入', 'gray') : ''}${badge(state.label, state.tone)}</div>
      <div class="dfw-part-main"><strong>${accountCpus}</strong> c <span>本账号</span>${Number(part.runningJobs) ? ` · ${Number(part.runningJobs)} 个作业` : ''}${Number(part.pendingJobs) ? ` · ${Number(part.pendingJobs)} 排队` : ''}</div>
    </div>
    <div class="dfw-part-bar" title="集群已分配 ${alloc} c · 空闲 ${idle} c · 其他 ${other} c / 总 ${total} c"><span class="alloc" style="width:${pct(alloc)}%"></span><span class="idle" style="width:${pct(idle)}%"></span><span class="other" style="width:${pct(other)}%"></span></div>
    <div class="dfw-part-foot"><span>总 ${total} c · 节点 ${Number(part.nodes) || 0}</span><span><i class="alloc"></i>已分配 ${alloc}</span><span><i class="idle"></i>空闲 ${idle}</span>${other ? `<span><i class="other"></i>其他 ${other}</span>` : ''}</div>
  </div>`;
}

function renderServerPartitions(usage) {
  const order = ['high', 'middle', 'low', 'batch'];
  const parts = Object.values(usage?.byPartition || {}).sort((a, b) => {
    const ia = order.indexOf(a.name); const ib = order.indexOf(b.name);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || String(a.name).localeCompare(String(b.name));
  });
  const main = parts.filter((p) => p.name !== 'batch');
  const batch = parts.find((p) => p.name === 'batch');
  if (!parts.length) return `<p class="dfw-muted-text">还没有分区使用数据。点「更新 SSH 服务器」从 HPC 拉取。</p>`;
  return `<div class="dfw-part-list">${main.map(serverPartitionRow).join('')}</div>
    ${batch ? `<div class="dfw-part-batch">${serverPartitionRow(batch)}</div>` : ''}
    <div class="dfw-part-legend"><span><i class="alloc"></i>集群已分配（含本账号与小计）</span><span><i class="idle"></i>空闲</span><span><i class="other"></i>不可用 / 其他</span><span>各分区分别统计；batch 为跨分区汇总，不重复累加。</span></div>`;
}

function renderNextWindows(server, usage, now) {
  const windows = [...(server?.nextWindows?.windows || [])];
  const primary = server?.nextWindow || null;
  const releases = [...(server?.nextWindows?.releases || [])].sort((a, b) => a.atMs - b.atMs);
  const conf = primary ? srvConfidence(primary.confidence) : null;
  const primaryHtml = primary && primary.whenMs
    ? `<div class="dfw-nextwin">
        <div class="dfw-nextwin-top"><span class="dfw-eyebrow">${esc(primary.label || '下一窗口')}</span>${conf ? badge(conf.label, conf.tone) : ''}</div>
        <div class="dfw-nextwin-time">${esc(fmtWhen(primary.whenMs, now))}<span>${esc(fmtRelative(primary.whenMs, now))}</span></div>
        <div class="dfw-nextwin-meta">${ic('sliders', '', 14)} ${Number(primary.cores) || 28} 核 · ${esc((primary.sourceJobNames || []).join('、') || primary.sourceJobIds?.[0] || '待释放资源')}</div>
        <p class="dfw-nextwin-note">${esc(primary.note || '按当前占用与释放预测估算')}</p>
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="queue">${ic('queue', '', 14)} 去投递队列排程 ${ic('arrowRight', '', 13)}</button>
      </div>`
    : `<div class="dfw-nextwin is-empty"><div class="dfw-nextwin-top"><span class="dfw-eyebrow">NEXT SLOT</span>${badge('等待数据', 'gray')}</div><p class="dfw-nextwin-note">暂时没有可用的投递窗口估算。可以先更新 SSH 快照，或到投递队列查看容量计算器。</p><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="queue">${ic('queue', '', 14)} 去投递队列</button></div>`;
  const windowsHtml = windows.length
    ? `<div class="dfw-winlist">${windows.map((w) => {
        const c = srvConfidence(w.confidence);
        return `<div class="dfw-winrow"><div><strong>${esc(w.label || `${w.cores} 核窗口`)}</strong><span>${esc(fmtWhen(w.whenMs, now))} · ${esc((w.sourceJobNames || []).join('、') || '—')}</span></div><div class="dfw-winrow-right">${badge(c.label, c.tone)}</div></div>`;
      }).join('')}</div>`
    : '';
  const shown = releases.slice(0, 5);
  const rest = releases.length - shown.length;
  const releaseHtml = releases.length
    ? `<div class="dfw-release-head"><span>接下来可能的释放</span><span>${releases.length} 项 · 预测或时限上界</span></div>
      <div class="dfw-releaselist">${shown.map((r) => {
        const c = srvConfidence(r.confidence);
        return `<div class="dfw-releaserow"><span class="dfw-releasetime">${esc(fmtWhen(r.atMs, now))}</span><span class="dfw-releasename"><strong>${esc(r.name || r.jobId)}</strong><em>${esc(r.cores)}c · ${r.source === 'walltime' ? '按作业时限上界' : '按收敛趋势预测'}</em></span>${badge(c.label, c.tone)}</div>`;
      }).join('')}</div>${rest > 0 ? `<div class="dfw-release-more">还有 ${rest} 个较晚释放的作业未展开。</div>` : ''}
      <div class="dfw-release-warn">${ic('info', '', 13)} 预测是启发式参考；Slurm 实际结束时间以作业完成为准，不应用于自动提交或自动取消。</div>`
    : '';
  return `${primaryHtml}${windowsHtml}${releaseHtml}`;
}

function srvJobRows(app) {
  const { state, now } = app;
  const running = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const groups = [];
  const projects = [...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  for (const p of projects) {
    const items = running.filter((t) => t.projectId === p.id).sort((a, b) => (Number(a.prediction?.etaMs) || 9e15) - (Number(b.prediction?.etaMs) || 9e15) || String(a.job?.name || '').localeCompare(String(b.job?.name || '')));
    if (items.length) groups.push({ project: p, items });
  }
  const known = new Set(projects.map((p) => p.id));
  const others = running.filter((t) => !known.has(t.projectId));
  if (others.length) groups.push({ project: null, items: others });
  return { running, groups };
}

function serverJobRow(task, app) {
  const { now } = app;
  const j = task.job || {};
  const a = task.analysis || {};
  const ph = phaseInfo(task, now);
  const pi = predictionInfo(task);
  const isStatic = a.kind === 'static' || j.calcKind === 'static' || j.calcKind === 'static_scf';
  const target = targetForceOf(task);
  const elapsed = j.startAtMs ? Math.max(0, (now - j.startAtMs) / 1000) : Number(j.elapsedSeconds) || 0;
  const remain = j.endAtMs ? Math.max(0, (j.endAtMs - now) / 1000) : null;
  const pconf = srvConfidence(task.prediction?.confidence);
  let convergence;
  if (isStatic) {
    const lim = a.scfStepLimit || j.incar?.nelm || 0;
    convergence = `<span class="dfw-srv-conv-main">${ic('activity', '', 13)} 静态 SCF · 第 ${esc(a.scfSteps || 0)}${lim ? ` / ${lim}` : ''} 步</span><span class="dfw-srv-conv-sub">${esc(pi.note || '不进行离子步 ETA 外推')}</span>`;
  } else {
    convergence = `<span class="dfw-srv-conv-main">maxF ${esc(fmtForce(a.maxF))}${target !== null ? ` <em>/ 目标 ${esc(fmtForce(target))} eV/Å</em>` : ''}</span>
      <span class="dfw-srv-conv-sub">${pi.key === 'estimated' ? `${ic('clock', '', 12)} ${esc(fmtWhen(pi.etaMs, now))} · ${esc(pi.label)}${pconf ? ` · ${esc(pconf.label)}` : ''}` : `${ic('info', '', 12)} ${esc(predictLabelShort(pi))}${pi.note ? ` · ${esc(shortText(pi.note, 46))}` : ''}`}</span>`;
  }
  return `<tr>
    <td class="dfw-srv-td-job"><button type="button" class="dfw-srv-joblink" data-action="task-open" data-id="${esc(task.id)}"><span class="dfw-srv-jobname">${esc(j.name || task.id)}</span><span class="dfw-srv-jobmeta"><span class="dfw-srv-jobid">${esc(task.id)}</span><span>${esc(shortText(j.stage || '—', 28))}</span></span></button></td>
    <td data-label="阶段">${badge(ph.label || '运行中', ph.tone || 'blue')}<span class="dfw-srv-tdcalc">${esc(calcKindLabel(task))}</span></td>
    <td data-label="资源"><span class="dfw-srv-tdstrong">${esc(j.cores || '—')} c</span><span class="dfw-srv-tdsub">${esc(j.partition || '—')} · ${esc(j.nodes || '—')}</span></td>
    <td data-label="时间"><span class="dfw-srv-tdstrong">已运行 ${esc(fmtDuration(elapsed))}</span><span class="dfw-srv-tdsub">${remain !== null ? `时限剩 ${esc(fmtRemaining(remain))}` : '时限未知'}</span></td>
    <td class="dfw-srv-td-conv" data-label="收敛 / 预测">${convergence}</td>
    <td class="dfw-srv-td-open"><button type="button" class="dfw-iconbtn" data-action="task-open" data-id="${esc(task.id)}" title="打开任务详情" aria-label="打开 ${esc(j.name || task.id)} 详情">${ic('arrowRight', '', 16)}</button></td>
  </tr>`;
}

function renderServerProjects(app) {
  const { running, groups } = srvJobRows(app);
  if (!running.length) {
    return `<div class="dfw-card">${emptyState({
      icon: 'server', title: '服务器当前没有运行中的作业',
      text: '同步后若队列为空，这里会保持安静。可以到任务台账查看历史作业。',
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="nav" data-view="tasks">${ic('list', '', 15)} 查看任务台账</button>`,
    })}</div>`;
  }
  return `<div class="dfw-card dfw-srv-projects">
    <div class="dfw-srv-sectionhead">
      <div><div class="dfw-card-eyebrow">${ic('server', '', 13)} RUNNING ON HPC</div><h3>服务器运行项目台账 <span class="dfw-title-count">${running.length} 个作业 / ${groups.length} 个项目</span></h3><p>按项目分组查看正在 HPC 上运行的作业。点作业名称进入单 job 详情；阶段、收敛与 ETA 来自最近一次只读同步。</p></div>
      <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="tasks">${ic('list', '', 14)} 全部任务 ${ic('arrowRight', '', 13)}</button>
    </div>
    ${groups.map((g) => {
      const cores = g.items.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
      const p = g.project;
      return `<section class="dfw-srv-lane">
        <div class="dfw-srv-lanehead">
          <div class="dfw-srv-lanetitle">${p ? projectChip(p) : badge('未归属项目', 'gray')}<span>${esc(p ? p.name : '未归属运行作业')}</span></div>
          <div class="dfw-srv-lanestat"><strong>${g.items.length}</strong> 个作业 · <strong>${cores}</strong> c</div>
        </div>
        <div class="dfw-srv-tablewrap">
          <table class="dfw-srv-table">
            <thead><tr><th>作业</th><th>运行阶段</th><th>资源</th><th>已运行 / 时限</th><th>力收敛 / ETA</th><th></th></tr></thead>
            <tbody>${g.items.map((t) => serverJobRow(t, app)).join('')}</tbody>
          </table>
        </div>
      </section>`;
    }).join('')}
    <div class="dfw-srv-footnote">${ic('shield', '', 13)} <span>当前视图仅列出 Slurm 状态为 RUNNING 的作业。预测窗口与 ETA 为启发式参考；静态 SCF、趋势不稳或数据不足时不会强行给出完成时间。所有耗时更新以最近一次同步时刻为基准。</span></div>
  </div>`;
}

function renderServerSnapshot(server) {
  const snap = server?.stateSnapshot || {};
  const priority = Array.isArray(server?.priorityOrder) ? server.priorityOrder : [];
  const nextAction = String(server?.nextRequiredAction || '').trim();
  return `<div class="dfw-card dfw-srv-panel dfw-srv-snapshot">
    <div class="dfw-card-eyebrow">${ic('flask', '', 13)} CLUSTER SNAPSHOT</div>
    <h3>调度状态快照</h3>
    <p class="dfw-srv-panelnote">来自服务器上的 ACCELERATION_STATE.json 与最近一次巡逻记录，用于理解当前批次优先级；它可能滞后于实时 Slurm 队列。</p>
    <div class="dfw-snap-grid">
      <div><span>工作流</span><strong>${esc(snap.workflow || '—')}</strong></div>
      <div><span>快照更新时间</span><strong>${esc(snap.updatedAt ? fmtDateTime(srvTime(snap.updatedAt)) : '—')}</strong></div>
      <div class="dfw-snap-wide"><span>当前阶段</span><strong class="dfw-snap-phase">${esc(snap.phase || '—')}</strong></div>
      <div class="dfw-snap-wide"><span>快照来源</span><strong class="dfw-mono">${esc(snap.source || '—')}</strong></div>
    </div>
    ${priority.length ? `<div class="dfw-srv-priority"><div class="dfw-srv-subhead">${ic('layers', '', 13)} 优先级顺序</div>${priority.map((p) => `<div class="dfw-priorityrow"><span class="dfw-prioritybadge">P${esc(p.priority ?? '—')}</span><div><strong>${esc(String(p.id || p.label || '').replace(/^P\d+_/, '').replace(/_/g, ' ') || '优先级')}</strong><span>${esc(p.action || '')}${Array.isArray(p.banned) && p.banned.length ? ` · 禁用：${esc(p.banned.join('、'))}` : ''}</span></div></div>`).join('')}</div>` : ''}
    ${nextAction ? `<details class="dfw-srv-actionnote" open><summary>${ic('info', '', 13)} 最新调度提示（原文）</summary><div class="dfw-srv-actiontext">${esc(nextAction)}</div></details>` : ''}
  </div>`;
}

function renderServerControls(app) {
  const { state, now } = app;
  const server = state.server || {};
  const settings = state.settings || {};
  const auto = settings.autoSync !== false;
  const interval = Number(settings.syncIntervalSec) || 180;
  const last = srvTime(server.lastSyncAt || server.lastAttemptAt);
  const intervalOptions = [60, 120, 180, 300, 600, 900].map((s) => ({ value: s, label: s < 60 ? `${s} 秒` : s % 60 === 0 ? `${s / 60} 分钟` : `${s} 秒` }));
  return `<div class="dfw-card dfw-srv-panel dfw-srv-controls">
    <div class="dfw-card-eyebrow">${ic('sliders', '', 13)} SYNC CONTROL</div>
    <h3>同步与刷新</h3>
    <p class="dfw-srv-panelnote">自动同步由本页面在开启期间调度：按设定间隔调用只读 SSH 采集，把最新队列、节点与 OUTCAR 统计写入本地台账。关闭页面或休眠时不会运行。</p>
    <div class="dfw-srv-settingrow">
      <div><strong>自动同步</strong><span>${auto ? `开启中 · 每 ${interval < 60 ? `${interval} 秒` : `${Math.round(interval / 60)} 分钟`} 一次` : '已关闭，只在你点「更新 SSH 服务器」时刷新'}</span></div>
      <button type="button" class="dfw-switch ${auto ? 'is-on' : ''}" role="switch" aria-checked="${auto}" aria-label="自动同步" data-action="server-autosync-toggle"><span></span></button>
    </div>
    <div class="dfw-srv-settingrow">
      <div><strong>同步间隔</strong><span>${auto ? '修改后从下一次计时开始生效' : '开启自动同步后按此间隔轮询'}</span></div>
      ${selectHtml('serverInterval', intervalOptions, interval, 'data-change="server-interval" aria-label="自动同步间隔"')}
    </div>
    <div class="dfw-srv-settingrow">
      <div><strong>数据新鲜度</strong><span>${last ? `最近成功同步：${esc(fmtDateTime(last))}（${esc(fmtRelative(last, now))}）` : '尚未成功同步'}</span></div>
      ${last ? badge(fmtRelative(last, now), (now - last) / 1000 <= Math.max(600, interval * 1.5) ? 'green' : 'amber') : badge('无数据', 'gray')}
    </div>
    <div class="dfw-srv-control-actions">
      <button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm ${app.syncing ? 'is-loading' : ''}" data-action="sync" ${app.syncing ? 'disabled' : ''}>${ic('refresh', '', 14)} ${app.syncing ? '正在更新 SSH…' : '更新 SSH 服务器'}</button>
      <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="queue">${ic('queue', '', 14)} 去投递队列</button>
    </div>
    <div class="dfw-srv-readonly">${ic('shield', '', 14)} <span>本页只读。提交 / 取消作业只会在队列或任务详情中发起，并且必须经过命令预览与二次确认；不会自动执行。</span></div>
  </div>`;
}

function renderServerView(app) {
  ensureServerUi(app);
  const { state, now } = app;
  const server = state.server || {};
  const usage = server.usage || {};
  const ns = usage.nodeSummary || {};
  const settings = state.settings || {};
  const quota = Number(usage.quotaCap || settings.quotaCap) || 280;
  const used = Number(usage.cpusUsed) || 0;
  const free = Number(usage.freeCpus ?? Math.max(0, quota - used)) || 0;
  const runningTasks = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const { groups } = srvJobRows(app);
  const last = srvTime(server.lastSyncAt || server.lastAttemptAt);
  const interval = Number(settings.syncIntervalSec) || 180;
  const stale = !last || (now - last) / 1000 > Math.max(600, interval * 1.5);
  const primary = server.nextWindow;
  const primaryConf = primary ? srvConfidence(primary.confidence) : null;
  const auto = settings.autoSync !== false;
  return `<div class="dfw-view dfw-view-server">
    ${pageHead({
      eyebrow: 'SERVER / HPC · SLURM',
      title: '服务器与同步',
      sub: '通过本机配置的 SSH 别名 只读采集 HPC 的 Slurm 队列、节点分配与 OUTCAR 收敛统计，更新服务器运行项目台账与下次投递窗口。',
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="tasks">${ic('list', '', 15)} 任务台账</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm ${app.syncing ? 'is-loading' : ''}" data-action="sync" ${app.syncing ? 'disabled' : ''}>${ic('refresh', '', 15)} ${app.syncing ? '正在更新 SSH…' : '更新 SSH 服务器'}</button>`,
    })}
    ${server.lastError ? `<div class="dfw-srv-error" role="alert">${ic('alert', '', 17)}<div><strong>最近一次同步失败</strong><span>${esc(server.lastError)}</span></div><div class="dfw-srv-error-actions"><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm ${app.syncing ? 'is-loading' : ''}" data-action="sync" ${app.syncing ? 'disabled' : ''}>${ic('refresh', '', 14)} 重试</button><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="server-clear-error">暂不显示</button></div></div>` : ''}
    <div class="dfw-card dfw-syncbar ${stale ? 'is-stale' : ''}">
      <div class="dfw-syncbar-left">
        <span class="dfw-syncbar-icon">${ic('server', '', 22)}</span>
        <div><div class="dfw-syncbar-title"><strong>${esc(server.host || 'HPC')}</strong><span class="dfw-syncbar-dot ${server.connected ? 'ok' : 'warn'}"></span><span>${server.connected ? 'SSH 已连接' : '尚未确认连接'}</span><span class="dfw-syncbar-sep">·</span><span class="dfw-mono">${esc(server.alias || '—')}</span>${stale ? badge('数据可能滞后', 'amber') : badge('数据已同步', 'green')}</div>
          <div class="dfw-syncbar-sub">最后成功同步 ${last ? esc(fmtDateTime(last)) : '—'}（${last ? esc(fmtRelative(last, now)) : '尚无记录'}） · ${auto ? `每 ${interval < 60 ? `${interval} 秒` : `${Math.round(interval / 60)} 分钟`} 自动同步` : '自动同步已关闭'} · 读取 ${runningTasks.length} 个运行作业</div>
        </div>
      </div>
      <div class="dfw-syncbar-right"><span class="dfw-live-pill"><i class="dfw-live-dot"></i> 只读 SSH</span><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm ${app.syncing ? 'is-loading' : ''}" data-action="sync" ${app.syncing ? 'disabled' : ''}>${ic('refresh', '', 14)} ${app.syncing ? '正在更新 SSH…' : '更新 SSH 服务器'}</button></div>
    </div>
    <div class="dfw-srv-metrics">
      <div class="dfw-card dfw-srv-metric">
        <div class="dfw-srv-metric-top"><span class="dfw-srv-metric-icon dfw-tone-blue">${ic('target', '', 18)}</span><span class="dfw-card-eyebrow">QUOTA USAGE</span></div>
        <div class="dfw-srv-big">${esc(used)}<span>/ ${esc(quota)} c</span></div>
        <div class="dfw-srv-metric-label">本账号预算占用</div>
        ${queueCapacityBar(state, runningTasks)}
        <div class="dfw-srv-metric-foot">空闲 ${esc(free)} c · 运行 ${esc(usage.runningJobs ?? runningTasks.length)} · 排队 ${esc(usage.pendingJobs ?? 0)}</div>
      </div>
      <div class="dfw-card dfw-srv-metric">
        <div class="dfw-srv-metric-top"><span class="dfw-srv-metric-icon dfw-tone-teal">${ic('server', '', 18)}</span><span class="dfw-card-eyebrow">CLUSTER POOL</span></div>
        <div class="dfw-srv-big">${esc(ns.cpusIdle ?? usage.clusterIdleCpus ?? '—')}<span> c 物理空闲</span></div>
        <div class="dfw-srv-metric-label">HPC 集群当前空闲 CPU</div>
        <div class="dfw-srv-meter"><span style="width:${Number(ns.cpusTotal) ? Math.min(100, (Number(ns.cpusIdle || 0) / Number(ns.cpusTotal)) * 100) : 0}%"></span></div>
        <div class="dfw-srv-metric-foot">${esc(ns.nodesIdle ?? '—')} 节点空闲 / ${esc(ns.nodesTotal ?? '—')} 总计 · ${esc(ns.nodesAlloc ?? '—')} 已分配${ns.nodesDown ? ` · ${esc(ns.nodesDown)} 离线` : ''}</div>
      </div>
      <div class="dfw-card dfw-srv-metric">
        <div class="dfw-srv-metric-top"><span class="dfw-srv-metric-icon dfw-tone-violet">${ic('activity', '', 18)}</span><span class="dfw-card-eyebrow">RUNNING JOBS</span></div>
        <div class="dfw-srv-big">${runningTasks.length}<span> 个作业</span></div>
        <div class="dfw-srv-metric-label">运行中的服务器项目</div>
        <div class="dfw-srv-projectdots">${groups.map((g) => `<span class="dfw-srv-projectdot" style="--pc:${safeColor(g.project?.color || '#64748b')}" title="${esc(g.project?.name || '未归属')} · ${g.items.length} 个"></span>`).join('')}${runningTasks.length ? '' : '<span class="dfw-muted-text">暂无</span>'}</div>
        <div class="dfw-srv-metric-foot">${groups.length} 个项目 · ${runningTasks.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0)} c 已投 · ${runningTasks.filter((t) => t.prediction?.status === 'estimated').length} 个可估算 ETA</div>
      </div>
      <div class="dfw-card dfw-srv-metric">
        <div class="dfw-srv-metric-top"><span class="dfw-srv-metric-icon dfw-tone-amber">${ic('clock', '', 18)}</span><span class="dfw-card-eyebrow">NEXT DELIVERY SLOT</span></div>
        <div class="dfw-srv-big dfw-srv-big-time">${primary && primary.whenMs ? esc(fmtWhen(primary.whenMs, now)) : '—'}<span>${primary && primary.whenMs ? esc(fmtRelative(primary.whenMs, now)) : '暂无窗口'}</span></div>
        <div class="dfw-srv-metric-label">下次投递窗口预测 · ${esc(primary?.label || `${quota} 核额度`)}</div>
        <div class="dfw-srv-metric-foot">${primaryConf ? `${badge(primaryConf.label, primaryConf.tone)} ` : ''}${esc((primary?.sourceJobNames || []).join('、') || '等待释放信息')}</div>
        <button type="button" class="dfw-textlink dfw-textlink-sm dfw-srv-metric-link" data-action="nav" data-view="queue">${ic('queue', '', 13)} 打开投递队列计算器</button>
      </div>
    </div>
    <div class="dfw-srv-two">
      <div class="dfw-card dfw-srv-panel dfw-srv-partpanel">
        <div class="dfw-srv-panelhead"><div class="dfw-card-eyebrow">${ic('layers', '', 13)} PARTITIONS &amp; NODES</div><h3>分区与节点占用</h3><p>本账号在各分区的 squeue 占用，以及 sinfo 汇总的集群 CPU 状态。集群物理空闲不等于你可用的配额。</p></div>
        ${renderServerPartitions(usage)}
      </div>
      <div class="dfw-card dfw-srv-panel dfw-srv-windowpanel">
        <div class="dfw-srv-panelhead"><div class="dfw-card-eyebrow">${ic('clock', '', 13)} NEXT SLOT &amp; RELEASES</div><h3>下次投递窗口</h3><p>按当前 ${esc(quota)} 核预算、已占资源与各作业的预测 / 时限上界累加，给出最早可能释放的窗口。</p></div>
        ${renderNextWindows(server, usage, now)}
      </div>
    </div>
    ${renderServerProjects(app)}
    <div class="dfw-srv-two dfw-srv-two-bottom">
      ${renderServerSnapshot(server)}
      ${renderServerControls(app)}
    </div>
    <div class="dfw-srv-footnote dfw-srv-pagefoot">${ic('info', '', 13)} <span>下次投递窗口只是基于当前台账的容量估算，不是 Slurm 排队预测；新的作业完成、人工取消或队列变化都会让窗口前移或后移。同步只更新台账，不改动服务器文件。</span></div>
  </div>`;
}


/* =========================================================================
 * Agent — in-page DSH analysis threads, reading and human-reviewed apply
 * ========================================================================= */

function agentUiDefaults() {
  return {
    open: false,
    context: { type: 'general', id: '' },
    threadId: null,
    sessionId: '',
    input: '',
    busy: false,
    handoffBusy: false,
    live: '',
    error: '',
    applyText: '',
    applyTarget: 'new',
    applyError: '',
    unavailable: '',
    /* v2: view + model selection state (80-app reads/writes the same object) */
    maximized: false,
    model: null,
    modelBusy: false,
    modelError: '',
    modelNotice: '',
    modelFailed: null,
    models: { status: 'idle', groups: [], failures: [], default: null, error: '', loadedAt: 0 },
    _paintedOpen: false,
    _modelSeq: 0,
  };
}

function ensureAgentUi(app) {
  if (!app.ui.agent) app.ui.agent = agentUiDefaults();
  const ag = app.ui.agent;
  const defaults = agentUiDefaults();
  for (const key of Object.keys(defaults)) {
    if (ag[key] === undefined) ag[key] = defaults[key];
  }
  if (!ag.models || typeof ag.models !== 'object') ag.models = defaults.models;
  return ag;
}

function agentTime(value) {
  if (!value) return 0;
  const ms = typeof value === 'number' ? value : Date.parse(value);
  return Number.isFinite(ms) ? ms : 0;
}

function agentContextInfo(app, context) {
  const { state } = app;
  const type = ['task', 'conclusion', 'memo'].includes(context?.type) ? context.type : 'general';
  const id = String(context?.id || '');
  if (type === 'task') {
    const task = (state.tasks || []).find((t) => t.id === id);
    const name = task?.job?.name || `作业 ${id || '—'}`;
    return {
      type, id, icon: 'activity', kicker: 'TASK FOCUS',
      label: `任务 · ${name}`, title: task ? `${name} · ${id}` : `任务 ${id || '—'}`,
      intro: '我会结合这个作业的 OUTCAR / OSZICAR 派生统计、阶段、ECT 预测与关联结论，帮你判断当前收敛状态、风险与下一步。',
      placeholder: '问问这个作业的收敛状态、风险或下一步建议…',
    };
  }
  if (type === 'conclusion') {
    const c = (state.conclusions || []).find((x) => x.id === id);
    return {
      type, id, icon: 'quote', kicker: 'CONCLUSION REVIEW',
      label: c ? `结论 · ${shortText(c.title || c.id, 28)}` : `结论 ${id || '—'}`,
      title: c ? `${c.title || c.id}` : (id ? `结论 ${id}` : '结论审阅'),
      intro: '我会把这条结论与它的证据作业、预测状态放在一起审视。Agent 只会提出建议；是否保存由你在结论详情里决定。',
      placeholder: '问问这条结论是否站得住、还缺哪些证据…',
    };
  }
  if (type === 'memo') {
    const memo = (state.memos || []).find((x) => x.id === id);
    return {
      type, id, icon: 'note', kicker: 'MEMO THINKING',
      label: memo ? `备忘 · ${shortText(memo.title || memo.id, 26)}` : `备忘 ${id || '—'}`,
      title: memo ? memo.title || '备忘梳理' : '备忘梳理',
      intro: '我会帮你把这条备忘放到当前项目与计算进展里梳理：先做什么、哪些可以等、有什么风险。',
      placeholder: '问问这条备忘如何拆解或排优先级…',
    };
  }
  return {
    type: 'general', id: '', icon: 'sparkles', kicker: 'WORKBENCH ANALYSIS',
    label: '综合运行分析', title: '综合运行分析',
    intro: '我会基于已同步的 HPC 台账、队列、预测窗口与结论/备忘，帮助你梳理当前研究推进的优先级和风险。',
    placeholder: '问一个关于当前计算、收敛或下一步的问题…',
  };
}

function agentThreadsFor(app, context) {
  const type = context?.type || 'general';
  const id = String(context?.id || '');
  return [...(app.state.threads || [])]
    .filter((t) => (t.contextType || 'general') === type && (type === 'general' || String(t.contextId || '') === id))
    .sort((a, b) => agentTime(b.updatedAt || b.createdAt) - agentTime(a.updatedAt || a.createdAt));
}

function agentSuggestions(context) {
  const type = context?.type || 'general';
  if (type === 'task') return [
    '分析这个作业当前的力收敛、能量收敛和主要风险',
    '这个 ETA 的置信度如何？哪些信息会让它失准？',
    '结合现有证据，下一步最值得做什么或验证什么？',
  ];
  if (type === 'conclusion') return [
    '基于当前证据审视这条结论，指出需要补充或修正的地方',
    '把这条结论改写成更严谨的摘要，并建议合适的置信度',
    '还缺少哪些计算或验证才能提高这条结论的置信度？',
  ];
  if (type === 'memo') return [
    '结合当前项目状态，帮我判断这条备忘的优先级',
    '把这条备忘拆成几个具体、可执行的下一步',
  ];
  return [
    '总结当前正在运行的项目和主要风险',
    '下一次 28 核投递窗口大概什么时候？依据是什么？',
    '哪些作业的收敛趋势不适合外推？应该重点看什么？',
  ];
}

function agentWelcomeFacts(app, context) {
  const { state, now } = app;
  const server = state.server || {};
  const usage = server.usage || {};
  const running = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const facts = [];
  if (context.type === 'task') {
    const t = (state.tasks || []).find((x) => x.id === context.id);
    if (t) {
      const ph = phaseInfo(t, now);
      const pi = predictionInfo(t);
      const a = t.analysis || {};
      const isStatic = a.kind === 'static';
      facts.push(`当前 ${ph.label || '运行中'} · ${calcKindLabel(t)}`);
      if (isStatic) facts.push(`静态 SCF ${a.scfSteps || 0}${a.scfStepLimit ? ` / ${a.scfStepLimit}` : ''} 步`);
      else {
        const target = targetForceOf(t);
        facts.push(`maxF ${fmtForce(a.maxF)}${target !== null ? ` / 目标 ${fmtForce(target)} eV/Å` : ''}`);
        facts.push(pi.key === 'estimated' ? `ETA ${fmtWhen(pi.etaMs, now)} · ${pi.label}` : predictLabelShort(pi));
      }
      facts.push(`${t.job?.cores || '—'} c · ${t.job?.partition || '—'} · ${shortText(t.job?.nodes || '—', 22)}`);
    } else {
      facts.push('未找到这个任务，将按当前台账分析');
    }
  } else if (context.type === 'conclusion') {
    const c = (state.conclusions || []).find((x) => x.id === context.id);
    if (c) {
      const meta = dfwConfidenceMeta(c.confidence);
      facts.push(`${meta.label}置信`);
      facts.push(`${(c.evidenceJobIds || []).length} 个证据作业`);
      facts.push(c.status === 'archived' ? '已归档' : '活跃结论');
    } else {
      facts.push('未找到这条结论，将按当前台账分析');
    }
  } else if (context.type === 'memo') {
    const m = (state.memos || []).find((x) => x.id === context.id);
    if (m) facts.push(m.done ? '已完成' : '未完成');
    facts.push(`${(m?.tags || []).length} 个标签`);
  } else {
    facts.push(`运行中 ${running.length} 个作业 / ${new Set(running.map((t) => t.projectId)).size} 个项目`);
    facts.push(`预算 ${usage.cpusUsed ?? '—'} / ${usage.quotaCap || state.settings?.quotaCap || 280} c`);
    facts.push(`下一窗口 ${server.nextWindow?.whenMs ? fmtWhen(server.nextWindow.whenMs, now) : '待估算'}`);
    facts.push(`最近同步 ${server.lastSyncAt ? fmtRelative(agentTime(server.lastSyncAt), now) : '尚无'}`);
  }
  return facts.filter(Boolean);
}

function agentInline(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return out;
}

function agentRichText(text) {
  const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
  let html = '';
  let inCode = false;
  let code = [];
  let list = null;
  const closeList = () => { if (list) { html += `</${list}>`; list = null; } };
  const openList = (type) => { if (list !== type) { closeList(); html += `<${type}>`; list = type; } };
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      if (inCode) {
        html += `<pre class="dfw-agent-code"><code>${esc(code.join('\n'))}</code></pre>`;
        code = [];
        inCode = false;
      } else {
        closeList();
        inCode = true;
      }
      continue;
    }
    if (inCode) { code.push(line); continue; }
    if (!line.trim()) { closeList(); continue; }
    let m;
    if ((m = /^(#{1,4})\s+(.*)$/.exec(line))) {
      closeList();
      html += `<div class="dfw-agent-mdh">${agentInline(m[2])}</div>`;
    } else if ((m = /^\s*[-*•]\s+(.*)$/.exec(line))) {
      openList('ul');
      html += `<li>${agentInline(m[1])}</li>`;
    } else if ((m = /^\s*(\d+)[.、)]\s+(.*)$/.exec(line))) {
      openList('ol');
      html += `<li>${agentInline(m[2])}</li>`;
    } else if ((m = /^\s*>\s?(.*)$/.exec(line))) {
      closeList();
      html += `<blockquote>${agentInline(m[1])}</blockquote>`;
    } else if (/^\s*\|/.test(line)) {
      closeList();
      html += `<div class="dfw-agent-mdtable">${esc(line)}</div>`;
    } else {
      closeList();
      html += `<p>${agentInline(line)}</p>`;
    }
  }
  if (inCode && code.length) html += `<pre class="dfw-agent-code"><code>${esc(code.join('\n'))}</code></pre>`;
  closeList();
  return html || '<p class="dfw-muted-text">（空回复）</p>';
}

function agentMessageHtml(m, app) {
  const role = m.role === 'assistant' ? 'assistant' : m.role === 'system' ? 'system' : 'user';
  const time = m.createdAt ? fmtWhen(agentTime(m.createdAt), app.now) : '';
  let content;
  if (role === 'assistant') {
    if (!String(m.content || '').trim() && m.error) {
      content = `<div class="dfw-agent-msg-error">${ic('alert', '', 14)} ${esc(m.error)}</div>`;
    } else {
      content = `<div class="dfw-agent-md">${agentRichText(m.content)}</div>${m.error ? `<div class="dfw-agent-msg-error">${ic('alert', '', 13)} ${esc(m.error)}</div>` : ''}`;
    }
  } else {
    content = `<div class="dfw-agent-plain">${esc(m.content || '')}</div>${m.error ? `<div class="dfw-agent-msg-error">${ic('alert', '', 13)} ${esc(m.error)}</div>` : ''}`;
  }
  const meta = role === 'assistant'
    ? `<span class="dfw-agent-avatar assistant" aria-hidden="true">${ic('sparkles', '', 13)}</span><span class="dfw-agent-author">Agent</span>`
    : role === 'system'
      ? `<span class="dfw-agent-avatar system" aria-hidden="true">${ic('info', '', 12)}</span><span class="dfw-agent-author">工作台</span>`
      : `<span class="dfw-agent-author">你</span>`;
  return `<div class="dfw-agent-msg is-${role} ${m.pending ? 'is-pending' : ''}" data-message-id="${esc(m.id || '')}">
    <div class="dfw-agent-msg-meta">${meta}${time ? `<time>${esc(time)}</time>` : ''}</div>
    <div class="dfw-agent-bubble">${content}</div>
  </div>`;
}

/* ------------------------------------------------------- agent v2: icons + live patch */

function agentMaximizeIcon(maximized) {
  const paths = maximized
    ? '<path d="M9 4H4v5"/><path d="M15 4h5v5"/><path d="M9 20H4v-5"/><path d="M15 20h5v-5"/>'
    : '<path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/>';
  return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
}

function agentLiveInnerHtml(ag) {
  const text = String(ag.live || '');
  if (text.trim()) {
    // While deltas arrive, show the raw text stream. Rendering markdown on every
    // partial chunk can briefly change already-visible characters (e.g. an
    // unclosed emphasis marker), which reads as a tiny shrink/flicker. The final
    // rich-markdown rendering is applied in place when the turn is committed.
    return `<div class="dfw-agent-streamtext" style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(text)}</div><span class="dfw-agent-caret" aria-hidden="true"></span>`;
  }
  return `<div class="dfw-agent-thinking" role="status"><span class="dfw-agent-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>正在读取页面快照并分析…</span></div>`;
}

/**
 * Streaming-only patch used by 80-app's onDelta: replace just the live reply body.
 * It never re-renders the drawer, so the composer (draft / caret / focus), model
 * selects, scroll position and the entrance animation are left untouched.
 */
function dfwPaintAgentLive(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open || !ag.busy) return;
  const layer = app.host && app.host.querySelector ? app.host.querySelector('#dfw-agent-layer') : null;
  if (!layer) return;
  const body = layer.querySelector('[data-ui="agent-live-body"]');
  if (!body) return;
  const html = agentLiveInnerHtml(ag);
  if (body.__dfwHtml === html) return;
  const scroller = layer.querySelector('.dfw-agent-body');
  const nearBottom = !scroller || (scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 32);
  body.innerHTML = html;
  body.__dfwHtml = html;
  if (scroller && nearBottom) scroller.scrollTop = scroller.scrollHeight;
  const status = layer.querySelector('[data-agent-live-status]');
  if (status && status.textContent !== '正在生成…') status.textContent = '正在生成…';
}

/* ------------------------------------------------------- agent v2: model controls */

function normalizeModelSelection(sel) {
  if (!sel || typeof sel !== 'object') return null;
  const provider = sel.provider !== undefined && sel.provider !== null ? String(sel.provider) : '';
  const model = sel.model !== undefined && sel.model !== null ? String(sel.model) : '';
  if (!provider || !model) return null;
  const out = { provider, model };
  if (sel.reasoningEffort !== undefined && sel.reasoningEffort !== null && sel.reasoningEffort !== '') {
    out.reasoningEffort = String(sel.reasoningEffort);
  }
  return out;
}

function agentModelKey(provider, modelId) {
  return `${encodeURIComponent(String(provider))}/${encodeURIComponent(String(modelId))}`;
}

function agentSameSelection(a, b) {
  const x = normalizeModelSelection(a);
  const y = normalizeModelSelection(b);
  if (!x || !y) return false;
  return x.provider === y.provider && x.model === y.model && String(x.reasoningEffort || '') === String(y.reasoningEffort || '');
}

function agentModelCurrent(ag) {
  const groups = Array.isArray(ag.models?.groups) ? ag.models.groups : [];
  const explicit = normalizeModelSelection(ag.model);
  const fallback = normalizeModelSelection(ag.models?.default);
  const sel = explicit || fallback;
  if (!sel) return { sel: null, group: null, model: null, explicit: Boolean(explicit) };
  const group = groups.find((g) => g.id === sel.provider) || null;
  const model = group ? (group.models || []).find((m) => m.id === sel.model) || null : null;
  return { sel, group, model, explicit: Boolean(explicit) };
}

function agentModelCtlHtml(app, ag) {
  const models = ag.models || {};
  const groups = Array.isArray(models.groups) ? models.groups : [];
  const loading = models.status === 'loading' || models.status === 'idle';
  const failed = models.status === 'error';
  const current = agentModelCurrent(ag);
  const disabled = Boolean(ag.busy || ag.modelBusy);
  let modelSel = '';
  let effortSel = '';
  if (!groups.length && loading) {
    modelSel = `<select class="dfw-agent-modelsel" name="agentModel" aria-label="模型" disabled><option value="">加载模型…</option></select>`;
  } else if (!groups.length) {
    modelSel = `<select class="dfw-agent-modelsel" name="agentModel" aria-label="模型" disabled><option value="">模型不可用</option></select>`;
  } else {
    const selectedKey = current.group && current.model ? agentModelKey(current.group.id, current.model.id) : '';
    let options = selectedKey ? '' : `<option value="" selected>选择模型</option>`;
    for (const g of groups) {
      const inner = (g.models || []).map((m) => {
        const key = agentModelKey(g.id, m.id);
        return `<option value="${esc(key)}"${key === selectedKey ? ' selected' : ''}>${esc(m.name || m.id)}</option>`;
      }).join('');
      options += `<optgroup label="${esc(g.name || g.id)}">${inner}</optgroup>`;
    }
    modelSel = `<select class="dfw-agent-modelsel" name="agentModel" data-change="agent-model" aria-label="模型（作用于当前 DSH 会话）" title="切换当前 DSH 会话使用的模型" ${disabled ? 'disabled' : ''}>${options}</select>`;
    if (current.model && current.model.reasoning && Array.isArray(current.model.reasoning.efforts) && current.model.reasoning.efforts.length) {
      const efforts = current.model.reasoning.efforts;
      const def = current.model.reasoning.defaultEffort || '';
      const defName = def ? ((efforts.find((e) => String(e.id) === String(def)) || {}).name || def) : '';
      const value = current.sel.reasoningEffort || def || '';
      const opts = [`<option value=""${!value ? ' selected' : ''}>默认${defName ? `（${esc(defName)}）` : ''}</option>`];
      for (const e of efforts) {
        const id = String(e.id);
        opts.push(`<option value="${esc(id)}"${id === String(value) ? ' selected' : ''}>${esc(e.name || id)}</option>`);
      }
      effortSel = `<select class="dfw-agent-effortsel" name="agentEffort" data-change="agent-effort" aria-label="推理强度（作用于当前 DSH 会话）" title="调整当前 DSH 会话的推理强度" ${disabled ? 'disabled' : ''}>${opts.join('')}</select>`;
    }
  }
  const note = ag.modelBusy
    ? `<span class="dfw-agent-modelnote" role="status">正在切换…</span>`
    : (ag.modelNotice ? `<span class="dfw-agent-modelnote" role="status">${esc(ag.modelNotice)}</span>` : '');
  const errorText = ag.modelError || (failed && models.error) || '';
  const retry = (ag.modelFailed || failed) ? `<button type="button" class="dfw-agent-linkbtn" data-action="agent-model-retry" ${ag.modelBusy ? 'disabled' : ''}>${ag.modelFailed && !failed ? '重试切换' : '重试'}</button>` : '';
  return `<div class="dfw-agent-modelrow">
      <span class="dfw-agent-modellabel">${ic('sliders', '', 13)} <span>模型</span></span>
      ${modelSel}${effortSel}${note}${retry}
    </div>${errorText ? `<div class="dfw-agent-modelerr" role="alert">${ic('alert', '', 12)} <span>${esc(errorText)}</span></div>` : ''}`;
}

function dfwPaintAgentModel(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open) return;
  const box = app.host && app.host.querySelector ? app.host.querySelector('[data-agent-modelctl]') : null;
  if (!box) return;
  const doc = box.ownerDocument || (typeof document !== 'undefined' ? document : null);
  const active = doc && doc.activeElement && box.contains(doc.activeElement) ? doc.activeElement : null;
  const activeName = active && /^agent(Model|Effort)$/.test(active.name || '') ? active.name : '';
  box.innerHTML = agentModelCtlHtml(app, ag);
  if (activeName) {
    const next = box.querySelector(`select[name="${activeName}"]`);
    if (next && !next.disabled) {
      try { next.focus({ preventScroll: true }); } catch (_) { try { next.focus(); } catch (_) { /* ignore */ } }
    }
  }
}

async function agentApplyModel(app, thread, selection, beforeModel) {
  const ag = ensureAgentUi(app);
  const runtime = app.agentRuntime;
  const seq = (ag._modelSeq = (ag._modelSeq || 0) + 1);
  ag.model = selection;
  ag.modelError = '';
  ag.modelNotice = '';
  ag.modelFailed = null;
  if (!thread || !thread.sessionId) {
    ag.modelNotice = '首条消息发送时应用';
    dfwPaintAgentModel(app);
    return;
  }
  if (!runtime || typeof runtime.selectModel !== 'function') {
    ag.model = beforeModel || null;
    ag.modelError = 'Agent 运行时尚未就绪，暂时无法切换模型';
    ag.modelFailed = selection;
    dfwPaintAgentModel(app);
    return;
  }
  ag.modelBusy = true;
  dfwPaintAgentModel(app);
  let res;
  try { res = await runtime.selectModel(thread, selection); } catch (e) { res = { ok: false, error: String(e?.message || e) }; }
  if (seq !== ag._modelSeq || !ag.open) { ag.modelBusy = false; return; }
  ag.modelBusy = false;
  if (res && res.ok) {
    const applied = normalizeModelSelection(res.selected);
    ag.model = applied || selection;
    ag.modelFailed = null;
    ag.modelError = '';
    ag.modelNotice = res.deferred ? '首条消息发送时应用' : '';
  } else {
    ag.model = beforeModel || null;
    ag.modelFailed = selection;
    ag.modelError = `模型切换失败：${(res && res.error) || 'DSH 未接受该选择'}`;
  }
  dfwPaintAgentModel(app);
}

/** change handler for the composer's model / reasoning selects (data-change agent-model / agent-effort) */
function dfwAgentChangeModel(app, el) {
  const ag = ensureAgentUi(app);
  if (!el || ag.busy || ag.modelBusy) { dfwPaintAgentModel(app); return; }
  const current = agentModelCurrent(ag);
  let next = null;
  if (el.name === 'agentModel') {
    const value = String(el.value || '');
    const cut = value.indexOf('/');
    if (cut > 0) {
      try {
        const provider = decodeURIComponent(value.slice(0, cut));
        const modelId = decodeURIComponent(value.slice(cut + 1));
        const group = (ag.models?.groups || []).find((g) => g.id === provider);
        const model = group ? (group.models || []).find((m) => m.id === modelId) : null;
        if (group && model) {
          next = { provider: group.id, model: model.id };
          const def = model.reasoning && model.reasoning.defaultEffort;
          if (def !== undefined && def !== null && def !== '') next.reasoningEffort = String(def);
        }
      } catch (_) { next = null; }
    }
  } else if (el.name === 'agentEffort') {
    if (current.sel && current.model) {
      next = { provider: current.sel.provider, model: current.sel.model };
      const effort = String(el.value || '');
      if (effort) next.reasoningEffort = effort;
    }
  }
  if (!next) { dfwPaintAgentModel(app); return; }
  if (agentSameSelection(next, current.sel)) { dfwPaintAgentModel(app); return; }
  const beforeModel = ag.model ? { ...ag.model } : null;
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  agentApplyModel(app, thread, next, beforeModel);
}

/** reset local model choice and pull the catalog + this thread's saved selection */
async function dfwAgentSyncModel(app, opts = {}) {
  const ag = ensureAgentUi(app);
  if (!ag.open) return;
  const seq = (ag._modelSeq = (ag._modelSeq || 0) + 1);
  const runtime = app.agentRuntime;
  if (!runtime || typeof runtime.loadModels !== 'function') {
    ag.models = { status: 'error', groups: [], failures: [], default: null, error: 'Agent 运行时尚未就绪，无法读取模型目录', loadedAt: 0 };
    dfwPaintAgentModel(app);
    return;
  }
  const models = ag.models || {};
  const needsLoad = Boolean(opts.force) || models.status === 'idle' || models.status === 'loading' || (models.status === 'error' && !(models.groups || []).length);
  if (needsLoad) {
    ag.models = { ...models, status: 'loading', error: '' };
    dfwPaintAgentModel(app);
    let loaded;
    try { loaded = await runtime.loadModels(Boolean(opts.force)); } catch (e) { loaded = { ok: false, error: String(e?.message || e) }; }
    if (seq !== ag._modelSeq || !ag.open) return;
    if (loaded && loaded.ok) {
      ag.models = { status: 'ready', groups: loaded.groups || [], failures: loaded.failures || [], default: loaded.default || null, error: '', loadedAt: Date.now() };
      ag.modelError = '';
    } else {
      ag.models = { ...ag.models, status: 'error', error: (loaded && loaded.error) || '读取模型目录失败' };
      dfwPaintAgentModel(app);
      return;
    }
    dfwPaintAgentModel(app);
  }
  if (typeof runtime.readThreadModel !== 'function') return;
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  let peek = null;
  try { peek = await runtime.readThreadModel(thread); } catch (_) { peek = null; }
  if (seq !== ag._modelSeq || !ag.open) return;
  if (peek && peek.ok) {
    ag.model = peek.selection ? normalizeModelSelection(peek.selection) : null;
    ag.modelFailed = null;
    dfwPaintAgentModel(app);
  }
}

function agentResetModelState(app) {
  const ag = ensureAgentUi(app);
  ag.model = null;
  ag.modelError = '';
  ag.modelNotice = '';
  ag.modelFailed = null;
  ag.modelBusy = false;
  ag._modelSeq = (ag._modelSeq || 0) + 1;
  dfwPaintAgentModel(app);
}

/** call when the drawer opens (after the first paint) */
function dfwAgentOnOpen(app) {
  agentResetModelState(app);
  dfwAgentSyncModel(app);
}

/** call after switching / creating / deleting a thread */
function dfwAgentThreadChanged(app) {
  agentResetModelState(app);
  dfwAgentSyncModel(app);
}

async function dfwAgentRetryModel(app) {
  const ag = ensureAgentUi(app);
  if (ag.modelBusy || ag.busy) return;
  if (ag.modelFailed) {
    const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
    const wanted = ag.modelFailed;
    const beforeModel = ag.model ? { ...ag.model } : null;
    await agentApplyModel(app, thread, wanted, beforeModel);
    return;
  }
  await dfwAgentSyncModel(app, { force: true });
}

/* ------------------------------------------------------- agent v2: maximize overlay */

function dfwAgentApplyMaximize(app) {
  const ag = ensureAgentUi(app);
  const layer = app.host && app.host.querySelector ? app.host.querySelector('#dfw-agent-layer') : null;
  if (!layer) return;
  const body = layer.querySelector('.dfw-agent-body');
  const atBottom = body ? (body.scrollHeight - body.scrollTop - body.clientHeight < 36) : false;
  const maximized = Boolean(ag.maximized);
  layer.classList.toggle('is-maximized', maximized);
  layer.dataset.agentView = maximized ? 'max' : 'drawer';
  const btn = layer.querySelector('[data-action="agent-maximize"]');
  if (btn) {
    const label = maximized ? '还原为侧边抽屉' : '放大 Agent 窗口';
    btn.innerHTML = agentMaximizeIcon(maximized);
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', `${label}（Esc 退出放大）`);
    btn.setAttribute('aria-pressed', maximized ? 'true' : 'false');
  }
  const drawer = layer.querySelector('.dfw-agent-drawer');
  if (drawer) drawer.setAttribute('aria-label', maximized ? 'Agent 分析（放大视图）' : 'Agent 分析面板');
  if (body && atBottom) {
    const fix = () => { try { body.scrollTop = body.scrollHeight; } catch (_) { /* ignore */ } };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(fix); else fix();
  }
}

/** toggle full-screen in-page overlay without repainting the drawer (keeps draft, focus, scroll) */
function dfwAgentToggleMaximize(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open) return false;
  ag.maximized = !ag.maximized;
  dfwAgentApplyMaximize(app);
  return true;
}

/** Esc from an enlarged drawer returns to the side drawer first; returns whether it handled Esc */
function dfwAgentExitMaximize(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open || !ag.maximized) return false;
  ag.maximized = false;
  dfwAgentApplyMaximize(app);
  return true;
}

function agentTargetOptions(app, context) {
  const selectedId = context?.type === 'conclusion' ? String(context.id || '') : '';
  const list = [...(app.state.conclusions || [])].sort((a, b) => {
    if ((a.status || 'active') !== (b.status || 'active')) return (a.status || 'active') === 'active' ? -1 : 1;
    return agentTime(b.updatedAt || b.createdAt) - agentTime(a.updatedAt || a.createdAt);
  });
  const options = [{ value: 'new', label: '＋ 新建结论' }];
  for (const c of list) {
    options.push({ value: c.id, label: `${c.id} · ${shortText(c.title || '未命名结论', 32)}${c.status === 'archived' ? '（已归档）' : ''}` });
  }
  return { options, selectedId };
}

function renderAgentApply(app, ag) {
  if (!String(ag.applyText || '').trim()) return '';
  const { options, selectedId } = agentTargetOptions(app, ag.context);
  let target = options.some((o) => o.value === ag.applyTarget) ? ag.applyTarget : (options.some((o) => o.value === selectedId) ? selectedId : 'new');
  const targetLabel = target === 'new' ? '将新建一条结论草稿' : `将打开 ${target} 的详情草稿`;
  return `<details class="dfw-agent-apply" open>
    <summary>${ic('quote', '', 14)} 将回复带入结论台账 <span>人工审阅后才会保存</span></summary>
    <div class="dfw-agent-apply-body">
      <p>Agent 只提出建议。下面是可编辑的草稿；点击后在「结论详情」中打开，<strong>保存前不会改动任何结论</strong>。</p>
      <div class="dfw-agent-apply-row">
        <label class="dfw-agent-apply-label">写入目标</label>
        ${selectHtml('agentApplyTarget', options, target, 'data-change="agent-apply-target" aria-label="Agent 回复写入目标"')}
      </div>
      <label class="dfw-agent-apply-label" for="dfw-agent-apply-text">建议的结论摘要 <span>可继续编辑</span></label>
      <textarea id="dfw-agent-apply-text" class="dfw-textarea dfw-agent-apply-text" data-ui="agent-apply-text" rows="6" placeholder="Agent 回复会出现在这里，你可以删去推理过程、只保留可背书的结论摘要…">${esc(ag.applyText)}</textarea>
      <div class="dfw-agent-apply-foot">
        <span class="dfw-agent-apply-hint">${esc(targetLabel)} · 之后仍需点击保存</span>
        <button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="agent-apply">${ic('arrowUpRight', '', 14)} 带入结论详情审阅</button>
      </div>
      ${ag.applyError ? `<div class="dfw-agent-apply-error" role="alert">${ic('alert', '', 13)} ${esc(ag.applyError)}</div>` : ''}
    </div>
  </details>`;
}

function renderAgentDrawer(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open) {
    ag._paintedOpen = false;
    ag.maximized = false;
    return '';
  }
  const entering = !ag._paintedOpen;
  ag._paintedOpen = true;
  const { state, now } = app;
  const info = agentContextInfo(app, ag.context);
  const threads = agentThreadsFor(app, ag.context);
  const thread = ag.threadId ? (state.threads || []).find((t) => t.id === ag.threadId) : null;
  const messages = thread?.messages || [];
  const busy = Boolean(ag.busy);
  const sessionId = thread?.sessionId || ag.sessionId || '';
  const available = Boolean(app.agentRuntime) && !ag.unavailable;
  const maximized = Boolean(ag.maximized);
  const threadOptions = [{ value: '__new__', label: '＋ 新对话（当前场景）' }, ...threads.map((t) => ({
    value: t.id,
    label: `${t.title || '分析对话'} · ${fmtWhen(agentTime(t.updatedAt || t.createdAt), now)}`,
  }))];
  const selectedThread = thread && threads.some((t) => t.id === thread.id) ? thread.id : '__new__';
  const input = ag.input || '';
  const suggestions = agentSuggestions(ag.context);
  const facts = agentWelcomeFacts(app, ag.context);
  const busyAvailable = available && !busy;
  const sendDisabled = busy || !available || !String(input).trim();
  const welcomeHeading = info.type === 'general' ? '今天想先梳理哪件事？' : info.type === 'task' ? '一起看看这个作业的状态' : info.type === 'conclusion' ? '把这条结论放回证据里' : '把这条备忘理一理';
  const liveHtml = agentLiveInnerHtml(ag);
  const maxLabel = maximized ? '还原为侧边抽屉' : '放大 Agent 窗口';
  const busyText = busy ? '正在生成' : '';
  return `<div class="dfw-agent-layer${entering ? ' is-entering' : ''}${maximized ? ' is-maximized' : ''}" id="dfw-agent-layer" data-agent-view="${maximized ? 'max' : 'drawer'}">
    <button type="button" class="dfw-agent-scrim" data-action="agent-close" aria-label="关闭 Agent 分析" tabindex="-1"></button>
    <aside class="dfw-agent-drawer" role="dialog" aria-modal="true" aria-label="${maximized ? 'Agent 分析（放大视图）' : 'Agent 分析面板'}" aria-labelledby="dfw-agent-title" tabindex="-1">
      <header class="dfw-agent-head">
        <div class="dfw-agent-headinner">
          <div class="dfw-agent-headmain">
            <span class="dfw-agent-mark" aria-hidden="true">${ic('sparkles', '', 17)}</span>
            <div class="dfw-agent-headtext">
              <h2 id="dfw-agent-title">Agent 分析</h2>
              <p class="dfw-agent-headsub" title="${esc(info.title)}">${ic(info.icon, '', 12)} <span>${esc(info.label)}</span></p>
            </div>
          </div>
          <div class="dfw-agent-headactions">
            ${busy ? `<span class="dfw-agent-busy-pill" role="status"><i class="dfw-agent-busydot" aria-hidden="true"></i> ${busyText}</span>` : ''}
            <button type="button" class="dfw-agent-iconbtn" data-action="agent-maximize" aria-label="${maxLabel}" aria-pressed="${maximized ? 'true' : 'false'}" title="${maxLabel}（Esc 退出放大）">${agentMaximizeIcon(maximized)}</button>
            <button type="button" class="dfw-agent-iconbtn dfw-agent-close" data-action="agent-close" aria-label="关闭 Agent 分析" title="关闭 Agent 分析（Esc）">${ic('close', '', 18)}</button>
          </div>
        </div>
      </header>
      <div class="dfw-agent-subbar">
        <div class="dfw-agent-subbarinner">
          <div class="dfw-agent-threadselwrap">
            <label class="dfw-agent-threadlabel" for="dfw-agent-thread">对话</label>
            <div class="dfw-agent-threadsel">${selectHtml('agentThread', threadOptions, selectedThread, 'id="dfw-agent-thread" data-change="agent-thread" aria-label="当前场景的历史对话"')}</div>
          </div>
          <div class="dfw-agent-threadactions">
            <button type="button" class="dfw-agent-ghostbtn" data-action="agent-new" ${busy ? 'disabled' : ''} title="开始新对话">${ic('plus', '', 14)} <span>新对话</span></button>
            ${thread ? `<button type="button" class="dfw-agent-ghostbtn dfw-agent-delete${ag.deleteArmed === thread.id ? ' is-armed' : ''}" data-action="agent-delete" ${busy ? 'disabled' : ''} title="删除当前对话的本地记录；已在主对话中打开的 DSH 会话不受影响">${ic('trash', '', 14)} <span>${ag.deleteArmed === thread.id ? '确认删除' : '删除'}</span></button>` : ''}
          </div>
        </div>
      </div>
      <div class="dfw-agent-modelbar">
        <div class="dfw-agent-modelctl" data-agent-modelctl role="group" aria-label="当前 DSH 会话的模型设置">${agentModelCtlHtml(app, ag)}</div>
      </div>
      <div class="dfw-agent-body" data-scroll-key="agent-body" role="region" aria-label="Agent 对话内容" tabindex="0">
        <div class="dfw-agent-thread">
          ${!messages.length && !busy ? `<div class="dfw-agent-welcome">
            <div class="dfw-agent-welcomeicon" aria-hidden="true">${ic(info.icon, '', 24)}</div>
            <h3>${esc(welcomeHeading)}</h3>
            <p>${esc(info.intro)}</p>
            <div class="dfw-agent-facts">${facts.map((f) => `<span>${esc(f)}</span>`).join('')}</div>
            <div class="dfw-agent-welcomehint">${ic('arrowDown', '', 13)} 用下面的建议问题开始，或直接输入你的问题</div>
          </div>` : ''}
          ${messages.map((m) => agentMessageHtml(m, app)).join('')}
          ${busy ? `<div class="dfw-agent-msg is-assistant is-live" data-agent-live data-message-id="__live__">
            <div class="dfw-agent-msg-meta"><span class="dfw-agent-avatar assistant" aria-hidden="true">${ic('sparkles', '', 13)}</span><span class="dfw-agent-author">Agent</span><time data-agent-live-status>正在生成…</time></div>
            <div class="dfw-agent-bubble"><div class="dfw-agent-livebody" data-ui="agent-live-body">${liveHtml}</div></div>
          </div>` : ''}
          ${ag.error ? `<div class="dfw-agent-error" role="alert">${ic('alert', '', 14)} <span>${esc(ag.error)}</span></div>` : ''}
          ${!busy ? renderAgentApply(app, ag) : ''}
        </div>
      </div>
      <footer class="dfw-agent-composer">
        <div class="dfw-agent-composerinner">
          ${busyAvailable ? `<div class="dfw-agent-suggestions" aria-label="建议问题">${suggestions.map((s) => `<button type="button" class="dfw-agent-sug" data-action="agent-suggest" data-text="${esc(s)}">${ic('sparkles', '', 11)} <span>${esc(s)}</span></button>`).join('')}</div>` : ''}
          ${!available ? `<div class="dfw-agent-unavailable">${ic('alert', '', 14)} <span>${esc(ag.unavailable || 'Agent 运行时尚未就绪。请刷新页面；或使用「在主对话继续」在 DSH 主对话中打开分析。')}</span></div>` : ''}
          <div class="dfw-agent-composerbox${busy ? ' is-busy' : ''}">
            <textarea class="dfw-agent-input" data-ui="agent-input" rows="2" placeholder="${esc(available ? info.placeholder : 'Agent 运行时就绪后可在这里提问…')}" aria-label="向 Agent 提问" ${available ? '' : 'disabled'}>${esc(input)}</textarea>
            <div class="dfw-agent-composerbar">
              <div class="dfw-agent-composeactions">
                ${sessionId ? `<button type="button" class="dfw-agent-ghostbtn dfw-agent-continue" data-action="agent-continue" title="把当前页面 Agent 对话交给当前主对话，并发送一条交接消息继续分析" ${(busy || ag.handoffBusy) ? 'disabled' : ''}>${ic('external', '', 13)} <span>${ag.handoffBusy ? '正在交给主对话…' : '在主对话继续'}</span></button>` : ''}
                ${busy ? `<button type="button" class="dfw-agent-iconbtn dfw-agent-stop" data-action="agent-stop" aria-label="停止生成" title="停止生成">${ic('stop', '', 15)}</button>` : `<button type="button" class="dfw-agent-iconbtn dfw-agent-send" data-action="agent-send" aria-label="发送消息" title="发送（Ctrl + Enter）" ${sendDisabled ? 'disabled' : ''}>${ic('arrowUp', '', 16)}</button>`}
              </div>
            </div>
          </div>
          <div class="dfw-agent-composerfoot">
            <span class="dfw-agent-keyhint">${busy ? `${ic('info', '', 12)} 正在生成，可点停止取消本轮` : 'Enter 换行 · Ctrl + Enter 发送'}</span>
            <span class="dfw-agent-readonly">${ic('shield', '', 12)} <span>只读分析；不会自动改台账、写结论或提交/取消服务器作业</span></span>
          </div>
        </div>
      </footer>
    </aside>
  </div>`;
}

/* ---------------------------------------------------------------------- prompt */

function agentPromptTaskLine(app, t) {
  const j = t.job || {};
  const a = t.analysis || {};
  const p = t.prediction || {};
  const ph = phaseInfo(t, app.now);
  const pi = predictionInfo(t);
  const target = targetForceOf(t);
  const staticTask = a.kind === 'static' || j.calcKind === 'static';
  const project = (app.state.projects || []).find((x) => x.id === t.projectId)?.name || t.projectId || '未归属';
  const parts = [
    `[${t.id}] ${j.name || '未命名作业'}（项目：${project}）`,
    `状态 ${t.lifecycle?.status || '—'} / ${ph.label || '—'}`,
    `阶段 ${j.stage || '—'} · ${j.partition || '—'} ${j.cores || '—'}c · ${j.nodes || '—'}`,
  ];
  if (staticTask) {
    parts.push(`静态 SCF ${a.scfSteps || 0}${a.scfStepLimit ? `/${a.scfStepLimit}` : ''} 步（SCF 收敛=${a.scfConverged ? '是' : '否'}），无离子步 ETA`);
  } else {
    parts.push(`maxF ${fmtForce(a.maxF)} eV/Å${target !== null ? `（阈值 ${fmtForce(target)}）` : ''} · 离子步 ${a.ionicSteps || 0}${a.scfStepLimit ? ` · 当前 SCF ${a.scfSteps || 0}/${a.scfStepLimit}` : ''}${a.scfConverged ? '（SCF 收敛）' : ''} · maxF 达标=${a.forceReached === true ? '是' : '否'} · OUTCAR 收敛=${a.outcarConverged ? '是' : '否'}`);
    parts.push(pi.key === 'estimated' ? `ETA ${fmtWhen(pi.etaMs, app.now)}（${fmtRelative(pi.etaMs, app.now)}，${pi.label}，置信 ${p.confidence || '—'}，约 ${p.stepsRemaining ?? '?'} 步）` : `ETA：${predictLabelShort(pi)}${p.note ? `（${p.note}）` : ''}`);
  }
  if (j.startAtMs) parts.push(`开始 ${fmtDateTime(j.startAtMs)}`);
  if (j.endAtMs) parts.push(`时限上界 ${fmtDateTime(j.endAtMs)}（${fmtRelative(j.endAtMs, app.now)}）`);
  return `- ${parts.join('；')}`;
}

function agentPromptTaskDetail(app, t) {
  const j = t.job || {};
  const a = t.analysis || {};
  const p = t.prediction || {};
  const incar = j.incar || {};
  const lines = [agentPromptTaskLine(app, t)];
  lines.push(`  - 体系：${(j.elements || []).join('') || '—'}${j.natoms ? `，共 ${j.natoms} 原子（自由 ${j.freeAtoms ?? '?'} / 固定 ${j.fixedAtoms ?? '?'}）` : ''}；K 点 ${j.kpoints || '—'}；ENCUT ${incar.encut ?? '—'} eV；EDIFF ${incar.ediff ?? '—'}；EDIFFG ${incar.ediffg ?? '—'}；NSW ${incar.nsw ?? '—'}；IBRION ${incar.ibrion ?? '—'}；NELM ${incar.nelm ?? '—'}；ISPIN ${incar.ispin ?? '—'}；LDAU ${incar.ldau ?? '—'}`);
  lines.push(`  - 原始收敛字段：outcarConverged=${a.outcarConverged}；scfConverged=${a.scfConverged}；forceReached=${a.forceReached}；phase=${a.phase || '—'}；SCF 步数=${a.scfSteps ?? '—'} / 上限 ${a.scfStepLimit ?? '—'}；lastScfDelta=${j.lastScfDelta ?? '—'}`);
  if (p && Object.keys(p).length) lines.push(`  - 预测对象：status=${p.status}；applicable=${p.applicable}；confidence=${p.confidence}；targetForce=${p.targetForce ?? '—'}；stepsRemaining=${p.stepsRemaining ?? '—'}；secondsPerStep=${p.secondsPerStep ?? '—'}；r2=${p.r2 ?? '—'}；usedPoints=${p.usedPoints ?? '—'}；note=${p.note || '—'}`);
  if ((j.ionicSteps || []).length) {
    lines.push(`  - 最近离子步（step: maxF / E0）：${j.ionicSteps.slice(-8).map((x) => `${x.step}: ${x.maxF} / ${x.e0 ?? '—'}`).join('；')}`);
  }
  if (Array.isArray(j.scfSteps) && j.scfSteps.length) {
    lines.push(`  - 最近 SCF（iter: E / dE）：${j.scfSteps.slice(-6).map((x) => `${x.iter}: ${x.e ?? '—'} / ${x.de ?? x.dE ?? '—'}`).join('；')}`);
  }
  if (j.issue) lines.push(`  - 采集标记：${j.issue}`);
  return lines.join('\n');
}

function agentPromptContext(app, info) {
  const { state } = app;
  const server = state.server || {};
  const usage = server.usage || {};
  const ns = usage.nodeSummary || {};
  const running = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const projects = state.projects || [];
  const projectName = (id) => projects.find((p) => p.id === id)?.name || id || '未归属';
  const lines = [];
  lines.push('【页面上下文】');
  lines.push(`- 当前页面时间：${fmtDateTime(app.now)}。服务器最近成功同步：${server.lastSyncAt ? `${fmtDateTime(agentTime(server.lastSyncAt))}（${fmtRelative(agentTime(server.lastSyncAt), app.now)}）` : '尚无'}；SSH ${server.connected ? '已连接' : '未确认'}；${server.lastError ? `最近错误：${server.lastError}` : '无同步错误'}。`);
  lines.push(`- 服务器：${server.host || 'HPC'}（别名 ${server.alias || '—'}）；预算占用 ${usage.cpusUsed ?? '—'} / ${usage.quotaCap || state.settings?.quotaCap || 280} c；运行 ${usage.runningJobs ?? running.length} 个作业；空闲 ${usage.freeCpus ?? '—'} c；物理空闲 CPU ${ns.cpusIdle ?? usage.clusterIdleCpus ?? '—'} c（节点 ${ns.nodesIdle ?? '—'} 空闲 / ${ns.nodesTotal ?? '—'} 总计 / ${ns.nodesDown ?? '—'} 离线）。`);
  lines.push(`- 项目：${projects.map((p) => `${p.id}=${p.name}${p.status === 'archived' ? '（已归档）' : ''}`).join('；') || '无'}。`);
  if (server.nextWindow?.whenMs) {
    const nw = server.nextWindow;
    lines.push(`- 下次投递窗口：${nw.label || ''} ${fmtDateTime(nw.whenMs)}（${fmtRelative(nw.whenMs, app.now)}），置信 ${nw.confidence || '—'}，触发来源 ${(nw.sourceJobNames || []).join('、') || '—'}；${nw.note || ''}`);
  } else lines.push('- 下次投递窗口：暂无估算。');
  const releases = [...(server.nextWindows?.releases || [])].sort((a, b) => a.atMs - b.atMs);
  if (releases.length) {
    lines.push(`- 可能的释放顺序（按时间）：${releases.slice(0, 10).map((r) => `${r.name || r.jobId} ${r.cores}c @ ${fmtWhen(r.atMs, app.now)}（${r.source === 'walltime' ? '时限上界' : '预测'}，${r.confidence}）`).join('；')}。`);
  }
  lines.push('');
  lines.push('【正在运行的作业（服务器运行项目台账）】');
  if (running.length) {
    for (const t of running) lines.push(agentPromptTaskLine(app, t));
  } else lines.push('- 当前没有运行中的作业。');
  const pendingTasks = (state.tasks || []).filter((t) => t.lifecycle?.status === 'pending');
  if (pendingTasks.length) lines.push(`- 另有 ${pendingTasks.length} 个 PENDING 任务：${pendingTasks.map((t) => `${t.id} ${t.job?.name || ''}`).join('；')}`);
  const pendingPlans = (state.plans || []).filter((p) => (p.status || 'pending') === 'pending');
  lines.push('');
  lines.push('【待投递队列（人工计划，尚未提交）】');
  if (pendingPlans.length) {
    for (const p of pendingPlans) lines.push(`- ${p.id}「${p.title || '未命名'}」· 项目 ${projectName(p.projectId)} · ${p.cores || 28}c${p.binpack ? ' · 可并排投递' : ''} · 考虑窗口 ${p.windowCores || '—'}c · 备注 ${shortText(p.notes || '—', 120)}`);
  } else lines.push('- 当前队列为空。');
  const activeConclusions = (state.conclusions || []).filter((c) => c.status === 'active');
  const recentConclusions = [...activeConclusions].sort((a, b) => agentTime(b.updatedAt || b.createdAt) - agentTime(a.updatedAt || a.createdAt));
  lines.push('');
  lines.push('【结论台账（活跃）】');
  if (recentConclusions.length) {
    for (const c of recentConclusions.slice(0, 10)) lines.push(`- ${c.id}「${c.title}」· ${dfwConfidenceMeta(c.confidence).label}置信 · 项目 ${projectName(c.projectId)} · 证据作业 ${(c.evidenceJobIds || []).join('、') || '无'} · 摘要 ${shortText(c.summary || '', 420)}`);
  } else lines.push('- 目前尚无结论。');
  const openMemos = (state.memos || []).filter((m) => !m.done);
  lines.push('');
  lines.push('【未完成备忘】');
  if (openMemos.length) {
    for (const m of openMemos.slice(0, 10)) lines.push(`- ${m.id}「${m.title}」· 项目 ${projectName(m.projectId)} · ${shortText(m.body || '', 160)}`);
  } else lines.push('- 当前没有未完成备忘。');
  lines.push('');
  lines.push('【调度状态快照（服务器 ACCELERATION_STATE.json，可能滞后于 squeue）】');
  const snap = server.stateSnapshot || {};
  lines.push(`- phase=${snap.phase || '—'}；workflow=${snap.workflow || '—'}；updatedAt=${snap.updatedAt || '—'}`);
  if ((server.priorityOrder || []).length) lines.push(`- 优先级：${server.priorityOrder.map((p) => `P${p.priority ?? '?'} ${p.action || ''}`).join('；')}`);
  if (server.nextRequiredAction) lines.push(`- 旧调度提示原文（仅供理解批次意图，不是实时队列）：${shortText(server.nextRequiredAction, 900)}`);
  lines.push('');
  lines.push('【当前分析焦点】');
  if (info.type === 'task') {
    const t = (state.tasks || []).find((x) => x.id === info.id);
    if (t) {
      lines.push(agentPromptTaskDetail(app, t));
      const links = (state.conclusions || []).filter((c) => (c.evidenceJobIds || []).includes(t.id));
      lines.push(links.length ? `  - 已关联结论：${links.map((c) => `${c.id}「${c.title}」(${dfwConfidenceMeta(c.confidence).label})`).join('；')}` : '  - 目前没有结论引用这个作业作为证据。');
      const plans = pendingPlans.filter((p) => p.projectId === t.projectId);
      if (plans.length) lines.push(`  - 同项目待投递计划：${plans.map((p) => `${p.id} ${p.title} ${p.cores}c`).join('；')}`);
    } else lines.push(`- 未找到任务 ${info.id}，可能已被移除或尚未同步。`);
  } else if (info.type === 'conclusion') {
    const c = (state.conclusions || []).find((x) => x.id === info.id);
    if (c) {
      lines.push(`- ${c.id}「${c.title}」状态=${c.status}；置信度=${c.confidence}（${dfwConfidenceMeta(c.confidence).label}）；项目=${projectName(c.projectId)}；课题=${c.topic || '—'}；标签=${(c.tags || []).join('、') || '无'}；证据作业=${(c.evidenceJobIds || []).join('、') || '无'}；最后更新=${c.updatedAt || '—'}`);
      lines.push(`- 结论摘要原文：\n${c.summary || '（空）'}`);
      for (const eid of c.evidenceJobIds || []) {
        const t = (state.tasks || []).find((x) => x.id === eid);
        if (t) lines.push(agentPromptTaskDetail(app, t));
        else lines.push(`- 证据作业 ${eid} 当前不在任务台账中（可能已清除或未同步）。`);
      }
    } else lines.push(`- 未找到结论 ${info.id}。`);
  } else if (info.type === 'memo') {
    const m = (state.memos || []).find((x) => x.id === info.id);
    if (m) lines.push(`- ${m.id}「${m.title}」状态=${m.done ? '已完成' : '未完成'}；项目=${projectName(m.projectId)}；标签=${(m.tags || []).join('、') || '无'}；创建=${m.createdAt || '—'}；更新=${m.updatedAt || '—'}\n- 正文：\n${m.body || '（空）'}`);
    else lines.push(`- 未找到备忘 ${info.id}。`);
  } else {
    lines.push('- 综合分析：没有单一焦点记录；优先围绕正在运行的项目、收敛风险、投递窗口以及活跃结论/未完成备忘给出判断。');
  }
  return lines.join('\n');
}

function buildAgentPrompt(app, context, userText) {
  const info = agentContextInfo(app, context);
  const focus = context?.type === 'conclusion' ? '请特别评估当前结论的证据充分性、表述严谨性和置信度；如合适，给出可以直接替换原摘要的版本（保留适用条件与不确定性）。' : context?.type === 'task' ? '请特别区分观测到的收敛量、启发式 ETA 与 Slurm 时限上界；不要仅凭 ETA 断言一定会完成。' : context?.type === 'memo' ? '请把建议落到当前项目与计算进展上，避免空泛。' : '';
  return `你是「轻量 DFT 研究台」页面内的分析助手。你现在在一个独立的 DSH 会话里，由用户在页面抽屉中提问。请只进行基于以下台账的分析与写作，不要调用工具、不要读写文件或服务器、不要声称执行了任何命令。

【严格边界】
- 你看到的是页面最近一次同步的快照，不是实时 Slurm。不要编造未提供的数值、作业状态、结构或文献事实；信息不足时明确说明你还需要什么数据。
- OUTCAR/OSZICAR 直接观测值、ETA 启发式预测、Slurm 时限上界是不同证据级别；静态 SCF 不做离子步 ETA 外推。请明确区分。
- 你只能提出分析和建议，不能声称已提交/取消作业、已修改结论、备忘或任何台账。若写出 sbatch/scancel 命令，必须标注「建议命令，尚未执行，需用户确认」。
- 结论的修改必须由用户在本页「结论详情」中人工审阅并保存；不要假装已经保存。

【回答方式】
- 用中文回答。先给结论，再给关键证据与风险，最后给下一步可执行建议。不要复述整份上下文，只引用与问题相关的数字。
- 可以为“带入结论台账”给出可直接阅读的摘要段落；不要输出 JSON，不要用角色扮演或假装收到系统消息。
${focus ? `- ${focus}\n` : ''}
${agentPromptContext(app, info)}

【用户问题】
${userText}`;
}

/* ---------------------------------------------------------------------- runtime */

function normalizeModelCatalog(value) {
  const v = value && typeof value === 'object' ? value : {};
  const groups = [];
  for (const g of (Array.isArray(v.groups) ? v.groups : [])) {
    if (!g || typeof g !== 'object') continue;
    const models = [];
    for (const m of (Array.isArray(g.models) ? g.models : [])) {
      if (!m || typeof m !== 'object' || m.id === undefined || m.id === null || m.id === '') continue;
      const rawEfforts = m.reasoning && Array.isArray(m.reasoning.efforts) ? m.reasoning.efforts : [];
      const efforts = [];
      for (const e of rawEfforts) {
        if (!e || e.id === undefined || e.id === null || e.id === '') continue;
        efforts.push({ id: String(e.id), name: String(e.name || e.id) });
      }
      const reasoning = efforts.length ? {
        efforts,
        ...(m.reasoning.defaultEffort !== undefined && m.reasoning.defaultEffort !== null && m.reasoning.defaultEffort !== ''
          ? { defaultEffort: String(m.reasoning.defaultEffort) } : {}),
      } : null;
      models.push({ id: String(m.id), name: String(m.name || m.id), reasoning });
    }
    if (models.length) groups.push({ id: String(g.id !== undefined && g.id !== null ? g.id : ''), name: String(g.name || g.label || g.id || ''), models });
  }
  const d = normalizeModelSelection(v.default);
  const failures = Array.isArray(v.failures) ? v.failures.map((f) => ({
    label: String(f?.name || f?.provider || f?.id || '模型来源'),
    message: String(f?.message || f?.error || '加载失败'),
  })) : [];
  return { groups, default: d, failures };
}

function readBindingSelection(binding) {
  try {
    const face = binding && binding.session && binding.session.projections
      ? binding.session.projections.faceOf('modelSelection') : null;
    const snap = face && typeof face.getSnapshot === 'function' ? face.getSnapshot() : null;
    const next = snap && typeof snap === 'object' ? (snap.next || (snap.value && snap.value.next)) : null;
    return normalizeModelSelection(next);
  } catch (_) {
    return null;
  }
}

function createDftAgentRuntime(getCtx) {
  let current = null;
  let busy = false;
  let active = null;
  let modelCache = { at: 0, value: null };
  let modelInflight = null;

  function resolveServices() {
    const ctx = typeof getCtx === 'function' ? getCtx() : getCtx;
    if (!ctx) throw new Error('当前页面没有拿到 DSH 客户端上下文');
    const sessions = ctx.sessions || ctx.get?.('sessions');
    const remote = ctx.remote || ctx.get?.('remote');
    const remoteSession = remote?.session || ctx.get?.('remote.session') || ctx.get?.('remote')?.session;
    const remoteModels = remote?.models || ctx.get?.('remote.models') || ctx.get?.('remote')?.models;
    return { sessions, remote, remoteSession, remoteModels };
  }

  /**
   * Load the host's model catalog (`ctx.remote.models.catalog()`).
   * Returns the normalized groups/default/failures; failures are reported, never hidden.
   * Requires the page template to inject `remote.models` (plus remote.session).
   */
  async function loadModels(force) {
    const { remoteModels } = resolveServices();
    if (!remoteModels || typeof remoteModels.catalog !== 'function') {
      return { ok: false, error: 'DSH 模型目录服务不可用（模板需要注入 remote.models）' };
    }
    if (!force && modelCache.value && Date.now() - modelCache.at < 60000) return { ok: true, ...modelCache.value };
    if (!force && modelInflight) return modelInflight;
    const run = (async () => {
      let res;
      try { res = await remoteModels.catalog(); } catch (e) { return { ok: false, error: String(e?.message || e) }; }
      if (!res || res.ok !== true) return { ok: false, error: res?.error?.message || 'DSH 没有返回模型目录' };
      const value = normalizeModelCatalog(res.value);
      modelCache = { at: Date.now(), value };
      return { ok: true, ...value };
    })();
    if (force) return run;
    modelInflight = run;
    try { return await run; } finally { if (modelInflight === run) modelInflight = null; }
  }

  /**
   * Read the durable `modelSelection` projection of an existing thread's session
   * (without creating a session, and without disturbing `current`).
   */
  async function readThreadModel(thread) {
    try {
      if (!thread) return { ok: true, selection: null };
      if (current && current.threadId === thread.id && current.binding) {
        return { ok: true, selection: readBindingSelection(current.binding) };
      }
      if (!thread.sessionId) return { ok: true, selection: null };
      const { sessions } = resolveServices();
      if (!sessions || typeof sessions.retain !== 'function') return { ok: false, error: 'DSH sessions 服务不可用' };
      let ref = null;
      try {
        ref = sessions.retain(thread.sessionId, { source: 'dftBenchPage' });
        const binding = await ref.ready;
        return { ok: true, selection: readBindingSelection(binding) };
      } finally {
        try { ref?.release?.(); } catch (_) { /* ignore */ }
      }
    } catch (e) {
      return { ok: false, error: String(e?.message || e) };
    }
  }

  async function applySelection(cur, selection) {
    const { remoteSession } = resolveServices();
    if (!remoteSession || typeof remoteSession.selectModel !== 'function') {
      return { ok: false, error: 'DSH remote.session.selectModel 不可用' };
    }
    const args = { sessionId: cur.sid, provider: selection.provider, model: selection.model };
    if (selection.reasoningEffort !== undefined) args.reasoningEffort = selection.reasoningEffort;
    let res;
    try { res = await remoteSession.selectModel(args); } catch (e) { return { ok: false, error: String(e?.message || e) }; }
    if (!res || res.ok !== true) return { ok: false, error: res?.error?.message || 'DSH 拒绝了模型切换' };
    const selected = normalizeModelSelection(res.value && res.value.selected);
    return { ok: true, selected: selected || selection };
  }

  /**
   * Change the model / reasoning effort of the thread's DSH session now.
   * A thread that has not created its DSH session yet defers the choice to `ask`.
   */
  async function selectModel(thread, selection) {
    const wanted = normalizeModelSelection(selection);
    if (!wanted) return { ok: false, error: '无效的模型选择' };
    if (!thread || !thread.sessionId) return { ok: true, deferred: true, selected: wanted };
    try {
      const cur = await ensure(thread);
      const effective = readBindingSelection(cur.binding);
      if (effective && agentSameSelection(wanted, effective)) return { ok: true, selected: effective };
      return await applySelection(cur, wanted);
    } catch (e) {
      return { ok: false, error: String(e?.message || e) };
    }
  }

  async function ensure(thread, onSession) {
    const { sessions } = resolveServices();
    if (!sessions || typeof sessions.create !== 'function') throw new Error('DSH sessions 服务不可用');
    const threadId = thread?.id || '__adhoc__';
    if (current && current.threadId === threadId && current.binding) return current;
    if (current) {
      try { current.ref?.release?.(); } catch (_) { /* ignore */ }
      current = null;
    }
    let sid = thread?.sessionId || null;
    if (!sid) {
      sid = await sessions.create({});
      if (typeof onSession === 'function') {
        try { await onSession(sid); } catch (_) { /* the chat can still continue; persistence retried next turn */ }
      }
    }
    const ref = sessions.retain(sid, { source: 'dftBenchPage' });
    try {
      const binding = await ref.ready;
      current = { threadId, sid, ref, binding };
      return current;
    } catch (e) {
      try { ref.release?.(); } catch (_) { /* ignore */ }
      throw e;
    }
  }

  async function ask(thread, prompt, opts = {}) {
    if (busy) return { ok: false, error: '上一轮分析还在进行中，请稍候或先停止。', text: '', sessionId: current?.sid || null };
    busy = true;
    let ac = null;
    let binding = null;
    let sid = null;
    try {
      const { remoteSession } = resolveServices();
      if (!remoteSession || typeof remoteSession.follow !== 'function') throw new Error('DSH remote.session 服务不可用');
      const cur = await ensure(thread, opts.onSession);
      binding = cur.binding;
      sid = cur.sid;
      const session = binding.session;
      if (!session || typeof session.prompt !== 'function') throw new Error('DSH session 不能发送消息');
      ac = new AbortController();
      active = { session, ac, cancelRequested: false };
      let baseline = -1;
      let turn;
      let finalText = '';
      let liveText = '';
      let reason;
      let snapResolved = false;
      let snapResolve;
      const snapPromise = new Promise((resolve) => { snapResolve = resolve; });
      const resolveSnap = () => { if (!snapResolved) { snapResolved = true; snapResolve(); } };
      const loop = (async () => {
        try {
          for await (const frame of remoteSession.follow({
            address: { kind: 'session', sessionId: sid }, activate: true, assistantStream: true,
          }, ac.signal)) {
            if (frame.type === 'snapshot') {
              baseline = Number.isFinite(frame.cursor) ? frame.cursor : -1;
              resolveSnap();
              continue;
            }
            if (frame.type === 'assistant-stream') {
              const f = frame.frame || {};
              const ch = f.chunk;
              if (f.type === 'start') liveText = '';
              else if (f.type === 'chunk' && ch && ch.type === 'text-delta' && typeof ch.text === 'string') {
                liveText += ch.text;
                try { opts.onDelta?.(liveText); } catch (_) { /* UI only */ }
              }
              continue;
            }
            if (frame.type !== 'event') continue;
            const ev = frame.event || {};
            if (Number.isFinite(ev.seq) && ev.seq <= baseline) continue;
            if (ev.type === 'turn/start') {
              turn = ev.data?.turn;
              // Do not clear liveText here. The stream may deliver its first
              // text delta BEFORE the turn/start event (the QA mock does this,
              // and real transports do not guarantee event/delta ordering).
              // Wiping it made the live bubble briefly shrink from chunk 1 back
              // to chunk 2 only. A new `ask()` starts with liveText = '' already.
            } else if (ev.type === 'assistant/message') {
              const evTurn = ev.data?.turn;
              if (turn === undefined || evTurn === turn) {
                const blocks = ev.data?.message?.content || [];
                const t = Array.isArray(blocks) ? blocks.filter((b) => b && b.type === 'text').map((b) => b.text || '').join('') : '';
                if (t.trim()) finalText = t;
              }
            } else if (ev.type === 'turn/end') {
              const evTurn = ev.data?.turn;
              if (turn === undefined || evTurn === undefined || evTurn === turn) {
                reason = ev.data?.reason || { kind: 'unknown' };
                return;
              }
            }
          }
          if (!reason) reason = { kind: 'stream-ended' };
        } catch (e) {
          if (!reason) reason = (e?.name === 'AbortError') ? { kind: 'stream-aborted' } : { kind: 'transport-error', error: e };
        } finally {
          resolveSnap();
          try { ac.abort(); } catch (_) { /* ignore */ }
        }
      })();
      await Promise.race([snapPromise, new Promise((_, reject) => setTimeout(() => reject(new Error('等待 DSH 会话事件流超时，请稍后重试')), 15000))]);
      if (opts.signal?.aborted || active?.cancelRequested) {
        try { ac.abort(); } catch (_) { /* ignore */ }
        await loop.catch(() => {});
        return { ok: false, aborted: true, error: '已取消', text: finalText || liveText || '', sessionId: sid };
      }
      /* Apply the composer's chosen model before the first prompt so a new session
         (and a resumed one whose choice was not yet applied) uses exactly what the user picked. */
      if (opts.model) {
        const wanted = normalizeModelSelection(opts.model);
        if (wanted) {
          const effective = readBindingSelection(binding);
          if (!(effective && agentSameSelection(wanted, effective))) {
            const applied = await applySelection(cur, wanted);
            if (!applied.ok) {
              try { ac.abort(); } catch (_) { /* ignore */ }
              await loop.catch(() => {});
              return { ok: false, error: `模型切换失败：${applied.error || 'DSH 未接受该选择'}`, text: '', sessionId: sid };
            }
          }
        }
      }
      let res;
      try {
        res = await session.prompt([{ type: 'text', text: prompt }], 'queue');
      } catch (e) {
        try { ac.abort(); } catch (_) { /* ignore */ }
        await loop.catch(() => {});
        return { ok: false, error: String(e?.message || e), text: '', sessionId: sid };
      }
      if (!res || res.ok !== true) {
        try { ac.abort(); } catch (_) { /* ignore */ }
        await loop.catch(() => {});
        return { ok: false, error: res?.error?.message || 'DSH 未接受这条消息', text: '', sessionId: sid };
      }
      await loop;
      const text = finalText || liveText || '';
      if (text) { try { opts.onDelta?.(text); } catch (_) { /* ignore */ } }
      const kind = reason?.kind;
      if (kind === 'completed') return { ok: true, text, sessionId: sid };
      if (kind === 'aborted' || kind === 'cancelled') return { ok: false, aborted: true, text, error: '已取消本轮分析', sessionId: sid };
      if (kind === 'error') return { ok: false, text, error: reason.error?.message || 'Agent 运行失败', sessionId: sid };
      if (kind === 'blocked') return { ok: false, text, error: '请求被安全策略阻止', sessionId: sid };
      if (kind === 'max-tokens') return { ok: false, text, error: '回复达到最大 token 限制', sessionId: sid };
      if (kind === 'interrupted') return { ok: false, text, error: 'Agent 运行被中断', sessionId: sid };
      if (kind === 'stream-ended' || kind === 'stream-aborted') return { ok: false, text, error: text ? '事件流提前结束，回复可能不完整' : '事件流提前结束，请检查会话或重试', sessionId: sid };
      if (kind === 'transport-error') return { ok: false, text, error: reason.error?.message || '与 DSH 的事件流连接中断', sessionId: sid };
      return { ok: false, text, error: 'Agent 未正常结束，请重试', sessionId: sid };
    } catch (e) {
      if (ac) { try { ac.abort(); } catch (_) { /* ignore */ } }
      return { ok: false, error: String(e?.message || e), text: '', sessionId: sid };
    } finally {
      busy = false;
      active = null;
    }
  }

  function abort() {
    if (!active || active.cancelRequested) return;
    active.cancelRequested = true;
    try { active.session.cancel().catch(() => {}); } catch (_) { /* ignore */ }
  }

  function dispose() {
    if (active) {
      active.cancelRequested = true;
      try { active.session.cancel().catch(() => {}); } catch (_) { /* ignore */ }
      try { active.ac?.abort(); } catch (_) { /* ignore */ }
      active = null;
    }
    if (current) {
      try { current.ref?.release?.(); } catch (_) { /* ignore */ }
      current = null;
    }
    busy = false;
  }

  return { ask, abort, dispose, ensure, loadModels, readThreadModel, selectModel, get busy() { return busy; }, get sessionId() { return current?.sid || null; } };
}


/* 80-app.js — root controller for the lightweight DFT research bench.
 * The UI modules above render HTML strings. This file owns state, fetching,
 * event delegation, overlays, sync timers and the React <-> DOM bridge.
 */

const DFW_VIEWS = [
  { id: 'overview', label: '总览', icon: 'activity' },
  { id: 'tasks', label: '任务台账', icon: 'list' },
  { id: 'queue', label: '投递队列', icon: 'queue' },
  { id: 'projects', label: '项目', icon: 'folder' },
  { id: 'conclusions', label: '结论', icon: 'quote' },
  { id: 'memos', label: '备忘', icon: 'note' },
  { id: 'server', label: '服务器', icon: 'server' },
];
const DFW_VIEW_IDS = new Set(DFW_VIEWS.map((v) => v.id));
const DFW_API_BASE = '/dft-bench-api';

function dfwErrorText(error) {
  if (!error) return '未知错误';
  const data = error.data;
  const raw = data && data.error && (data.error.message || data.error.code)
    ? String(data.error.message || data.error.code)
    : String(error.message || error);
  if (error.status === 401 || /401|unauthor/i.test(raw)) return '后端已响应，但当前会话尚未授权（401）。请刷新页面或稍后重试。';
  if (/Failed to fetch|NetworkError|Load failed/i.test(raw)) return '无法连接研究台后端，请确认页面后端正在运行。';
  return raw;
}

async function dfwApi(path, { method = 'GET', body, allowNotOk = false } = {}) {
  let res;
  try {
    res = await fetch(`${DFW_API_BASE}${path}`, {
      method,
      credentials: 'same-origin',
      headers: body !== undefined ? { 'content-type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    const err = new Error('网络请求失败，无法连接研究台后端。');
    err.cause = error;
    throw err;
  }
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (error) { /* non JSON error page */ }
  if (!data) {
    const err = new Error(`后端返回了非 JSON 响应（HTTP ${res.status}）。请刷新页面或稍后重试。`);
    err.status = res.status;
    throw err;
  }
  if (!res.ok || (data.ok === false && !allowNotOk)) {
    const err = new Error(dfwErrorText({ data, message: `HTTP ${res.status}` }));
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

function createDftBenchApp(hostEl, getCtx) {
  const app = {
    host: hostEl,
    getCtx: typeof getCtx === 'function' ? getCtx : () => null,
    state: null,
    summary: null,
    loaded: false,
    bootLoading: true,
    bootError: '',
    syncing: false,
    now: Date.now(),
    toast: null,
    ui: {
      view: 'overview',
      overviewTaskId: null,
      overviewChart: 'force',
      helpOpen: false,
      mobileNav: false,
    },
    agentRuntime: null,
    _unmounted: false,
  };
  return app;
}

/* ------------------------------------------------------------------ state */

function dfwAbsorbState(app, data, { syncFlag = true } = {}) {
  if (!data) return;
  if (data.state) {
    app.state = data.state;
    app.loaded = true;
    app.bootError = '';
  }
  if (data.summary !== undefined) app.summary = data.summary;
  if (syncFlag && typeof data.syncing === 'boolean') app.syncing = data.syncing;
  app.now = Date.now();
  dfwSyncUiFromState(app);
}

function dfwSyncUiFromState(app) {
  const state = app.state;
  if (!state) return;
  const tasks = state.tasks || [];
  const tu = ensureTaskUi(app);
  // Comparison selection is derived from persisted task.compare flags. Store it
  // in tu.selected so the existing task renderers can keep their simple shape.
  tu.selected = tasks.filter((t) => t.compare === true).map((t) => t.id);
  if (tu.detailId && !tasks.some((t) => String(t.id) === String(tu.detailId))) tu.detailId = null;
  if (!tasks.some((t) => String(t.id) === String(tu.selected[0])) && tu.compareOpen && !tu.selected.length) tu.compareOpen = false;

  const cu = ensureConclusionUi(app);
  if (cu.detailId && cu.detailId !== 'new' && !(state.conclusions || []).some((c) => String(c.id) === String(cu.detailId))) {
    cu.detailId = null;
    cu.pendingDraft = null;
  }
  if (cu.pendingDraft && String(cu.pendingDraft.id) !== String(cu.detailId)) cu.pendingDraft = null;

  const mu = ensureMemoUi(app);
  if (mu.detailId && mu.detailId !== 'new' && !(state.memos || []).some((m) => String(m.id) === String(mu.detailId))) {
    mu.detailId = null;
    mu.pendingDraft = null;
  }

  const q = ensureQueueUi(app);
  if (q.composer && q.composer.mode === 'edit' && q.composer.planId && !(state.plans || []).some((p) => p.id === q.composer.planId)) {
    q.composer = null;
    q.composerError = null;
  }
  const pu = ensureProjectUi(app);
  if (pu.composer && pu.composer.mode === 'edit' && pu.composer.projectId && !(state.projects || []).some((p) => p.id === pu.composer.projectId)) {
    pu.composer = null;
    pu.composerError = null;
  }
  const ag = ensureAgentUi(app);
  if (ag.threadId && !(state.threads || []).some((t) => t.id === ag.threadId)) ag.threadId = null;
  if (ag.open && ag.context && ag.context.type !== 'general' && ag.context.id) {
    const exists = ag.context.type === 'task'
      ? tasks.some((t) => String(t.id) === String(ag.context.id))
      : ag.context.type === 'conclusion'
        ? (state.conclusions || []).some((c) => String(c.id) === String(ag.context.id))
        : (state.memos || []).some((m) => String(m.id) === String(ag.context.id));
    if (!exists) ag.context = { type: 'general', id: '' };
  }
  const selected = new Set(tu.selected);
  if (app.ui.overviewTaskId && !tasks.some((t) => String(t.id) === String(app.ui.overviewTaskId))) app.ui.overviewTaskId = null;
  if (app.ui.overviewTaskId && !selected) { /* overviewTaskId is independent of compare */ }
  if (app.ui.view && !DFW_VIEW_IDS.has(app.ui.view)) app.ui.view = 'overview';
}

/* ---------------------------------------------------------- focus & paint */

function dfwCaptureFocus(app) {
  const ae = document.activeElement;
  if (!ae || !app.host || !app.host.contains(ae)) return null;
  let selector = null;
  if (ae.dataset && ae.dataset.ui) {
    selector = `[data-ui="${ae.dataset.ui}"]`;
  } else if (ae.id) {
    selector = `[id="${ae.id}"]`;
  } else if (ae.name && ae.form && ae.form.dataset && ae.form.dataset.form) {
    selector = `form[data-form="${ae.form.dataset.form}"] [name="${ae.name}"]`;
  }
  if (!selector) return null;
  let start = null;
  let end = null;
  try { start = ae.selectionStart; end = ae.selectionEnd; } catch (_) { /* not a text field */ }
  return { selector, start, end };
}

function dfwRestoreFocus(app, snap) {
  if (!snap || !app.host) return;
  let el = null;
  try { el = app.host.querySelector(snap.selector); } catch (_) { el = null; }
  if (!el) return;
  try {
    el.focus({ preventScroll: true });
    if (typeof snap.start === 'number' && typeof snap.end === 'number' && typeof el.setSelectionRange === 'function') {
      el.setSelectionRange(snap.start, snap.end);
    }
  } catch (_) { /* focus is best-effort */ }
}

function dfwScheduleToastClear(app, id) {
  clearTimeout(app._toastTimer);
  app._toastTimer = setTimeout(() => {
    if (app._unmounted) return;
    if (app.toast && app.toast.id === id) {
      app.toast = null;
      dfwPaint(app);
    }
  }, 4200);
}

function dfwToast(app, text, tone = 'ok') {
  const id = (app._toastSeq = (app._toastSeq || 0) + 1);
  app.toast = { id, text: String(text || ''), tone };
  dfwScheduleToastClear(app, id);
  return id;
}

function dfwScrollTop(app) {
  const scroller = app.host && app.host.querySelector('[data-dfw-scroll]');
  return scroller ? scroller.scrollTop : 0;
}

function dfwIsEditing(app) {
  const ae = document.activeElement;
  if (!ae || !app.host || !app.host.contains(ae)) return false;
  const tag = String(ae.tagName || '').toUpperCase();
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

function dfwPaint(app) {
  if (app._unmounted || !app.host) return;
  // An in-place stream owns the Agent DOM until its turn finishes. Background
  // refreshes (auto-sync, toast expiry, visibility events) must not replace the
  // whole page underneath an active stream: that was the visible flicker bug.
  const streamingAgent = app.ui && app.ui.agent;
  if (app._agentStreaming && streamingAgent && streamingAgent.busy) return;
  app.now = Date.now();
  if (app.state) dfwSyncUiFromState(app);
  const focusSnap = dfwCaptureFocus(app);
  const scrollTop = dfwScrollTop(app);
  const agentBody = app.host.querySelector('.dfw-agent-body');
  const agentOldTop = agentBody ? agentBody.scrollTop : 0;
  const agentAtBottom = agentBody ? (agentBody.scrollHeight - agentBody.scrollTop - agentBody.clientHeight < 80) : true;
  let html;
  try {
    html = !app.loaded ? dfwRenderBoot(app) : dfwRenderApp(app);
  } catch (error) {
    console.error('[dft-research-bench] render failed', error);
    html = dfwRenderFatal(app, error);
  }
  app.host.innerHTML = html;
  const scroller = app.host.querySelector('[data-dfw-scroll]');
  if (scroller) scroller.scrollTop = scrollTop;
  const newAgentBody = app.host.querySelector('.dfw-agent-body');
  if (newAgentBody) {
    if (app._agentScrollBottom || agentAtBottom) newAgentBody.scrollTop = newAgentBody.scrollHeight;
    else newAgentBody.scrollTop = agentOldTop;
  }
  if (app._agentScrollBottom && newAgentBody) app._agentScrollBottom = false;
  if (app._focusAfterPaint) {
    const target = app.host.querySelector(app._focusAfterPaint);
    app._focusAfterPaint = null;
    if (target) {
      try { target.focus({ preventScroll: false }); } catch (_) { /* ignore */ }
    }
  } else {
    dfwRestoreFocus(app, focusSnap);
  }
}

/* --------------------------------------------------------------- rendering */

function dfwRenderBoot(app) {
  const error = app.bootError && !app.bootLoading;
  return `<div class="dfw-boot">
    <div class="dfw-boot-card ${error ? 'is-error' : ''}">
      <div class="dfw-boot-mark">${error ? ic('alert', '', 34) : `<span class="dfw-spinner">${ic('atom', '', 34)}</span>`}</div>
      <div class="dfw-eyebrow">DFT RESEARCH BENCH</div>
      <h1>${error ? '暂时无法打开研究台' : '正在打开轻量 DFT 研究台'}</h1>
      <p>${error ? esc(app.bootError) : '正在读取本机台账，并检查 HPC 的最近同步状态。真实数据只会显示在授权的 DSH 会话内。'}</p>
      ${error ? `<div class="dfw-boot-actions"><button type="button" class="dfw-btn dfw-btn-primary" data-action="boot-retry">${ic('refresh', '', 15)} 重新连接</button></div><small>如果刚重载过插件，后端可能需要几秒钟完成挂载；也可以稍后刷新整个 DSH 页面。</small>` : `<div class="dfw-boot-progress"><i></i></div>`}
    </div>
  </div>`;
}

function dfwRenderFatal(app, error) {
  return `<div class="dfw-boot"><div class="dfw-boot-card is-error">
    <div class="dfw-boot-mark">${ic('alert', '', 34)}</div>
    <div class="dfw-eyebrow">RENDER ERROR</div>
    <h1>页面渲染遇到问题</h1>
    <p>${esc(String(error && error.message ? error.message : error || '未知错误'))}</p>
    <div class="dfw-boot-actions"><button type="button" class="dfw-btn dfw-btn-primary" data-action="boot-retry">${ic('refresh', '', 15)} 重试</button></div>
    <small>请把这条错误信息发给维护者；你的数据未受影响。</small>
  </div></div>`;
}

function dfwRenderTopbar(app) {
  const state = app.state || {};
  const server = state.server || {};
  const tasks = state.tasks || [];
  const running = tasks.filter((t) => t.lifecycle && t.lifecycle.status === 'running').length;
  const pendingPlans = (state.plans || []).filter((p) => p.status === 'pending' || p.status === 'draft' || !p.submittedAt && !p.status).length;
  const memosOpen = (state.memos || []).filter((m) => !m.done).length;
  const lastSync = server.lastSyncAt ? Date.parse(server.lastSyncAt) : 0;
  const syncLabel = app.syncing ? '正在更新 SSH…' : server.lastError ? '更新未成功' : '更新 SSH 服务器';
  const syncSub = app.syncing ? '正在读取 HPC 实时状态' : server.lastError ? (lastSync ? `异常 · ${fmtRelative(lastSync, app.now)}同步过` : '点击重试') : lastSync ? `${fmtRelative(lastSync, app.now)}已更新` : '点击获取实时快照';
  const syncTitle = lastSync ? `点击从 HPC 更新 SSH 快照 · 最近成功：${fmtWhen(lastSync, app.now)}` : '点击从 HPC 更新 SSH 快照（当前尚无成功记录）';
  const nav = DFW_VIEWS.map((v) => {
    let count = 0;
    if (v.id === 'tasks') count = running;
    else if (v.id === 'queue') count = pendingPlans;
    else if (v.id === 'memos') count = memosOpen;
    return `<button type="button" role="tab" aria-selected="${app.ui.view === v.id}" class="dfw-navbtn ${app.ui.view === v.id ? 'is-active' : ''}" data-action="nav" data-view="${v.id}">${ic(v.icon, '', 15)}<span>${esc(v.label)}</span>${count ? `<em>${count}</em>` : ''}</button>`;
  }).join('');
  return `<header class="dfw-topbar">
    <div class="dfw-topbar-inner">
      <button type="button" class="dfw-brand" data-action="nav" data-view="overview" aria-label="回到总览">
        <span class="dfw-brand-mark"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2.9 20 7.35v9.3L12 21.1 4 16.65v-9.3L12 2.9Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 8.4v6.2M8.8 11.9h6.4" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" opacity="0.55"/><circle cx="12" cy="7.6" r="1.5" fill="currentColor"/><circle cx="8.2" cy="14.7" r="1.5" fill="currentColor"/><circle cx="15.8" cy="14.7" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="2.1" fill="currentColor"/></svg></span>
        <span class="dfw-brand-text"><strong>轻量 DFT 研究台</strong><small>HPC · 当前账号 · 本地台账</small></span>
      </button>
      <nav class="dfw-nav" role="tablist" aria-label="研究台视图">${nav}</nav>
      <div class="dfw-topbar-actions">
        <button type="button" class="dfw-syncpill ${app.syncing ? 'is-busy' : ''} ${server.lastError ? 'is-error' : ''}" data-action="sync" aria-label="${esc(syncTitle)}" title="${esc(syncTitle)}${server.lastError ? ` · 最近错误：${esc(server.lastError)}` : ''}" ${app.syncing ? 'disabled' : ''}>
          ${ic('refresh', '', 14)}<span><strong>${esc(syncLabel)}</strong><small>${esc(syncSub)}</small></span>
        </button>
        <button type="button" class="dfw-topicon" data-action="metrics-help-open" title="指标口径与预测说明" aria-label="指标口径与预测说明">${ic('info', '', 17)}</button>
        <button type="button" class="dfw-topagent" data-action="agent-open" data-general="1" title="在独立 DSH 会话中进行只读分析">${ic('sparkles', '', 15)}<span>Agent 分析</span></button>
      </div>
    </div>
  </header>`;
}

function dfwRenderFooter(app) {
  const server = app.state && app.state.server ? app.state.server : {};
  const lastSync = server.lastSyncAt ? Date.parse(server.lastSyncAt) : 0;
  return `<footer class="dfw-footer">
    <div class="dfw-footer-left">${ic('atom', '', 15)}<span>轻量 DFT 研究台</span><em>HPC · 当前账号</em></div>
    <div class="dfw-footer-right">
      <span>${ic('shield', '', 13)} 同步只读；提交 / 取消须二次确认</span>
      <span>${ic('clock', '', 13)} ${lastSync ? `最近同步 ${esc(fmtWhen(lastSync, app.now))}` : '尚未同步'}</span>
    </div>
  </footer>`;
}

function dfwRenderView(app) {
  switch (app.ui.view) {
    case 'tasks': return renderTasksView(app);
    case 'queue': return renderQueueView(app);
    case 'projects': return renderProjectsView(app);
    case 'conclusions': return renderConclusionsView(app);
    case 'memos': return renderMemosView(app);
    case 'server': return renderServerView(app);
    case 'overview':
    default: return renderOverview(app);
  }
}

function dfwRenderHelpOverlay(app) {
  if (!app.ui.helpOpen) return '';
  return `<div class="dfw-overlay dfw-overlay-help" role="dialog" aria-modal="true" aria-label="指标口径与预测说明">
    <button type="button" class="dfw-overlay-scrim" data-action="help-close" aria-label="关闭说明"></button>
    <div class="dfw-overlay-panel dfw-help-panel">
      <div class="dfw-overlay-top"><button type="button" class="dfw-back" data-action="help-close">${ic('arrowLeft', '', 16)} 返回研究台</button><div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">METRICS &amp; METHOD</span><button type="button" class="dfw-iconbtn" data-action="help-close" aria-label="关闭说明">${ic('close', '', 18)}</button></div></div>
      <div class="dfw-help-head"><div class="dfw-eyebrow">HOW TO READ THIS DESK</div><h2>指标口径与预测说明</h2><p>这个工作台只把可观察的东西画成趋势。凡是从趋势外推的时间，都只是启发式估计，不等同于作业结束。</p></div>
      <div class="dfw-help-grid">
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('activity', '', 20)}</span><h3>最大残余力 maxF</h3><p>取 OUTCAR 末尾 <code>TOTAL-FORCE</code> 块中每个原子受力向量的模（3–5 列平方和开根号），再取最大值。只有弛豫 / 离子步任务适用；静态 SCF 和 K 点检查没有“力收敛”，会明确显示为不适用。</p><p class="dfw-muted">是否达到目标由任务 INCAR 的 <code>EDIFFG</code> 决定；台账中的 <code>outcarConverged</code> 与由 maxF 推导的阈值分开保留。</p></article>
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('trendDown', '', 20)}</span><h3>能量收敛 E0 / dE</h3><p><code>E0</code> 是 OSZICAR 最后一步离子电子步的总能；<code>dE</code> 是相邻离子步或 SCF 步之间的能量差。总览与详情中的能量曲线、SCF 残差曲线均直接来自最新 OUTCAR/OSZICAR，不使用占位数据。</p></article>
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('clock', '', 20)}</span><h3>收敛时间 ETA</h3><p>用最近若干离子步的 <code>log(maxF)</code> 对步数做线性回归，结合该任务实际观测到的单步耗时，估计达到目标力所需的时间。只有趋势下降、样本足够且拟合有解释力时才标记为“可估计”；否则显示“暂不可估”，不硬凑时间。</p><p class="dfw-muted">ETA 同时受作业墙钟上限约束；Slurm 分区的真实排队与调度不会被本地线性外推改变。</p></article>
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('rocket', '', 20)}</span><h3>下一投递窗口</h3><p>按当前 Slurm 运行任务的最早结束 / 墙钟时间、待释放核数和台账配额（默认 280 核）推算“最早出现空档”的时间。它假设作业按其墙钟或预测结束时间退场，<strong>不是</strong> Slurm 调度器承诺。</p><p class="dfw-muted">你可以在“服务器”页调整配额上限与自动同步；窗口会在新同步后重算。</p></article>
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('refresh', '', 20)}</span><h3>同步与数据来源</h3><p>同步通过本机配置的 SSH 别名 只读访问 HPC：读取 <code>squeue</code> / <code>scontrol</code> 和作业目录里最新的 OUTCAR、OSZICAR，再写回本机台账。不会改动服务器文件。</p><p class="dfw-muted">阶段目录可能滞后于实际输出，所以阶段以最新输出文件与 Slurm 状态为准。最近同步 / 失败原因在顶部与“服务器”页可见。</p></article>
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('shield', '', 20)}</span><h3>真实提交与取消</h3><p>投递队列的“准备投递”会先运行 <code>sbatch --test-only submit.slurm</code> 做只读预检并展示命令；只有预检通过且你再次点击确认，才会真正 <code>sbatch</code>。取消作业使用 <code>scancel</code>，同样需要确认。手动“记录为已投递”只写本机台账。</p></article>
        <article class="dfw-help-card dfw-help-card-wide"><span class="dfw-help-ic">${ic('sparkles', '', 20)}</span><h3>Agent 分析</h3><p>Agent 在独立的 DSH 会话中只读查看本页快照，不会自动提交作业、取消计算或改写台账。把回复带入结论详情后，它只是一个未保存的草稿，必须由你在结论编辑区审阅并点击保存。</p></article>
      </div>
      <div class="dfw-help-foot"><button type="button" class="dfw-btn dfw-btn-primary" data-action="help-close">${ic('check', '', 15)} 知道了</button></div>
    </div>
  </div>`;
}

function dfwRenderToast(app) {
  if (!app.toast) return '';
  const tone = app.toast.tone || 'ok';
  const icon = tone === 'error' ? 'alert' : tone === 'info' ? 'info' : 'check';
  return `<div class="dfw-toast is-${esc(tone)}" role="status" aria-live="polite">${ic(icon, '', 16)}<span>${esc(app.toast.text)}</span><button type="button" class="dfw-toast-close" data-action="toast-close" aria-label="关闭提示">${ic('close', '', 13)}</button></div>`;
}

function dfwRenderApp(app) {
  let viewHtml;
  try {
    viewHtml = dfwRenderView(app);
  } catch (error) {
    console.error('[dft-research-bench] view render failed', error);
    viewHtml = `<div class="dfw-view"><div class="dfw-card dfw-render-error">${ic('alert', '', 22)}<div><h2>这个视图渲染失败</h2><p>${esc(String(error && error.message ? error.message : error))}</p></div><button type="button" class="dfw-btn dfw-btn-primary" data-action="boot-retry">${ic('refresh', '', 14)} 重新加载</button></div></div>`;
  }
  return `<div class="dfw-app" data-dfw-view="${esc(app.ui.view)}">
    <div class="dfw-scroll" data-dfw-scroll>
      ${dfwRenderTopbar(app)}
      <main class="dfw-main" id="dfw-main" tabindex="-1">${viewHtml}</main>
      ${dfwRenderFooter(app)}
    </div>
    ${dfwRenderGlobalOverlays(app)}
    ${renderActionConfirm(app)}
    ${dfwRenderHelpOverlay(app)}
    ${renderAgentDrawer(app)}
    ${dfwRenderToast(app)}
  </div>`;
}

/* Task / memo / conclusion overlays are opened from several views (watch-list
   arrows from the overview, memo preview cards, archive lists …). The per-view
   renderers already mount them while their own view is visible; mount the same
   dialogs globally for cross-view openings so they never disappear silently. */
function dfwRenderGlobalOverlays(app) {
  const view = app.ui.view;
  let html = '';
  if (view !== 'tasks') {
    const tu = ensureTaskUi(app);
    const detailTask = tu.detailId ? (app.state.tasks || []).find((t) => t.id === tu.detailId) : null;
    if (detailTask) html += renderTaskDetailOverlay(app, detailTask);
  }
  if (view !== 'memos') {
    const mu = ensureMemoUi(app);
    if (mu.detailId) html += renderMemoDetailOverlay(app);
  }
  if (view !== 'conclusions') {
    const cu = ensureConclusionUi(app);
    if (cu.detailId) html += renderConclusionDetailOverlay(app);
  }
  return html;
}

/* ------------------------------------------------------------------- boot */

async function dfwBoot(app) {
  if (app._unmounted) return;
  app.bootLoading = true;
  app.bootError = '';
  if (!app.loaded) dfwPaint(app);
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (app._unmounted) return;
    try {
      const data = await dfwApi('/state');
      dfwAbsorbState(app, data);
      app.bootLoading = false;
      app.bootError = '';
      dfwPaint(app);
      dfwAfterBoot(app);
      return;
    } catch (error) {
      lastError = error;
      if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 1300));
    }
  }
  if (app._unmounted) return;
  app.bootLoading = false;
  app.bootError = dfwErrorText(lastError);
  dfwPaint(app);
}

function dfwAfterBoot(app) {
  setTimeout(() => { if (!app._unmounted) dfwMaybeAutoSync(app); }, 1400);
}

function dfwStartTimers(app) {
  app._tick = setInterval(() => {
    if (app._unmounted) return;
    app.now = Date.now();
    dfwMaybeAutoSync(app);
  }, 15000);
  app._visibility = () => {
    if (app._unmounted || document.hidden) return;
    app.now = Date.now();
    dfwMaybeAutoSync(app);
    if (app.loaded) {
      // Refresh relative timestamps only if the user is not editing.
      if (!dfwIsEditing(app)) dfwPaint(app);
    }
  };
  document.addEventListener('visibilitychange', app._visibility);
}

function dfwMaybeAutoSync(app) {
  if (app._unmounted || !app.loaded || app.syncing || app.bootLoading || document.hidden) return;
  if (!app.state || !app.state.settings || app.state.settings.autoSync === false) return;
  const server = app.state.server || {};
  const last = Math.max(
    Date.parse(server.lastSyncAt || 0) || 0,
    Date.parse(server.lastAttemptAt || 0) || 0,
  );
  const interval = Math.max(30, Number(app.state.settings.syncIntervalSec) || 180) * 1000;
  if (!last || Date.now() - last >= interval) {
    dfwSync(app, { manual: false });
  }
}

async function dfwSync(app, { manual = true } = {}) {
  if (app._unmounted) return false;
  if (app.syncing) {
    if (manual) {
      dfwToast(app, '已有一个同步正在进行，请稍候。', 'info');
      dfwPaint(app);
    }
    return false;
  }
  app.syncing = true;
  if (manual) dfwPaint(app);
  try {
    const data = await dfwApi('/sync', { method: 'POST', body: {} });
    dfwAbsorbState(app, data, { syncFlag: false });
    app.syncing = false;
    if (manual) {
      dfwToast(app, data.joined ? '已附上正在进行的同步。' : '已同步 HPC 队列与最新输出。', 'ok');
      dfwPaint(app);
    } else if (!dfwIsEditing(app)) {
      dfwPaint(app);
    }
    return true;
  } catch (error) {
    app.syncing = false;
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data, { syncFlag: false });
    if (manual) {
      dfwToast(app, `同步失败：${dfwErrorText(error)}`, 'error');
      dfwPaint(app);
    } else if (!dfwIsEditing(app)) {
      dfwPaint(app);
    }
    return false;
  }
}

/* -------------------------------------------------------- generic actions */

async function dfwAction(app, action, payload = {}) {
  const data = await dfwApi('/action', { method: 'POST', body: { action, payload } });
  if (data.state) dfwAbsorbState(app, data);
  else {
    // A few endpoints only return summary; refresh so the UI is never stale.
    try { const fresh = await dfwApi('/state'); dfwAbsorbState(app, fresh); } catch (_) { /* keep local state */ }
  }
  return data;
}

async function dfwRefreshState(app) {
  const data = await dfwApi('/state');
  dfwAbsorbState(app, data);
  return data;
}

function dfwFindTask(app, id) {
  return (app.state.tasks || []).find((t) => String(t.id) === String(id)) || null;
}

function dfwPlanSort(a, b) {
  return (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
}

function dfwFormValue(form, name) {
  const el = form && form.elements ? form.elements.namedItem(name) : null;
  if (!el) return '';
  if (typeof el.value === 'string') return el.value;
  return '';
}

function dfwOpenConfirm(app, confirm) {
  app.ui.confirm = confirm;
  app.ui.helpOpen = false;
  dfwPaint(app);
}

async function dfwPreviewSubmit(app, planId, confirmRef) {
  const c = confirmRef || app.ui.confirm;
  if (!c || c.type !== 'submit-plan') return;
  c.previewStatus = 'loading';
  c.previewOutput = '';
  c.previewError = '';
  c.busy = false;
  c.error = '';
  dfwPaint(app);
  try {
    const data = await dfwApi('/job-action', {
      method: 'POST',
      body: { op: 'preview-submit', planId },
      allowNotOk: true,
    });
    if (app.ui.confirm !== c) return;
    if (data.state) dfwAbsorbState(app, data);
    c.previewStatus = data.ok ? 'ok' : 'fail';
    c.previewOutput = String(data.output || data.command || '');
    const apiError = data.error && typeof data.error === 'object'
      ? String(data.error.message || data.error.code || '')
      : String(data.error || '');
    c.previewError = data.ok ? '' : String(apiError || data.stderr || data.output || 'sbatch --test-only 未通过。');
    c.state = data.state || null;
    dfwPaint(app);
  } catch (error) {
    if (app.ui.confirm !== c) return;
    c.previewStatus = 'error';
    c.previewError = dfwErrorText(error);
    dfwPaint(app);
  }
}

async function dfwExecuteConfirm(app) {
  const c = app.ui.confirm;
  if (!c || c.busy) return;
  if (c.type === 'submit-plan') {
    if (c.previewStatus !== 'ok') return;
    c.busy = true;
    c.error = '';
    dfwPaint(app);
    try {
      const data = await dfwApi('/job-action', { method: 'POST', body: { op: 'submit-plan', planId: c.planId, confirm: true } });
      if (data.state) dfwAbsorbState(app, data);
      const jobId = data.slurmJobId || data.jobId || data.submittedJobId || (data.result && data.result.jobId) || '';
      app.ui.confirm = null;
      const msg = jobId ? `已提交到 HPC：Slurm #${jobId}。下一次同步后会进入任务台账。` : '已提交到 HPC。下一次同步后会进入任务台账。';
      dfwToast(app, msg, 'ok');
      dfwPaint(app);
      setTimeout(() => { if (!app._unmounted) dfwSync(app, { manual: false }); }, 900);
    } catch (error) {
      c.busy = false;
      c.error = dfwErrorText(error);
      if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
      dfwPaint(app);
    }
    return;
  }
  if (c.type === 'cancel-job') {
    c.busy = true;
    c.error = '';
    dfwPaint(app);
    try {
      const data = await dfwApi('/job-action', { method: 'POST', body: { op: 'cancel-job', jobId: c.jobId, confirm: true } });
      if (data.state) dfwAbsorbState(app, data);
      app.ui.confirm = null;
      dfwToast(app, `已发送 scancel #${c.jobId}。下一次同步会刷新作业状态。`, 'ok');
      dfwPaint(app);
      setTimeout(() => { if (!app._unmounted) dfwSync(app, { manual: false }); }, 900);
    } catch (error) {
      c.busy = false;
      c.error = dfwErrorText(error);
      if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
      dfwPaint(app);
    }
    return;
  }
  if (c.type === 'delete-plan' || c.type === 'archive-project' || c.type === 'restore-project' || c.type === 'delete-conclusion' || c.type === 'delete-memo') {
    c.busy = true;
    c.error = '';
    dfwPaint(app);
    let action = '';
    let payload = {};
    let okMsg = '';
    if (c.type === 'delete-plan') { action = 'plan.delete'; payload = { id: c.planId }; okMsg = '计划已删除。'; }
    else if (c.type === 'archive-project') { action = 'project.archive'; payload = { id: c.projectId }; okMsg = '项目已归档，可在项目页随时恢复。'; }
    else if (c.type === 'restore-project') { action = 'project.restore'; payload = { id: c.projectId }; okMsg = '项目已恢复为进行中。'; }
    else if (c.type === 'delete-conclusion') { action = 'conclusion.delete'; payload = { id: c.conclusionId }; okMsg = '结论已永久删除。'; }
    else if (c.type === 'delete-memo') { action = 'memo.delete'; payload = { id: c.memoId }; okMsg = '备忘已永久删除。'; }
    try {
      const data = await dfwAction(app, action, payload);
      if (c.type === 'delete-conclusion') {
        const cu = ensureConclusionUi(app);
        if (String(cu.detailId) === String(c.conclusionId)) { cu.detailId = null; cu.pendingDraft = null; cu.deleteArmed = false; }
      }
      if (c.type === 'delete-memo') {
        const mu = ensureMemoUi(app);
        if (String(mu.detailId) === String(c.memoId)) { mu.detailId = null; mu.pendingDraft = null; mu.deleteArmed = false; }
      }
      app.ui.confirm = null;
      dfwToast(app, okMsg, 'ok');
      dfwPaint(app);
    } catch (error) {
      c.busy = false;
      c.error = dfwErrorText(error);
      if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
      dfwPaint(app);
    }
    return;
  }
  // Fallback for any future generic confirmation: close without doing damage.
  app.ui.confirm = null;
  dfwPaint(app);
}

/* ------------------------------------------------------------ Agent flows */

function dfwAgentContextFromButton(app, btn) {
  const type = btn.dataset.contextType || '';
  const id = btn.dataset.contextId || btn.dataset.id || '';
  if (type) return { type, id: String(id) };
  if (btn.closest('.dfw-overlay-task')) {
    const tu = ensureTaskUi(app);
    return { type: 'task', id: String(tu.detailId || '') };
  }
  return { type: 'general', id: '' };
}

function dfwOpenAgent(app, context, prompt = '') {
  const ag = ensureAgentUi(app);
  const same = ag.open && ag.context && ag.context.type === context.type && String(ag.context.id) === String(context.id);
  const threads = agentThreadsFor(app, context) || [];
  ag.context = { type: context.type || 'general', id: String(context.id || '') };
  ag.open = true;
  ag.maximized = false;
  ag.unavailable = '';
  ag.applyError = '';
  if (!ag.busy) {
    ag.error = '';
    if (!same) {
      ag.threadId = threads[0] ? threads[0].id : null;
      ag.sessionId = threads[0] && threads[0].sessionId ? threads[0].sessionId : null;
      ag.input = prompt || '';
      ag.live = '';
      ag.applyText = '';
    } else if (prompt) {
      ag.input = prompt;
    }
    if (ag.threadId) {
      const th = (app.state.threads || []).find((t) => t.id === ag.threadId);
      if (th) ag.sessionId = th.sessionId || ag.sessionId || null;
    }
    ag.applyTarget = ag.context.type === 'conclusion' && ag.context.id ? ag.context.id : 'new';
  }
  app._agentScrollBottom = true;
  app._focusAfterPaint = '[data-ui="agent-input"]';
  dfwPaint(app);
  // Model catalog / this thread's saved selection are loaded after the first
  // paint so opening the drawer never waits on the network. Failures are
  // rendered inline by dfwPaintAgentModel with a retry action.
  if (typeof dfwAgentOnOpen === 'function') dfwAgentOnOpen(app);
}

function dfwApplyAgent(app) {
  const ag = ensureAgentUi(app);
  const text = String(ag.applyText || '').trim();
  if (!text) {
    ag.applyError = '没有可带入的 Agent 回复。请先让 Agent 完成一轮分析。';
    dfwPaint(app);
    return;
  }
  const cu = ensureConclusionUi(app);
  let target = String(ag.applyTarget || 'new');
  const exists = target === 'new' || (app.state.conclusions || []).some((c) => String(c.id) === target);
  if (!exists) target = 'new';
  cu.detailId = target;
  cu.pendingDraft = { id: target, patch: { summary: text } };
  cu.error = '';
  cu.deleteArmed = false;
  ag.open = false;
  app.ui.view = 'conclusions';
  app._focusAfterPaint = '[data-ui="conclusion-summary"]';
  app._newDraftNotice = true;
  dfwToast(app, '已把回复带入结论详情，请审阅、补充后点击保存。', 'ok');
  dfwPaint(app);
}

/* `dfwPaint` replaces the whole host.  Agent conversations must stay steady
 * while tokens arrive, so opening a stream and committing its reply are both
 * done in place: the drawer, transcript container and composer textarea keep
 * their identity, caret, draft and scroll position from the first token
 * through the final message. */
function dfwAgentSubbarInnerHtml(app, ag) {
  const threads = agentThreadsFor(app, ag.context) || [];
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  const threadOptions = [{ value: '__new__', label: '＋ 新对话（当前场景）' }, ...threads.map((t) => ({
    value: t.id,
    label: `${t.title || '分析对话'} · ${fmtWhen(agentTime(t.updatedAt || t.createdAt), app.now)}`,
  }))];
  const selectedThread = thread && threads.some((t) => t.id === thread.id) ? thread.id : '__new__';
  return `<div class="dfw-agent-subbarinner">
    <div class="dfw-agent-threadselwrap">
      <label class="dfw-agent-threadlabel" for="dfw-agent-thread">对话</label>
      <div class="dfw-agent-threadsel">${selectHtml('agentThread', threadOptions, selectedThread, 'id="dfw-agent-thread" data-change="agent-thread" aria-label="当前场景的历史对话"')}</div>
    </div>
    <div class="dfw-agent-threadactions">
      <button type="button" class="dfw-agent-ghostbtn" data-action="agent-new" ${ag.busy ? 'disabled' : ''} title="开始新对话">${ic('plus', '', 14)} <span>新对话</span></button>
      ${thread ? `<button type="button" class="dfw-agent-ghostbtn dfw-agent-delete${ag.deleteArmed === thread.id ? ' is-armed' : ''}" data-action="agent-delete" ${ag.busy ? 'disabled' : ''} title="删除当前对话的本地记录；已在主对话中打开的 DSH 会话不受影响">${ic('trash', '', 14)} <span>${ag.deleteArmed === thread.id ? '确认删除' : '删除'}</span></button>` : ''}
    </div>
  </div>`;
}

function dfwAgentStreamParts(app) {
  const layer = app.host && app.host.querySelector ? app.host.querySelector('#dfw-agent-layer') : null;
  if (!layer) return null;
  const drawer = layer.querySelector('.dfw-agent-drawer');
  const body = layer.querySelector('.dfw-agent-body');
  const threadBox = body ? body.querySelector('.dfw-agent-thread') : null;
  const input = layer.querySelector('[data-ui="agent-input"]');
  const footer = layer.querySelector('.dfw-agent-composer');
  if (!drawer || !body || !threadBox || !input || !footer) return null;
  return { layer, drawer, body, threadBox, input, footer, doc: app.host.ownerDocument || (typeof document !== 'undefined' ? document : null) };
}

function dfwAgentPatchStreamChrome(app, parts, streaming) {
  const ag = ensureAgentUi(app);
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  const subbar = parts.drawer.querySelector('.dfw-agent-subbar');
  if (subbar) subbar.innerHTML = dfwAgentSubbarInnerHtml(app, ag);

  const actions = parts.drawer.querySelector('.dfw-agent-headactions');
  if (actions) {
    const pill = actions.querySelector('.dfw-agent-busy-pill');
    if (streaming && !pill) {
      const node = parts.doc.createElement('span');
      node.className = 'dfw-agent-busy-pill';
      node.setAttribute('role', 'status');
      node.innerHTML = '<i class="dfw-agent-busydot" aria-hidden="true"></i> 正在生成';
      actions.insertBefore(node, actions.firstChild);
    } else if (!streaming && pill) {
      pill.remove();
    }
  }

  const modelctl = parts.drawer.querySelector('[data-agent-modelctl]');
  if (modelctl) modelctl.innerHTML = agentModelCtlHtml(app, ag);

  const box = parts.footer.querySelector('.dfw-agent-composerbox');
  if (box) box.classList.toggle('is-busy', streaming);
  const sugg = parts.footer.querySelector('.dfw-agent-suggestions');
  if (sugg) sugg.style.display = streaming ? 'none' : '';

  const available = Boolean(app.agentRuntime) && !ag.unavailable;
  const sessionId = (thread && thread.sessionId) || ag.sessionId || '';
  const composeActions = parts.footer.querySelector('.dfw-agent-composeactions');
  if (composeActions) {
    const continueBtn = sessionId
      ? `<button type="button" class="dfw-agent-ghostbtn dfw-agent-continue" data-action="agent-continue" title="把当前页面 Agent 对话交给当前主对话，并发送一条交接消息继续分析" ${(ag.busy || ag.handoffBusy) ? 'disabled' : ''}>${ic('external', '', 13)} <span>${ag.handoffBusy ? '正在交给主对话…' : '在主对话继续'}</span></button>`
      : '';
    const tail = streaming
      ? `<button type="button" class="dfw-agent-iconbtn dfw-agent-stop" data-action="agent-stop" aria-label="停止生成" title="停止生成">${ic('stop', '', 15)}</button>`
      : `<button type="button" class="dfw-agent-iconbtn dfw-agent-send" data-action="agent-send" aria-label="发送消息" title="发送（Ctrl + Enter）" ${(!available || !String(parts.input.value || '').trim()) ? 'disabled' : ''}>${ic('arrowUp', '', 16)}</button>`;
    composeActions.innerHTML = continueBtn + tail;
  }
  const hint = parts.footer.querySelector('.dfw-agent-keyhint');
  if (hint) hint.innerHTML = streaming ? `${ic('info', '', 12)} 正在生成，可点停止取消本轮` : 'Enter 换行 · Ctrl + Enter 发送';
  parts.drawer.setAttribute('aria-busy', streaming ? 'true' : 'false');
}

function dfwAgentLiveMessageHtml(app) {
  const ag = ensureAgentUi(app);
  return `<div class="dfw-agent-msg is-assistant is-live" data-agent-live data-message-id="__live__">
    <div class="dfw-agent-msg-meta"><span class="dfw-agent-avatar assistant" aria-hidden="true">${ic('sparkles', '', 13)}</span><span class="dfw-agent-author">Agent</span><time data-agent-live-status>正在生成…</time></div>
    <div class="dfw-agent-bubble"><div class="dfw-agent-livebody" data-ui="agent-live-body">${agentLiveInnerHtml(ag)}</div></div>
  </div>`;
}

function dfwAgentStreamBegin(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open || !ag.busy) return false;
  const parts = dfwAgentStreamParts(app);
  if (!parts) return false;
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  const messages = (thread && thread.messages) || [];
  const userMsg = messages.length ? messages[messages.length - 1] : null;
  if (!userMsg || userMsg.role !== 'user') return false;
  const prior = messages.slice(0, -1);

  // Append only. Existing committed message nodes stay in the DOM (never replace
  // threadBox.innerHTML on a continuation turn) so their scroll position and
  // identity survive the turn boundary. Drop transient idle-only siblings first.
  Array.from(parts.threadBox.children).forEach((node) => {
    if (node.classList && (node.classList.contains('dfw-agent-welcome') || node.classList.contains('dfw-agent-error') || node.classList.contains('dfw-agent-apply') || node.classList.contains('is-live'))) node.remove();
  });
  const committed = Array.from(parts.threadBox.children).filter((node) => node.classList && node.classList.contains('dfw-agent-msg') && !node.classList.contains('is-live'));
  const sameIds = committed.length === prior.length && committed.every((node, index) => node.getAttribute('data-message-id') === String(prior[index].id || ''));
  if (!sameIds) {
    // Only reconcile when the DOM and state genuinely disagree (e.g. a repaired
    // local thread). In the normal path this branch is never taken.
    parts.threadBox.innerHTML = prior.map((m) => agentMessageHtml(m, app)).join('');
  }
  parts.threadBox.insertAdjacentHTML('beforeend', agentMessageHtml(userMsg, app) + dfwAgentLiveMessageHtml(app));
  app._agentStreaming = true;
  parts.input.value = '';
  dfwAgentPatchStreamChrome(app, parts, true);
  // Keep the caret in the composer: the user can keep typing a follow-up or
  // draft while the reply streams in. This also lets them stop at any moment.
  try {
    parts.input.focus({ preventScroll: true });
    parts.input.setSelectionRange(0, 0);
  } catch (_) { try { parts.input.focus(); } catch (_) { /* ignore */ } }
  parts.body.scrollTop = parts.body.scrollHeight;
  app._agentScrollBottom = false;
  return true;
}

function dfwAgentStreamFinish(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open || ag.busy) return false;
  const parts = dfwAgentStreamParts(app);
  if (!parts) return false;
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  const messages = (thread && thread.messages) || [];
  const liveNode = parts.threadBox.querySelector(':scope > [data-agent-live]');
  if (!liveNode) return false;
  const active = parts.doc ? parts.doc.activeElement : null;
  const hadInputFocus = active === parts.input;
  const selStart = parts.input.selectionStart;
  const selEnd = parts.input.selectionEnd;
  const prevScroll = parts.body.scrollTop;
  const nearBottom = (parts.body.scrollHeight - parts.body.scrollTop - parts.body.clientHeight) < 32;

  // Promote the existing live node into the committed assistant message: same
  // outer element and same DOM id, no rebuild of the transcript. Only its inner
  // markup changes from raw stream text to the final rendered Markdown.
  const last = messages.length ? messages[messages.length - 1] : null;
  const assistant = last && last.role === 'assistant' ? last : null;
  if (assistant) {
    const tmp = parts.doc.createElement('div');
    tmp.innerHTML = agentMessageHtml(assistant, app);
    const fresh = tmp.firstElementChild;
    if (fresh) {
      liveNode.className = fresh.className;
      if (fresh.hasAttribute('data-message-id')) liveNode.setAttribute('data-message-id', fresh.getAttribute('data-message-id'));
      else liveNode.removeAttribute('data-message-id');
      liveNode.removeAttribute('data-agent-live');
      liveNode.innerHTML = fresh.innerHTML;
    } else {
      liveNode.remove();
    }
  } else {
    // A failed/aborted turn without assistant text: keep the user message, drop
    // the empty live bubble and show the error line below it.
    liveNode.remove();
  }
  parts.threadBox.querySelectorAll(':scope > .dfw-agent-error, :scope > .dfw-agent-apply').forEach((node) => node.remove());
  if (ag.error) parts.threadBox.insertAdjacentHTML('beforeend', `<div class="dfw-agent-error" role="alert">${ic('alert', '', 14)} <span>${esc(ag.error)}</span></div>`);
  if (!ag.busy) parts.threadBox.insertAdjacentHTML('beforeend', renderAgentApply(app, ag));
  app._agentStreaming = false;
  dfwAgentPatchStreamChrome(app, parts, false);
  if (nearBottom) parts.body.scrollTop = parts.body.scrollHeight;
  else parts.body.scrollTop = prevScroll;
  try {
    if (hadInputFocus || (parts.doc && parts.doc.activeElement === parts.doc.body)) {
      parts.input.focus({ preventScroll: true });
      if (typeof selStart === 'number' && typeof selEnd === 'number') parts.input.setSelectionRange(selStart, selEnd);
    }
  } catch (_) { /* focus is best effort */ }
  return true;
}

async function dfwSendAgent(app) {
  const ag = ensureAgentUi(app);
  if (ag.busy) return;
  const text = String(ag.input || '').trim();
  if (!text) return;
  if (!app.agentRuntime) {
    ag.error = 'Agent 运行时尚未就绪。请刷新页面后重试。';
    dfwPaint(app);
    return;
  }
  ag.error = '';
  ag.applyError = '';
  ag.live = '';
  ag.applyText = '';
  ag.busy = true;
  app._agentScrollBottom = true;
  const context = { type: ag.context.type || 'general', id: String(ag.context.id || '') };
  const prompt = buildAgentPrompt(app, context, text);
  const nowIso = new Date().toISOString();
  let threadId = ag.threadId || null;
  let streamUiStarted = false;
  try {
    if (!threadId) {
      const beforeIds = new Set((app.state.threads || []).map((t) => t.id));
      await dfwAction(app, 'thread.create', {
        contextType: context.type,
        contextId: context.id,
        title: truncate(text, 34),
        transport: 'dsh',
        messages: [{ role: 'user', content: text, createdAt: nowIso }],
      });
      const added = (app.state.threads || []).filter((t) => !beforeIds.has(t.id));
      const found = added[0] || (app.state.threads || []).find((t) => t.contextType === context.type && String(t.contextId) === String(context.id));
      if (!found) throw new Error('线程创建后未能读取本地会话记录。');
      threadId = found.id;
      ag.threadId = threadId;
    } else {
      await dfwAction(app, 'thread.append', { id: threadId, message: { role: 'user', content: text, createdAt: nowIso } });
    }
    ag.input = '';
    streamUiStarted = dfwAgentStreamBegin(app);
    if (!streamUiStarted) dfwPaint(app);
    const threadForAsk = () => (app.state.threads || []).find((t) => t.id === threadId) || { id: threadId };
    const result = await app.agentRuntime.ask(threadForAsk(), prompt, {
      model: ag.model || undefined,
      onSession: async (sid) => {
        ag.sessionId = sid;
        if (threadId) {
          try { await dfwAction(app, 'thread.update', { id: threadId, patch: { sessionId: sid, transport: 'dsh' } }); } catch (_) { /* response can still continue */ }
        }
      },
      onDelta: (liveText) => {
        ag.live = liveText;
        dfwPaintAgentLive(app);
      },
    });
    ag.busy = false;
    ag.live = '';
    const content = String(result && result.text ? result.text : '').trim();
    if (content) {
      if (threadId) {
        try {
          await dfwAction(app, 'thread.append', {
            id: threadId,
            message: { role: 'assistant', content, createdAt: new Date().toISOString(), meta: result && result.sessionId ? { sessionId: result.sessionId } : {} },
          });
        } catch (error) {
          ag.error = `回复已生成，但写入本地线程失败：${dfwErrorText(error)}`;
        }
      }
      ag.applyText = content;
      ag.applyError = '';
      if (ag.context.type === 'conclusion' && ag.context.id) ag.applyTarget = ag.context.id;
      else if (!ag.applyTarget) ag.applyTarget = 'new';
    }
    if (result && result.sessionId) ag.sessionId = result.sessionId;
    if (!result || !result.ok) {
      if (result && result.aborted) ag.error = '已停止本轮生成。';
      else ag.error = result && result.error ? result.error : 'Agent 未返回可用回复。';
    }
  } catch (error) {
    ag.busy = false;
    ag.live = '';
    ag.error = dfwErrorText(error);
  }
  if (streamUiStarted) {
    app._agentScrollBottom = false;
    const finishedInPlace = dfwAgentStreamFinish(app);
    if (!finishedInPlace) { app._agentStreaming = false; dfwPaint(app); }
  } else {
    app._agentScrollBottom = true;
    dfwPaint(app);
  }
}

function dfwOpenMainSession(app, sessionId) {
  const ctx = typeof app.getCtx === 'function' ? app.getCtx() : null;
  if (!ctx) throw new Error('无法访问 DSH 上下文。');
  const candidates = [];
  // Cordis client Context throws on reading a service that was not declared
  // in `inject`, so probe each route defensively instead of touching unknown
  // properties such as `ctx.workspace` while building the list.
  try { candidates.push(ctx.uiWorkspace); } catch (_) { /* not declared here */ }
  try {
    if (typeof ctx.get === 'function') candidates.push(ctx.get('uiWorkspace'));
  } catch (_) { /* service unavailable */ }
  for (const candidate of candidates) {
    if (candidate && typeof candidate.openSession === 'function') return candidate.openSession(sessionId);
  }
  throw new Error('当前 DSH 版本未提供打开主对话会话的入口（uiWorkspace.openSession）。');
}

function dfwResolveUiSession(ctx) {
  try { if (ctx && ctx.uiSession) return ctx.uiSession; } catch (_) { /* not declared here */ }
  try {
    if (ctx && typeof ctx.get === 'function') return ctx.get('uiSession') || null;
  } catch (_) { /* service unavailable */ }
  return null;
}

function dfwResolveSessions(ctx) {
  try { if (ctx && ctx.sessions) return ctx.sessions; } catch (_) { /* not declared here */ }
  try {
    if (ctx && typeof ctx.get === 'function') return ctx.get('sessions') || null;
  } catch (_) { /* service unavailable */ }
  return null;
}

function dfwCurrentMainSessionId(ctx) {
  const uiSession = dfwResolveUiSession(ctx);
  if (!uiSession) return '';
  const sources = [];
  try { if (uiSession.adapter && uiSession.adapter.current) sources.push(uiSession.adapter.current); } catch (_) { /* ignore */ }
  try { if (uiSession.current) sources.push(uiSession.current); } catch (_) { /* ignore */ }
  for (const source of sources) {
    try {
      const value = source && typeof source.getSnapshot === 'function'
        ? source.getSnapshot()
        : (source && typeof source === 'object' && 'value' in source ? source.value : null);
      if (value && value.key) return String(value.key);
    } catch (_) { /* try the next source shape */ }
  }
  return '';
}

function dfwIsPageAgentSession(app, row) {
  if (!row) return false;
  const id = String(row.id || '');
  if (id && (app.state.threads || []).some((t) => t && String(t.sessionId || '') === id)) return true;
  const title = String(row.displayTitle || row.title || '');
  // Page Agent sessions are created from `buildAgentPrompt`, whose first line
  // is this fixed prefix. They are the sessions that "在主对话继续" used to
  // open before the handoff behaviour existed; never treat them as the user's
  // real main conversation.
  return /^你是「轻量 DFT 研究台」页面/.test(title) || title.includes('页面内的分析助手');
}

function dfwFindMainSessionId(app, ctx) {
  const sessions = dfwResolveSessions(ctx);
  let byId = {};
  try {
    const snap = sessions && sessions.list && typeof sessions.list.getSnapshot === 'function'
      ? sessions.list.getSnapshot() : null;
    byId = snap && snap.byId ? snap.byId : {};
  } catch (_) { /* fall through with empty list */ }
  const rows = Object.values(byId || {}).filter((row) => row && row.id);
  const isRealUserSession = (row) => row && !dfwIsPageAgentSession(app, row)
    && row.origin !== 'subagent' && !row.parentId && row.blank !== true;
  const currentId = dfwCurrentMainSessionId(ctx);
  if (currentId && !dfwIsPageAgentSession(app, byId[currentId] || { id: currentId })) return currentId;
  const mainRows = rows.filter((row) => isRealUserSession(row) && Number((row.retainedBy && row.retainedBy.mainView) || 0) > 0);
  const pool = mainRows.length ? mainRows : rows.filter(isRealUserSession);
  pool.sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0));
  return pool.length ? String(pool[0].id) : '';
}

function dfwHandoffScene(app, context) {
  const type = context && context.type ? String(context.type) : 'general';
  const id = context && context.id !== undefined && context.id !== null ? String(context.id) : '';
  const state = app.state || {};
  if (type === 'task') {
    const task = (state.tasks || []).find((t) => String(t.id) === id);
    if (task) return `任务台账：${(task.job && (task.job.jobId || task.job.name)) || task.topic || id}`;
    return '任务台账';
  }
  if (type === 'conclusion') {
    const item = (state.conclusions || []).find((c) => String(c.id) === id);
    return item ? `结论：${item.title || id}` : '结论台账';
  }
  if (type === 'memo') {
    const item = (state.memos || []).find((m) => String(m.id) === id);
    return item ? `备忘：${item.title || id}` : '备忘台账';
  }
  return '工作台总览（一般分析）';
}

function dfwBuildMainHandoff(app, thread, context) {
  const MAX = 6500;
  const messages = (thread && Array.isArray(thread.messages) ? thread.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant'))
    .map((m) => `${m.role === 'user' ? '用户' : '页面 Agent'}：${String(m.content || '').trim()}`)
    .filter((line) => !/：$/.test(line));
  let transcript = messages.join('\n\n');
  let clipped = false;
  if (transcript.length > MAX) {
    transcript = transcript.slice(-MAX);
    clipped = true;
  }
  const scene = dfwHandoffScene(app, context);
  const header = '【轻量 DFT 研究台 · 主对话继续】\n'
    + '我在「轻量 DFT 研究台」页面内的 Agent 对话里做了一段分析。请接手下面的上下文，在当前主对话中继续，不要从头重复。\n'
    + '你可以使用当前主对话可用的工具；涉及实时任务或服务器数据时，以工作台实时同步或只读查询为准，不要编造。\n';
  const body = transcript
    ? `\n场景：${scene}\n\n--- 页面 Agent 对话记录${clipped ? '（较早内容已省略）' : ''} ---\n${transcript}\n--- 记录结束 ---\n`
    : `\n场景：${scene}\n（当前页面 Agent 对话尚无消息记录。）\n`;
  return `${header}${body}\n请直接接着上面的分析继续：先用要点确认你已掌握的关键结论与未决问题，再给出下一步判断和可执行建议。`;
}

async function dfwContinueInMain(app) {
  const ag = ensureAgentUi(app);
  if (ag.busy || ag.handoffBusy) {
    dfwToast(app, '请先停止当前生成，再在主对话继续。', 'info');
    dfwPaint(app);
    return;
  }
  const ctx = typeof app.getCtx === 'function' ? app.getCtx() : null;
  if (!ctx) {
    dfwToast(app, '无法访问 DSH 上下文，不能继续到主对话。', 'error');
    dfwPaint(app);
    return;
  }
  const sessions = dfwResolveSessions(ctx);
  if (!sessions || typeof sessions.retain !== 'function') {
    dfwToast(app, '当前 DSH 版本未提供主对话会话服务（sessions.retain）。', 'error');
    dfwPaint(app);
    return;
  }
  const targetId = dfwFindMainSessionId(app, ctx);
  if (!targetId) {
    dfwToast(app, '未找到可继续的主对话。请先在左侧打开一个主对话，再回到工作台点击此按钮。', 'info');
    dfwPaint(app);
    return;
  }
  const thread = (app.state.threads || []).find((t) => t.id === ag.threadId) || null;
  const handoff = dfwBuildMainHandoff(app, thread, ag.context);
  ag.handoffBusy = true;
  ag.error = '';
  dfwPaint(app);
  let ref = null;
  try {
    ref = sessions.retain(targetId, { source: 'dftBenchPage' });
    const binding = await ref.ready;
    const session = binding && binding.session;
    if (!session || typeof session.prompt !== 'function') throw new Error('DSH 主对话会话不支持发送消息。');
    const res = await session.prompt([{ type: 'text', text: handoff }], 'queue');
    if (!res || res.ok !== true) throw new Error((res && res.error && res.error.message) || 'DSH 没有接受这条交接消息。');
    await dfwOpenMainSession(app, targetId);
    ag.open = false;
    ag.handoffBusy = false;
    dfwToast(app, '已把当前对话交给主对话，并发送了一条交接消息。', 'ok');
  } catch (error) {
    ag.handoffBusy = false;
    ag.error = `交给主对话失败：${dfwErrorText(error)}`;
    dfwToast(app, ag.error, 'error');
    dfwPaint(app);
  } finally {
    try { if (ref && typeof ref.release === 'function') ref.release(); } catch (_) { /* ignore */ }
  }
}

/* --------------------------------------------------------- knowledge save */

function dfwCollectConclusionForm(form) {
  const val = (name) => String(dfwFormValue(form, name) || '').trim();
  const evidence = [];
  try { form.querySelectorAll('input[name="evidenceJobIds"]:checked').forEach((el) => evidence.push(String(el.value))); } catch (_) { /* ignore */ }
  return {
    title: val('title'),
    projectId: val('projectId'),
    topic: val('topic'),
    tags: val('tags').split(/[,，]/).map((s) => s.trim()).filter(Boolean),
    confidence: val('confidence') || 'pending',
    summary: val('summary'),
    evidenceJobIds: evidence,
  };
}

async function dfwSaveConclusion(app, form, { silent = false } = {}) {
  const cu = ensureConclusionUi(app);
  const existingId = String(dfwFormValue(form, 'id') || '').trim();
  const payload = dfwCollectConclusionForm(form);
  if (!payload.title) {
    cu.error = '请填写结论标题（必填）。';
    cu.pendingDraft = { id: existingId || 'new', patch: payload };
    dfwToast(app, cu.error, 'error');
    dfwPaint(app);
    app._focusAfterPaint = '[data-ui="conclusion-title"]';
    return null;
  }
  cu.error = '';
  cu.pendingDraft = { id: existingId || 'new', patch: payload };
  try {
    let savedId = existingId;
    if (existingId) {
      await dfwAction(app, 'conclusion.update', { id: existingId, patch: payload });
    } else {
      const beforeIds = new Set((app.state.conclusions || []).map((c) => c.id));
      await dfwAction(app, 'conclusion.create', payload);
      const added = (app.state.conclusions || []).filter((c) => !beforeIds.has(c.id));
      const found = added.find((c) => c.title === payload.title) || added[0];
      if (!found) throw new Error('结论已保存，但未能读取新建记录。');
      savedId = found.id;
    }
    cu.detailId = savedId;
    cu.pendingDraft = null;
    cu.error = '';
    cu.deleteArmed = false;
    if (!silent) dfwToast(app, existingId ? '结论已保存。' : '结论已创建并保存。', 'ok');
    return (app.state.conclusions || []).find((c) => String(c.id) === String(savedId)) || { id: savedId, ...payload };
  } catch (error) {
    cu.error = dfwErrorText(error);
    cu.pendingDraft = { id: existingId || 'new', patch: payload };
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
    if (!silent) dfwToast(app, `保存失败：${cu.error}`, 'error');
    dfwPaint(app);
    return null;
  }
}

function dfwCollectMemoForm(form) {
  const val = (name) => String(dfwFormValue(form, name) || '').trim();
  return {
    title: val('title'),
    projectId: val('projectId'),
    tags: val('tags').split(/[,，]/).map((s) => s.trim()).filter(Boolean),
    body: val('body'),
  };
}

async function dfwSaveMemo(app, form, { silent = false } = {}) {
  const mu = ensureMemoUi(app);
  const existingId = String(dfwFormValue(form, 'id') || '').trim();
  const payload = dfwCollectMemoForm(form);
  const doneEl = form.querySelector('[name="done"]');
  if (existingId && doneEl) payload.done = !!doneEl.checked;
  if (!payload.title) {
    mu.error = '请填写备忘标题（必填）。';
    mu.pendingDraft = { id: existingId || 'new', patch: payload };
    if (!silent) dfwToast(app, mu.error, 'error');
    dfwPaint(app);
    return null;
  }
  mu.error = '';
  mu.pendingDraft = { id: existingId || 'new', patch: payload };
  try {
    let savedId = existingId;
    if (existingId) {
      await dfwAction(app, 'memo.update', { id: existingId, patch: payload });
    } else {
      const beforeIds = new Set((app.state.memos || []).map((m) => m.id));
      await dfwAction(app, 'memo.create', payload);
      const added = (app.state.memos || []).filter((m) => !beforeIds.has(m.id));
      const found = added.find((m) => m.title === payload.title) || added[0];
      if (!found) throw new Error('备忘已保存，但未能读取新建记录。');
      savedId = found.id;
    }
    mu.detailId = savedId;
    mu.pendingDraft = null;
    mu.error = '';
    mu.deleteArmed = false;
    if (!silent) dfwToast(app, existingId ? '备忘已保存。' : '备忘已创建。', 'ok');
    return (app.state.memos || []).find((m) => String(m.id) === String(savedId)) || { id: savedId, ...payload };
  } catch (error) {
    mu.error = dfwErrorText(error);
    mu.pendingDraft = { id: existingId || 'new', patch: payload };
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
    if (!silent) dfwToast(app, `保存失败：${mu.error}`, 'error');
    dfwPaint(app);
    return null;
  }
}

async function dfwSavePlan(app, form) {
  const q = ensureQueueUi(app);
  const id = String(dfwFormValue(form, 'id') || '').trim();
  const title = String(dfwFormValue(form, 'title') || '').trim();
  const projectId = String(dfwFormValue(form, 'projectId') || '').trim();
  const topic = String(dfwFormValue(form, 'topic') || '').trim();
  const coresRaw = String(dfwFormValue(form, 'cores') || '').trim();
  const estRaw = String(dfwFormValue(form, 'estMinutes') || '').trim();
  const workdir = String(dfwFormValue(form, 'workdir') || '').trim();
  const note = String(dfwFormValue(form, 'note') || '').trim();
  const cores = Number(coresRaw);
  const estMinutes = estRaw === '' ? null : Number(estRaw);
  const draft = { title, projectId, topic, cores: Number.isFinite(cores) ? cores : coresRaw, estMinutes: Number.isFinite(estMinutes) ? estMinutes : null, workdir, note };
  const setDraft = () => {
    if (!q.composer) q.composer = { mode: id ? 'edit' : 'create', planId: id || undefined, defaults: {}, projectId };
    q.composer.defaults = draft;
    q.composer.projectId = projectId;
  };
  let message = '';
  if (!title) message = '请填写计划名称。';
  else if (!projectId) message = '请选择归属项目。';
  else if (!/^\d+$/.test(coresRaw) || !Number.isInteger(cores) || cores < 1 || cores > 280) message = '需要核数必须是 1–280 的整数。';
  else if (estRaw !== '' && (!Number.isFinite(estMinutes) || estMinutes < 0)) message = '预估耗时必须是非负数字。';
  if (message) {
    setDraft();
    q.composerError = message;
    dfwToast(app, message, 'error');
    dfwPaint(app);
    return false;
  }
  try {
    if (id) await dfwAction(app, 'plan.update', { id, patch: draft });
    else await dfwAction(app, 'plan.create', draft);
    q.composer = null;
    q.composerError = null;
    dfwToast(app, id ? '计划已更新。' : '已加入待投递队列。', 'ok');
    dfwPaint(app);
    return true;
  } catch (error) {
    setDraft();
    q.composerError = dfwErrorText(error);
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
    dfwToast(app, `保存失败：${q.composerError}`, 'error');
    dfwPaint(app);
    return false;
  }
}

async function dfwSaveProject(app, form) {
  const pu = ensureProjectUi(app);
  const id = String(dfwFormValue(form, 'id') || '').trim();
  const name = String(dfwFormValue(form, 'name') || '').trim();
  const shortName = String(dfwFormValue(form, 'shortName') || '').trim();
  const description = String(dfwFormValue(form, 'description') || '').trim();
  let color = '';
  try {
    const checked = form.querySelector('input[name="color"]:checked');
    color = checked ? String(checked.value || '') : '';
  } catch (_) { color = ''; }
  const draft = { name, shortName, description, color };
  const setDraft = () => {
    if (!pu.composer) pu.composer = { mode: id ? 'edit' : 'create', projectId: id || undefined };
    pu.composer.defaults = draft;
  };
  if (!name) {
    setDraft();
    pu.composerError = '请填写项目名称。';
    dfwToast(app, pu.composerError, 'error');
    dfwPaint(app);
    return false;
  }
  try {
    if (id) await dfwAction(app, 'project.update', { id, patch: draft });
    else await dfwAction(app, 'project.create', draft);
    pu.composer = null;
    pu.composerError = null;
    dfwToast(app, id ? '项目已更新。' : '项目已创建。', 'ok');
    dfwPaint(app);
    return true;
  } catch (error) {
    setDraft();
    pu.composerError = dfwErrorText(error);
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
    dfwToast(app, `保存失败：${pu.composerError}`, 'error');
    dfwPaint(app);
    return false;
  }
}

async function dfwSubmitMark(app, form) {
  const c = app.ui.confirm;
  if (!c || c.type !== 'mark-submitted' || c.busy) return;
  // Read the external (form="dfw-mark-form") controls before repainting:
  // dfwPaint replaces the whole host, detaching the old form and its
  // associated inputs, so reading them after the loading repaint loses them.
  const slurmJobId = String(dfwFormValue(form, 'slurmJobId') || '').trim();
  const message = String(dfwFormValue(form, 'message') || '').trim();
  c.slurmJobId = slurmJobId;
  c.message = message;
  c.busy = true;
  c.error = '';
  dfwPaint(app);
  try {
    await dfwAction(app, 'plan.markSubmitted', { id: c.planId, slurmJobId, message });
    app.ui.confirm = null;
    dfwToast(app, slurmJobId ? `已记录为已投递：Slurm #${slurmJobId}。` : '已记录为已投递。', 'ok');
    dfwPaint(app);
    setTimeout(() => { if (!app._unmounted) dfwSync(app, { manual: false }); }, 1000);
  } catch (error) {
    c.busy = false;
    c.error = dfwErrorText(error);
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
    dfwPaint(app);
  }
}

async function dfwMovePlan(app, id, dir) {
  const state = app.state;
  const plan = (state.plans || []).find((p) => p.id === id);
  if (!plan) return;
  const siblings = (state.plans || []).filter((p) => p.projectId === plan.projectId).sort(dfwPlanSort);
  const idx = siblings.findIndex((p) => p.id === id);
  if (idx < 0) return;
  let beforeId;
  if (dir < 0) {
    if (idx <= 0) return;
    beforeId = siblings[idx - 1].id;
  } else {
    if (idx >= siblings.length - 1) return;
    beforeId = siblings[idx + 2] ? siblings[idx + 2].id : null;
  }
  try {
    await dfwAction(app, 'plan.move', { id, projectId: plan.projectId, beforeId });
    dfwPaint(app);
  } catch (error) {
    dfwToast(app, `调整顺序失败：${dfwErrorText(error)}`, 'error');
    dfwPaint(app);
  }
}

/* --------------------------------------------------------- change handlers */

async function dfwHandleChange(app, el) {
  const change = el.dataset.change;
  if (!change) return;
  switch (change) {
    case 'agent-model':
    case 'agent-effort': {
      dfwAgentChangeModel(app, el);
      return;
    }
    case 'task-project': {
      const tu = ensureTaskUi(app);
      tu.project = el.value || 'all';
      dfwPaint(app);
      return;
    }
    case 'overview-task': {
      app.ui.overviewTaskId = el.value || null;
      dfwPaint(app);
      return;
    }
    case 'queue-project-filter': {
      const q = ensureQueueUi(app);
      q.projectFilter = el.value || 'all';
      dfwPaint(app);
      return;
    }
    case 'plan-move-project': {
      const id = el.dataset.id;
      const projectId = el.value || '';
      if (!id || !projectId) return;
      try {
        await dfwAction(app, 'plan.move', { id, projectId, beforeId: null });
        dfwToast(app, '计划已移动到新项目。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `移动失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'conclusion-project': {
      const cu = ensureConclusionUi(app);
      cu.project = el.value || 'all';
      dfwPaint(app);
      return;
    }
    case 'memo-project': {
      const mu = ensureMemoUi(app);
      mu.project = el.value || 'all';
      dfwPaint(app);
      return;
    }
    case 'server-interval': {
      const value = Number(el.value);
      if (!Number.isFinite(value) || value <= 0) return;
      try {
        await dfwAction(app, 'settings.update', { syncIntervalSec: value });
        dfwToast(app, '自动同步间隔已更新。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `更新失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'agent-thread': {
      const ag = ensureAgentUi(app);
      if (ag.busy) {
        dfwToast(app, '当前分析仍在生成，请先停止或等它结束再切换对话。', 'info');
        dfwPaint(app);
        return;
      }
      const value = el.value;
      ag.threadId = value && value !== '__new__' ? value : null;
      const thread = (app.state.threads || []).find((t) => t.id === ag.threadId);
      ag.sessionId = thread ? thread.sessionId || null : null;
      ag.error = '';
      ag.live = '';
      ag.applyError = '';
      ag.applyText = '';
      ag.input = '';
      app._agentScrollBottom = true;
      app._focusAfterPaint = '[data-ui="agent-input"]';
      dfwPaint(app);
      dfwAgentThreadChanged(app);
      return;
    }
    case 'agent-apply-target': {
      const ag = ensureAgentUi(app);
      ag.applyTarget = el.value || 'new';
      ag.applyError = '';
      dfwPaint(app);
      return;
    }
    default:
      return;
  }
}

/* ----------------------------------------------------------- input handlers */

function dfwHandleInput(app, el) {
  const ui = el.dataset.ui || el.dataset.input || '';
  const value = el.value;
  if (ui === 'task-search') {
    ensureTaskUi(app).query = value;
    dfwPaint(app);
    return;
  }
  if (ui === 'conclusion-search') {
    ensureConclusionUi(app).query = value;
    dfwPaint(app);
    return;
  }
  if (ui === 'memo-search') {
    ensureMemoUi(app).query = value;
    dfwPaint(app);
    return;
  }
  if (ui === 'agent-input') {
    const ag = ensureAgentUi(app);
    ag.input = value;
    // Only the Send button depends on the input text; update it in place so
    // typing (including IME composition) never fights a full re-render.
    const send = app.host.querySelector('[data-action="agent-send"]');
    if (send && !ag.busy && app.agentRuntime) send.disabled = !value.trim();
    return;
  }
  if (ui === 'agent-apply-text') {
    ensureAgentUi(app).applyText = value;
    return;
  }
  // Other text fields are read from the live DOM on submit. Their state is kept
  // in the form itself; we don't re-render on every keystroke.
}

/* ---------------------------------------------------------- action handlers */

async function dfwStartKnowledgeAgent(app, kind, btn) {
  const isConclusion = kind === 'conclusion';
  const id = String(btn.dataset.id || '').trim();
  if (!id) return;
  const form = app.host.querySelector(isConclusion ? '#dfw-conclusion-form' : '#dfw-memo-form');
  if (form) {
    const hidden = String(dfwFormValue(form, 'id') || '').trim();
    if (hidden === id) {
      const saved = isConclusion ? await dfwSaveConclusion(app, form, { silent: true }) : await dfwSaveMemo(app, form, { silent: true });
      if (!saved) return;
      dfwPaint(app);
    }
  }
  if (isConclusion) {
    const c = (app.state.conclusions || []).find((x) => String(x.id) === id);
    if (!c) { dfwToast(app, '找不到要分析的结论，可能已被删除。', 'error'); dfwPaint(app); return; }
    dfwOpenAgent(app, { type: 'conclusion', id: c.id }, dfwAgentPromptForConclusion(c));
  } else {
    const m = (app.state.memos || []).find((x) => String(x.id) === id);
    if (!m) { dfwToast(app, '找不到要梳理的备忘，可能已被删除。', 'error'); dfwPaint(app); return; }
    const prompt = `请帮我梳理这条研究备忘「${m.title}」：\n\n${m.body || '（暂无正文）'}\n\n所属项目：${(app.state.projects || []).find((p) => p.id === m.projectId)?.name || '未归属'}\n请结合当前台账把它放回研究进展中，给出：1）下一步最值得做的一件事；2）可以等待的事；3）风险或遗漏。`;
    dfwOpenAgent(app, { type: 'memo', id: m.id }, prompt);
  }
}

async function dfwHandleAction(app, action, btn) {
  switch (action) {
    case 'boot-retry':
      await dfwBoot(app);
      return;
    case 'toast-close':
      app.toast = null;
      clearTimeout(app._toastTimer);
      dfwPaint(app);
      return;
    case 'nav': {
      const view = btn.dataset.view;
      if (view && DFW_VIEW_IDS.has(view)) {
        app.ui.view = view;
        app.ui.mobileNav = false;
        app._resetScroll = true;
        dfwPaint(app);
        const scroller = app.host.querySelector('[data-dfw-scroll]');
        if (scroller) scroller.scrollTop = 0;
      }
      return;
    }
    case 'metrics-help-open':
      app.ui.helpOpen = true;
      dfwPaint(app);
      return;
    case 'help-close':
      app.ui.helpOpen = false;
      dfwPaint(app);
      return;
    case 'sync':
      await dfwSync(app, { manual: true });
      return;
    case 'copy-text':
    case 'task-stage-copy': {
      const text = btn.dataset.text || '';
      if (!text) return;
      const ok = copyToClipboard(text);
      dfwToast(app, ok ? (action === 'task-stage-copy' ? '阶段路径已复制。' : '已复制到剪贴板。') : '复制失败，请手动选择文本。', ok ? 'ok' : 'error');
      dfwPaint(app);
      return;
    }
    case 'overview-chart':
      app.ui.overviewChart = btn.dataset.value || 'force';
      dfwPaint(app);
      return;
    case 'agent-open': {
      const prompt = btn.dataset.prompt || '';
      const context = btn.dataset.general ? { type: 'general', id: '' } : dfwAgentContextFromButton(app, btn);
      dfwOpenAgent(app, context, prompt);
      return;
    }
    case 'agent-close': {
      const ag = ensureAgentUi(app);
      // Closing is always allowed, even mid-stream; releasing the in-place lock
      // lets the drawer actually disappear. The pending turn keeps running and
      // commits its reply to local state when it resolves.
      app._agentStreaming = false;
      ag.open = false;
      dfwPaint(app);
      return;
    }
    case 'agent-maximize': {
      dfwAgentToggleMaximize(app);
      return;
    }
    case 'agent-model-retry': {
      await dfwAgentRetryModel(app);
      return;
    }
    case 'agent-new': {
      const ag = ensureAgentUi(app);
      if (ag.busy) return;
      ag.threadId = null;
      ag.deleteArmed = null;
      ag.sessionId = null;
      ag.input = '';
      ag.error = '';
      ag.live = '';
      ag.applyText = '';
      ag.applyError = '';
      app._focusAfterPaint = '[data-ui="agent-input"]';
      dfwPaint(app);
      dfwAgentThreadChanged(app);
      return;
    }
    case 'agent-delete': {
      const ag = ensureAgentUi(app);
      if (ag.busy || !ag.threadId) return;
      if (ag.deleteArmed !== ag.threadId) {
        ag.deleteArmed = ag.threadId;
        dfwPaint(app);
        return;
      }
      const id = ag.threadId;
      ag.deleteArmed = null;
      try {
        await dfwAction(app, 'thread.delete', { id });
      } catch (e) {
        ag.error = (e && e.message) || String(e);
        dfwPaint(app);
        return;
      }
      if (ag.threadId === id) {
        ag.threadId = null;
        ag.sessionId = null;
        ag.input = '';
        ag.error = '';
        ag.live = '';
        ag.applyText = '';
        ag.applyError = '';
      }
      dfwToast(app, '已删除当前对话的本地记录。', 'ok');
      dfwPaint(app);
      dfwAgentThreadChanged(app);
      return;
    }
    case 'agent-suggest': {
      const ag = ensureAgentUi(app);
      if (ag.busy) return;
      ag.input = btn.dataset.text || '';
      ag.error = '';
      app._focusAfterPaint = '[data-ui="agent-input"]';
      dfwPaint(app);
      return;
    }
    case 'agent-send':
      await dfwSendAgent(app);
      return;
    case 'agent-stop': {
      try { if (app.agentRuntime) app.agentRuntime.abort(); } catch (_) { /* ignore */ }
      dfwToast(app, '正在停止生成…', 'info');
      dfwPaint(app);
      return;
    }
    case 'agent-continue':
      await dfwContinueInMain(app);
      return;
    case 'agent-apply':
      dfwApplyAgent(app);
      return;
    case 'conclusion-agent':
      await dfwStartKnowledgeAgent(app, 'conclusion', btn);
      return;
    case 'memo-agent':
      await dfwStartKnowledgeAgent(app, 'memo', btn);
      return;
    case 'task-filter': {
      const tu = ensureTaskUi(app);
      tu.filter = btn.dataset.value || 'all';
      dfwPaint(app);
      return;
    }
    case 'task-filter-reset': {
      const tu = ensureTaskUi(app);
      tu.filter = 'all';
      tu.project = 'all';
      tu.query = '';
      dfwPaint(app);
      return;
    }
    case 'task-sort-toggle': {
      const tu = ensureTaskUi(app);
      const order = ['eta', 'name', 'force'];
      tu.sort = order[(order.indexOf(tu.sort) + 1) % order.length];
      dfwPaint(app);
      return;
    }
    case 'task-open': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const tu = ensureTaskUi(app);
      tu.detailId = id;
      tu.compareOpen = false;
      dfwPaint(app);
      return;
    }
    case 'task-detail-close': {
      ensureTaskUi(app).detailId = null;
      dfwPaint(app);
      return;
    }
    case 'task-select': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const tu = ensureTaskUi(app);
      try {
        await dfwAction(app, 'task.toggleCompare', { id });
        const t = dfwFindTask(app, id);
        if (t && t.compare) dfwToast(app, '已加入对比台。', 'info');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `更新对比选择失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'task-archive': {
      const id = btn.dataset.id || '';
      if (!id) return;
      try {
        await dfwAction(app, 'task.archive', { id });
        dfwToast(app, '任务已归档，可在「已归档」中恢复。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `归档任务失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'task-restore': {
      const id = btn.dataset.id || '';
      if (!id) return;
      try {
        await dfwAction(app, 'task.restore', { id });
        dfwToast(app, '任务已恢复到活跃台账。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `恢复任务失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'task-clear-selection': {
      const tu = ensureTaskUi(app);
      const ids = [...tu.selected];
      if (!ids.length) return;
      for (const id of ids) {
        try { await dfwAction(app, 'task.toggleCompare', { id }); } catch (error) {
          dfwToast(app, `清空选择失败：${dfwErrorText(error)}`, 'error');
          dfwPaint(app);
          return;
        }
      }
      tu.compareOpen = false;
      dfwPaint(app);
      return;
    }
    case 'task-compare-open': {
      const tu = ensureTaskUi(app);
      if (!tu.selected.length) {
        dfwToast(app, '先选择至少一个任务再加入对比台。', 'info');
        dfwPaint(app);
        return;
      }
      tu.compareOpen = true;
      dfwPaint(app);
      return;
    }
    case 'task-compare-close': {
      ensureTaskUi(app).compareOpen = false;
      dfwPaint(app);
      return;
    }
    case 'job-cancel-prepare': {
      const id = btn.dataset.id || '';
      const task = dfwFindTask(app, id);
      if (!task) {
        dfwToast(app, '找不到这个任务，可能刚刚结束并完成了同步。', 'error');
        dfwPaint(app);
        return;
      }
      dfwOpenConfirm(app, { type: 'cancel-job', jobId: task.id, busy: false, error: '' });
      return;
    }
    case 'queue-cores': {
      const q = ensureQueueUi(app);
      const value = Number(btn.dataset.value);
      if (Number.isFinite(value) && value > 0) q.wantCores = value;
      dfwPaint(app);
      return;
    }
    case 'queue-groupby': {
      const q = ensureQueueUi(app);
      q.groupBy = btn.dataset.value === 'topic' ? 'topic' : 'project';
      dfwPaint(app);
      return;
    }
    case 'plan-new': {
      const q = ensureQueueUi(app);
      const projectId = btn.dataset.project || (q.projectFilter && q.projectFilter !== 'all' ? q.projectFilter : '');
      const cores = Number(btn.dataset.cores || q.wantCores || 28);
      q.composer = { mode: 'create', defaults: { projectId, cores }, projectId };
      q.composerError = null;
      app._focusAfterPaint = 'form[data-form="plan"] [name="title"]';
      dfwPaint(app);
      return;
    }
    case 'plan-edit': {
      const q = ensureQueueUi(app);
      const plan = (app.state.plans || []).find((p) => p.id === btn.dataset.id);
      if (!plan) { dfwToast(app, '找不到这个计划，可能已被删除。', 'error'); dfwPaint(app); return; }
      q.composer = {
        mode: 'edit',
        planId: plan.id,
        projectId: plan.projectId,
        defaults: {
          title: plan.title || '', projectId: plan.projectId || '', topic: plan.topic || '',
          cores: plan.cores ?? 28, estMinutes: plan.estMinutes ?? '', workdir: plan.workdir || '', note: plan.note || '',
        },
      };
      q.composerError = null;
      app._focusAfterPaint = 'form[data-form="plan"] [name="title"]';
      dfwPaint(app);
      return;
    }
    case 'plan-composer-close': {
      const q = ensureQueueUi(app);
      q.composer = null;
      q.composerError = null;
      dfwPaint(app);
      return;
    }
    case 'plan-submit-prepare': {
      const id = btn.dataset.id || '';
      const plan = (app.state.plans || []).find((p) => p.id === id);
      if (!plan) { dfwToast(app, '找不到这个计划。', 'error'); dfwPaint(app); return; }
      if (!plan.workdir) { dfwToast(app, '这个计划没有填写作业目录，无法预检。请先编辑。', 'info'); dfwPaint(app); return; }
      const c = { type: 'submit-plan', planId: id, previewStatus: 'loading', previewOutput: '', previewError: '', busy: false, error: '', resultOutput: '' };
      app.ui.confirm = c;
      app.ui.helpOpen = false;
      await dfwPreviewSubmit(app, id, c);
      return;
    }
    case 'confirm-preview-retry': {
      const c = app.ui.confirm;
      if (!c || c.type !== 'submit-plan') return;
      await dfwPreviewSubmit(app, c.planId, c);
      return;
    }
    case 'confirm-execute':
      await dfwExecuteConfirm(app);
      return;
    case 'confirm-close': {
      const c = app.ui.confirm;
      if (c && c.busy) return;
      app.ui.confirm = null;
      dfwPaint(app);
      return;
    }
    case 'plan-mark-prepare': {
      const id = btn.dataset.id || '';
      dfwOpenConfirm(app, { type: 'mark-submitted', planId: id, busy: false, error: '' });
      return;
    }
    case 'plan-delete-prepare': {
      const id = btn.dataset.id || '';
      dfwOpenConfirm(app, { type: 'delete-plan', planId: id, busy: false, error: '' });
      return;
    }
    case 'plan-reopen': {
      const id = btn.dataset.id || '';
      if (!id) return;
      try {
        await dfwAction(app, 'plan.reopen', { id });
        dfwToast(app, '计划已重新打开为待投递。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `重新打开失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'plan-move-up':
      await dfwMovePlan(app, btn.dataset.id || '', -1);
      return;
    case 'plan-move-down':
      await dfwMovePlan(app, btn.dataset.id || '', 1);
      return;
    case 'project-select': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const pu = ensureProjectUi(app);
      pu.selectedId = id;
      dfwPaint(app);
      return;
    }
    case 'project-tree-toggle': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const pu = ensureProjectUi(app);
      const currentlyExpanded = pu.expanded[id] !== false;
      pu.expanded[id] = !currentlyExpanded;
      dfwPaint(app);
      return;
    }
    case 'project-group-toggle': {
      const id = btn.dataset.id || '';
      const group = btn.dataset.group || 'active';
      if (!id) return;
      const pu = ensureProjectUi(app);
      const key = `${id}:${group}`;
      const currentlyExpanded = pu.groupExpanded[key] !== false;
      pu.groupExpanded[key] = !currentlyExpanded;
      dfwPaint(app);
      return;
    }
    case 'project-new': {
      const pu = ensureProjectUi(app);
      pu.composer = { mode: 'create', defaults: { name: '', shortName: '', description: '', color: '' } };
      pu.composerError = null;
      app._focusAfterPaint = 'form[data-form="project"] [name="name"]';
      dfwPaint(app);
      return;
    }
    case 'project-edit': {
      const pu = ensureProjectUi(app);
      const p = (app.state.projects || []).find((x) => x.id === btn.dataset.id);
      if (!p) { dfwToast(app, '找不到这个项目。', 'error'); dfwPaint(app); return; }
      pu.composer = { mode: 'edit', projectId: p.id, defaults: { name: p.name || '', shortName: p.shortName || '', description: p.description || '', color: p.color || '' } };
      pu.composerError = null;
      app._focusAfterPaint = 'form[data-form="project"] [name="name"]';
      dfwPaint(app);
      return;
    }
    case 'project-composer-close': {
      const pu = ensureProjectUi(app);
      pu.composer = null;
      pu.composerError = null;
      dfwPaint(app);
      return;
    }
    case 'project-archive-prepare': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const p = (app.state.projects || []).find((x) => x.id === id);
      if (p && p.status === 'archived') return;
      dfwOpenConfirm(app, { type: 'archive-project', projectId: id, busy: false, error: '' });
      return;
    }
    case 'project-restore-prepare': {
      const id = btn.dataset.id || '';
      if (!id) return;
      dfwOpenConfirm(app, { type: 'restore-project', projectId: id, busy: false, error: '' });
      return;
    }
    case 'project-restore': {
      const id = btn.dataset.id || '';
      if (!id) return;
      try {
        await dfwAction(app, 'project.restore', { id });
        dfwToast(app, '项目已恢复为进行中。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `恢复失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'project-open-tasks': {
      app.ui.view = 'tasks';
      const tu = ensureTaskUi(app);
      tu.project = btn.dataset.id || 'all';
      tu.filter = 'all';
      tu.query = '';
      dfwPaint(app);
      return;
    }
    case 'project-open-conclusions': {
      app.ui.view = 'conclusions';
      const cu = ensureConclusionUi(app);
      cu.project = btn.dataset.id || 'all';
      cu.status = 'active';
      cu.query = '';
      dfwPaint(app);
      return;
    }
    case 'project-open-memos': {
      app.ui.view = 'memos';
      const mu = ensureMemoUi(app);
      mu.project = btn.dataset.id || 'all';
      mu.filter = 'open';
      mu.query = '';
      dfwPaint(app);
      return;
    }
    case 'projects-toggle-archived': {
      const pu = ensureProjectUi(app);
      pu.showArchived = !pu.showArchived;
      dfwPaint(app);
      return;
    }
    case 'conclusion-new': {
      const cu = ensureConclusionUi(app);
      cu.detailId = 'new';
      cu.pendingDraft = null;
      cu.error = '';
      cu.deleteArmed = false;
      app._focusAfterPaint = '[data-ui="conclusion-title"]';
      dfwPaint(app);
      return;
    }
    case 'conclusion-detail-open': {
      const cu = ensureConclusionUi(app);
      const id = btn.dataset.id || '';
      if (!id) return;
      if (String(cu.detailId) !== String(id)) { cu.pendingDraft = null; cu.deleteArmed = false; }
      cu.detailId = id;
      cu.error = '';
      dfwPaint(app);
      return;
    }
    case 'conclusion-detail-close': {
      const cu = ensureConclusionUi(app);
      cu.detailId = null;
      cu.pendingDraft = null;
      cu.error = '';
      cu.deleteArmed = false;
      dfwPaint(app);
      return;
    }
    case 'conclusion-status': {
      const cu = ensureConclusionUi(app);
      cu.status = btn.dataset.value || 'active';
      dfwPaint(app);
      return;
    }
    case 'conclusion-filter-reset': {
      const cu = ensureConclusionUi(app);
      cu.status = 'active';
      cu.project = 'all';
      cu.query = '';
      dfwPaint(app);
      return;
    }
    case 'conclusion-archive':
    case 'conclusion-restore': {
      const cu = ensureConclusionUi(app);
      const id = btn.dataset.id || '';
      if (!id) return;
      try {
        await dfwAction(app, action === 'conclusion-archive' ? 'conclusion.archive' : 'conclusion.restore', { id });
        dfwToast(app, action === 'conclusion-archive' ? '结论已归档，可在归档筛选中查看和恢复。' : '结论已恢复为活跃。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `操作失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'conclusion-delete-ask': {
      const cu = ensureConclusionUi(app);
      cu.deleteArmed = true;
      cu.error = '';
      dfwPaint(app);
      return;
    }
    case 'conclusion-delete-cancel': {
      ensureConclusionUi(app).deleteArmed = false;
      dfwPaint(app);
      return;
    }
    case 'conclusion-delete-confirm': {
      const cu = ensureConclusionUi(app);
      if (!cu.deleteArmed) return;
      const id = btn.dataset.id || cu.detailId || '';
      if (!id) return;
      cu.deleteArmed = false;
      try {
        await dfwAction(app, 'conclusion.delete', { id });
        if (String(cu.detailId) === String(id)) { cu.detailId = null; cu.pendingDraft = null; }
        dfwToast(app, '结论已永久删除。', 'ok');
        dfwPaint(app);
      } catch (error) {
        cu.error = dfwErrorText(error);
        dfwToast(app, `删除失败：${cu.error}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'memo-new': {
      const mu = ensureMemoUi(app);
      mu.detailId = 'new';
      mu.pendingDraft = null;
      mu.error = '';
      mu.deleteArmed = false;
      app._focusAfterPaint = '#dfw-memo-form [name="title"]';
      dfwPaint(app);
      return;
    }
    case 'memo-detail-open': {
      const mu = ensureMemoUi(app);
      const id = btn.dataset.id || '';
      if (!id) return;
      if (String(mu.detailId) !== String(id)) { mu.pendingDraft = null; mu.deleteArmed = false; }
      mu.detailId = id;
      mu.error = '';
      dfwPaint(app);
      return;
    }
    case 'memo-detail-close': {
      const mu = ensureMemoUi(app);
      mu.detailId = null;
      mu.pendingDraft = null;
      mu.error = '';
      mu.deleteArmed = false;
      dfwPaint(app);
      return;
    }
    case 'memo-filter': {
      const mu = ensureMemoUi(app);
      mu.filter = btn.dataset.value || 'open';
      dfwPaint(app);
      return;
    }
    case 'memo-filter-reset': {
      const mu = ensureMemoUi(app);
      mu.filter = 'open';
      mu.project = 'all';
      mu.query = '';
      dfwPaint(app);
      return;
    }
    case 'memo-toggle': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const before = (app.state.memos || []).find((m) => String(m.id) === String(id));
      const wasDone = before ? !!before.done : false;
      try {
        await dfwAction(app, 'memo.toggle', { id });
        const mu = ensureMemoUi(app);
        if (mu.detailId && String(mu.detailId) === String(id) && mu.pendingDraft) delete mu.pendingDraft;
        dfwToast(app, wasDone ? '已恢复为待完成。' : '已标记为完成。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `更新备忘状态失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'memo-delete-ask': {
      const mu = ensureMemoUi(app);
      mu.deleteArmed = true;
      mu.error = '';
      dfwPaint(app);
      return;
    }
    case 'memo-delete-cancel': {
      ensureMemoUi(app).deleteArmed = false;
      dfwPaint(app);
      return;
    }
    case 'memo-delete-confirm': {
      const mu = ensureMemoUi(app);
      if (!mu.deleteArmed) return;
      const id = btn.dataset.id || mu.detailId || '';
      if (!id) return;
      mu.deleteArmed = false;
      try {
        await dfwAction(app, 'memo.delete', { id });
        if (String(mu.detailId) === String(id)) { mu.detailId = null; mu.pendingDraft = null; }
        dfwToast(app, '备忘已永久删除。', 'ok');
        dfwPaint(app);
      } catch (error) {
        mu.error = dfwErrorText(error);
        dfwToast(app, `删除失败：${mu.error}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'server-autosync-toggle': {
      const current = !!(app.state.settings && app.state.settings.autoSync);
      const next = !current;
      try {
        await dfwAction(app, 'settings.update', { autoSync: next });
        dfwToast(app, next ? '已开启自动同步。' : '已关闭自动同步；仍可手动同步。', 'ok');
        dfwPaint(app);
        if (next) setTimeout(() => { if (!app._unmounted) dfwMaybeAutoSync(app); }, 400);
      } catch (error) {
        dfwToast(app, `更新失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'server-clear-error': {
      try {
        await dfwAction(app, 'server.clearError', {});
        dfwToast(app, '已清除最近一次同步错误。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `清除失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    default:
      console.warn('[dft-research-bench] unhandled action', action);
      return;
  }
}

/* ------------------------------------------------------------- form submits */

async function dfwHandleSubmit(app, form) {
  const kind = form.dataset.form || '';
  if (kind === 'plan') { await dfwSavePlan(app, form); return; }
  if (kind === 'project') { await dfwSaveProject(app, form); return; }
  if (kind === 'conclusion') {
    if (app.ui.confirm) return;
    const cu = ensureConclusionUi(app);
    const wasNew = !String(dfwFormValue(form, 'id') || '').trim();
    const saved = await dfwSaveConclusion(app, form);
    if (saved) {
      dfwPaint(app);
      if (wasNew) app._focusAfterPaint = '[data-ui="conclusion-title"]';
      // focus rule only matters if a later paint occurs; no extra paint here
      app._focusAfterPaint = null;
    }
    return;
  }
  if (kind === 'memo') {
    const mu = ensureMemoUi(app);
    if (String(mu.detailId) === 'new' || !String(dfwFormValue(form, 'id') || '').trim()) {
      const saved = await dfwSaveMemo(app, form);
      if (saved) dfwPaint(app);
    } else {
      const saved = await dfwSaveMemo(app, form);
      if (saved) dfwPaint(app);
    }
    return;
  }
  if (kind === 'mark-submitted') { await dfwSubmitMark(app, form); return; }
}

/* --------------------------------------------------------- event delegation */

function dfwAttachEvents(app) {
  const host = app.host;
  app._onClick = async (event) => {
    const target = event.target;
    if (!target || !target.closest) return;
    const btn = target.closest('[data-action]');
    if (!btn || !host.contains(btn)) return;
    if (btn.disabled || btn.getAttribute('aria-disabled') === 'true') {
      if (btn.dataset.action !== 'agent-send') event.preventDefault();
      return;
    }
    // Prevent default for buttons inside forms so nothing accidentally submits.
    if (btn.tagName === 'BUTTON') event.preventDefault();
    if (btn.dataset.action === 'sync' && app.syncing) return;
    try {
      await dfwHandleAction(app, btn.dataset.action, btn);
    } catch (error) {
      console.error('[dft-research-bench] action failed', btn.dataset.action, error);
      dfwToast(app, `操作失败：${dfwErrorText(error)}`, 'error');
      dfwPaint(app);
    }
  };
  app._onChange = async (event) => {
    const target = event.target;
    if (!target || !target.dataset || !target.dataset.change) return;
    try {
      await dfwHandleChange(app, target);
    } catch (error) {
      console.error('[dft-research-bench] change failed', target.dataset.change, error);
      dfwToast(app, `更新失败：${dfwErrorText(error)}`, 'error');
      dfwPaint(app);
    }
  };
  app._onInput = (event) => {
    const target = event.target;
    if (!target || !target.dataset) return;
    if (target.dataset.ui || target.dataset.input) {
      try { dfwHandleInput(app, target); } catch (error) { console.error('[dft-research-bench] input failed', error); }
    }
  };
  app._onSubmit = async (event) => {
    const form = event.target;
    if (!form || !form.dataset || !form.dataset.form || !host.contains(form)) return;
    event.preventDefault();
    try {
      await dfwHandleSubmit(app, form);
    } catch (error) {
      console.error('[dft-research-bench] submit failed', form.dataset.form, error);
      dfwToast(app, `提交失败：${dfwErrorText(error)}`, 'error');
      dfwPaint(app);
    }
  };
  app._onKeydown = async (event) => {
    if (event.key === 'Escape') {
      if (app.ui.helpOpen) { app.ui.helpOpen = false; event.preventDefault(); dfwPaint(app); return; }
      if (app.ui.confirm) {
        if (app.ui.confirm.busy) return;
        app.ui.confirm = null; event.preventDefault(); dfwPaint(app); return;
      }
      if (ensureAgentUi(app).open) {
        // First Esc leaves the enlarged overlay without losing draft/focus;
        // a second Esc closes the side drawer.
        if (ensureAgentUi(app).maximized) { dfwAgentExitMaximize(app); event.preventDefault(); return; }
        app._agentStreaming = false;
        ensureAgentUi(app).open = false; event.preventDefault(); dfwPaint(app); return;
      }
      const tu = ensureTaskUi(app);
      if (tu.compareOpen) { tu.compareOpen = false; event.preventDefault(); dfwPaint(app); return; }
      if (tu.detailId) { tu.detailId = null; event.preventDefault(); dfwPaint(app); return; }
      const q = ensureQueueUi(app);
      if (q.composer) { q.composer = null; q.composerError = null; event.preventDefault(); dfwPaint(app); return; }
      const pu = ensureProjectUi(app);
      if (pu.composer) { pu.composer = null; pu.composerError = null; event.preventDefault(); dfwPaint(app); return; }
      const cu = ensureConclusionUi(app);
      if (cu.detailId) { cu.detailId = null; cu.pendingDraft = null; event.preventDefault(); dfwPaint(app); return; }
      const mu = ensureMemoUi(app);
      if (mu.detailId) { mu.detailId = null; mu.pendingDraft = null; event.preventDefault(); dfwPaint(app); return; }
      return;
    }
    if ((event.key === 'Enter' && (event.ctrlKey || event.metaKey)) && event.target && event.target.dataset && event.target.dataset.ui === 'agent-input') {
      event.preventDefault();
      const ag = ensureAgentUi(app);
      if (!ag.busy && String(ag.input || '').trim()) await dfwSendAgent(app);
    }
  };
  host.addEventListener('click', app._onClick);
  host.addEventListener('change', app._onChange);
  host.addEventListener('input', app._onInput);
  host.addEventListener('submit', app._onSubmit);
  document.addEventListener('keydown', app._onKeydown);
  app._listeners = true;
}

function dfwDetachEvents(app) {
  const host = app.host;
  if (app._onClick) host.removeEventListener('click', app._onClick);
  if (app._onChange) host.removeEventListener('change', app._onChange);
  if (app._onInput) host.removeEventListener('input', app._onInput);
  if (app._onSubmit) host.removeEventListener('submit', app._onSubmit);
  if (app._onKeydown) document.removeEventListener('keydown', app._onKeydown);
  if (app._visibility) document.removeEventListener('visibilitychange', app._visibility);
  clearInterval(app._tick);
  clearTimeout(app._toastTimer);
}

/* ------------------------------------------------------------ React bridge */

function DftBenchShell(props) {
  const hostRef = React.useRef(null);
  React.useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let app = null;
    try {
      const ctx = typeof props.getCtx === 'function' ? props.getCtx() : null;
      app = createDftBenchApp(host, () => ctx);
      try {
        app.agentRuntime = createDftAgentRuntime(() => ctx);
      } catch (error) {
        console.warn('[dft-research-bench] agent runtime unavailable', error);
        const ag = ensureAgentUi(app);
        ag.unavailable = `Agent 运行时初始化失败：${String(error && error.message ? error.message : error)}`;
        app.agentRuntime = null;
      }
      dfwAttachEvents(app);
      dfwPaint(app);
      dfwStartTimers(app);
      dfwBoot(app);
      host.__dfwApp = app;
    } catch (error) {
      console.error('[dft-research-bench] mount failed', error);
      host.innerHTML = dfwRenderFatal(app || {}, error);
    }
    return () => {
      if (!app) return;
      app._unmounted = true;
      dfwDetachEvents(app);
      try { if (app.agentRuntime && typeof app.agentRuntime.dispose === 'function') app.agentRuntime.dispose(); } catch (_) { /* ignore */ }
      try { delete host.__dfwApp; } catch (_) { /* ignore */ }
      try { host.innerHTML = ''; } catch (_) { /* ignore */ }
    };
  }, []);
  return h('div', { className: 'dfw-host', ref: hostRef });
}

const __internals = {
  DFW_API_BASE,
  DFW_VIEWS,
  createDftBenchApp,
  dfwAction,
  dfwApi,
  dfwBoot,
  dfwPaint,
  DftBenchShell,
};


    function apply(ctx) {
      const DftBenchPage = () => h(React.Fragment, null,
        h('style', { key: 'dfw-style' }, CSS_TEXT),
        h(DftBenchShell, { getCtx: () => ctx }),
      );

      ctx.effect(
        () => {
          let active = false;
          const panelInfo = ctx.layout && ctx.layout.panelInfo;
          const syncActive = () => {
            try {
              active = !!panelInfo && typeof panelInfo.getSnapshot === 'function'
                && panelInfo.getSnapshot().activePanelId === PANEL_ID;
            } catch (error) {
              active = false;
            }
          };
          syncActive();
          const unsubscribe = panelInfo && typeof panelInfo.subscribe === 'function'
            ? panelInfo.subscribe(syncActive)
            : null;

          const disposeSidebar = ctx.slots.inject('sidebar.panellist', () =>
            ctx.slots.register(
              { name: 'sidebar.panellist', id: PANEL_ID, order: 100, label: () => SIDEBAR_LABEL },
              DftBenchIcon,
            ),
          );
          const disposeMain = ctx.slots.inject('main', () =>
            ctx.slots.register({ name: 'main', key: PANEL_ID }, DftBenchPage),
          );

          return () => {
            if (active) {
              try {
                ctx.layout.selectPanel(null);
              } catch (error) {
                console.error('[dft-research-bench] failed to leave its panel during teardown', error);
              }
            }
            try {
              if (typeof unsubscribe === 'function') unsubscribe();
            } catch (error) {
              console.error('[dft-research-bench] failed to stop the panel-state subscription', error);
            }
            try {
              if (typeof disposeSidebar === 'function') disposeSidebar();
            } catch (error) {
              console.error('[dft-research-bench] failed to remove the sidebar entry', error);
            }
            try {
              if (typeof disposeMain === 'function') disposeMain();
            } catch (error) {
              console.error('[dft-research-bench] failed to remove the main page', error);
            }
          };
        },
        'dft-research-bench:registration',
      );
    }

    return {
      inject: ['slots', 'layout', 'sessions', 'remote', 'remote.session', 'remote.models', 'uiWorkspace', 'uiSession'],
      apply,
      __internals,
    };
  },
});
