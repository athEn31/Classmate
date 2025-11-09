import React from "react";
import { motion } from "framer-motion";

// Placeholder imports for icons, Excalidraw, MathJax, etc.
// import { Excalidraw } from "@excalidraw/excalidraw";
// import { MathJax } from "better-react-mathjax";

const accentBlue = "#2563EB";

const LiveTutoringSessionPage = () => {
  return (
    <div className="min-h-screen w-full bg-white text-gray-800 font-inter flex flex-col">
      {/* Top Bar: Session Info & Controls */}
      <header className="flex items-center justify-between px-4 py-2 border-b bg-white/80 backdrop-blur z-20 sticky top-0">
        <div className="flex items-center gap-3">
          <span className="text-xl font-merriweather font-bold text-[${accentBlue}]">STEMQuiz Live</span>
          <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Session: <span className="font-semibold">#12345</span></span>
          <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded flex items-center gap-1">
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span> Connected
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 text-sm">Start Session</button>
          <button className="px-3 py-1 rounded bg-red-500 hover:bg-red-600 text-white text-sm">End</button>
        </div>
      </header>

      {/* Main 3-Section Grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[18rem_1fr_22rem] h-[calc(100vh-48px)]">
        {/* Sidebar: Participants & Tools */}
        <aside className="bg-white border-r flex flex-col p-3 gap-4 min-w-[16rem] max-w-xs overflow-y-auto" aria-label="Sidebar">
          {/* Participants */}
          <section>
            <h2 className="font-merriweather text-lg mb-2">Participants</h2>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span className="font-semibold">You (Student)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Dr. Tutor (Expert)</span>
              </li>
            </ul>
          </section>
          {/* Subject Tools (Collapsible) */}
          <section>
            <details open className="mb-2">
              <summary className="cursor-pointer font-semibold">Math Tools</summary>
              <div className="pl-3 mt-1 space-y-1">
                <button className="w-full text-left text-sm py-1 hover:bg-blue-50 rounded">Grid Lines</button>
                <button className="w-full text-left text-sm py-1 hover:bg-blue-50 rounded">Equation Tool (MathJax)</button>
              </div>
            </details>
            <details className="mb-2">
              <summary className="cursor-pointer font-semibold">Physics Tools</summary>
              <div className="pl-3 mt-1 space-y-1">
                <button className="w-full text-left text-sm py-1 hover:bg-blue-50 rounded">Ruler</button>
                <button className="w-full text-left text-sm py-1 hover:bg-blue-50 rounded">Protractor</button>
                <button className="w-full text-left text-sm py-1 hover:bg-blue-50 rounded">Vector Arrow</button>
              </div>
            </details>
            <details>
              <summary className="cursor-pointer font-semibold">Chemistry Tools</summary>
              <div className="pl-3 mt-1 space-y-1">
                <button className="w-full text-left text-sm py-1 hover:bg-blue-50 rounded">Molecular Drawer</button>
              </div>
            </details>
          </section>
          {/* Session Controls */}
          <section className="mt-4 border-t pt-3 space-y-2">
            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">Record Session</button>
            <button className="w-full bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300 transition">Save Snapshot</button>
          </section>
        </aside>

        {/* Center: Whiteboard */}
        <main className="relative flex flex-col bg-gray-50 overflow-hidden" aria-label="Whiteboard">
          {/* Floating Toolbar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="absolute left-1/2 -translate-x-1/2 top-4 z-20 flex gap-2 bg-white/90 shadow-lg rounded-full px-4 py-2 border">
            {/* Tool icons (placeholders) */}
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Pencil">✏️</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Eraser">🧽</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Line">/</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Rectangle">▭</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Circle">◯</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Arrow">➔</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Text">T</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Sticky Note">🗒️</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Image Upload">🖼️</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Undo">↺</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Redo">↻</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Zoom In">＋</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Zoom Out">－</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Export PNG">🖨️</button>
            <button className="p-2 rounded hover:bg-blue-100" aria-label="Share Link">🔗</button>
          </motion.div>
          {/* Whiteboard Canvas Placeholder */}
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full h-full max-w-5xl max-h-[80vh] bg-white border rounded-lg shadow-inner flex items-center justify-center">
              {/* Excalidraw/Canvas would go here */}
              <span className="text-gray-400 text-lg">[ Collaborative Whiteboard Placeholder ]</span>
            </div>
          </div>
          {/* Collaborative cursors (placeholder) */}
          <div className="absolute bottom-4 left-4 flex gap-2">
            <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-bold">AS</span>
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">DT</span>
          </div>
        </main>

        {/* Right Panel: Chat & Video */}
        <aside className="bg-white border-l flex flex-col p-3 gap-4 min-w-[18rem] max-w-lg overflow-y-auto" aria-label="Chat and Video Panel">
          {/* Video Tiles */}
          <section className="flex gap-2 mb-2">
            <div className="w-20 h-14 bg-gray-200 rounded-md flex items-center justify-center text-gray-500">Video 1</div>
            <div className="w-20 h-14 bg-gray-200 rounded-md flex items-center justify-center text-gray-500">Video 2</div>
            <button className="ml-auto px-2 py-1 bg-gray-100 rounded hover:bg-gray-200 text-xs">Toggle Layout</button>
          </section>
          {/* Chat Area */}
          <section className="flex-1 flex flex-col">
            <div className="flex-1 bg-gray-50 p-2 rounded mb-2 overflow-y-auto">
              {/* Chat messages placeholder */}
              <div className="text-gray-400 text-sm">Chat messages will appear here...</div>
            </div>
            <form className="flex items-center gap-2">
              <input type="text" className="flex-1 p-2 border rounded focus:ring-2 focus:ring-blue-400" placeholder="Type a message... (Markdown & $LaTeX$ supported)" aria-label="Chat input" />
              <button type="submit" className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700">Send</button>
            </form>
            <div className="flex gap-2 mt-2">
              <button className="flex-1 bg-yellow-400 text-white py-2 rounded hover:bg-yellow-500">Raise Hand 👋</button>
              <button className="flex-1 bg-purple-600 text-white py-2 rounded hover:bg-purple-700">Ask AI to Explain</button>
            </div>
            <div className="flex gap-2 mt-2">
              <button className="flex-1 bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300">Attach File</button>
              <button className="flex-1 bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300">Share Image</button>
            </div>
          </section>
          {/* Notes Panel (collapsible placeholder) */}
          <details className="mt-2">
            <summary className="font-semibold cursor-pointer">Notes Panel</summary>
            <div className="mt-2 bg-gray-50 p-2 rounded">
              <textarea className="w-full h-20 p-2 border rounded mb-2" placeholder="Write notes in Markdown..." />
              <div className="flex gap-2">
                <button className="flex-1 bg-blue-100 text-blue-700 py-1 rounded hover:bg-blue-200 text-xs">Copy to Clipboard</button>
                <button className="flex-1 bg-blue-100 text-blue-700 py-1 rounded hover:bg-blue-200 text-xs">Export Notes</button>
              </div>
            </div>
          </details>
        </aside>
      </div>
      {/* Toast notifications placeholder */}
      <div className="fixed bottom-4 right-4 z-50">
        {/* Toasts would appear here */}
      </div>
    </div>
  );
};

export default LiveTutoringSessionPage;
