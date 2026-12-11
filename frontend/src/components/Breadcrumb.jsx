import React from "react";

const Breadcrumb = ({ items }) => {
  return (
    <nav className="breadcrumb">
      {items.map((item, index) => (
        <div key={index} className="breadcrumb-item">
          {item.active ? (
            <span className="breadcrumb-text">{item.label}</span>
          ) : (
            <button className="breadcrumb-link" onClick={item.onClick}>
              {item.label}
            </button>
          )}
          {index < items.length - 1 && <span className="breadcrumb-separator">/</span>}
        </div>
      ))}
    </nav>
  );
};

export default Breadcrumb;
