import { Grid3X3, Heart, House, Camera, Menu, Plus, Search, Send, SquarePlay } from 'lucide-react'

const menuItems = [[House, '홈'], [SquarePlay, '릴스'], [Send, '메시지'], [Search, '검색'], [Heart, '알림'], [Plus, '만들기']]
const labelClass = '-translate-x-2 whitespace-nowrap opacity-0 transition duration-200 group-hover/sidebar:translate-x-0 group-hover/sidebar:opacity-100'
const buttonClass = 'flex h-12 min-w-[220px] items-center gap-[18px] rounded-[10px] bg-transparent pl-[11px] text-left hover:bg-[#f6f6f6]'

export default function Sidebar({ activeMenu, onMenuChange }) {
  return (
    <aside className="group/sidebar fixed inset-y-0 left-0 z-30 flex w-[76px] flex-col overflow-hidden border-r border-[#dbdbdb] bg-white py-8 transition-[width,box-shadow] duration-300 ease-out hover:w-[244px] hover:shadow-[4px_0_18px_rgb(0_0_0_/_4%)] max-[680px]:hidden">
      <div className="flex min-w-[220px] items-center gap-3.5 pl-[23px] font-[cursive] text-[25px] font-semibold"><Camera size={30} strokeWidth={2.25} /><span className={labelClass}>Instagram</span></div>
      <nav className="mt-[246px] space-y-3 px-3">
        {menuItems.map(([Icon, label]) => <button key={label} onClick={() => onMenuChange(label)} className={`${buttonClass} ${activeMenu === label ? 'font-bold' : ''}`} aria-label={label}><Icon size={29} strokeWidth={activeMenu === label ? 2.5 : 2.15} /><span className={labelClass}>{label}</span></button>)}
        <button onClick={() => onMenuChange('프로필')} className={`${buttonClass} ${activeMenu === '프로필' ? 'font-bold' : ''}`} aria-label="프로필"><img className="h-[29px] w-[29px] rounded-full object-cover" src="https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=100&q=85" alt="내 프로필" /><span className={labelClass}>프로필</span></button>
      </nav>
      <div className="mt-auto space-y-3 px-3">
        <button className={buttonClass} aria-label="더 보기"><Menu size={29} /><span className={labelClass}>더 보기</span></button>
        <button className={buttonClass} aria-label="Meta AI"><Grid3X3 size={28} /><span className={labelClass}>Meta AI</span></button>
      </div>
    </aside>
  )
}
