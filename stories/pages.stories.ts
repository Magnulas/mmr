import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components';

type StoryArgs = {
    page: string
}

/*Each page runs in a frame of its own, as it would standalone; `storybook dev` builds the upgrade, open and join pages against this host, see .storybook/middleware.js*/
const meta = {
    title: 'mmr.github.io/pages',
    render: ({ page }) => html`<iframe src="/samples/${page}" title="${page}" style="display:block; width:100%; height:90vh; border:1px solid #ccc;"></iframe>`,
    args: {
        page: ''
    }
} satisfies Meta<StoryArgs>;

export default meta

type Story = StoryObj<StoryArgs>;

export const Open: Story = { args: { page: 'open.html' } };
export const Join: Story = { args: { page: 'join.html' } };
export const Upgrade: Story = { args: { page: 'upgrade.html' } };
export const MmrEmbed: Story = { args: { page: 'components/mmr-embed.html' } };
export const MmrSvgCanvas: Story = { args: { page: 'components/mmr-svg-canvas.html' } };
