'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils/cn';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({
  onSend,
  disabled = false,
  placeholder = 'Nhập tin nhắn...',
}: ChatInputProps) {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [message]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmedMessage = message.trim();
    if (trimmedMessage && !disabled) {
      onSend(trimmedMessage);
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="flex items-end gap-2 p-2 bg-white border border-gray-200 rounded-playful-lg shadow-soft">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          className={cn(
            'flex-1 px-3 py-2 text-sm resize-none',
            'border-0 focus:ring-0 focus:outline-none',
            'placeholder:text-gray-400',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'max-h-[120px]'
          )}
        />
        <button
          type="submit"
          disabled={disabled || !message.trim()}
          className={cn(
            'px-4 py-2 rounded-playful font-medium text-sm transition-all',
            'bg-primary-500 text-white',
            'hover:bg-primary-600',
            'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary-500',
            'flex items-center gap-1'
          )}
        >
          Gửi
          <span className="text-xs opacity-75">↵</span>
        </button>
      </div>
      <p className="text-xs text-gray-400 text-center mt-1">
        Nhấn Enter để gửi, Shift+Enter để xuống dòng
      </p>
    </form>
  );
}
