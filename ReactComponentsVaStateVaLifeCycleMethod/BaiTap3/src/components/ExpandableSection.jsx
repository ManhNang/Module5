import { useState } from "react";

function ExpandableSection({ expandLabel = "Xem thêm", collapseLabel = "Đóng", children }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <div>
      <button onClick={handleToggle} style={{ padding: "8px 14px", cursor: "pointer" }}>
        {isExpanded ? collapseLabel : expandLabel}
      </button>

      {isExpanded && (
        <div style={{ marginTop: "16px" }}>
          {children}
        </div>
      )}
    </div>
  );
}

export default ExpandableSection;