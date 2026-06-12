import React from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import BriefingBar from './components/BriefingBar';
import InboxWidget from './components/InboxWidget';
import CalendarWidget from './components/CalendarWidget';
import TasksWidget from './components/TasksWidget';
import ChatInput from './components/ChatInput';

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />

      <div className="main-area">
        <BriefingBar />

        <div className="widget-grid">
          <InboxWidget />
          <CalendarWidget />
          <TasksWidget />
        </div>

        <ChatInput />
      </div>
    </div>
  );
}
