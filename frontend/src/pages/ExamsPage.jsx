import SectionPage from './SectionPage'

function ExamsPage() {
  return (
    <SectionPage
      title="Exams"
      description="Exam schedules, invigilation, and paper workflow."
      items={['Create exam cycle', 'Assign invigilators', 'Publish timetable']}
    />
  )
}

export default ExamsPage
