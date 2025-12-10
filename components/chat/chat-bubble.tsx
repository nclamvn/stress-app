'use client';

import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { ChatMessage } from '@/lib/chat/types';

interface ChatBubbleProps {
  message: ChatMessage;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system' || message.metadata?.isSystemAlert;

  // Format time
  const formatTime = (date: Date) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // System alert style
  if (isSystem) {
    return (
      <div className="flex justify-center my-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-playful px-4 py-2 max-w-[90%]">
          <p className="text-sm text-yellow-800 text-center">
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex mb-4',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      <div
        className={cn(
          'max-w-[85%] md:max-w-[75%]',
          isUser ? 'order-2' : 'order-1'
        )}
      >
        {/* Avatar for assistant */}
        {!isUser && (
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center">
              <Heart className="w-3.5 h-3.5 text-primary-500" />
            </div>
            <span className="text-xs text-gray-500">Người bạn đồng hành</span>
          </div>
        )}

        {/* Message bubble */}
        <div
          className={cn(
            'px-4 py-3 rounded-playful-lg',
            isUser
              ? 'bg-primary-500 text-white rounded-br-sm'
              : 'bg-gray-100 text-gray-800 rounded-bl-sm'
          )}
        >
          {/* Render content with line breaks */}
          <div className="whitespace-pre-wrap text-sm leading-relaxed">
            {message.content.split('\n').map((line, i) => (
              <span key={i}>
                {/* Handle bold text */}
                {line.split(/(\*\*[^*]+\*\*)/).map((part, j) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    return (
                      <strong key={j} className={isUser ? 'text-white' : 'text-gray-900'}>
                        {part.slice(2, -2)}
                      </strong>
                    );
                  }
                  return part;
                })}
                {i < message.content.split('\n').length - 1 && <br />}
              </span>
            ))}
          </div>
        </div>

        {/* Timestamp */}
        <div
          className={cn(
            'text-xs text-gray-400 mt-1',
            isUser ? 'text-right' : 'text-left'
          )}
        >
          {formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  );
}
