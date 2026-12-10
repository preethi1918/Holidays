import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  X,
  RotateCcw,
  Bot,
  User,
  Compass,
  MapPin,
  Calendar,
  Wallet,
  AlertCircle,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { api } from '../services/api';
import { ChatMessage, UserProfile, TripBooking } from '../types';

interface AiChatbotProps {
  user: UserProfile | null;
  upcomingTrips: TripBooking[];
  onSelectTab?: (tab: any) => void;
}

const QUICK_ACTIONS = [
  {
    label: 'Plan a Trip',
    prompt: 'Plan a 5-day trip to Bali for 2 people under ₹60,000.',
    icon: Calendar,
    color: 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
  },
  {
    label: 'Suggest Destinations',
    prompt: 'Suggest top trending travel destinations for this season.',
    icon: Compass,
    color: 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
  },
  {
    label: 'Budget Trip',
    prompt: 'What are the best budget-friendly destinations under ₹40,000?',
    icon: Wallet,
    color: 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
  },
  {
    label: 'Create Itinerary',
    prompt: 'Create a 4-day itinerary for Dubai with sightseeing and dining.',
    icon: MapPin,
    color: 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
  }
];

export const AiChatbot: React.FC<AiChatbotProps> = ({ user, upcomingTrips, onSelectTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  // Auto-scroll to bottom on new messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // Focus input on open after a short delay for animation
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const messageText = (textToSend || inputMessage).trim();
    if (!messageText || loading) return;

    setError(null);
    setInputMessage('');

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      sender: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    try {
      // Build context for the AI
      const userContext = {
        userName: user?.fullName || 'Traveler',
        upcomingTrips: upcomingTrips || [],
        preferences: user?.preferences || ['Luxury Stays', 'Scenic & Nature']
      };

      const replyText = await api.sendChatMessage(
        messageText,
        newMessages.slice(-6),
        userContext
      );

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}-${Math.random().toString(36).substr(2, 4)}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setError('Could not connect to the travel assistant. Please try again.');
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'assistant',
        text: "I'm having a brief connection issue. Please click retry or check your question again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setError(null);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // Helper to format assistant text with markdown-like highlights
  const renderFormattedText = (content: string) => {
    const lines = content.split('\n');

    return (
      <div className="space-y-1.5 text-sm leading-relaxed text-neutral-800">
        {lines.map((line, idx) => {
          const trimmed = line.trim();

          if (!trimmed) {
            return <div key={idx} className="h-1.5" />;
          }

          // Headers (### or ## or **)
          if (trimmed.startsWith('###') || trimmed.startsWith('##')) {
            const headingText = trimmed.replace(/^#+\s*/, '').replace(/\*\*/g, '');
            return (
              <div key={idx} className="font-bold text-neutral-900 pt-1 pb-0.5 border-b border-neutral-100 flex items-center gap-1.5">
                <span className="text-emerald-700">{headingText}</span>
              </div>
            );
          }

          // Day 1, Day 2 highlights
          if (/^Day\s+\d+/i.test(trimmed) || /^\*\*Day\s+\d+/i.test(trimmed)) {
            return (
              <div key={idx} className="font-semibold text-neutral-900 mt-2 flex items-center gap-1.5">
                <span className="inline-block px-2 py-0.5 text-xs font-bold bg-[#FFC107]/20 text-neutral-900 rounded-md border border-[#FFC107]/40">
                  {trimmed.replace(/\*\*/g, '')}
                </span>
              </div>
            );
          }

          // Bullet points (- or • or *)
          if (trimmed.startsWith('-') || trimmed.startsWith('•') || trimmed.startsWith('* ')) {
            const bulletContent = trimmed.replace(/^[-•*]\s*/, '');
            return (
              <div key={idx} className="flex items-start space-x-2 pl-1">
                <span className="text-emerald-600 font-bold text-xs mt-1">•</span>
                <span className="flex-1">
                  {renderInlineFormatting(bulletContent)}
                </span>
              </div>
            );
          }

          // Numbered lists (1., 2.)
          if (/^\d+\.\s/.test(trimmed)) {
            return (
              <div key={idx} className="flex items-start space-x-2 pl-1">
                <span className="text-emerald-700 font-bold text-xs mt-0.5">{trimmed.match(/^\d+\./)?.[0]}</span>
                <span className="flex-1">
                  {renderInlineFormatting(trimmed.replace(/^\d+\.\s*/, ''))}
                </span>
              </div>
            );
          }

          // Regular paragraph
          return (
            <p key={idx} className="leading-relaxed">
              {renderInlineFormatting(trimmed)}
            </p>
          );
        })}
      </div>
    );
  };

  // Helper for **bold** and `code` spans
  const renderInlineFormatting = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} className="font-semibold text-neutral-950">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={index} className="px-1.5 py-0.5 text-xs font-mono bg-emerald-50 text-emerald-900 border border-emerald-200 rounded font-semibold">
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  return (
    <>
      {/* 1. Floating Circular Chatbot Button at Bottom-Right */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center">
        {/* Subtle Tooltip on Hover */}
        {!isOpen && (
          <div className="hidden sm:block absolute right-16 mr-3 pointer-events-none transition-all duration-300 opacity-0 group-hover:opacity-100">
            <div className="bg-neutral-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FFC107]" />
              <span>AI Travel Assistant</span>
            </div>
          </div>
        )}

        <button
          id="ai-chatbot-toggle-btn"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="group relative w-14 h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-hidden focus:ring-4 focus:ring-emerald-400/40"
          aria-label="Open AI Travel Assistant"
          title="AI Travel Assistant"
        >
          {isOpen ? (
            <X className="w-6 h-6 transition-transform duration-200 group-hover:rotate-90" />
          ) : (
            <>
              <div className="relative">
                <Bot className="w-7 h-7 text-white" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFC107] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FFC107] border-2 border-emerald-600"></span>
                </span>
              </div>
            </>
          )}
        </button>
      </div>

      {/* 2. Modern Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-chatbot-panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed z-50 inset-3 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[410px] sm:h-[620px] sm:max-h-[85vh] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-white px-4 py-3.5 border-b border-gray-100 flex items-center justify-between shadow-xs">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-xs">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-gray-900 text-sm tracking-tight">
                      AI Travel Assistant
                    </h3>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#FFC107] text-neutral-950 uppercase tracking-wider">
                      AI
                    </span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs text-gray-500 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="font-medium text-emerald-700 text-[11px]">Online • Travel Consultant</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-1">
                {messages.length > 0 && (
                  <button
                    id="ai-chatbot-clear-btn"
                    type="button"
                    onClick={handleClearChat}
                    title="Clear conversation"
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
                <button
                  id="ai-chatbot-close-btn"
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close assistant"
                  className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronDown className="w-5 h-5 hidden sm:block" />
                  <X className="w-5 h-5 sm:hidden" />
                </button>
              </div>
            </div>

            {/* Conversation Area */}
            <div
              id="ai-chatbot-messages-container"
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50"
            >
              {/* Friendly Empty State */}
              {messages.length === 0 && (
                <div className="py-2 space-y-4">
                  <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs text-center space-y-2">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-1">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm">
                      How can I help plan your next trip?
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed max-w-xs mx-auto">
                      Ask for personalized itineraries, budget breakdowns, flight & hotel tips, or queries about your booked trips.
                    </p>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-1">
                      Quick Suggestions
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {QUICK_ACTIONS.map((action) => {
                        const Icon = action.icon;
                        return (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() => handleSendMessage(action.prompt)}
                            className={`p-2.5 rounded-xl text-left border text-xs font-semibold flex flex-col justify-between transition-all hover:shadow-xs active:scale-[0.98] ${action.color}`}
                          >
                            <Icon className="w-4 h-4 mb-1 opacity-80" />
                            <span>{action.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Message List */}
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-sm shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-xs'
                        : msg.isError
                        ? 'bg-red-50 text-red-900 border border-red-200 rounded-bl-xs'
                        : 'bg-white text-gray-800 border border-gray-100 rounded-bl-xs'
                    }`}
                  >
                    {msg.sender === 'assistant' ? (
                      <div className="space-y-1">
                        {renderFormattedText(msg.text)}
                      </div>
                    ) : (
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    )}

                    <div
                      className={`text-[10px] mt-1.5 font-medium flex items-center justify-end ${
                        msg.sender === 'user' ? 'text-emerald-200' : 'text-gray-400'
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {loading && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center space-x-2 text-gray-500 text-xs py-1"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-white border border-gray-100 px-3 py-2 rounded-2xl rounded-bl-xs shadow-xs flex items-center space-x-1.5">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
                    <span className="text-[11px] text-gray-500 ml-1.5 font-medium">Crafting response...</span>
                  </div>
                </motion.div>
              )}

              {/* Error Banner */}
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold">{error}</p>
                    <button
                      type="button"
                      onClick={() => handleSendMessage()}
                      className="mt-1 font-bold text-red-800 hover:underline"
                    >
                      Click here to retry
                    </button>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Chips when conversation is active */}
            {messages.length > 0 && (
              <div className="px-3 py-1.5 bg-white border-t border-gray-50 flex items-center space-x-2 overflow-x-auto no-scrollbar text-xs">
                <button
                  type="button"
                  onClick={() => handleSendMessage('Plan a budget trip for me')}
                  className="px-2.5 py-1 rounded-full bg-gray-100 hover:bg-emerald-50 hover:text-emerald-700 text-gray-600 font-medium whitespace-nowrap transition-colors"
                >
                  Budget Trip
                </button>
                <button
                  type="button"
                  onClick={() => handleSendMessage('What is my next trip?')}
                  className="px-2.5 py-1 rounded-full bg-gray-100 hover:bg-emerald-50 hover:text-emerald-700 text-gray-600 font-medium whitespace-nowrap transition-colors"
                >
                  My Next Trip
                </button>
                <button
                  type="button"
                  onClick={() => handleSendMessage('Suggest top beach destinations')}
                  className="px-2.5 py-1 rounded-full bg-gray-100 hover:bg-emerald-50 hover:text-emerald-700 text-gray-600 font-medium whitespace-nowrap transition-colors"
                >
                  Top Beaches
                </button>
              </div>
            )}

            {/* Message Input Form */}
            <div className="p-3 bg-white border-t border-gray-100">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="relative flex items-center bg-gray-50 border border-gray-200 rounded-xl focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-100 transition-all"
              >
                <textarea
                  id="ai-chatbot-input"
                  ref={inputRef}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask anything about destinations, trips, budgets..."
                  rows={1}
                  className="w-full bg-transparent px-3.5 py-3 text-sm text-gray-900 placeholder-gray-400 resize-none focus:outline-hidden min-h-[44px] max-h-24"
                />
                <button
                  id="ai-chatbot-send-btn"
                  type="submit"
                  disabled={!inputMessage.trim() || loading}
                  className="mr-2 p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:hover:bg-emerald-600 text-white transition-all shadow-xs flex items-center justify-center"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-gray-400 px-1">
                <span>Press Enter to send, Shift+Enter for newline</span>
                <span className="font-medium text-emerald-600">TravelWise AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
