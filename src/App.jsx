import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Page from './pages/Page'
import ServiceHierarchy from './pages/ServiceHierarchy'
import GoalTemplateBuilder from './pages/GoalTemplateBuilder'
import { navItems } from './navItems'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="/goal-template-builder" element={<GoalTemplateBuilder />} />
        {navItems.slice(1).map(({ path, label }) => (
          <Route
            key={path}
            path={path}
            element={
              path === '/service-hierarchy'
                ? <ServiceHierarchy />
                : <Page title={label} />
            }
          />
        ))}
      </Route>
    </Routes>
  )
}