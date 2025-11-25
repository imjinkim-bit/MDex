// src/CreateEventPage.tsx
import React from "react";

type Props = {
  isDark: boolean;
  onToggleDark: () => void;
  onBackToFeed: () => void;
  onCreateEvent: () => void; // 이 라인 추가
};


// 썸네일용 파스텔 그라디언트들
const THEME_GRADIENTS = [
  "from-sky-200 via-emerald-200 to-indigo-200", // 파스텔 라이트 블루-그린
  "from-indigo-200 via-sky-200 to-violet-200", // 파스텔 라이트 보라-블루
  "from-emerald-200 via-teal-200 to-cyan-200", // 파스텔 라이트 청록-민트
  "from-rose-200 via-orange-200 to-amber-200", // 파스텔 라이트 로즈-오렌지
  "from-pink-100 via-yellow-200 to-purple-300", // 파스텔 핑크-노랑-보라
  "from-blue-200 via-green-200 to-yellow-300", // 파스텔 블루-그린-노랑
  "from-red-100 via-orange-200 to-yellow-100", // 파스텔 레드-오렌지-옅은 노랑
  "from-teal-100 via-purple-200 to-pink-300", // 파스텔 청록-보라-핑크
  "from-indigo-200 via-rose-100 to-cyan-200", // 파스텔 인디고-로즈-시안
  "from-lime-200 via-teal-300 to-purple-400", // 파스텔 라임-청록-보라
  "from-orange-200 via-pink-200 to-blue-300", // 파스텔 오렌지-핑크-블루
  "from-yellow-200 via-red-300 to-pink-200", // 파스텔 노랑-빨강-핑크
  "from-amber-200 via-lime-200 to-teal-300", // 파스텔 갈색-라임-청록
];

// 페이지 전체 배경 그라디언트 (라이트 / 다크)
const PAGE_GRADIENTS = [
  {
    light: "from-sky-50 via-emerald-50 to-indigo-50", // 파스텔 라이트 블루-그린
    dark: "from-[#1a2930] via-[#2c3d47] to-[#3e5669]", // 다크 파스텔 블루-그린
  },
  {
    light: "from-indigo-50 via-sky-50 to-violet-50", // 파스텔 라이트 보라-블루
    dark: "from-[#2e2e42] via-[#4c4f6b] to-[#6a6f93]", // 다크 파스텔 보라
  },
  {
    light: "from-emerald-50 via-teal-50 to-cyan-50", // 파스텔 라이트 청록-민트
    dark: "from-[#0e1a24] via-[#12303b] to-[#1f3f4f]", // 다크 파스텔 청록
  },
  {
    light: "from-rose-50 via-orange-50 to-amber-50", // 파스텔 라이트 로즈-오렌지
    dark: "from-[#241a1f] via-[#2d2026] to-[#3b2a30]", // 다크 파스텔 로즈
  },
  {
    light: "from-pink-50 via-yellow-100 to-purple-200", // 파스텔 핑크-노랑-보라
    dark: "from-[#5e0f20] via-[#9f3b50] to-[#bb5c8c]", // 다크 파스텔 핑크-노랑-보라
  },
  {
    light: "from-blue-50 via-green-100 to-yellow-150", // 파스텔 블루-그린-노랑
    dark: "from-[#1e3b4f] via-[#2d5b61] to-[#63796a]", // 다크 파스텔 블루-그린-노랑
  },
  {
    light: "from-red-50 via-orange-100 to-yellow-100", // 파스텔 레드-오렌지-옅은 노랑
    dark: "from-[#501f1d] via-[#9e4f3b] to-[#b89e4d]", // 다크 파스텔 레드-오렌지-옅은 노랑
  },
  {
    light: "from-teal-50 via-purple-150 to-pink-200", // 파스텔 청록-보라-핑크
    dark: "from-[#1d3b3f] via-[#6b4575] to-[#bb7d9c]", // 다크 파스텔 청록-보라-핑크
  },
  {
    light: "from-indigo-50 via-rose-100 to-cyan-200", // 파스텔 인디고-로즈-시안
    dark: "from-[#3a2b45] via-[#64498b] to-[#83a3c4]", // 다크 파스텔 인디고-로즈-시안
  },
  {
    light: "from-lime-50 via-teal-100 to-purple-300", // 파스텔 라임-청록-보라
    dark: "from-[#3e2e1f] via-[#54755a] to-[#8f5770]", // 다크 파스텔 라임-청록-보라
  },
  {
    light: "from-orange-50 via-pink-100 to-blue-200", // 파스텔 오렌지-핑크-블루
    dark: "from-[#4a2a3f] via-[#7b5276] to-[#95b5d7]", // 다크 파스텔 오렌지-핑크-블루
  },
  {
    light: "from-yellow-50 via-red-100 to-pink-200", // 파스텔 노랑-빨강-핑크
    dark: "from-[#53322e] via-[#8b4a5a] to-[#b96b7d]", // 다크 파스텔 노랑-빨강-핑크
  },
  {
    light: "from-amber-50 via-lime-100 to-teal-200", // 파스텔 갈색-라임-청록
    dark: "from-[#4b3f21] via-[#7a5e41] to-[#a7c1c7]", // 다크 파스텔 갈색-라임-청록
  },
];





