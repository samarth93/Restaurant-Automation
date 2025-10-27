'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';

export default function OwnerDashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    activeMenuItems: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user?.workspaceId) {
      fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    try {
      if (!user?.workspaceId) return;

      const [analyticsRes, menuRes] = await Promise.all([
        api.getDailyAnalytics(user.workspaceId),
        api.getOwnerMenu(user.workspaceId),
      ]);

      if (analyticsRes.success && menuRes.success) {
        setStats({
          totalOrders: analyticsRes.data.totalOrders,
          totalRevenue: analyticsRes.data.totalRevenue,
          activeMenuItems: menuRes.data.filter((item) => item.isAvailable).length,
        });
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyMenuLink = () => {
    const link = `${window.location.origin}/menu/${user?.workspaceId}`;
    navigator.clipboard.writeText(link);
    alert('Link copied to clipboard!');
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header with Navigation */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Owner Dashboard</h1>
          <button
            onClick={logout}
            className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Logout
          </button>
        </div>

        {/* Navigation */}
        <div className="flex space-x-4 border-b border-gray-200">
          <button
            onClick={() => router.push('/dashboard')}
            className="px-4 py-2 text-gray-900 border-b-2 border-gray-900 font-medium"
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
            className="px-4 py-2 text-gray-500 hover:text-gray-900"
          >
            Analytics
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-gray-900">Overview</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">Orders Today</h3>
            <p className="mt-2 text-3xl font-bold text-gray-900">{stats.totalOrders}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">Revenue Today</h3>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {formatCurrency(stats.totalRevenue)}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">Active Menu Items</h3>
            <p className="mt-2 text-3xl font-bold text-gray-900">{stats.activeMenuItems}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/menu">
            <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition cursor-pointer">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Menu</h3>
              <p className="text-gray-600">Add, edit, or remove menu items</p>
            </div>
          </Link>

          <Link href="/analytics">
            <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition cursor-pointer">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">View Analytics</h3>
              <p className="text-gray-600">Track orders, revenue, and trends</p>
            </div>
          </Link>
        </div>

        {/* Public Menu Link */}
        {user?.workspaceId && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Public Menu Link</h3>
            <p className="text-gray-600 mb-4">Share this link with your customers:</p>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                readOnly
                value={`${typeof window !== 'undefined' ? window.location.origin : ''}/menu/${user.workspaceId}`}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-white"
              />
              <button
                onClick={copyMenuLink}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
