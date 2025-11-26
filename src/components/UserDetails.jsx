import { useState, useEffect } from 'react';

function UserDetails({ userId, onNavigate, onBack }) {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [userRes, postsRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
          fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
        ]);
        
        if (!userRes.ok || !postsRes.ok) throw new Error('Failed to fetch data');
        
        const userData = await userRes.json();
        const postsData = await postsRes.json();
        
        setUser(userData);
        setPosts(postsData);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (userId) fetchData();
  }, [userId]);

  if (loading) return <div className="loading">Loading user details...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!user) return <div className="error">User not found</div>;

  return (
    <div className="details-container">
      <div className="details-header">
        <button className="back-btn" onClick={onBack}>← Back to Users</button>
      </div>
      
      <div className="details-content">
        <h2>{user.name}</h2>
        
        <div className="user-info">
          <div className="info-section">
            <h3>Contact Information</h3>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Website:</strong> {user.website}</p>
          </div>
          
          <div className="info-section">
            <h3>Address</h3>
            <p>{user.address.street}, {user.address.suite}</p>
            <p>{user.address.city}, {user.address.zipcode}</p>
          </div>
          
          <div className="info-section">
            <h3>Company</h3>
            <p><strong>{user.company.name}</strong></p>
            <p>{user.company.catchPhrase}</p>
            <p className="company-bs">{user.company.bs}</p>
          </div>
        </div>
        
        <div className="posts-section">
          <h3>Posts by {user.name} ({posts.length})</h3>
          <div className="posts-list">
            {posts.map(post => (
              <div key={post.id} className="post-card" onClick={() => onNavigate('blogDetails', post.id)}>
                <h4>{post.title}</h4>
                <p>{post.body.substring(0, 100)}...</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;
