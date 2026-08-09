import { Settings } from 'lucide-react'
import profileImage from './images/스크린샷 2026-08-09 195042.png'

export default function ProfileHeader() {
  return (
    <header className="mx-auto grid w-[820px] grid-cols-[178px_1fr] gap-x-[37px] gap-y-[30px] pb-[38px] max-[680px]:w-full max-[680px]:grid-cols-[82px_1fr] max-[680px]:gap-4">
      <div className="relative h-[178px] max-[680px]:h-[82px]"><span className="absolute -top-[39px] left-[47px] z-10 rounded-[18px] bg-white px-3 py-3.5 text-xs text-[#949494] shadow-[0_7px_24px_rgb(0_0_0_/_12%)] after:absolute after:-bottom-[7px] after:left-6 after:h-[13px] after:w-[13px] after:rotate-45 after:bg-white max-[680px]:hidden">메모...</span><img className="h-[178px] w-[178px] rounded-full object-cover max-[680px]:h-[82px] max-[680px]:w-[82px]" src={profileImage} alt="프로필 사진" /></div>
      <div className="pt-px"><div className="flex items-center gap-2.5"><h1 className="text-[26px] font-bold tracking-[-1px]">10.mxun._</h1><button className="cursor-pointer bg-transparent p-0.5" aria-label="설정"><Settings size={24} strokeWidth={2.5} /></button></div><p className="mb-0 mt-[7px] text-[15px] font-semibold">민준</p><div className="flex gap-[22px] pt-[17px] text-[15px]"><span>게시물 <b className="font-semibold">2</b></span><span>팔로워 <b className="font-semibold">196</b></span><span>팔로우 <b className="font-semibold">165</b></span></div><div className="pt-6 text-[15px] leading-[1.42]"><p className="m-0">GSM 10</p><p className="m-0 font-semibold">◎ 10.mxun._</p></div></div>
      <div className="col-span-2 grid grid-cols-2 gap-2.5"><button className="h-[54px] cursor-pointer rounded-2xl bg-[#eef0f2] text-base font-bold hover:bg-[#e2e5e8] max-[680px]:h-10 max-[680px]:rounded-lg max-[680px]:text-[13px]">프로필 편집</button><button className="h-[54px] cursor-pointer rounded-2xl bg-[#eef0f2] text-base font-bold hover:bg-[#e2e5e8] max-[680px]:h-10 max-[680px]:rounded-lg max-[680px]:text-[13px]">보관함 보기</button></div>
    </header>
  )
}
