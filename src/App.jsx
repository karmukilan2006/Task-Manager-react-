import React from 'react';
import CreateTask from './components/CreateTask';
import ReadTasks from './components/ReadTasks';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-container">
          <svg className="app-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
          <h1>FireTask</h1>
        </div>
        <p className="app-tagline">Real-time Task Management powered by Firebase Firestore</p>
      </header>

      <main className="app-main">
        <aside className="app-sidebar">
          <CreateTask />
        </aside>
        <section className="app-content">
          <ReadTasks />
        </section>
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} FireTask. Built with React and Firebase.</p>
      </footer>
    </div>
  );
}

export default App;
