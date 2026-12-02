function SectionTitle({ title, subtitle }) {
  return (
    <div className='text-center mb-5'>
      <h2 className='display-6'>{title}</h2>
      {subtitle && <p className='lead text-body-secondary'>{subtitle}</p>}
    </div>
  )
}

export default SectionTitle