function Home({ onNavigate }) {
  return (
    <div className="home-container">
      <h2>Welcome to Blogs Application</h2>
      <div className="home-buttons">
        <button className="primary-btn" onClick={() => onNavigate('blogs')}>
          View List of Blogs
        </button>
        <button className="primary-btn" onClick={() => onNavigate('users')}>
          View List of Users
        </button>
      </div>
    </div>
  );
}

export default Home;
