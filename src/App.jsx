import React, { useState } from 'react';
import { Calendar, Dumbbell, BookOpen, PenLine, Sparkles, ChevronLeft, ChevronRight, Check, Plus, X, Moon, Sun, Clock, Heart, Plane } from 'lucide-react';

const SHIFT_TYPES = {
  D: { label: '주간', color: '#F59E0B', bgColor: '#FEF3C7', icon: Sun },
  E: { label: '야간', color: '#6366F1', bgColor: '#E0E7FF', icon: Moon },
  N: { label: '비번', color: '#10B981', bgColor: '#D1FAE5', icon: Clock },
  O: { label: '휴무', color: '#EC4899', bgColor: '#FCE7F3', icon: Sparkles },
};

const ROUTINES = [
  { id: 'exercise', label: '운동', desc: '헬창이 될테다', icon: Dumbbell, color: '#EF4444' },
  { id: 'reading', label: '독서', desc: '하루라도 책을 읽지 않으면 입에 가시가 돋는다', icon: BookOpen, color: '#3B82F6' },
  { id: 'diary', label: '일기', desc: '기록하는 습관은 몰입에도 영향을!', icon: PenLine, color: '#8B5CF6' },
  { id: 'mask', label: '팩하기', desc: '동안외모 100세까지', icon: Sparkles, color: '#EC4899' },
  { id: 'protein', label: '단백질', desc: '단백질 100G 섭취', icon: null, color: '#F59E0B' },
];

