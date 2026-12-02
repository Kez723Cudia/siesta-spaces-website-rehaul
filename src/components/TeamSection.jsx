import SectionTitle from './SectionTitle'
import TeamMember from './TeamMember'
import teamMembers from '../data/teamMembers'

function TeamSection() {
  return (
    <section className='py-5 bg-body-tertiary'>
      <div className='container'>
        <SectionTitle
          title='Meet the team'
          subtitle='A small, friendly team looking after your stay in Manila and Boracay.'
        />
        <div className='row g-4'>
          {teamMembers.map((member) => (
            <div className='col-12 col-sm-6 col-lg-3' key={member.id}>
              <TeamMember member={member} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamSection