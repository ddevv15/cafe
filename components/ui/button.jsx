import React from "react";

export function Button({ className = "", children, ...props }) {
  return (
    <button
      className={className}
      type={props.type || "button"}
      {...props}
    >
      {children}
    </button>
  );
}




