'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface InvestmentData {
  balance: number;
  initial: number;
  change: number;
  changePercent: string;
  history: { time: number; balance: number }[];
}

export default function InvestmentPage() {
  const router = useRouter();
  const [data, setData] = useState<InvestmentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (!token || !user) {
      router.push('/login');
      return;
    }

    const parsed = JSON.parse(user);
    if (!parsed.isInvestment) {
      router.push('/');
      return;
    }

    // Fetch investment data
    const fetchData = async () => {
      try {
        const res = await fetch('https://tesla-bnej.onrender.com/api/investment', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (!res.ok) {
          throw new Error('Failed to load investment data');
        }

        const result = await res.json();
        setData(result);
        setError('');
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Poll every 3 seconds for live updates (matches backend interval)
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-xl">Loading investment data...</div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error || 'Unable to load data'}</p>
          <button
            onClick={() => router.push('/login')}
            className="px-6 py-2 bg-white text-black rounded-full"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const isPositive = data.change >= 0;
  const initialAmount = data.initial || 10000000;

  return (
    <div className="min-h-screen pt-20 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-light mb-2">Investment Portfolio</h1>
        <p className="text-gray-400 mb-10">Live Bitcoin-style growth simulation</p>

        {/* Main Balance Card */}
        <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-3xl p-8 mb-8">
          <p className="text-sm text-gray-400 mb-2">Total Balance</p>
          <div className="flex items-end gap-4 mb-4">
            <h2 className="text-5xl md:text-6xl font-light">
              ${data.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            <span className={`text-2xl font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {isPositive ? '+' : ''}{data.changePercent}%
            </span>
          </div>
          <p className={`text-lg ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}${data.change.toLocaleString('en-US', { minimumFractionDigits: 2 })} from initial ${initialAmount.toLocaleString('en-US')}
          </p>
        </div>

        {/* Simple Chart Visualization */}
        <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-3xl p-8">
          <h3 className="text-xl mb-6">Recent Performance</h3>
          <div className="h-48 flex items-end gap-1">
            {data.history.map((point, index) => {
              const max = Math.max(...data.history.map(p => p.balance));
              const min = Math.min(...data.history.map(p => p.balance));
              const height = ((point.balance - min) / (max - min || 1)) * 100;
              return (
                <div
                  key={index}
                  className="flex-1 bg-gradient-to-t from-white/20 to-white/60 rounded-t"
                  style={{ height: `${Math.max(height, 5)}%` }}
                  title={`$${point.balance.toFixed(2)}`}
                />
              );
            })}
          </div>
          <p className="text-xs text-gray-500 mt-4 text-center">
            Updates every 3 seconds
          </p>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          This is the live status of your investment 
        </div>
      </div>
    </div>
  );
}