// 카테고리 / freebies 옵션
const CATEGORY_OPTIONS = [
  "Social",
  "Career / recruiting",
  "Academic",
  "Culture",
  "Sports / wellness",
  "Music / nightlife",
];

const FREEBIE_OPTIONS = [
  "Free snacks",
  "Free meal",
  "Free merch",
  "Gift cards / prizes",
];

// 공통 필드 아이콘 래퍼
function FieldIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="mr-2 inline-flex items-center text-[13px] text-slate-400 dark:text-slate-400">
      {children}
    </span>
  );
}

// 다크/라이트 토글용 아이콘
function ModeIcon({ isDark }: { isDark: boolean }) {
  return (
    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-slate-100 text-[10px] text-slate-600 dark:bg-slate-700 dark:text-slate-100">
      {isDark ? "☼" : "☾"}
    </span>
  );
}

// ===== 미니멀 라인 아이콘들 (전부 보라색 통일) =====
const iconBase =
  "h-5 w-5 text-indigo-300 dark:text-indigo-200"; // 크기 + 컬러 공통

function IconGlobe() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="8" />
      <line x1="3.5" y1="12" x2="20.5" y2="12" />
      <path d="M12 4c2 2.3 3 4.7 3 8s-1 5.7-3 8" />
      <path d="M12 4c-2 2.3-3 4.7-3 8s1 5.7 3 8" />
    </svg>
  );
}

function IconShuffle() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 3 21 3 21 8" />
      <line x1="4" y1="20" x2="21" y2="3" />
      <polyline points="21 16 21 21 16 21" />
      <line x1="4" y1="4" x2="9" y2="9" />
    </svg>
  );
}

function IconUpload() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 16V6" />
      <polyline points="8 10 12 6 16 10" />
      <rect x="5" y="16" width="14" height="3" rx="1.2" />
    </svg>
  );
}

function IconOrg() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="5" y="8" width="14" height="11" rx="1.5" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      <path d="M10 12h1" />
      <path d="M13 12h1" />
      <path d="M16 12h1" />
      <path d="M10 15h1" />
      <path d="M13 15h1" />
      <path d="M16 15h1" />
    </svg>
  );
}

function IconLink() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 15l-1.5 1.5a3 3 0 0 1-4.2 0 3 3 0 0 1 0-4.2L6 9.6" />
      <path d="M15 9l1.5-1.5a3 3 0 0 1 4.2 0 3 3 0 0 1 0 4.2L18 14.4" />
      <path d="M8 12h3" />
      <path d="M13 12h3" />
    </svg>
  );
}

function IconLocation() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20s-5-4.4-5-9a5 5 0 0 1 10 0c0 4.6-5 9-5 9z" />
      <circle cx="12" cy="11" r="1.8" />
    </svg>
  );
}

function IconTag() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10.5V5a1 1 0 0 1 1-1h5.5L20 13.5 13.5 20 4 10.5z" />
      <circle cx="8.2" cy="7.2" r="0.9" />
    </svg>
  );
}

