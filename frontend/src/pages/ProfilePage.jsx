import SectionPage from './SectionPage'

function ProfilePage() {
  return (
    <SectionPage
      title="Profile"
      description="School profile settings and administrative identity."
      items={['Edit admin profile', 'Upload logo', 'Update contact details']}
    />
  )
}

export default ProfilePage
