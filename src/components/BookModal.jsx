import React, { useEffect, useRef } from 'react'

const coverUrl = (cover_i) => cover_i ? `https://covers.openlibrary.org/b/id/${cover_i}-L.jpg` : `https://placehold.co/400x600?text=No+Cover`

export default function BookModal({ book, onClose }){
  const ref = useRef(null)
  useEffect(() => {
    const onKey = (e) => { if(e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  const authors = (book.author_name || []).join(', ')
  const subjects = (book.subject || []).slice(0, 12)

  const workUrl = `https://openlibrary.org${book.key}`

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" ref={ref} onClick={(e) => e.stopPropagation()}>
        <img src={coverUrl(book.cover_i)} alt={book.title} style={{width:'100%', borderRadius:12}} />
        <div>
          <div className="row" style={{justifyContent:'space-between'}}>
            <h2 style={{margin:'4px 0 8px'}}>{book.title}</h2>
            <button className="iconbtn" onClick={onClose} title="Close">✕</button>
          </div>
          <div className="muted" style={{marginBottom:8}}>{authors || 'Unknown author'}</div>
          <div className="row" style={{gap:8, flexWrap:'wrap'}}>
            {!!book.first_publish_year && <span className="badge">First published: {book.first_publish_year}</span>}
            {!!book.edition_count && <span className="badge">{book.edition_count} editions</span>}
          </div>
          <hr />
          <div className="row" style={{gap:6, flexWrap:'wrap'}}>
            {subjects.length ? subjects.map(s => <span key={s} className="badge">{s}</span>) : <span className="muted">No subjects</span>}
          </div>
          <hr />
          <div className="row" style={{justifyContent:'space-between'}}>
            <a className="badge" href={workUrl} target="_blank" rel="noreferrer">Open on Open Library ↗</a>
            <span className="muted small">Press Esc to close</span>
          </div>
        </div>
      </div>
    </div>
  )
}
