import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';
import UpdateTask from './UpdateTask';
import DeleteTask from './DeleteTask';
import './ReadTasks.css';

export default function ReadTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  useEffect(() => {
    const q = query(collection(db, 'tasks'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const tasksData = [];
      querySnapshot.forEach((doc) => {
        tasksData.push({ id: doc.id, ...doc.data() });
      });
      setTasks(tasksData);
      setLoading(false);
    }, (err) => {
      console.error("Error fetching tasks: ", err);
      setError('Failed to fetch tasks.');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredTasks = tasks.filter(task => {
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
    return matchesStatus && matchesPriority;
  });

  return (
    <div className="read-tasks-container">
      <div className="tasks-header">
        <h3 className="section-title">Tasks</h3>
        <div className="filters">
          <div className="filter-group">
            <label htmlFor="filter-status">Status</label>
            <select
              id="filter-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="filter-priority">Priority</label>
            <select
              id="filter-priority"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>
      </div>

      {loading && <div className="loading-spinner">Loading tasks...</div>}
      {error && <div className="error-message">{error}</div>}

      {!loading && filteredTasks.length === 0 && (
        <div className="no-tasks">
          <p>No tasks match the selected criteria.</p>
        </div>
      )}

      <div className="tasks-grid">
        {filteredTasks.map((task) => (
          <div key={task.id} className={`task-card priority-${task.priority.toLowerCase()} status-${task.status.toLowerCase().replace(/\s+/g, '-')}`}>
            <div className="task-card-header">
              <span className={`badge badge-priority priority-${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>
              <span className={`badge badge-status status-${task.status.toLowerCase().replace(/\s+/g, '-')}`}>
                {task.status}
              </span>
            </div>
            
            <h4 className="task-title">{task.title}</h4>
            <p className="task-desc">{task.description || <span className="empty-desc">No description provided</span>}</p>
            
            <div className="task-card-footer">
              <span className="task-date">
                {task.createdAt ? new Date(task.createdAt.seconds * 1000).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                }) : 'Saving...'}
              </span>
              <div className="task-actions">
                <button 
                  onClick={() => setEditingTask(task)} 
                  className="btn btn-secondary btn-sm"
                  aria-label={`Edit task ${task.title}`}
                >
                  Edit
                </button>
                <DeleteTask taskId={task.id} taskTitle={task.title} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingTask && (
        <UpdateTask 
          task={editingTask} 
          onClose={() => setEditingTask(null)} 
        />
      )}
    </div>
  );
}
