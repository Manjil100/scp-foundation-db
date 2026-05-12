import { useMemo, useState } from 'react'
import SubjectCard from './SubjectCard'
import { Loading, ErrorBlock, Empty } from './Loading'
import { OBJECT_CLASSES } from '../constants'

// Archive page — filter by class + search by item or description.
export default function SubjectList({ subjects, loading, error }) {
  const [query, setQuery] = useState('')
  const [classFilter, setClassFilter] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return subjects.filter((s) => {
      const matchesQuery =
        !q ||
        s.item.toLowerCase().includes(q) ||
        (s.description ?? '').toLowerCase().includes(q)
      const matchesClass = classFilter === 'All' || s.class === classFilter
      return matchesQuery && matchesClass
    })
  }, [subjects, query, classFilter])

  return (
    <section>
      <div className="flex flex-col md:flex-row md:items-end gap-3 mb-6">
        <div className="flex-1">
          <label className="scp-label" htmlFor="q">
            Search archive
          </label>
          <input
            id="q"
            type="text"
            placeholder="SCP-173, sculpture, Keter…"
            className="scp-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label className="scp-label" htmlFor="class-filter">
            Object class
          </label>
          <select
            id="class-filter"
            className="scp-input"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
          >
            <option value="All">All</option>
            {OBJECT_CLASSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ErrorBlock message={error} />

      {loading ? (
        <Loading />
      ) : filtered.length === 0 ? (
        <Empty />
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {filtered.map((s) => (
            <li key={s.id}>
              <SubjectCard subject={s} />
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 font-mono text-[10px] text-scp-muted uppercase tracking-widest">
        Showing {filtered.length} of {subjects.length} subject(s)
      </p>
    </section>
  )
}
