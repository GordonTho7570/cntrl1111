import React, { useState, useEffect } from 'react';
import PostList from './components/PostList';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []); 

  return (
    <div className="container">
      <header className="main-header">
        <h1>собес</h1>
        <p>Всего постов: {posts.length}</p>
      </header>

      <PostList items={posts} />
    </div>
  );
}

export default App;



