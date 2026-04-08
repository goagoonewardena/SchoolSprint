import SectionPage from './SectionPage'

function EventsPage() {
  return (
    <SectionPage
      title="Events"
      description="Manage campus activities, logistics, and participation.
"
      items={[
        'Create event schedule',
        'Assign staff coordinators',
        'Publish parent circular',
      ]}
    />
  )
}

export default EventsPage
