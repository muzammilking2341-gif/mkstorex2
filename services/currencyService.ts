import { useState, useEffect } from 'react';
import { CURRENCIES } from '../constants';

class CurrencyService extends EventTarget {
  private currentCurrencyCode = localStorage.getItem('shopgenie_currency') || 'USD';

  get currentCurrency() {
    return CURRENCIES.find(c => c.code === this.currentCurrencyCode) || CURRENCIES[0];
  }

  setCurrency(code: string) {
    this.currentCurrencyCode = code;
    localStorage.setItem('shopgenie_currency', code);
    this.dispatchEvent(new Event('change'));
  }

  formatPrice(priceInUsd: number) {
    const currency = this.currentCurrency;
    const value = priceInUsd * currency.rate;
    return `${currency.symbol}${value.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
  }
}

export const currencyService = new CurrencyService();

// React Hook for using currency
export const useCurrency = () => {
  const [currency, setCurrency] = useState(currencyService.currentCurrency);
  const [key, setKey] = useState(0); // Force update key

  useEffect(() => {
    const handler = () => {
      setCurrency(currencyService.currentCurrency);
      setKey(prev => prev + 1);
    };
    currencyService.addEventListener('change', handler);
    return () => currencyService.removeEventListener('change', handler);
  }, []);

  return {
    ...currency,
    formatPrice: (price: number) => currencyService.formatPrice(price)
  };
};