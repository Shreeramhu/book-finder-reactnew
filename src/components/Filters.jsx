export default function Filters({ value, onChange }){
  const set = (k, v) => onChange({ ...value, [k]: v })
  return (
    <div className="row">
      <input className="input" style={{width:220}} placeholder="Author (e.g., Tolkien)"
             value={value.author} onChange={e => set('author', e.target.value)} />
      <input className="input" style={{width:220}} placeholder="Subject (e.g., Fantasy)"
             value={value.subject} onChange={e => set('subject', e.target.value)} />
      <input className="input" style={{width:120}} placeholder="Year from"
             value={value.yearFrom} onChange={e => set('yearFrom', e.target.value.replace(/[^0-9]/g,''))} />
      <input className="input" style={{width:120}} placeholder="Year to"
             value={value.yearTo} onChange={e => set('yearTo', e.target.value.replace(/[^0-9]/g,''))} />
    </div>
  )
}
