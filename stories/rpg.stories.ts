import { html, svg, TemplateResult, css } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import type { Meta, StoryObj } from '@storybook/web-components';
import '../mmr/packages/web-components/stories/css/stories.css'
import '../mmr/packages/web-components/css/mmr.default.css'
import '../samples/assets/css/fonts.css'
import '../samples/assets/css/rpg.css'

import { addons } from 'storybook/preview-api';
import { STORY_CHANGED } from 'storybook/internal/core-events';

import { bootDocument, cloneWithState, downloadHtml, type DocumentHandle, type Keymap } from '@mmr/document';
import { characterSheetDocument } from '../src/samples/docs/rpg/character-sheet-document';
import { characterSheetContent } from '../src/samples/docs/rpg/character-sheet-content';

type StoryArgs = {
    path: string
}

let sheetDocument: DocumentHandle | undefined

/*Storybook serves this from .storybook/middleware.js, built from source on request; the published sheets load the same entry from the site's lib/*/
const editorWindowScript = '/lib/formula-editor-window.bundle.js'

const meta = {
    title: 'mmr.github.io/rpg',
    //tags: ['autodocs'],
    render: function (args, { loaded: { content, styleSheets } }) {
        const styles = (styleSheets as string[]).map(url => html`<link rel="stylesheet" href="${url}">`)
        return html`
        ${styles}
        <mmr-dynamic-grid id="character-sheet">${unsafeHTML(content)}</mmr-dynamic-grid>`
    },
    afterEach: [
        async (context) => {
            // The published sheets boot in their <head>; the story renders
            // only the body, so boot here. The previous story's document is
            // disconnected first, or it keeps working on that canvas.
            sheetDocument?.disconnect()
            sheetDocument = await bootDocument({
                formulas: { root: context.canvasElement },
                editor: { windowScript: editorWindowScript },
                // Not the sheets' sharing Ctrl+S: the saver below writes plain
                // markup, but in the same `characterSheetDocument` shell, so the
                // saved file loads this working tree's hooks.
                share: false,
                download: false,
                persistence: false,
            })
            bindSaveCharacterSheet(sheetDocument.keymap, context.canvasElement, context.args.path, context.loaded.styleSheets, context.loaded.sheet)

            addons.getChannel().once(STORY_CHANGED, () => {
                sheetDocument?.disconnect()
                sheetDocument = undefined
            })
        }
    ],
    loaders: [
        async (context) => {
            
            const htmlFolder = `/docs/rpg/${context.args.path}/html`
            // Sorted as pack/build.ts sorts them, since the order is the slot names'
            const htmlFileNames = await (await (await fetch(htmlFolder)).text()).split("\n").filter(s=>s.endsWith(".html")).sort()
            const htmlFiles = await Promise.all(htmlFileNames.map(async name => {
                let respone = await fetch(`${htmlFolder}/${name}`)
                return { name, html: await respone.text() }
            }))

            const cssFolder = `/docs/rpg/${context.args.path}/assets/css`
            const cssFileNames = await (await (await fetch(cssFolder)).text()).split("\n").filter(s=>s.endsWith(".css")).sort()

            return {
                content: characterSheetContent(htmlFiles),
                styleSheets: cssFileNames.map(fileName => `${cssFolder}/${fileName}`),
                sheet: await (await fetch(`/docs/rpg/${context.args.path}/sheet.json`)).json(),
            }
        },
    ],
    args: {
        path: ''
    }
} satisfies Meta<StoryArgs>;

function bindSaveCharacterSheet(keymap: Keymap, canvasElement: HTMLElement, path: string, styleSheets: string[], sheetMetadata: { lang: string, title: string, description: string }) {
    keymap.bind({ key: "s" }, "Save the character sheet", () => {
        const sheet = canvasElement.querySelector("#character-sheet")
        if (sheet == null) return false

        const serverRoot = `${location.origin}/`
        downloadHtml(characterSheetDocument({
            ...sheetMetadata,
            libRoot: `${serverRoot}lib/`,
            // storybook serves samples/ at its root
            samplesRoot: serverRoot,
            // The middleware made the sheet's image URLs server-relative; a
            // saved file needs the server to resolve them against.
            baseHref: serverRoot,
            styleSheets: styleSheets.map(url => new URL(url, serverRoot).href),
            content: cloneWithState(sheet).innerHTML,
        }), `${path}-character-sheet.html`)
    })
}

export default meta

type Story = StoryObj<StoryArgs>;

export const EonIII: Story = { args: { path: 'Eon-III'} };
export const EonV: Story = { args: { path: 'Eon-V'} };
export const MutantChroniclesIII: Story = { args: { path: 'Mutant-Chronicles-III'} };
