// src/hooks/use-toast.ts
'use client';

import toast from 'react-hot-toast';

interface ToastProps {
  title?: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

export function useToast() {
  const showToast = ({ title, description, variant = 'default' }: ToastProps) => {
    if (variant === 'destructive') {
      toast.error(title || '', {
        duration: 4000,
        position: 'top-center',
      });
    } else {
      toast.success(title || '', {
        duration: 4000,
        position: 'top-center',
      });
    }
  };

  return { toast: showToast };
}

export { Toaster } from 'react-hot-toast';