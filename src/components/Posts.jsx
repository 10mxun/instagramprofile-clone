import { Bookmark, Copy, Grid3X3, Heart, MessageCircle, Repeat2, UserRound } from 'lucide-react'

const posts = [
  { src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=90', likes: 11, comments: 3 },
  { src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=90', likes: 19, comments: 4 },
]

export default function Posts({ activeTab, onTabChange }) {
  const tabs = [
    ['grid', Grid3X3, '게시물'], ['saved', Bookmark, '저장됨'],
    ['reposts', Repeat2, '재게시물'], ['tagged', UserRound, '태그됨'],
  ]

  return (
    <section className="posts-section">
      <div className="tabbar">
        {tabs.map(([id, Icon, label]) => (
          <button key={id} onClick={() => onTabChange(id)} className={activeTab === id ? 'selected' : ''} aria-label={label}>
            <Icon size={id === 'grid' ? 27 : 28} fill={id === 'grid' && activeTab === id ? 'currentColor' : 'none'} />
          </button>
        ))}
      </div>
      <div className="post-grid">
        {posts.map(({ src, likes, comments }, index) => (
          <article key={src} className="post-card group">
            <img src={src} alt={`게시물 ${index + 1}`} />
            <Copy className="multiple-post-icon" size={22} fill="white" />
            <div className="post-hover">
              <span><Heart size={28} fill="white" />{likes}</span>
              <span><MessageCircle size={29} fill="white" />{comments}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
