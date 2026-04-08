import SectionPage from './SectionPage'

function ParentsPage() {
  return (
    <SectionPage
      title="Parents"
      description="Parent directory, meeting slots, and communication status."
      items={['View parent contacts', 'Schedule PTM', 'Track acknowledgements']}
    />
  )
}

export default ParentsPage
