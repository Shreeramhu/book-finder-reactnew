export default function SearchBar({ value, onChange, onSubmit, placeholder }){
  return (
    <input
      className="input"
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      onKeyDown={e => { if(e.key === 'Enter') onSubmit?.() }}
      placeholder={placeholder}
      aria-label="Search by title"
    />
  )
}
