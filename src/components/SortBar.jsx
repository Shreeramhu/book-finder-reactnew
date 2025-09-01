export default function SortBar({ sort, onChange }){
  const set = (k, v) => onChange({ ...sort, [k]: v })
  return (
    <div className="row">
      <select className="select" value={sort.by} onChange={e => set('by', e.target.value)}>
        <option value="relevance">Sort: Relevance (API)</option>
        <option value="title">Title</option>
        <option value="year">First Publish Year</option>
      </select>
      <select className="select" value={sort.dir} onChange={e => set('dir', e.target.value)}>
        <option value="asc">Asc</option>
        <option value="desc">Desc</option>
      </select>
    </div>
  )
}
