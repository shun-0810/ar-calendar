import { CalendarEvent } from './EventModal';

interface DayViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onTimeSlotClick: (date: Date, hour: number) => void;
  onEventClick: (event: CalendarEvent) => void;
}

export function DayView({ currentDate, events, onTimeSlotClick, onEventClick }: DayViewProps) {
  const getEventsForHour = (hour: number) => {
    return events.filter((event) => {
      const eventStart = new Date(event.startTime);
      const eventEnd = new Date(event.endTime);
      
      return (
        eventStart.getDate() === currentDate.getDate() &&
        eventStart.getMonth() === currentDate.getMonth() &&
        eventStart.getFullYear() === currentDate.getFullYear() &&
        eventStart.getHours() <= hour &&
        eventEnd.getHours() > hour
      );
    });
  };

  const hours = Array.from({ length: 24 }, (_, i) => i);

  const isToday = () => {
    const today = new Date();
    return (
      currentDate.getDate() === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-auto">
      {/* 日付ヘッダー */}
      <div className="sticky top-0 bg-white z-10 border-b border-gray-200 py-2 md:py-4 px-3 md:px-6">
        <div className="flex items-baseline gap-2">
          <div className={`text-2xl md:text-4xl ${isToday() ? 'text-blue-600' : 'text-gray-900'}`}>
            {currentDate.getDate()}
          </div>
          <div className="text-sm md:text-xl text-gray-600">
            {currentDate.toLocaleDateString('ja-JP', {
              weekday: 'long',
              month: 'long',
              year: 'numeric'
            })}
          </div>
        </div>
      </div>

      {/* 時間グリッド */}
      <div className="flex-1">
        {hours.map((hour) => {
          const hourEvents = getEventsForHour(hour);

          return (
            <div
              key={hour}
              className="flex border-b border-gray-200 hover:bg-blue-50 cursor-pointer relative"
              onClick={() => onTimeSlotClick(currentDate, hour)}
            >
              <div className="w-12 md:w-20 text-right pr-2 md:pr-4 pt-1 text-xs md:text-sm text-gray-500 flex-shrink-0">
                {hour}:00
              </div>
              <div className="flex-1 min-h-[60px] md:min-h-[80px] p-1 md:p-2 border-l border-gray-200 relative">
                {hourEvents.map((event) => {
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
                      className="absolute left-1 right-1 md:left-2 md:right-2 p-2 md:p-3 rounded cursor-pointer hover:opacity-80 text-white overflow-hidden"
                      style={{
                        backgroundColor: event.color || '#1967D2',
                        height: `${duration * 60}px`,
                        top: '4px',
                      }}
                    >
                      <div className="text-sm md:font-medium">{event.title}</div>
                      <div className="text-xs md:text-sm opacity-90 mt-0.5 md:mt-1">
                        {event.startTime.toLocaleTimeString('ja-JP', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}{' '}
                        -{' '}
                        {event.endTime.toLocaleTimeString('ja-JP', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                      {event.location && (
                        <div className="text-xs md:text-sm opacity-90 mt-0.5 md:mt-1 hidden md:block">{event.location}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
