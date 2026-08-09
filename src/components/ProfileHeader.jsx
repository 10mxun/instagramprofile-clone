import { Settings } from "lucide-react";
import profileimage from "../components/images/스크린샷 2026-08-09 195042.png";

export default function ProfileHeader() {
  return (
    <header className="profile-header">
      <div className="profile-photo-wrap">
        <span className="profile-note">메모...</span>
        <img className="profile-image" src={profileimage} alt="프로필 사진" />
      </div>
      <div className="profile-info">
        <div className="flex items-center gap-2.5">
          <h1 className="text-[26px] font-bold tracking-[-1px]">10.mxun._</h1>
          <button className="more-button" aria-label="설정">
            <Settings size={24} strokeWidth={2.5} />
          </button>
        </div>
        <p className="profile-name">민준</p>
        <div className="profile-counts">
          <span>
            게시물 <b>2</b>
          </span>
          <span>
            팔로워 <b>196</b>
          </span>
          <span>
            팔로우 <b>165</b>
          </span>
        </div>
        <div className="profile-bio">
          <p>GSM 10</p>
          <p className="font-semibold">◎ 10.mxun._</p>
        </div>
      </div>
      <div className="profile-actions">
        <button className="profile-action">프로필 편집</button>
        <button className="profile-action">보관함 보기</button>
      </div>
    </header>
  );
}