function IconFreebie() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="9" width="16" height="10" rx="1.5" />
      <path d="M4 12h16" />
      <path d="M12 9v10" />
      <path d="M8.5 6.5A1.8 1.8 0 0 1 12 5.2C12 7 10.8 8.3 9 8.3H7.2A1.7 1.7 0 0 1 8.5 6.5z" />
      <path d="M15.5 6.5A1.8 1.8 0 0 0 12 5.2c0 1.8 1.2 3.1 3 3.1h1.8A1.7 1.7 0 0 0 15.5 6.5z" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M9 3v4" />
      <path d="M15 3v4" />
      <path d="M4 10h16" />
      <rect x="8" y="13" width="2.5" height="2.5" rx="0.5" />
      <rect x="13.5" y="13" width="2.5" height="2.5" rx="0.5" />
    </svg>
  );
}

function IconCapacity() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="9" r="2.4" />
      <path d="M4.5 17.5a4.8 4.8 0 0 1 9 0" />
      <circle cx="17" cy="10" r="2.1" />
      <path d="M14.5 17.5a3.8 3.8 0 0 1 5.5 0" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg
      className={iconBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M9 12.5l2 2 4-4" />
    </svg>
  );
}

// ===== 메인 컴포넌트 =====
function CreateEventPage({ isDark, onToggleDark, onBackToFeed, onCreateEvent }: Props) {
  const [themeIndex, setThemeIndex] = React.useState(1);
  const [thumbnailPreview, setThumbnailPreview] =
    React.useState<string | null>(null);

  // 위치 관련 상태
  const [locationEditing, setLocationEditing] = React.useState(false);
  const [locationValue, setLocationValue] = React.useState("");
  const [roomDetail, setRoomDetail] = React.useState("");
  const [isVirtual, setIsVirtual] = React.useState(false);
  const [requireRsvp, setRequireRsvp] = React.useState(false);
  const [hasCapacityLimit, setHasCapacityLimit] = React.useState(false);
  const [capacity, setCapacity] = React.useState("");

  const [orgName, setOrgName] = React.useState("");
  const [orgLink, setOrgLink] = React.useState("");
  const [rsvpLink, setRsvpLink] = React.useState("");

  const [orgEditing, setOrgEditing] = React.useState(false);
  const [webEditing, setWebEditing] = React.useState(false);
  const [categoryEditing, setCategoryEditing] = React.useState(false);
  const [freebiesEditing, setFreebiesEditing] = React.useState(false);

  const [selectedCategories, setSelectedCategories] = React.useState<string[]>(
    []
  );
  const [selectedFreebies, setSelectedFreebies] = React.useState<string[]>([]);

  const handleThumbnailChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setThumbnailPreview(url);
  };

  const handleShuffleTheme = () => {
    setThemeIndex((prev) => (prev + 1) % THEME_GRADIENTS.length);
  };

  const toggleFromList = (
    value: string,
    list: string[],
    setter: (next: string[]) => void
  ) => {
    if (list.includes(value)) {
      setter(list.filter((v) => v !== value));
    } else {
      setter([...list, value]);
    }
  };

  const currentGradient = THEME_GRADIENTS[themeIndex];
  const pageGradientConfig = PAGE_GRADIENTS[themeIndex];
  const pageGradient = isDark
    ? pageGradientConfig.dark
    : pageGradientConfig.light;

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${pageGradient} text-slate-900 dark:text-slate-50`}
    >
      {/* top nav */}
      <header className="sticky top-0 z-20 border-b border-slate-200/60 bg-white/70 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
  <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
    <div className="flex items-center gap-2">
      {/* Conditionally render logos */}
      <img 
        src={isDark ? '/images/Logo1.png' : '/images/Logo.png'} 
        alt="MDex Logo" 
        className="h-8" // Adjust size as needed 
      />
      <div>
        <p className="text-xs font-semibold">Campus events hub</p>
      </div>
    </div>
    <nav className="ml-auto flex items-center gap-4 text-sm">
      <button
        onClick={onBackToFeed} // FeedPage로 돌아가는 버튼
        className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50"
      >
        Events
      </button>
      <button
        onClick={onCreateEvent} // 클릭 시 CreateEventPage로 이동
        className="font-medium text-slate-900 dark:text-slate-50"
      >
        Create event
      </button>
      <button
        onClick={onToggleDark}
        className="flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md hover:bg-white/90 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
      >
        <ModeIcon isDark={isDark} />
        {isDark ? 'Light mode' : 'Dark mode'}
      </button>
    </nav>
  </div>
</header>


      {/* main */}
      <main className="flex justify-center px-4 pb-16 pt-10">
        <div className="flex w-full max-w-6xl gap-8">
          {/* left: thumbnail + theme */}
          <div className="flex-1">
            {/* 썸네일 */}
            <div
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${currentGradient} shadow-md`}
            >
              {thumbnailPreview ? (
                <img
                  src={thumbnailPreview}
                  alt="Event artwork"
                  className="h-[320px] w-full object-cover"
                />
              ) : (
                <div className="h-[320px] w-full bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.55),transparent_55%)]" />
              )}

              {/* 업로드 버튼 */}
              <label
                htmlFor="thumbnail-upload"
                className="absolute bottom-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-xs font-medium text-slate-600 shadow-sm ring-1 ring-slate-200 hover:bg-white"
              >
                <span className="sr-only">Upload event image</span>
                <IconUpload />
              </label>
              <input
                id="thumbnail-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleThumbnailChange}
              />
            </div>

            {/* Theme 카드 */}
            <div className="mt-4 flex items-center gap-3">
              <div className="flex flex-1 items-center justify-between rounded-2xl border border-white/60 bg-white/40 px-4 py-3 text-xs shadow-md backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/40">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-50">
                    Theme
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-200">
                    Minimal gradient with soft glow
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleShuffleTheme}
                  className="inline-flex items-center gap-1 rounded-full border border-white/70 bg-white/80 px-3 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur-md hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  <IconShuffle />
                  Shuffle
                </button>
              </div>
            </div>
          </div>

          {/* right: form */}
          <div className="flex-[1.4] space-y-4">
            {/* Event name + time block */}
            <div className="space-y-4 rounded-3xl border border-white/60 bg-white/40 p-5 text-xs shadow-md backdrop-blur-md dark:border-slate-600 dark:bg-slate-900/60">
              <input
                className="w-full border-none bg-transparent text-[30px] font-semibold tracking-tight text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-50 font-source-serif"
                placeholder="Event name"
              />

              {/* Organizer pills */}
              <div className="grid gap-3 md:grid-cols-2">
                {/* Organization pill */}
                <div>
                {!orgName && !orgEditing && (
  <button
  type="button"
  onClick={() => setOrgEditing(true)}
  className="flex w-full items-center justify-between rounded-2xl bg-transparent px-3 py-3 text-slate-600 hover:bg-slate-100 dark:bg-transparent dark:text-slate-300 dark:hover:bg-slate-700"
>
  <span className="flex items-center">
    <FieldIcon>
      <IconOrg />
    </FieldIcon>
    <span className="font-medium">
      Organization <span className="text-rose-500">*</span>
    </span>
  </span>
  <span className="text-[11px] text-slate-400">
    Add host name
  </span>
</button>


)}


                  {orgEditing && (
                    <div className="space-y-2 rounded-2xl bg-slate-50/80 px-3 py-3 dark:bg-slate-900/60">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Organization <span className="text-rose-500">*</span>
                      </p>
                      <input
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="e.g. Michigan Blockchain Club"
                      />
                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          className="rounded-full px-3 py-1.5 text-[11px] text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                          onClick={() => {
                            setOrgEditing(false);
                            setOrgName("");
                          }}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="rounded-full bg-[#333537] px-4 py-1.5 text-[11px] font-semibold text-white hover:bg-[#232426] dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-slate-100"
                          onClick={() => setOrgEditing(false)}
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  )}

                  {orgName && !orgEditing && (
                    <button
                      type="button"
                      onClick={() => setOrgEditing(true)}
                      className="flex w-full items-center justify-between rounded-2xl bg-slate-50 px-3 py-3 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800"
                    >
                      <span className="flex items-center gap-2">
                        <FieldIcon>
                          <IconOrg />
                        </FieldIcon>
                        <span className="font-medium text-slate-800 dark:text-slate-50">
                          {orgName}
                        </span>
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-300">
                        Edit
                      </span>
                    </button>
                  )}
                </div>

                {/* Web / Instagram pill */}
                <div>
                  {!orgLink && !webEditing && (
                    <button
                    type="button"
                    onClick={() => setWebEditing(true)}
                    className="flex w-full items-center justify-between rounded-2xl bg-transparent px-3 py-3 text-slate-600 hover:bg-slate-100 dark:bg-transparent dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <span className="flex items-center">
                      <FieldIcon>
                        <IconLink />
                      </FieldIcon>
                      <span className="font-medium">Web / Instagram</span>
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Add link
                    </span>
                  </button>
                  
                  )}

                  {webEditing && (
                    <div className="space-y-2 rounded-2xl bg-slate-50/80 px-3 py-3 dark:bg-slate-900/60">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Web / Instagram
                      </p>
                      <input
                        value={orgLink}
                        onChange={(e) => setOrgLink(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="Org site or Instagram link"
                      />
                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          className="rounded-full px-3 py-1.5 text-[11px] text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                          onClick={() => {
                            setWebEditing(false);
                            setOrgLink("");
                          }}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="rounded-full bg-[#333537] px-4 py-1.5 text-[11px] font-semibold text-white hover:bg-[#232426] dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-slate-100"
                          onClick={() => setWebEditing(false)}
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  )}

                  {orgLink && !webEditing && (
                    <button
                      type="button"
                      onClick={() => setWebEditing(true)}
                      className="flex w-full items-center justify-between rounded-2xl bg-slate-50 px-3 py-3 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800"
                    >
                      <span className="flex items-center gap-2">
                        <FieldIcon>
                          <IconLink />
                        </FieldIcon>
                        <span className="truncate text-slate-800 dark:text-slate-50">
                          {orgLink}
                        </span>
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-300">
                        Edit
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Start / End + Timezone 레이아웃 */}
              <div className="grid gap-3 md:grid-cols-[minmax(0,2.2fr)_minmax(0,1.2fr)]">
                {/* 왼쪽: Start + End 묶음 */}
                <div className="rounded-2xl bg-slate-50/80 px-4 py-3 text-xs shadow-sm dark:bg-slate-900/60">
                  {/* Start */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center">
                      <FieldIcon>
                        <IconCalendar />
                      </FieldIcon>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Start <span className="text-rose-500">*</span>
                      </p>
                    </div>
                    <div className="ml-auto grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-2">
                    <button className="rounded-xl bg-white px-3 py-1 text-[11px] font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-100">
  Mon, Nov 24
</button>
<button className="rounded-xl bg-white px-3 py-1 text-[11px] font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-100">
  10:00 AM
</button>
                    </div>
                  </div>

                  {/* End */}
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex items-center">
                      <FieldIcon>
                        <IconCalendar />
                      </FieldIcon>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      End <span className="text-rose-500">*</span>
                      </p>
                    </div>
                    <div className="ml-auto grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-2">
                      <button className="rounded-xl bg-white px-3 py-1 text-[11px] font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-100">
                        Mon, Nov 24
                      </button>
                      <button className="rounded-xl bg-white px-3 py-1 text-[11px] font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-100">
                        11:00 AM
                      </button>
                    </div>
                  </div>
                </div>

                {/* 오른쪽: Time zone */}
                <div className="flex items-stretch rounded-2xl bg-slate-50/80 px-4 py-3 text-xs shadow-sm dark:bg-slate-900/60">
                  <div className="mr-3 flex items-center">
                    <IconGlobe />
                  </div>
                  <div className="flex-1">
                    <p className="mb-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Time zone <span className="text-rose-500">*</span>
                    </p>
                    <select className="w-full rounded-xl bg-white px-3 py-1 text-[11px] font-medium text-slate-700 shadow-sm focus:outline-none dark:bg-slate-800 dark:text-slate-100">
                      <option>GMT-05:00 Eastern (New York)</option>
                      <option>GMT-06:00 Central</option>
                      <option>GMT-07:00 Mountain</option>
                      <option>GMT-08:00 Pacific</option>
                      <option>GMT-09:00 Alaska</option>
                      <option>GMT-10:00 Hawaii</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* location - Luma 스타일 버튼형 */}
            <div className="space-y-4 rounded-3xl border border-white/60 bg-white/20 p-5 text-xs shadow-md backdrop-blur-md dark:border-slate-600 dark:bg-slate-900/60">

              {/* 아직 장소를 안 넣었을 때: 한 줄짜리 버튼 */}
              {!locationValue && !locationEditing && (
                <button
                type="button"
                onClick={() => setLocationEditing(true)}
                className="flex w-full items-center justify-between rounded-2xl bg-transparent px-3 py-3 text-slate-600 hover:bg-slate-100 dark:bg-transparent dark:text-slate-300 dark:hover:bg-slate-700"
  >
                <span className="flex items-center">
                  <FieldIcon>
                    <IconLocation />
                  </FieldIcon>
                  <span className="font-medium">Add event location <span className="text-rose-500">*</span></span>
                </span>
                <span className="text-[11px] text-slate-400">
                  Campus map, building, or address
                </span>
              </button>              
              )}

              {/* 입력 모드 */}
              {locationEditing && (
  <div className="space-y-3 text-xs">
    <div className="flex items-center justify-between">
      <div className="flex items-center text-slate-500 dark:text-slate-400">
        <FieldIcon>
          <IconLocation />
        </FieldIcon>
        <span className="font-medium">
          Add event location <span className="text-rose-500">*</span>
        </span>
      </div>
                    {/* In person vs Virtual 토글 */}
                    <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-[11px] dark:bg-slate-900">
                      <button
                        type="button"
                        onClick={() => setIsVirtual(false)}
                        className={`rounded-full px-3 py-1 ${
                          !isVirtual
                            ? "bg-white text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-50"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        In-person
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsVirtual(true)}
                        className={`rounded-full px-3 py-1 ${
                          isVirtual
                            ? "bg-white text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-50"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        Virtual
                      </button>
                    </div>
                  </div>

                  {/* 메인 입력칸 */}
                  <div className="space-y-2">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {isVirtual ? "Link to virtual event" : "Location"}
                    </p>
                    <input
                      className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      placeholder={
                        isVirtual
                          ? "Zoom, Google Meet, or other link"
                          : "Campus map, building, or address"
                      }
                      value={locationValue}
                      onChange={(e) => setLocationValue(e.target.value)}
                    />

                    {/* Room / 세부사항 */}
                    {!isVirtual && (
                      <>
                        <p className="mt-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          Room / details
                        </p>
                        <input
                          className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                          placeholder="Room number, floor, or check-in instructions"
                          value={roomDetail}
                          onChange={(e) => setRoomDetail(e.target.value)}
                        />
                      </>
                    )}
                  </div>

                  {/* 액션 버튼 */}
                  <div className="flex justify-end gap-2 pt-1">
                  <button
  type="button"
  onClick={() => {
    setLocationEditing(false);
    setLocationValue("");
    setRoomDetail("");
  }}
  className="rounded-full px-3 py-1.5 text-[11px] text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700 border border-slate-300" // 회색 테두리 추가
>
  Cancel
</button>

<button
  type="button"
  className="rounded-full bg-[#333537] px-4 py-1.5 text-[11px] font-semibold text-white hover:bg-[#232426] dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-slate-100 border border-slate-300" // 회색 테두리 추가
  onClick={() => setLocationEditing(false)}
>
  Save location
</button>

                  </div>
                </div>
              )}

              {/* 값이 저장된 뒤의 축약 카드 */}
              {locationValue && !locationEditing && (
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-3 text-xs dark:bg-slate-900">
                  <div className="flex items-start gap-2">
                    <FieldIcon>
                      <IconLocation />
                    </FieldIcon>
                    <div>
                      <p className="font-medium text-slate-800 dark:text-slate-50">
                        {locationValue}
                      </p>
                      {roomDetail && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-200">
                          {roomDetail}
                        </p>
                      )}
                      <p className="mt-1 text-[11px] text-slate-400">
                        {isVirtual ? "Virtual event" : "In-person"}
                      </p>
                    </div>
                  </div>
                  <button
      type="button"
      onClick={() => setLocationEditing(true)}
      className="text-[11px] text-slate-500 dark:text-slate-300"
    >
      Edit
    </button>

                </div>
              )}
            </div>

            {/* Event tags: category + freebies - pill 스타일 */}
            <div className="space-y-4 rounded-3xl border border-white/60 bg-white/20 p-5 text-xs shadow-md backdrop-blur-md dark:border-slate-600 dark:bg-slate-900/60">

              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Event tags
              </p>

              {/* Event category pill */}
              <div className="mb-3 text-xs">
  {!categoryEditing && selectedCategories.length === 0 && (
    <button
      type="button"
      onClick={() => setCategoryEditing(true)}
      className="flex w-full items-center justify-between rounded-2xl bg-transparent px-3 py-3 text-slate-600 hover:bg-slate-100 dark:bg-transparent dark:text-slate-300 dark:hover:bg-slate-700"
    >
      <span className="flex items-center">
        <FieldIcon>
          <IconTag />
        </FieldIcon>
        <span className="font-medium">
          Event category <span className="text-rose-500">*</span>
        </span>
      </span>
      <span className="text-[11px] text-slate-400">
        Add category
      </span>
    </button>
  )}

  {categoryEditing && (
    <div className="space-y-3 rounded-2xl bg-slate-50/80 px-3 py-3 dark:bg-slate-900/60">
      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
        Event category <span className="text-rose-500">*</span>
      </p>
      <div className="mt-1 flex flex-wrap gap-2">
        {CATEGORY_OPTIONS.map((cat) => {
          const active = selectedCategories.includes(cat);
          return (
            <button
              key={cat}
              type="button"
              onClick={() =>
                toggleFromList(cat, selectedCategories, setSelectedCategories)
              }
              className={`rounded-full border-[1px] border-slate-300 px-3 py-1 text-[11px] ${
                active
                  ? "bg-[#f2ecff] text-[#5b47c7] dark:bg-[#25184f] dark:text-[#e5dbff]"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#5b47c7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#996bff]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={() => {
            setSelectedCategories([]);
            setCategoryEditing(false);
          }}
          className="rounded-full px-3 py-1.5 text-[11px] text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={() => setCategoryEditing(false)}
          className="rounded-full bg-[#333537] px-4 py-1.5 text-[11px] font-semibold text-white hover:bg-[#232426] dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-slate-100"
        >
          Done
        </button>
      </div>
    </div>
  )}

  {!categoryEditing && selectedCategories.length > 0 && (
    <button
      type="button"
      onClick={() => setCategoryEditing(true)}
      className="flex w-full items-center justify-between rounded-2xl bg-slate-50 px-3 py-3 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800"
    >
      <span className="flex items-center gap-2">
        <FieldIcon>
          <IconTag />
        </FieldIcon>
        <span className="truncate text-[#5b47c7] dark:text-[#cbb6ff]">
          {selectedCategories.join(" · ")}
        </span>
      </span>
      <span className="text-[11px] text-slate-500 dark:text-slate-300">
        Edit
      </span>
    </button>
  )}
</div>

{/* Freebies pill */}
<div className="text-xs">
  {!freebiesEditing && selectedFreebies.length === 0 && (
    <button
      type="button"
      onClick={() => setFreebiesEditing(true)}
      className="flex w-full items-center justify-between rounded-2xl bg-transparent px-3 py-3 text-slate-600 hover:bg-slate-100 dark:bg-transparent dark:text-slate-300 dark:hover:bg-slate-700"
    >
      <span className="flex items-center">
        <FieldIcon>
          <IconFreebie />
        </FieldIcon>
        <span className="font-medium">Freebies (students love this!)</span>
      </span>
      <span className="text-[11px] text-slate-400">
        Snacks, merch, prizes
      </span>
    </button>
  )}

  {freebiesEditing && (
    <div className="space-y-3 rounded-2xl bg-slate-50/80 px-3 py-3 dark:bg-slate-900/60">
      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
        Freebies
      </p>
      <div className="mt-1 flex flex-wrap gap-2">
        {FREEBIE_OPTIONS.map((item) => {
          const active = selectedFreebies.includes(item);
          return (
            <button
              key={item}
              type="button"
              onClick={() =>
                toggleFromList(item, selectedFreebies, setSelectedFreebies)
              }
              className={`rounded-full border-[1px] border-slate-300 px-3 py-1 text-[11px] ${
                active
                  ? "bg-[#faedf1] text-[#d85c82] dark:bg-[#4b1531] dark:text-[#ffd1e1]"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#d85c82] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#ff8fb6]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={() => {
            setSelectedFreebies([]);
            setFreebiesEditing(false);
          }}
          className="rounded-full px-3 py-1.5 text-[11px] text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={() => setFreebiesEditing(false)}
          className="rounded-full bg-[#333537] px-4 py-1.5 text-[11px] font-semibold text-white hover:bg-[#232426] dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-slate-100"
        >
          Done
        </button>
      </div>
    </div>
  )}

  {!freebiesEditing && selectedFreebies.length > 0 && (
    <button
      type="button"
      onClick={() => setFreebiesEditing(true)}
      className="mt-2 flex w-full items-center justify-between rounded-2xl bg-slate-50 px-3 py-3 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800"
    >
      <span className="flex items-center gap-2">
        <FieldIcon>
          <IconFreebie />
        </FieldIcon>
        <span className="truncate text-[#d85c82] dark:text-[#ffb4cf]">
          {selectedFreebies.join(" · ")}
        </span>
      </span>
      <span className="text-[11px] text-slate-500 dark:text-slate-300">
        Edit
      </span>
    </button>
  )}
</div>

            </div>

            {/* event options: RSVP + capacity */}
            <div className="space-y-4 rounded-3xl border border-white/60 bg-white/20 p-5 text-xs shadow-md backdrop-blur-md dark:border-slate-600 dark:bg-slate-900/60">

              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Event options
              </p>

              <div className="space-y-3 text-xs">
                {/* Require RSVP */}
                <div className="flex flex-col gap-2 rounded-2xl px-3 py-2 hover:bg-slate-50/80 dark:hover:bg-slate-700/70">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FieldIcon>
                        <IconCheck />
                      </FieldIcon>
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-50">
                          Require RSVP
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-200">
                          Collect names and emails before sharing full details.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRequireRsvp((v) => !v)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full align-middle transition ${
                        requireRsvp
                          ? "bg-slate-700 dark:bg-slate-300"
                          : "bg-slate-200 dark:bg-slate-700"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 rounded-full bg-slate-50 dark:bg-slate-900 shadow transition ${
                          requireRsvp ? "translate-x-4" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>

                  {requireRsvp && (
                    <div className="mt-1 pl-8">
                      <p className="mb-1 text-[11px] text-slate-500 dark:text-slate-400">
                        RSVP form link <span className="text-rose-500">*</span>
                      </p>
                      <input
                        value={rsvpLink}
                        onChange={(e) => setRsvpLink(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="Google Form, Typeform, or org website"
                      />
                      <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                        Required when RSVP is on.
                      </p>
                    </div>
                  )}
                </div>

                {/* Capacity */}
                <div className="flex flex-col gap-2 rounded-2xl px-3 py-2 hover:bg-slate-50/80 dark:hover:bg-slate-700/70">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FieldIcon>
                        <IconCapacity />
                      </FieldIcon>
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-50">
                          Capacity
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-200">
                          Auto-close when signups reach your limit.
                        </p>
                      </div>
                    </div>
                    <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-[11px] dark:bg-slate-900">
                      <button
                        type="button"
                        onClick={() => setHasCapacityLimit(false)}
                        className={`rounded-full px-2 py-0.5 ${
                          !hasCapacityLimit
                            ? "bg-white text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-50"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        Unlimited
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasCapacityLimit(true)}
                        className={`ml-1 rounded-full px-2 py-0.5 ${
                          hasCapacityLimit
                            ? "bg-white text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-50"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        Set limit
                      </button>
                    </div>
                  </div>

                  {hasCapacityLimit && (
  <div className="mt-1 pl-8">
    <p className="mb-1 text-[11px] text-slate-500 dark:text-slate-400">
      Max attendees <span className="text-rose-500">*</span>
    </p>
    <input
      type="number"
      min={1}
      value={capacity}
      onChange={(e) => setCapacity(e.target.value)}
      className="w-40 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-50"
      placeholder="e.g. 50"
    />
  </div>
)}

                </div>
              </div>
            </div>

            {/* bottom buttons: back / save draft / create */}
            <div className="pt-2 flex items-center justify-between gap-3">
            <button
  onClick={onBackToFeed} // This returns the user to the FeedPage
  className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50"
>
  ← Back to feed
</button>

              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-3xl border border-white/70 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md hover:bg-white dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  Save draft
                </button>
                <button
                  type="button"
                  className="rounded-3xl bg-[#333537] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#232426] dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-slate-100"
                >
                  Create event
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CreateEventPage;
