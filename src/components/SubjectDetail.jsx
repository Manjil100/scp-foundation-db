import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ClassBadge from './ClassBadge'
import { Loading, ErrorBlock } from './Loading'
import { getSubject } from '../api/subjectsApi'

// Full SCP file view. Edit + Delete buttons live here so we don't clutter the list.
export default function SubjectDetail({ onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [subject, setSubject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    getSubject(id).then(({ data, error }) => {
      if (cancelled) return
      if (error) setError(error.message)
      else setSubject(data)
      setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [id])

  async function handleDelete() {
    const ok = window.confirm(
      `Permanently terminate subject ${subject.item}? This cannot be undone.`
    )
    if (!ok) return
    const { error } = await onDelete(subject.id)
    if (error) {
      setError(error.message)
      return
    }
    navigate('/')
  }

  if (loading) return <Loading />
  if (error) return <ErrorBlock message={error} />
  if (!subject) return <ErrorBlock message="Subject not found." />

  return (
    <article className="scp-panel p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-scp-border pb-4 mb-4">
        <div>
          <div className="font-mono text-scp-muted text-[10px] uppercase tracking-widest">
            Special Containment Procedures File
          </div>
          <h1 className="font-mono text-scp-amber text-2xl uppercase tracking-widest">
            Item #: {subject.item}
          </h1>
        </div>
        <ClassBadge value={subject.class} />
      </div>

      <section className="mb-5">
        <h2 className="scp-label">Description</h2>
        <p className="font-serif leading-relaxed whitespace-pre-wrap">
          {subject.description}
        </p>
      </section>

      <section className="mb-5">
        <h2 className="scp-label">Special Containment Procedures</h2>
        <p className="font-serif leading-relaxed whitespace-pre-wrap">
          {subject.containment}
        </p>
      </section>

      <div className="flex items-center gap-2 pt-4 border-t border-scp-border">
        <Link to="/" className="scp-btn">
          ← Back to archive
        </Link>
        <Link to={`/subject/${subject.id}/edit`} className="scp-btn-primary">
          Edit file
        </Link>
        <button type="button" className="scp-btn-danger" onClick={handleDelete}>
          Terminate record
        </button>
      </div>
    </article>
  )
}
