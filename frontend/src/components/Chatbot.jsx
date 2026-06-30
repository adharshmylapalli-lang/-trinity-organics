import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Leaf } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Namaste! Welcome to Trinity Organics. 🍃 I am your virtual assistant. How can I help you switch to healthy cooking today? You can ask about our Groundnut, Coconut, or Sesame oils, our traditional Vagai wood ghani extraction process, or delivery details!',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = {
      sender: 'user',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot response after a brief delay
    setTimeout(() => {
      const botReplyText = getBotResponse(userMessage.text);
      const botMessage = {
        sender: 'bot',
        text: botReplyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const getBotResponse = (text) => {
    const cleanText = text.toLowerCase().trim();

    if (cleanText.includes('hi') || cleanText.includes('hello') || cleanText.includes('hey') || cleanText.includes('namaste')) {
      return "Hello! How can I assist you with your organic oil queries today? Feel free to ask about our Groundnut Oil, Coconut Oil, Sesame Oil, or our wood ghani process.";
    }
    if (cleanText.includes('groundnut') || cleanText.includes('peanut')) {
      return "Our Wood-Pressed Groundnut Oil is extracted from premium sun-dried groundnuts in traditional Vagai wood ghani. It is rich in Vitamin E, MUFA, heart-healthy fats, and has a high smoke point perfect for Indian cooking. Price: ₹340 for 1L!";
    }
    if (cleanText.includes('coconut')) {
      return "Our Wood-Pressed Coconut Oil is unrefined, sulfur-free, and slow-crushed. It is rich in Medium Chain Triglycerides (MCTs) and Lauric Acid (excellent for immunity, oil pulling, and skin/hair conditioning). Price: ₹420 for 1L!";
    }
    if (cleanText.includes('sesame') || cleanText.includes('gingelly') || cleanText.includes('jaggery')) {
      return "Our Wood-Pressed Sesame Oil (Gingelly Oil) is crushed along with organic palm jaggery. Jaggery is added traditionally to neutralize the natural bitter heat of sesame, balancing acidity and loading it with calcium. Price: ₹460 for 1L!";
    }
    if (cleanText.includes('ghani') || cleanText.includes('press') || cleanText.includes('wood') || cleanText.includes('cold')) {
      return "Trinity Organics uses slow-moving Vagai wood ghani mills. The slow rotational speed keeps temperatures under 35°C (cold press), keeping all original phytosterols and vitamins intact. Industrial refined oils are heated to 200°C and use chemical solvents like Hexane, which destroys quality.";
    }
    if (cleanText.includes('shipping') || cleanText.includes('delivery') || cleanText.includes('free') || cleanText.includes('cost')) {
      return "Trinity Organics celebrates mindful delivery and slow-crafted origin. For details, explore our gallery and reach out via contact for personalised support and local sourcing stories.";
    }
    if (cleanText.includes('order') || cleanText.includes('track') || cleanText.includes('my orders')) {
      return "This site is designed as a premium brand showcase. Please explore our curated gallery, learn about the craft, or get in touch for bespoke product access.";
    }
    if (cleanText.includes('admin') || cleanText.includes('adharsh')) {
      return "The Trinity admin workflow is kept separate from the public brand showcase. Please visit the contact page to connect with our team for partnership or product inquiries.";
    }

    return "Thank you for asking! I am the Trinity assistant. You can explore our oil traditions, gallery showcase, and the craft behind every premium bottle.";
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-body text-left">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="p-4 bg-primary hover:bg-accent text-white hover:text-primary-dark rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center focus:outline-none"
        >
          <MessageSquare className="h-6 w-6" />
        </button>
      )}

      {/* Expanded Chat Box */}
      {isOpen && (
        <div className="w-[330px] sm:w-[360px] h-[480px] bg-white border border-cream-dark rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-primary text-white p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-2">
              <div className="p-1 bg-white/10 rounded-lg">
                <Leaf className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h4 className="font-heading text-sm font-bold tracking-wide">Trinity Assistant</h4>
                <span className="text-[10px] text-accent font-semibold uppercase tracking-wider block">Online Support</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Log */}
          <div className="flex-grow p-4 overflow-y-auto space-y-3 bg-cream/10">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-sm font-light ${
                    msg.sender === 'user'
                      ? 'bg-primary text-white rounded-tr-none'
                      : 'bg-white border border-cream-dark text-charcoal rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[8px] text-secondary/70 mt-1 px-1">{msg.time}</span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div className="bg-white border border-cream-dark rounded-2xl rounded-tl-none px-4 py-2.5 shadow-sm text-xs text-secondary flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-secondary/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-secondary/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-secondary/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-cream-dark bg-white flex items-center space-x-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-grow px-4 py-2.5 bg-cream border border-cream-dark text-charcoal rounded-full text-xs focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="p-2.5 bg-primary hover:bg-accent text-white hover:text-primary-dark rounded-full transition-all duration-300 flex items-center justify-center focus:outline-none"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
