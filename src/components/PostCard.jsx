import React from 'react';

const PostCard = ({ data }) => {
  return (
    <div className="card">
      <small>User ID: {data.userId}</small>
      <h3>{data.title}</h3>
      <p>{data.body}</p>
    </div>
  );
};

export default PostCard;