import { useState } from 'react';
import { X, Clock, AlignLeft, MapPin } from 'lucide-react';

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  description?: string;
  color?: string;
  location?: string;
}

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, 'id'>) => void;
  onDelete?: (id: string) => void;
  event?: CalendarEvent;
  initialDate?: Date;
}

function getDateInputValue(date: Date) {
  return date.toISOString().split('T')[0];
}

function getTimeInputValue(date: Date) {
  return date.toTimeString().slice(0, 5);
}

function getInitialFormState(event?: CalendarEvent, initialDate?: Date) {
  if (event) {
    return {
      title: event.title,
      startDate: getDateInputValue(event.startTime),
      startTime: getTimeInputValue(event.startTime),
      endDate: getDateInputValue(event.endTime),
      endTime: getTimeInputValue(event.endTime),
      description: event.description || '',
      location: event.location || '',
      color: event.color || '#1967D2',
    };
  }

  const date = initialDate ?? new Date();
  const dateStr = getDateInputValue(date);

  return {
    title: '',
    startDate: dateStr,
    startTime: '09:00',
    endDate: dateStr,
    endTime: '10:00',
    description: '',
    location: '',
    color: '#1967D2',
  };
}

export function EventModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  event,
  initialDate,
}: EventModalProps) {
  const initialFormState = getInitialFormState(event, initialDate);
  const [title, setTitle] = useState(initialFormState.title);
  const [startDate, setStartDate] = useState(initialFormState.startDate);
  const [startTime, setStartTime] = useState(initialFormState.startTime);
  const [endDate, setEndDate] = useState(initialFormState.endDate);
  const [endTime, setEndTime] = useState(initialFormState.endTime);
  const [description, setDescription] = useState(initialFormState.description);
  const [location, setLocation] = useState(initialFormState.location);
  const [color, setColor] = useState(initialFormState.color);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const startDateTime = new Date(`${startDate}T${startTime}`);
    const endDateTime = new Date(`${endDate}T${endTime}`);

    onSave({
      title,
      startTime: startDateTime,
      endTime: endDateTime,
      description,
      location,
      color,
    });

    onClose();
  };

  const handleDelete = () => {
    if (event && onDelete) {
      onDelete(event.id);
      onClose();
    }
  };

  if (!isOpen) return null;

  const colors = [
    { name: 'ブルー', value: '#1967D2' },
    { name: 'レッド', value: '#D50000' },
    { name: 'グリーン', value: '#0B8043' },
    { name: 'パープル', value: '#8E24AA' },
    { name: 'オレンジ', value: '#E67C73' },
    { name: 'ピンク', value: '#F4511E' },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-3 md:p-4 border-b border-gray-200">
          <h2 className="text-lg md:text-xl">
            {event ? 'イベント内容' : '新しいイベント'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 md:p-6">
          <div className="space-y-4 md:space-y-6">
            <div>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="タイトルを追加"
                className="w-full text-lg md:text-2xl border-b border-gray-300 pb-2 focus:outline-none focus:border-blue-500"
                required
                disabled
              />
            </div>

            <div className="flex items-start gap-2 md:gap-4">
              <Clock className="w-4 h-4 md:w-5 md:h-5 text-gray-500 mt-3 flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full sm:flex-1 px-2 md:px-3 py-2 text-sm md:text-base border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                    disabled
                  />
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full sm:w-auto px-2 md:px-3 py-2 text-sm md:text-base border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                    disabled
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full sm:flex-1 px-2 md:px-3 py-2 text-sm md:text-base border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                    disabled
                  />
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full sm:w-auto px-2 md:px-3 py-2 text-sm md:text-base border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                    disabled
                  />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 md:gap-4">
              <MapPin className="w-4 h-4 md:w-5 md:h-5 text-gray-500 mt-2 flex-shrink-0" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="場所は設定されていません。"
                className="flex-1 px-2 md:px-3 py-2 text-sm md:text-base border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                disabled
              />
            </div>

            <div className="flex items-start gap-2 md:gap-4">
              <AlignLeft className="w-4 h-4 md:w-5 md:h-5 text-gray-500 mt-2 flex-shrink-0" />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="説明は設定されていません。"
                rows={4}
                className="flex-1 px-2 md:px-3 py-2 text-sm md:text-base border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                disabled
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <div className="text-sm text-gray-600 flex-shrink-0">カラー:</div>
              <div className="flex flex-wrap gap-2">
                {colors.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    // onClick={() => setColor(c.value)}
                    className={`w-7 h-7 md:w-8 md:h-8 rounded-full ${
                      color === c.value ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                    }`}
                    style={{ backgroundColor: c.value }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-200">
            {/* TODO:イベントの削除と保存 実装途中 */}
            {/* <div>
              {event && onDelete && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="w-full sm:w-auto px-4 py-2 text-red-600 hover:bg-red-50 rounded text-sm md:text-base"
                >
                  削除
                </button>
              )}
            </div> */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-none px-4 py-2 text-gray-700 hover:bg-gray-100 rounded text-sm md:text-base"
              >
                キャンセル
              </button>
              {/* <button
                type="submit"
                className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm md:text-base"
              >
                保存
              </button> */}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
