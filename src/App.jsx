import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Solutions from './pages/Solutions'
import SolutionDetail from './pages/SolutionDetail'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Compare from './pages/Compare'
import Industries from './pages/Industries'
import IndustryDetail from './pages/IndustryDetail'
import Capabilities from './pages/Capabilities'
import CapabilityDetail from './pages/CapabilityDetail'
import Projects from './pages/Projects'
import About from './pages/About'
import Resources from './pages/Resources'
import Diagrams from './pages/Diagrams'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="solutions" element={<Solutions />} />
        <Route path="solutions/:slug" element={<SolutionDetail />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        <Route path="compare" element={<Compare />} />
        <Route path="industries" element={<Industries />} />
        <Route path="industries/:slug" element={<IndustryDetail />} />
        <Route path="capabilities" element={<Capabilities />} />
        <Route path="capabilities/:slug" element={<CapabilityDetail />} />
        <Route path="projects" element={<Projects />} />
        <Route path="about" element={<About />} />
        <Route path="resources" element={<Resources />} />
        <Route path="diagrams" element={<Diagrams />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
