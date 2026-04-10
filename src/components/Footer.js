import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-stone-100 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-sm text-stone-400">
          © {new Date().getFullYear()} Mohammed Mudassir. Designed & built with ❤️
        </p>
        <p className="font-mono text-xs text-stone-300">
          React.js · Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
