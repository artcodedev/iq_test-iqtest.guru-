import React, { useState, useEffect } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe, type StripeElementsOptions } from '@stripe/stripe-js';
import CheckoutForm from '../Components/CheckoutFormProps.component'; 
import axios from 'axios';

const STRIPE_PUBLISHABLE_KEY = 'key'; 
const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);

const Payment: React.FC = () => {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    const fetchClientSecret = async () => {
      try {
        const response = await axios.post<{ clientSecret: string }>('http://localhost:5010/create-setup-intent');
        setClientSecret(response.data.clientSecret);
      } catch (error) {
        console.error("Error fetching client secret:", error);
        setMessage('Ошибка загрузки платежной формы. Пожалуйста, попробуйте еще раз.');
      }
    };
    fetchClientSecret();
  }, []);

  const appearance: StripeElementsOptions['appearance'] = {
    theme: 'stripe',
    labels: 'floating',
    variables: {
      colorPrimary: '#6772E5',
    },
  };

  const options: any = {
    clientSecret,
    appearance,
    mode: "setup", 
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
        <h1>Подпишитесь на еженедельный план!</h1>
        {clientSecret && stripePromise ? (
          <Elements options={options} stripe={stripePromise}>
            <CheckoutForm setMessage={setMessage} />
          </Elements>
        ) : (
          <p>{message || 'Загрузка платежной формы...'}</p>
        )}
      </div>
    </div>
  );
};

export default Payment;