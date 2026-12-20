import {html, css, LitElement} from 'lit';
import {_DEV, PAGE, STORE, VIEW} from "/src/service/env";
import {theme} from "/src/service/theme";
import store from "../indexdb/store";


customElements.define('page-introduction',

    class PageIntroduction extends LitElement {

        static properties = {
            // active: {type: Number},
            activeContent: {type: String, default: VIEW.LAND.INTRO},
        };

        constructor() {
            super();
            this.activeContent = VIEW.LAND.INTRO
        }

        evtIntroTransit(evt) {
            this.activeContent = evt.detail.code
        }

        evtMonitorContent(evt) {
            console.log(" -- PAGE-INTRODUCTION CAUGHT 'MONITOR-CONTNET' EVENT W/:: ", {evt})
            const Monitor = this.shadowRoot.querySelector('joi-monitor');
            Monitor.forceConent(evt.detail.code)
        }

        render = () => html`

            <article
                    @intro-transit="${this.evtIntroTransit}"
                    @monitor-content="${this.evtMonitorContent}">

                <header>
                    <intro-menu></intro-menu>
                </header>

                <aside id="mi-monitor">
                    <joi-monitor></joi-monitor>
                </aside>

                <main>
                    ${
                            (VIEW.LAND.INTRO === this.activeContent && html`
                                <quote-intro></quote-intro>
                            `)
                            || (VIEW.LAND.RESU === this.activeContent && html`
                                <joi-timeline></joi-timeline>
                            `)
                            // || (VIEW.LAND.DOCU === this.activeContent && html`
                            //     <timeline-interactive></timeline-interactive>
                            // `)
                            || ''
                    }
                </main>

            </article>

        `;

        static styles = [
            theme,
            css`

                :host {
                    display: block;
                    height: 100%;
                }

                article {
                    display: flex;
                    flex-direction: column;
                    width: 100%;
                    height: 100%;

                    header {
                        flex: 0 0 0;
                    }

                    aside {
                        flex: 0 0 375px;
                        margin: 10px 0;
                    }

                    main {
                        flex: 1;
                        min-height: 0;
                        box-sizing: border-box;
                        overflow: auto;
                        padding-bottom: var(--navigation-clearance);
                    }
                }
            `]
    }
);
