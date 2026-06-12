import React, { useState } from 'react';

const INITIAL_TASKS = [
  {
    id: 1, done: false,
    label: 'Approve Q3 budget for Marcus',
    tag: 'urgent', tagLabel: 'Urgent',
    source: 'From email',
  },
  {
    id: 2, done: false,
    label: 'Confirm design review time with Jamie',
    tag: 'today', tagLabel: 'Today',
    source: 'From email',
  },
  {
    id: 3, done: false,
    label: 'Review Theo's vendor proposal',
    tag: 'week', tagLabel: 'This week',
    source: 'From email',
  },
  {
    id: 4, done: true,
    label: 'Send Q4 roadmap to leadership',
    tag: 'ai', tagLabel: 'AI suggested',
    source: 'Recurring',
  },
];

export default function TasksWidget() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const toggle = (id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
    );
  };

  const pending = tasks.filter(t => !t.done).length;

  return (
    <div className="widget-card">
      <div className="widget-header">
        <div className="widget-title-row">
          <span style={{ fontSize: 13 }}>✓</span>
          <span className="widget-title">Tasks</span>
        </div>
        <span className="widget-meta">{pending} pending</span>
      </div>

      <div className="tasks-list">
        {tasks.map(task => (
          <div
            key={task.id}
            className={`task-item${task.done ? ' done' : ''}`}
            onClick={() => toggle(task.id)}
          >
            <div className="task-check">{task.done ? '✓' : ''}</div>
            <div className="task-body">
              <div className="task-label">{task.label}</div>
              <div className="task-meta-row">
                <span className={`task-tag ${task.tag}`}>{task.tagLabel}</span>
                <span className="task-source">{task.source}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="tasks-footer">
        <button className="add-task-btn">+ Add a task</button>
      </div>
    </div>
  );
}
