import SectionPage from './SectionPage'

function AssignmentsPage() {
  return (
    <SectionPage
      title="Assignments"
      description="Publish assignments and monitor submission progress."
      items={['Create assignment', 'Set due date', 'Track pending submissions']}
    />
  )
}

export default AssignmentsPage
