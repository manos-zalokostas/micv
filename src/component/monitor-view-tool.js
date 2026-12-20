import {groupTools} from "/src/service/store";
import {EVT, STORE} from "/src/service/env";
import {theme} from "/src/service/theme";
import {html, css, LitElement} from 'lit';
import Store from "../indexdb/store";


/**
 *
 */
customElements.define('monitor-view-tool',


    class MonitorViewTool extends LitElement {

        static properties = {
            active: {type: Number},
            tools: {type: Array},
            activeIndex: {type: Number, state: true},
            timer: {type: Object, state: true}
        };

        #step = 12;
        #store = null;
        #list = [];

        constructor() {
            super();
            this.active = 1;
            this.activeIndex = 0;
            this.tools = null;
            this.slice = null;

            this.display();
        }


        async connectedCallback() {
            super.connectedCallback();
            this.#store = await Store(STORE.ITEM)
            this.#list = await this.#store.query(groupTools)
            // const item = 'TSIKIS'
            // console.log('Element launced the DOM!');
            // const StoreItem = await store(STORE.ITEM);
            const item = await this.#store.query('WK06')
            console.log(" _________________________________ ITEM", {item})
            // console.log(" _________________________________ LIST ", this.#list)
            this.loop();
        }

        disconnectedCallback() {
            super.disconnectedCallback();
            // console.log('Element removed from the DOM!');
            this.clear()
        }


        display() {
            const start = this.activeIndex * this.#step,
                end = start + this.#step;

            this.tools = this.#list.slice(start, end)
        }

        loop() {
            this.timer = setInterval(
                () => {
                    this.display()
                    this.activeIndex++;
                    if (!this.tools.length) this.activeIndex = 0;
                }, 5000
            )
        }

        pause() {
            clearInterval(this.timer)
            // this.tools = null;
        }


        next() {

            this.pause();
            this.activeIndex++;
            console.log(this.activeIndex, "<<<<<<<<<<<** ")
            if (((this.activeIndex * this.#step) > this.#list.length - 1)) this.activeIndex = 0;
            this.display()
        }

        prev() {
            this.pause();
            this.activeIndex--;
            if (this.activeIndex < 0) this.activeIndex = (this.#list.length / this.#step) - 1;
            this.display()
        }


        clear() {
            clearInterval(this.timer)
            this.tools = null;
        }


        chooseTool(evt) {

            evt.preventDefault();

            this.dispatchEvent(
                new CustomEvent(EVT.TOOL_SELECT, {
                        detail: {tool: evt.target.id},
                        composed: true,
                        bubbles: true,
                    }
                )
            )
        }


        render = () => {
            if (!this.tools) return '';

            return html`
                <div id="view-tool">
                    ${this.tools.map(
                            val => html`
                                <a id="${val}"
                                   @click="${this.chooseTool}">
                                    <h4 class="mi-txt-min nomob">${val.replaceAll("_", " ").toUpperCase()}</h4>
                                    <span>
                                        <img src="/micv/images/tech_logos/${val}.jpg" alt="${val}"/>
                                    </span>
                                </a>
                            `
                    )}
                </div>
            `;
        }

        static styles = [
            theme,
            css`
                #view-tool {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: space-between;
                    gap: 15px;
                    padding: 30px 15px 15px;

                    @media (max-width: 768px) {
                        display: grid;
                        grid-template-columns: repeat(4, minmax(0, 1fr));
                        gap: 15px 10px;
                        padding: 20px 12px;

                        a {
                            width: 100%;
                            box-sizing: border-box;
                            justify-content: center;
                            padding: 0;

                            span {
                                width: 100%;
                                max-width: 72px;
                                height: auto;
                                aspect-ratio: 1;
                                box-sizing: border-box;
                                padding: 6px;

                                img {
                                    max-width: 100%;
                                    max-height: 100%;
                                    object-fit: contain;
                                }
                            }
                        }
                    }
                    
                    a {
                        display: flex;
                        justify-content: space-between;
                        font-size: large;
                        font-family: var(--sgs-font);
                        color: var(--color-tool);
                        padding: 6px;
                        //border-bottom: 1px solid #777;
                        width: 20%;

                        h4 {
                            //color: white;
                        }

                        &:hover {
                            text-decoration: underline;
                        }

                        * {
                            pointer-events: none;
                        }

                        span {
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            width: 80px;
                            height: 80px;
                            padding: 4px 8px;
                            border-radius: 8px;
                            border: 2px solid #ddd;
                            background-color: white;

                            img {
                                max-width: 72px;
                                max-height: 72px;
                                pointer-events: none;
                                border-radius: 4px;
                            }
                        }

                    }
                }
            `
        ]
    }
);
