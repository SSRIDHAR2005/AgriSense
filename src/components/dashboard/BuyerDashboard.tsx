import React from 'react';
import { ShoppingCart, Package, Users, TrendingUp, Plus, Calendar, MapPin, Star } from 'lucide-react';
import StatCard from './StatCard';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

interface BuyerDashboardProps {
  onViewChange: (view: string) => void;
}

export default function BuyerDashboard({ onViewChange }: BuyerDashboardProps) {
  const { crops, orders, priceData } = useApp();
  const { user } = useAuth();

  const userOrders = orders.filter(order => order.buyerId === user?.id);
  const totalSpent = userOrders.reduce((sum, order) => sum + order.totalPrice, 0);
  const activeOrders = userOrders.filter(order => order.status === 'pending' || order.status === 'confirmed');
  const availableCrops = crops.filter(crop => crop.status === 'available');

  const topSuppliers = [
    { name: 'Ramesh Kumar', rating: 4.8, orders: 12, location: 'Rajasthan' },
    { name: 'Suresh Patel', rating: 4.6, orders: 8, location: 'Gujarat' },
    { name: 'Anjali Singh', rating: 4.9, orders: 15, location: 'Punjab' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}</h1>
          <p className="mt-1 text-sm text-gray-600">Discover fresh produce from verified farmers across India.</p>
        </div>
        <button
          onClick={() => onViewChange('marketplace')}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <Plus className="h-4 w-4 mr-2" />
          Browse Marketplace
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Available Crops"
          value={availableCrops.length}
          change={{ value: 8, type: 'increase' }}
          icon={Package}
          color="green"
        />
        <StatCard
          title="Active Orders"
          value={activeOrders.length}
          change={{ value: 5, type: 'increase' }}
          icon={ShoppingCart}
          color="blue"
        />
        <StatCard
          title="Total Spent"
          value={`₹${totalSpent.toLocaleString()}`}
          change={{ value: 12, type: 'increase' }}
          icon={TrendingUp}
          color="yellow"
        />
        <StatCard
          title="Suppliers"
          value={topSuppliers.length}
          icon={Users}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Market Prices */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Market Prices Today</h3>
          </div>
          <div className="p-6 space-y-4">
            {priceData.map((price) => (
              <div key={price.crop} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{price.crop}</p>
                  <p className="text-sm text-gray-500">per kg</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">₹{price.currentPrice}</p>
                  <p className={`text-xs ${
                    price.trend === 'up' ? 'text-green-600' : 
                    price.trend === 'down' ? 'text-red-600' : 
                    'text-gray-500'
                  }`}>
                    {price.trend === 'up' ? '↗' : price.trend === 'down' ? '↘' : '→'} 
                    {Math.abs(price.change)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Suppliers */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Top Suppliers</h3>
          </div>
          <div className="p-6 space-y-4">
            {topSuppliers.map((supplier, index) => (
              <div key={supplier.name} className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-sm font-medium text-green-600">
                      {supplier.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {supplier.name}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <div className="flex items-center">
                      <Star className="h-3 w-3 text-yellow-400 mr-1" />
                      {supplier.rating}
                    </div>
                    <span>•</span>
                    <span>{supplier.orders} orders</span>
                    <span>•</span>
                    <span>{supplier.location}</span>
                  </div>
                </div>
                <button className="text-sm text-blue-600 hover:text-blue-500">
                  Contact
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Featured Crops</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableCrops.slice(0, 3).map((crop) => (
              <div key={crop.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <img
                  src={crop.images[0]}
                  alt={crop.name}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                <h4 className="text-sm font-medium text-gray-900">{crop.name} - {crop.variety}</h4>
                <p className="text-xs text-gray-500 mt-1">by {crop.farmerName}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm font-medium text-green-600">
                    ₹{crop.pricePerUnit}/{crop.unit}
                  </span>
                  <span className="text-xs text-gray-500">{crop.quantity} {crop.unit}</span>
                </div>
                <div className="flex items-center mt-2 text-xs text-gray-500">
                  <MapPin className="h-3 w-3 mr-1" />
                  {crop.location.address.split(',')[0]}
                </div>
                <button
                  onClick={() => onViewChange('marketplace')}
                  className="w-full mt-3 px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 hover:bg-gray-50"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button
              onClick={() => onViewChange('marketplace')}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <ShoppingCart className="h-5 w-5 mr-2 text-blue-600" />
              Browse Crops
            </button>
            <button
              onClick={() => onViewChange('orders')}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Package className="h-5 w-5 mr-2 text-green-600" />
              Track Orders
            </button>
            <button
              onClick={() => onViewChange('suppliers')}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Users className="h-5 w-5 mr-2 text-purple-600" />
              Find Suppliers
            </button>
            <button
              onClick={() => onViewChange('analytics')}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <TrendingUp className="h-5 w-5 mr-2 text-yellow-600" />
              Market Insights
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}