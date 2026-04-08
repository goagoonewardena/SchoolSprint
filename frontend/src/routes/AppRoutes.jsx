import { Navigate, Route, Routes } from 'react-router-dom'
import App from '../App'
import AnnouncementsPage from '../pages/AnnouncementsPage'
import AssignmentsPage from '../pages/AssignmentsPage'
import AttendancePage from '../pages/AttendancePage'
import ClassesPage from '../pages/ClassesPage'
import EventsPage from '../pages/EventsPage'
import ExamsPage from '../pages/ExamsPage'
import HomePage from '../pages/HomePage'
import LessonsPage from '../pages/LessonsPage'
import LoginPage from '../pages/LoginPage'
import MessagesPage from '../pages/MessagesPage'
import NotFoundPage from '../pages/NotFoundPage'
import ParentsPage from '../pages/ParentsPage'
import ProfilePage from '../pages/ProfilePage'
import ResultsPage from '../pages/ResultsPage'
import SettingsPage from '../pages/SettingsPage'
import SignupPage from '../pages/SignupPage'
import StudentsPage from '../pages/StudentsPage'
import SubjectsPage from '../pages/SubjectsPage'
import TeachersPage from '../pages/TeachersPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/" element={<App />}>
        <Route index element={<Navigate to="/login" replace />} />
        <Route path="home" element={<HomePage />} />
        <Route path="teachers" element={<TeachersPage />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="parents" element={<ParentsPage />} />
        <Route path="subjects" element={<SubjectsPage />} />
        <Route path="classes" element={<ClassesPage />} />
        <Route path="lessons" element={<LessonsPage />} />
        <Route path="exams" element={<ExamsPage />} />
        <Route path="assignments" element={<AssignmentsPage />} />
        <Route path="results" element={<ResultsPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="messages" element={<MessagesPage />} />
        <Route path="announcements" element={<AnnouncementsPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes
