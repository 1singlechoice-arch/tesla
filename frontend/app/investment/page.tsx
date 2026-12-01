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

  return (
    <div className="min-h-screen pt-20 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-light mb-2">Investment Portfolio</h1>
        
        {/* Crashed Status Banner */}
        <div className="bg-red-900/40 border border-red-500 rounded-3xl p-8 mb-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-red-400 mb-2">Investment Crashed</h2>
          <p className="text-red-300 text-lg">Your investment account has crashed. The balance has been reduced to zero.</p>
        </div>

        {/* Main Balance Card */}
        <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-3xl p-8 mb-8">
          <p className="text-sm text-gray-400 mb-2">Total Balance</p>
          <div className="flex items-end gap-4 mb-4">
            <h2 className="text-5xl md:text-6xl font-light text-red-400">
              ${data.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            <span className="text-2xl font-medium text-red-400">
              {data.changePercent}%
            </span>
          </div>
          <p className="text-lg text-red-400">
            ${data.change.toLocaleString('en-US', { minimumFractionDigits: 2 })} from initial ${data.initial.toLocaleString()}
          </p>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          Account status: Crashed
        </div>
      </div>
    </div>
  );