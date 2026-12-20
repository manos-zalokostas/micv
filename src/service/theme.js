import {css} from 'lit';

export const theme = css`

    :host {

        --font: sans-serif;

        --color-tool: orange;
        --color-work: tomato;
        --color-study: mediumseagreen;
        --color-generic: lightskyblue;
        --color-default: #888;
        --color-top: white;

        --navigation-clearance: 110px;


        .mi-txt-h1 {
            font-size: 1.8rem;
        }

        .mi-txt-h2 {
            font-size: 1.5rem;
        }

        .mi-txt-h3 {
            font-size: 1.2rem;
        }

        .mi-txt-h4 {
            font-size: 1.1rem;
        }

        .mi-txt-h5 {
            font-size: 1rem;
        }

        .mi-txt-max {
            font-size: .9rem;
        }

        .mi-txt-mid {
            font-size: .8rem;
        }

        .mi-txt-min {
            font-size: .7rem;
        }

    }

    .work {
        color: var(--color-work);
        //background-color: rgba(100, 90, 90);
    }

    .study {
        color: var(--color-study);
        //background-color: rgba(90, 100, 90);
    }

    .tool {
        color: var(--color-tool);
        //background-color: rgba(90, 90, 100);
    }

    .generic {
        color: var(--color-generic);
        //background-color: rgba(90, 90, 100);
    }

    button,
    fieldset {
        position: relative;
        display: inline-flex;
        flex-direction: row-reverse;
        align-items: center;
        justify-content: center;
        gap: 10px;
        color: var(--color-default);
        // font-size: 16px;
        font-weight: bold;
        outline: none;
        border-radius: 4px;
        border: none;
        background-color: transparent;
        cursor: pointer;
        /* ... */
        padding: 4px 16px;

        /* ... */
        @media (max-width: 768px) {
            padding: 8px;

            &:is(button) {
                min-height: 44px;
            }
        }
        /* ... */

        span {
            display: block;
            width: 20px;
            border-radius: 30px;
            line-height: 0;
        }

        /* ... */

        &:hover {
            //border-color: inherit;
        }

        &:active {
            background-color: #eee;
        }

        &.active {
            border: 1px solid var(--color-default);
        }

        &.work {
            //color: white;
            border-color: var(--color-work);

            &.active {
                color: var(--color-work);
                //background-color: var(--color-work);
            }
        }

        &.study {
            //color: white;
            border-color: var(--color-study);

            &.active {
                color: var(--color-study);
                //background-color: var(--color-study);
            }
        }

        &.tool {
            //color: white;
            border-color: var(--color-tool);

            &.active {
                color: var(--color-tool);
                //background-color: var(--color-tool);
            }
        }

        &.generic {
            //color: white;
            border-color: var(--color-generic);

            &.active {
                color: var(--color-generic);
                //background-color: var(--color-tool);
            }
        }

        &.top {
            //color: white;
            border-color: var(--color-top);

            &.active {
                color: var(--color-top);
                //background-color: var(--color-tool);
            }
        }

    }

    .pill {
        color: white;
        // font-size: 14px;
        padding: 4px 8px;
        margin: 0 10px;
        border-radius: 10px;
        background-color: var(--color-default);

        &.work {
            background-color: var(--color-work);
        }

        &.study {
            background-color: var(--color-study);
        }

        &.tool {
            background-color: var(--color-tool);
        }
    }

    /* ... */

    nav.secondary {
        position: fixed;
        z-index: 15;
        bottom: calc(12px + env(safe-area-inset-bottom, 0px));
        left: 50%;
        transform: translateX(-50%);

        display: flex;
        width: max-content;
        max-width: calc(100vw - 24px);
        box-sizing: border-box;
        padding: 5px;
        gap: 4px;

        background: #15171b;
        border: 1px solid #383838;
        border-radius: 20px;
        box-shadow: 0 4px 20px #0005;

        button {
            flex: 1;
            min-width: 85px;
            min-height: 48px;
            flex-direction: column-reverse;
            gap: 6px;
            padding: 8px 12px;
            border: none;
            border-radius: 15px;

            strong {
                font-size: .75rem;
            }

            &.active {
                background-color: #353940;
            }

            &.work {
                color: var(--color-work);
            }

            &.study {
                color: var(--color-study);
            }

            &.tool {
                color: var(--color-tool);
            }

            &.generic {
                color: var(--color-generic);
            }
        }
    }

    .nomob {
        /* ... */
    }

    .nomob {
        @media (max-width: 768px) {
            display: none !important;
        }
    }

    .noprint {
        @media print {
            //font-size: 0.6em;
            display: none !important;
        }
    }
`;
