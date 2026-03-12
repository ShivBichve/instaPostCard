import React, { useState } from "react";

function PostCard({ post }) {

  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const handleComment = (e) => {
    e.preventDefault();

    if (comment.trim() === "") return;

    setComments([...comments, comment]);
    setComment("");
  };

  return (
    <div className="card">

      <div className="cardHeader">
        <div className="avatar"></div>
        <span>{post.username}</span>
      </div>

      <img src={post.image} alt="post" className="postImage" />

      <div className="actions">
        <button onClick={() => setLiked(!liked)}>
          {liked ? "❤️ Liked" : "🤍 Like"}
        </button>
      </div>

      <p className="caption">
        <strong>{post.username}</strong> {post.caption}
      </p>

      <div className="comments">
        {comments.map((c, index) => (
          <p key={index}>💬 {c}</p>
        ))}
      </div>

      <form onSubmit={handleComment} className="commentForm">
        <input
          type="text"
          placeholder="Add a comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button type="submit">Post</button>
      </form>

    </div>
  );
}

export default PostCard;