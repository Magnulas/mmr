import { addons } from 'storybook/preview-api';
import { STORY_CHANGED } from 'storybook/internal/core-events';

/**
 * Keeps one live instance per story. A re-render runs `afterEach` again
 * without STORY_CHANGED, so the previous instance is disconnected before
 * `create` makes the next, and the current one when the story changes.
 */
export function storyInstance<T extends { disconnect(): void }>(): (create: () => T | Promise<T>) => Promise<T> {
    let current: T | undefined
    return async create => {
        current?.disconnect()
        current = await create()
        addons.getChannel().once(STORY_CHANGED, () => {
            current?.disconnect()
            current = undefined
        })
        return current
    }
}
