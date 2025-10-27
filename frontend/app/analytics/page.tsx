'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import toast from 'react-hot-toast';
import { AnalyticsResponse } from '@/types';

export default function AnalyticsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'yearly'>('daily');
  const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (user.role !== 'OWNER') {
      router.push('/dashboard');
      return;
    }

    if (user.workspaceId) {
      fetchAnalytics();
    }
  }, [user, period, router]);

  const fetchAnalytics = async () => {
    try {
      if (!user?.workspaceId) return;

      let response;
      switch (period) {
        case 'daily':
          response = await api.getDailyAnalytics(user.workspaceId);
          break;
        case 'weekly':
          response = await api.getWeeklyAnalytics(user.workspaceId);
          break;
        case 'yearly':
          response = await api.getYearlyAnalytics(user.workspaceId);
          break;
      }

      if (response.success) {
        setAnalytics(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch analytics');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">Loading analytics...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
            <button
              onClick={() => router.push('/dashboard')}
              className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Back to Dashboard
            </button>
          </div>

          {/* Navigation */}
          <div className="flex space-x-4 border-b border-gray-200">
            <button
              onClick={() => router.push('/dashboard')}
              className="px-4 py-2 text-gray-500 hover:text-gray-900"
            >
              Dashboard
            </button>
            <button
              onClick={() => router.push('/menu')}
              className="px-4 py-2 text-gray-500 hover:text-gray-900"
            >
              Menu
            </button>
            <button
              onClick={() => router.push('/analytics')}
              className="px-4 py-2 text-gray-900 border-b-2 border-gray-900 font-medium"
            >
              Analytics
            </button>
          </div>
        </div>

        {/* Period Selector */}
        <div className="mb-6">
          <div className="inline-flex rounded-md shadow-sm" role="group">
            <button
              onClick={() => setPeriod('daily')}
              className={`px-4 py-2 text-sm font-medium rounded-l-lg border ${
                period === 'daily'
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => setPeriod('weekly')}
              className={`px-4 py-2 text-sm font-medium border-t border-b ${
                period === 'weekly'
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setPeriod('yearly')}
              className={`px-4 py-2 text-sm font-medium rounded-r-lg border ${
                period === 'yearly'
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Analytics Cards */}
        {analytics && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500">Total Orders</h3>
                <p className="mt-2 text-3xl font-bold text-gray-900">{analytics.totalOrders}</p>
                <p className="mt-1 text-xs text-gray-500">
                  {period.charAt(0).toUpperCase() + period.slice(1)} period
                </p>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
                <p className="mt-2 text-3xl font-bold text-gray-900">
                  {formatCurrency(analytics.totalRevenue)}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {period.charAt(0).toUpperCase() + period.slice(1)} period
                </p>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500">Average Order Value</h3>
                <p className="mt-2 text-3xl font-bold text-gray-900">
                  {formatCurrency(analytics.averageOrderValue)}
                </p>
                <p className="mt-1 text-xs text-gray-500">Per order</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Insights</h3>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Total Orders:</span>
                  <span className="font-medium text-gray-900">{analytics.totalOrders}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Total Revenue:</span>
                  <span className="font-medium text-gray-900">
                    {formatCurrency(analytics.totalRevenue)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Average Order Value:</span>
                  <span className="font-medium text-gray-900">
                    {formatCurrency(analytics.averageOrderValue)}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Unique Customers:</span>
                  <span className="font-medium text-gray-900">{analytics.uniqueCustomers}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {!analytics && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500">No analytics data available for this period.</p>
          </div>
        )}
      </div>
    </div>
  );
}
