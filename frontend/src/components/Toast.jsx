import React, { useEffect } from "react";

const Toast = ({ message, type = "success", duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={`toast toast-${type}`}>
      <div className="toast-content">
        {type === "success" && <span>✓</span>}
        {type === "error" && <span>✕</span>}
        {type === "info" && <span>ℹ</span>}
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Toast;
