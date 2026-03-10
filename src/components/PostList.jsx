import React from 'react';
import PostCard from './PostCard';

const PostList = ({ items }) => {
  return (
    <div className="posts-grid">
      {items.map(post => (
        <PostCard key={post.id} data={post} />
      ))}
    </div>
  );
};

export default PostList;