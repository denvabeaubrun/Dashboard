import React from 'react';

export default function BriefingBar() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });

  return (
    <div className="briefing-bar">
      <span className="briefing-icon">✦</span>
      <span className="briefing-text">
        You have <strong>3 priority emails</strong>, a design review at 2 PM that needs prep, and 2 tasks due today.
        Marcus is waiting on budget sign-off before EOD.
      </span>
      <span className="briefing-date">{today}</span>
    </div>
  );
}
