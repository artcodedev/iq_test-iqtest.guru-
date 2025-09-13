import React, { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { type SetupIntentResult } from '@stripe/stripe-js';

interface CheckoutFormProps {
  setMessage: (message: string) => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ setMessage }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error, setupIntent }: SetupIntentResult = await stripe.confirmSetup({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/return-page`,
      },
      redirect: 'if_required',
    });

    if (error) {
      setMessage(error.message || 'Произошла непредвиденная ошибка.');
    } else if (setupIntent && setupIntent.status === 'succeeded') {
      setMessage('Ваш платежный метод успешно сохранен! Мы начинаем подписку.');

    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement options={{ layout: 'tabs' }} />
      <button disabled={isLoading || !stripe || !elements} id="submit" style={{ marginTop: '20px' }}>
        {isLoading ? 'Загрузка...' : 'Подписаться'}
      </button>
      <div id="payment-message" style={{ color: 'red', marginTop: '10px' }}></div>
    </form>
  );
};

export default CheckoutForm;