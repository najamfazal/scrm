import { useState } from 'react';
import FocusTab from './features/focus/FocusTab';
import SettingsTab from './features/settings/SettingsTab';
import BottomNavbar from './components/BottomNavbar';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('focus');

  return (
    <div className="min-h-screen bg-[#ffffff] dark:bg-[#161616] text-zinc-900 dark:text-zinc-50 pb-20">
      <main className="w-full max-w-md mx-auto px-4 pt-4">
        {currentTab === 'focus' && <FocusTab />}
        {currentTab === 'settings' && <SettingsTab />}
      </main>

      <BottomNavbar currentTab={currentTab} setCurrentTab={setCurrentTab} />
    </div>
  );
}