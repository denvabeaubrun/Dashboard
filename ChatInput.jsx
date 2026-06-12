import React, { useState } from 'react';

const RESPONSES = {
  default: "I'll look into that and get back to you in a moment.",
  email:   "You have 14 unread emails. 3 need your attention today — Marcus's budget sign-off is the most urgent.",
  calendar:"Your next meeting is the design review at 2 PM. I'd suggest reviewing the Figma prototype beforehand.",
  task:    "You have 3 pending tasks today. The Q3 budget approval is marked urgent.",
  summary: "Here's your day: budget sign-off needed by EOD, design review at 2 PM, vendor call at 4:30. Clear your inbox first.",
};

function getResponse(input) {
  const q = input.toLowerCase();
  if (q.includes('email') || q.includes('inbox')) return RESPONSES.email;
  if (q.includes('calendar') || q.includes('meeting') || q.includes('schedule')) return RESPONSES.calendar;
  if (q.includes('task') || q.includes('todo') || q.includes('to-do')) return RESPONSES.task;
  if (q.includes('summary') || q.includes('day') || q.includes('today')) return RESPONSES.summary;
  return RESPONSES.default;
}

export default function ChatInput() {
  const [value, setValue] = useState('');
  const [response, setResponse] = useState('');

  const send = () => {
    if (!value.trim()) return;
    setResponse(getResponse(value));
    setValue('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') send();
  };

  return (
    <>
      {response && (
        <div className="chat-response">
          <span className="chat-response-icon">✦</span>
          <span>{response}</span>
        </div>
      )}
      <div className="chat-bar">
        <div className="chat-input-wrap">
          <span className="chat-icon">✦</span>
          <input
            className="chat-input"
            placeholder="Ask alfred_ anything… (try 'summarize my day')"
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>
        <button className="chat-send" onClick={send}>›</button>
      </div>
    </>
  );
}
