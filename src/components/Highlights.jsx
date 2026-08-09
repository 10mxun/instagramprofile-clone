import { CirclePlus } from 'lucide-react'

export default function Highlights() {
  return (
    <section className="highlights">
      <button className="highlight">
        <span className="new-circle"><CirclePlus size={63} strokeWidth={1.25} /></span>
        <span>New</span>
      </button>
    </section>
  )
}
