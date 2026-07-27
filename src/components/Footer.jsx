import React from 'react';

export default function Footer() {
  return (
    <footer className="py-10 bg-slate-950 text-slate-400 text-center text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6">
        <p className="font-medium">© 2026 NorthPeak Digital. All rights reserved.</p>
        <p>
          <a 
            href="https://digitalheroesco.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sky-400 underline hover:text-sky-300 font-semibold transition"
          >
            Built for Digital Heroes Training Task
          </a>
        </p>
      </div>
    </footer>
  );
}