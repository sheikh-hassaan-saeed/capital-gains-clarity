import React from "react";

interface ToolLayoutProps {
  children: React.ReactNode;
}

const ToolLayout: React.FC<ToolLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col bg-background font-sans">
      <main className="flex-1">{children}</main>
    </div>
  );
};

export default ToolLayout;
