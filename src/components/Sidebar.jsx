import { Grid3X3, Heart, House, Camera, Menu, Plus, Search, Send, SquarePlay } from 'lucide-react'

const menuItems = [
  [House, '홈'],
  [SquarePlay, '릴스'],
  [Send, '메시지'],
  [Search, '검색'],
  [Heart, '알림'],
  [Plus, '만들기'],
]

export default function Sidebar({ activeMenu, onMenuChange }) {
  return (
    <aside className="sidebar fixed inset-y-0 left-0 z-30 flex flex-col border-r border-[#dbdbdb] bg-white py-8">
      <div className="sidebar-logo"><Camera size={30} strokeWidth={2.25} /><span>Instagram</span></div>
      <nav className="mt-[246px] space-y-3 px-3">
        {menuItems.map(([Icon, label]) => (
          <button key={label} onClick={() => onMenuChange(label)} className={`side-button ${activeMenu === label ? 'is-active' : ''}`} aria-label={label}>
            <Icon size={29} strokeWidth={activeMenu === label ? 2.5 : 2.15} />
            <span className="sidebar-label">{label}</span>
          </button>
        ))}
        <button onClick={() => onMenuChange('프로필')} className={`side-button ${activeMenu === '프로필' ? 'is-active' : ''}`} aria-label="프로필">
          <img className="h-[29px] w-[29px] rounded-full object-cover" src="https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=100&q=85" alt="내 프로필" />
          <span className="sidebar-label">프로필</span>
        </button>
      </nav>
      <div className="mt-auto space-y-3 px-3">
        <button className="side-button" aria-label="더 보기"><Menu size={29} /><span className="sidebar-label">더 보기</span></button>
        <button className="side-button" aria-label="Meta AI"><Grid3X3 size={28} /><span className="sidebar-label">Meta AI</span></button>
      </div>
    </aside>
  )
}
