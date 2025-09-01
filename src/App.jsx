import React, { useEffect, useMemo, useState } from 'react'
import SearchBar from './components/SearchBar'
import Filters from './components/Filters'
import BookCard from './components/BookCard'
import BookModal from './components/BookModal'
import Pagination from './components/Pagination'
import SortBar from './components/SortBar'

const OPENLIBRARY_BASE = 'https://openlibrary.org/search.json'

export default function App(){
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({ author: '', subject: '', yearFrom: '', yearTo: '' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [sort, setSort] = useState({ by: 'relevance', dir: 'desc' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState({ numFound: 0, docs: [] })
  const [selected, setSelected] = useState(null)

  const params = useMemo(() => {
    const p = new URLSearchParams()
    if(query) p.set('title', query)
    if(filters.author) p.set('author', filters.author)
    if(filters.subject) p.set('subject', filters.subject)
    if(filters.yearFrom) p.set('first_publish_year', `${filters.yearFrom}-${filters.yearTo || ''}`)
    p.set('page', String(page))
    p.set('limit', String(pageSize))
    // fields to slim payload
    p.set('fields', 'key,title,author_name,first_publish_year,edition_count,cover_i,subject')
    return p.toString()
  }, [query, filters, page, pageSize])

  useEffect(() => {
    let ignore = false
    async function run(){
      setLoading(true)
      setError('')
      try{
        const url = `${OPENLIBRARY_BASE}?${params}`
        const res = await fetch(url)
        if(!res.ok) throw new Error('Network error')
        const json = await res.json()
        if(ignore) return
        setData(json)
      }catch(e){
        console.error(e)
        if(!ignore) setError('Something went wrong. Please try again.')
      }finally{
        if(!ignore) setLoading(false)
      }
    }
    run()
    return () => { ignore = true }
  }, [params])

  // Reset to first page when the core query or filters change
  useEffect(() => { setPage(1) }, [query, filters.author, filters.subject, filters.yearFrom, filters.yearTo, pageSize])

  // client-side sort (the API sorts by relevance by default)
  const sortedDocs = useMemo(() => {
    const docs = [...(data.docs || [])]
    if(sort.by === 'title'){
      docs.sort((a,b) => (a.title || '').localeCompare(b.title || ''))
    }else if(sort.by === 'year'){
      docs.sort((a,b) => (a.first_publish_year || 0) - (b.first_publish_year || 0))
    }
    if(sort.dir === 'desc') docs.reverse()
    return docs
  }, [data.docs, sort])

  const total = data.numFound || 0
  const showingFrom = (page - 1) * pageSize + 1
  const showingTo = Math.min(page * pageSize, total)

  return (
    <div className="container">
      <header className="header">
        <div className="brand">
          <div className="logo">📚</div>
          <h1>Book Finder</h1>
        </div>
        <div className="row small muted">
          <span>Open Library Search API</span>
          <a href="https://openlibrary.org/developers/api" target="_blank" rel="noreferrer">Docs</a>
        </div>
      </header>

      <section className="card" style={{marginTop: 12}}>
        <div className="searchbar">
          <SearchBar value={query} onChange={setQuery} onSubmit={() => {}} placeholder="Search by title (e.g., Harry Potter)" />
          <button className="button" onClick={() => setPage(1)} disabled={loading}>
            {loading ? <span className="row"><span className="spinner"></span> Searching…</span> : 'Search'}
          </button>
        </div>

        <div className="row" style={{marginTop: 12, justifyContent:'space-between'}}>
          <div className="controls">
            <Filters value={filters} onChange={setFilters} />
            <SortBar sort={sort} onChange={setSort} />
          </div>
          <div className="row">
            <select className="select" value={pageSize} onChange={e => setPageSize(Number(e.target.value))}>
              <option value={10}>10 / page</option>
              <option value={20}>20 / page</option>
              <option value={40}>40 / page</option>
            </select>
          </div>
        </div>
      </section>

      <section style={{marginTop: 12}}>
        {error && <div className="card" role="alert">{error}</div>}
        {!error && (
          <>
            <div className="row muted small" style={{margin: '6px 4px'}}>
              <span>Showing {total ? showingFrom : 0}–{total ? showingTo : 0} of {total.toLocaleString()} results</span>
            </div>
            <div className="grid">
              {sortedDocs.map(b => (
                <BookCard key={b.key} book={b} onClick={() => setSelected(b)} />
              ))}
            </div>
            <div className="footer">
              <Pagination page={page} onPageChange={setPage} disabled={loading || !total} />
              <div className="muted small">Tip: filter by author/subject, or sort by title/year.</div>
            </div>
          </>
        )}
      </section>

      {selected && (
        <BookModal book={selected} onClose={() => setSelected(null)} />
      )}

      <footer className="row muted small" style={{marginTop: 18, justifyContent:'space-between'}}>
        <div>Built with React + Vite.</div>
        <div><a href="https://covers.openlibrary.org" target="_blank" rel="noreferrer">Cover image service</a></div>
      </footer>
    </div>
  )
}
