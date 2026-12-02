import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fetchWishlist } from './fetch-wishlist.mjs';

function response(body, contentType = 'text/x-markdown', status = 200) {
    return async () => new Response(body, { status, headers: { 'content-type': contentType } });
}

test('accepts a Markdown export', async () => {
    const markdown = '## Wishlist\n- Gift ideas';
    assert.equal(await fetchWishlist('document-id', response(markdown)), markdown);
});

test('rejects invalid IDs and unsuccessful responses', async () => {
    await assert.rejects(fetchWishlist('', response('valid')), /document ID/);
    await assert.rejects(fetchWishlist('invalid/id', response('valid')), /document ID/);
    await assert.rejects(fetchWishlist('document-id', response('denied', 'text/plain', 403)), /HTTP 403/);
    await assert.rejects(fetchWishlist('document-id', async () => { throw new Error('timeout'); }), /timeout/);
});

test('rejects HTML, empty, oversized, and invalid UTF-8 exports', async () => {
    await assert.rejects(fetchWishlist('document-id', response('<html>login</html>', 'text/html')), /content type/);
    await assert.rejects(fetchWishlist('document-id', response('<!doctype html><html></html>')), /HTML/);
    await assert.rejects(fetchWishlist('document-id', response('  ')), /empty/);
    await assert.rejects(fetchWishlist('document-id', response('x'.repeat(1024 * 1024 + 1))), /1 MiB/);
    await assert.rejects(fetchWishlist('document-id', response(new Uint8Array([0xff]))), /encoded data/);
});