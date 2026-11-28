import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [complaint, setComplaint] = React.useState("");
  const [category, setCategory] = React.useState("Other");
  const [tickets, setTickets] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem("bolta-tickets") || "[]"); }
    catch { return []; }
  });
  const [notice, setNotice] = React.useState("");

  function detectCategory(text) {
    const t = text.toLowerCase();
    if (/garbage|waste|trash|ಕಸ/.test(t)) return "Garbage";
    if (/pothole|road|ರಸ್ತೆ/.test(t)) return "Roads";
    if (/water|leak|pipe|ನೀರು/.test(t)) return "Water";
    if (/drain|sewage|ಕಾಲುವೆ/.test(t)) return "Drainage";
    if (/light|streetlight|lamp/.test(t)) return "Streetlights";
    return "Other";
  }

  function startVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setNotice("Voice recognition isn't supported in this browser. Please type your complaint.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "kn-IN";
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setComplaint(text);
      setCategory(detectCategory(text));
      setNotice("Voice captured. Please review and submit.");
    };
    recognition.onerror = () => setNotice("Couldn't capture voice. Try again or type your complaint.");
    recognition.start();
  }

  function submitComplaint(e) {
    e.preventDefault();
    if (!complaint.trim()) return setNotice("Please enter or speak a complaint first.");
    const ticket = {
      id: "BW-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      complaint: complaint.trim(),
      category,
      status: "Received",
      createdAt: new Date().toLocaleString()
    };
    const updated = [ticket, ...tickets];
    setTickets(updated);
    localStorage.setItem("bolta-tickets", JSON.stringify(updated));
    setComplaint("");
    setNotice("Complaint submitted. Your ticket ID is " + ticket.id);
  }

  function updateStatus(id, status) {
    const updated = tickets.map(t => t.id === id ? { ...t, status } : t);
    setTickets(updated);
    localStorage.setItem("bolta-tickets", JSON.stringify(updated));
  }

  return <main>
    <header><div className="brand"><span className="logo">BW</span><div><strong>Bolta Ward</strong><small>Your voice. Your ward.</small></div></div><span className="tag">Civic Services • Prototype</span></header>
    <section className="hero">
      <div><p className="eyebrow">LOCAL ISSUES, HEARD LOUDER</p><h1>Speak up for<br/><em>your neighbourhood.</em></h1><p className="intro">Report civic problems in your own words. Track your complaint from submission to resolution.</p></div>
      <div className="hero-card"><div className="wave">〰</div><p>Every voice can<br/>make a difference.</p><small>Kannada • English • More languages</small></div>
    </section>
    <section className="content">
      <form className="panel" onSubmit={submitComplaint}>
        <div className="panel-head"><div><p className="eyebrow">CITIZEN PORTAL</p><h2>Report an issue</h2></div><span className="step">01 / REPORT</span></div>
        <label htmlFor="complaint">What is happening in your area?</label>
        <textarea id="complaint" rows="5" placeholder="Describe the issue or use the microphone…" value={complaint} onChange={e => {setComplaint(e.target.value); setCategory(detectCategory(e.target.value));}} />
        <div className="actions"><button type="button" className="secondary" onClick={startVoice}>🎙 Speak complaint</button><label className="category">Category <select value={category} onChange={e => setCategory(e.target.value)}><option>Other</option><option>Garbage</option><option>Roads</option><option>Water</option><option>Drainage</option><option>Streetlights</option></select></label></div>
        <button className="primary" type="submit">Submit complaint <span>→</span></button>
        {notice && <p className="notice" role="status">{notice}</p>}
        <p className="privacy">Demo prototype: tickets are saved in this browser only.</p>
      </form>
      <aside className="panel dashboard"><div className="panel-head"><div><p className="eyebrow">WARD DASHBOARD</p><h2>Complaint tracker</h2></div><span className="count">{tickets.length}</span></div>
        {tickets.length === 0 ? <div className="empty"><span>✦</span><h3>No complaints yet</h3><p>Submitted complaints will appear here for the demo.</p></div> :
        <div className="ticket-list">{tickets.map(t => <article className="ticket" key={t.id}><div className="ticket-top"><strong>{t.category}</strong><span className="status">{t.status}</span></div><p>{t.complaint}</p><small>{t.id} · {t.createdAt}</small><select aria-label={"Update status for " + t.id} value={t.status} onChange={e => updateStatus(t.id, e.target.value)}><option>Received</option><option>In Progress</option><option>Resolved</option></select></article>)}</div>}
      </aside>
    </section>
    <footer><span>Bolta Ward</span><span>Voice-first civic reporting · Hackathon prototype</span></footer>
  </main>;
}
createRoot(document.getElementById("root")).render(<App />);