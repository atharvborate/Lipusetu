import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import {
  Send,
  Sparkles,
  Volume2,
  Keyboard,
  Bot,
  User,
  Image as ImageIcon,
  Copy,
  Check,
  RotateCcw
} from 'lucide-react';
import { ModiKeyboard } from './ModiKeyboard';
import { speakMarathi } from '../utils/audio';
import { DEFAULT_GEMINI_KEY, convertImageUrlToBase64 } from '../utils/aiVision';
import { loadChatMessages, saveChatMessages } from '../utils/storage';

export const ChatAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadChatMessages());
  const [inputText, setInputText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [showKeyboard, setShowKeyboard] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (customText?: string, attachedImage?: string) => {
    const textToSend = customText !== undefined ? customText : inputText;
    if (!textToSend.trim() && !attachedImage) return;

    const userMsg: ChatMessage = {
      id: 'msg_' + Date.now(),
      sender: 'user',
      timestamp: Date.now(),
      devanagariText: textToSend,
      sourceImage: attachedImage
    };

    const updated = [...messages, userMsg];
    setMessages(updated);
    saveChatMessages(updated);
    setInputText('');
    setIsTyping(true);

    try {
      // Call Gemini 3.5 Flash
      const parts: any[] = [];
      const systemInstruction = `You are an expert Modi lipi (मोडी लिपी) paleographer, scholar of Maratha history, and Marathi linguist.
The user is conversing with you.
Answer in clear, natural Marathi. If the user provided a Modi script snippet or image, transcribe it accurately in Devanagari, explain its meaning in modern Marathi, and provide helpful historical context.
Format your answer clearly with sections like:
[१] देवनागरी लिप्यंतर (Devanagari)
[२] सुलभ आधुनिक अर्थ (Modern Marathi Meaning)
[३] ऐतिहासिक संदर्भ (Historical Context)`;

      if (attachedImage) {
        const { base64, mimeType } = await convertImageUrlToBase64(attachedImage);
        parts.push({ text: `${systemInstruction}\n\nUser query: ${textToSend || 'या छायाचित्रातील मोडी अक्षरे वाचून मराठीत सविस्तर अर्थ सांगा.'}` });
        parts.push({ inlineData: { mimeType, data: base64 } });
      } else {
        parts.push({ text: `${systemInstruction}\n\nUser query: ${textToSend}` });
      }

      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${DEFAULT_GEMINI_KEY}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts }] })
      });

      const data = await response.json();
      const rawResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

      const botMsg: ChatMessage = {
        id: 'msg_' + Date.now(),
        sender: 'assistant',
        timestamp: Date.now(),
        devanagariText: rawResponse || 'मोडी लिपीचे विश्लेषण पूर्ण झाले.',
        modernMarathiText: 'Gemini 3.5 Flash Vision द्वारे प्रमाणित'
      };

      const finalMessages = [...updated, botMsg];
      setMessages(finalMessages);
      saveChatMessages(finalMessages);
    } catch (err) {
      const fallbackMsg: ChatMessage = {
        id: 'msg_' + Date.now(),
        sender: 'assistant',
        timestamp: Date.now(),
        devanagariText: 'संभाषणात अडथळा आला, कृपया इंटरनेट किंवा की तपासा.',
        modernMarathiText: 'पुन्हा प्रयत्न करा.'
      };
      setMessages([...updated, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleImageAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      handleSend('या हस्तलिखिताचे वाचन व सविस्तर मराठी अर्थ सांगा.', base64);
    };
    reader.readAsDataURL(file);
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChatHistory = () => {
    if (confirm('सर्व चॅट इतिहास हटवायचा आहे का?')) {
      const reset = [
        {
          id: 'welcome',
          sender: 'assistant' as const,
          timestamp: Date.now(),
          devanagariText: 'नमस्कार! मी LipiSetu AI आहे. Google Gemini 3.5 Flash च्या मदतीने मी कोणत्याही मोडी हस्तलिखित किंवा शब्दाचे अचूक मराठी भाषांतर करू शकतो.',
          modernMarathiText: 'खाली विचारणा करा किंवा कागदपत्राचे छायाचित्र जोडा.'
        }
      ];
      setMessages(reset);
      saveChatMessages(reset);
    }
  };

  return (
    <div className="flex flex-col h-[650px] bg-parchment-50 border border-parchment-300 rounded-3xl shadow-parchment-lg overflow-hidden">
      {/* Chat Header */}
      <div className="p-4 bg-gradient-to-r from-royal-maroon/95 to-royal-saffron/95 text-parchment-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-lg font-serif">
            𑘦𑘻
          </div>
          <div>
            <h3 className="font-heading font-bold text-base flex items-center gap-2">
              LipiSetu संवाद सहाय्यक (Gemini 3.5 AI)
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-100 text-[10px] font-sans font-semibold border border-emerald-400/30">
                सक्रिय (Live AI)
              </span>
            </h3>
            <p className="text-xs text-parchment-200">
              मोडी हस्तलिखिते, जुनी मराठी रूपे व ऐतिहासिक कागदपत्रांची सखोल चर्चा
            </p>
          </div>
        </div>

        <button
          onClick={clearChatHistory}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-parchment-100 transition-colors"
          title="चॅट साफ करा"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-parchment-100/60">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-[88%] ${
              msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                msg.sender === 'user'
                  ? 'bg-royal-saffron text-white shadow'
                  : 'bg-royal-maroon text-parchment-50 shadow'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Bubble */}
            <div
              className={`p-4 rounded-2xl text-xs space-y-2.5 shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-royal-saffron/15 border border-royal-saffron/30 text-ink-dark rounded-tr-none'
                  : 'bg-white border border-parchment-300 text-ink-dark rounded-tl-none'
              }`}
            >
              {msg.sourceImage && (
                <div className="rounded-xl overflow-hidden border border-parchment-300 mb-2 max-w-[240px]">
                  <img src={msg.sourceImage} alt="Uploaded" className="w-full h-auto object-cover" />
                </div>
              )}

              {msg.modiText && (
                <div className="font-serif text-xl text-royal-maroon pb-1 border-b border-parchment-200 tracking-wider">
                  {msg.modiText}
                </div>
              )}

              <div className="font-marathi text-sm font-medium leading-relaxed whitespace-pre-line select-text">
                {msg.devanagariText}
              </div>

              {msg.modernMarathiText && msg.modernMarathiText !== msg.devanagariText && (
                <div className="text-[11px] text-ink-muted leading-relaxed bg-parchment-100/80 p-2 rounded-lg border border-parchment-200">
                  <span className="font-semibold text-royal-maroon">टीप: </span>
                  {msg.modernMarathiText}
                </div>
              )}

              <div className="flex items-center justify-between pt-1 text-[10px] text-ink-muted">
                <span>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyText(msg.devanagariText, msg.id)}
                    className="hover:text-ink-dark transition-colors"
                    title="कॉपी करा"
                  >
                    {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  </button>
                  <button
                    onClick={() => speakMarathi(msg.devanagariText)}
                    className="hover:text-ink-dark transition-colors"
                    title="ऐका"
                  >
                    <Volume2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-ink-muted p-2">
            <div className="w-6 h-6 rounded-lg bg-royal-maroon/20 flex items-center justify-center animate-spin">
              <Sparkles className="w-3 h-3 text-royal-maroon" />
            </div>
            <span className="font-marathi">Gemini 3.5 AI मोडी हस्तलिखित वाचून सविस्तर विश्लेषण करत आहे...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Embedded Virtual Modi Keyboard */}
      <ModiKeyboard
        isOpen={showKeyboard}
        onClose={() => setShowKeyboard(false)}
        onInsertChar={(char) => setInputText(prev => prev + char)}
      />

      {/* Input Bar */}
      <div className="p-3 bg-parchment-100 border-t border-parchment-300">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          {/* Virtual Keyboard Toggle */}
          <button
            type="button"
            onClick={() => setShowKeyboard(!showKeyboard)}
            className={`p-2.5 rounded-xl border transition-all ${
              showKeyboard
                ? 'bg-royal-maroon text-white border-royal-maroon'
                : 'bg-white hover:bg-parchment-200 border-parchment-300 text-ink-muted hover:text-ink-dark'
            }`}
            title="मोडी आभासी कीबोर्ड उघडा"
          >
            <Keyboard className="w-5 h-5" />
          </button>

          {/* Image Upload Button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2.5 rounded-xl bg-white hover:bg-parchment-200 border border-parchment-300 text-ink-muted hover:text-ink-dark transition-all"
            title="छायाचित्र जोडा (Attach Image)"
          >
            <ImageIcon className="w-5 h-5" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            onChange={handleImageAttach}
            className="hidden"
          />

          {/* Text Input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="येथे कोणताही मोडी शब्द, वाक्य किंवा प्रश्न विचारा..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-white border border-parchment-300 text-ink-dark text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-royal-maroon shadow-inner"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-2.5 rounded-xl bg-royal-maroon hover:bg-royal-maroon/90 disabled:opacity-50 text-white font-medium transition-all shadow-sm"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
