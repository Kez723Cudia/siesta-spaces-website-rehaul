function TeamMember({ member }) {
  const nameParts = member.fullName.split(' ')
  const initials = nameParts[0][0] + nameParts[nameParts.length - 1][0]

  return (
    <div className='card h-100 text-center border-0 shadow-sm'>
      <div className='card-body'>
        <div
          className='avatar rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center mb-3'
          aria-hidden='true'
        >
          <span className='fs-3 fw-bold'>{initials}</span>
        </div>
        <h3 className='h5 mb-1'>{member.fullName}</h3>
        <p className='text-body-secondary mb-2'>{member.jobTitle}</p>
        <p className='mb-0'>{member.bio}</p>
      </div>
    </div>
  )
}

export default TeamMember