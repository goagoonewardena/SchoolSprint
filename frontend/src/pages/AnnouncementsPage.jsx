import SectionPage from './SectionPage'

function AnnouncementsPage() {
  return (
    <SectionPage
      title="Announcements"
      description="Publish updates that appear on the school portal."
      items={['Create announcement', 'Set visibility dates', 'Pin important notices']}
    />
  )
}

export default AnnouncementsPage
