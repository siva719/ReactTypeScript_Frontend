import React from "react";
import "../styles/tasks.css";

interface TabsProps {
  selected: "my" | "all";
  onSelect: (tab: "my" | "all") => void;
}

const Tabs: React.FC<TabsProps> = ({ selected, onSelect }) => {
  return (
    <div className="tabs">
      <button
        className={selected === "my" ? "active" : ""}
        onClick={() => onSelect("my")}
      >
        My Tasks
      </button>
      <button
        className={selected === "all" ? "active" : ""}
        onClick={() => onSelect("all")}
      >
        All Tasks
      </button>
    </div>
  );
};

export default Tabs;