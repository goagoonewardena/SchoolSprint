import SectionPage from './SectionPage'

function ResultsPage() {
  return (
    <SectionPage
      title="Results"
      description="Exam scores, merit list, and report card visibility."
      items={['Import marks', 'Generate rank list', 'Release report cards']}
    />
  )
}

export default ResultsPage
