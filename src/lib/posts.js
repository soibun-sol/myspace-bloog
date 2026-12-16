// Tiny frontmatter parser + post loader. No external parsing libraries.
const files = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export function parsePost(slug, raw) {
  const text = String(raw).replace(/^﻿/, '').replace(/\r\n?/g, '\n')
  const lines = text.split('\n')
  if (lines[0].trim() !== '---') throw new Error('missing frontmatter')
  const end = lines.indexOf('---', 1)
  if (end === -1) throw new Error('unterminated frontmatter')
  const meta = {}
  for (const line of lines.slice(1, end)) {
    const i = line.indexOf(':')
    if (i === -1) continue
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  if (!meta.title) throw new Error('missing title')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date || '')) throw new Error('bad date')
  const [y, m, d] = meta.date.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d))
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    throw new Error('invalid date')
  }
  return {
    slug,
    title: meta.title,
    date: meta.date,
    summary: meta.summary || '',
    body: lines.slice(end + 1).join('\n').trim(),
  }
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export const posts = Object.entries(files)
  .flatMap(([path, raw]) => {
    const slug = path.split('/').pop().replace(/\.md$/, '')
    try {
      return [parsePost(slug, raw)]
    } catch (err) {
      console.warn(`Skipping post "${slug}": ${err.message}`)
      return []
    }
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)))

export const getPost = (slug) => posts.find((p) => p.slug === slug)
