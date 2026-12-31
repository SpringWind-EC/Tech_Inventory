import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import DashboardPage from './pages/DashboardPage'
import InventoryPage from './pages/InventoryPage'
import WarehousesPage from './pages/WarehousesPage'
import AboutPage from './pages/AboutPage'
import LoginPage from './pages/AuthPage'
import NotFoundPage from './pages/NotFoundPage'
import InventoryItemPage from './pages/InventoryItemPage'

function App() {
  return (
    <Routes>
      {/* Login has no navbar - sits outside the Layout */}
      <Route path="/login" element={<LoginPage />} />

      {/* Every route nested here renders inside Layout's <Outlet /> */}
      <Route element={<Layout />}>
        <Route path="/" element={<DashboardPage />} />

        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/inventory/:id" element={<InventoryItemPage />} />
        <Route path="/warehouses" element={<WarehousesPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Route>

      {/* "*" matches any URL that doesn't exist */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
