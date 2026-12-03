function BranchFilter({ branches, selected, onSelect }) {
  return (
    <div className='d-flex flex-wrap gap-2' role='group' aria-label='Filter rooms by branch'>
      <button
        type='button'
        aria-pressed={selected === 'all'}
        className={`btn ${selected === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
        onClick={() => onSelect('all')}
      >
        All branches
      </button>
      {branches.map((branch) => (
        <button
          key={branch.slug}
          type='button'
          aria-pressed={selected === branch.slug}
          className={`btn ${selected === branch.slug ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => onSelect(branch.slug)}
        >
          {branch.name}
        </button>
      ))}
    </div>
  )
}

export default BranchFilter