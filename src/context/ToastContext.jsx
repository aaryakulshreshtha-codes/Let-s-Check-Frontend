import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, LogOut, AlertCircle, X } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(({ title, message, type = 'success', duration = 3500 }) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}

      {/* Toast Notification Stack */}
      <div className="fixed top-20 right-4 sm:right-6 z-[100] flex flex-col gap-2.5 w-[calc(100%-2rem)] sm:w-80 pointer-events-none">
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isError = toast.type === 'error';
          const Icon = isError ? AlertCircle : isSuccess ? CheckCircle2 : LogOut;

          return (
            <div
              key={toast.id}
              className={`pointer-events-auto rounded-2xl p-4 shadow-lg border backdrop-blur-md flex items-start gap-3 animate-in fade-in slide-in-from-top-3 duration-200 ${
                isError
                  ? 'bg-[#FFF1F2]/95 dark:bg-[#2A1215]/95 border-[#FECDD3] dark:border-red-500/40 text-[#9F1239] dark:text-red-200'
                  : isSuccess
                  ? 'bg-[#F0FDF4]/95 dark:bg-[#0D261A]/95 border-[#BBF7D0] dark:border-emerald-500/40 text-[#166534] dark:text-emerald-200'
                  : 'bg-[#EFF6FF]/95 dark:bg-[#131D33]/95 border-[#93C5FD] dark:border-[#38BDF8]/40 text-[#0369A1] dark:text-[#BAE6FD]'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                {toast.title && (
                  <p className="text-xs font-bold uppercase tracking-wider font-typewriter">
                    {toast.title}
                  </p>
                )}
                <p className="text-sm font-semibold font-typewriter mt-0.5 break-words">
                  {toast.message}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="shrink-0 p-1 rounded-lg opacity-70 hover:opacity-100 transition-opacity"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);

