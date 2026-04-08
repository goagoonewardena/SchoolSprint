import SectionPage from './SectionPage'

function SubjectsPage() {
  return (
    <SectionPage
      title="Subjects"
      description="Configure subject groups and assign subject heads."
      items={['Add subject', 'Map teachers', 'Manage curriculum status']}
    />
  )
}

export default SubjectsPage
