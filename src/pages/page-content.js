import {_DEV, DOMA, EVT, VIEW} from "/src/service/env";
import {html, css, LitElement} from 'lit';
import {StoreItem} from '../indexdb';

const CSSCLASS_TRANSIT = 'mi-transit-detail';

customElements.define('page-content',

    class PageContent extends LitElement {

        static properties = {
            active: {type: Number}
        };

        constructor() {
            super();
            this.active = 1;
            this.transit = false;
        }


        action(idx) {
            this.active = idx;
        }

        evtDomainChange(evt) {
            const child = this.shadowRoot.querySelector('content-tablet');

            child.domain = evt.detail.domain;
            child.tool = evt.detail.tool ?? '';

            this.evtContentTransit({detail: {transit: false}});
        }

        evtToolChange(evt) {
            const childMenu = this.shadowRoot.querySelector('content-menu');

            childMenu.activeTool = evt.detail.tool;
            childMenu.active = DOMA.TOOL;

            const childTablet = this.shadowRoot.querySelector('content-tablet');

            childTablet.domain = DOMA.TOOL;
            childTablet.tool = evt.detail.tool;

            this.evtContentTransit({detail: {transit: false}});
        }

        // 2. THE ONLY CHANGE: This method is now async.
        async evtContentTransit(evt) {
            const nodeWrap = this.shadowRoot.querySelector('main');
            const nodeDetail = this.shadowRoot.querySelector('content-detail');

            if (!evt.detail.transit) return nodeWrap.classList.remove(CSSCLASS_TRANSIT)

            const entry = await StoreItem.id(evt.detail.entryId);

            nodeDetail.asset = entry;
            nodeWrap.classList.add(CSSCLASS_TRANSIT);
        }

        render = () => html`
            <article @tool-change=${this.evtToolChange}
                     @content-transit=${this.evtContentTransit}
                     @domain-change=${this.evtDomainChange}>
                <header>
                    <content-menu></content-menu>
                </header>
                <main>
                    <div>
                        <content-tablet></content-tablet>
                    </div>
                    <div>
                        <content-detail></content-detail>
                    </div>
                </main>
            </article>
        `;


        static styles = css`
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

                main {
                    flex: 1;
                    min-height: 0;
                    position: relative;
                    top: 0;
                    left: 0;
                    display: flex;
                    width: 200%;
                    transition: all;

                    &.mi-transit-detail {
                        left: -100%;
                    }

                    > div {
                        position: relative;
                        flex: 0 0 50%;
                        min-width: 0;
                        min-height: 0;
                        height: 100%;
                    }
                }
            }
        `
    }
)
;
