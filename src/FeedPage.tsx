// src/FeedPage.tsx
import React, { useState } from 'react';
import './FeedPage.css';



// Event 타입 정의
type EventCategory =
  | 'all'
  | 'today'
  | 'this-week'
  | 'free-food'
  | 'music'
  | 'career'
  | 'wellness'
  | 'cultural'
  | 'deals';

type Event = {
  id: number;
  title: string;
  department: string;
  dayGroup: string;
  weekday: string;
  timeLine: string;
  location: string;
  status: string;
  category: EventCategory[];
  gradient: string;
  badge?: string;
  isSaved?: boolean; // 각 카드의 별표 상태 추가
};

const events: Event[] = [
  {
    id: 1,
    title: 'War Stories from the AI Frontlines',
    department: 'UMSI',
    dayGroup: 'Today',
    weekday: 'Friday',
    timeLine: 'Nov 21 • 5:30 PM',
    location: 'GGBL L2520',
    status: '',
    category: ['all', 'today', 'career'],
    gradient: 'from-sky-200 via-emerald-200 to-indigo-200',
    badge: 'LIVE',
    isSaved: false,
  },
  {
    id: 2,
    title: 'Hot Trot Fundraiser 2023',
    department: 'Student Life Program',
    dayGroup: 'Tomorrow',
    weekday: 'Saturday',
    timeLine: 'Nov 22 • 8:00 AM',
    location: 'The Diag',
    status: '',
    category: ['all', 'this-week', 'wellness'],
    gradient: 'from-orange-200 via-pink-200 to-blue-300',
    badge: 'Trending #1',
    isSaved: false,
  },
  {
    id: 3,
    title: 'Creative Writing Walk: Pen & Nature',
    department: 'Sweetland Center for Writing',
    dayGroup: 'Nov 23',
    weekday: 'Sunday',
    timeLine: 'Nov 23 • 1:00 PM',
    location: 'Mason Hall',
    status: '',
    category: ['all', 'this-week', 'cultural'],
    gradient: 'from-indigo-200 via-sky-200 to-violet-200',
    isSaved: false,
  },
  {
    id: 4,
    title: 'AI Engineering Meetup: AIE CODE++',
    department: 'UM IT Department',
    dayGroup: 'Nov 25',
    weekday: 'Tuesday',
    timeLine: 'Nov 25 • 5:30 PM',
    location: 'Rackham Auditorium',
    status: '',
    category: ['all', 'this-week', 'career'],
    gradient: 'from-rose-200 via-orange-200 to-amber-200',
    isSaved: false,
  },
  {
    id: 5,
    title: 'NYPD & Thanksgiving Exclusive Deals',
    department: 'NYPD',
    dayGroup: 'Nov 27',
    weekday: 'Thursday',
    timeLine: 'Nov 27 • 11:00 AM',
    location: 'NYPD Pizza Shop',
    status: '81+ saved', // Changed to reflect the number of saves
    category: ['all', 'this-week', 'deals'], // Updated category to 'deals'
    gradient: 'from-amber-200 via-lime-200 to-teal-300',
    badge: 'Trending 3',
    isSaved: false,
  },
  {
    id: 6,
    title: 'AI 2026 Conference at Chase Center',
    department: 'Ross School of Business',
    dayGroup: 'Dec 1',
    weekday: 'Monday',
    timeLine: 'Dec 1 • 5:30 PM',
    location: 'Power Center',
    status: '',
    category: ['all', 'this-week', 'career'],
    gradient: 'from-sky-200 via-emerald-200 to-indigo-200',
    isSaved: false,
  },
];

const filters: { id: EventCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'today', label: 'Today' },
  { id: 'this-week', label: 'This week' },
  { id: 'free-food', label: 'Free food' },
  { id: 'music', label: 'Music & nightlife' },
  { id: 'career', label: 'Career' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'cultural', label: 'Cultural' },
  { id: 'deals', label: 'Restaurant deals' },
];

const campuses = [
  'All campuses',
  'University of Michigan',
  'UC Berkeley',
  'UChicago',
  'NYU',
  'Columbia University',
  'Harvard',
  'MIT',
  'UW Madison',
];

type ViewMode = 'grid' | 'list';

// Register 버튼 남길 이벤트
const eventsWithRegister = new Set([1, 2, 4]);

type FeedPageProps = {
  isDark: boolean;
  onToggleDark: () => void;
  onCreateEvent: () => void; // This line should match your expected prop type
  onBackToFeed: () => void;
};

