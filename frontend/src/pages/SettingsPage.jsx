import SectionPage from './SectionPage'

function SettingsPage() {
  return (
    <SectionPage
      title="Settings"
      description="Application preferences, session controls, and permissions."
      items={['Manage roles', 'Set notifications', 'Configure school year']}
    />
  )
}

export default SettingsPage
