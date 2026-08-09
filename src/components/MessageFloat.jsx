import { Send } from 'lucide-react'

export default function MessageFloat() {
  return <button className="fixed bottom-[39px] right-[55px] flex min-w-[300px] cursor-pointer items-center gap-[11px] rounded-[40px] bg-white px-[23px] py-[17px] text-left shadow-[0_5px_22px_rgb(0_0_0_/_14%)] max-[680px]:hidden"><Send size={24} /><b>메시지</b><span className="ml-auto grid h-[25px] w-[25px] place-items-center rounded-full bg-linear-to-br from-[#fd72d1] to-[#756cff] text-white">✦</span></button>
}
