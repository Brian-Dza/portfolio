/// <reference types="astro/client" />

interface Window {
  showToast?: (message: string, variant?: 'success' | 'error') => void;
}
