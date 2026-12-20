import {groupProjects, groupTools} from "../service/store";
import {unsafeHTML} from "lit/directives/unsafe-html.js";
import {EVT, STORE} from "/src/service/env";
import {theme} from "/src/service/theme";
import {SVGI} from "../service/svg-icon";
import {css, html, LitElement} from 'lit';
import store from "../indexdb/store";
import {Cache} from "/src/service/cache";


customElements.define('global-search',

    class GlobalSearch extends LitElement {

        #store = null;

        static properties = {
            active: {type: String},
            visible: {type: Boolean, default: false},
            asset: {state: true}
        };

        constructor() {
            super();

            this.active = '';

            this.asset = {
                work: [],
                tools: [],
            };
        }

        async connectedCallback() {
            super.connectedCallback();

            await Cache.ready();

            this.#store = await store(STORE.ITEM);

            const [work, tools] = await Promise.all([
                this.#store.query(groupProjects),
                this.#store.query(groupTools),
            ]);

            this.asset = {
                list: ['work', 'skill'],
                work,
                tools,
            };
        }

        search(evt) {
            this.active = evt.target.value.toLowerCase()
        }


        chooseProject(evt) {
            evt.preventDefault()
            this.visible = false;
            this.dispatchEvent(
                new CustomEvent(EVT.PROJECT_SELECT, {
                        detail: {id: evt.target.dataset.key},
                        composed: true,
                        bubbles: true,
                    }
                )
            )
        }

        chooseTool(evt) {
            evt.preventDefault()
            this.visible = false;
            this.dispatchEvent(
                new CustomEvent(EVT.TOOL_SELECT, {
                        detail: {tool: evt.target.dataset.key},
                        bubbles: true,
                        composed: true
                    }
                )
            )
        }

        _rslvType(id) {
            if (id.startsWith("WK")) return 'work'
            if (id.startsWith("ST")) return 'study'
            return 'tool'
        }

        render = () => html`
            <section class="${this.visible ? 'active' : ''}"
                     @click="${() => this.visible = false}">


                <fieldset class="top active">
                    <span class="buttonico"
                          @click="${async evt => {
                              evt.stopPropagation();
                              this.visible = !this.visible;
                
                              if (this.visible) {
                                  await this.updateComplete;
                                  this.shadowRoot.querySelector('input').focus();
                              }
                          }}">
                        ${unsafeHTML(SVGI.SERC({color: "#ccc"}))}
                    </span>
                    <input type="text" placeholder="project or tool"
                           @click="${evt => evt.stopPropagation()}"
                           @input="${this.search}"
                           @focus="${(evt) => {
                               this.visible = true
                           }}">
                </fieldset>

                <nav>
                    ${this.asset && this.asset.work.filter(([key, name, img]) => !this.active || name.toLowerCase().includes(this.active))
                            .map(([key, name, img, id]) => html`
                                <a data-key="${key}" data-type="work"
                                   @click="${this.chooseProject}">
                                    <em>${name}<sup class="pill ${this._rslvType(id)}">${id}</sup> </em>
                                    <img src="${img}" alt="logo ${name}"/>
                                </a>
                            `)}
                    ${this.asset && this.asset.tools.filter((name) => !this.active || name.toLowerCase().includes(this.active))
                            .map((name) => html`
                                <a data-key="${name}" data-type="tool"
                                   @click="${this.chooseTool}">
                                    <em>${name.replaceAll("_", " ")}<sup class="pill tool">tool</sup> </em>
                                    <img src="/micv/images/tech_logos/${name}.jpg" alt="logo ${name}"/>
                                </a>
                            `)}
                </nav>

            </section>
        `;


        static styles = [
            theme,
            css`

                section {
                    position: relative;
                    z-index: 20;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-end;
                    font-family: var(--font);


                    input {
                        text-align: right;
                        border: none;
                        outline: none;
                        padding: 5px;
                        background-color: transparent;
                    }


                    nav {
                        position: fixed;
                        top: 65px;
                        right: 12px;
                        left: 12px;
                        bottom: 12px;

                        display: none;
                        flex-wrap: wrap;
                        justify-content: center;
                        align-content: flex-start;
                        overflow-y: auto;

                        background: #444;

                        a {
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            gap: 20px;
                            position: relative;
                            margin: 10px;
                            padding: 15px;
                            border-radius: 4px;
                            border-bottom: 1px solid #ddd;
                            width: 250px;
                            background: white;

                            &:hover {
                                text-decoration: underline;
                            }

                            * {
                                pointer-events: none;
                            }


                            em {
                                //text-transform: uppercase;
                                font-style: normal;
                                color: #555;

                                sup {
                                    position: absolute;
                                    top: 5px;
                                    left: 0;
                                    // font-size: xx-small !important;
                                }
                            }

                            img {
                                width: 75px;
                                height: 75px;
                            }
                        }
                    }

                    &.active {
                        background-color: rgba(0, 0, 0, 0.6);

                        input {
                            background-color: transparent;
                            color: white;
                        }

                        nav {
                            display: flex;
                        }
                    }
                }

                @media (max-width: 768px) {
                    section {
                        
                        fieldset {
                            margin: 0;
                            min-height: 28px;
                        }

                        &:not(.active) input {
                            display: none;
                        }

                        &.active input {
                            width: 180px;
                        }

                        nav {
                            gap: 8px;
                            padding: 8px;

                            a {
                                box-sizing: border-box;
                                width: calc(50% - 4px);
                                margin: 0;
                                padding: 25px 8px 10px;
                                gap: 8px;
                                font-size: .75rem;

                                img {
                                    width: 40px;
                                    height: 40px;
                                    object-fit: contain;
                                    flex-shrink: 0;
                                }
                            }
                        }
                    }
                }      
            `
        ]
    }
);
