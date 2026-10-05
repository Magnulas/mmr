import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components';

import { monitorDataFormulas, type FormulaMonitorHandle } from '@mmr/document';
import { storyInstance } from '@mmr/site/stories/story-instance';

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

const monitor = storyInstance<FormulaMonitorHandle>()

const meta = {
    title: 'Example/DataFormula',
    tags: ['autodocs'],
    afterEach: async ({ canvasElement }) => {
        await monitor(() => monitorDataFormulas(canvasElement))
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
