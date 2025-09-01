export default function Pagination({ page, onPageChange, disabled }){
  const prev = () => onPageChange(Math.max(1, page - 1))
  const next = () => onPageChange(page + 1)

  return (
    <div className="pagination">
      <button className="iconbtn" onClick={prev} disabled={disabled || page === 1} title="Previous">◀</button>
      <span className="badge">Page {page}</span>
      <button className="iconbtn" onClick={next} disabled={disabled} title="Next">▶</button>
    </div>
  )
}
