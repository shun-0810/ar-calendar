import { CalendarEvent } from './EventModal';

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onTimeSlotClick: (date: Date, hour: number) => void;
  onEventClick: (event: CalendarEvent) => void;
}

export function WeekView({ currentDate, events, onTimeSlotClick, onEventClick }: WeekViewProps) {
  const getWeekDays = (date: Date) => {
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    startOfWeek.setDate(startOfWeek.getDate() - day);

    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const weekDay = new Date(startOfWeek);
      weekDay.setDate(startOfWeek.getDate() + i);
      days.push(weekDay);
    }
    return days;
  };

  const getEventsForDateTime = (date: Date, hour: number) => {
    return events.filter((event) => {
      const eventStart = new Date(event.startTime);
      const eventEnd = new Date(event.endTime);
      
      return (
        eventStart.getDate() === date.getDate() &&
        eventStart.getMonth() === date.getMonth() &&
        eventStart.getFullYear() === date.getFullYear() &&
        eventStart.getHours() <= hour &&
        eventEnd.getHours() > hour
      );
    });
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const weekDays = getWeekDays(currentDate);
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const weekDayNames = ['日', '月', '火', '水', '木', '金', '土'];

  return (
    <div className="flex-1 flex flex-col bg-white overflow-auto">
      {/* 曜日ヘッダー */}
      <div className="sticky top-0 bg-white z-10 border-b border-gray-200 overflow-x-auto">
        <div className="grid grid-cols-8 min-w-[600px]">
          <div className="w-12 md:w-16"></div>
          {weekDays.map((day, index) => {
            const isTodayDate = isToday(day);
            return (
              <div
                key={index}
                className="text-center py-2 md:py-4 border-l border-gray-200"
              >
                <div
                  className={`text-[10px] md:text-xs ${
                    index === 0 ? 'text-red-600' : index === 6 ? 'text-blue-600' : 'text-gray-600'
                  }`}
                >
                  {weekDayNames[index]}
                </div>
                <div
                  className={`text-lg md:text-2xl mt-0.5 md:mt-1 ${
                    isTodayDate ? 'text-blue-600' : 'text-gray-900'
                  }`}
                >
                  {day.getDate()}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 時間グリッド */}
      <div className="flex-1 overflow-x-auto">
        {hours.map((hour) => (
          <div key={hour} className="grid grid-cols-8 border-b border-gray-200 min-w-[600px]">
            <div className="w-12 md:w-16 text-right pr-1 md:pr-2 pt-1 text-[10px] md:text-xs text-gray-500">
              {hour}:00
            </div>
            {weekDays.map((day, dayIndex) => {
              const dayEvents = getEventsForDateTime(day, hour);
              return (
                <div
                  key={dayIndex}
                  className="min-h-[50px] md:min-h-[60px] border-l border-gray-200 p-0.5 md:p-1 hover:bg-blue-50 cursor-pointer relative"
                  onClick={() => onTimeSlotClick(day, hour)}
                >
                  {dayEvents.map((event) => {
                    const startHour = event.startTime.getHours();
                    const endHour = event.endTime.getHours();
                    const duration = endHour - startHour;
                    const isFirstHour = hour === startHour;

                    if (!isFirstHour) return null;

                    return (
                      <div
                        key={event.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEventClick(event);
                        }}
                        className="absolute left-0.5 right-0.5 md:left-1 md:right-1 p-0.5 md:p-1 text-[10px] md:text-xs rounded cursor-pointer hover:opacity-80 text-white overflow-hidden"
                        style={{
                          backgroundColor: event.color || '#1967D2',
                          height: `${duration * 50}px`,
                          top: '2px',
                        }}
                      >
                        <div className="truncate">{event.title}</div>
                        <div className="text-[8px] md:text-[10px] opacity-90 hidden md:block">
                          {event.startTime.toLocaleTimeString('ja-JP', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
