/** `value` as HTML text content. */
export function escapeText(value: string): string {
    return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
}

/** `value` inside a double-quoted attribute. */
export function escapeAttribute(value: string): string {
    return escapeText(value).replaceAll('"', '&quot;')
}

/*A script's content is raw text, where only an end tag could cut it short*/
export function scriptJson(value: unknown): string {
    return JSON.stringify(value).replaceAll('</', '<\\/')
}