export default function ShiftRoutineTracker() {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [schedule, setSchedule] = useState({
    // 2026년 3월
    '2026-03-01': 'N', '2026-03-02': 'O', '2026-03-03': 'D', '2026-03-04': 'E',
    '2026-03-05': 'N', '2026-03-06': 'O', '2026-03-07': 'D',
    '2026-03-08': 'E', '2026-03-09': 'N', '2026-03-10': 'O', '2026-03-11': 'D',
    '2026-03-12': 'E', '2026-03-13': 'N', '2026-03-14': 'O',
    '2026-03-15': 'D', '2026-03-16': 'E', '2026-03-17': 'N', '2026-03-18': 'O',
    '2026-03-19': 'D', '2026-03-20': 'E', '2026-03-21': 'N',
    '2026-03-22': 'O', '2026-03-23': 'D', '2026-03-24': 'E', '2026-03-25': 'N',
    '2026-03-26': 'O', '2026-03-27': 'D', '2026-03-28': 'E',
    '2026-03-29': 'N', '2026-03-30': 'O', '2026-03-31': 'D',
    // 2026년 4월
    '2026-04-01': 'E', '2026-04-02': 'N', '2026-04-03': 'O', '2026-04-04': 'D',
    '2026-04-05': 'E', '2026-04-06': 'N', '2026-04-07': 'O', '2026-04-08': 'D',
    '2026-04-09': 'E', '2026-04-10': 'N', '2026-04-11': 'O',
    '2026-04-12': 'D', '2026-04-13': 'E', '2026-04-14': 'N', '2026-04-15': 'O',
    '2026-04-16': 'D', '2026-04-17': 'E', '2026-04-18': 'N',
    '2026-04-19': 'O', '2026-04-20': 'D', '2026-04-21': 'E', '2026-04-22': 'N',
    '2026-04-23': 'O', '2026-04-24': 'D', '2026-04-25': 'E',
    '2026-04-26': 'N', '2026-04-27': 'O', '2026-04-28': 'D', '2026-04-29': 'E',
    '2026-04-30': 'N',
    // 2026년 5월
    '2026-05-01': 'O', '2026-05-02': 'D',
    '2026-05-03': 'E', '2026-05-04': 'N', '2026-05-05': 'O', '2026-05-06': 'D',
    '2026-05-07': 'D', '2026-05-08': 'N', '2026-05-09': 'O',
    '2026-05-10': 'D', '2026-05-11': 'E', '2026-05-12': 'N', '2026-05-13': 'O',
    '2026-05-14': 'D', '2026-05-15': 'E', '2026-05-16': 'N',
    '2026-05-17': 'O', '2026-05-18': 'D', '2026-05-19': 'E', '2026-05-20': 'N',
    '2026-05-21': 'O', '2026-05-22': 'D', '2026-05-23': 'E',
    '2026-05-24': 'N', '2026-05-25': 'O', '2026-05-26': 'D', '2026-05-27': 'E',
    '2026-05-28': 'N', '2026-05-29': 'O', '2026-05-30': 'D',
    '2026-05-31': 'E',
  });
  const [routineChecks, setRoutineChecks] = useState({});
  const [events, setEvents] = useState({});
  const [showEventInput, setShowEventInput] = useState(false);
  const [editingEventDate, setEditingEventDate] = useState(null);
  const [eventStartDate, setEventStartDate] = useState('');
  const [eventEndDate, setEventEndDate] = useState('');
  const [eventText, setEventText] = useState('');
  const [eventType, setEventType] = useState('anniversary');
  const [selectedDate, setSelectedDate] = useState(null);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];
    
    // Add empty slots for days before the first day of month
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }
    
    // Add all days in the month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }
    
    return days;
  };

  const formatDateKey = (date) => {
    if (!date) return '';
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  const toggleRoutine = (dateKey, routineId) => {
    setRoutineChecks(prev => ({
      ...prev,
      [dateKey]: {
        ...prev[dateKey],
        [routineId]: !prev[dateKey]?.[routineId]
      }
    }));
  };

  const addEvent = () => {
    if (eventStartDate && eventText) {
      const newEvents = { ...events };
      
      // 수정 모드일 경우 기존 이벤트 삭제
      if (editingEventDate) {
        delete newEvents[editingEventDate];
      }
      
      const start = new Date(eventStartDate);
      const end = eventEndDate ? new Date(eventEndDate) : start;
      
      // 시작일부터 종료일까지 모든 날짜에 이벤트 추가
      const current = new Date(start);
      while (current <= end) {
        const dateKey = formatDateKey(current);
        newEvents[dateKey] = { text: eventText, type: eventType };
        current.setDate(current.getDate() + 1);
      }
      
      setEvents(newEvents);
      closeEventModal();
    }
  };

  const openEditEvent = (dateKey, event) => {
    setEditingEventDate(dateKey);
    setEventStartDate(dateKey);
    setEventEndDate('');
    setEventText(event.text);
    setEventType(event.type);
    setShowEventInput(true);
  };

  const closeEventModal = () => {
    setShowEventInput(false);
    setEditingEventDate(null);
    setEventStartDate('');
    setEventEndDate('');
    setEventText('');
    setEventType('anniversary');
  };

  const removeEvent = (dateKey) => {
    setEvents(prev => {
      const newEvents = { ...prev };
      delete newEvents[dateKey];
      return newEvents;
    });
  };

  const getCompletionRate = (dateKey) => {
    const checks = routineChecks[dateKey] || {};
    const completed = ROUTINES.filter(r => checks[r.id]).length;
    return completed / ROUTINES.length;
  };

  const getMonthStats = () => {
    const days = getDaysInMonth(currentMonth).filter(d => d);
    let totalChecked = 0;
    let totalPossible = 0;
    
    days.forEach(day => {
      const dateKey = formatDateKey(day);
      const checks = routineChecks[dateKey] || {};
      ROUTINES.forEach(r => {
        if (checks[r.id]) totalChecked++;
        totalPossible++;
      });
    });
    
    return { totalChecked, totalPossible, rate: totalPossible > 0 ? (totalChecked / totalPossible * 100).toFixed(0) : 0 };
  };

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));

  const days = getDaysInMonth(currentMonth);
  const stats = getMonthStats();
  const today = formatDateKey(new Date());

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #D4F4DD 0%, #A8E6B4 50%, #7DD98B 100%)',
      fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif",
      color: '#1F2937',
      padding: '20px',
    }}>
      {/* Header */}
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
        }}>
          <div>
            <h1 style={{
              fontSize: '28px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              margin: 0,
              letterSpacing: '-0.5px',
            }}>
              💰 올해 10억 벌기!
            </h1>
            <p style={{ color: '#047857', fontSize: '14px', marginTop: '4px' }}>
              건강한 습관을 만들어가는 여정
            </p>
          </div>
          <button
            onClick={() => setShowEventInput(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 16px',
              background: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
              border: 'none',
              borderRadius: '12px',
              color: 'white',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(236, 72, 153, 0.4)',
              transition: 'all 0.2s ease',
            }}
          >
            <Heart size={18} />
            기념일/휴가
          </button>
        </div>

        {/* Stats Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '12px',
          marginBottom: '24px',
        }}>
          {ROUTINES.map(routine => {
            const Icon = routine.icon;
            const count = Object.values(routineChecks).filter(r => r[routine.id]).length;
            return (
              <div key={routine.id} style={{
                background: 'rgba(255, 255, 255, 0.7)',
                borderRadius: '16px',
                padding: '16px',
                border: '1px solid rgba(5, 150, 105, 0.2)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: `${routine.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '12px',
                }}>
                  {Icon ? (
                    <Icon size={20} style={{ color: routine.color }} />
                  ) : (
                    <span style={{ fontSize: '14px', fontWeight: '700', color: routine.color }}>P</span>
                  )}
                </div>
                <div style={{ fontSize: '24px', fontWeight: '700', color: routine.color }}>
                  {count}
                </div>
                <div style={{ fontSize: '11px', color: '#374151', lineHeight: '1.4' }}>{routine.desc}</div>
              </div>
            );
          })}
        </div>

        {/* Month Navigation */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
          padding: '16px 20px',
          background: 'rgba(255, 255, 255, 0.7)',
          borderRadius: '16px',
          border: '1px solid rgba(5, 150, 105, 0.2)',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
        }}>
          <button onClick={prevMonth} style={{
            background: 'rgba(5, 150, 105, 0.1)',
            border: 'none',
            borderRadius: '10px',
            padding: '10px',
            cursor: 'pointer',
            color: '#059669',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <ChevronLeft size={20} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Calendar size={20} style={{ color: '#059669' }} />
            <span style={{ fontSize: '18px', fontWeight: '600', color: '#1F2937' }}>
              {currentMonth.getFullYear()}년 {currentMonth.getMonth() + 1}월
            </span>
            <span style={{
              padding: '4px 12px',
              background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600',
              color: 'white',
            }}>
              달성률 {stats.rate}%
            </span>
          </div>
          <button onClick={nextMonth} style={{
            background: 'rgba(5, 150, 105, 0.1)',
            border: 'none',
            borderRadius: '10px',
            padding: '10px',
            cursor: 'pointer',
            color: '#059669',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Calendar Grid */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.6)',
          borderRadius: '20px',
          padding: '20px',
          border: '1px solid rgba(5, 150, 105, 0.15)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
        }}>
          {/* Day Headers */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: '8px',
            marginBottom: '12px',
          }}>
            {['일', '월', '화', '수', '목', '금', '토'].map((day, i) => (
              <div key={day} style={{
                textAlign: 'center',
                fontSize: '13px',
                fontWeight: '600',
                color: i === 0 ? '#DC2626' : i === 6 ? '#2563EB' : '#374151',
                padding: '8px 0',
              }}>
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: '8px',
          }}>
            {days.map((day, index) => {
              if (!day) return <div key={`empty-${index}`} />;
              
              const dateKey = formatDateKey(day);
              const shift = schedule[dateKey];
              const shiftInfo = shift ? SHIFT_TYPES[shift] : null;
              const completionRate = getCompletionRate(dateKey);
              const isToday = dateKey === today;
              const ShiftIcon = shiftInfo?.icon;
              const event = events[dateKey];
              
              return (
                <div
                  key={dateKey}
                  onClick={() => setSelectedDate(selectedDate === dateKey ? null : dateKey)}
                  style={{
                    minHeight: '120px',
                    background: isToday 
                      ? 'linear-gradient(135deg, rgba(5, 150, 105, 0.2) 0%, rgba(16, 185, 129, 0.15) 100%)'
                      : selectedDate === dateKey
                        ? 'rgba(5, 150, 105, 0.1)'
                        : shift === 'E'
                          ? 'rgba(55, 48, 107, 0.15)'
                          : 'rgba(255, 255, 255, 0.5)',
                    borderRadius: '14px',
                    padding: '8px',
                    cursor: 'pointer',
                    border: isToday 
                      ? '2px solid #059669'
                      : selectedDate === dateKey
                        ? '2px solid #10B981'
                        : shift === 'E'
                          ? '1px solid rgba(99, 102, 241, 0.3)'
                          : '1px solid rgba(5, 150, 105, 0.1)',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Progress Bar */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'rgba(5, 150, 105, 0.1)',
                  }}>
                    <div style={{
                      width: `${completionRate * 100}%`,
                      height: '100%',
                      background: completionRate === 1 
                        ? 'linear-gradient(90deg, #059669, #10B981)'
                        : 'linear-gradient(90deg, #34D399, #6EE7B7)',
                      transition: 'width 0.3s ease',
                    }} />
                  </div>

                  {/* Date & Shift */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                    flexShrink: 0,
                  }}>
                    <span style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: day.getDay() === 0 ? '#DC2626' : day.getDay() === 6 ? '#2563EB' : '#1F2937',
                    }}>
                      {day.getDate()}
                    </span>
                    {shiftInfo && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '2px 8px',
                        background: shiftInfo.bgColor,
                        borderRadius: '8px',
                      }}>
                        <ShiftIcon size={12} style={{ color: shiftInfo.color }} />
                        <span style={{ fontSize: '10px', fontWeight: '600', color: shiftInfo.color }}>
                          {shiftInfo.label}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Routine Icons */}
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '4px',
                    flex: 1,
                    alignItems: 'flex-start',
                    paddingBottom: '8px',
                  }}>
                    {ROUTINES.map(routine => {
                      const Icon = routine.icon;
                      const isChecked = routineChecks[dateKey]?.[routine.id];
                      return (
                        <div
                          key={routine.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleRoutine(dateKey, routine.id);
                          }}
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: isChecked ? routine.color : 'rgba(5, 150, 105, 0.15)',
                            transition: 'all 0.2s ease',
                            cursor: 'pointer',
                          }}
                        >
                          {Icon ? (
                            <Icon size={12} style={{ color: isChecked ? 'white' : '#374151' }} />
                          ) : (
                            <span style={{ 
                              fontSize: '10px', 
                              fontWeight: '700', 
                              color: isChecked ? 'white' : '#374151' 
                            }}>
                              {isChecked ? 'O' : 'X'}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Event Display */}
                  {event && (
                    <div 
                      onClick={(e) => {
                        e.stopPropagation();
                        openEditEvent(dateKey, event);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '3px 6px',
                        background: event.type === 'anniversary' 
                          ? 'linear-gradient(135deg, #EC4899, #F472B6)' 
                          : 'linear-gradient(135deg, #3B82F6, #60A5FA)',
                        borderRadius: '6px',
                        marginBottom: '6px',
                        cursor: 'pointer',
                      }}
                    >
                      {event.type === 'anniversary' ? (
                        <Heart size={10} style={{ color: 'white' }} />
                      ) : (
                        <Plane size={10} style={{ color: 'white' }} />
                      )}
                      <span style={{
                        fontSize: '8px',
                        fontWeight: '600',
                        color: 'white',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        maxWidth: '60px',
                      }}>
                        {event.text}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          marginTop: '20px',
          padding: '16px 20px',
          background: 'rgba(255, 255, 255, 0.6)',
          borderRadius: '12px',
          justifyContent: 'center',
          border: '1px solid rgba(5, 150, 105, 0.1)',
        }}>
          <div style={{ fontSize: '12px', color: '#374151', fontWeight: '600' }}>근무 유형:</div>
          {Object.entries(SHIFT_TYPES).map(([key, value]) => {
            const Icon = value.icon;
            return (
              <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{
                  padding: '4px 8px',
                  background: value.bgColor,
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}>
                  <Icon size={12} style={{ color: value.color }} />
                  <span style={{ fontSize: '11px', fontWeight: '600', color: value.color }}>{value.label}</span>
                </div>
                <span style={{ fontSize: '11px', color: '#374151' }}>({key})</span>
              </div>
            );
          })}
        </div>

        {/* Event Input Modal */}
        {showEventInput && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(4px)',
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)',
              borderRadius: '24px',
              padding: '28px',
              width: '90%',
              maxWidth: '400px',
              border: '1px solid rgba(236, 72, 153, 0.2)',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px',
              }}>
                <h2 style={{ fontSize: '20px', fontWeight: '700', margin: 0, color: '#1F2937' }}>
                  {editingEventDate ? '✏️ 기념일/휴가 수정' : '💖 기념일/휴가 추가'}
                </h2>
                <button
                  onClick={closeEventModal}
                  style={{
                    background: 'rgba(236, 72, 153, 0.1)',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '8px',
                    cursor: 'pointer',
                    color: '#EC4899',
                  }}
                >
                  <X size={20} />
                </button>
              </div>
              
              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '8px' }}>
                  시작일
                </label>
                <input
                  type="date"
                  value={eventStartDate}
                  onChange={(e) => setEventStartDate(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: 'rgba(255, 255, 255, 0.8)',
                    border: '1px solid rgba(236, 72, 153, 0.2)',
                    borderRadius: '10px',
                    fontSize: '14px',
                    color: '#1F2937',
                    outline: 'none',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '8px' }}>
                  종료일 <span style={{ fontSize: '11px', color: '#9CA3AF' }}>(휴가 등 기간이 있는 경우)</span>
                </label>
                <input
                  type="date"
                  value={eventEndDate}
                  onChange={(e) => setEventEndDate(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: 'rgba(255, 255, 255, 0.8)',
                    border: '1px solid rgba(236, 72, 153, 0.2)',
                    borderRadius: '10px',
                    fontSize: '14px',
                    color: '#1F2937',
                    outline: 'none',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '8px' }}>
                  유형 선택
                </label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => setEventType('anniversary')}
                    style={{
                      flex: 1,
                      padding: '12px',
                      background: eventType === 'anniversary' 
                        ? 'linear-gradient(135deg, #EC4899, #F472B6)' 
                        : 'rgba(255, 255, 255, 0.8)',
                      border: eventType === 'anniversary' 
                        ? 'none' 
                        : '1px solid rgba(236, 72, 153, 0.2)',
                      borderRadius: '10px',
                      color: eventType === 'anniversary' ? 'white' : '#374151',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                    }}
                  >
                    <Heart size={16} />
                    기념일
                  </button>
                  <button
                    onClick={() => setEventType('vacation')}
                    style={{
                      flex: 1,
                      padding: '12px',
                      background: eventType === 'vacation' 
                        ? 'linear-gradient(135deg, #3B82F6, #60A5FA)' 
                        : 'rgba(255, 255, 255, 0.8)',
                      border: eventType === 'vacation' 
                        ? 'none' 
                        : '1px solid rgba(59, 130, 246, 0.2)',
                      borderRadius: '10px',
                      color: eventType === 'vacation' ? 'white' : '#374151',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                    }}
                  >
                    <Plane size={16} />
                    휴가
                  </button>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '8px' }}>
                  내용 입력
                </label>
                <input
                  type="text"
                  value={eventText}
                  onChange={(e) => setEventText(e.target.value)}
                  placeholder="예: 결혼기념일, 여름휴가"
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: 'rgba(255, 255, 255, 0.8)',
                    border: '1px solid rgba(236, 72, 153, 0.2)',
                    borderRadius: '10px',
                    fontSize: '14px',
                    color: '#1F2937',
                    outline: 'none',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                {editingEventDate && (
                  <button
                    onClick={() => {
                      removeEvent(editingEventDate);
                      closeEventModal();
                    }}
                    style={{
                      flex: 1,
                      padding: '14px',
                      background: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid #EF4444',
                      borderRadius: '12px',
                      color: '#EF4444',
                      fontSize: '15px',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    삭제
                  </button>
                )}
                <button
                  onClick={addEvent}
                  style={{
                    flex: editingEventDate ? 2 : 1,
                    padding: '14px',
                    background: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
                    border: 'none',
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '15px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(236, 72, 153, 0.4)',
                  }}
                >
                  <Check size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                  {editingEventDate ? '수정하기' : '추가하기'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
