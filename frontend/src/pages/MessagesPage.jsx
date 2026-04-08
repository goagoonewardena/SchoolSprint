import SectionPage from './SectionPage'

function MessagesPage() {
  return (
    <SectionPage
      title="Messages"
      description="Central inbox for parent, teacher, and student communication."
      items={['Send broadcast message', 'Filter by class', 'Mark thread as resolved']}
    />
  )
}

export default MessagesPage
