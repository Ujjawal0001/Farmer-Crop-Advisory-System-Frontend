import { useEffect, useMemo, useRef, useState } from 'react';
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi';

import { useTheme } from '../context/ThemeContext';
import { useToast } from '../hooks/useToast';
import { sendChatMessage } from '../services/chatbotService';

const SUGGESTIONS = [
  'What crop grows best in black soil during monsoon?',
  'How can I improve low nitrogen soil naturally?',
  'Explain drip irrigation in simple words.',
  'Give me a 7-day study plan for JavaScript basics.'
];

const ChatbotWidget = () => {
  const toast = useToast();
  const { darkMode } = useTheme();

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const listRef = useRef(null);

  useEffect(() => {
    if (open) {
      setMessages((prev) => {
        if (prev.length) return prev;
        return [
          {
            role: 'assistant',
            text: 'Hi! I am your Groq-powered assistant. Ask me farming questions or general questions anytime.'
          }
        ];
      });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: 'smooth'
    });
  }, [messages, open]);

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);
  const showSuggestions = messages.length === 1 && !loading;

  const buildHistory = () => {
    return messages
      .filter((message) => ['user', 'assistant'].includes(message.role))
      .slice(-10)
      .map((message) => ({
        role: message.role,
        content: message.text
      }));
  };

  const handleSend = async (presetText) => {
    const text = (presetText ?? input).trim();
    if (!text || loading) return;

    setInput('');
    setLoading(true);
    setMessages((prev) => [...prev, { role: 'user', text }]);

    try {
      const resp = await sendChatMessage({
        message: text,
        history: buildHistory()
      });

      if (!resp?.success) {
        throw new Error(resp?.message || 'Chat failed');
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: resp.data?.message || 'No response',
          source: resp.data?.source || 'groq'
        }
      ]);
    } catch (err) {
      const errorMessage =
        err?.response?.data?.message ||
        err.message ||
        'Failed to get chatbot response';

      toast.error(errorMessage);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Sorry, I could not complete that request. ${errorMessage}`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition-transform duration-200 ${
          open
            ? 'pointer-events-none scale-90 opacity-0'
            : 'bg-green-600 text-white hover:bg-green-700'
        }`}
        aria-label="Open chatbot"
      >
        <FiMessageCircle className="h-6 w-6" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          <div
            className={`absolute bottom-6 right-6 w-[360px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border shadow-2xl ${
              darkMode ? 'border-slate-700 bg-slate-900' : 'border-gray-200 bg-white'
            }`}
          >
            <div
              className={`flex items-center justify-between px-4 py-3 ${
                darkMode ? 'bg-slate-800 text-white' : 'bg-green-50 text-green-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">🌾</span>
                <div>
                  <div className="text-sm font-semibold">CropAdvisor</div>
                  <div className="text-xs opacity-80">Groq AI assistant for every visitor</div>
                </div>
              </div>

              <button
                onClick={() => setOpen(false)}
                className={`rounded-lg p-2 hover:bg-black/5 ${darkMode ? 'hover:bg-white/10' : ''}`}
                aria-label="Close chatbot"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <div
              ref={listRef}
              className={`h-[340px] space-y-3 overflow-y-auto px-3 py-3 ${
                darkMode ? 'bg-slate-900' : 'bg-white'
              }`}
            >
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl border px-3 py-2 text-sm whitespace-pre-wrap ${
                      message.role === 'user'
                        ? 'border-green-600 bg-green-600 text-white'
                        : darkMode
                        ? 'border-slate-700 bg-slate-800 text-white'
                        : 'border-gray-200 bg-gray-100 text-gray-900'
                    }`}
                  >
                    <div>{message.text}</div>
                  </div>
                </div>
              ))}

              {showSuggestions && (
                <div className="space-y-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => handleSend(suggestion)}
                      className={`w-full rounded-2xl border px-3 py-2 text-left text-sm transition-colors ${
                        darkMode
                          ? 'border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700'
                          : 'border-green-100 bg-green-50 text-green-900 hover:bg-green-100'
                      }`}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex justify-start">
                  <div
                    className={`rounded-2xl border px-3 py-2 text-sm ${
                      darkMode
                        ? 'border-slate-700 bg-slate-800 text-white'
                        : 'border-gray-200 bg-gray-100 text-gray-900'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-current" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-current [animation-delay:120ms]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-current [animation-delay:240ms]" />
                      </div>
                      <span>Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className={`border-t px-3 py-3 ${
                darkMode ? 'border-slate-800 bg-slate-900' : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask about crops, weather, soil, or anything else..."
                  className={`flex-1 rounded-xl border px-3 py-2 text-sm outline-none ${
                    darkMode
                      ? 'border-slate-700 bg-slate-800 text-white placeholder:text-slate-400'
                      : 'border-gray-200 bg-white text-gray-900 placeholder:text-gray-400'
                  }`}
                  disabled={loading}
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!canSend}
                  className={`rounded-xl px-3 ${
                    canSend
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'cursor-not-allowed bg-gray-300 text-gray-500'
                  }`}
                  aria-label="Send message"
                >
                  <FiSend className="h-4 w-4" />
                </button>
              </div>
              <div className={`mt-2 text-[11px] ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                Tip: For better farming answers, include crop name, city, season, soil pH, and NPK details.
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
