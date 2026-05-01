'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface SidebarProps {
  currentDate: Date;
  onDateSelect: (date: Date) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ currentDate, onDateSelect, isOpen, onClose }: SidebarProps) {
  const today = new Date();
  const [miniCalendarDate, setMiniCalendarDate] = useState(currentDate);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];

    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (date: Date | null) => {
    if (!date) return false;
    return (
      date.getDate() === currentDate.getDate() &&
      date.getMonth() === currentDate.getMonth() &&
      date.getFullYear() === currentDate.getFullYear()
    );
  };

  const handlePreviousMonth = () => {
    const newDate = new Date(miniCalendarDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setMiniCalendarDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(miniCalendarDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setMiniCalendarDate(newDate);
  };

  const days = getDaysInMonth(miniCalendarDate);
  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];

  return (
    <div className={`
      w-64 bg-white border-r border-gray-200 p-4
      fixed md:static inset-y-0 left-0 z-20
      transform transition-transform duration-300
      ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `}>
      {/* モバイル用閉じるボタン */}
      <button
        onClick={onClose}
        className="md:hidden absolute top-4 right-4 p-1 hover:bg-gray-100 rounded"
      >
        <X className="w-5 h-5 text-gray-600" />
      </button>

      <div className="mb-6 pt-8 md:pt-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm">
            {miniCalendarDate.toLocaleDateString('ja-JP', {
              year: 'numeric',
              month: 'long'
            })}
          </h3>
          <div className="flex gap-1">
            <button
              onClick={handlePreviousMonth}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center text-xs text-gray-600 py-1"
            >
              {day}
            </div>
          ))}
          {days.map((date, index) => (
            <button
              key={index}
              onClick={() => date && onDateSelect(date)}
              disabled={!date}
              className={`
                aspect-square flex items-center justify-center text-sm rounded-full
                ${!date ? 'invisible' : ''}
                ${isToday(date) ? 'bg-blue-600 text-white' : ''}
                ${isSelected(date) && !isToday(date) ? 'bg-blue-100 text-blue-600' : ''}
                ${!isToday(date) && !isSelected(date) ? 'hover:bg-gray-100' : ''}
              `}
            >
              {date?.getDate()}
            </button>
          ))}
        </div>
      </div>

      {/* TODO:未途中 */}
      {/* <div className="space-y-2">
        <div className="text-sm text-gray-600 mb-2">マイカレンダー</div>
        <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 text-blue-600 rounded"
          />
          <div className="flex items-center gap-2 flex-1">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span className="text-sm">イベント</span>
          </div>
        </label>
        
        <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 text-green-600 rounded"
          />
          <div className="flex items-center gap-2 flex-1">
            <Calendar className="w-4 h-4 text-green-600" />
            <span className="text-sm">タスク</span>
          </div>
        </label>

        <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 text-red-600 rounded"
          />
          <div className="flex items-center gap-2 flex-1">
            <Calendar className="w-4 h-4 text-red-600" />
            <span className="text-sm">リマインダー</span>
          </div>
        </label>
      </div> */}
    </div>
  );
}
