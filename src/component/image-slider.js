import {unsafeHTML} from "lit/directives/unsafe-html.js";
import {css, html, LitElement} from 'lit';
import {SVGI} from "../service/svg-icon";
import {theme} from "/src/service/theme";


customElements.define('image-slider',


    class ImageSlider extends LitElement {

        static properties = {
            asset: {type: Object},
            active: {type: String}
        };

        constructor() {
            super();
            this.active = "";
        }

        showcase(evt) {
            if (this.active) return this.active = '';
            this.active = evt.target.src;
        }

        showcaseOrder(order = 'next', evt) {
            //
            const shots = this.asset.shots;
            let indexCurr = shots.findIndex(x => x === this.active),
                activeNext = order === 'next'
                    ? shots[indexCurr + 1] || shots[0]
                    : shots[indexCurr - 1] || shots[shots.length - 1]

            // console.log(" >>>>>>>>>> NEXT:: ", activeNext);
            this.active = activeNext;
        }

        render = () => html`
            <section>
                <div class="placeholder ${this.active ? 'active' : ''}">
                    
                    <nav>
                        <button @click="${evt => this.showcaseOrder("prev", evt)}">
                            <strong>prev</strong>
                            <span class="buttonico">
                                ${unsafeHTML(SVGI.PREV({color: "#ccc"}))}
                            </span>
                        </button>
                        <button @click="${evt => this.showcaseOrder("next", evt)}">
                            <strong>next</strong>
                            <span class="buttonico">
                                ${unsafeHTML(SVGI.NEXT({color: "#ccc"}))}
                            </span>
                        </button>
                    </nav>

                    <img alt="image preview" src=${this.active}
                         @click="${this.showcase}"/>
                </div>
                ${
                        this.asset.shots.map(
                                val => html`
                                    <img src=${val} alt="${val}" class=${this.active.endsWith(val) ? 'active' : ''}
                                         @click="${this.showcase}"/>
                                `
                        )
                }
            </section>
        `;


        static styles = [
            theme,
            css`

                section {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: flex-end;

                    .placeholder {
                        position: fixed;
                        inset: 0;
                        z-index: 19;

                        display: none;
                        flex-direction: column-reverse;
                        justify-content: center;
                        align-items: center;
                        gap: 20px;

                        box-sizing: border-box;
                        padding: 20px 20px 10dvh;
                        background: #15171b;

                        &.active {
                            display: flex;
                        }

                        nav {
                            display: flex;
                            flex-shrink: 0;
                            justify-content: center;
                            gap: 20px;

                            button {
                                color: white;
                            }
                        }

                        img {
                            width: auto;
                            height: auto;
                            max-width: 90vw;
                            max-height: 70dvh;
                            box-sizing: border-box;
                            object-fit: contain;
                            margin: 0;
                        }
                    }

                    img {
                        width: 325px;
                        height: 200px;
                        margin: 15px;
                        background: white;
                        padding: 10px;
                        border: 1px solid #eee;
                        transition: all .5s;
                    }
                }`
        ]
    }
);
