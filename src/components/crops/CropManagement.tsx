import React, { useState } from 'react';
import { Plus, Edit, Trash2, Package, MapPin, Calendar, Star, Eye, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Crop, QualityGrade, SmartPriceData } from '../../types';
import CropCard from './CropCard';

export default function CropManagement() {
  const { crops, addCrop, updateCrop, calculateSmartPrice } = useApp();
  const { user } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCrop, setEditingCrop] = useState<Crop | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    variety: '',
    quantity: '',
    unit: 'kg',
    pricePerUnit: '',
    qualityGrade: 'Grade A' as QualityGrade,
    harvestDate: '',
    location: '',
    description: '',
    availableForPooling: true,
    images: ['https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400']
  });
  const [smartPrice, setSmartPrice] = useState<SmartPriceData | null>(null);
  const [showSmartPricing, setShowSmartPricing] = useState(false);
  const [isCalculatingPrice, setIsCalculatingPrice] = useState(false);

  const userCrops = crops.filter(crop => crop.farmerId === user?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const cropData = {
      farmerId: user?.id || '',
      farmerName: user?.name || '',
      name: formData.name,
      variety: formData.variety,
      quantity: parseInt(formData.quantity),
      unit: formData.unit,
      pricePerUnit: parseFloat(formData.pricePerUnit),
      qualityGrade: formData.qualityGrade,
      harvestDate: formData.harvestDate,
      location: {
        address: formData.location,
        coordinates: [75.7873, 26.9124] as [number, number]
      },
      images: formData.images,
      description: formData.description,
      availableForPooling: formData.availableForPooling,
      status: 'available' as const
    };

    if (editingCrop) {
      updateCrop(editingCrop.id, cropData);
      setEditingCrop(null);
    } else {
      addCrop(cropData);
    }

    setFormData({
      name: '',
      variety: '',
      quantity: '',
      unit: 'kg',
      pricePerUnit: '',
      qualityGrade: 'Grade A' as QualityGrade,
      harvestDate: '',
      location: '',
      description: '',
      availableForPooling: true,
      images: ['https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400']
    });
    setShowAddForm(false);
    setSmartPrice(null);
  };

  const handleEdit = (crop: Crop) => {
    setEditingCrop(crop);
    setFormData({
      name: crop.name,
      variety: crop.variety,
      quantity: crop.quantity.toString(),
      unit: crop.unit,
      pricePerUnit: crop.pricePerUnit.toString(),
      qualityGrade: crop.qualityGrade,
      harvestDate: crop.harvestDate,
      location: crop.location.address,
      description: crop.description,
      availableForPooling: crop.availableForPooling,
      images: crop.images
    });
    setShowAddForm(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
               name === 'qualityGrade' ? value as QualityGrade : value
    }));
  };

  const handleCalculateSmartPrice = async () => {
    if (!user?.isAadhaarVerified) {
      alert('Please complete Aadhaar verification to access government smart pricing');
      return;
    }

    if (!formData.name || !formData.harvestDate) {
      alert('Please select crop name and harvest date first');
      return;
    }

    setIsCalculatingPrice(true);
    try {
      const priceData = await calculateSmartPrice({
        name: formData.name,
        qualityGrade: formData.qualityGrade,
        location: { address: formData.location, coordinates: [0, 0] },
        harvestDate: formData.harvestDate,
        farmerId: user.id
      });
      
      setSmartPrice(priceData);
      setShowSmartPricing(true);
    } catch (error) {
      alert('Failed to calculate smart price. Please try again.');
    } finally {
      setIsCalculatingPrice(false);
    }
  };

  const cropOptions = [
    'Tomatoes', 'Onions', 'Potatoes', 'Carrots', 'Cabbage', 'Cauliflower',
    'Spinach', 'Lettuce', 'Peppers', 'Cucumbers', 'Wheat', 'Rice', 'Corn',
    'Apples', 'Bananas', 'Oranges', 'Mangoes', 'Grapes'
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Crops</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your crop listings and track their status
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Crop
        </button>
      </div>

      {/* Add/Edit Crop Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-medium text-gray-900">
              {editingCrop ? 'Edit Crop' : 'Add New Crop'}
            </h2>
            <button
              onClick={() => {
                setShowAddForm(false);
                setEditingCrop(null);
                setFormData({
                  name: '',
                  variety: '',
                  quantity: '',
                  unit: 'kg',
                  pricePerUnit: '',
                  qualityGrade: 'Grade A',
                  harvestDate: '',
                  location: '',
                  description: '',
                  availableForPooling: true,
                  images: ['https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400']
                });
                setSmartPrice(null);
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Crop Name
              </label>
              <select
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Select a crop</option>
                {cropOptions.map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Variety
              </label>
              <input
                type="text"
                name="variety"
                value={formData.variety}
                onChange={handleInputChange}
                required
                placeholder="e.g., Roma, Cherry, Beefsteak"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  required
                  min="1"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleInputChange}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="kg">kg</option>
                  <option value="tons">tons</option>
                  <option value="boxes">boxes</option>
                  <option value="bags">bags</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price per {formData.unit}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                <input
                  type="number"
                  name="pricePerUnit"
                  value={formData.pricePerUnit}
                  onChange={handleInputChange}
                  required
                  min="0"
                  step="0.01"
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quality Grade
              </label>
              <select
                name="qualityGrade"
                value={formData.qualityGrade}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="Premium">Premium</option>
                <option value="Grade A">Grade A</option>
                <option value="Grade B">Grade B</option>
                <option value="Grade C">Grade C</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Harvest Date
              </label>
              <input
                type="date"
                name="harvestDate"
                value={formData.harvestDate}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                placeholder="Farm address or location"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                placeholder="Describe your crop quality, farming methods, etc."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Smart Pricing Section */}
            {user?.isAadhaarVerified && formData.name && formData.harvestDate && (
              <div className="md:col-span-2">
                <button
                  type="button"
                  onClick={handleCalculateSmartPrice}
                  disabled={isCalculatingPrice}
                  className="w-full px-4 py-3 border border-green-300 bg-green-50 text-green-700 rounded-md hover:bg-green-100 disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <TrendingUp className="h-5 w-5" />
                  <span>
                    {isCalculatingPrice ? 'Calculating Smart Price...' : 'Get Government Smart Price Recommendation'}
                  </span>
                </button>
              </div>
            )}

            {showSmartPricing && smartPrice && (
              <div className="md:col-span-2 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-lg font-medium text-blue-900">Smart Price Recommendation</h4>
                  <button onClick={() => setShowSmartPricing(false)} className="text-blue-600 hover:text-blue-800">×</button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">₹{smartPrice.recommendedPrice}</div>
                    <div className="text-sm text-gray-600">Recommended Price</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-700">₹{smartPrice.priceRange.min} - ₹{smartPrice.priceRange.max}</div>
                    <div className="text-sm text-gray-600">Price Range</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-700">₹{smartPrice.basePrice}</div>
                    <div className="text-sm text-gray-600">Base Price (MSP)</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="font-medium text-blue-800">Price Justification:</h5>
                  <ul className="text-sm text-blue-700 space-y-1">
                    {smartPrice.justification.map((item, index) => (
                      <li key={index}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFormData(prev => ({
                        ...prev,
                        pricePerUnit: smartPrice.recommendedPrice.toString()
                      }));
                      setShowSmartPricing(false);
                    }}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                  >
                    Use Recommended Price
                  </button>
                </div>
              </div>
            )}

            <div className="md:col-span-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="availableForPooling"
                  checked={formData.availableForPooling}
                  onChange={handleInputChange}
                  className="rounded border-gray-300 text-green-600 shadow-sm focus:border-green-300 focus:ring focus:ring-green-200 focus:ring-opacity-50"
                />
                <span className="ml-2 text-sm text-gray-700">
                  Available for harvest pooling (recommended for cost savings)
                </span>
              </label>
            </div>

            <div className="md:col-span-2 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingCrop(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
              >
                {editingCrop ? 'Update Crop' : 'Add Crop'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Crops List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Your Crop Listings</h3>
        </div>
        
        {userCrops.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {userCrops.map((crop) => (
              <div key={crop.id} className="relative">
                <CropCard crop={crop} showActions={false} />
                <div className="absolute top-3 left-3 flex space-x-2">
                  <button
                    onClick={() => handleEdit(crop)}
                    className="p-1.5 bg-white rounded-full shadow-sm hover:bg-gray-50"
                  >
                    <Edit className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Package className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No crops listed</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by adding your first crop listing.
            </p>
            <div className="mt-6">
              <button
                onClick={() => setShowAddForm(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Crop
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}