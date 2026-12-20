import {unsafeHTML} from "lit/directives/unsafe-html.js";
import {css, html, LitElement} from 'lit';
import {SVGI} from "../service/svg-icon";
import {EVT, PAGE} from "/src/service/env";
import {theme} from "/src/service/theme";


const assets = [
    ['RESUME', PAGE.LAND, SVGI.INTRO],
    ['HIGHLIGHT', PAGE.WORK, SVGI.STARS],
];

customElements.define('global-menu',

    class GlobalMenu extends LitElement {

        static properties = {
            activeElem: {type: String}
        };

        constructor() {
            super();
            this.activeElem = PAGE.LAND
        }


        action(idx) {
            this.activeElem = idx
            if (PAGE.LAND === idx)
                window.location.href = import.meta.env.BASE_URL
        }

        render = () => html`
            <nav>
                <div>
                    ${assets.map(([val, code, svg], i) => html`
                        <button title="${val}"
                                class="top ${this.activeElem === code ? 'active' : ''}"
                                @click="${(evt) => {
                                    this.action(code);
                                    this.dispatchEvent(
                                            new CustomEvent(EVT.PAGE_TRANSIT, {
                                                        detail: {code},
                                                        bubbles: true,
                                                        composed: true
                                                    }
                                            )
                                    )
                                }}">
                            <strong class="nomob">${val}</strong>
                            <span class="buttonico">
                                ${unsafeHTML(svg({color: "#ccc"}))}
                            </span>
                        </button>
                    `)}
                </div>
            </nav>
        `;


        static styles = [
            theme,
            css`
                nav {
                    display: flex;

                    div {
                        display: flex;
                        align-items: center;
                        gap: 6px;
                    }

                    button.top {
                        border: none;
                        border-radius: 6px;
                        min-height: 44px;

                        &.active {
                            background-color: #353940;
                            color: white;
                        }
                    }

                    @media (max-width: 768px) {
                        button.top {
                            width: 44px;
                        }
                    }
                }
            `
        ]
    });
