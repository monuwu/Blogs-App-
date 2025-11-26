import { useState, useEffect } from 'react';

function BlogDetails({ blogId, onNavigate, onBack }) {
  const [blog, setBlog] = useState(null);
  const [author, setAuthor] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [blogRes, commentsRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/posts/${blogId}`),
          fetch(`https://jsonplaceholder.typicode.com/posts/${blogId}/comments`)
        ]);
        
        if (!blogRes.ok || !commentsRes.ok) throw new Error('Failed to fetch data');
        
        const blogData = await blogRes.json();
        const commentsData = await commentsRes.json();
        
        setBlog(blogData);
        setComments(commentsData);
        
        const authorRes = await fetch(`https://jsonplaceholder.typicode.com/users/${blogData.userId}`);
        if (authorRes.ok) {
          const authorData = await authorRes.json();
          setAuthor(authorData);
        }
        
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (blogId) fetchData();
  }, [blogId]);

  if (loading) return <div className="loading">Loading blog details...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!blog) return <div className="error">Blog not found</div>;

  return (
    <div className="details-container">
      <div className="details-header">
        <button className="back-btn" onClick={onBack}>← Back to Blogs</button>
      </div>
      
      <div className="details-content">
        <h2>{blog.title}</h2>
        <p className="body-text">{blog.body}</p>
        
        {author && (
          <div className="author-section">
            <h3>Author Details</h3>
            <div className="author-card" onClick={() => onNavigate('userDetails', author.id)}>
              <p><strong>Name:</strong> {author.name}</p>
              <p><strong>Username:</strong> {author.username}</p>
              <p><strong>Email:</strong> {author.email}</p>
              <p className="click-hint">Click to view full profile</p>
            </div>
          </div>
        )}
        
        <div className="comments-section">
          <h3>Comments ({comments.length})</h3>
          {comments.map(comment => (
            <div key={comment.id} className="comment-card">
              <p className="comment-name">{comment.name}</p>
              <p className="comment-email">{comment.email}</p>
              <p className="comment-body">{comment.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogDetails;
