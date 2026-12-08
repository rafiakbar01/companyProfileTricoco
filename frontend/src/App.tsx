import { Navigate, Route, Routes } from 'react-router-dom'
import Account from './admin/Account'
import AdminLayout from './admin/AdminLayout'
import Dashboard from './admin/Dashboard'
import Inquiries from './admin/Inquiries'
import Login from './admin/Login'
import ResourceForm from './admin/ResourceForm'
import ResourceList from './admin/ResourceList'
import SettingsPage from './admin/SettingsPage'
import { NotFound } from './components/ui'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogDetail from './pages/BlogDetail'
import Capacity from './pages/Capacity'
import Contact from './pages/Contact'
import Export from './pages/Export'
import Gallery from './pages/Gallery'
import Home from './pages/Home'
import Moq from './pages/Moq'
import Packaging from './pages/Packaging'
import ProductDetail from './pages/ProductDetail'
import Products from './pages/Products'
import PublicLayout from './pages/PublicLayout'
import Specifications from './pages/Specifications'

const defaultLang = () => 'en'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${defaultLang()}`} replace />} />

      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="settings/:key" element={<SettingsPage />} />
        <Route path="inquiries" element={<Inquiries />} />
        <Route path="account" element={<Account />} />
        <Route path=":resource" element={<ResourceList />} />
        <Route path=":resource/new" element={<ResourceForm />} />
        <Route path=":resource/:id" element={<ResourceForm />} />
      </Route>

      <Route path="/:lang" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        <Route path="specifications" element={<Specifications />} />
        <Route path="capacity" element={<Capacity />} />
        <Route path="packaging" element={<Packaging />} />
        <Route path="moq" element={<Moq />} />
        <Route path="export" element={<Export />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogDetail />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
