import React, { useState } from 'react';
import { doc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import './DeleteTask.css';

export default function DeleteTask({ taskId, taskTitle }) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDelete = async () => {
    setLoading(true);
    setError('');
    try {
      const taskRef = doc(db, 'tasks', taskId);
      await deleteDoc(taskRef);
    } catch (err) {
      console.error("Error deleting document: ", err);
      setError('Failed to delete.');
      setLoading(false);
      setIsConfirming(false);
    }
  };

  if (isConfirming) {
    return (
      <div className="delete-confirm-container">
        {error && <span className="error-message">{error}</span>}
        <span className="confirm-text">Delete?</span>
        <div className="confirm-buttons">
          <button 
            onClick={handleDelete} 
            className="btn btn-danger btn-xs"
            disabled={loading}
          >
            {loading ? '...' : 'Yes'}
          </button>
          <button 
            onClick={() => setIsConfirming(false)} 
            className="btn btn-secondary btn-xs"
            disabled={loading}
          >
            No
          </button>
        </div>
      </div>
    );
  }

  return (
    <button 
      onClick={() => setIsConfirming(true)} 
      className="btn btn-danger btn-sm"
      aria-label={`Delete task ${taskTitle}`}
    >
      Delete
    </button>
  );
}
