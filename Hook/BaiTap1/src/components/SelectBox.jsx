export default function SelectBox({ label, name, value, options, onChange }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <label htmlFor={name} style={{ marginRight: '8px', fontWeight: 'bold' }}>
        {label}:
      </label>
      <select id={name} name={name} value={value} onChange={onChange}>
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}