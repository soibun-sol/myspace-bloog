export default function Box({ title, blue = false, className = '', children }) {
  return (
    <section className={`box ${className}`.trim()}>
      <h2 className={blue ? 'box-head blue' : 'box-head'}>{title}</h2>
      <div className="box-body">{children}</div>
    </section>
  )
}