function TrendingOrgs() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 dark:bg-slate-800 dark:border-slate-700">
      <h3 className="font-bold text-gray-500 text-sm dark:text-slate-300">
        TRENDING ORGS THIS MONTH
      </h3>
      <div className="space-y-3 mt-4">
        {/* 첫 번째 이벤트 */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors dark:bg-slate-700 dark:hover:bg-slate-600">
          <div className="flex-1">
            <div className="font-semibold text-gray-900 text-sm dark:text-white">
              LSA Newnan
            </div>
            <div className="text-xs text-gray-500 dark:text-slate-400">
              8 events
            </div>
          </div>
          <button className="text-xs text-[#6366f1] font-semibold hover:text-[#6366f1] dark:text-[#6366f1] dark:hover:text-[#6366f1]">
            Follow
          </button>
        </div>

        {/* 두 번째 이벤트 */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors dark:bg-slate-700 dark:hover:bg-slate-600">
          <div className="flex-1">
            <div className="font-semibold text-gray-900 text-sm dark:text-white">
              Ross School of Business
            </div>
            <div className="text-xs text-gray-500 dark:text-slate-400">
              6 events
            </div>
          </div>
          <button className="text-xs text-[#6366f1] font-semibold hover:text-[#6366f1] dark:text-[#6366f1] dark:hover:text-[#6366f1]">
            Follow
          </button>
        </div>

        {/* 세 번째 이벤트 */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors dark:bg-slate-700 dark:hover:bg-slate-600">
          <div className="flex-1">
            <div className="font-semibold text-gray-900 text-sm dark:text-white">
              WISE
            </div>
            <div className="text-xs text-gray-500 dark:text-slate-400">
              3 events
            </div>
          </div>
          <button className="text-xs text-[#6366f1] font-semibold hover:text-[#6366f1] dark:text-[#6366f1] dark:hover:text-[#6366f1]">
            Follow
          </button>
        </div>
      </div>
    </div>
  );
}

function TonightsPlans() {
  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 shadow-lg text-white dark:bg-gradient-to-br dark:from-indigo-700 dark:to-purple-900">
      {' '}
      {/* Darker purple background in dark mode */}
      <h3 className="font-bold text-sm mb-2">🌙 Tonight's plans?</h3>
      <p className="text-xs text-indigo-100 mb-4">Share what you're up to!</p>
      {/* Plan 1 */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 mb-3 dark:bg-white/5 dark:border-white/30">
        <p className="text-xs mb-2">
          Study sesh at UGLi then hitting up the coffee chat! ☕📚
        </p>
        <div className="flex items-center gap-2">
          <button className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors">
            +1 (7)
          </button>
        </div>
      </div>
      {/* Plan 2 */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 mb-3 dark:bg-white/5 dark:border-white/30">
        <p className="text-xs mb-2">
          Running 5 miles in the morning! Anyone interested? 🏃
        </p>
        <div className="flex items-center gap-2">
          <button className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors">
            +1 (5)
          </button>
        </div>
      </div>
      {/* Plan 3 */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 mb-3 dark:bg-white/5 dark:border-white/30">
        <p className="text-xs mb-2">
          Catch up on Netflix at home. Anyone watching "Stranger Things"? 🍿
        </p>
        <div className="flex items-center gap-2">
          <button className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors">
            +1 (2)
          </button>
        </div>
      </div>
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 dark:bg-white/5 dark:border-white/30">
      <textarea
  placeholder="What are you doing tonight?"
  className="w-full bg-transparent border-none outline-none text-white placeholder-indigo-200 resize-none text-xs mb-2"
  rows={2}  // '2'를 숫자로 변경
></textarea>
        <button className="w-full py-2 bg-white text-indigo-600 hover:bg-indigo-50 rounded-lg text-xs font-semibold transition-colors">
          Share your plans
        </button>
      </div>
    </div>
  );
}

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
      {isDark ? '☼' : '☾'}
    </span>
  );
}

// ===== 미니멀 라인 아이콘들 (전부 보라색 통일) =====
const iconBase = "h-6 w-6 text-indigo-300 dark:text-indigo-200"; 
 // Ensure icons are contained properly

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

// IconSearch 컴포넌트에서 isDark에 타입 지정
function IconSearch({ isDark }: { isDark: boolean }) {
  return (
    <svg
      className={`h-5 w-5 ${isDark ? 'text-indigo-300' : 'text-gray-100'}`} // Adjust color based on isDark prop
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="16.5" y1="16.5" x2="22" y2="22" />
    </svg>
  );
}


function ParentComponent() {
  const [isDark, setIsDark] = useState<boolean>(false); // 타입 명시

  return (
    <div>
      <IconSearch isDark={isDark} />
    </div>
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

function FeedPage({
  isDark,
  onToggleDark,
  onCreateEvent,
  onBackToFeed,
}: FeedPageProps) {
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [eventsData, setEventsData] = useState<Event[]>(events); // 상태 관리

  const handleSaveToggle = (id: number) => {
    setEventsData((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id
          ? { ...event, isSaved: !event.isSaved } // 클릭한 이벤트의 isSaved 상태만 변경
          : event
      )
    );
  };

  const [activeFilter, setActiveFilter] = React.useState<EventCategory>('all');
  const [search, setSearch] = React.useState('');
  const [selectedCampus, setSelectedCampus] = React.useState('All campuses');
  const [viewMode, setViewMode] = React.useState<ViewMode>('list');

// 필터링 로직에서 오늘 날짜를 비교할 수 있도록 수정
const today = new Date(); // 현재 날짜 객체
const todayString = today.toLocaleDateString(); // 오늘 날짜를 'MM/DD/YYYY' 형식으로 변환

const filteredEvents = eventsData.filter((event) => {
  const matchesFilter =
    (activeFilter === 'all' || event.category.includes(activeFilter)) &&
    // 'today' 필터링: 현재 날짜와 'dayGroup'을 비교
    (activeFilter !== 'today' || event.dayGroup === todayString);

  const query = search.trim().toLowerCase();
  const matchesSearch =
    query.length === 0 ||
    event.title.toLowerCase().includes(query) ||
    event.location.toLowerCase().includes(query) ||
    event.department.toLowerCase().includes(query);

  return matchesFilter && matchesSearch;
});

  
  const groupedEvents = React.useMemo(() => {
    const groups: {
      key: string;
      dayGroup: string;
      weekday: string;
      items: Event[];
    }[] = [];
    filteredEvents.forEach((event) => {
      const last = groups[groups.length - 1];
      if (!last || last.dayGroup !== event.dayGroup) {
        groups.push({
          key: `${event.dayGroup}-${event.weekday}`,
          dayGroup: event.dayGroup,
          weekday: event.weekday,
          items: [event],
        });
      } else {
        last.items.push(event);
      }
    });
    return groups;
  }, [filteredEvents]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-800 dark:text-slate-50">
      {/* NAV */}
      <header className="sticky top-0 z-20 border-b border-slate-200/60 bg-white/70 backdrop-blur-md dark:border-slate-600 dark:bg-slate-900/90">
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



      {/* MAIN */}
      <main className="flex justify-center px-4 pb-16 pt-8">
        <div className="w-full max-w-6xl space-y-10">
          {/* HERO */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-300 via-emerald-200 to-indigo-400 text-white shadow-lg dark:bg-gradient-to-r dark:from-sky-600 dark:via-emerald-500 dark:to-indigo-500">
            <div
              className={`absolute inset-0 ${
                isDark ? 'bg-black/20' : ''
              } bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.25),transparent_55%)]`}
            />
            <div className="relative space-y-6 px-8 py-10">
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-100">
                  MDEx campus events hub
                </p>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl text-white">
                  Discover campus events
                </h1>
                <p className="text-sm text-emerald-50 sm:text-base">
                  From AI meetups to turkey trots, find your next adventure
                  across campuses and student orgs.
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <div className="flex flex-1 items-center gap-2 rounded-full bg-slate-950/10 px-4 py-2 text-sm text-slate-900 shadow-lg shadow-slate-950/10 backdrop-blur">
                <span className="text-base opacity-80">
  <IconSearch isDark={isDark} /> {/* Replacing the emoji with IconSearch */}
</span>
                  <input
                    className="h-8 w-full bg-transparent text-sm text-white placeholder:text-slate-200 focus:outline-none dark:text-white dark:placeholder:text-slate-300"
                    placeholder="Search departments, campuses, or orgs..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="shrink-0">
                  <select
                    className="w-full rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow-lg shadow-slate-950/15 focus:outline-none"
                    value={selectedCampus}
                    onChange={(e) => setSelectedCampus(e.target.value)}
                  >
                    {campuses.map((campus) => (
                      <option key={campus} value={campus}>
                        {campus}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* FILTERS + CONTROLS */}
          <section className="space-y-4">
  <div className="flex flex-wrap items-center gap-2 border-b border-gray-300 dark:border-gray-600 pb-4">
  {filters.map((filter) => {
  const isActive = activeFilter === filter.id;
  return (
    <button
      key={filter.id}
      onClick={() => setActiveFilter(filter.id)}
      className={`filter-pill inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium transition ${
        isActive ? 'selected' : ''
      }`}
    >
      {filter.label}
      {filter.id === 'free-food' && (
        // 초록 점을 아예 없애는 코드
        <span className="ml-1 h-1.5 w-1.5" />
      )}
    </button>
  );
})}

  </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <p className="text-sm font-semibold">
                  {filteredEvents.length} events
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Curated for campus students
                </p>
                {selectedCampus !== 'All campuses' && (
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    Showing events near{' '}
                    <span className="font-medium">{selectedCampus}</span>
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <select
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  value={selectedCampus}
                  onChange={(e) => setSelectedCampus(e.target.value)}
                  disabled={viewMode === 'list'} // 리스트 뷰일 때 비활성화
                >
                  <option>Sort by date</option>
                  {viewMode === 'grid' && (
                    <>
                      <option>Sort by trending</option>
                      <option>Sort by campus</option>
                    </>
                  )}
                </select>

                <div className="inline-flex rounded-full border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] ${
                      viewMode === 'list'
                        ? 'bg-[#333537] text-white'
                        : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                    aria-label="Timeline view"
                  >
                    ☰
                  </button>

                  <button
                    onClick={() => setViewMode('grid')}
                    className={`ml-1 flex h-7 w-7 items-center justify-center rounded-full text-[13px] ${
                      viewMode === 'grid'
                        ? 'bg-[#333537] text-white'
                        : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                    aria-label="Grid view"
                  >
                    ▦
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* EVENTS + RIGHT COLUMN */}
          <section className="grid gap-8 lg:grid-cols-[minmax(0,2.2fr)_minmax(250px,1fr)]">
            {/* LEFT COLUMN */}
            <div>
              {viewMode === 'grid' ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredEvents.map((event) => (
                  <article
                  key={event.id}
                  className={`flex flex-col overflow-hidden rounded-3xl border ${
                    event.category.includes('deals') || event.badge === 'Deals'
                      ? 'border-[#672cf6] shadow-lg dark:border-[#672cf6]'  // 다크 모드에서 보라색 테두리
                      : 'border-slate-200 dark:border-slate-800'  // 기본 테두리
                  } bg-white shadow-sm hover:shadow-md dark:bg-[#161d29] relative`}
                >
                
                  {/* Thumbnail */}
                  <div className={`relative h-28 bg-gradient-to-r ${event.gradient}`}>
                    <div className={`absolute inset-0 ${isDark ? 'bg-black/20' : ''}`} />
                    <div className="flex h-full items-start justify-between px-4 py-3 text-xs text-white">
                      <div className="flex items-center gap-2">
                      </div>
                    </div>
                  </div>
                
                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-between gap-3 px-4 py-3 relative">
                    {/* Save Icon (정보 구간 오른쪽 위) */}
                    <button
                      className={`absolute top-3 right-3 text-lg ${event.isSaved ? 'text-[#672cf6]' : 'text-[#cacacc]'}`}
                      aria-label="Save event"
                      onClick={() => handleSaveToggle(event.id)} // Save 상태 토글
                    >
                      ★
                    </button>
                
                    <div className="space-y-1">
                      {/* Title */}
                      <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50 pr-10"> {/* pr-10 추가하여 오른쪽 여백을 주기 */}
  {event.title}
</h2>
                      {/* Category and Badge */}
                      <div className="flex gap-2 mt-2">
                        {event.category?.map((category, index) =>
                          (category !== 'all' && category !== 'this-week' && category !== 'today' && (
                            <span key={`category-${index}`} className="rounded-full bg-gray-500 px-2 py-0.5 text-[11px] font-normal text-white">
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </span>

                          ))
                        )}
                
                        {/* DEALS Badge */}
                        {event.badge === "Deals" && (
                          <span className="rounded-full bg-gradient-to-r from-orange-200 via-yellow-300 to-red-300 px-2 py-0.5 text-[11px] font-normal text-white">
                            {event.badge}
                          </span>
                        )}
                
                        {/* Trending Badge */}
                        {event.badge && event.badge.startsWith("Trending") && (
                          <span className="rounded-full bg-gradient-to-r from-pink-300 via-pink-500 to-purple-300 px-2 py-0.5 text-[11px] font-normal text-white">
                            {event.badge}
                          </span>
                        )}
                
                        {/* LIVE Badge */}
                        {event.badge === "LIVE" && (
                          <div className="flex items-center gap-2">
                            <span className="flex items-center gap-1 rounded-full bg-red-500 px-3 py-0.5 text-[11px] font-semibold text-white">
  <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse"></span>
  LIVE
</span>

                          </div>
                        )}
                      </div>
                
                      {/* Date and Time */}
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <IconCalendar /> {/* Calendar icon */}
                        <p>{event.timeLine}</p>
                      </div>
                
                      {/* Location */}
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <IconLocation /> {/* 위치 아이콘 */}
                        <p>{event.location}</p> {/* 위치 텍스트 */}
                      </div>
                
                      {/* Organization */}
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <IconOrg /> {/* Organization icon */}
                        <p>{event.department}</p>
                      </div>
                
                      {/* Status and Capacity Icon */}
                      {event.status && (
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <IconCapacity /> {/* Capacity icon */}
                          <p>{event.status}</p>
                        </div>
                      )}
                    </div>
                
                    {/* Register or Deal Button */}
                    <div className="mt-2 flex items-center justify-end text-[11px] text-slate-500 dark:text-slate-400">
                      {event.id === 5 ? (
                        <button className="rounded-full bg-[#672cf6] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#5a24d4]">
                          Redeem
                        </button>
                      ) : (
                        eventsWithRegister.has(event.id) && (
                          <button className="rounded-full bg-[#672cf6] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#5a24d4]">
                            Register
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </article>
                
  ))}
</div>
              ) : (
                // LIST VIEW (TIMELINE)
<div className="relative space-y-0">
  {/* Vertical Line */}
  <div className="pointer-events-none absolute left-4 top-0 bottom-0 border-l border-dashed border-[#cacacc] dark:border-[#cacacc]" />
  {groupedEvents.map((group) => (
    <div key={group.key} className="relative space-y-2 pl-10 mt-6">
      {/* Date and Dot */}
      <div className="flex items-center gap-2 mt-6">
        <div className="absolute left-4 h-3 w-3 -translate-x-1/2 rounded-full bg-[#cacacc] shadow ring-2 ring-slate-50 dark:ring-slate-950" />
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {group.dayGroup}{' '}
          <span className="font-normal text-slate-400 dark:text-slate-500">
            {group.weekday}
          </span>
        </p>
      </div>
      {group.items.map((event) => (
       <article
       key={event.id}
       className={`flex flex-row overflow-hidden rounded-3xl 
         ${event.category.includes('deals') || event.badge === 'Deals' ? 'border-2 border-[#672cf6] dark:border-[#672cf6]' : 'border-none'} 
         bg-white shadow-sm hover:shadow-md dark:bg-[#161d29] relative`}
     >
       {/* Thumbnail (1/3 width) */}
       <div className={`relative w-1/3 bg-gradient-to-r ${event.gradient}`}>
         <div className={`absolute inset-0 ${isDark ? 'bg-black/20' : ''}`} />
         <div className="flex h-full items-start justify-between px-4 py-3 text-xs text-white">
           <div className="flex items-center gap-1"></div>
         </div>
       </div>
     
       {/* Content (2/3 width) */}
       <div className="flex flex-1 flex-col justify-between gap-1 px-4 py-3">
         {/* Title */}
         <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
           {event.title}
         </h2>
     
         {/* Category Badges */}
         <div className="flex gap-1 mt-2">
           {event.category?.map((category, index) => 
             (category !== 'all' && category !== 'this-week' && category !== 'today' && (
               <span key={`category-${index}`} className="rounded-full bg-gray-500 px-2 py-0.5 text-[11px] font-normal text-white">
                 {category.charAt(0).toUpperCase() + category.slice(1)}
               </span>
             ))
           )}
     
           {/* DEALS Badge */}
           {event.badge === "Deals" && (
             <span className="rounded-full bg-gradient-to-r from-orange-200 via-yellow-300 to-red-300 px-2 py-0.5 text-[11px] font-normal text-white">
               {event.badge}
             </span>
           )}
     
           {/* Trending Badge */}
           {event.badge && event.badge.startsWith("Trending") && (
             <span className="rounded-full bg-gradient-to-r from-pink-300 via-pink-500 to-purple-300 px-2 py-0.5 text-[11px] font-normal text-white">
               {event.badge}
             </span>
           )}
     
           {/* LIVE Badge */}
           {event.badge === "LIVE" && (
             <div className="flex items-center gap-2">
               <span className="flex items-center gap-1 rounded-full bg-red-500 px-3 py-0.5 text-[11px] font-semibold text-white">
                 <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse"></span>
                 LIVE
               </span>
             </div>
           )}
         </div>
     
         {/* Date and Time */}
         <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
           <IconCalendar />
           <p>{event.timeLine}</p>
         </div>
     
         {/* Location */}
         <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
           <IconLocation />
           <p>{event.location}</p>
         </div>
     
         {/* Organization */}
         <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
           <IconOrg />
           <p>{event.department}</p>
         </div>
     
         {/* Status and Capacity Icon */}
         {event.status && (
           <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
             <IconCapacity />
             <p>{event.status}</p>
           </div>
         )}
     
         {/* Save Icon */}
         <button
           className={`absolute top-3 right-3 text-lg ${event.isSaved ? 'text-[#672cf6]' : 'text-[#cacacc]'}`}
           aria-label="Save event"
           onClick={() => handleSaveToggle(event.id)} // Save 상태 토글
         >
           ★
         </button>
     
         {/* Register or Deal Button */}
         <div className="mt-2 flex items-center justify-end text-[11px] text-slate-500 dark:text-slate-400">
           {event.id === 5 ? (
             <button className="rounded-full bg-[#672cf6] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#5a24d4]">
               Redeem
             </button>
           ) : (
             eventsWithRegister.has(event.id) && (
               <button className="rounded-full bg-[#672cf6] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#5a24d4]">
                 Register
               </button>
             )
           )}
         </div>
       </div>
     </article>
     
      
      ))}
    </div>
  ))}
</div>
              )}
            </div>

            {/* 오른쪽 컬럼 (지도와 다른 항목들) */}
            <aside className="space-y-4">
              {/* 지도 이미지 섹션 */}
              <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-lg dark:bg-slate-700/40">
                {/* 지도 이미지 */}
                <img
                  src="/images/campus-map1.png"
                  alt="Campus Map"
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>

              {/* Trending Orgs */}
              <TrendingOrgs />
              {/* Tonight's Plans */}
              <TonightsPlans />
            </aside>
          </section>
          {/* STATS */}
          <section className="mt-4 rounded-3xl bg-white px-8 py-8 shadow-sm dark:bg-slate-900">
            <div className="grid gap-6 text-center text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-4">
              <div>
                <p className="text-xl font-semibold text-indigo-500 dark:text-indigo-400">
                  6+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Events this week
                </p>
              </div>
              <div>
                <p className="text-xl font-semibold text-indigo-500 dark:text-indigo-400">
                  600+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Total attendees
                </p>
              </div>
              <div>
                <p className="text-xl font-semibold text-indigo-500 dark:text-indigo-400">
                  6
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Event categories
                </p>
              </div>
              <div>
                <p className="text-xl font-semibold text-indigo-500 dark:text-indigo-400">
                  8+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Campus locations
                </p>
              </div>
            </div>
          </section>

          {/* Create Event Button (CTA) */}
          <section
            className={`overflow-hidden rounded-3xl bg-gradient-to-r from-sky-50 via-emerald-50 to-indigo-100 text-center text-slate-900 shadow-md relative`}
          >
            {/* Dark filter overlay */}
            {isDark && (
              <div className="absolute inset-0 bg-black opacity-20 rounded-3xl"></div>
            )}

            <div className="space-y-4 px-8 py-10 relative z-10">
              <div className="flex justify-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/60 text-lg">
                <IconFreebie /> {/* Your gift icon */}
                </span>
              </div>
              <h2 className="text-xl font-semibold">Host your own event</h2>
              <p className="text-sm text-slate-600">
                Reach thousands of students across top universities with one
                simple submission.
              </p>
              <div className="mt-3">
                <button
                  onClick={onCreateEvent} // Create Event 버튼 클릭 시 onCreateEvent 호출
                  className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800"
                >
                  Submit your event
                </button>
              </div>
            </div>
          </section>

          {/* Filter and Event listing */}
          {/* Your event listing code goes here */}
        </div>
      </main>
    </div>
  );
}

export default FeedPage;
