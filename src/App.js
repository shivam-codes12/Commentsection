import React from "react";
import CommentSection from "./CommentSection";

const App = () => {
  return (
    <div className="app">
      <h1 className="app-title">🔥 Interactive Comment System</h1>
      <p className="app-subtitle">
        Engage with the community! Share your thoughts and reply to others.
      </p>
      <CommentSection />
      <footer className="app-footer">
        🚀 Built with ❤️ by Shivam Tripathi
      </footer>
    </div>
  );
};

export default App;
