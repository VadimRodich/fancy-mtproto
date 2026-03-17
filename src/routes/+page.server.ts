import type { PageServerLoad } from './$types'
import { LIST_URL } from '$env/static/private'

interface ProxyEntry {
    server: string
    port: string
    secret: string
}

export const load: PageServerLoad = async () => {
    const response = await fetch(LIST_URL)
    if (!response.ok) {
        throw new Error(`Failed to fetch proxy list: ${response.status} ${response.statusText}`)
    }
    const text = await response.text()
    const rawList = text.split('\n')
    const list: Array<ProxyEntry> = []
    for (const rawUrl of rawList) {
        if (!rawUrl) continue
        const url = new URL(rawUrl)
        const server = url.searchParams.get('server')
        if (!server) {
            console.warn(`Failed to parse server from ${rawUrl}`)
            continue
        }
        const port = url.searchParams.get('port')
        if (!port) {
            console.warn(`Failed to parse port from ${rawUrl}`)
            continue
        }
        const secret = url.searchParams.get('secret')
        if (!secret) {
            console.warn(`Failed to parse secret from ${rawUrl}`)
            continue
        }
        list.push({ server, port, secret })
    }
    return { list }
}
