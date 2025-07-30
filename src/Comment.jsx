import React, { useState } from "react";
import Replysec from "./Replysec";

const Comment = ({ comment, replys }) => {
  const [replyBox, setReplyBox] = useState(false);
  const [showReplies, setShowReplies] = useState(false);
  const [reply, setReply] = useState("");

  const addReply = () => {
    if (reply.trim() !== "") {
      replys.push(reply);
      setReply("");
      setReplyBox(false);
    }
  };

  return (
    <div className="modern-comment">
      <div className="avatar">S</div>
      <div className="content">
        <p className="text">{comment}</p>

        <div className="actions">
          <span onClick={() => setReplyBox(!replyBox)}>Reply</span>
          {replys.length > 0 && (
            <span onClick={() => setShowReplies(!showReplies)}>
              {showReplies ? "Hide Replies" : `Show Replies (${replys.length})`}
            </span>
          )}
        </div>

        {replyBox && (
          <div className="reply-box">
            <input
              type="text"
              value={reply}
              placeholder="Write a reply..."
              onChange={(e) => setReply(e.target.value)}
            />
            <button onClick={addReply}>Send</button>
          </div>
        )}

        {showReplies && (
          <div className="reply-list">
            {replys.map((r, i) => (
              <Replysec key={i} reply={r} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Comment;
