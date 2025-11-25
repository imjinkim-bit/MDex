// src/App.tsx
import React, { useState, useEffect } from "react";
import FeedPage from "./FeedPage";
import CreateEventPage from "./CreateEventPage";

type View = "feed" | "create";

function App() {
  const [view, setView] = useState<View>("feed");
  const [isDark, setIsDark] = useState(false);

  const handleBackToFeed = () => {
    setView("feed");
  };

  const handleCreateEvent = () => {
    console.log("Create Event button clicked!");  // 버튼 클릭 확인
    setView("create");
  };

  // useEffect를 사용하여 isDark 상태에 따라 html 태그에 dark 클래스 추가/제거
  useEffect(() => {
  console.log('Dark Mode: ', isDark);  // 확인용
  if (isDark) {
    document.documentElement.classList.add('dark');  // dark 클래스를 <html>에 추가
  } else {
    document.documentElement.classList.remove('dark');  // dark 클래스를 <html>에서 제거
  }
}, [isDark]);


  return (
    <div>
      {view === "feed" ? (
        <FeedPage
          isDark={isDark}
          onToggleDark={() => setIsDark((prev) => !prev)}
          onCreateEvent={handleCreateEvent}
          onBackToFeed={handleBackToFeed}
        />
      ) : (
        <CreateEventPage
isDark={isDark}
onToggleDark={() => setIsDark((prev) => !prev)}
onBackToFeed={handleBackToFeed} onCreateEvent={function(): void {
throw new Error("Function not implemented.");
} }        />
      )}
    </div>
  );
}

export default App;
