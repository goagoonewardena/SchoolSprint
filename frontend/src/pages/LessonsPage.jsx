import SectionPage from './SectionPage'

function LessonsPage() {
  return (
    <SectionPage
      title="Lessons"
      description="Track lesson plans and syllabus completion."
      items={['Upload lesson plan', 'Set weekly targets', 'Review completion']}
    />
  )
}

export default LessonsPage
