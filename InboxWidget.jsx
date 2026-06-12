import React, { useState } from 'react';

const INITIAL_EMAILS = [
  {
    id: 1, priority: 'urgent',
    initials: 'MR', avatarColor: 'red',
    sender: 'Marcus Rivera', time: '9:41 AM',
    subject: 'Q3 budget sign-off — need by EOD',
    summary: 'Waiting on your approval to release the $40K allocation. Finance closes the books tonight.',
    taskLabel: 'Approve Q3 budget for Marcus',
  },
  {
    id: 2, priority: 'high',
    initials: 'JL', avatarColor: 'amber',
    sender: 'Jamie Lee', time: '8:17 AM',
    subject: 'Design review rescheduled — new time?',
    summary: 'Wednesday session is moving. She's flexible Thu or Fri afternoon, needs confirmation by tomorrow.',
    taskLabel: 'Confirm design review time with Jamie',
  },
  {
    id: 3, priority: 'normal',
    initials: 'TP', avatarColor: 'green',
    sender: 'Theo Park', time: 'Yesterday',
    subject: 'New vendor proposal attached',
    summary: 'Sent Figma file and pricing deck for the rebrand. No urgency — worth a look before Monday.',
    taskLabel: 'Review vendor proposal from Theo',
  },
];

export default function InboxWidget() {
  const [emails, setEmails] = useState(INITIAL_EMAILS);
  const [tasks, setTasks] = useState({});

  const makeTask = (email) => {
    setEmails(prev => prev.filter(e => e.id !== email.id));
    setTasks(prev => ({ ...prev, [email.id]: email.taskLabel }));
  };

  const dismiss = (id) => {
    setEmails(prev => prev.filter(e => e.id !== id));
  };

  const taskEntries = Object.entries(tasks);

  return (
    <div className="widget-card widget-inbox">
      <div className="widget-header">
        <div className="widget-title-row">
          <span style={{ fontSize: 13 }}>✉</span>
          <span className="widget-title">Inbox Digest</span>
        </div>
        <span className="widget-meta">Updated just now</span>
      </div>

      <div className="inbox-ai-bar">
        <span className="ai-spark">✦</span>
        <span className="ai-summary-text">
          3 emails need your attention. One is time-sensitive — Marcus is waiting on Q3 sign-off before EOD.
        </span>
      </div>

      <div className="email-list">
        {taskEntries.map(([id, label]) => (
          <div key={`task-${id}`} className="task-confirm-row">
            <div className="tc-check">✓</div>
            <div>
              <div className="tc-label">Task created</div>
              <div className="tc-sub">{label}</div>
            </div>
          </div>
        ))}

        {emails.map(email => (
          <div key={email.id} className={`email-row ${email.priority}`}>
            <div className="email-top-row">
              <div className="email-sender-group">
                <div className={`e-avatar ${email.avatarColor}`}>{email.initials}</div>
                <span className="e-sender">{email.sender}</span>
              </div>
              <span className="e-time">{email.time}</span>
            </div>
            <div className="e-subject">{email.subject}</div>
            <div className="e-summary">{email.summary}</div>
            <div className="e-actions">
              <button className="e-btn primary" onClick={() => makeTask(email)}>→ Make task</button>
              <button className="e-btn">Reply</button>
              <button className="e-btn" onClick={() => dismiss(email.id)}>Dismiss</button>
            </div>
          </div>
        ))}
      </div>

      <div className="inbox-footer">
        <span className="inbox-count"><span>14</span> more not shown</span>
        <button className="view-all-btn">View all inbox ›</button>
      </div>
    </div>
  );
}
