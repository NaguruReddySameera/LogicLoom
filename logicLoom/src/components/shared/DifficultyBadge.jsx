import React from "react";

export default function DifficultyBadge({ difficulty }) {
  const styles = {
    Easy: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Medium: "bg-amber-100 text-amber-700 border-amber-200",
    Hard: "bg-rose-100 text-rose-700 border-rose-200",
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[difficulty] || styles.Easy}`}>
      {difficulty}
    </span>
  );
}