const coverUrl = (cover_i) => cover_i ? `https://covers.openlibrary.org/b/id/${cover_i}-M.jpg` : `https://placehold.co/300x450?text=No+Cover`

export default function BookCard({ book, onClick }){
  const authors = (book.author_name || []).join(', ')
  return (
    <div className="card book" onClick={onClick} role="button" title="View details">
      <img className="cover" src={coverUrl(book.cover_i)} alt={book.title || 'Cover'} loading="lazy" />
      <div style={{padding:'0 2px 6px'}}>
        <h3>{book.title}</h3>
        <div className="muted">{authors || 'Unknown author'}</div>
        <div className="row" style={{marginTop: 6}}>
          {!!book.first_publish_year && <span className="badge">First: {book.first_publish_year}</span>}
          {!!book.edition_count && <span className="badge">{book.edition_count} editions</span>}
        </div>
      </div>
    </div>
  )
}
