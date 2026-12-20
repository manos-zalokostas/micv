
import {unsafeHTML} from "lit/directives/unsafe-html.js";
import {html, css, LitElement} from 'lit';
import {Cache} from "/src/service/cache";
import {SVGI} from "../service/svg-icon";
import {theme} from "/src/service/theme";
import {EVT} from "/src/service/env";


customElements.define('joi-timeline',

    class JoiTimeline extends LitElement {

        static properties = {
            activeWork: {type: String},
            activeComment: {type: Boolean},
            assets: {state: true}
        };

        constructor() {
            super();

            this.assets = [];
            this.activeComment = false;
        }

        async connectedCallback() {
            super.connectedCallback();

            this.assets = await Cache.get('TIMELINE');
        }

        action(evt) {
            this.activeComment = evt.target.checked;
        }

        selectProject(code) {
            this.activeWork = code;

            this.dispatchEvent(
                new CustomEvent(EVT.MONITOR_CONTENT, {
                    detail: {code},
                    bubbles: true,
                })
            );
        }

        render = () => html`

            <div class="timeline">

                <fieldset>
                    <label for="comments">comments</label>
                    <input id="comments"
                           type="checkbox"
                           .checked="${this.activeComment}"
                           @change="${this.action}"/>
                </fieldset>

                <article>

                    <div class="entries">

                        ${this.assets.map(
                                ([year, title, info, codes]) => html`

                                    <section
                                            class="${codes?.length ? 'clickable' : ''}
                                           ${codes?.includes(this.activeWork) ? 'selected' : ''}"
                                            @click="${() => {
                                                if (codes?.length) {
                                                    this.selectProject(codes[0]);
                                                }
                                            }}">

                                        <header>
                                            <strong>${year}</strong>

                                            <p>
                                                <em class="mi-txt-mid">${title}</em>

                                                <small class="${this.activeComment ? 'active' : ''}">
                                                    ${info}
                                                </small>
                                            </p>
                                        </header>

                                        <div class="codes">

                                            ${codes && codes.map(code => html`

                                                <button
                                                        class="work ${code === this.activeWork ? 'active' : ''}"
                                                        @click="${evt => {
                                                            evt.stopPropagation();
                                                            this.selectProject(code);
                                                        }}">

                                                    <strong>${code}</strong>

                                                    <span class="buttonico">
                                                    ${unsafeHTML(SVGI.STAR({color: "#ccc"}))}
                                                </span>

                                                </button>

                                            `)}

                                        </div>

                                    </section>

                                `)}

                    </div>

                </article>

            </div>
        `;

        static styles = [
            theme,
            css`
                .timeline {
                    padding: 10px;

                    fieldset {
                        color: #ddd;
                        text-align: right;
                        font-family: var(--font);
                        border: none;
                        margin: 10px 0;
                    }

                    article {
                        display: flex;
                        margin: auto;

                        .entries {
                            font-family: var(--font);
                            margin: auto;
                            width: 100%;
                        }

                        section {
                            display: flex;
                            align-items: center;
                            justify-content: space-between;
                            border-bottom: 1px solid #bbb;

                            &.clickable {
                                cursor: pointer;

                                &:hover {
                                    text-decoration: underline;
                                    background-color: #eee;
                                    border-color: #888;
                                }

                                &.selected {
                                    background-color: #ddd;

                                    header {
                                        color: var(--color-work);
                                    }
                                }
                            }

                            header {
                                display: flex;
                                align-items: flex-start;
                                gap: 40px;
                                text-align: left;
                                padding: 10px;

                                strong {
                                    width: 50px;
                                    flex-shrink: 0;
                                }

                                p {
                                    margin: auto;
                                    width: 100%;
                                }

                                em {
                                    font-style: initial;
                                }

                                small {
                                    display: none;

                                    &.active {
                                        display: initial;
                                        opacity: 1;
                                    }
                                }
                            }

                            .codes {
                                padding: 10px;
                            }
                        }
                    }
                }
            `
        ]
    }
);
