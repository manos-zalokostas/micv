import {unsafeHTML} from "lit/directives/unsafe-html.js";
import {theme} from "/src/service/theme";
import {css, html, LitElement} from 'lit';
import {SVGI} from "../service/svg-icon";
import {EVT} from "/src/service/env";


customElements.define('content-detail',

    class ContentDetail extends LitElement {

        static properties = {
            active: {type: Number},
            asset: {type: Object}
        };

        constructor() {
            super();
            this.active = 1
        }


        action(idx) {
            this.active = idx;
        }

        render = () => this.asset
            && html`

                    <header>

                        <button class="active"
                                @click="${() => this.dispatchEvent(
                                        new CustomEvent(EVT.CONTENT_TRANSIT, {
                                            detail: {transit: false},
                                            composed: true,
                                            bubbles: true,
                                        }))
                                }">
                            <strong>back</strong>
                            <span class="buttonico">
                        ${unsafeHTML(SVGI.BACK({color: "#ccc"}))}
                    </span>
                        </button>

                        <h3 class="mi-txt-h1">
                            ${this.asset.title}
                            <sup class="mi-txt-min pill ${this.asset.domain.toLocaleLowerCase()}">${this.asset.domain}</sup>
                        </h3>

                        <div>
                            <project-tool .entries="${this.asset.tools}"></project-tool>
                        </div>

                    </header>

                    <main>

                        <div>
                            ${unsafeHTML(this.asset.description)}
                        </div>

                        <image-slider .asset="${this.asset}"></image-slider>

                    </main>

                    <footer>

                        <badge-tool .entries="${this.asset.tools}"></badge-tool>

                    </footer>`
            || "";


        static styles = [
            theme,
            css`
                :host {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                }

                header {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: space-around;
                    align-items: center;
                    flex-shrink: 0;
                    font-family: var(--font);
                    width: 100%;
                    max-height: 175px;

                    h3 {
                        // font-size: 2em;
                        color: orange;
                    }
                }

                main {
                    position: relative;
                    //z-index: 5;
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    gap: 50px;
                    flex: 1;
                    min-height: 0;
                    box-sizing: border-box;

                    font-family: Verdana, Geneva, sans-serif;
                    text-align: left;
                    line-height: 2;
                    overflow: auto;
                    padding: 25px 25px var(--navigation-clearance);


                    > * {
                        flex-basis: 50%;
                    }
                }

                footer {
                    background: dodgerblue;
                }

                @media (max-width: 768px) {
                    header {
                        flex-direction: column;
                        gap: 10px;
                        max-height: none;
                        box-sizing: border-box;
                        padding: 10px 15px;

                        h3 {
                            font-size: 1.3rem;
                            text-align: center;
                            margin: 0;
                        }

                        > div {
                            width: 100%;
                        }
                    }

                    main {
                        flex-direction: column;
                        justify-content: flex-start;
                        gap: 25px;
                        line-height: 1.6;
                        padding: 15px 15px var(--navigation-clearance);

                        > * {
                            flex: 0 0 auto;
                            width: 100%;
                            min-width: 0;
                            box-sizing: border-box;
                        }
                    }
                }
            `

        ]

    }
);
