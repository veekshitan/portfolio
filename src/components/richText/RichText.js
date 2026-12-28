import React from "react";

// Renders text, showing anything wrapped in **double asterisks** in bold.
export default function RichText({ text }) {
  return (
    <>
      {text
        .split("**")
        .map((part, i) =>
          i % 2 === 1 ? <strong key={i}>{part}</strong> : part
        )}
    </>
  );
}
