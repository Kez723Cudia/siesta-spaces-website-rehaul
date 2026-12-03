function PolicySection({ section, number }) {
  return (
    <section id={`section-${section.id}`} className='policy-section mb-5'>
      <h2 className='h4 d-flex align-items-center gap-3 mb-3'>
        <span className='badge rounded-pill text-bg-primary'>{number}</span>
        {section.heading}
      </h2>
      <ul className='list-group list-group-flush'>
        {section.items.map((item) => (
          <li key={item} className='list-group-item bg-transparent px-0'>
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default PolicySection