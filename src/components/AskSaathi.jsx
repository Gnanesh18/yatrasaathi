import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, CornerDownLeft, MapPin, Star, CheckCircle, Navigation } from 'lucide-react';
import { getAssistantResponse } from '../data/mockData';

export default function AskSaathi() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Namaste! I'm Saathi, your travel assistant. I customize suggestions based on your location, time, and budget to support authentic local hosts. Select a quick request below or ask me anything!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Geolocation context (fallback to Madikeri center)
  const [userCoords, setUserCoords] = useState({ latitude: 12.4244, longitude: 75.7382 });

  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Attempt to parse coordinates if user allowed geolocation previously
    const savedDuty = localStorage.getItem('ys_partner_duty'); // just checking if storage is available
    // We can also retrieve coordinates from browser geolocation if allowed
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setUserCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      }, () => {});
    }
  }, [isOpen]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      // Get contextual response matching budget, location, and quick chips
      const responseData = getAssistantResponse(text, userCoords);
      
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: responseData.text,
        recommendations: responseData.recommendations || null,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickAction = (chipText) => {
    handleSendMessage(chipText);
  };

  // Click actions inside cards
  const handleAction = (type, placeName) => {
    if (type === 'view') {
      alert(`Details: ${placeName}`);
    } else if (type === 'navigate') {
      alert(`Plotting navigation route to: ${placeName}`);
    } else if (type === 'book') {
      alert(`Booking request sent for: ${placeName}`);
    }
  };

  const quickActionChips = [
    { label: '📍 Nearby Gems', query: 'What is the nearest hidden gem?' },
    { label: '🍛 Local Food', query: 'Where can I get authentic local food?' },
    { label: '🧑🏫 Find a Guide', query: 'Find a Kannada-speaking guide.' },
    { label: '🚙 Find Transport', query: 'Find a taxi within 5 km.' },
    { label: '🌱 Sustainable Places', query: 'Suggest sustainable places near me.' },
    { label: '⏱️ What Can I Do Now?', query: 'I have 3 hours and ₹500. What can I do?' }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border border-emerald-600/30"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6 animate-pulse" />}
      </button>

      {/* Modern Chat Interface Box */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[92vw] sm:w-[400px] h-[550px] bg-white rounded-3xl border border-slate-105 shadow-2xl flex flex-col overflow-hidden animate-scaleUp text-left">
          
          {/* Header */}
          <div className="bg-emerald-800 px-5 py-4 text-white flex items-center justify-between border-b border-emerald-900">
            <div className="flex items-center space-x-3">
              <div className="bg-emerald-750 p-2 rounded-xl text-emerald-100">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm leading-tight">Ask Saathi</h3>
                <span className="text-[10px] text-emerald-200 font-semibold flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-450 mr-1.5 animate-pulse" />
                  Local AI Guide
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-emerald-100/80 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <div key={msg.id} className={`flex flex-col ${isBot ? 'items-start' : 'items-end'} space-y-1`}>
                  
                  {/* Sender details */}
                  <div className="flex items-center space-x-1.5 text-[9px] text-slate-400 font-bold px-1">
                    <span>{isBot ? 'Saathi' : 'You'}</span>
                    <span>•</span>
                    <span>{msg.time}</span>
                  </div>

                  {/* Message Bubble */}
                  <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs font-semibold leading-relaxed shadow-xs ${
                    isBot 
                      ? 'bg-white text-slate-700 rounded-tl-xs border border-slate-100'
                      : 'bg-emerald-700 text-white rounded-tr-xs'
                  }`}>
                    <p>{msg.text}</p>
                    
                    {/* Dynamic Actionable Recommendation Cards (Requirement 9) */}
                    {isBot && msg.recommendations && (
                      <div className="mt-3 space-y-3 pt-2 border-t border-slate-100">
                        {msg.recommendations.map((rec) => (
                          <div 
                            key={rec.id} 
                            className="bg-slate-50 border border-slate-150 rounded-xl overflow-hidden text-left flex flex-col justify-between"
                          >
                            <img 
                              src={rec.image} 
                              alt={rec.name}
                              className="h-20 w-full object-cover"
                            />
                            <div className="p-2.5 space-y-2">
                              <div>
                                <div className="flex items-center justify-between text-[8px] font-extrabold text-emerald-800">
                                  <span>{rec.category}</span>
                                  <span className="flex items-center text-slate-400">
                                    <MapPin className="h-2 w-2 mr-0.5" />
                                    {rec.distance} km
                                  </span>
                                </div>
                                <h4 className="font-extrabold text-[10px] text-slate-800 line-clamp-1 mt-0.5">{rec.name}</h4>
                              </div>

                              <div className="flex items-center justify-between text-[8px] text-slate-400 font-bold border-t border-slate-100 pt-1.5">
                                <span className="flex items-center">
                                  <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400 mr-0.5" />
                                  {rec.rating}
                                </span>
                                <span>{rec.price === 0 ? 'Free' : `₹${rec.price}`}</span>
                              </div>

                              {/* Card Action Buttons: View, Navigate, Book */}
                              <div className="grid grid-cols-3 gap-1 pt-1.5">
                                <button
                                  onClick={() => handleAction('view', rec.name)}
                                  className="rounded bg-white border border-slate-200 hover:bg-slate-50 py-1 text-[8px] font-bold text-slate-655 text-center cursor-pointer"
                                >
                                  View
                                </button>
                                <button
                                  onClick={() => handleAction('navigate', rec.name)}
                                  className="rounded bg-white border border-slate-205 hover:bg-slate-50 py-1 text-[8px] font-bold text-slate-655 text-center cursor-pointer"
                                >
                                  Navigate
                                </button>
                                <button
                                  onClick={() => handleAction('book', rec.name)}
                                  className="rounded bg-emerald-700 hover:bg-emerald-800 py-1 text-[8px] font-bold text-white text-center cursor-pointer"
                                >
                                  Book
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center space-x-2 text-slate-400 text-[10px] font-bold px-1">
                <Bot className="h-4 w-4 animate-bounce text-emerald-800" />
                <span>Saathi is typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions Scroll Horizontal Tray (Requirement 10) */}
          <div className="bg-white border-t border-slate-100 p-2 overflow-x-auto flex space-x-1.5 whitespace-nowrap scrollbar-none shrink-0">
            {quickActionChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickAction(chip.query)}
                className="inline-flex rounded-full bg-slate-50 border border-slate-200 px-3 py-1.5 text-[9px] font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-200 transition-colors shrink-0 cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input field */}
          <div className="bg-white p-3 border-t border-slate-100 flex items-center space-x-2 shrink-0">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask about spots, guides, local foods..."
              className="flex-grow text-xs rounded-xl border border-slate-205 px-3 py-2 bg-slate-50 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:bg-white font-semibold"
            />
            <button
              onClick={() => handleSendMessage()}
              className="bg-emerald-750 hover:bg-emerald-850 text-white rounded-xl p-2 cursor-pointer transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>

        </div>
      )}
      
    </div>
  );
}
