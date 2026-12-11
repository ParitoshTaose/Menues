import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import JoinQueue from './pages/JoinQueue.jsx'
import QueueSession from './pages/QueueSession.jsx'
import QueueTracker from './pages/QueueTracker.jsx'
import MenuPage from './pages/MenuPage.jsx'
import TableOrder from './pages/TableOrder.jsx'
import OrderTracking from './pages/OrderTracking.jsx'
const Staff = lazy(() => import('./pages/Staff.jsx'))
const Kitchen = lazy(() => import('./pages/Kitchen.jsx'))
const Analytics = lazy(() => import('./pages/Analytics.jsx'))
const HowItWorks = lazy(() => import('./pages/HowItWorks.jsx'))
const named = (loader, name) => lazy(() => loader().then((m) => ({ default: m[name] })))
const AdminInventory = named(() => import('./pages/AdminOps.jsx'), 'AdminInventory')
const AdminPrepAI = named(() => import('./pages/AdminOps.jsx'), 'AdminPrepAI')
const AdminFloorPlan = named(() => import('./pages/AdminOps.jsx'), 'AdminFloorPlan')
const AdminLoyalty = named(() => import('./pages/AdminOps.jsx'), 'AdminLoyalty')
const AdminMenu = named(() => import('./pages/Admin.jsx'), 'AdminMenu')
const AdminOverview = named(() => import('./pages/Admin.jsx'), 'AdminOverview')
const AdminSettings = named(() => import('./pages/Admin.jsx'), 'AdminSettings')
const AdminTables = named(() => import('./pages/Admin.jsx'), 'AdminTables')

export default function App() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-sm text-slate-500">Loading…</div>}>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/join-queue" element={<JoinQueue />} />
      <Route path="/queue/session/:secret" element={<QueueSession />} />
      <Route path="/queue/:token" element={<QueueTracker />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/table/:tableId" element={<TableOrder />} />
      <Route path="/order/:orderId" element={<OrderTracking />} />
      <Route path="/staff" element={<Staff />} />
      <Route path="/kitchen" element={<Kitchen />} />
      <Route path="/admin" element={<AdminOverview />} />
      <Route path="/admin/menu" element={<AdminMenu />} />
      <Route path="/admin/tables" element={<AdminTables />} />
      <Route path="/admin/analytics" element={<Analytics />} />
      <Route path="/admin/inventory" element={<AdminInventory />} />
      <Route path="/admin/prep-ai" element={<AdminPrepAI />} />
      <Route path="/admin/floor-plan" element={<AdminFloorPlan />} />
      <Route path="/admin/loyalty" element={<AdminLoyalty />} />
      <Route path="/admin/settings" element={<AdminSettings />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
  )
}
