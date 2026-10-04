import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components';
import { addons } from 'storybook/preview-api';
import { STORY_CHANGED } from 'storybook/internal/core-events';

import { monitorDataFormulas, type FormulaMonitorHandle } from '@mmr/document';
import '../mmr/packages/web-components/stories/css/stories.css'

type Variables = {
    [variable: string]: number
}

type Args = {
    variables: Variables
    expressions: Array<{
        selector: string
        expression: string
    }>
}

let monitor: FormulaMonitorHandle | undefined

const meta = {
    title: 'Example/DataFormula',
    tags: ['autodocs'],
    afterEach: ({ canvasElement }) => {
        /*A re-render runs this again without STORY_CHANGED, so the previous monitor goes first*/
        monitor?.disconnect()
        monitor = monitorDataFormulas(canvasElement)
        addons.getChannel().once(STORY_CHANGED, () => {
            monitor?.disconnect()
            monitor = undefined
        })
    },

} satisfies Meta<Args>;

export default meta

type Story = StoryObj<Args>;

export const Addition: Story = {
    render: function (args) {
        return html`
        <label>#a</label><input id="a" value="${args.variables.a}" type="number"> + 
        <label>#b</label><input id="b" value="${args.variables.b}" type="number"> + 
        <label>#c</label><input id="c" value="${args.variables.c}" type="number"> =
        <ul>
            ${args.expressions.map((dataFormula) =>
            html`<li>
                    <label>${dataFormula.selector} | ${dataFormula.expression}</label>
                    <input  readonly
                            data-formula-selector-value="${dataFormula.selector}"
                            data-formula-expression-value="${dataFormula.expression}"
                            type="number">
                </li>`
        )}
        </ul>
        <label>Total</label>
        <input readonly
                data-formula-selector-value="ul input[type=number] -> values"
                data-formula-expression-value="sum values.value"
                type="number">`
    },
    args: {
        variables: {
            a: 1,
            b: 2,
            c: 0
        },
        expressions: [
            { selector: "#a, #b, #c", expression: "a.value + b.value + c.value" },
            { selector: "#a -> A, #b -> B, #c -> C", expression: "A.value + B.value + C.value" },
            { selector: "#a, #b, #c", expression: "sum [a.value, b.value, c.value]" },
            { selector: ":is(#a, #b, #c) -> values", expression: "sum values.value" },
        ]
    }
};
