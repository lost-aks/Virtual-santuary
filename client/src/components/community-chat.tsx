import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useWebSocket } from "@/lib/websocket";
import { 
  MessageCircle, 
  Send, 
  Users, 
  Heart,
  Shield
} from "lucide-react";

interface CommunityMessage {
  id: number;
  userId: string;
  message: string;
  anonymous: boolean;
  timestamp: string;
}

export default function CommunityChat() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [message, setMessage] = useState("");
  const [onlineCount, setOnlineCount] = useState(47);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // WebSocket connection
  const { isConnected, sendMessage } = useWebSocket('/ws', {
    onMessage: (data) => {
      if (data.type === 'new_message') {
        queryClient.invalidateQueries({ queryKey: ["/api/community/messages"] });
      } else if (data.type === 'user_count') {
        setOnlineCount(data.count);
      }
    }
  });

  // Fetch community messages
  const { data: messages, isLoading } = useQuery({
    queryKey: ["/api/community/messages"],
    retry: false,
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (messageData: {
      message: string;
      anonymous: boolean;
    }) => {
      return await apiRequest("POST", "/api/community/messages", messageData);
    },
    onSuccess: () => {
      setMessage("");
      queryClient.invalidateQueries({ queryKey: ["/api/community/messages"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Announce WebSocket connection
  useEffect(() => {
    if (isConnected) {
      sendMessage({ type: 'join_community' });
    }
  }, [isConnected, sendMessage]);

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    sendMessageMutation.mutate({
      message: message.trim(),
      anonymous: true // Always anonymous for this implementation
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getAnonymousAvatar = (userId: string) => {
    // Generate consistent color based on user ID
    const colors = [
      'from-teal-400 to-sage-400',
      'from-lavender-400 to-coral-400',
      'from-coral-400 to-lavender-400',
      'from-sage-400 to-teal-400',
      'from-blue-400 to-purple-400',
      'from-pink-400 to-rose-400',
      'from-indigo-400 to-blue-400',
      'from-emerald-400 to-teal-400'
    ];
    
    const hash = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const colorIndex = hash % colors.length;
    const letter = String.fromCharCode(65 + (hash % 26)); // A-Z
    
    return {
      color: colors[colorIndex],
      letter
    };
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <Card className="h-[600px] flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <MessageCircle className="w-5 h-5 mr-2 text-teal-600" />
            Anonymous Support Chat
          </CardTitle>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
            <Badge 
              variant="secondary" 
              className={`${isConnected ? 'bg-sage-100 text-sage-700' : 'bg-gray-100 text-gray-700'}`}
            >
              <Users className="w-3 h-3 mr-1" />
              {onlineCount} online
            </Badge>
          </div>
        </div>
        
        {/* Community Guidelines Banner */}
        <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center text-sm text-blue-700">
            <Shield className="w-4 h-4 mr-2" />
            <span>This is a safe space for anonymous support. Be kind and respectful.</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scrollbar">
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500 mx-auto"></div>
            </div>
          ) : (
            <>
              {messages?.map((msg: CommunityMessage) => {
                const avatar = getAnonymousAvatar(msg.userId);
                return (
                  <div key={msg.id} className="flex items-start space-x-3">
                    <div className={`w-8 h-8 bg-gradient-to-br ${avatar.color} rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0`}>
                      {avatar.letter}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="message-bubble rounded-xl p-3">
                        <div className="text-sm text-gray-800 break-words">
                          {msg.message}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="text-xs text-gray-500">
                            Anonymous • {formatTimestamp(msg.timestamp)}
                          </div>
                          <button 
                            className="text-gray-400 hover:text-red-500 transition-colors"
                            onClick={() => {
                              toast({
                                title: "Support sent",
                                description: "Your virtual hug has been sent!",
                              });
                            }}
                          >
                            <Heart className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }) || (
                <div className="text-center py-8 text-gray-500">
                  <MessageCircle className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No messages yet</p>
                  <p className="text-xs text-gray-400">Be the first to share your thoughts</p>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Message Input */}
        <div className="border-t border-gray-100 p-4">
          <div className="flex space-x-3">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Share your thoughts anonymously..."
              className="flex-1 border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              disabled={sendMessageMutation.isPending || !isConnected}
              maxLength={500}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!message.trim() || sendMessageMutation.isPending || !isConnected}
              className="bg-gradient-to-r from-teal-500 to-sage-500 text-white px-6 hover:shadow-lg transition-all duration-300"
            >
              {sendMessageMutation.isPending ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>
          
          <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
            <span>Press Enter to send • Shift+Enter for new line</span>
            <span>{message.length}/500</span>
          </div>
          
          {!isConnected && (
            <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-700">
              Reconnecting to chat...
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
