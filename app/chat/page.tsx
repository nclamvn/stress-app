'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Button, SafeBanner, Card } from '@/components/ui';
import {
  ChatBubble,
  QuickActions,
  MissionSuggestion,
  CrisisBanner,
  ChatInput,
} from '@/components/chat';
import type { ChatMessage, ChatResponse, SuggestedMission, SafetyFlag } from '@/lib/chat/types';
import type { StressSeverity } from '@/lib/db/types';

// Mock user context - in production, fetch from API/state
const MOCK_USER_CONTEXT = {
  stressSeverity: 'moderate' as StressSeverity,
  hasCompletedAssessment: true,
  currentStreak: 2,
  recentMissions: [
    { code: 'SOS_478_BREATHING', title: 'Thở 4-7-8', completedAt: new Date('2024-12-08') },
  ],
};

export default function ChatPage() {
  // State
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showCrisisBanner, setShowCrisisBanner] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [suggestedMissions, setSuggestedMissions] = useState<SuggestedMission[]>([]);
  const [highestSafetyFlag, setHighestSafetyFlag] = useState<SafetyFlag>('none');

  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Load starter message on mount
  useEffect(() => {
    const loadStarterMessage = async () => {
      try {
        const response = await fetch('/api/chat');
        const data = await response.json();
        if (data.message) {
          setMessages([{
            ...data.message,
            timestamp: new Date(data.message.timestamp),
          }]);
        }
      } catch (error) {
        console.error('Failed to load starter message:', error);
        // Fallback starter message
        setMessages([{
          id: 'starter',
          role: 'assistant',
          content: `Chào bạn, mình là người bạn đồng hành của bạn.

Mình ở đây để lắng nghe bạn. Bạn có thể chia sẻ bất cứ điều gì đang trong lòng.

*Lưu ý: Mình là AI, không phải bác sĩ hay chuyên gia tâm lý.*

Hôm nay bạn cảm thấy thế nào?`,
          timestamp: new Date(),
        }]);
      }
    };

    loadStarterMessage();
  }, []);

  // Scroll when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Send message
  const handleSendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    // Mark session as started
    if (!sessionStarted) {
      setSessionStarted(true);
    }

    // Add user message
    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setSuggestedMissions([]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          history: messages,
          context: MOCK_USER_CONTEXT,
        }),
      });

      const data: ChatResponse = await response.json();

      if (data.message) {
        // Add assistant message
        setMessages(prev => [...prev, {
          ...data.message,
          timestamp: new Date(data.message.timestamp),
        }]);

        // Handle safety flags
        if (data.safetyFlag === 'crisis') {
          setShowCrisisBanner(true);
          setHighestSafetyFlag('crisis');
        } else if (data.safetyFlag === 'concern' && highestSafetyFlag !== 'crisis') {
          setHighestSafetyFlag('concern');
        }

        // Handle mission suggestions
        if (data.suggestedMissions && data.suggestedMissions.length > 0) {
          setSuggestedMissions(data.suggestedMissions);
        }
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      // Add error message
      setMessages(prev => [...prev, {
        id: `error_${Date.now()}`,
        role: 'assistant',
        content: 'Xin lỗi, có lỗi xảy ra. Bạn có thể thử lại không?',
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Quick action handler
  const handleQuickAction = (message: string) => {
    handleSendMessage(message);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-80px)]">
      {/* Crisis Banner */}
      {showCrisisBanner && (
        <CrisisBanner
          variant="sticky"
          onDismiss={() => setShowCrisisBanner(false)}
        />
      )}

      {/* Chat Header */}
      <div className="flex-shrink-0 border-b border-gray-100 bg-white px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-500" />
            </div>
            <div>
              <h1 className="font-semibold text-gray-900">
                Người bạn đồng hành
              </h1>
              <p className="text-xs text-gray-500">
                Không phải bác sĩ, nhưng luôn lắng nghe bạn
              </p>
            </div>
          </div>

          {/* Assessment prompt if not completed */}
          {!MOCK_USER_CONTEXT.hasCompletedAssessment && (
            <Link href="/assessment/quick-stress">
              <Button variant="outline" size="sm">
                Làm khảo sát
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-2"
      >
        {messages.map((message) => (
          <div key={message.id}>
            <ChatBubble message={message} />

            {/* Show mission suggestions after assistant message */}
            {message.role === 'assistant' &&
              message.id === messages[messages.length - 1]?.id &&
              suggestedMissions.length > 0 && (
                <div className="ml-8">
                  <MissionSuggestion missions={suggestedMissions} />
                </div>
              )}
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="bg-gray-100 rounded-playful-lg px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-sm text-gray-500">Đang suy nghĩ...</span>
              </div>
            </div>
          </div>
        )}

        {/* Scroll anchor */}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions (show before first user message) */}
      {!sessionStarted && messages.length === 1 && (
        <div className="flex-shrink-0 px-4 pb-2">
          <QuickActions onSelect={handleQuickAction} disabled={isLoading} />
        </div>
      )}

      {/* Input Area */}
      <div className="flex-shrink-0 px-4 pb-4 pt-2 bg-gray-50 border-t border-gray-100">
        <ChatInput
          onSend={handleSendMessage}
          disabled={isLoading}
          placeholder="Chia sẻ với mình..."
        />
      </div>

      {/* Safety Footer */}
      <div className="flex-shrink-0 px-4 pb-2 bg-gray-50">
        <p className="text-xs text-gray-400 text-center">
          Nếu bạn cần hỗ trợ khẩn cấp, hãy gọi{' '}
          <a href="tel:1800599920" className="text-primary-600 hover:underline font-medium">
            1800 599 920
          </a>
          {' '}(miễn phí, 24/7)
        </p>
      </div>
    </div>
  );
}
