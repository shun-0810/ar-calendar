import { ChevronLeft, ChevronRight, Menu, Search, Settings, HelpCircle, Plus } from 'lucide-react';

interface CalendarHeaderProps {
  currentDate: Date;
  viewMode: 'day' | 'week' | 'month';
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewChange: (view: 'day' | 'week' | 'month') => void;
  onCreateEvent: () => void;
  onToggleSidebar: () => void;
}

export function CalendarHeader({
  currentDate,
  viewMode,
  onPrevious,
  onNext,
  onToday,
  onViewChange,
  onCreateEvent,
  onToggleSidebar,
}: CalendarHeaderProps) {
  const getHeaderTitle = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.toLocaleDateString('ja-JP', { month: 'long' });
    
    if (viewMode === 'month') {
      return `${year}年 ${month}`;
    } else if (viewMode === 'week') {
      return `${year}年 ${month}`;
    } else {
      return currentDate.toLocaleDateString('ja-JP', { month: 'long', day: 'numeric' });
    }
  };

  return (
    <header className="flex items-center justify-between px-3 md:px-6 py-3 border-b border-gray-200 bg-white">
      {/* 左側セクション */}
      <div className="flex items-center gap-2 md:gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <Menu className="w-5 h-5 md:w-6 md:h-6 text-gray-600" />
        </button>

        <h1 className="hidden md:block text-xl text-gray-700">カレンダー</h1>

        <button
          onClick={onToday}
          className="px-3 md:px-4 py-1.5 md:py-2 border border-gray-300 rounded hover:bg-gray-50 text-xs md:text-sm"
        >
          今日
        </button>

        <div className="flex items-center gap-1">
          <button
            onClick={onPrevious}
            className="p-1.5 md:p-2 hover:bg-gray-100 rounded-full"
          >
            <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />
          </button>
          <button
            onClick={onNext}
            className="p-1.5 md:p-2 hover:bg-gray-100 rounded-full"
          >
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />
          </button>
        </div>

        <h2 className="text-sm md:text-xl text-gray-700 whitespace-nowrap">
          {getHeaderTitle()}
        </h2>
      </div>

      {/* 右側セクション */}
      <div className="flex items-center gap-1 md:gap-3">
        {/* TODO:未実装 */}
        {/* <button className="hidden sm:block p-2 hover:bg-gray-100 rounded-full">
          <Search className="w-5 h-5 text-gray-600" />
        </button>
        <button className="hidden md:block p-2 hover:bg-gray-100 rounded-full">
          <HelpCircle className="w-5 h-5 text-gray-600" />
        </button>
        <button className="hidden md:block p-2 hover:bg-gray-100 rounded-full">
          <Settings className="w-5 h-5 text-gray-600" />
        </button> */}

        <div className="flex items-center gap-1 md:gap-2 md:ml-4">
          <button
            onClick={() => onViewChange('day')}
            className={`px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm rounded ${
              viewMode === 'day'
                ? 'bg-blue-100 text-blue-600'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            日
          </button>
          <button
            onClick={() => onViewChange('week')}
            className={`px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm rounded ${
              viewMode === 'week'
                ? 'bg-blue-100 text-blue-600'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            週
          </button>
          <button
            onClick={() => onViewChange('month')}
            className={`px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm rounded ${
              viewMode === 'month'
                ? 'bg-blue-100 text-blue-600'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            月
          </button>
        </div>
      </div>

      {/* イベント作成ボタン（FAB） TODO:未途中 */}
      {/* <button
        onClick={onCreateEvent}
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 w-12 h-12 md:w-14 md:h-14 bg-white shadow-lg rounded-full flex items-center justify-center hover:shadow-xl transition-shadow border border-gray-200 z-20"
      >
        <Plus className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
      </button> */}
    </header>
  );
}
