"use client"

import { useRouter } from 'next/navigation';
import { useCallback, useEffect } from 'react';

export const useScrollToForm = () => {
  const router = useRouter();

  // Функция для скролла к форме
  const scrollToFormElement = useCallback(() => {
    const formElement = document.querySelector('[data-form="application"]');
    if (formElement) {
      // Небольшая задержка для корректного скролла
      setTimeout(() => {
        formElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'end',
          inline: 'nearest'
        });
      }, 100);
    }
  }, []);

  // Обработка хеша при загрузке страницы
  useEffect(() => {
    if (window.location.hash === '#application-form') {
      // Небольшая задержка для полной загрузки страницы
      setTimeout(() => {
        scrollToFormElement();
      }, 100);
    }
  }, [scrollToFormElement]);

  const scrollToForm = useCallback(() => {
    // Если мы уже на странице контактов, просто скроллим к форме
    if (window.location.pathname === '/contacts') {
      scrollToFormElement();
    } else {
      // Если мы на другой странице, переходим на страницу контактов с хешем
      router.push('/contacts#application-form');
    }
  }, [router, scrollToFormElement]);

  return scrollToForm;
};
