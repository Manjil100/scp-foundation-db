import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getSubject } from '../api/subjectsApi'
import { OBJECT_CLASSES } from '../constants'
import { Loading, ErrorBlock } from './Loading'

// Shared form for both /new and /subject/:id/edit. mode = 'create' | 'edit'.
export default function SubjectForm({ mode, onCreate, onUpdate }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const editing = mode === 'edit'

  const [form, setForm] = useState({
    item: '',
    class: 'Safe',
    description: '',
    containment: '',
  })
  const [loading, setLoading] = useState(editing)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  // In edit mode, pre-load the current values.
  useEffect(() => {
    if (!editing) return
    let cancelled = false
    getSubject(id).then(({ data, error }) => {
      if (cancelled) return
      if (error) setError(error.message)
      else if (data)
        setForm({
          item: data.item ?? '',
          class: data.class ?? 'Safe',
          description: data.description ?? '',
          containment: data.containment ?? '',
        })
      setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [editing, id])

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)

    // Basic client-side validation. The DB has NOT NULL + CHECK constraints
    // as a backstop, but failing fast in the UI is a better experience.
    if (!form.item.trim()) return setError('Item designation is required.')
    if (!form.description.trim()) return setError('Description is required.')
    if (!form.containment.trim())
      return setError('Containment procedures are required.')

    setSaving(true)
    const action = editing ? onUpdate(id, form) : onCreate(form)
    const { data, error } = await action
    setSaving(false)

    if (error) {
      setError(error.message)
      return
    }
    // Go to the detail page of the new/edited record.
    const newId = editing ? id : data?.id
    navigate(newId ? `/subject/${newId}` : '/')
  }

  if (loading) return <Loading label="Loading record…" />

  return (
    <form onSubmit={handleSubmit} className="scp-panel p-6 space-y-5">
      <header className="border-b border-scp-border pb-3">
        <h1 className="font-mono text-scp-amber text-xl uppercase tracking-widest">
          {editing ? 'Amend subject file' : 'Register new subject'}
        </h1>
        <p className="font-mono text-[10px] text-scp-muted uppercase tracking-widest mt-1">
          All fields required · Foundation use only
        </p>
      </header>

      <ErrorBlock message={error} />

      <div>
        <label className="scp-label" htmlFor="item">
          Item designation
        </label>
        <input
          id="item"
          className="scp-input"
          placeholder="e.g. SCP-173"
          value={form.item}
          onChange={update('item')}
          required
        />
      </div>

      <div>
        <label className="scp-label" htmlFor="class">
          Object class
        </label>
        <select
          id="class"
          className="scp-input"
          value={form.class}
          onChange={update('class')}
        >
          {OBJECT_CLASSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="scp-label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          rows={4}
          className="scp-input font-serif"
          placeholder="Physical description, behaviour, anomalous properties…"
          value={form.description}
          onChange={update('description')}
          required
        />
      </div>

      <div>
        <label className="scp-label" htmlFor="containment">
          Special containment procedures
        </label>
        <textarea
          id="containment"
          rows={4}
          className="scp-input font-serif"
          placeholder="Storage, monitoring, personnel restrictions…"
          value={form.containment}
          onChange={update('containment')}
          required
        />
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-scp-border">
        <button type="submit" className="scp-btn-primary" disabled={saving}>
          {saving ? 'Saving…' : editing ? 'Save changes' : 'Register subject'}
        </button>
        <Link to={editing ? `/subject/${id}` : '/'} className="scp-btn">
          Cancel
        </Link>
      </div>
    </form>
  )
}
