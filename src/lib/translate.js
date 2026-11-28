// ponytail: MT gratis tanpa key untuk toggle ID->EN.
// Google dulu (cepat, batch), gagal -> MyMemory per-string, gagal -> teks asli.
// Aturan main: cache localStorage, offline/gagal total -> teks asli (ID).
// ponytail: tanpa kamus kunci. EN selalu ngikutin MT otomatis.
// Pengecualian fleksibel: field boleh punya saudara `XxxEn` di data
// (mis. headingEn) -> versi itu yang dipakai, MT dilewati.
// Koreksi hidup di file data (milik user, bisa diedit), bukan di lib.
function hasEnSibling(obj, key) {
  return (
    obj &&
    typeof obj === 'object' &&
    !Array.isArray(obj) &&
    typeof obj[key + 'En'] === 'string'
  )
}
// ponytail: v3 refresh paksa — cache lama dibuang, semua string diterjemahkan ulang.
const CACHE_KEY = 'portfolio-mt-cache-v3'

function loadCache() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY)) || {}
  } catch (e) {
    void e
    return {}
  }
}

function saveCache(cache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache))
  } catch (e) {
    void e
  }
}

function googleParse(data) {
  return (data?.[0] || []).map((seg) => seg?.[0] ?? '').join('')
}

async function fetchGoogleBatch(texts) {
  const url =
    'https://translate.googleapis.com/translate_a/single?client=gtx&sl=id&tl=en&dt=t&q=' +
    encodeURIComponent(texts.join('\n'))
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) })
  if (!res.ok) throw new Error('google ' + res.status)
  const parts = googleParse(await res.json()).split('\n')
  if (parts.length !== texts.length) throw new Error('split mismatch')
  return parts.map((p) => p.trim())
}

async function fetchMyMemory(text) {
  const url =
    'https://api.mymemory.translated.net/get?langpair=id|en&q=' + encodeURIComponent(text)
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) })
  if (!res.ok) throw new Error('mymemory ' + res.status)
  const data = await res.json()
  const out = data?.responseData?.translatedText?.trim()
  if (!out) throw new Error('mymemory kosong')
  return out
}

export async function translateTexts(texts) {
  const cache = loadCache()
  let missing = [...new Set(texts.filter((t) => t && t.trim() && !cache[t]))]
  if (missing.length) {
    try {
      const parts = await fetchGoogleBatch(missing)
      missing.forEach((src, i) => {
        cache[src] = parts[i] || src
      })
    } catch (e) {
      console.warn('[translate] google gagal, fallback mymemory:', e?.message)
      await Promise.all(
        missing.map(async (src) => {
          if (cache[src]) return
          try {
            cache[src] = await fetchMyMemory(src)
          } catch (err) {
            console.warn('[translate] mymemory gagal, pakai teks asli:', src.slice(0, 40))
            void err
            cache[src] = src
          }
        }),
      )
    }
    saveCache(cache)
  }
  return texts.map((t) => (t && cache[t]) || t)
}

// Key yang tidak diterjemahkan: nama orang, id/teknis, URL/email/tahun.
// Subtree `icon` (metadata + path SVG Simple Icons) dan `svg` (markup
// mentah logo custom) tidak pernah disentuh.
const SKIP_KEYS = new Set(['name', 'id', 'no', 'year', 'demo', 'source', 'url', 'email', 'image'])
const SKIP_SUBTREE = new Set(['icon', 'svg'])

function collect(node, parentKey, out) {
  if (typeof node === 'string') {
    if (node.trim() && !SKIP_KEYS.has(parentKey)) out.push(node)
    return
  }
  if (Array.isArray(node)) {
    node.forEach((v) => collect(v, parentKey, out))
    return
  }
  if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) {
      if (SKIP_SUBTREE.has(k) || k.endsWith('En')) continue
      if (hasEnSibling(node, k)) continue
      collect(v, k, out)
    }
  }
}

function fill(node, parentKey, translated, idx) {
  if (typeof node === 'string') {
    if (node.trim() && !SKIP_KEYS.has(parentKey)) return [translated[idx.i++] || node, idx]
    return [node, idx]
  }
  if (Array.isArray(node)) {
    const arr = node.map((v) => {
      const [nv] = fill(v, parentKey, translated, idx)
      return nv
    })
    return [arr, idx]
  }
  if (node && typeof node === 'object') {
    const obj = {}
    for (const [k, v] of Object.entries(node)) {
      if (SKIP_SUBTREE.has(k)) {
        obj[k] = v
        continue
      }
      if (k.endsWith('En')) continue
      if (hasEnSibling(node, k)) {
        obj[k] = node[k + 'En']
        continue
      }
      const [nv] = fill(v, k, translated, idx)
      obj[k] = nv
    }
    return [obj, idx]
  }
  return [node, idx]
}

export async function translateDocument(doc) {
  const strings = []
  collect(doc, '', strings)
  const translated = await translateTexts(strings)
  const [out] = fill(doc, '', translated, { i: 0 })
  return out
}
