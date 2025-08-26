import React from "react";

function LayoutComponent({ children }) {
  return (
    <div>
      <div className="m-auto w-[85vw] max-w-[1440px]">{children}</div>
    </div>
  );
}

export default LayoutComponent;
