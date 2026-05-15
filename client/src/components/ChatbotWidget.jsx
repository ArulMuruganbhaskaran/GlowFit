import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Mic, MicOff, MessageSquare } from 'lucide-react';
import { useStore } from '../store/useStore';
import '../styles/Chatbot.css';

// AI response engine
const botResponses = {
  outfit: [
    "For a polished look, I suggest pairing a tailored blazer with high-waist trousers. Add a silk blouse for elegance! ✨",
    "Based on current trends, a monochromatic outfit in earth tones will make you look effortlessly chic! ",
    "Try layering! A fitted turtleneck under a slip dress creates a sophisticated yet modern silhouette.",
  ],
  skincare: [
    "Morning routine tip: Cleanse → Vitamin C serum → Moisturizer → SPF 50. Never skip sunscreen! ☀️",
    "For glowing skin, try double cleansing at night (oil cleanser + foaming cleanser) followed by a hydrating sheet mask. ",
    "Niacinamide + Hyaluronic Acid is the holy grail combo for bright, plump skin. Use together every morning!",
  ],
  weather: [
    "Based on today's weather, I'd suggest breathable cotton fabrics and a light SPF 50 moisturizer. Stay comfortable!",
    "Rainy day style tip: A trench coat, waterproof ankle boots, and a bold lip color = chic weather-proof look! ️",
    "Cold weather? Layer up with thermal base layers, a chunky knit, and complete with a structured overcoat!",
  ],
  color: [
    "Colors that complement medium skin tones: burnt orange, mustard yellow, deep purple, and forest green. ",
    "For dark skin tones, vibrant colors shine! Try cobalt blue, fuchsia, or bright white for stunning contrast!",
    "Warm undertones are flattered by earthy tones — terracotta, caramel, olive green, and warm reds! ",
  ],
  occasion: [
    "For a wedding, choose timeless elegance: silk lehenga or a designer saree in rich jewel tones. Add statement jewelry! ",
    "College style: Comfortable ≠ boring! High-waist jeans + graphic tee + white sneakers = effortlessly cool. ",
    "Office look: A well-tailored blazer elevates any outfit. Pair with tailored trousers and block heels for authority! ",
    "Party ready! Sequins or satin for evening events. Bold makeup but keep accessories minimal. ",
  ],
  hair: [
    "For wavy hair, try the scrunching technique with a curl cream after washing. Air dry for 70%, then diffuse! ",
    "Protect your hair from heat damage: always use a heat protectant spray and keep styling tools below 180°C.",
    "A silk pillowcase reduces frizz and breakage overnight — small investment, huge hair transformation!",
  ],
  general: [
    "I'm Glow, your AI stylist! I can help you with outfit ideas, skincare routines, color matching, and occasion styling. What do you need? ✨",
    "Fashion tip of the day: Invest in quality basics — black trousers, white shirt, and a classic blazer never go out of style!",
    "Remember: the best outfit is confidence! But great fashion advice helps too. What would you like to know? ",
    "I can analyze your best colors based on skin tone, suggest weather-appropriate outfits, or create a skincare routine. Try asking!",
  ],
};

function getResponse(input) {
  const lower = input.toLowerCase();
  if (lower.includes('outfit') || lower.includes('wear') || lower.includes('dress') || lower.includes('clothes')) {
    return botResponses.outfit[Math.floor(Math.random() * botResponses.outfit.length)];
  }
  if (lower.includes('skincare') || lower.includes('skin') || lower.includes('moisturizer') || lower.includes('sunscreen') || lower.includes('spf')) {
    return botResponses.skincare[Math.floor(Math.random() * botResponses.skincare.length)];
  }
  if (lower.includes('weather') || lower.includes('rain') || lower.includes('cold') || lower.includes('hot') || lower.includes('summer')) {
    return botResponses.weather[Math.floor(Math.random() * botResponses.weather.length)];
  }
  if (lower.includes('color') || lower.includes('colour') || lower.includes('palette') || lower.includes('tone')) {
    return botResponses.color[Math.floor(Math.random() * botResponses.color.length)];
  }
  if (lower.includes('wedding') || lower.includes('party') || lower.includes('office') || lower.includes('college') || lower.includes('occasion')) {
    return botResponses.occasion[Math.floor(Math.random() * botResponses.occasion.length)];
  }
  if (lower.includes('hair')) {
    return botResponses.hair[Math.floor(Math.random() * botResponses.hair.length)];
  }
  return botResponses.general[Math.floor(Math.random() * botResponses.general.length)];
}

const quickPrompts = [
  'Outfit for today\'s weather', 'Morning skincare routine', 'Colors for my skin tone', 'Party outfit ideas',
];

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hi! I\'m Glow ✨ Your AI fashion & skincare assistant. Ask me anything about style, skincare, or colors!', time: new Date() },
  ]);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const { user } = useStore();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = async (text = input) => {
    const msg = text.trim();
    if (!msg) return;
    setInput('');
    const userMsg = { id: Date.now(), type: 'user', text: msg, time: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 800));
    const response = getResponse(msg);
    setTyping(false);
    setMessages((prev) => [...prev, { id: Date.now() + 1, type: 'bot', text: response, time: new Date() }]);
  };

  const startVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recog = new SpeechRecognition();
    recog.start();
    setListening(true);
    recog.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setListening(false);
      sendMessage(transcript);
    };
    recog.onerror = () => setListening(false);
    recog.onend = () => setListening(false);
  };

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      {/* Floating button */}
      <button
        className={`chatbot-fab ${open ? 'open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Open AI Chatbot"
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
        {!open && <span className="fab-label">AI Stylist</span>}
        <span className="fab-pulse"></span>
      </button>

      {/* Chat panel */}
      <div className={`chatbot-panel ${open ? 'open' : ''}`}>
        {/* Header */}
        <div className="chatbot-header">
          <div className="chatbot-header-info">
            <div className="bot-avatar"><Sparkles size={16} /></div>
            <div>
              <div className="bot-name">Glow AI</div>
              <div className="bot-status"><span className="status-dot"></span>Online — Fashion & Skincare Expert</div>
            </div>
          </div>
          <button className="chat-close-btn" onClick={() => setOpen(false)}>
            <X size={16} />
          </button>
        </div>

        {/* Messages */}
        <div className="chatbot-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message-wrapper ${msg.type}`}>
              {msg.type === 'bot' && (
                <div className="message-avatar-small"><Sparkles size={10} /></div>
              )}
              <div className={`message-bubble ${msg.type}`}>
                <div className="message-text">{msg.text}</div>
                <div className="message-time">{formatTime(msg.time)}</div>
              </div>
            </div>
          ))}

          {typing && (
            <div className="message-wrapper bot">
              <div className="message-avatar-small"><Sparkles size={10} /></div>
              <div className="message-bubble bot typing-bubble">
                <div className="typing-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompts */}
        <div className="quick-prompts">
          {quickPrompts.map((p, i) => (
            <button key={i} className="quick-prompt-btn" onClick={() => sendMessage(p)}>
              {p}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="chatbot-input">
          <input
            className="chat-input"
            placeholder="Ask about fashion, skincare, colors..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button
            className={`mic-btn ${listening ? 'listening' : ''}`}
            onClick={startVoice}
            title="Voice input"
          >
            {listening ? <MicOff size={16} /> : <Mic size={16} />}
            {listening && <span className="mic-pulse-ring"></span>}
          </button>
          <button className="send-btn" onClick={() => sendMessage()} disabled={!input.trim()}>
            <Send size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
