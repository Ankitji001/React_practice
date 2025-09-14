export default function Card({ title, image, children }) {
  return (
    <div style={{ display:'flex', gap:12, alignItems:'center' }}>
      <img src={image} alt={title} style={{ width:80, height:80, borderRadius:8 }} />
      <div>
        <h4 style={{ margin: 0 }}>{title}</h4>
        <p style={{ margin: '6px 0 0 0' }}>{children}</p>
      </div>
    </div>
  )
}
