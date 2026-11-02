import { html } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import type { Meta, StoryObj } from '@storybook/web-components';

import { bootDocument, cloneWithState, CURRENT_SCHEMA, saveAsHook, saveBlob, serializeDocument, serializeEpub, type DocumentHandle, type EpubExportOptions, type FileExtension, type SaveHandle } from '@mmr/document';
import { storyInstance } from '@mmr/story-tools/story-instance';
import { readDeclared } from '@mmr/document/config';

type StoryArgs = {
    path: string
}

const sheetDocument = storyInstance<DocumentHandle>()

/*Storybook serves this from .storybook/middleware.js, built from source on request; the published sheets load the same entry from the site's lib/*/
const windowScript = (name: string) => ({ windowScript: `/lib/${name}-window.bundle.js` })

const meta = {
    title: 'mmr.github.io/rpg',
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
            const booted = await sheetDocument(context.id, () => bootDocument({
                formulas: { root: context.canvasElement },
                // The body rendered here was built at the current schema; the canvas's head declares none
                schema: CURRENT_SCHEMA,
                symbols: readDeclared(context.loaded.sheet as Document).symbols,
                editor: windowScript('formula-editor'),
                svgEditor: windowScript('svg-editor'),
                textEditor: windowScript('text-editor'),
                // Shared from the sheet's menu as the published sheets are. The
                // boot leaves Ctrl+S (`saveKey: false`) to the savers below,
                // which write markup or an e-book of the sheet this server built,
                // so the saved file loads this working tree's hooks; a shared
                // story invites by its key rather than by a saved file.
                share: [{ root: '#character-sheet' }],
                download: false,
                epub: false,
                persistence: false,
            }, { saveKey: false }))
            bindSaveCharacterSheet(booted, context.canvasElement, context.args.path, context.loaded.sheet)
        }
    ],
    loaders: [
        // Built by pack/sheets.ts, served from .storybook/middleware.js
        async (context) => {
            const response = await fetch(`/samples/docs/rpg/${context.args.path}/character-sheet.html`)
            const body = await response.text()
            if (!response.ok) throw new Error(`Failed to load ${response.url} (${response.status}): ${body}`)
            return { sheet: new DOMParser().parseFromString(body, 'text/html') }
        },
    ],
    args: {
        path: ''
    }
} satisfies Meta<StoryArgs>;

function bindSaveCharacterSheet({ keymap, notifier }: DocumentHandle, canvasElement: HTMLElement, path: string, sheetPage: Document) {
    const characterSheet = () => {
        const page = sheetPage.cloneNode(true) as Document
        page.getElementById("character-sheet")!.innerHTML = cloneWithState(canvasElement.querySelector("#character-sheet")!).innerHTML
        return page
    }
    const saver = (extension: FileExtension, serialize: (page: Document, options?: EpubExportOptions) => Promise<Blob>): Pick<SaveHandle, "save"> => ({
        save: async (target, options) => saveBlob(await serialize(characterSheet(), options), `${path}-character-sheet.${extension}`, target),
    })
    const html = saver("html", async page => new Blob([serializeDocument(page)], { type: "text/html" }))
    // The page is built for saving and never shown: the colours and the components' rendering are read from the canvas
    const epub = saver("epub", (page, options) => serializeEpub(page, { ...options, live: { document: canvasElement.ownerDocument, root: "#character-sheet" } }))
    saveAsHook({ keymap, notifier, htmlLabel: "Web page", html: () => html, epub: () => epub })
}

export default meta

type Story = StoryObj<StoryArgs>;

export const EonIII: Story = { args: { path: 'Eon-III'} };
export const EonV: Story = { args: { path: 'Eon-V'} };
export const MutantChroniclesIII: Story = { args: { path: 'Mutant-Chronicles-III'} };
