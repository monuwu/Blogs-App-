import { useState } from 'react';
import Home from './components/Home';
import BlogsList from './components/BlogsList';
import BlogDetails from './components/BlogDetails';
import UsersList from './components/UsersList';
import UserDetails from './components/UserDetails';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const navigateTo = (view, id = null) => {
    setCurrentView(view);
    if (view === 'blogDetails') setSelectedBlogId(id);
    if (view === 'userDetails') setSelectedUserId(id);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onNavigate={navigateTo} />;
      case 'blogs':
        return <BlogsList onNavigate={navigateTo} onBack={() => navigateTo('home')} />;
      case 'blogDetails':
        return <BlogDetails blogId={selectedBlogId} onNavigate={navigateTo} onBack={() => navigateTo('blogs')} />;
      case 'users':
        return <UsersList onNavigate={navigateTo} onBack={() => navigateTo('home')} />;
      case 'userDetails':
        return <UserDetails userId={selectedUserId} onNavigate={navigateTo} onBack={() => navigateTo('users')} />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Blogs Application</h1>
        {currentView !== 'home' && (
          <button className="home-btn" onClick={() => navigateTo('home')}>
            Home
          </button>
        )}
      </header>
      <main className="app-main">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
