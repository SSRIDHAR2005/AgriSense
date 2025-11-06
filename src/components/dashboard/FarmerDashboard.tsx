import React from 'react';
import { Package, Users, TrendingUp, Truck, Plus, Calendar, MapPin } from 'lucide-react';
import StatCard from './StatCard';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

interface FarmerDashboardProps {
  onViewChange: (view: string) => void;
}

export default function FarmerDashboard({ onViewChange }: FarmerDashboardProps) {
  const { crops, pools, orders } = useApp();
  const { user } = useAuth();

  const userCrops = crops.filter(crop => crop.farmerId === user?.id);
  const userPools = pools.filter(pool => pool.participants.includes(user?.id || ''));
  const totalRevenue = userCrops.reduce((sum, crop) => sum + (crop.quantity * crop.pricePerUnit), 0);
  const avgCostSaving = userPools.reduce((sum, pool) => sum + pool.estimatedCostSaving, 0) / (userPools.length || 1);

  const recentCrops = userCrops.slice(0, 3);
  const activePools = userPools.filter(pool => pool.status === 'forming' || pool.status === 'ready');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}</h1>
          <p className="mt-1 text-sm text-gray-600">Here's what's happening with your farm today.</p>
        </div>
        <button
          onClick={() => onViewChange('crops')}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Crop
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Listings"
          value={userCrops.length}
          change={{ value: 12, type: 'increase' }}
          icon={Package}
          color="green"
        />
        <StatCard
          title="Pool Participation"
          value={userPools.length}
          change={{ value: 8, type: 'increase' }}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Potential Revenue"
          value={`₹${totalRevenue.toLocaleString()}`}
          change={{ value: 15, type: 'increase' }}
          icon={TrendingUp}
          color="yellow"
        />
        <StatCard
          title="Avg Cost Saving"
          value={`${avgCostSaving.toFixed(1)}%`}
          icon={Truck}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Crops */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Crop Listings</h3>
          </div>
          <div className="p-6 space-y-4">
            {recentCrops.length > 0 ? (
              recentCrops.map((crop) => (
                <div key={crop.id} className="flex items-center space-x-4">
                  <img
                    src={crop.images[0]}
                    alt={crop.name}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {crop.name} - {crop.variety}
                    </p>
                    <p className="text-sm text-gray-500">
                      {crop.quantity} {crop.unit} • ₹{crop.pricePerUnit}/{crop.unit}
                    </p>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    crop.status === 'available' ? 'bg-green-100 text-green-800' :
                    crop.status === 'in-pool' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {crop.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Package className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600">No crop listings yet</p>
                <button
                  onClick={() => onViewChange('crops')}
                  className="mt-2 text-sm text-green-600 hover:text-green-500"
                >
                  Add your first crop
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Active Pools */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Active Pools</h3>
          </div>
          <div className="p-6 space-y-4">
            {activePools.length > 0 ? (
              activePools.map((pool) => (
                <div key={pool.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{pool.name}</h4>
                      <p className="text-sm text-gray-500 mt-1">
                        {pool.totalQuantity} kg total • {pool.participants.length} farmers
                      </p>
                      <div className="flex items-center mt-2 text-xs text-gray-500">
                        <Calendar className="h-3 w-3 mr-1" />
                        Delivery: {new Date(pool.deliveryDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center mt-1 text-xs text-gray-500">
                        <MapPin className="h-3 w-3 mr-1" />
                        {pool.deliveryLocation.address}
                      </div>
                    </div>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      pool.status === 'forming' ? 'bg-yellow-100 text-yellow-800' :
                      pool.status === 'ready' ? 'bg-green-100 text-green-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {pool.status}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Est. Cost Saving</span>
                      <span className="font-medium text-green-600">{pool.estimatedCostSaving}%</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Users className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600">No active pools</p>
                <button
                  onClick={() => onViewChange('pools')}
                  className="mt-2 text-sm text-green-600 hover:text-green-500"
                >
                  Join or create a pool
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => onViewChange('crops')}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Package className="h-5 w-5 mr-2 text-green-600" />
              Add New Crop
            </button>
            <button
              onClick={() => onViewChange('pools')}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Users className="h-5 w-5 mr-2 text-blue-600" />
              Join Pool
            </button>
            <button
              onClick={() => onViewChange('marketplace')}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
              Check Prices
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}