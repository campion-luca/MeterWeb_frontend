import { message } from 'antd';

/**
 * Gestisce in modo standardizzato gli errori API o generici
 */
export const handleApiError = (error: unknown, fallbackMessage = 'Si è verificato un errore.') => {
  let errorMessage = fallbackMessage;

  if (error && typeof error === 'object' && 'response' in error) {
    const axiosError = error as any;
    errorMessage = axiosError.response?.data?.message || fallbackMessage;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  console.error('Errore gestito globalmente:', error);
  message.error(errorMessage);
};
