import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import BoardsPage from '../pages/BoardsPage'
import BoardDetailsPage from '../pages/BoardDetailsPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/boards" />} />

      <Route element={<MainLayout />}>
        <Route path="/boards" element={<BoardsPage />} />
        <Route path="/boards/:boardId" element={<BoardDetailsPage />} />
      </Route>
    </Routes>
  )
}
