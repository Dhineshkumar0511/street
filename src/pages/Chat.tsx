import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Send,
  Phone,
  Video,
  MoreHorizontal,
  Search,
  Paperclip,
  Smile,
  MapPin,
  Clock,
  CheckCheck,
} from "lucide-react";
import { mockChatMessages, mockSuppliers, ChatMessage } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const Chat = () => {
  const [selectedChatId, setSelectedChatId] = useState("s1");
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Mock chat list with suppliers
  const chatList = mockSuppliers.map(supplier => ({
    id: supplier.id,
    name: supplier.name,
    avatar: supplier.avatar,
    lastMessage: "Sure! That will be ₹400 total. I can deliver by 7 AM tomorrow.",
    lastMessageTime: "10:37 AM",
    unreadCount: supplier.id === "s1" ? 0 : Math.floor(Math.random() * 3),
    isOnline: Math.random() > 0.5,
    typing: false,
  }));

  const selectedChat = chatList.find(chat => chat.id === selectedChatId);
  const selectedSupplier = mockSuppliers.find(s => s.id === selectedChatId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: "vendor1",
      senderName: "You",
      message: messageText,
      timestamp: new Date().toISOString(),
      type: "sent",
    };

    setMessages(prev => [...prev, newMessage]);
    setMessageText("");

    // Simulate supplier response after 2 seconds
    setTimeout(() => {
      const responses = [
        "I'll check our stock and get back to you shortly.",
        "Yes, we have that available. What quantity do you need?",
        "Our delivery is available tomorrow morning. Is that okay?",
        "Let me confirm the price and I'll send you the details.",
        "Perfect! I'll prepare your order right away.",
      ];

      const responseMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        senderId: selectedChatId,
        senderName: selectedChat?.name || "Supplier",
        message: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toISOString(),
        type: "received",
      };

      setMessages(prev => [...prev, responseMessage]);
    }, 2000);
  };

  const handleVoiceCall = () => {
    toast({
      title: "Voice Call",
      description: `Calling ${selectedChat?.name}...`,
    });
  };

  const handleVideoCall = () => {
    toast({
      title: "Video Call",
      description: `Starting video call with ${selectedChat?.name}...`,
    });
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[80vh]">
        {/* Chat List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Messages</span>
              <Badge variant="secondary">{chatList.filter(c => c.unreadCount > 0).length}</Badge>
            </CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input placeholder="Search conversations..." className="pl-10" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {chatList.map((chat) => (
                <div
                  key={chat.id}
                  className={`p-4 cursor-pointer hover:bg-muted/50 transition-colors ${
                    selectedChatId === chat.id ? "bg-primary/10 border-r-2 border-primary" : ""
                  }`}
                  onClick={() => setSelectedChatId(chat.id)}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-warm rounded-full flex items-center justify-center text-lg">
                        {chat.avatar}
                      </div>
                      {chat.isOnline && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium truncate">{chat.name}</p>
                        <span className="text-xs text-muted-foreground">{chat.lastMessageTime}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground truncate">
                          {chat.typing ? (
                            <span className="text-primary">Typing...</span>
                          ) : (
                            chat.lastMessage
                          )}
                        </p>
                        {chat.unreadCount > 0 && (
                          <Badge className="ml-2 h-5 w-5 p-0 text-xs bg-primary">
                            {chat.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Window */}
        <Card className="lg:col-span-3 flex flex-col">
          {selectedChat && selectedSupplier ? (
            <>
              {/* Chat Header */}
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-warm rounded-full flex items-center justify-center text-lg">
                        {selectedChat.avatar}
                      </div>
                      {selectedChat.isOnline && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold">{selectedChat.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <span>{selectedChat.isOnline ? "Online" : "Offline"}</span>
                        <span>•</span>
                        <MapPin className="h-3 w-3" />
                        <span>{selectedSupplier.distance}km away</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" onClick={handleVoiceCall}>
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleVideoCall}>
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === "sent" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.type === "sent"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      <p className="text-sm">{message.message}</p>
                      <div className={`flex items-center justify-end space-x-1 mt-1 ${
                        message.type === "sent" ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}>
                        <span className="text-xs">{formatTime(message.timestamp)}</span>
                        {message.type === "sent" && (
                          <CheckCheck className="h-3 w-3" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Message Input */}
              <div className="border-t p-4">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                  <Button type="button" variant="outline" size="sm">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button type="button" variant="outline" size="sm">
                    <Smile className="h-4 w-4" />
                  </Button>
                  <Input
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1"
                  />
                  <Button type="submit" variant="warm" disabled={!messageText.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">💬</div>
                <h3 className="text-xl font-semibold mb-2">Select a conversation</h3>
                <p className="text-muted-foreground">
                  Choose a supplier from the list to start chatting
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Quick Contact Cards */}
      {selectedSupplier && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Supplier Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-sm text-muted-foreground">{selectedSupplier.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-sm text-muted-foreground">{selectedSupplier.address}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Delivery Time</p>
                  <p className="text-sm text-muted-foreground">Same day delivery</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Chat;