'use client';

import { useEffect, useRef, useState } from 'react';
import { CalendarHeader } from './components/calendar/CalendarHeader';
import { MonthView } from './components/calendar/MonthView';
import { WeekView } from './components/calendar/WeekView';
import { DayView } from './components/calendar/DayView';
import { EventModal, CalendarEvent } from './components/calendar/EventModal';
import { Sidebar } from './components/calendar/Sidebar';
import { createClient } from '@supabase/supabase-js'

type EventRow = {
  id?: string | number | null;
  title?: string | null;
  startTime?: string | Date | null;
  start_time?: string | Date | null;
  endTime?: string | Date | null;
  end_time?: string | Date | null;
  description?: string | null;
  color?: string | null;
  location?: string | null;
};

function toCalendarEvent(row: EventRow): CalendarEvent | null {
  const startValue = row.startTime ?? row.start_time;
  const endValue = row.endTime ?? row.end_time;

  if (!row.id || !row.title || !startValue || !endValue) {
    return null;
  }

  const startTime = new Date(startValue);
  const endTime = new Date(endValue);

  if (Number.isNaN(startTime.getTime()) || Number.isNaN(endTime.getTime())) {
    return null;
  }

  return {
    id: String(row.id),
    title: row.title,
    startTime,
    endTime,
    description: row.description ?? undefined,
    color: row.color ?? undefined,
    location: row.location ?? undefined,
  };
}

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('month');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | undefined>();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return;
    }

    let isMounted = true;
    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    async function loadEvents() {
      const { data, error } = await supabase.from('events').select('*');

      if (!isMounted) {
        return;
      }

      if (error) {
        setEvents([]);
        return;
      }

      setEvents(
        (data ?? [])
          .map((row) => toCalendarEvent(row as EventRow))
          .filter((event): event is CalendarEvent => event !== null),
      );
    }

    void loadEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  const handlePrevious = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setDate(newDate.getDate() - 1);
    }
    setCurrentDate(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() + 1);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() + 7);
    } else {
      newDate.setDate(newDate.getDate() + 1);
    }
    setCurrentDate(newDate);
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (isModalOpen || isSidebarOpen) {
      return;
    }

    const touch = event.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (
      isModalOpen ||
      isSidebarOpen ||
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(deltaX) < 60 || Math.abs(deltaX) < Math.abs(deltaY) * 1.5) {
      return;
    }

    if (deltaX < 0) {
      handleNext();
    } else {
      handlePrevious();
    }
  };

  const handleCreateEvent = () => {
    setSelectedEvent(undefined);
    setSelectedDate(currentDate);
    setModalKey((key) => key + 1);
    setIsModalOpen(true);
  };

  const handleDateClick = (_date: Date) => {
    // TODO:実装途中
    // setSelectedEvent(undefined);
    // setSelectedDate(date);
    // setModalKey((key) => key + 1);
    // setIsModalOpen(true);
  };

  const handleTimeSlotClick = (_date: Date, _hour: number) => {
    // const newDate = new Date(date);
    // newDate.setHours(hour, 0, 0, 0);
    // setSelectedEvent(undefined);
    // setSelectedDate(newDate);
    // setModalKey((key) => key + 1);
    // setIsModalOpen(true);
  };

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setSelectedDate(undefined);
    setModalKey((key) => key + 1);
    setIsModalOpen(true);
  };

  const handleSaveEvent = (eventData: Omit<CalendarEvent, 'id'>) => {
    if (selectedEvent) {
      // 既存のイベントを更新
      setEvents(events.map(e => 
        e.id === selectedEvent.id 
          ? { ...eventData, id: selectedEvent.id }
          : e
      ));
    } else {
      // 新しいイベントを追加
      const newEvent: CalendarEvent = {
        ...eventData,
        id: Date.now().toString(),
      };
      setEvents([...events, newEvent]);
    }
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const handleDateSelect = (date: Date) => {
    setCurrentDate(date);
    setViewMode('day');
  };

  return (
    <div className="size-full flex flex-col bg-gray-100">
      <CalendarHeader
        currentDate={currentDate}
        viewMode={viewMode}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onToday={handleToday}
        onViewChange={setViewMode}
        onCreateEvent={handleCreateEvent}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div
        className="flex-1 flex overflow-hidden relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* モバイルオーバーレイ */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-gray-200/70 z-10 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <Sidebar
          currentDate={currentDate}
          onDateSelect={handleDateSelect}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {viewMode === 'month' && (
          <MonthView
            currentDate={currentDate}
            events={events}
            onDateClick={handleDateClick}
            onEventClick={handleEventClick}
          />
        )}

        {viewMode === 'week' && (
          <WeekView
            currentDate={currentDate}
            events={events}
            onTimeSlotClick={handleTimeSlotClick}
            onEventClick={handleEventClick}
          />
        )}

        {viewMode === 'day' && (
          <DayView
            currentDate={currentDate}
            events={events}
            onTimeSlotClick={handleTimeSlotClick}
            onEventClick={handleEventClick}
          />
        )}
      </div>

      <EventModal
        key={modalKey}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
        event={selectedEvent}
        initialDate={selectedDate}
      />
    </div>
  );
}
