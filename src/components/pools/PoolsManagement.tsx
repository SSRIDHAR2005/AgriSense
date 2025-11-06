import React, { useState } from 'react';
import { Users, Plus, MapPin, Calendar, Truck, Package, TrendingUp, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Pool, Crop } from '../../types';

export default function PoolManagement() {
  const { pools, crops, createPool, addToPool } = useApp();
  const { user } = useAuth();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedPool, setSelectedPool] = useState<Pool | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    deliveryDate: '',
    deliveryLocation: '',
    description: ''
  });

  const userPools = pools.filter(pool => 
    pool.participants.includes(user?.id || '') || pool.createdBy === user?.id
  );
  
  const availableCrops = crops.filter(crop => 
    crop.farmerId === user?.id && 
    crop.status === 'available' && 
    crop.availableForPooling
  );

  const handleCreatePool = (e: React.FormEvent) => {
    e.preventDefault();
    
    createPool({
      name: formData.name,
      crops: [],
      totalQuantity: 0,
      estimatedCostSaving: 15,
      status: 'forming',
      deliveryDate: formData.deliveryDate,
      deliveryLocation: {
        address: formData.deliveryLocation,
        coordinates: [77.2090, 28.6139]
      },
      participants: [user?.id || ''],
      createdBy: user?.id || ''
    });

    setFormData({
      name: '',
      deliveryDate: '',
      deliveryLocation: '',
      description: ''
    });
    setShowCreateForm(false);
  };

  const handleJoinPool = (poolId: string) => {
    // In a real app, this would add the user to the pool
    console.log('Joining pool:', poolId);
  };

  const handleAddCropToPool = (cropId: string, poolId: string) => {
    addToPool(cropId, poolId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'forming':
        return 'bg-yellow-100 text-yellow-800';
      case 'ready':
        return 'bg-green-100 text-green-800';
      case 'in-transit':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pool Management</h1>
          <p className="mt-1 text-sm text-gray-600">
            Create or join harvest pools to reduce transport costs
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create New Pool
        </button>
      </div>

      {/* Create Pool Form */}
      {showCreateForm && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-medium text-gray-900">Create New Pool</h2>
            <button
              onClick={() => setShowCreateForm(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleCreatePool} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pool Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
                placeholder="e.g., Rajasthan Vegetable Pool #2"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Delivery Date
                </label>
                <input
                  type="date"
                  value={formData.deliveryDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, deliveryDate: e.target.value }))}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Delivery Location
                </label>
                <input
                  type="text"
                  value={formData.deliveryLocation}
                  onChange={(e) => setFormData(prev => ({ ...prev, deliveryLocation: e.target.value }))}
                  required
                  placeholder="e.g., Delhi Wholesale Market"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                placeholder="Describe the pool requirements, target crops, etc."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                Create Pool
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Pool Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Active Pools</p>
              <p className="text-2xl font-semibold text-gray-900">{userPools.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-50 text-green-600 border border-green-200">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Avg Savings</p>
              <p className="text-2xl font-semibold text-gray-900">15%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-yellow-50 text-yellow-600 border border-yellow-200">
              <Package className="h-6 w-6" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Pooled Crops</p>
              <p className="text-2xl font-semibold text-gray-900">
                {userPools.reduce((sum, pool) => sum + pool.crops.length, 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-50 text-purple-600 border border-purple-200">
              <Truck className="h-6 w-6" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Total Volume</p>
              <p className="text-2xl font-semibold text-gray-900">
                {userPools.reduce((sum, pool) => sum + pool.totalQuantity, 0)} kg
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* My Pools */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">My Pools</h3>
        </div>
        
        {userPools.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {userPools.map((pool) => (
              <div key={pool.id} className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="text-lg font-medium text-gray-900">{pool.name}</h4>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(pool.status)}`}>
                        {pool.status}
                      </span>
                    </div>
                    
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        {pool.participants.length} farmers
                      </div>
                      <div className="flex items-center">
                        <Package className="h-4 w-4 mr-2" />
                        {pool.totalQuantity} kg total
                      </div>
                      <div className="flex items-center">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        {pool.estimatedCostSaving}% savings
                      </div>
                    </div>

                    <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        Delivery: {new Date(pool.deliveryDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {pool.deliveryLocation.address}
                      </div>
                    </div>

                    {pool.crops.length > 0 && (
                      <div className="mt-4">
                        <h5 className="text-sm font-medium text-gray-900 mb-2">Crops in Pool:</h5>
                        <div className="flex flex-wrap gap-2">
                          {pool.crops.map((crop) => (
                            <span key={crop.id} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              {crop.name} ({crop.quantity} {crop.unit})
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="ml-6 flex flex-col space-y-2">
                    <button
                      onClick={() => setSelectedPool(pool)}
                      className="px-3 py-1 border border-gray-300 rounded-md text-xs font-medium text-gray-700 hover:bg-gray-50"
                    >
                      View Details
                    </button>
                    {pool.status === 'forming' && availableCrops.length > 0 && (
                      <button
                        onClick={() => {
                          // Show crop selection for adding to pool
                          const cropId = availableCrops[0].id;
                          handleAddCropToPool(cropId, pool.id);
                        }}
                        className="px-3 py-1 border border-blue-300 rounded-md text-xs font-medium text-blue-700 hover:bg-blue-50"
                      >
                        Add Crops
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No pools yet</h3>
            <p className="mt-1 text-sm text-gray-500">
              Create or join a pool to start saving on transport costs.
            </p>
            <div className="mt-6">
              <button
                onClick={() => setShowCreateForm(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Pool
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Available Crops for Pooling */}
      {availableCrops.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Available for Pooling</h3>
            <p className="text-sm text-gray-600">Your crops that can be added to pools</p>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableCrops.map((crop) => (
                <div key={crop.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={crop.images[0]}
                      alt={crop.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">
                        {crop.name} - {crop.variety}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {crop.quantity} {crop.unit} • ₹{crop.pricePerUnit}/{crop.unit}
                      </p>
                    </div>
                  </div>
                  
                  {userPools.some(pool => pool.status === 'forming') && (
                    <div className="mt-3">
                      <select
                        onChange={(e) => {
                          if (e.target.value) {
                            handleAddCropToPool(crop.id, e.target.value);
                          }
                        }}
                        className="w-full text-xs px-2 py-1 border border-gray-300 rounded-md"
                      >
                        <option value="">Add to pool...</option>
                        {userPools
                          .filter(pool => pool.status === 'forming')
                          .map(pool => (
                            <option key={pool.id} value={pool.id}>
                              {pool.name}
                            </option>
                          ))}
                      </select>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}