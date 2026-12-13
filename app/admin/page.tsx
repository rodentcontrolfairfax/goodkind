'use client'
import { useEffect, useState } from 'react'

type P = Record<string, string>
const empty: P = { name: '', category: 'Serums', asin: '', image: '', benefit: '', whoFits: '', whoSkip: '', howToUse: '' }
const fields: [string, string][] = [
  ['name', 'Product name'], ['category', 'Category'], ['asin', 'Amazon ASIN'],
  ['image', 'Image URL'], ['benefit', 'Benefit — kyun le'], ['whoFits', 'Who it fits'],
  ['whoSkip', 'Who should skip'], ['howToUse', 'How to use'],
]

export default function AdminPage() {
  const [status, setStatus] = useState<{ dbConfigured: boolean; passwordSet: boolean } | null>(null)
  const [password, setPassword] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)
  const [products, setProducts] = useState<P[]>([])
  const [form, setForm] = useState<P>(empty)
  const [msg, setMsg] = useState('')

  useEffect(() => { fetch('/api/admin/login').then((r) => r.json()).then(setStatus).catch(() => setStatus({ dbConfigured: false, passwordSet: false })) }, [])

  async function load() {
    const r = await fetch('/api/admin/products')
    if (r.ok) { setProducts((await r.json()).products); setLoggedIn(true) }
  }
  async function login() {
    const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) })
    if (r.ok) { setMsg(''); load() } else setMsg((await r.json()).error || 'Login failed')
  }
  async function save() {
    const r = await fetch('/api/admin/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    setMsg(r.ok ? 'Saved. Website par update ho jayega.' : (await r.json()).error)
    if (r.ok) { setForm(empty); load() }
  }
  async function remove(asin: string) {
    await fetch('/api/admin/products', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ asin }) })
    load()
  }

  const box: React.CSSProperties = { maxWidth: 900, margin: '40px auto', padding: 24, fontFamily: 'inherit', color: '#17352b' }
  const input: React.CSSProperties = { display: 'block', width: '100%', padding: 10, margin: '6px 0 14px', border: '1px solid #b9cdc4', borderRadius: 10 }
  const btn: React.CSSProperties = { background: '#14532d', color: '#fff', border: 0, padding: '10px 22px', borderRadius: 999, fontWeight: 700, cursor: 'pointer' }

  if (!status) return <main style={box}>Loading…</main>
  return (
    <main style={box}>
      <h1>Goodkind Admin</h1>
      <p>Ye panel website par link nahi hai. Sirf aap ke liye hai.</p>
      {!status.dbConfigured && <p style={{ background: '#fdf3e3', padding: 14, borderRadius: 10 }}><strong>Database not connected yet.</strong> MongoDB Atlas account bana kar MONGODB_URI set karna baqi hai. Tab tak koi save nahi hoga, website maujooda products se chalti rahegi.</p>}
      {!status.passwordSet && <p style={{ background: '#fdf3e3', padding: 14, borderRadius: 10 }}><strong>Admin password set nahi hai.</strong> ADMIN_PASSWORD env set karna baqi hai.</p>}
      {msg && <p>{msg}</p>}
      {!loggedIn ? (
        <div>
          <label>Admin password<input style={input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
          <button style={btn} onClick={login}>Login</button>
        </div>
      ) : (
        <div>
          <h2>{form.asin ? 'Edit product' : 'Add product'}</h2>
          {fields.map(([key, label]) => (
            <label key={key}>{label}<input style={input} value={form[key] || ''} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>
          ))}
          <button style={btn} onClick={save}>Save product</button>
          <h2 style={{ marginTop: 36 }}>Products ({products.length})</h2>
          {products.map((p) => (
            <div key={p.asin} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #e2ece7' }}>
              <span><strong>{p.name}</strong> — {p.category} — {p.asin}</span>
              <span>
                <button onClick={() => setForm({ ...empty, ...p })}>Edit</button>{' '}
                <button onClick={() => remove(p.asin)}>Delete</button>
              </span>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
