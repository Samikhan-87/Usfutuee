
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, RefreshCw, ThumbsUp, ThumbsDown, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuth } from '@/context/AuthContext';

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

// Mock suggestions for the AI chatbot
const SUGGESTIONS = [
  "How do I check my grades?",
  "When is the next parent-teacher meeting?",
  "How do I submit an assignment?",
  "What extracurricular activities are available?",
  "How do I contact my teacher?",
  "What resources are available for studying?",
  "How do I apply for a scholarship?",
  "What is the school calendar for this year?"
];

// Initial messages for the chat
const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    role: "assistant",
    content: "Hello! I'm EduBot, your educational assistant. How can I help you today?",
    timestamp: new Date().toISOString()
  }
];

export const ChatbotTab: React.FC = () => {
  const { user } = useAuth();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (input.trim() === "") return;
    
    // Add user message
    const newUserMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: input,
      timestamp: new Date().toISOString()
    };
    
    setMessages([...messages, newUserMessage]);
    setInput("");
    setIsTyping(true);
    
    // Simulate AI response after a delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        role: "assistant",
        content: generateResponse(input),
        timestamp: new Date().toISOString()
      };
      
      setMessages(prevMessages => [...prevMessages, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestion = (suggestion: string) => {
    setInput(suggestion);
    handleSend();
  };

  const generateResponse = (query: string): string => {
    // Simple mock responses
    const responses = {
      "grades": "You can check your grades by logging into your student portal and navigating to the 'Grades' section.",
      "meeting": "The next parent-teacher meeting is scheduled for October 25th. Please check your email for details.",
      "assignment": "To submit an assignment, go to your course page, find the assignment, and click 'Submit'. You can upload files or type your response directly.",
      "activities": "We offer various extracurricular activities including sports, music, debate, robotics, and art clubs. Check the 'Activities' tab for more details.",
      "contact": "You can contact your teacher through the messaging system in the portal, or via email.",
      "resources": "Study resources include digital textbooks, video lectures, practice quizzes, and the online library. All are accessible through your student portal.",
      "scholarship": "Scholarship applications open every semester. Visit the 'Financial Aid' section in your portal for requirements and deadlines.",
      "calendar": "The school calendar is available in the 'Calendar' section of your portal. It shows holidays, exam periods, and important events."
    };
    
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes("grade")) return responses.grades;
    if (lowerQuery.includes("meeting")) return responses.meeting;
    if (lowerQuery.includes("assignment")) return responses.assignment;
    if (lowerQuery.includes("activities") || lowerQuery.includes("extracurricular")) return responses.activities;
    if (lowerQuery.includes("contact") || lowerQuery.includes("teacher")) return responses.contact;
    if (lowerQuery.includes("resources") || lowerQuery.includes("study")) return responses.resources;
    if (lowerQuery.includes("scholarship")) return responses.scholarship;
    if (lowerQuery.includes("calendar")) return responses.calendar;
    
    return "I'm sorry, I don't have specific information about that. Please contact the administration office for more details.";
  };

  const resetChat = () => {
    setMessages(INITIAL_MESSAGES);
  };

  return (
    <div className="grid md:grid-cols-[300px_1fr] gap-6 h-[calc(100vh-220px)]">
      <div className="bg-card border border-border rounded-xl p-5 hidden md:block">
        <h3 className="font-semibold mb-4">Suggested Questions</h3>
        <div className="space-y-2">
          {SUGGESTIONS.map((suggestion, index) => (
            <Button 
              key={index}
              variant="ghost" 
              className="justify-start w-full text-left h-auto py-2"
              onClick={() => handleSuggestion(suggestion)}
            >
              {suggestion}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col h-full">
        <div className="p-4 border-b border-border flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <h3 className="font-medium">EduBot Assistant</h3>
          </div>
          <Button variant="ghost" size="icon" onClick={resetChat}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
        
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}
              >
                {message.role === 'assistant' && (
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                
                <div className={`rounded-lg p-3 max-w-[80%] ${
                  message.role === 'user' 
                    ? 'bg-primary text-primary-foreground ml-12' 
                    : 'bg-muted'
                }`}>
                  <p className="text-sm">{message.content}</p>
                  <div className="mt-1 flex justify-between items-center">
                    <span className="text-xs opacity-70">
                      {new Date(message.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                    
                    {message.role === 'assistant' && (
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <ThumbsUp className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <ThumbsDown className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
                
                {message.role === 'user' && (
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center shrink-0 mt-1">
                    <User className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="rounded-lg p-3 bg-muted">
                  <div className="flex gap-1 items-center">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span className="text-sm">EduBot is typing...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t border-border">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <Input 
              placeholder="Type your message..." 
              value={input} 
              onChange={(e) => setInput(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" className="shrink-0">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

