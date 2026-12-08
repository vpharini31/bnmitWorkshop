import { useState } from "react";
import {
  Cloud,
  Code2,
  Github,
  Rocket,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  Plus,
  RotateCcw,
} from "lucide-react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="page-shell">
      <nav className="navbar">
        <a className="brand" href="#home" aria-label="Azure Workshop home">
          <span className="brand-mark"><Cloud size={22} /></span>
          <span>COUNTER<span className="brand-light">APP</span></span>
        </a>
       
      </nav>

      
      <section className="counter-section" id="counter">
        <div className="section-heading">
          <div className="eyebrow"><span /> INTERACTIVE COMPONENT</div>
         
          <p>This counter runs in your browser using React state. Try clicking the button.</p>
        </div>
        <div className="counter-card">
          <div className="counter-icon"><Zap size={22} /></div>
          <span className="counter-label">YOUR CLICK COUNT</span>
          <div className="counter-value" aria-live="polite">{count}</div>
          <div className="counter-controls">
            <button className="primary-button" onClick={() => setCount((value) => value + 1)}>
              <Plus size={18} /> Add a click
            </button>
            <button className="reset-button" onClick={() => setCount(0)} aria-label="Reset counter">
              <RotateCcw size={17} /> Reset
            </button>
          </div>
          <p className="counter-hint">The number updates instantly — no page refresh needed.</p>
        </div>
      </section>


      <footer>
        <a className="brand footer-brand" href="#home"><span className="brand-mark"><Cloud size={19} /></span> Counter<span className="brand-light">App</span></a>
        <span>A Simple Counter App</span>
      </footer>
    </main>
  );
}

export default App;