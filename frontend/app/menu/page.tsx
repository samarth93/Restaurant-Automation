'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api';
import { MenuItem, MenuItemRequest } from '@/types';
import toast from 'react-hot-toast';
import { formatCurrency } from '@/lib/utils';

export default function MenuManagementPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formData, setFormData] = useState<MenuItemRequest>({
    name: '',
    description: '',
    price: 0,
    ingredients: [],
    category: '',
    imageUrl: '',
    isAvailable: true,
  });
  const [ingredientsInput, setIngredientsInput] = useState('');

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
      fetchMenuItems();
    }
  }, [user, router]);

  const fetchMenuItems = async () => {
    try {
      if (!user?.workspaceId) return;

      const response = await api.getOwnerMenu(user.workspaceId);
      if (response.success) {
        setMenuItems(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch menu items');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = (item?: MenuItem) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        description: item.description,
        price: item.price,
        ingredients: item.ingredients,
        category: item.category,
        imageUrl: item.imageUrl || '',
        isAvailable: item.isAvailable,
      });
      setIngredientsInput(item.ingredients.join(', '));
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        description: '',
        price: 0,
        ingredients: [],
        category: '',
        imageUrl: '',
        isAvailable: true,
      });
      setIngredientsInput('');
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingItem(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user?.workspaceId) return;

    const ingredients = ingredientsInput
      .split(',')
      .map((i) => i.trim())
      .filter((i) => i.length > 0);

    const requestData: MenuItemRequest = {
      ...formData,
      ingredients,
    };

    try {
      if (editingItem) {
        await api.updateMenuItem(user.workspaceId, editingItem.id, requestData);
        toast.success('Menu item updated!');
      } else {
        await api.createMenuItem(user.workspaceId, requestData);
        toast.success('Menu item created!');
      }
      handleCloseModal();
      fetchMenuItems();
    } catch (error) {
      toast.error('Failed to save menu item');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this menu item?')) return;

    try {
      if (!user?.workspaceId) return;
      await api.deleteMenuItem(user.workspaceId, id);
      toast.success('Menu item deleted!');
      fetchMenuItems();
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const handleToggleAvailability = async (id: string, currentStatus: boolean) => {
    try {
      const item = menuItems.find((item) => item.id === id);
      if (!item || !user?.workspaceId) return;

      await api.updateMenuItem(user.workspaceId, id, {
        name: item.name,
        description: item.description,
        price: item.price,
        ingredients: item.ingredients,
        category: item.category,
        imageUrl: item.imageUrl,
        isAvailable: !currentStatus,
      });
      toast.success('Availability updated');
      fetchMenuItems();
    } catch (error) {
      toast.error('Failed to update');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">Loading menu...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Menu Management</h1>
            <button onClick={() => router.push('/dashboard')} className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              Back to Dashboard
            </button>
          </div>
          <div className="flex space-x-4 border-b border-gray-200">
            <button onClick={() => router.push('/dashboard')} className="px-4 py-2 text-gray-500 hover:text-gray-900">Dashboard</button>
            <button onClick={() => router.push('/menu')} className="px-4 py-2 text-gray-900 border-b-2 border-gray-900 font-medium">Menu</button>
            <button onClick={() => router.push('/analytics')} className="px-4 py-2 text-gray-500 hover:text-gray-900">Analytics</button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">Menu Items</h2>
            <button onClick={() => handleOpenModal()} className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800">Add Menu Item</button>
          </div>

          {menuItems.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <p className="text-gray-500">No menu items yet. Add your first item!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow p-6 space-y-4">
                  {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-full h-48 object-cover rounded-md" />}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Price:</span>
                      <span className="font-semibold text-gray-900">{formatCurrency(item.price)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Category:</span>
                      <span className="text-gray-900">{item.category}</span>
                    </div>
                    {item.ingredients && item.ingredients.length > 0 && (
                      <div>
                        <span className="text-gray-500">Ingredients:</span>
                        <p className="text-gray-900 text-xs mt-1">{item.ingredients.join(', ')}</p>
                      </div>
                    )}
                  </div>
                  <div className="pt-4 border-t space-y-2">
                    <button 
                      onClick={() => handleToggleAvailability(item.id, item.isAvailable)} 
                      className={`w-full px-3 py-2 text-sm rounded ${item.isAvailable ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}
                    >
                      {item.isAvailable ? '✓ Available' : '✗ Unavailable'}
                    </button>
                    <div className="flex space-x-2">
                      <button onClick={() => handleOpenModal(item)} className="flex-1 px-3 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700">Edit</button>
                      <button onClick={() => handleDelete(item.id)} className="flex-1 px-3 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-700">Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">{editingItem ? 'Edit Menu Item' : 'Add Menu Item'}</h3>
                <button onClick={handleCloseModal} className="text-gray-400 hover:text-gray-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="Margherita Pizza" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="Classic pizza" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
                    <input type="number" required min="0" step="0.01" value={formData.price} onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="299" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                    <select required value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900">
                      <option value="">Select category</option>
                      <option value="Appetizer">Appetizer</option>
                      <option value="Main Course">Main Course</option>
                      <option value="Dessert">Dessert</option>
                      <option value="Beverage">Beverage</option>
                      <option value="Side Dish">Side Dish</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ingredients (comma-separated)</label>
                  <input type="text" value={ingredientsInput} onChange={(e) => setIngredientsInput(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="Tomato, Mozzarella, Basil" />
                  <p className="mt-1 text-xs text-gray-500">Separate with commas</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                  <input type="url" value={formData.imageUrl} onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="https://example.com/image.jpg" />
                </div>

                <div className="flex items-center">
                  <input type="checkbox" id="isAvailable" checked={formData.isAvailable} onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })} className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900" />
                  <label htmlFor="isAvailable" className="ml-2 text-sm text-gray-700">Available for ordering</label>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button type="button" onClick={handleCloseModal} className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">Cancel</button>
                  <button type="submit" className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800">{editingItem ? 'Update' : 'Create'}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
