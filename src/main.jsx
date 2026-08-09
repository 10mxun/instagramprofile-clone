import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import Sidebar from './components/Sidebar'
import ProfileHeader from './components/ProfileHeader'
import Highlights from './components/Highlights'
import Posts from './components/Posts'
import Footer from './components/Footer'
import MessageFloat from './components/MessageFloat'
import './styles.css'

function App() {
  const [activeMenu, setActiveMenu] = useState('프로필')
  const [activeTab, setActiveTab] = useState('grid')

  return (
    <div className="min-h-screen bg-white text-[#0f1419]">
      <Sidebar activeMenu={activeMenu} onMenuChange={setActiveMenu} />
      <main className="min-h-screen">
        <div className="profile-page">
          <ProfileHeader />
          <Highlights />
          <Posts activeTab={activeTab} onTabChange={setActiveTab} />
          <Footer />
        </div>
      </main>
      <MessageFloat />
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
