import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X, Send, Mic, Phone, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  urgency?: 'mild' | 'consult' | 'emergency';
  timestamp: Date;
}

interface ChatInterfaceProps {
  onClose: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I\'m your ArogyaAI assistant. I can help you with healthcare guidance in your preferred language. How are you feeling today?',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const languages = [
    { value: 'english', label: 'English' },
    { value: 'hindi', label: 'हिंदी (Hindi)' },
    { value: 'telugu', label: 'తెలుగు (Telugu)' },
    { value: 'tamil', label: 'தமிழ் (Tamil)' },
    { value: 'marathi', label: 'मराठी (Marathi)' },
    { value: 'bengali', label: 'বাংলা (Bengali)' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
  if (!inputMessage.trim()) return;

  const newUserMessage: Message = {
    id: Date.now().toString(),
    content: inputMessage,
    sender: 'user',
    timestamp: new Date()
  };

  setMessages(prev => [...prev, newUserMessage]);
  setInputMessage('');

  try {
    const res = await fetch("http://127.0.0.1:8000/triage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms: inputMessage })
    });

    const data = await res.json();

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: data.triage_result,   // full text from backend
      sender: 'ai',
      urgency: data.urgency || undefined, // backend urgency field
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMessage]);
  } catch (error) {
    console.error("Error fetching triage:", error);

    const errorMessage: Message = {
      id: (Date.now() + 2).toString(),
      content: "⚠️ Sorry, I could not connect to the healthcare assistant. Please try again.",
      sender: "ai",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, errorMessage]);
  }
};


  const handleVoiceInput = () => {
    setIsListening(!isListening);
    // Voice input implementation would go here
  };

  const getUrgencyColor = (urgency?: string) => {
    switch (urgency) {
      case 'mild': return 'bg-green-100 border-green-300';
      case 'consult': return 'bg-orange-100 border-orange-300';
      case 'emergency': return 'bg-red-100 border-red-300';
      default: return 'bg-blue-100 border-blue-300';
    }
  };

  const getUrgencyTag = (urgency?: string) => {
    switch (urgency) {
      case 'mild': return <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs">Mild</span>;
      case 'consult': return <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs">Consult Doctor</span>;
      case 'emergency': return <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs">Emergency</span>;
      default: return null;
    }
  };

  const EmergencyAlert = () => (
    <Card className="bg-red-50 border-red-200 mb-4">
      <CardContent className="p-4">
        <div className="flex items-center mb-3">
          <AlertTriangle className="h-6 w-6 text-red-500 mr-2" />
          <h3 className="text-lg font-semibold text-red-700">Emergency Detected</h3>
        </div>
        <p className="text-red-600 mb-4">Immediate medical attention required</p>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button className="bg-red-500 hover:bg-red-600 text-white flex-1">
            <Phone className="mr-2 h-4 w-4" />
            Call Family
          </Button>
          <Button className="bg-red-600 hover:bg-red-700 text-white flex-1">
            <Phone className="mr-2 h-4 w-4" />
            Call Ambulance
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-t-2xl">
          <div>
            <h2 className="text-lg font-semibold">ArogyaAI Assistant</h2>
            <p className="text-sm text-blue-100">Healthcare guidance in your language</p>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger className="w-40 bg-white/20 border-white/30 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Emergency Alert */}
          {messages.some(m => m.urgency === 'emergency') && <EmergencyAlert />}
          
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-blue-500 text-white rounded-br-lg'
                    : `${getUrgencyColor(message.urgency)} text-gray-800 rounded-bl-lg`
                }`}
              >
                <p>{message.content}</p>
                {message.urgency && (
                  <div className="mt-2 flex justify-end">
                    {getUrgencyTag(message.urgency)}
                  </div>
                )}
                <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your health concern..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleVoiceInput}
              className={`${isListening ? 'bg-red-100 text-red-600' : ''}`}
            >
              <Mic className="h-4 w-4" />
            </Button>
            <Button onClick={handleSendMessage} className="bg-blue-500 hover:bg-blue-600 text-white">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;