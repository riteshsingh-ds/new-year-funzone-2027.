import React, { useEffect, useMemo, useRef, useState } from "react";
import { Bot, CalendarDays, Check, ChevronRight, Copy, Flame, Gift, Heart, MessageCircle, Mic, MicOff, Music2, Send, Sparkles, Star, Volume2, VolumeX, WandSparkles, X } from "lucide-react";

const initialMessages = [
  { role: "assistant", text: "Hello brooo! 👋 I'm Rishab Sharma. What's your name? And welcome to New Year FunZone 2027! 🎉" }
];

function getCountdown() {
  const target = new Date("2027-01-01T00:00:00");
  const now = new Date();
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

function App() {
  const [countdown, setCountdown] = useState(getCountdown);
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [visitorName, setVisitorName] = useState("");
  const [busy, setBusy] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [listening, setListening] = useState(false);
  const [joke, setJoke] = useState("Why did the calendar get promoted? It had a lot of dates! 😂");
  const [goal, setGoal] = useState("");
  const [goals, setGoals] = useState([]);
  const [wheelResult, setWheelResult] = useState("");
  const [surprise, setSurprise] = useState("");
  const [musicOn, setMusicOn] = useState(false);
  const [toast, setToast] = useState("");
  const chatEnd = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setCountdown(getCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, busy]);

  const speak = (text) => {
    if (!voiceOn || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 1.03;
    utterance.pitch = 1.12;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => /en-IN/i.test(v.lang)) || voices.find(v => /en/i.test(v.lang));
    if (preferred) utterance.voice = preferred;
    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = async (text = draft) => {
    const clean = text.trim();
    if (!clean || busy) return;
    const next = [...messages, { role: "user", text: clean }];
    setMessages(next);
    setDraft("");
    setBusy(true);

    const nameMatch = clean.match(/(?:my name is|i am|i'm|mera naam)\s+([a-z][a-z .'-]{1,70})/i);
    let name = visitorName;
    if (nameMatch) {
      name = nameMatch[1].trim().replace(/[.!?]+$/, "");
      setVisitorName(name);
    }
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, visitorName: name })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Chat request failed");
      const reply = data.reply;
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
      speak(reply);
    } catch (error) {
      const fallback = error.message.includes("GEMINI_API_KEY")
        ? "Papa ji 😄 My AI brain isn't connected yet! Add your Gemini API key in Vercel settings, then redeploy."
        : "Oops bro, my party network is dancing too hard 😂 Please try again in a moment.";
      setMessages(prev => [...prev, { role: "assistant", text: fallback }]);
      speak(fallback);
    } finally {
      setBusy(false);
    }
  };

  const startVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setToast("Voice input works best in Chrome on Android or desktop.");
      setTimeout(() => setToast(""), 3000);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setDraft(transcript);
      setListening(false);
      sendMessage(transcript);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const spinWheel = () => {
    const options = ["Dance for 20 seconds 💃", "Send a friend a compliment ❤️", "Take a funny selfie 🤳", "Tell your best 2026 memory ✨", "Do 5 jumping jacks ⚡", "Make a 2027 promise 🎯"];
    setWheelResult(options[Math.floor(Math.random() * options.length)]);
  };
  const surpriseBox = () => {
    const options = ["Your 2027 will be full of bold ideas. Keep building! 🚀", "A new opportunity is closer than you think. Stay curious! 🌟", "Make someone smile today. That's your little superpower. ❤️", "This year, turn one big idea into a real project! 💻"];
    setSurprise(options[Math.floor(Math.random() * options.length)]);
  };
  const addGoal = () => {
    if (!goal.trim()) return;
    setGoals(prev => [...prev, goal.trim()]);
    setGoal("");
  };
  const copyGreeting = async () => {
    const text = "🎉 Happy New Year 2027! Join me at New Year FunZone 2027 and meet Rishab Sharma, the funny AI boy! ✨";
    try { await navigator.clipboard.writeText(text + " " + window.location.href); setToast("Greeting copied! Share it with your friends 🎊"); }
    catch { setToast(text); }
    setTimeout(() => setToast(""), 3500);
  };
  const randomJoke = () => {
    const jokes = [
      "Why did the calendar get promoted? It had a lot of dates! 😂",
      "My 2027 resolution is 4K. Full clarity, no buffering! 📺",
      "I told my Wi-Fi we need space. Now it won't connect. 📶",
      "Why do programmers love New Year? They get to start with a clean slate. 💻",
      "2026 called. It wants its unfinished tasks back. Too late! 😂"
    ];
    setJoke(jokes[Math.floor(Math.random() * jokes.length)]);
  };

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-icon"><Sparkles size={19}/></span><span>FUNZONE<span className="brand-year">2027</span></span></a>
        <nav><a href="#games">Games</a><a href="#rishab">Meet Rishab</a><a href="#goals">My Goals</a></nav>
        <button className="sound-toggle" onClick={() => { setVoiceOn(v => !v); if (voiceOn) window.speechSynthesis?.cancel(); }} aria-label="Toggle voice">{voiceOn ? <Volume2 size={17}/> : <VolumeX size={17}/>}<span>{voiceOn ? "Voice on" : "Voice off"}</span></button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot"/> THE PARTY STARTS HERE</div>
            <h1>Make some<br/><span>2027</span> magic<span className="sparkle">✦</span></h1>
            <p className="hero-text">New year. New memories. Same crazy friends. Step into your own little celebration zone. 🎉</p>
            <div className="hero-actions"><a className="btn btn-primary" href="#games">Explore the fun <ChevronRight size={18}/></a><a className="btn btn-ghost" href="#rishab"><Bot size={18}/> Meet the AI boy</a></div>
            <div className="hero-note"><span><Star size={14} fill="currentColor"/> Games</span><span><Heart size={14} fill="currentColor"/> Good vibes</span><span><WandSparkles size={14}/> AI fun</span></div>
          </div>
          <div className="countdown-card">
            <div className="countdown-top"><span><CalendarDays size={16}/> COUNTDOWN TO 2027</span><span className="timezone">YOUR LOCAL TIME</span></div>
            <div className="countdown-grid">{Object.entries(countdown).map(([label,value]) => <div className="time-unit" key={label}><strong>{String(value).padStart(2,"0")}</strong><small>{label}</small></div>)}</div>
            <div className="countdown-bottom"><span className="mini-stars">✦ ✧ ✦</span><span>{countdown.days + countdown.hours + countdown.minutes + countdown.seconds === 0 ? "2027 is here! Happy New Year!" : "Every second brings a new beginning."}</span><span className="mini-stars">✧ ✦ ✧</span></div>
          </div>
          <div className="floating-tag tag-left">✨ GOOD VIBES ONLY</div><div className="floating-tag tag-right">HELLO, 2027! 🥂</div>
        </section>

        <section className="section" id="rishab">
          <div className="section-heading"><div><div className="eyebrow">YOUR NEW PARTY FRIEND</div><h2>Meet <span className="gradient-text">Rishab Sharma</span></h2><p>Your funny AI boy. Say hello, tell him your name, and let the madness begin.</p></div><span className="online-pill"><span className="live-dot"/> ONLINE</span></div>
          <div className="rishab-layout">
            <div className="character-card">
              <div className="character-glow"/>
              <div className="character-orbit orbit-a"/><div className="character-orbit orbit-b"/>
              <div className="character"><div className="character-hair"/><div className="character-face"><div className="brow brow-l"/><div className="brow brow-r"/><div className="eyes"><i/><i/></div><div className="cheeks"><i/><i/></div><div className="smile"/></div><div className="neck"/><div className="hoodie"><span>R</span></div></div>
              <div className="character-caption"><strong>Rishab Sharma</strong><span>AI BOY · PROFESSIONAL MASTI EXPERT</span></div>
              <div className="character-bubble">"Hello bro! What's your name? 😎"</div>
            </div>
            <div className="chat-card">
              <div className="chat-header"><div className="chat-avatar"><Bot size={21}/></div><div><strong>Chat with Rishab</strong><small><span className="live-dot"/> Ready to talk</small></div><span className="chat-ai">GEMINI AI</span></div>
              <div className="chat-messages">
                {messages.map((m,i) => <div className={`message ${m.role}`} key={i}><div className="message-avatar">{m.role === "assistant" ? "🤖" : "🙂"}</div><div className="message-content"><span>{m.role === "assistant" ? "Rishab" : "You"}</span><p>{m.text}</p></div></div>)}
                {busy && <div className="typing"><span/><span/><span/> Rishab is thinking...</div>}
                <div ref={chatEnd}/>
              </div>
              <div className="quick-prompts"><button onClick={() => sendMessage("Hello Rishab! Tell me a New Year joke.")}>Tell me a joke 😂</button><button onClick={() => sendMessage("Give me a fun challenge for 2027!")}>Challenge me ⚡</button></div>
              <form className="chat-input" onSubmit={e => {e.preventDefault();sendMessage();}}><input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Say something to Rishab..." disabled={busy}/><button type="button" className={`mic-btn ${listening ? "listening" : ""}`} onClick={startVoice} aria-label="Speak"><Mic size={18}/></button><button className="send-btn" disabled={busy || !draft.trim()} aria-label="Send"><Send size={18}/></button></form>
              <div className="chat-foot">🎙️ Try voice input · 🔊 Rishab speaks replies aloud</div>
            </div>
          </div>
        </section>

        <section className="section" id="games">
          <div className="section-heading"><div><div className="eyebrow">LET THE FUN BEGIN</div><h2>Party <span className="gradient-text">playground</span></h2><p>Little games, big laughs. Your celebration starts here.</p></div></div>
          <div className="game-grid">
            <article className="game-card wheel-card"><div className="game-icon purple"><WandSparkles/></div><span className="game-label">LUCKY SPIN</span><h3>Spin the fun wheel</h3><p>Get a random mini challenge for your party.</p><div className="wheel-result">{wheelResult || "Your challenge is waiting..."}</div><button className="small-btn" onClick={spinWheel}>Spin it <ChevronRight size={16}/></button></article>
            <article className="game-card joke-card"><div className="game-icon pink"><MessageCircle/></div><span className="game-label">LAUGH BREAK</span><h3>Joke machine</h3><p>A little laughter makes every new beginning better.</p><div className="wheel-result">{joke}</div><button className="small-btn" onClick={randomJoke}>Another joke <ChevronRight size={16}/></button></article>
            <article className="game-card surprise-card"><div className="game-icon gold"><Gift/></div><span className="game-label">MYSTERY BOX</span><h3>Open your surprise</h3><p>A tiny message for your 2027 journey.</p><div className="wheel-result">{surprise || "Something good is inside. Open it!"}</div><button className="small-btn" onClick={surpriseBox}>Open box <ChevronRight size={16}/></button></article>
          </div>
        </section>

        <section className="section goals-section" id="goals">
          <div className="goal-panel"><div className="goal-copy"><div className="eyebrow">A FRESH PAGE</div><h2>Your 2027<br/><span className="gradient-text">starts with a goal.</span></h2><p>Write down one thing you want to make happen. Your goals stay in this browser while you use this device.</p><form className="goal-form" onSubmit={e => {e.preventDefault();addGoal();}}><input value={goal} onChange={e=>setGoal(e.target.value)} placeholder="In 2027, I want to..." maxLength={120}/><button className="send-btn" aria-label="Add goal"><ChevronRight/></button></form>{goals.length > 0 && <ul className="goal-list">{goals.map((g,i)=><li key={i}><Check size={15}/>{g}</li>)}</ul>}</div><div className="goal-art"><div className="goal-sun"/><div className="goal-mountain mountain-one"/><div className="goal-mountain mountain-two"/><div className="goal-star">✦</div><div className="goal-quote">DREAM IT.<br/>BUILD IT.<br/><span>LIVE IT.</span></div></div></div>
        </section>

        <section className="share-section"><div className="share-icon"><Sparkles size={25}/></div><div><div className="eyebrow">SPREAD THE GOOD VIBES</div><h2>Make their New Year <span className="gradient-text">a little brighter.</span></h2><p>Share the FunZone with your friends and bring the whole gang.</p></div><button className="btn btn-primary" onClick={copyGreeting}><Copy size={17}/> Copy greeting</button></section>
      </main>
      <footer><a className="brand" href="#"><span className="brand-icon"><Sparkles size={17}/></span><span>FUNZONE<span className="brand-year">2027</span></span></a><span>Made for memories, laughter & fresh beginnings. ✨</span><span>© 2027 New Year FunZone</span></footer>
      {toast && <div className="toast"><Check size={17}/>{toast}<button onClick={()=>setToast("")}><X size={15}/></button></div>}
      {listening && <div className="listening-indicator"><span className="live-dot"/> Listening... speak now <button onClick={()=>{recognitionRef.current?.stop();setListening(false);}}>Cancel</button></div>}
    </div>
  );
}

export default App;