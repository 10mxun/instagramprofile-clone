import { CirclePlus } from 'lucide-react'

export default function Highlights() {
  return <section className="mx-auto flex h-[184px] w-[832px] items-start pt-[7px] max-[680px]:w-full"><button className="flex w-[138px] cursor-pointer flex-col items-center gap-[7px] bg-transparent text-[15px] font-semibold"><span className="grid h-[102px] w-[102px] place-items-center rounded-full border-4 border-[#dfe2e6] text-[#b9b9b9]"><CirclePlus size={63} strokeWidth={1.25} /></span><span>New</span></button></section>
}
