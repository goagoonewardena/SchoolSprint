import SectionPage from './SectionPage'

function ClassesPage() {
  return (
    <SectionPage
      title="Classes"
      description="Classroom allocation, strength, and homeroom assignments."
      items={['Create section', 'Allocate room', 'Assign class teacher']}
    />
  )
}

export default ClassesPage
