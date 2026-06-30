interface BottomNavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function BottomNavbar({ currentTab, setCurrentTab }: BottomNavbarProps) {
  const tabs = [
    { id: 'focus', label: 'Focus' },
    { id: 'settings', label: 'Settings' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-[#161616] border-t border-gray-200 dark:border-zinc-800 flex justify-around items-center px-4 safe-bottom">
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setCurrentTab(tab.id)}
            className={`flex-1 py-2 text-center font-['IBM_Plex_Sans_Condensed'] text-[14px] font-semibold transition-colors
              ${isActive ? 'text-[#0f62fe]' : 'text-[#525252] dark:text-zinc-400'}`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}