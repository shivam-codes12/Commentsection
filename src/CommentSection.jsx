import React, { useState } from "react";
import Comment from "./Comment";

const CommentSection = () => {
  const [allComments, setAllComments] = useState([]);
  const [comment, setComment] = useState("");

  const addComment = () => {
    if (comment.trim() !== "") {
      setAllComments([{ comment, replys: [] }, ...allComments]); // newest on top
      setComment("");
    }
  };

  return (
    <div className="modern-comment-container">
      <h2 className="modern-title">💬 Discussion</h2>

      {/* Comments */}
      <div className="modern-comments-list">
        {allComments.length === 0 && (
          <p className="empty-text">No comments yet. Be the first!</p>
        )}
        {allComments.map((e, i) => (
          <Comment key={i} comment={e.comment} replys={e.replys} />
        ))}
      </div>

      {/* Input at Bottom */}
      <div className="modern-input-box">
        <input
          type="text"
          value={comment}
          placeholder="Share your thoughts..."
          onChange={(e) => setComment(e.target.value)}
        />
        <button onClick={addComment}>Post</button>
      </div>
    </div>
  );
};

export default CommentSection;
