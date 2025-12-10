'use client';

import { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { Check, X, Info, AlertTriangle } from 'lucide-react';

// Types
interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

// Context
const ToastContext = createContext<ToastContextType | undefined>(undefined);

// Hook
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

// Provider
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts(prev => [...prev, { ...toast, id }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
}

// Container
function ToastContainer({
  toasts,
  removeToast,
}: {
  toasts: Toast[];
  removeToast: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 max-w-sm w-full px-4">
      {toasts.map((toast, index) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onClose={() => removeToast(toast.id)}
          style={{ animationDelay: `${index * 50}ms` }}
        />
      ))}
    </div>
  );
}

// Individual Toast
function ToastItem({
  toast,
  onClose,
  style,
}: {
  toast: Toast;
  onClose: () => void;
  style?: React.CSSProperties;
}) {
  useEffect(() => {
    const duration = toast.duration || 4000;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [toast.duration, onClose]);

  const IconComponents = {
    success: Check,
    error: X,
    info: Info,
    warning: AlertTriangle,
  };

  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-amber-500',
  };

  const IconComponent = IconComponents[toast.type];

  return (
    <div
      className="bg-white rounded-playful shadow-lg border border-gray-100 p-3 animate-slide-up flex items-center gap-3"
      style={style}
    >
      <div
        className={`w-8 h-8 rounded-full ${colors[toast.type]} text-white flex items-center justify-center`}
      >
        <IconComponent className="w-4 h-4" />
      </div>
      <p className="flex-1 text-sm text-gray-700">{toast.message}</p>
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-gray-600 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

// Quick helper functions
export function toast(message: string, type: Toast['type'] = 'info') {
  // This is a placeholder - in real usage, you'd use the hook
  console.log(`Toast [${type}]: ${message}`);
}
