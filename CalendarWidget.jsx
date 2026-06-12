import React from 'react';

const meetings = [
  {
    id: 1, time: '10:00', dotColor: 'blue', now: false,
    title: 'Weekly standup',
    aiNote: 'Sprint velocity is down 20% — worth flagging.',
    guests: ['Dev team', '+4'],
  },
  {
    id: 2, time: '2:00 PM', dotColor: 'accent', now: true,
    title: 'Design review — Q4 onboarding',
    aiNote: 'Jamie rescheduled this. Bring the latest Figma prototype.',
    guests: ['Jamie L.', 'Priya K.'],
  },
  {
    id: 3, time: '4:30 PM', dotColor: 'green', now: false,
    title: 'Vendor call — rebrand scope',
    aiNote: 'Theo sent pricing deck. Review it before this call.',
    guests: ['Theo P.'],
  },
  {
    id: 4, time: 'Tomorrow', dotColor: 'amber', now: false,
    title: 'Finance sync — Q3 close',
    aiNote: 'Marcus's budget sign-off will come up here if not resolved today.',
    guests: ['Marcus R.', 'Finance'],
  },
];

export default function CalendarWidget() {
  return (
    <div className="widget-card">
      <div className="widget-header">
        <div className="widget-title-row">
          <span style={{ fontSize: 13 }}>◷</span>
          <span className="widget-title">Today's Calendar</span>
        </div>
        <span className="widget-meta">4 events</span>
      </div>

      <div className="cal-list">
        {meetings.map(m => (
          <div key={m.id} className={`cal-item${m.now ? ' now' : ''}`}>
            <div className="cal-time-col">
              <div className="cal-time">{m.time}</div>
              {m.now && <div className="cal-now-badge">Now</div>}
            </div>
            <div className={`cal-dot ${m.dotColor}`} />
            <div className="cal-body">
              <div className="cal-title">{m.title}</div>
              <div className="cal-ai-note">{m.aiNote}</div>
              <div className="cal-guests">
                {m.guests.map(g => (
                  <span key={g} className="guest-chip">{g}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
