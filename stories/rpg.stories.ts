import { html, svg, TemplateResult, css } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import type { Meta, StoryObj } from '@storybook/web-components';

import { bootDocument, cloneWithState, downloadBlob, type DocumentHandle, type Keymap } from '@mmr/document';
import { storyInstance } from '@mmr/site/stories/story-instance';

type StoryArgs = {
    path: string
}

const sheetDocument = storyInstance<DocumentHandle>()

/*Storybook serves this from .storybook/middleware.js, built from source on request; the published sheets load the same entry from the site's lib/*/
const editorWindowScript = '/lib/formula-editor-window.bundle.js'

const meta = {
    title: 'mmr.github.io/rpg',
    //tags: ['autodocs'],
    render: function (args, { loaded: { sheet } }) {
        const page = sheet as Document
        const styles = [...page.head.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')]
            .map(link => html`<link rel="stylesheet" href="${link.href}" media="${link.media || 'all'}">`)
        return html`
        ${styles}
        <mmr-dynamic-grid id="character-sheet">${unsafeHTML(page.getElementById('character-sheet')!.innerHTML)}</mmr-dynamic-grid>`
    },
    afterEach: [
        async (context) => {
            // The published sheets boot in their <head>; the story renders
            // only the body, so boot here. The previous story's document is
            // disconnected first, or it keeps working on that canvas.
            const booted = await sheetDocument(() => bootDocument({
                formulas: { root: context.canvasElement },
                editor: { windowScript: editorWindowScript },
                // Not the sheets' sharing Ctrl+S: the saver below writes plain
                // markup, but in the sheet this server built, so the saved file
                // loads this working tree's hooks.
                share: false,
                download: false,
                persistence: false,
            }))
            bindSaveCharacterSheet(booted.keymap, context.canvasElement, context.args.path, context.loaded.sheet)
        }
    ],
    loaders: [
        // Built by pack/sheets.ts, served from .storybook/middleware.js
        async (context) => ({
            sheet: new DOMParser().parseFromString(await (await fetch(`/sheet/${context.args.path}.html`)).text(), 'text/html'),
        }),
    ],
    args: {
        path: ''
    }
} satisfies Meta<StoryArgs>;

function bindSaveCharacterSheet(keymap: Keymap, canvasElement: HTMLElement, path: string, sheetPage: Document) {
    keymap.bind({ key: "s" }, "Save the character sheet", () => {
        const sheet = canvasElement.querySelector("#character-sheet")
        if (sheet == null) return false

        const page = sheetPage.cloneNode(true) as Document
        page.getElementById("character-sheet")!.innerHTML = cloneWithState(sheet).innerHTML
        downloadBlob(new Blob([`<!DOCTYPE html>\n${page.documentElement.outerHTML}`], { type: "text/html" }), `${path}-character-sheet.html`)
    })
}

export default meta

type Story = StoryObj<StoryArgs>;

export const EonIII: Story = { args: { path: 'Eon-III'} };
export const EonV: Story = { args: { path: 'Eon-V'} };
export const MutantChroniclesIII: Story = { args: { path: 'Mutant-Chronicles-III'} };
