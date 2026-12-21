"use client";

export default function BackToTop() {
  return (
    <div className="back-to-top">
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <span aria-hidden="true">↑</span> Back to Top
      </button>
    </div>
  );
}
