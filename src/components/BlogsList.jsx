import { useState, useEffect } from 'react';

function BlogsList({ onNavigate, onBack }) {
  const [blogs, setBlogs] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('id');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [blogsRes, usersRes] = await Promise.all([
          fetch('https://jsonplaceholder.typicode.com/posts'),
          fetch('https://jsonplaceholder.typicode.com/users')
        ]);
        
        if (!blogsRes.ok || !usersRes.ok) throw new Error('Failed to fetch data');
        
        const blogsData = await blogsRes.json();
        const usersData = await usersRes.json();
        
        setBlogs(blogsData);
        setUsers(usersData);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getUserName = (userId) => {
    const user = users.find(u => u.id === userId);
    return user ? user.name : 'Unknown';
  };

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.body.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    if (sortBy === 'userId') return a.userId - b.userId;
    return a.id - b.id;
  });

  if (loading) return <div className="loading">Loading blogs...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="list-container">
      <div className="list-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <h2>All Blogs</h2>
      </div>
      
      <div className="controls">
        <input
          type="text"
          className="search-input"
          placeholder="Search blogs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="id">Sort by ID</option>
          <option value="title">Sort by Title</option>
          <option value="userId">Sort by Author</option>
        </select>
      </div>

      <div className="cards-grid">
        {sortedBlogs.map(blog => (
          <div key={blog.id} className="card" onClick={() => onNavigate('blogDetails', blog.id)}>
            <h3>{blog.title}</h3>
            <p className="snippet">{blog.body.substring(0, 100)}...</p>
            <p className="author">By: {getUserName(blog.userId)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogsList;
