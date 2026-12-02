import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1024 * 1024;

export async function fetchWishlist(documentId, fetchImpl = fetch) {
    if (!documentId || !/^[a-zA-Z0-9_-]+$/.test(documentId)) {
        throw new Error('WISHLIST_DOCUMENT_ID must be a valid Google document ID.');
    }

    const url = `https://docs.google.com/document/d/${documentId}/export?format=md`;
    const response = await fetchImpl(url, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) {
        throw new Error(`Wishlist export failed with HTTP ${response.status}.`);
    }

    const contentType = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
    if (!['text/x-markdown', 'text/markdown', 'text/plain'].includes(contentType)) {
        throw new Error(`Unexpected wishlist content type: ${contentType || 'missing'}.`);
    }
    if (!response.body) {
        throw new Error('Wishlist export has no response body.');
    }

    const chunks = [];
    let size = 0;
    for await (const chunk of response.body) {
        size += chunk.length;
        if (size > MAX_BYTES) {
            throw new Error('Wishlist export exceeds the 1 MiB limit.');
        }
        chunks.push(chunk);
    }

    const markdown = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks));
    if (!markdown.trim() || /^\s*<(?:!doctype\s+html|html|head|body)\b/i.test(markdown)) {
        throw new Error('Wishlist export is empty or contains an HTML page.');
    }
    return markdown;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        const markdown = await fetchWishlist(process.env.WISHLIST_DOCUMENT_ID);
        await writeFile(new URL('../src/data/wishlist.md', import.meta.url), markdown, 'utf8');
        console.log('Wishlist Markdown updated from Google Docs.');
    } catch (error) {
        console.error(`Could not update wishlist: ${error.message}`);
        process.exitCode = 1;
    }
}