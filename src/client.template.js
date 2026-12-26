window.__ModuleLoader__.load({
  id: '@dsh-local/view-89f2e89a-5ff1-493e-a144-3c16df3ce6d9',
  factory(require) {
    const React = require('react');
    const PLUGIN_ID = '@dsh-local/view-89f2e89a-5ff1-493e-a144-3c16df3ce6d9';
    const PANEL_ID = `${PLUGIN_ID}:dft-research-bench`;
    const SIDEBAR_LABEL = '轻量 DFT 研究台';
    const CSS_TEXT = /*__DFT_CSS__*/ '';

    /* ---------------------------------------------------------------------
     * The v2 UI modules are plain function libraries concatenated here by
     * scripts/build.mjs: 00-foundation, 10-overview, 20-tasks, 30-queue,
     * 40-projects, 50-knowledge, 60-server, 70-agent, 80-app.
     * ------------------------------------------------------------------- */
    /*__DFT_UI__*/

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
