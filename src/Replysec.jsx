import React from "react";

const Replysec = ({ reply }) => {
  return (
    <div className="reply-item">
      <div className="avatar small">U</div>
      <div className="reply-bubble">{reply}</div>
    </div>
  );
};

export default Replysec;
