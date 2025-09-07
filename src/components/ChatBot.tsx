import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { MessageCircle, X, Send } from "lucide-react";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your skincare assistant. Ask me anything about products, routines, or skincare concerns! 💫",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");

  const getSmartResponse = (userMessage: string) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('routine') || message.includes('order') || message.includes('apply')) {
      return "Great question! For best results, apply products from thinnest to thickest consistency. Start with cleanser, then toner, serums, moisturizer, and sunscreen in the morning. At night, skip sunscreen and add any treatments like retinol. ✨";
    }
    
    if (message.includes('result') || message.includes('time') || message.includes('long')) {
      return "Most people see initial improvements in 2-4 weeks, but significant changes can take 6-12 weeks. Consistency is key! Keep tracking your progress and be patient with your skin. 💪";
    }
    
    if (message.includes('sensitive') || message.includes('irritation') || message.includes('react')) {
      return "That's a common concern! Start slowly with any new product - use it every other day for the first week to let your skin adjust. Always patch test new products behind your ear first. 🌱";
    }
    
    if (message.includes('vitamin c') || message.includes('retinol') || message.includes('together')) {
      return "Great combination! Use vitamin C serum in the morning for antioxidant protection and retinol at night for renewal. Never use them together in the same routine as they can cause irritation. 🌟";
    }
    
    if (message.includes('acne') || message.includes('breakout') || message.includes('pimple')) {
      return "For acne-prone skin, focus on gentle cleansing with salicylic acid, niacinamide for oil control, and always use sunscreen. Avoid over-cleansing as it can make acne worse! 🌿";
    }
    
    if (message.includes('moisturizer') || message.includes('hydration') || message.includes('dry')) {
      return "Hydration is key for all skin types! Look for hyaluronic acid for lightweight moisture, or ceramides for deeper hydration. Even oily skin needs moisturizer! 💧";
    }
    
    if (message.includes('sunscreen') || message.includes('spf')) {
      return "Sunscreen is the most important anti-aging product! Use SPF 30+ daily, even indoors. Zinc oxide is great for sensitive skin, while chemical sunscreens work well under makeup. ☀️";
    }
    
    if (message.includes('product') || message.includes('recommend')) {
      return "I'd love to help you find the right products! Tell me about your skin type and main concerns, and I can suggest products from our curated selection that would work best for you. 🛍️";
    }
    
    if (message.includes('price') || message.includes('budget') || message.includes('cheap')) {
      return "Great skincare doesn't have to be expensive! Some of the most effective ingredients like niacinamide and hyaluronic acid are available at affordable prices. Focus on a good cleanser, moisturizer, and sunscreen first. 💰";
    }
    
    // Default responses for general questions
    const generalResponses = [
      "That's a wonderful question! Skincare is so personal, and I'm here to help you find what works best for your unique skin. What specific concerns are you dealing with? 🌸",
      "I love helping with skincare questions! Remember, consistency is more important than having the most expensive products. What's your current routine like? ✨",
      "Every skin journey is different! The key is finding products that work for YOUR skin type and concerns. Tell me more about what you're hoping to achieve! 💫",
      "Skincare can feel overwhelming, but you're taking great steps by asking questions! What's the most important skin concern you'd like to address? 🌺",
      "Building confidence in your skincare choices is exactly what we're here for! What part of your routine are you most unsure about? 🌿"
    ];
    
    return generalResponses[Math.floor(Math.random() * generalResponses.length)];
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");

    // Simulate AI response with smart matching
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getSmartResponse(input),
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-primary shadow-soft hover:scale-105 transition-smooth z-50"
        size="sm"
      >
        {isOpen ? (
          <X className="h-6 w-6 text-primary-foreground" />
        ) : (
          <MessageCircle className="h-6 w-6 text-primary-foreground" />
        )}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-80 h-96 flex flex-col shadow-soft z-50">
          {/* Header */}
          <div className="p-4 border-b bg-gradient-primary rounded-t-lg">
            <h3 className="font-semibold text-primary-foreground">Skincare Assistant</h3>
            <p className="text-sm text-primary-foreground/80">Your personal skincare guide</p>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-3 overflow-y-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    message.isUser
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skincare..."
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1"
              />
              <Button
                onClick={handleSend}
                size="sm"
                className="bg-gradient-primary"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default ChatBot;